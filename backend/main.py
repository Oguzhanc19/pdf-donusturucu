from fastapi import FastAPI, HTTPException, BackgroundTasks, UploadFile, File, Form, Header, Request
import time
import asyncio
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import yt_dlp
import os
import uuid
import secrets
import json
import urllib.request
import urllib.error
from pydantic import BaseModel

app = FastAPI()

# --- Pano/Dosya Paylaşım DB ve TTL Ayarları ---
pano_db = {
    "texts": [],
    "files": []
}
TTL_SECONDS = 600  # 10 dakika
PANO_DIR = "/tmp/pano_files" if os.name != "nt" else os.path.join(os.environ.get("TEMP", "."), "pano_files")
os.makedirs(PANO_DIR, exist_ok=True)

async def pano_cleanup_task():
    while True:
        now = time.time()
        pano_db["texts"] = [t for t in pano_db["texts"] if now - t["timestamp"] < TTL_SECONDS]
        
        valid_files = []
        for f in pano_db["files"]:
            if now - f["timestamp"] < TTL_SECONDS:
                valid_files.append(f)
            else:
                try:
                    if os.path.exists(f["filepath"]):
                        os.remove(f["filepath"])
                except Exception:
                    pass
        pano_db["files"] = valid_files
        await asyncio.sleep(10)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(pano_cleanup_task())


# Frontend'in bu API'ye erişebilmesi için CORS ayarları (GitHub Pages vb. için)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def delete_file(filepath: str):
    """İndirme işlemi bittikten ve kullanıcıya gönderildikten sonra dosyayı sunucudan siler."""
    try:
        if os.path.exists(filepath):
            os.remove(filepath)
    except Exception as e:
        print(f"Dosya silinirken hata oluştu: {e}")

@app.get("/")
def home():
    return {"status": "success", "message": "YouTube Downloader API çalışıyor!"}

# ─────────────────────────────────────────────────────────────
# URL'den video / ses indirme (yt-dlp + ffmpeg)
# İndirme ayrı bir iş parçacığında yapılır: sunucu bu sırada diğer isteklere
# (pano aktarımı, yapay zeka) cevap vermeye devam eder.
# ─────────────────────────────────────────────────────────────
MEDIA_DIR = os.path.join("/tmp" if os.name != "nt" else os.environ.get("TEMP", "."), "media_files")
os.makedirs(MEDIA_DIR, exist_ok=True)
media_tokens = {}  # token -> {"path", "filename", "expires"}
media_semaphore = asyncio.Semaphore(2)

try:
    import imageio_ffmpeg
    FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
except Exception:
    FFMPEG = None

def _media_cleanup():
    now = time.time()
    for tok in [t for t, v in media_tokens.items() if v["expires"] < now]:
        delete_file(media_tokens.pop(tok)["path"])

def _friendly_ytdlp_error(msg: str) -> str:
    m = msg.lower()
    if "unsupported url" in m: return "Bu site veya bağlantı desteklenmiyor."
    if "sign in to confirm" in m or "not a bot" in m: return "YouTube bu sunucuyu bot olarak engelledi. YouTube dışındaki siteler çalışır; YouTube için başka bir yöntem deneyin."
    if "private" in m: return "Bu video gizli; indirilemez."
    if "login" in m or "log in" in m or "cookies" in m: return "Bu içerik giriş yapmayı gerektiriyor; herkese açık olmayan videolar indirilemez."
    if "unavailable" in m or "404" in m or "not found" in m: return "Video bulunamadı veya kaldırılmış."
    if "max_filesize" in m or "larger than max" in m: return "Video çok büyük (en fazla 1 GB)."
    if "geo" in m and "block" in m: return "Bu video sunucunun bulunduğu ülkede engelli."
    if "timed out" in m or "timeout" in m: return "Siteye bağlanırken zaman aşımı oldu, tekrar deneyin."
    return "İndirilemedi: " + msg.replace("ERROR: ", "")[:200]

def _ytdlp_download(url: str, audio: bool, quality: str, fmt: str) -> dict:
    file_id = str(uuid.uuid4())
    opts = {
        "outtmpl": os.path.join(MEDIA_DIR, f"{file_id}.%(ext)s"),
        "quiet": True, "no_warnings": True, "noprogress": True, "noplaylist": True,
        "max_filesize": 1024 * 1024 * 1024, "socket_timeout": 30, "retries": 3,
        "restrictfilenames": False,
    }
    if FFMPEG:
        opts["ffmpeg_location"] = FFMPEG
    if audio:
        opts["format"] = "ba[ext=m4a]/ba/b"
        if FFMPEG:
            opts["postprocessors"] = [{"key": "FFmpegExtractAudio", "preferredcodec": "mp3" if fmt == "mp3" else "m4a", "preferredquality": "192"}]
    else:
        h = int(quality) if str(quality).isdigit() else 720
        if FFMPEG:
            opts["format"] = (f"bv*[height<={h}][ext=mp4]+ba[ext=m4a]/bv*[height<={h}]+ba/"
                              f"b[height<={h}][ext=mp4]/b[height<={h}]/bv*+ba/b")
            opts["merge_output_format"] = "mp4"
        else:
            opts["format"] = f"b[height<={h}][ext=mp4]/b[height<={h}]/b"
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(url, download=True)
    files = [f for f in os.listdir(MEDIA_DIR) if f.startswith(file_id)]
    if not files:
        raise RuntimeError("Dosya oluşturulamadı")
    path = os.path.join(MEDIA_DIR, max(files, key=lambda f: os.path.getsize(os.path.join(MEDIA_DIR, f))))
    ext = path.rsplit(".", 1)[-1]
    title = info.get("title") or "video"
    safe = "".join(c for c in title if c.isalnum() or c in " -_()").strip()[:80] or "video"
    return {"path": path, "filename": f"{safe}.{ext}", "title": title, "size": os.path.getsize(path)}

@app.post("/api/media/prepare")
async def media_prepare(url: str, audio: str = "0", quality: str = "720"):
    if not url.lower().startswith(("http://", "https://")):
        raise HTTPException(status_code=400, detail="Geçerli bir bağlantı girin (https:// ile başlamalı).")
    _media_cleanup()
    is_audio = audio in ("1", "true", "True")
    fmt = quality if is_audio else "mp4"
    async with media_semaphore:
        try:
            res = await asyncio.wait_for(asyncio.to_thread(_ytdlp_download, url, is_audio, quality, fmt), timeout=900)
        except asyncio.TimeoutError:
            raise HTTPException(status_code=504, detail="İndirme 15 dakikadan uzun sürdü ve iptal edildi.")
        except yt_dlp.utils.DownloadError as e:
            raise HTTPException(status_code=400, detail=_friendly_ytdlp_error(str(e)))
        except Exception as e:
            raise HTTPException(status_code=500, detail=_friendly_ytdlp_error(str(e)))
    token = secrets.token_urlsafe(24)
    media_tokens[token] = {"path": res["path"], "filename": res["filename"], "expires": time.time() + 600}
    return {"status": "success", "url": f"/api/media/file/{token}", "filename": res["filename"], "title": res["title"], "size": res["size"]}

@app.get("/api/media/file/{token}")
async def media_file(token: str):
    _media_cleanup()
    item = media_tokens.get(token)
    if not item or not os.path.exists(item["path"]):
        raise HTTPException(status_code=404, detail="Bağlantının süresi doldu, tekrar indirin.")
    return FileResponse(path=item["path"], filename=item["filename"], media_type="application/octet-stream")

# Eski istemciler için (önbellekteki eski uygulama sürümü) geriye dönük uyumluluk
@app.get("/api/download")
async def download_media(url: str, isAudioOnly: str = "false"):
    data = await media_prepare(url, "1" if isAudioOnly.lower() == "true" else "0", "m4a" if isAudioOnly.lower() == "true" else "720")
    item = media_tokens[data["url"].rsplit("/", 1)[-1]]
    return FileResponse(path=item["path"], filename=item["filename"], media_type="application/octet-stream")

# ─────────────────────────────────────────────────────────────
# Yapay zeka (Google Gemini) — anahtar sunucu ortam değişkeninde
# ─────────────────────────────────────────────────────────────
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash"]
_working_model = {"name": None}

class EmailRequest(BaseModel):
    draftText: str
    tone: str

class ChatTurn(BaseModel):
    role: str
    text: str

class AskRequest(BaseModel):
    question: str
    history: list[ChatTurn] = []

def _gemini_call(model: str, contents: list, system: str) -> str:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    payload = {"contents": contents, "systemInstruction": {"parts": [{"text": system}]}, "generationConfig": {"temperature": 0.7}}
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY})
    with urllib.request.urlopen(req, timeout=60) as r:
        result = json.loads(r.read().decode("utf-8"))
    cand = (result.get("candidates") or [{}])[0]
    parts = cand.get("content", {}).get("parts") or []
    text = "".join(p.get("text", "") for p in parts).strip()
    if not text:
        reason = cand.get("finishReason") or result.get("promptFeedback", {}).get("blockReason") or "boş yanıt"
        raise ValueError(f"Model yanıt üretmedi ({reason})")
    return text

def _gemini(contents: list, system: str) -> str:
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Sunucuda GEMINI_API_KEY tanımlı değil.")
    order = ([_working_model["name"]] if _working_model["name"] else []) + [m for m in GEMINI_MODELS if m != _working_model["name"]]
    last = ""
    for model in order:
        try:
            text = _gemini_call(model, contents, system)
            _working_model["name"] = model
            return text
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "ignore")
            try: last = json.loads(body).get("error", {}).get("message", body)
            except Exception: last = body
            print(f"Gemini {model} HTTP {e.code}: {last[:300]}")
            if e.code in (400, 401, 403) and "API key" in last:
                raise HTTPException(status_code=500, detail="Gemini API anahtarı geçersiz veya süresi dolmuş.")
            if e.code == 429:
                last = "Yapay zeka kullanım kotası doldu, biraz sonra tekrar deneyin."
            continue
        except Exception as e:
            last = str(e)
            print(f"Gemini {model} hata: {last[:300]}")
            continue
    raise HTTPException(status_code=502, detail=f"Yapay zeka yanıt veremedi. {last[:300]}")

@app.post("/api/ai/email")
async def improve_email(req: EmailRequest):
    if not req.draftText.strip():
        raise HTTPException(status_code=400, detail="Metin boş.")
    system = ("Sen uzman bir metin yazarı ve kurumsal iletişim danışmanısın. Kullanıcının aceleyle, özensiz veya günlük dille "
              "yazdığı metni, istenen tonda, doğrudan gönderilebilecek bir e-posta/mesaja dönüştür. Uygunsa bir konu satırı ekle. "
              "Açıklama, yorum veya 'İşte metniniz' gibi giriş cümleleri yazma; sadece son metni ver. Uydurma bilgi ekleme.")
    prompt = f"İstenen ton: {req.tone}\n\nKullanıcının metni:\n\"\"\"\n{req.draftText[:8000]}\n\"\"\""
    text = await asyncio.to_thread(_gemini, [{"role": "user", "parts": [{"text": prompt}]}], system)
    return {"status": "success", "text": text}

@app.post("/api/ai/ask")
async def ask_ai(req: AskRequest):
    if not req.question.strip():
        raise HTTPException(status_code=400, detail="Soru boş.")
    system = "Sen kullanıcının sorularına yardımcı olan, Türkçe konuşan, net ve doğru cevaplar veren bir asistansın. Emin olmadığın konularda bunu belirt."
    contents = []
    for t in req.history[-8:]:
        contents.append({"role": "model" if t.role == "model" else "user", "parts": [{"text": t.text[:6000]}]})
    contents.append({"role": "user", "parts": [{"text": req.question[:8000]}]})
    text = await asyncio.to_thread(_gemini, contents, system)
    return {"status": "success", "text": text}

@app.get("/api/health")
async def health():
    return {"status": "ok", "ffmpeg": bool(FFMPEG), "gemini_key": bool(GEMINI_API_KEY), "model": _working_model["name"], "yt_dlp": yt_dlp.version.__version__}

# --- Pano (Clipboard) Endpoints ---
# Her kullanıcı kendi "Aktarma Anahtarı" ile çalışır. Anahtar sunucuda sadece
# SHA-256 özeti (oda) olarak tutulur; başka anahtarla kimse dosyanı göremez.
import hashlib
import shutil
MAX_FILE_BYTES = 1024 * 1024 * 1024        # dosya başına 1 GB
MAX_TOTAL_BYTES = 3 * 1024 * 1024 * 1024   # sunucuda aynı anda en fazla 3 GB
MIN_FREE_DISK = 300 * 1024 * 1024          # diskte en az 300 MB boş kalsın
download_tokens = {}  # token -> (file_id, son_gecerlilik)

def _stored_bytes() -> int:
    return sum(f.get("size", 0) for f in pano_db["files"])

def _room(key: str) -> str:
    key = (key or "").strip()
    if len(key) < 6:
        raise HTTPException(status_code=401, detail="Aktarma anahtarı en az 6 karakter olmalı")
    return hashlib.sha256(("pano:" + key).encode("utf-8")).hexdigest()

def _remaining(item) -> int:
    return max(0, int(TTL_SECONDS - (time.time() - item["timestamp"])))

@app.post("/api/clipboard/text")
async def clipboard_receive_text(text: str = Form(...), key: str = Form(...)):
    room = _room(key)
    if len(text) > 200_000:
        raise HTTPException(status_code=413, detail="Metin çok uzun")
    pano_db["texts"].insert(0, {
        "id": str(uuid.uuid4()),
        "room": room,
        "content": text,
        "timestamp": time.time(),
        "time_str": time.strftime("%H:%M:%S")
    })
    return {"status": "success"}

# Hızlı yükleme: dosya form (multipart) ayrıştırması olmadan, ham gövde olarak
# doğrudan diske akar. Render'ın düşük CPU'lu ücretsiz sunucusunda çok daha hızlı.
@app.put("/api/clipboard/upload")
async def clipboard_upload_raw(request: Request, x_pano_key: str = Header(...), x_file_name: str = Header("dosya")):
    from urllib.parse import unquote
    room = _room(x_pano_key)
    declared = int(request.headers.get("content-length") or 0)
    if declared > MAX_FILE_BYTES:
        raise HTTPException(status_code=413, detail="Dosya 1 GB sınırını aşıyor")
    if declared and (_stored_bytes() + declared > MAX_TOTAL_BYTES or shutil.disk_usage(PANO_DIR).free < declared + MIN_FREE_DISK):
        raise HTTPException(status_code=507, detail="Sunucuda yer kalmadı, eski dosyaların süresi dolunca tekrar dene")

    file_id = str(uuid.uuid4())
    filepath = os.path.join(PANO_DIR, file_id)
    size = 0
    try:
        with open(filepath, "wb", buffering=4 * 1024 * 1024) as f:
            async for chunk in request.stream():
                size += len(chunk)
                if size > MAX_FILE_BYTES:
                    raise HTTPException(status_code=413, detail="Dosya 1 GB sınırını aşıyor")
                f.write(chunk)
    except BaseException:
        delete_file(filepath)
        raise
    if size == 0:
        delete_file(filepath)
        raise HTTPException(status_code=400, detail="Boş dosya")

    pano_db["files"].insert(0, {
        "id": file_id,
        "room": room,
        "filename": os.path.basename(unquote(x_file_name)) or "dosya",
        "filepath": filepath,
        "size": size,
        "timestamp": time.time(),
        "time_str": time.strftime("%H:%M:%S")
    })
    return {"status": "success", "id": file_id}

@app.post("/api/clipboard/file")
async def clipboard_receive_file(file: UploadFile = File(...), key: str = Form(...)):
    room = _room(key)
    file_id = str(uuid.uuid4())
    filepath = os.path.join(PANO_DIR, file_id)  # diskte orijinal ad/uzantı kullanılmaz

    size = 0
    try:
        with open(filepath, "wb") as f:
            while True:
                chunk = await file.read(1024 * 1024)
                if not chunk:
                    break
                size += len(chunk)
                if size > MAX_FILE_BYTES:
                    raise HTTPException(status_code=413, detail="Dosya 1 GB sınırını aşıyor")
                if size % (64 * 1024 * 1024) < len(chunk):  # ~64 MB'da bir yer kontrolü
                    if _stored_bytes() + size > MAX_TOTAL_BYTES or shutil.disk_usage(PANO_DIR).free < MIN_FREE_DISK:
                        raise HTTPException(status_code=507, detail="Sunucuda yer kalmadı, eski dosyaların süresi dolunca tekrar dene")
                f.write(chunk)
    except HTTPException:
        delete_file(filepath)
        raise

    pano_db["files"].insert(0, {
        "id": file_id,
        "room": room,
        "filename": os.path.basename(file.filename or "dosya"),
        "filepath": filepath,
        "size": size,
        "timestamp": time.time(),
        "time_str": time.strftime("%H:%M:%S")
    })
    return {"status": "success", "id": file_id}

@app.get("/api/clipboard/data")
async def clipboard_get_data(x_pano_key: str = Header(...)):
    room = _room(x_pano_key)
    texts = [
        {"id": t["id"], "content": t["content"], "time_str": t["time_str"], "remaining": _remaining(t)}
        for t in pano_db["texts"] if t["room"] == room and _remaining(t) > 0
    ]
    files = [
        {"id": f["id"], "filename": f["filename"], "size": f["size"], "time_str": f["time_str"], "remaining": _remaining(f)}
        for f in pano_db["files"] if f["room"] == room and _remaining(f) > 0
    ]
    return {"texts": texts, "files": files, "ttl": TTL_SECONDS}

@app.get("/api/clipboard/download/{file_id}")
async def clipboard_download_file(file_id: str, x_pano_key: str = Header(...)):
    room = _room(x_pano_key)
    for f in pano_db["files"]:
        if f["id"] == file_id and f["room"] == room and _remaining(f) > 0 and os.path.exists(f["filepath"]):
            return FileResponse(path=f["filepath"], filename=f["filename"])
    raise HTTPException(status_code=404, detail="Dosya bulunamadı veya süresi doldu")

# Büyük dosyalar tarayıcı belleğine alınmadan doğrudan indirilsin diye
# 2 dakika geçerli, anahtarı URL'ye koymayan indirme linki üretir.
@app.post("/api/clipboard/link/{file_id}")
async def clipboard_download_link(file_id: str, x_pano_key: str = Header(...)):
    room = _room(x_pano_key)
    now = time.time()
    for t in [t for t, (_, exp) in download_tokens.items() if exp < now]:
        download_tokens.pop(t, None)
    for f in pano_db["files"]:
        if f["id"] == file_id and f["room"] == room and _remaining(f) > 0:
            token = secrets.token_urlsafe(24)
            download_tokens[token] = (file_id, now + 120)
            return {"url": f"/api/clipboard/get/{token}"}
    raise HTTPException(status_code=404, detail="Dosya bulunamadı veya süresi doldu")

@app.get("/api/clipboard/get/{token}")
async def clipboard_get_by_token(token: str):
    entry = download_tokens.get(token)
    if entry and entry[1] > time.time():
        for f in pano_db["files"]:
            if f["id"] == entry[0] and _remaining(f) > 0 and os.path.exists(f["filepath"]):
                return FileResponse(path=f["filepath"], filename=f["filename"])
    raise HTTPException(status_code=404, detail="Link geçersiz veya süresi doldu")

@app.delete("/api/clipboard/{item_id}")
async def clipboard_delete(item_id: str, x_pano_key: str = Header(...)):
    room = _room(x_pano_key)
    pano_db["texts"] = [t for t in pano_db["texts"] if not (t["id"] == item_id and t["room"] == room)]
    kept = []
    for f in pano_db["files"]:
        if f["id"] == item_id and f["room"] == room:
            delete_file(f["filepath"])
        else:
            kept.append(f)
    pano_db["files"] = kept
    return {"status": "success"}
