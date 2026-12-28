/**
 * Basitleştirici — Tüm Araçlar PWA
 * ==================================
 * PDF, Video, Resim ve Metin işlemlerini tek tıkla yapın.
 */

// ═══════════════════════════════════════════════════════════
// TOOLS REGISTRY
// ═══════════════════════════════════════════════════════════

const TOOLS = {
  // ─── PDF & Dosya İşlemleri ─────────────────────────────
  pdf: {
    name: 'PDF ve Dosya İşlemleri',
    icon: '📄',
    color: 'pdf',
    tools: [
      { id: 'word-to-pdf', name: 'Word → PDF', icon: '📝', desc: 'Word dosyasını PDF\'e dönüştürür' },
      { id: 'word-merge', name: 'Word Birleştirme', icon: '🗂️', desc: 'Word belgelerini tek dosyada toplar, toplu yazdırma için', quick: true },
      { id: 'img-to-pdf', name: 'PNG/JPG → PDF', icon: '🖼️', desc: 'Resimleri PDF\'e dönüştürür' },
      { id: 'pdf-merge', name: 'PDF Birleştirme', icon: '📎', desc: 'Birden fazla PDF\'i birleştirir' },
      { id: 'pdf-split', name: 'PDF Bölme', icon: '✂️', desc: 'PDF\'i sayfalara ayırır' },
      { id: 'pdf-compress', name: 'PDF Sıkıştırma', icon: '📦', desc: 'PDF dosya boyutunu küçültür' },
      { id: 'pdf-encrypt', name: 'PDF Şifreleme', icon: '🔒', desc: 'PDF\'e şifre koyar' },
      { id: 'pdf-decrypt', name: 'PDF Şifre Kaldırma', icon: '🔓', desc: 'PDF şifresini kaldırır' },
      { id: 'pdf-rotate', name: 'PDF Sayfa Döndürme', icon: '🔄', desc: 'PDF sayfalarını döndürür' },
      { id: 'pdf-delete-pages', name: 'PDF Sayfa Silme', icon: '🗑️', desc: 'PDF\'ten sayfa siler' },
      { id: 'pdf-watermark', name: 'PDF Filigran Ekleme', icon: '💧', desc: 'PDF\'e filigran ekler' },
      { id: 'pdf-ocr', name: 'PDF\'ten Metin Çekme', icon: '🔍', desc: 'PDF veya fotoğraftan metin çıkarır (Türkçe OCR)' },
    ]
  },

  // ─── Profesyonel İş & Yapay Zeka ───────────────────────
  professional: {
    name: 'Profesyonel İş & Yapay Zeka',
    icon: '💼',
    color: 'professional',
    tools: [
      { id: 'ai-email', name: 'Yapay Zeka E-posta Asistanı', icon: '🤖', desc: 'Özensiz metinleri profesyonel e-postalara dönüştürür' },
      { id: 'ai-chat', name: 'Yapay Zekaya Sor', icon: '💬', desc: 'İstediğiniz soruyu sorun, yapay zeka anında cevaplasın' },
      { id: 'pano-aktar', name: 'Cihazlar Arası Aktar', icon: '📲', desc: 'Telefondan bilgisayara dosya/metin gönder — 10 dk sonra silinir', quick: true }
    ]
  },

  // ─── Video İşlemleri ───────────────────────────────────
  video: {
    name: 'Video İşlemleri',
    icon: '🎥',
    color: 'video',
    tools: [
      { id: 'video-download', name: 'URL\'den Video İndirme', icon: '⬇️', desc: 'URL\'den video indir' },
      { id: 'audio-download', name: 'URL\'den Ses İndirme', icon: '🎵', desc: 'URL\'den MP3 olarak ses indir' },
      { id: 'video-convert', name: 'Video Format Dönüştürme', icon: '🔄', desc: 'MP4, WEBM, MOV, MKV arasında dönüştür' },
      { id: 'video-compress', name: 'Video Sıkıştırma', icon: '📦', desc: 'Video boyutunu küçült' },
      { id: 'video-extract-audio', name: 'Videodan Ses Ayırma', icon: '🎧', desc: 'Videodan ses dosyasını çıkar' },
      { id: 'video-screenshot', name: 'Videodan Ekran Görüntüsü', icon: '📸', desc: 'Videodan kare yakala' },
      { id: 'video-merge', name: 'Video Birleştirme', icon: '📎', desc: 'Birden fazla videoyu birleştir' },
      { id: 'video-trim', name: 'Video Kırpma', icon: '✂️', desc: 'Videonun belirli bölümünü kes' },
    ]
  },

  // ─── Resim İşlemleri ───────────────────────────────────
  image: {
    name: 'Resim İşlemleri',
    icon: '🖼️',
    color: 'image',
    tools: [
      { id: 'img-remove-bg', name: 'Arka Plan Kaldırma', icon: '✨', desc: 'Resim arka planını kaldır', quick: true },
      { id: 'img-compress', name: 'Resim Sıkıştırma', icon: '📦', desc: 'Resim boyutunu küçült', quick: true },
      { id: 'img-jpg-png', name: 'JPG ↔ PNG Dönüştürme', icon: '🔄', desc: 'JPG ve PNG arasında dönüştür' },
      { id: 'img-webp-png', name: 'WEBP ↔ PNG Dönüştürme', icon: '🔄', desc: 'WEBP ve PNG arasında dönüştür' },
      { id: 'img-resize', name: 'Resim Yeniden Boyutlandırma', icon: '📐', desc: 'Resmi yeniden boyutlandır' },
      { id: 'img-batch', name: 'Toplu Resim İşleme', icon: '📚', desc: 'Birden fazla resmi toplu işle' },
      { id: 'img-rotate', name: 'Resim Döndürme', icon: '🔄', desc: 'Resmi döndür veya çevir' },
      { id: 'img-watermark', name: 'Filigran Ekleme', icon: '💧', desc: 'Resme filigran ekle' },
      { id: 'qr-generate', name: 'QR Kod Oluşturma', icon: '📱', desc: 'QR kod oluştur', quick: true },
      { id: 'barcode-generate', name: 'Barkod Oluşturma', icon: '📊', desc: 'Barkod oluştur' },
    ]
  },

  // ─── Metin İşlemleri ───────────────────────────────────
  text: {
    name: 'Metin İşlemleri',
    icon: '📝',
    color: 'text',
    tools: [
      { id: 'text-uppercase', name: 'Büyük Harfe Çevir', icon: '🔠', desc: 'Metni büyük harfe çevirir', quick: true },
      { id: 'text-lowercase', name: 'Küçük Harfe Çevir', icon: '🔡', desc: 'Metni küçük harfe çevirir' },
      { id: 'text-word-count', name: 'Kelime Sayacı', icon: '🔢', desc: 'Kelime ve karakter sayar', quick: true },
      { id: 'text-char-count', name: 'Karakter Sayacı', icon: '#️⃣', desc: 'Karakter sayısını gösterir' },
      { id: 'text-clean', name: 'Metin Temizleme', icon: '🧹', desc: 'Fazla boşlukları temizler' },
      { id: 'text-html-clean', name: 'HTML Temizleyici', icon: '🌐', desc: 'HTML etiketlerini temizler' },
      { id: 'text-json-format', name: 'JSON Formatter', icon: '{ }', desc: 'JSON\'u güzel formata çevirir' },
      { id: 'text-xml-format', name: 'XML Formatter', icon: '< >', desc: 'XML\'i güzel formata çevirir' },
      { id: 'text-md-convert', name: 'Markdown Dönüştürücü', icon: '📋', desc: 'Markdown\'ı HTML\'e çevirir' },
    ]
  }
};

// ═══════════════════════════════════════════════════════════
// STATE & DOM
// ═══════════════════════════════════════════════════════════

const appState = {
  currentTool: null,
  currentFiles: [],
  resultBlob: null,
  resultName: '',
  expandedCategories: new Set(['pdf']),
};

const $ = id => document.getElementById(id);

// ═══════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  buildHomePage();
  setupSearch();
  setupInstall();
  setupOverlays();
  setupCategoryToggles();
  console.log('⚡ Basitleştirici hazır!');
});

function setupCategoryToggles() {
  document.querySelectorAll('.category-header[data-toggle]').forEach(header => {
    header.addEventListener('click', () => {
      const cat = header.dataset.toggle;
      const section = header.closest('.category-section');
      const isExpanded = section.classList.contains('expanded');

      if (isExpanded) {
        section.classList.remove('expanded');
        appState.expandedCategories.delete(cat);
      } else {
        section.classList.add('expanded');
        appState.expandedCategories.add(cat);
      }
    });
  });
}

function buildHomePage() {
  // Get quick access tools from localStorage
  const savedQuickTools = JSON.parse(localStorage.getItem('quickTools') || '[]');
  
  // Build Quick Actions
  const quickGrid = $('quickGrid');
  const quickTools = [];
  for (const [catKey, cat] of Object.entries(TOOLS)) {
    for (const tool of cat.tools) {
      if (savedQuickTools.includes(tool.id)) {
        quickTools.push({ ...tool, catKey, catColor: cat.color });
      }
    }
  }

  if (quickTools.length === 0) {
    quickGrid.innerHTML = `<div style="grid-column: 1 / -1; color: #94a3b8; font-size: 0.9rem; text-align: center; padding: 1rem; border: 1px dashed #334155; border-radius: 8px;">
      Henüz hızlı erişime araç eklemediniz.<br>Araçların yanındaki <strong>+</strong> butonuna basarak sık kullandıklarınızı buraya ekleyebilirsiniz.
    </div>`;
  } else {
    quickGrid.innerHTML = quickTools.map(t => `
      <div class="quick-item" data-tool-id="${t.id}" data-cat="${t.catKey}">
        <div class="quick-item-icon qi-${t.catColor}">${t.icon}</div>
        <span class="quick-item-label">${t.name}</span>
      </div>
    `).join('');
  }

  // Build Category Sections
  for (const [catKey, cat] of Object.entries(TOOLS)) {
    const container = $(`${catKey}Tools`);
    const countEl = $(`${catKey}ToolCount`);
    countEl.textContent = `${cat.tools.length} araç`;

    container.innerHTML = cat.tools.map(tool => {
      const isQuick = savedQuickTools.includes(tool.id);
      const btnClass = isQuick ? 'quick-toggle-remove' : 'quick-toggle-add';
      const btnText = isQuick ? '−' : '+';
      const btnTitle = isQuick ? 'Hızlı Erişimden Çıkar' : 'Hızlı Erişime Ekle';

      return `
        <div class="tool-card" data-tool-id="${tool.id}" data-cat="${catKey}">
          <div class="tool-card-icon tc-${cat.color}">${tool.icon}</div>
          <div class="tool-card-info">
            <div class="tool-card-name">${tool.name}</div>
            <div class="tool-card-desc">${tool.desc}</div>
          </div>
          <button class="quick-toggle-btn ${btnClass}" data-tool-id="${tool.id}" title="${btnTitle}" aria-label="${btnTitle}">${btnText}</button>
          <span class="tool-card-arrow">›</span>
        </div>
      `;
    }).join('');
  }

  // Expand default categories
  appState.expandedCategories.forEach(cat => {
    const section = document.querySelector(`[data-category="${cat}"]`);
    if (section) section.classList.add('expanded');
  });

  // Setup tool clicks
  document.querySelectorAll('.tool-card').forEach(el => {
    el.addEventListener('click', (e) => {
      // Eğer tıklanan element quick-toggle-btn ise aracı açma
      if (e.target.classList.contains('quick-toggle-btn')) {
        return;
      }
      const toolId = el.dataset.toolId;
      const catKey = el.dataset.cat;
      openTool(catKey, toolId);
    });
  });

  document.querySelectorAll('.quick-item').forEach(el => {
    el.addEventListener('click', () => {
      const toolId = el.dataset.toolId;
      const catKey = el.dataset.cat;
      openTool(catKey, toolId);
    });
  });

  // Setup quick toggle buttons
  document.querySelectorAll('.quick-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const toolId = btn.dataset.toolId;
      let quickTools = JSON.parse(localStorage.getItem('quickTools') || '[]');
      
      if (quickTools.includes(toolId)) {
        if (confirm('Bu aracı hızlı erişimden çıkarmak istiyor musunuz?')) {
          quickTools = quickTools.filter(id => id !== toolId);
          localStorage.setItem('quickTools', JSON.stringify(quickTools));
          buildHomePage(); // Sayfayı yenile
        }
      } else {
        if (confirm('Bu aracı hızlı erişime eklemek istiyor musunuz?')) {
          quickTools.push(toolId);
          localStorage.setItem('quickTools', JSON.stringify(quickTools));
          buildHomePage(); // Sayfayı yenile
        }
      }
    });
  });
}

// ═══════════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════════

function setupSearch() {
  const searchInput = $('searchInput');
  const searchClear = $('searchClear');
  const searchResults = $('searchResults');
  const searchResultsGrid = $('searchResultsGrid');
  const searchEmpty = $('searchEmpty');
  const homeCategories = document.querySelectorAll('.category-section, .quick-actions');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    searchClear.style.display = query ? 'flex' : 'none';

    if (!query) {
      searchResults.style.display = 'none';
      homeCategories.forEach(el => el.style.display = '');
      return;
    }

    homeCategories.forEach(el => el.style.display = 'none');
    searchResults.style.display = 'block';

    const results = [];
    for (const [catKey, cat] of Object.entries(TOOLS)) {
      for (const tool of cat.tools) {
        const searchStr = `${tool.name} ${tool.desc}`.toLowerCase();
        if (searchStr.includes(query)) {
          results.push({ ...tool, catKey, catColor: cat.color, catName: cat.name });
        }
      }
    }

    if (results.length > 0) {
      searchEmpty.style.display = 'none';
      searchResultsGrid.innerHTML = results.map(tool => `
        <div class="tool-card" data-tool-id="${tool.id}" data-cat="${tool.catKey}">
          <div class="tool-card-icon tc-${tool.catColor}">${tool.icon}</div>
          <div class="tool-card-info">
            <div class="tool-card-name">${tool.name}</div>
            <div class="tool-card-desc">${tool.desc}</div>
          </div>
          <span class="tool-card-arrow">›</span>
        </div>
      `).join('');

      searchResultsGrid.querySelectorAll('.tool-card').forEach(el => {
        el.addEventListener('click', () => {
          openTool(el.dataset.cat, el.dataset.toolId);
        });
      });
    } else {
      searchEmpty.style.display = 'block';
      searchResultsGrid.innerHTML = '';
    }
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.dispatchEvent(new Event('input'));
    searchInput.focus();
  });
}

// ═══════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════

function openTool(catKey, toolId) {
  const cat = TOOLS[catKey];
  const tool = cat.tools.find(t => t.id === toolId);
  if (!tool) return;

  appState.currentTool = { ...tool, catKey, catColor: cat.color };
  appState.currentFiles = [];

  // Update header
  $('mainHeader').style.display = 'none';
  $('toolHeader').style.display = 'block';
  $('toolHeaderIcon').textContent = tool.icon;
  $('toolHeaderTitle').textContent = tool.name;
  $('toolHeaderDesc').textContent = tool.desc;

  // Hide home, show tool
  $('homeScreen').style.display = 'none';
  $('toolScreen').style.display = 'block';
  $('installBanner').classList.remove('show');

  // Render tool UI
  renderTool(toolId);

  // Scroll to top
  window.scrollTo(0, 0);
}

function goHome() {
  appState.currentTool = null;
  appState.currentFiles = [];

  $('mainHeader').style.display = '';
  $('toolHeader').style.display = 'none';
  $('homeScreen').style.display = '';
  $('toolScreen').style.display = 'none';
  $('toolWorkspace').innerHTML = '';

  window.scrollTo(0, 0);
}

$('backBtn').addEventListener('click', goHome);

// Handle browser back
window.addEventListener('popstate', () => {
  if (appState.currentTool) {
    goHome();
  }
});

// ═══════════════════════════════════════════════════════════
// TOOL RENDERING
// ═══════════════════════════════════════════════════════════

function renderTool(toolId) {
  const workspace = $('toolWorkspace');

  const renderers = {
    // Cihazlar arası aktarım
    'pano-aktar': renderPanoAktar,
    // PDF Tools
    'word-to-pdf': renderFileConverter,
    'img-to-pdf': renderImgToPdf,
    'pdf-merge': renderPdfMerge,
    'word-merge': renderWordMerge,
    'pdf-split': renderPdfSplit,
    'pdf-compress': renderPdfCompress,
    'pdf-encrypt': renderPdfEncrypt,
    'pdf-decrypt': renderPdfDecrypt,
    'pdf-rotate': renderPdfRotate,
    'pdf-delete-pages': renderPdfDeletePages,
    'pdf-watermark': renderPdfWatermark,
    'pdf-ocr': renderPdfOcr,

    // Professional & AI Tools
    'ai-email': renderAiEmailImprover,
    'ai-chat': renderAiChat,

    // Video Tools
    'video-download': renderVideoDownload,
    'audio-download': renderAudioDownload,
    'video-convert': renderVideoConvert,
    'video-compress': renderVideoCompress,
    'video-extract-audio': renderVideoExtractAudio,
    'video-screenshot': renderVideoScreenshot,
    'video-merge': renderVideoMerge,
    'video-trim': renderVideoTrim,

    // Image Tools
    'img-remove-bg': renderImgRemoveBg,
    'img-compress': renderImgCompress,
    'img-jpg-png': renderImgJpgPng,
    'img-webp-png': renderImgWebpPng,
    'img-resize': renderImgResize,
    'img-batch': renderImgBatch,
    'img-rotate': renderImgRotate,
    'img-watermark': renderImgWatermark,
    'qr-generate': renderQrGenerate,
    'barcode-generate': renderBarcodeGenerate,

    // Text Tools
    'text-uppercase': renderTextUppercase,
    'text-lowercase': renderTextLowercase,
    'text-word-count': renderTextWordCount,
    'text-char-count': renderTextCharCount,
    'text-clean': renderTextClean,
    'text-html-clean': renderTextHtmlClean,
    'text-json-format': renderTextJsonFormat,
    'text-xml-format': renderTextXmlFormat,
    'text-md-convert': renderTextMdConvert,
  };

  const renderer = renderers[toolId];
  if (renderer) {
    renderer(workspace);
  } else {
    workspace.innerHTML = `<div class="info-card"><span class="info-icon">🚧</span><p>Bu araç yakında eklenecek.</p></div>`;
  }

  // Push state for back button
  history.pushState({ tool: toolId }, '');
}

// ═══════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsText(file, 'UTF-8');
  });
}

function getImageDimensions(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = reject;
    img.src = dataUrl;
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function showProgress(visible) {
  $('progressOverlay').classList.toggle('active', visible);
}

function updateProgress(percent, text, sub) {
  if (typeof percent === 'number' && isFinite(percent)) $('progressBar').style.width = Math.max(0, Math.min(100, percent)) + '%';
  if (text) $('progressText').textContent = text;
  if (sub) $('progressSub').textContent = sub;
}

function showSuccessOverlay(blob, filename, info) {
  appState.resultBlob = blob;
  appState.resultName = filename;
  $('successInfo').textContent = info || `${filename} başarıyla oluşturuldu.`;
  showProgress(false);
  $('successOverlay').classList.add('active');
}

let toastTimeout;
function showToast(message, isError = false) {
  clearTimeout(toastTimeout);
  const toast = $('toast');
  toast.textContent = message;
  toast.className = 'toast show' + (isError ? ' error' : '');
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

function createFileUploadUI(container, { accept, multiple, icon, title, subtitle, formats, onFiles }) {
  const id = 'fileInput_' + Date.now();
  container.innerHTML = `
    <div class="upload-area" id="uploadArea_${id}">
      <input type="file" id="${id}" ${accept ? `accept="${accept}"` : ''} ${multiple ? 'multiple' : ''}>
      <div class="upload-area-content">
        <div class="upload-icon">${icon || '📁'}</div>
        <div class="upload-title">${title || 'Dosya Seçin'}</div>
        <div class="upload-subtitle">${subtitle || 'Dokunarak dosyanızı seçin'}</div>
        ${formats ? `<div class="upload-formats">${formats.map(f => `<span class="format-badge">${f}</span>`).join('')}</div>` : ''}
      </div>
    </div>
    <div class="preview-section" id="preview_${id}" style="display:none;">
      <div class="preview-header">
        <h3 id="previewTitle_${id}">0 dosya seçildi</h3>
        <button class="clear-all-btn" id="clearBtn_${id}">🗑 Temizle</button>
      </div>
      <div class="preview-grid" id="previewGrid_${id}"></div>
    </div>
  `;

  const input = $(id);
  const uploadArea = $(`uploadArea_${id}`);
  const preview = $(`preview_${id}`);
  const previewTitle = $(`previewTitle_${id}`);
  const previewGrid = $(`previewGrid_${id}`);
  const clearBtn = $(`clearBtn_${id}`);
  let files = [];

  uploadArea.addEventListener('click', () => input.click());

  uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragover'); });
  uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragover'));
  uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    addFiles(Array.from(e.dataTransfer.files));
  });

  input.addEventListener('change', () => {
    addFiles(Array.from(input.files));
    input.value = '';
  });

  clearBtn.addEventListener('click', () => {
    files = [];
    appState.currentFiles = [];
    updatePreview();
    onFiles([]);
  });

  function addFiles(newFiles) {
    if (multiple) {
      files.push(...newFiles);
    } else {
      files = [newFiles[0]];
    }
    appState.currentFiles = files;
    updatePreview();
    onFiles(files);
    showToast(`✅ ${newFiles.length} dosya eklendi`);
  }

  function updatePreview() {
    if (files.length === 0) {
      preview.style.display = 'none';
      return;
    }
    preview.style.display = 'block';
    previewTitle.textContent = `${files.length} dosya seçildi`;

    previewGrid.innerHTML = files.map((f, i) => {
      const isImg = f.type.startsWith('image/');
      if (isImg) {
        const url = URL.createObjectURL(f);
        return `<div class="preview-item">
          <img src="${url}" alt="${f.name}">
          <button class="remove-btn" data-idx="${i}">✕</button>
          <span class="order-badge">${i + 1}</span>
        </div>`;
      }
      const ext = f.name.split('.').pop().toUpperCase();
      const icon = ext === 'PDF' ? '📕' : ext === 'TXT' ? '📝' : '📎';
      return `<div class="preview-item">
        <div class="file-icon">
          <span class="icon">${icon}</span>
          <span class="name">${f.name.length > 20 ? f.name.substring(0, 17) + '...' : f.name}</span>
        </div>
        <button class="remove-btn" data-idx="${i}">✕</button>
        <span class="order-badge">${i + 1}</span>
      </div>`;
    }).join('');

    previewGrid.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        files.splice(parseInt(btn.dataset.idx), 1);
        appState.currentFiles = files;
        updatePreview();
        onFiles(files);
      });
    });
  }

  return { getFiles: () => files, clear: () => { files = []; updatePreview(); } };
}


// ═══════════════════════════════════════════════════════════
// KÜTÜPHANE YÜKLEYİCİ — kütüphaneler sadece ilgili araç kullanılınca indirilir
// (uygulamanın ilk açılışı hızlı olsun, mobil veri harcanmasın diye)
// ═══════════════════════════════════════════════════════════

const VENDOR = 'vendor/';
const LIBS = {
  pdfjs: { src: 'pdf.min.js', ready: () => window.pdfjsLib, init: () => { pdfjsLib.GlobalWorkerOptions.workerSrc = VENDOR + 'pdf.worker.min.js' + ASSET_V; } },
  pdflib: { src: 'pdf-lib.min.js', ready: () => window.PDFLib },
  fontkit: { src: 'fontkit.min.js', ready: () => window.fontkit },
  mammoth: { src: 'mammoth.min.js', ready: () => window.mammoth },
  qrcode: { src: 'qrcode.js', ready: () => window.qrcode },
  barcode: { src: 'JsBarcode.min.js', ready: () => window.JsBarcode },
  marked: { src: 'marked.min.js', ready: () => window.marked },
  mediabunny: { src: 'mediabunny.min.js', ready: () => window.Mediabunny },
  aac: { src: 'mediabunny-aac.min.js', ready: () => window.MediabunnyAacEncoder, deps: ['mediabunny'] },
  mp3: { src: 'mediabunny-mp3.min.js', ready: () => window.MediabunnyMp3Encoder, deps: ['mediabunny'] },
  jszip: { src: 'jszip.min.js', ready: () => window.JSZip },
  docxmerge: { src: '../docx-merge.js', ready: () => window.DocxMerge, deps: ['jszip'] },
  tesseract: { src: 'tesseract/tesseract.min.js', ready: () => window.Tesseract },
};
const _libPromises = {};

// Uygulama dosyasını indirir ve gerçekten o dosya olduğunu doğrular. Şirket ağları dosyayı
// incelerken yerine bir HTML sayfası gönderebilir; inceleme bitene kadar tekrar denenir.
const ASSET_V = '?v=2';
async function fetchAsset(path) {
  const end = Date.now() + 90000;
  for (let n = 0; ; n++) {
    let blocked = false;
    try {
      const r = await fetch(path + ASSET_V, n ? { cache: 'reload' } : {});
      const html = /text\/html/i.test(r.headers.get('content-type') || '');
      if (r.ok && !html) return r;
      if (r.status === 404 && !html) throw Object.assign(new Error(path + ' bulunamadı.'), { fatal: true });
      blocked = true;
    } catch (e) {
      if (e.fatal) throw e;
    }
    if (Date.now() > end || (!blocked && n >= 3)) {
      throw new Error(blocked
        ? 'Bulunduğunuz ağ, aracın gerekli dosyasını engelliyor ya da hâlâ inceliyor. Birkaç dakika sonra tekrar deneyin.'
        : 'Gerekli dosya indirilemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.');
    }
    if (blocked) updateProgress(null, 'Gerekli dosya bekleniyor...', 'Ağınız dosyayı inceliyor, bitince kendiliğinden devam edecek');
    await new Promise(res => setTimeout(res, n < 3 ? 1500 : 4000));
  }
}

function loadLib(name) {
  const lib = LIBS[name];
  if (!lib) return Promise.reject(new Error('Bilinmeyen kütüphane: ' + name));
  if (lib.ready()) return Promise.resolve();
  if (_libPromises[name]) return _libPromises[name];
  _libPromises[name] = (async () => {
    if (lib.deps) await loadLibs(lib.deps);
    const url = URL.createObjectURL(await (await fetchAsset(VENDOR + lib.src)).blob());
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Kütüphane çalıştırılamadı: ' + lib.src));
      document.head.appendChild(s);
    }).finally(() => URL.revokeObjectURL(url));
    if (!lib.ready()) throw new Error('Kütüphane başlatılamadı: ' + name);
    if (lib.init) lib.init();
  })();
  _libPromises[name].catch(() => { delete _libPromises[name]; });
  return _libPromises[name];
}

function loadLibs(names) { return Promise.all(names.map(loadLib)); }

// Bir araç işlemini standart şekilde çalıştırır: ilerleme ekranı + hata yakalama
async function runTask(title, fn) {
  showProgress(true);
  updateProgress(3, title, 'Hazırlanıyor...');
  try {
    await fn();
  } catch (err) {
    console.error(err);
    showProgress(false);
    showToast('❌ ' + friendlyError(err), true);
  }
}

function friendlyError(err) {
  const m = (err && err.message) || String(err);
  if (/password|encrypted|şifre/i.test(m) && /incorrect|invalid|wrong|yanlış/i.test(m)) return 'Şifre yanlış.';
  if (/encrypted/i.test(m)) return 'Bu PDF şifreli. Önce "PDF Şifre Kaldırma" aracıyla şifresini kaldırın.';
  if (/Invalid PDF|No PDF header|Failed to parse/i.test(m)) return 'Dosya geçerli bir PDF değil veya bozuk.';
  return m;
}

// ─── Dosya adı yardımcıları ─────────────────────────────
function baseName(name) { return (name || 'dosya').replace(/\.[^.]+$/, ''); }
function extOf(name) { const m = /\.([^.]+)$/.exec(name || ''); return m ? m[1].toLowerCase() : ''; }

// ─── Resim yardımcıları ─────────────────────────────────
// EXIF yönünü uygular, HEIC dışındaki tüm tarayıcı formatlarını açar
async function decodeImage(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch (e) {
    const url = URL.createObjectURL(file);
    try { return await loadImage(url); }
    catch (e2) { throw new Error(`${file.name} açılamadı. Desteklenmeyen resim formatı olabilir.`); }
    finally { setTimeout(() => URL.revokeObjectURL(url), 5000); }
  }
}

function canvasToBlob(canvas, type = 'image/png', quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(b => b ? resolve(b) : reject(new Error('Resim oluşturulamadı (çok büyük olabilir).')), type, quality);
  });
}

// Girdi formatını korur (JPG→JPG, PNG→PNG, WEBP→WEBP); diğerleri PNG olur
function outputTypeFor(file) {
  const t = (file.type || '').toLowerCase();
  if (t === 'image/jpeg' || /\.jpe?g$/i.test(file.name)) return { mime: 'image/jpeg', ext: 'jpg', quality: 0.92 };
  if (t === 'image/webp' || /\.webp$/i.test(file.name)) return { mime: 'image/webp', ext: 'webp', quality: 0.92 };
  return { mime: 'image/png', ext: 'png' };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

// ─── ZIP oluşturucu (sıkıştırmasız, bağımlılıksız) ──────
// Telefonlar art arda birden fazla indirmeyi engellediği için çoklu çıktılar tek ZIP olarak verilir.
const _crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = _crcTable[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }

async function makeZip(entries) {
  // entries: [{name, blob}]
  const enc = new TextEncoder();
  const parts = [], central = [];
  let offset = 0;
  const used = new Set();
  const d = new Date();
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const e of entries) {
    let name = e.name, i = 2;
    while (used.has(name)) name = baseName(e.name) + ` (${i++}).` + extOf(e.name);
    used.add(name);
    const nameBytes = enc.encode(name);
    const data = new Uint8Array(await e.blob.arrayBuffer());
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true);
    local.setUint16(8, 0, true); local.setUint16(10, dosTime, true); local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true); local.setUint16(28, 0, true);
    parts.push(local.buffer, nameBytes, data);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true);
    cen.setUint16(10, 0, true); cen.setUint16(12, dosTime, true); cen.setUint16(14, dosDate, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameBytes.length, true); cen.setUint32(42, offset, true);
    central.push(cen.buffer, nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const cenSize = central.reduce((s, p) => s + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
  end.setUint32(12, cenSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}

// Tek çıktı → doğrudan, birden fazla → ZIP
async function deliverOutputs(outputs, zipName, info) {
  if (!outputs.length) throw new Error('Hiçbir dosya işlenemedi.');
  if (outputs.length === 1) {
    showSuccessOverlay(outputs[0].blob, outputs[0].name, info || `${outputs[0].name} hazır (${formatFileSize(outputs[0].blob.size)})`);
    return;
  }
  updateProgress(97, 'ZIP hazırlanıyor...', `${outputs.length} dosya`);
  const zip = await makeZip(outputs);
  showSuccessOverlay(zip, zipName, info || `${outputs.length} dosya tek ZIP içinde (${formatFileSize(zip.size)})`);
}

// ─── PDF yardımcıları ───────────────────────────────────
async function loadPdfDoc(file, opts = {}) {
  await loadLib('pdflib');
  const buf = await file.arrayBuffer();
  try {
    return await PDFLib.PDFDocument.load(buf, opts);
  } catch (e) {
    if (/encrypt/i.test(e.message) && opts.password === undefined) {
      throw new Error('Bu PDF şifreli. Önce "PDF Şifre Kaldırma" aracıyla şifresini kaldırın.');
    }
    throw e;
  }
}

async function savePdf(doc, name, info) {
  updateProgress(92, 'PDF kaydediliyor...', '');
  const bytes = await doc.save({ useObjectStreams: true });
  const blob = new Blob([bytes], { type: 'application/pdf' });
  showSuccessOverlay(blob, name, info + ` (${formatFileSize(blob.size)})`);
}

// "1-3, 5, 8-" gibi aralıkları sıfır tabanlı sayfa indekslerine çevirir; hatalı girişte açıklayıcı hata verir
function parsePageRange(text, maxPage) {
  const indices = new Set();
  const parts = String(text).split(/[,;]+/).map(s => s.trim()).filter(Boolean);
  if (!parts.length) throw new Error('Sayfa numarası girin (örn: 1-3, 5).');
  for (const part of parts) {
    const m = /^(\d*)\s*[-–]\s*(\d*)$/.exec(part);
    if (m) {
      const a = m[1] ? parseInt(m[1]) : 1;
      const b = m[2] ? parseInt(m[2]) : maxPage;
      if (a > b) throw new Error(`"${part}" aralığı hatalı.`);
      for (let i = a; i <= Math.min(b, maxPage); i++) if (i >= 1) indices.add(i - 1);
    } else if (/^\d+$/.test(part)) {
      const n = parseInt(part);
      if (n < 1 || n > maxPage) throw new Error(`${n}. sayfa yok (PDF ${maxPage} sayfa).`);
      indices.add(n - 1);
    } else {
      throw new Error(`"${part}" anlaşılamadı. Örnek: 1-3, 5, 7-10`);
    }
  }
  if (!indices.size) throw new Error(`Girilen sayfalar PDF'te yok (PDF ${maxPage} sayfa).`);
  return Array.from(indices).sort((a, b) => a - b);
}

// Türkçe karakterleri destekleyen yazı tipini PDF'e gömer
const _fontCache = {};
async function fetchFont(file) {
  if (!_fontCache[file]) {
    _fontCache[file] = fetchAsset(VENDOR + 'fonts/' + file).then(r => r.arrayBuffer());
    _fontCache[file].catch(() => { delete _fontCache[file]; });
  }
  return _fontCache[file];
}
async function embedUnicodeFont(doc, style = 'Regular') {
  await loadLibs(['pdflib', 'fontkit']);
  doc.registerFontkit(window.fontkit);
  return doc.embedFont(await fetchFont(`LiberationSans-${style}.ttf`), { subset: true });
}


// ═══════════════════════════════════════════════════════════
// PDF ARAÇLARI
// ═══════════════════════════════════════════════════════════

function pdfToolShell(workspace, { inputs = '', info = '', button, btnId, btnClass = 'tool-btn-primary', extra = '' }) {
  loadLib('pdflib').catch(() => {}); // siz dosya seçerken hazır olsun
  workspace.innerHTML = `<div id="fileUploadContainer"></div>
    ${inputs}
    ${info ? `<div class="info-card"><span class="info-icon">💡</span><p>${info}</p></div>` : ''}
    <div class="tool-btn-row"><button class="tool-btn ${btnClass}" id="${btnId}" disabled>${button}</button></div>
    ${extra}`;
}

// ─── Word → PDF ─────────────────────────────────────────
function renderFileConverter(workspace) {
  pdfToolShell(workspace, {
    btnId: 'convertBtn', button: '⚡ PDF\'e Dönüştür',
    info: 'Dosyanız tamamen tarayıcıda işlenir, hiçbir sunucuya gönderilmez. Başlıklar, kalın/italik yazılar, listeler, tablolar ve resimler korunur; PDF\'teki metin seçilebilir ve aranabilir olur.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.docx', multiple: false, icon: '📝', title: 'Word Dosyası Seçin',
    subtitle: 'Dönüştürmek istediğiniz .docx dosyasını seçin', formats: ['DOCX'],
    onFiles: files => { $('convertBtn').disabled = !files.length; }
  });
  $('convertBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    runTask('Word → PDF', () => convertWordToPdf(file));
  });
}

async function convertWordToPdf(file) {
  if (/\.doc$/i.test(file.name)) throw new Error('Eski .doc formatı desteklenmiyor. Dosyayı Word\'de açıp "Farklı Kaydet → .docx" yapın.');
  updateProgress(10, 'Word dosyası okunuyor...', file.name);
  await loadLibs(['mammoth', 'pdflib', 'fontkit']);
  let html;
  try {
    html = (await mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() }, {
      styleMap: ["p[style-name='Title'] => h1.title:fresh", "p[style-name='Subtitle'] => h2:fresh", "p[style-name='Puesto'] => h1:fresh", "p[style-name='Konu Başlığı'] => h1:fresh", "p[style-name='Quote'] => blockquote:fresh"],
    })).value;
  } catch (e) {
    throw new Error('Word dosyası okunamadı. Dosyanın bozuk olmadığından ve .docx formatında olduğundan emin olun.');
  }
  updateProgress(35, 'Sayfa düzeni hazırlanıyor...', 'Yazı tipleri yükleniyor');
  const doc = await PDFLib.PDFDocument.create();
  const fonts = {
    r: await embedUnicodeFont(doc, 'Regular'), b: await embedUnicodeFont(doc, 'Bold'),
    i: await embedUnicodeFont(doc, 'Italic'), bi: await embedUnicodeFont(doc, 'BoldItalic'),
  };
  updateProgress(55, 'PDF oluşturuluyor...', '');
  const layout = new PdfLayout(doc, fonts);
  const body = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html').body;
  await layout.renderBlocks(body.childNodes, 0);
  if (doc.getPageCount() === 0) layout.newPage();
  doc.setTitle(baseName(file.name));
  await savePdf(doc, baseName(file.name) + '.pdf', `Word → PDF: ${doc.getPageCount()} sayfa`);
}

class PdfLayout {
  constructor(doc, fonts) {
    this.doc = doc; this.fonts = fonts;
    this.W = 595.28; this.H = 841.89; this.M = 56;
    this.page = null; this.y = 0;
  }
  get contentW() { return this.W - 2 * this.M; }
  newPage() { this.page = this.doc.addPage([this.W, this.H]); this.y = this.H - this.M; }
  ensure(h) { if (!this.page || this.y - h < this.M) this.newPage(); }
  font(st) { return st.b && st.i ? this.fonts.bi : st.b ? this.fonts.b : st.i ? this.fonts.i : this.fonts.r; }

  // Satır içi öğeleri [{text, b, i, u, img}] parçalarına ayırır
  collectRuns(nodes, st = {}, out = []) {
    for (const n of nodes) {
      if (n.nodeType === 3) { out.push({ text: n.textContent.replace(/[\t\r\n]+/g, ' '), ...st }); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName.toLowerCase();
      if (tag === 'br') { out.push({ br: true }); continue; }
      if (tag === 'img') { out.push({ img: n.getAttribute('src') }); continue; }
      const s2 = { ...st };
      if (tag === 'strong' || tag === 'b') s2.b = true;
      if (tag === 'em' || tag === 'i') s2.i = true;
      if (tag === 'u' || tag === 'a') s2.u = true;
      this.collectRuns(n.childNodes, s2, out);
    }
    return out;
  }

  // Parçaları verilen genişliğe göre satırlara böler
  wrap(runs, size, width) {
    const lines = []; let line = [], lw = 0;
    const push = () => { lines.push(line); line = []; lw = 0; };
    for (const r of runs) {
      if (r.br) { push(); continue; }
      const f = this.font(r);
      const tokens = r.text.split(/(\s+)/);
      for (let tok of tokens) {
        if (!tok) continue;
        if (/^\s+$/.test(tok)) { if (line.length) { const w = f.widthOfTextAtSize(' ', size); line.push({ ...r, text: ' ', w }); lw += w; } continue; }
        let w = f.widthOfTextAtSize(tok, size);
        if (lw + w > width && line.length) { while (line.length && line[line.length - 1].text === ' ') lw -= line.pop().w; push(); }
        while (w > width) { // çok uzun kelimeyi böl
          let k = tok.length;
          while (k > 1 && f.widthOfTextAtSize(tok.slice(0, k), size) > width) k--;
          lines.push([{ ...r, text: tok.slice(0, k), w: f.widthOfTextAtSize(tok.slice(0, k), size) }]);
          tok = tok.slice(k); w = f.widthOfTextAtSize(tok, size);
        }
        line.push({ ...r, text: tok, w }); lw += w;
      }
    }
    if (line.length) push();
    return lines;
  }

  drawLines(lines, size, x, lineH, color) {
    for (const line of lines) {
      this.ensure(lineH);
      this.y -= lineH;
      let cx = x;
      for (const seg of line) {
        if (seg.text !== ' ') {
          this.page.drawText(seg.text, { x: cx, y: this.y + lineH * 0.25, size, font: this.font(seg), color: color || PDFLib.rgb(0.1, 0.1, 0.1) });
          if (seg.u) this.page.drawLine({ start: { x: cx, y: this.y + lineH * 0.25 - 1.5 }, end: { x: cx + seg.w, y: this.y + lineH * 0.25 - 1.5 }, thickness: 0.6, color: PDFLib.rgb(0.2, 0.2, 0.2) });
        }
        cx += seg.w;
      }
    }
  }

  async paragraph(node, { size = 11, bold = false, indent = 0, prefix = '', before = 0, after = 6 }) {
    const runs = this.collectRuns(node.childNodes, bold ? { b: true } : {});
    const textRuns = [], imgs = [];
    for (const r of runs) (r.img ? imgs : textRuns).push(r);
    const hasText = textRuns.some(r => r.br || r.text.trim());
    if (hasText) {
      this.y -= before;
      const lineH = size * 1.4;
      const x = this.M + indent;
      let lines;
      if (prefix) {
        const pw = this.fonts.r.widthOfTextAtSize(prefix + ' ', size);
        lines = this.wrap(textRuns, size, this.contentW - indent - pw);
        this.ensure(lineH);
        this.page.drawText(prefix, { x, y: this.y - lineH + lineH * 0.25, size, font: this.fonts.r, color: PDFLib.rgb(0.1, 0.1, 0.1) });
        this.drawLines(lines, size, x + pw, lineH);
      } else {
        lines = this.wrap(textRuns, size, this.contentW - indent);
        this.drawLines(lines, size, x, lineH);
      }
      this.y -= after;
    } else if (!imgs.length) {
      this.y -= size * 0.8; // boş paragraf = boşluk
    }
    for (const im of imgs) await this.image(im.img);
  }

  async image(src) {
    if (!src || !src.startsWith('data:')) return;
    try {
      let embedded;
      if (/^data:image\/png/i.test(src)) embedded = await this.doc.embedPng(src);
      else if (/^data:image\/jpe?g/i.test(src)) embedded = await this.doc.embedJpg(src);
      else { // gif/bmp/tiff vb. → PNG'ye çevir
        const img = await loadImage(src);
        const c = makeCanvas(img.naturalWidth, img.naturalHeight); c.getContext('2d').drawImage(img, 0, 0);
        embedded = await this.doc.embedPng(await (await canvasToBlob(c)).arrayBuffer());
      }
      let w = embedded.width * 0.75, h = embedded.height * 0.75; // px → pt
      const maxH = this.H - 2 * this.M;
      const s = Math.min(1, this.contentW / w, maxH / h);
      w *= s; h *= s;
      this.ensure(h + 6);
      this.y -= h;
      this.page.drawImage(embedded, { x: this.M, y: this.y, width: w, height: h });
      this.y -= 8;
    } catch (e) { console.warn('Resim atlandı', e); }
  }

  async table(node) {
    const rows = Array.from(node.querySelectorAll(':scope > tbody > tr, :scope > thead > tr, :scope > tr'));
    if (!rows.length) return;
    const cols = Math.max(...rows.map(r => r.children.length));
    const size = 9.5, lineH = size * 1.35, pad = 4;
    // Sütun genişliği: içerik uzunluğuna göre, en az %8
    const weights = new Array(cols).fill(1);
    rows.forEach(r => Array.from(r.children).forEach((c, i) => { weights[i] = Math.max(weights[i], Math.min(40, c.textContent.length)); }));
    const total = weights.reduce((a, b) => a + b, 0);
    const widths = weights.map(w => Math.max(this.contentW * 0.08, this.contentW * w / total));
    const scale = this.contentW / widths.reduce((a, b) => a + b, 0);
    for (let i = 0; i < widths.length; i++) widths[i] *= scale;
    this.y -= 4;
    for (const row of rows) {
      const cells = Array.from(row.children);
      const cellLines = cells.map((c, i) => {
        const isTh = c.tagName.toLowerCase() === 'th';
        const runs = [];
        Array.from(c.childNodes).forEach((n, k) => {
          if (k > 0 && n.nodeType === 1 && /^(p|div|ul|ol)$/i.test(n.tagName)) runs.push({ br: true });
          runs.push(...this.collectRuns([n], isTh ? { b: true } : {}).filter(r => !r.img));
        });
        return this.wrap(runs, size, widths[i] - 2 * pad);
      });
      const rowH = Math.max(lineH, ...cellLines.map(l => l.length * lineH)) + 2 * pad;
      this.ensure(rowH);
      const top = this.y;
      let x = this.M;
      cells.forEach((c, i) => {
        this.page.drawRectangle({ x, y: top - rowH, width: widths[i], height: rowH, borderColor: PDFLib.rgb(0.55, 0.55, 0.55), borderWidth: 0.6 });
        let ly = top - pad;
        for (const line of cellLines[i]) {
          ly -= lineH;
          if (ly < this.M - lineH) break;
          let cx = x + pad;
          for (const seg of line) {
            if (seg.text !== ' ') this.page.drawText(seg.text, { x: cx, y: ly + lineH * 0.25, size, font: this.font(seg), color: PDFLib.rgb(0.1, 0.1, 0.1) });
            cx += seg.w;
          }
        }
        x += widths[i];
      });
      this.y = top - rowH;
    }
    this.y -= 10;
  }

  async list(node, depth) {
    const ordered = node.tagName.toLowerCase() === 'ol';
    let n = 1;
    for (const li of Array.from(node.children)) {
      if (li.tagName.toLowerCase() !== 'li') continue;
      const inline = document.createElement('span');
      const nested = [];
      for (const ch of Array.from(li.childNodes)) {
        if (ch.nodeType === 1 && /^(ul|ol)$/i.test(ch.tagName)) nested.push(ch);
        else inline.appendChild(ch.cloneNode(true));
      }
      await this.paragraph(inline, { indent: 14 + depth * 18, prefix: ordered ? `${n++}.` : (depth % 2 ? '◦' : '•'), after: 3 });
      for (const ns of nested) await this.list(ns, depth + 1);
    }
    this.y -= 4;
  }

  async renderBlocks(nodes, depth) {
    const H = { h1: 20, h2: 16, h3: 14, h4: 12.5, h5: 12, h6: 11 };
    for (const n of Array.from(nodes)) {
      if (n.nodeType === 3) { if (n.textContent.trim()) { const p = document.createElement('p'); p.textContent = n.textContent; await this.paragraph(p, {}); } continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName.toLowerCase();
      if (!this.page) this.newPage();
      if (tag === 'h1' && n.classList.contains('title')) await this.paragraph(n, { size: 26, bold: true, after: 14 });
      else if (H[tag]) await this.paragraph(n, { size: H[tag], bold: true, before: H[tag] * 0.5, after: H[tag] * 0.35 });
      else if (tag === 'p') await this.paragraph(n, {});
      else if (tag === 'ul' || tag === 'ol') await this.list(n, depth);
      else if (tag === 'table') await this.table(n);
      else if (tag === 'img') await this.image(n.getAttribute('src'));
      else if (tag === 'blockquote') await this.paragraph(n, { indent: 24 });
      else await this.renderBlocks(n.childNodes, depth);
    }
  }
}

// ─── Resim → PDF ────────────────────────────────────────
function renderImgToPdf(workspace) {
  pdfToolShell(workspace, {
    btnId: 'convertBtn', button: '⚡ PDF Oluştur',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">📄 Sayfa Boyutu</label>
        <select class="tool-select" id="imgPdfPage">
          <option value="fit">Resim boyutunda (kenar boşluksuz)</option>
          <option value="a4">A4 (kenar boşluklu, yazdırmaya uygun)</option>
        </select>
      </div>`,
    info: 'Seçtiğiniz resimler sırasıyla <strong>tek bir PDF</strong> dosyasında birleştirilir. Her resim ayrı bir sayfa olur. Telefon fotoğraflarının yönü otomatik düzeltilir.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '🖼️', title: 'Resim Ekle',
    subtitle: 'PDF\'e dönüştürmek istediğiniz resimleri seçin', formats: ['JPG', 'PNG', 'WEBP', 'BMP', 'GIF'],
    onFiles: files => { $('convertBtn').disabled = !files.length; }
  });
  $('convertBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (!files.length) return;
    const mode = $('imgPdfPage').value;
    runTask('PDF oluşturuluyor...', async () => {
      await loadLib('pdflib');
      const doc = await PDFLib.PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        updateProgress(5 + (i / files.length) * 85, `Resim işleniyor (${i + 1}/${files.length})`, files[i].name);
        const bmp = await decodeImage(files[i]);
        const isPng = /png|gif/i.test(files[i].type);
        const c = makeCanvas(bmp.width, bmp.height);
        const ctx = c.getContext('2d');
        if (!isPng) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(bmp, 0, 0);
        const bytes = await (await canvasToBlob(c, isPng ? 'image/png' : 'image/jpeg', 0.92)).arrayBuffer();
        const img = isPng ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        if (mode === 'a4') {
          const landscape = img.width > img.height;
          const [pw, ph] = landscape ? [841.89, 595.28] : [595.28, 841.89];
          const m = 28, s = Math.min((pw - 2 * m) / img.width, (ph - 2 * m) / img.height);
          const page = doc.addPage([pw, ph]);
          page.drawImage(img, { x: (pw - img.width * s) / 2, y: (ph - img.height * s) / 2, width: img.width * s, height: img.height * s });
        } else {
          // 1 px = 0,75 pt; çok büyük resimler en fazla ~A3 boyutuna ölçeklenir
          const s = Math.min(0.75, 1190 / Math.max(img.width, img.height));
          const page = doc.addPage([img.width * s, img.height * s]);
          page.drawImage(img, { x: 0, y: 0, width: img.width * s, height: img.height * s });
        }
        if (bmp.close) bmp.close();
      }
      await savePdf(doc, files.length === 1 ? baseName(files[0].name) + '.pdf' : 'Resimler.pdf', `${files.length} resim → PDF`);
    });
  });
}

// ─── Word Birleştirme ───────────────────────────────────
function renderWordMerge(workspace) {
  pdfToolShell(workspace, {
    btnId: 'wordMergeBtn', button: '🗂️ Word Dosyalarını Birleştir',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔢 Sıralama</label>
        <select class="tool-select" id="wordOrder">
          <option value="name">Dosya adına göre (1, 2, 10…)</option>
          <option value="picked">Seçtiğim sırayla</option>
        </select>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">🖨️ Yazdırma Şekli</label>
        <select class="tool-select" id="wordDuplex">
          <option value="0">Tek taraflı (her belge yeni sayfada başlar)</option>
          <option value="1">Arkalı önlü (her belge yeni kağıtta başlar)</option>
        </select>
      </div>
      <ol id="wordOrderList" style="margin:0 0 1rem 1.4rem;font-size:0.8rem;color:var(--text-secondary);overflow-wrap:anywhere;"></ol>`,
    info: 'Her belgenin yazı tipi, üst/alt bilgisi, tabloları, resimleri ve sayfa yönü korunur; sayfa numaraları her belgede 1\'den başlar. Dosyalar cihazınızdan çıkmaz.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document', multiple: true, icon: '🗂️', title: 'Word Dosyalarını Seçin',
    subtitle: 'Hepsini birden seçebilirsiniz', formats: ['DOCX'],
    onFiles: () => sync(),
  });
  const ordered = () => {
    const f = [...uploader.getFiles()];
    return $('wordOrder').value === 'name' ? f.sort((a, b) => a.name.localeCompare(b.name, 'tr', { numeric: true, sensitivity: 'base' })) : f;
  };
  const sync = () => {
    const f = ordered();
    $('wordMergeBtn').disabled = f.length < 2;
    $('wordOrderList').innerHTML = f.map(x => `<li>${escapeHtml(x.name)}</li>`).join('');
  };
  $('wordOrder').addEventListener('change', sync);
  $('wordMergeBtn').addEventListener('click', () => {
    const files = ordered(), duplex = $('wordDuplex').value === '1';
    if (files.length < 2) return;
    const old = files.filter(f => !/\.docx$/i.test(f.name));
    if (old.length) return showToast(`⚠️ ${old[0].name} .docx değil. Word'de açıp "Farklı Kaydet → .docx" yapın.`, true);
    runTask('Word dosyaları birleştiriliyor...', async () => {
      await loadLib('docxmerge');
      const blob = await DocxMerge.merge(files, { duplex, onProgress: (p, name) => updateProgress(5 + p * 90, `${files.length} belge birleştiriliyor`, name) });
      showSuccessOverlay(blob, 'Birlestirilmis.docx', `${files.length} Word belgesi birleştirildi (${formatFileSize(blob.size)})`);
    });
  });
}

// ─── PDF Birleştirme ────────────────────────────────────
function renderPdfMerge(workspace) {
  pdfToolShell(workspace, {
    btnId: 'mergeBtn', button: '⚡ PDF\'leri Birleştir',
    info: 'Birden fazla PDF dosyasını seçin ve hepsini tek bir PDF\'te birleştirin. Dosyalar seçim sırasına göre birleştirilir (kutucuklardaki numaralar sırayı gösterir).',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: true, icon: '📎', title: 'PDF Dosyalarını Seçin',
    subtitle: 'Birleştirmek istediğiniz PDF\'leri seçin', formats: ['PDF'],
    onFiles: files => { $('mergeBtn').disabled = files.length < 2; }
  });
  $('mergeBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (files.length < 2) return;
    runTask('PDF\'ler birleştiriliyor...', async () => {
      await loadLib('pdflib');
      const merged = await PDFLib.PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        updateProgress(5 + (i / files.length) * 85, `Birleştiriliyor (${i + 1}/${files.length})`, files[i].name);
        let src;
        try { src = await loadPdfDoc(files[i]); }
        catch (e) { throw new Error(`${files[i].name}: ${friendlyError(e)}`); }
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach(p => merged.addPage(p));
      }
      await savePdf(merged, 'Birlestirilmis.pdf', `${files.length} PDF birleştirildi, toplam ${merged.getPageCount()} sayfa`);
    });
  });
}

// ─── PDF Bölme ──────────────────────────────────────────
function renderPdfSplit(workspace) {
  pdfToolShell(workspace, {
    btnId: 'splitBtn', button: '⚡ PDF\'i Böl',
    inputs: `<div id="splitOptions" style="display:none;margin-top:1rem;">
        <div class="tool-input-group">
          <label class="tool-label">✂️ Bölme Şekli</label>
          <select class="tool-select" id="splitMode">
            <option value="range">Seçtiğim sayfaları tek PDF yap</option>
            <option value="each">Her sayfayı ayrı PDF yap (ZIP)</option>
            <option value="each-range">Seçtiğim sayfaları ayrı ayrı PDF yap (ZIP)</option>
          </select>
        </div>
        <div class="tool-input-group" id="splitRangeGroup">
          <label class="tool-label">Sayfa Aralığı (örn: 1-3, 5, 7-10)</label>
          <input type="text" class="tool-input" id="splitRange" placeholder="1-3, 5, 7-10">
        </div>
      </div>`,
    info: 'PDF\'ten istediğiniz sayfaları ayırın. Virgülle ayrılmış sayfa numaraları veya aralıklar yazın.',
  });
  let pageCount = 0;
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '✂️', title: 'PDF Dosyası Seçin',
    subtitle: 'Bölmek istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: async files => {
      $('splitBtn').disabled = true; $('splitOptions').style.display = 'none';
      if (!files.length) return;
      try {
        pageCount = (await loadPdfDoc(files[0])).getPageCount();
        $('splitOptions').style.display = 'block';
        $('splitRange').placeholder = `1-${pageCount} (toplam ${pageCount} sayfa)`;
        $('splitBtn').disabled = false;
      } catch (e) { showToast('❌ ' + friendlyError(e), true); }
    }
  });
  $('splitMode').addEventListener('change', () => { $('splitRangeGroup').style.display = $('splitMode').value === 'each' ? 'none' : 'block'; });
  $('splitBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const mode = $('splitMode').value;
    runTask('PDF bölünüyor...', async () => {
      const indices = mode === 'each' ? [...Array(pageCount).keys()] : parsePageRange($('splitRange').value, pageCount);
      const src = await loadPdfDoc(file);
      const name = baseName(file.name);
      if (mode === 'range') {
        const out = await PDFLib.PDFDocument.create();
        (await out.copyPages(src, indices)).forEach(p => out.addPage(p));
        await savePdf(out, `${name}_sayfalar.pdf`, `${indices.length} sayfa ayrıldı`);
        return;
      }
      const outputs = [];
      for (let k = 0; k < indices.length; k++) {
        updateProgress(5 + (k / indices.length) * 85, `Sayfa ${indices[k] + 1} ayrılıyor`, '');
        const out = await PDFLib.PDFDocument.create();
        const [p] = await out.copyPages(src, [indices[k]]); out.addPage(p);
        outputs.push({ name: `${name}_sayfa${indices[k] + 1}.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }) });
      }
      await deliverOutputs(outputs, `${name}_sayfalar.zip`, `${outputs.length} sayfa ayrı PDF olarak hazır`);
    });
  });
}

// ─── PDF Sıkıştırma ─────────────────────────────────────
// Metni ve vektörleri koruyarak PDF içindeki resimleri yeniden sıkıştırır.
function renderPdfCompress(workspace) {
  pdfToolShell(workspace, {
    btnId: 'compressBtn', button: '⚡ PDF\'i Sıkıştır',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">📦 Sıkıştırma Seviyesi</label>
        <select class="tool-select" id="pdfCompressLevel">
          <option value="low">Hafif (en iyi kalite)</option>
          <option value="medium" selected>Orta (önerilen)</option>
          <option value="high">Güçlü (en küçük dosya)</option>
        </select>
      </div>`,
    info: 'PDF içindeki resimler yeniden sıkıştırılır ve gereksiz büyük olanlar küçültülür. <strong>Metinler seçilebilir kalır.</strong> Taranmış belgelerde ve fotoğraflı PDF\'lerde büyük kazanç sağlar.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '📦', title: 'PDF Dosyası Seçin',
    subtitle: 'Sıkıştırmak istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: files => { $('compressBtn').disabled = !files.length; }
  });
  $('compressBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const level = { low: { q: 0.82, max: 2400 }, medium: { q: 0.68, max: 1800 }, high: { q: 0.5, max: 1300 } }[$('pdfCompressLevel').value];
    runTask('PDF sıkıştırılıyor...', async () => {
      const doc = await loadPdfDoc(file);
      const stats = await compressPdfImages(doc, level);
      updateProgress(90, 'Kaydediliyor...', '');
      const bytes = await doc.save({ useObjectStreams: true });
      let blob = new Blob([bytes], { type: 'application/pdf' });
      const orig = file.size;
      if (blob.size >= orig) {
        blob = file;
        showSuccessOverlay(blob, baseName(file.name) + '_sikistirilmis.pdf', `Bu PDF zaten optimize edilmiş, daha fazla küçültülemedi (${formatFileSize(orig)}).`);
        return;
      }
      const pct = ((orig - blob.size) / orig * 100).toFixed(0);
      showSuccessOverlay(blob, baseName(file.name) + '_sikistirilmis.pdf',
        `${formatFileSize(orig)} → ${formatFileSize(blob.size)} (%${pct} küçüldü, ${stats.done} resim yeniden sıkıştırıldı)`);
    });
  });
}

async function inflateBytes(bytes) {
  const ds = new DecompressionStream('deflate');
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

// PNG tahmin (predictor) filtrelerini geri alır
function unpredictPng(data, w, colors, bpc = 8) {
  const bpp = Math.max(1, colors * bpc / 8), rowLen = Math.ceil(w * colors * bpc / 8);
  const rows = Math.floor(data.length / (rowLen + 1));
  const out = new Uint8Array(rows * rowLen);
  for (let r = 0; r < rows; r++) {
    const ft = data[r * (rowLen + 1)], src = r * (rowLen + 1) + 1, dst = r * rowLen, prev = dst - rowLen;
    for (let i = 0; i < rowLen; i++) {
      const x = data[src + i], a = i >= bpp ? out[dst + i - bpp] : 0, b = r ? out[prev + i] : 0, c = r && i >= bpp ? out[prev + i - bpp] : 0;
      let v;
      if (ft === 1) v = x + a; else if (ft === 2) v = x + b; else if (ft === 3) v = x + ((a + b) >> 1);
      else if (ft === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      else v = x;
      out[dst + i] = v & 255;
    }
  }
  return out;
}

async function compressPdfImages(doc, { q, max }) {
  const { PDFName, PDFRawStream, PDFArray, PDFNumber, PDFDict, PDFRef } = PDFLib;
  const ctx = doc.context;
  const objs = ctx.enumerateIndirectObjects();
  const lookup = v => (v instanceof PDFRef ? ctx.lookup(v) : v);
  let done = 0, total = 0;
  const images = objs.filter(([, o]) => o instanceof PDFRawStream && lookup(o.dict.get(PDFName.of('Subtype'))) === PDFName.of('Image'));
  for (let k = 0; k < images.length; k++) {
    const [ref, obj] = images[k];
    updateProgress(10 + (k / Math.max(1, images.length)) * 75, `Resimler sıkıştırılıyor (${k + 1}/${images.length})`, '');
    try {
      const d = obj.dict;
      const get = n => lookup(d.get(PDFName.of(n)));
      if (get('ImageMask')) continue;
      const w = get('Width')?.asNumber?.() ?? get('Width')?.numberValue, h = get('Height')?.asNumber?.() ?? get('Height')?.numberValue;
      if (!w || !h || w * h < 40000) continue; // küçük simgeler kalsın
      let filter = get('Filter');
      if (filter instanceof PDFArray) { if (filter.size() !== 1) continue; filter = lookup(filter.get(0)); }
      let cs = get('ColorSpace');
      let colors = 0;
      if (cs === PDFName.of('DeviceRGB')) colors = 3;
      else if (cs === PDFName.of('DeviceGray')) colors = 1;
      else if (cs instanceof PDFArray && lookup(cs.get(0)) === PDFName.of('ICCBased')) {
        const icc = lookup(cs.get(1)); const nn = icc?.dict?.get(PDFName.of('N')); colors = nn ? (nn.asNumber?.() ?? nn.numberValue) : 0;
      }
      if (colors !== 1 && colors !== 3) continue; // CMYK/indeksli renkler olduğu gibi kalır
      if (get('Decode')) continue;
      total++;
      const raw = obj.contents;
      let bitmap;
      if (filter === PDFName.of('DCTDecode')) {
        bitmap = await createImageBitmap(new Blob([raw], { type: 'image/jpeg' }));
      } else if (filter === PDFName.of('FlateDecode')) {
        const bpc = get('BitsPerComponent'); if ((bpc?.asNumber?.() ?? bpc?.numberValue) !== 8) continue;
        let data = await inflateBytes(raw);
        const parms = get('DecodeParms');
        const pred = parms instanceof PDFDict ? lookup(parms.get(PDFName.of('Predictor'))) : null;
        const pv = pred ? (pred.asNumber?.() ?? pred.numberValue) : 1;
        if (pv >= 10) data = unpredictPng(data, w, colors);
        else if (pv !== 1) continue;
        if (data.length < w * h * colors) continue;
        const id = new ImageData(w, h);
        for (let i = 0, j = 0; i < w * h; i++, j += colors) {
          const o = i * 4;
          if (colors === 3) { id.data[o] = data[j]; id.data[o + 1] = data[j + 1]; id.data[o + 2] = data[j + 2]; }
          else { id.data[o] = id.data[o + 1] = id.data[o + 2] = data[j]; }
          id.data[o + 3] = 255;
        }
        bitmap = await createImageBitmap(id);
      } else continue;
      const s = Math.min(1, max / Math.max(w, h));
      const c = makeCanvas(w * s, h * s);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(bitmap, 0, 0, c.width, c.height);
      bitmap.close && bitmap.close();
      const jpg = new Uint8Array(await (await canvasToBlob(c, 'image/jpeg', q)).arrayBuffer());
      if (jpg.length >= raw.length * 0.95) continue;
      const nd = { Type: 'XObject', Subtype: 'Image', Width: c.width, Height: c.height, ColorSpace: 'DeviceRGB', BitsPerComponent: 8, Filter: 'DCTDecode' };
      const stream = ctx.stream(jpg, nd);
      const smask = d.get(PDFName.of('SMask')); if (smask) stream.dict.set(PDFName.of('SMask'), smask);
      const intent = d.get(PDFName.of('Intent')); if (intent) stream.dict.set(PDFName.of('Intent'), intent);
      ctx.assign(ref, stream);
      done++;
    } catch (e) { console.warn('Resim atlandı', e); }
  }
  return { done, total };
}

// ─── PDF Şifreleme (AES-256, metin korunur) ─────────────
function renderPdfEncrypt(workspace) {
  pdfToolShell(workspace, {
    btnId: 'encryptBtn', button: '🔒 Şifrele',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔑 Şifre Belirleyin</label>
        <input type="password" class="tool-input" id="pdfPassword" placeholder="PDF şifresi girin" autocomplete="new-password">
      </div>
      <div class="tool-input-group">
        <label class="tool-label">🔑 Şifre Tekrar</label>
        <input type="password" class="tool-input" id="pdfPassword2" placeholder="Şifreyi tekrar girin" autocomplete="new-password">
      </div>`,
    info: 'PDF\'e <strong>AES-256</strong> şifre eklenir; açılırken bu şifre istenir. Metinler, bağlantılar ve kalite aynen korunur. İşlem tamamen tarayıcıda yapılır.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '🔒', title: 'PDF Dosyası Seçin',
    subtitle: 'Şifrelemek istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: files => { $('encryptBtn').disabled = !files.length; }
  });
  $('encryptBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    const pw = $('pdfPassword').value, pw2 = $('pdfPassword2').value;
    if (!file) return;
    if (!pw) return showToast('⚠️ Lütfen şifre girin', true);
    if (pw2 && pw !== pw2) return showToast('⚠️ Şifreler aynı değil', true);
    runTask('PDF şifreleniyor...', async () => {
      const doc = await loadPdfDoc(file);
      doc.encrypt({ userPassword: pw, ownerPassword: pw, permissions: { printing: 'highResolution', modifying: true, copying: true, annotating: true, fillingForms: true, contentAccessibility: true, documentAssembly: true } });
      await savePdf(doc, baseName(file.name) + '_sifreli.pdf', `PDF şifrelendi (${doc.getPageCount()} sayfa). Açmak için şifre gerekecek`);
    });
  });
}

// ─── PDF Şifre Kaldırma ─────────────────────────────────
function renderPdfDecrypt(workspace) {
  pdfToolShell(workspace, {
    btnId: 'decryptBtn', button: '🔓 Şifre Kaldır',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔑 Mevcut Şifre</label>
        <input type="password" class="tool-input" id="pdfPassword" placeholder="PDF şifresini girin" autocomplete="current-password">
      </div>`,
    info: 'Şifreli PDF\'in şifresini kaldırır; yeni PDF şifre sormadan açılır. Mevcut şifreyi bilmeniz gerekir.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '🔓', title: 'Şifreli PDF Seçin',
    subtitle: 'Şifresini kaldırmak istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: files => { $('decryptBtn').disabled = !files.length; }
  });
  $('decryptBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const pw = $('pdfPassword').value;
    runTask('Şifre kaldırılıyor...', async () => {
      await loadLib('pdflib');
      const buf = await file.arrayBuffer();
      const probe = await PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
      if (!probe.isEncrypted) throw new Error('Bu PDF zaten şifresiz.');
      let doc;
      try { doc = await PDFLib.PDFDocument.load(buf, { password: pw }); }
      catch (e) { throw new Error(pw ? 'Şifre yanlış.' : 'Bu PDF için şifre gerekli.'); }
      await savePdf(doc, baseName(file.name) + '_sifresiz.pdf', `Şifre kaldırıldı (${doc.getPageCount()} sayfa)`);
    });
  });
}

// ─── PDF Döndürme ───────────────────────────────────────
function renderPdfRotate(workspace) {
  pdfToolShell(workspace, {
    btnId: 'rotateBtn', button: '🔄 Döndür',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔄 Döndürme Açısı</label>
        <select class="tool-select" id="rotateAngle">
          <option value="90">90° Saat Yönünde</option>
          <option value="180">180°</option>
          <option value="270">90° Saat Yönü Tersine</option>
        </select>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">📄 Sayfalar (boş bırakırsanız tümü döner)</label>
        <input type="text" class="tool-input" id="rotatePages" placeholder="Örn: 1-3, 5 (boş = tüm sayfalar)">
      </div>`,
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '🔄', title: 'PDF Dosyası Seçin',
    subtitle: 'Döndürmek istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: files => { $('rotateBtn').disabled = !files.length; }
  });
  $('rotateBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const angle = parseInt($('rotateAngle').value), txt = $('rotatePages').value.trim();
    runTask('PDF döndürülüyor...', async () => {
      const doc = await loadPdfDoc(file);
      const pages = doc.getPages();
      const idx = txt ? parsePageRange(txt, pages.length) : pages.map((_, i) => i);
      for (const i of idx) pages[i].setRotation(PDFLib.degrees((pages[i].getRotation().angle + angle) % 360));
      await savePdf(doc, baseName(file.name) + '_dondurulmus.pdf', `${idx.length} sayfa ${angle}° döndürüldü`);
    });
  });
}

// ─── PDF Sayfa Silme ────────────────────────────────────
function renderPdfDeletePages(workspace) {
  pdfToolShell(workspace, {
    btnId: 'deleteBtn', button: '🗑️ Sayfaları Sil', btnClass: 'tool-btn-danger',
    inputs: `<div class="tool-input-group" id="deleteOptions" style="display:none;margin-top:1rem;">
        <label class="tool-label">🗑️ Silinecek Sayfalar</label>
        <input type="text" class="tool-input" id="deletePages" placeholder="Örn: 2, 4-6">
      </div>`,
  });
  let pageCount = 0;
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '🗑️', title: 'PDF Dosyası Seçin',
    subtitle: 'Sayfalarını silmek istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: async files => {
      $('deleteBtn').disabled = true; $('deleteOptions').style.display = 'none';
      if (!files.length) return;
      try {
        pageCount = (await loadPdfDoc(files[0])).getPageCount();
        $('deleteOptions').style.display = 'block';
        $('deletePages').placeholder = `Örn: 2, 4-6 (toplam ${pageCount} sayfa)`;
        $('deleteBtn').disabled = false;
      } catch (e) { showToast('❌ ' + friendlyError(e), true); }
    }
  });
  $('deleteBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    runTask('Sayfalar siliniyor...', async () => {
      const del = parsePageRange($('deletePages').value, pageCount);
      if (del.length >= pageCount) throw new Error('Tüm sayfalar silinemez; en az bir sayfa kalmalı.');
      const doc = await loadPdfDoc(file);
      for (const i of [...del].sort((a, b) => b - a)) doc.removePage(i);
      await savePdf(doc, baseName(file.name) + '_duzenlenmis.pdf', `${del.length} sayfa silindi, ${doc.getPageCount()} sayfa kaldı`);
    });
  });
}

// ─── PDF Filigran (Türkçe karakter destekli) ────────────
function renderPdfWatermark(workspace) {
  pdfToolShell(workspace, {
    btnId: 'watermarkBtn', button: '💧 Filigran Ekle',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">💧 Filigran Metni</label>
        <input type="text" class="tool-input" id="watermarkText" placeholder="Örn: GİZLİ, TASLAK, Şirket Adı">
      </div>
      <div class="tool-input-group">
        <label class="tool-label">Yerleşim</label>
        <select class="tool-select" id="watermarkLayout">
          <option value="center">Ortada, çapraz</option>
          <option value="tile">Tüm sayfaya tekrarlı</option>
        </select>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">Renk</label>
        <select class="tool-select" id="watermarkColor">
          <option value="0.5,0.5,0.5">Gri</option>
          <option value="0.85,0.1,0.1">Kırmızı</option>
          <option value="0.1,0.3,0.85">Mavi</option>
        </select>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">Saydamlık</label>
        <div class="tool-range-container">
          <input type="range" class="tool-range" id="watermarkOpacity" min="5" max="60" value="20">
          <span class="tool-range-value" id="watermarkOpacityVal">20%</span>
        </div>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">Yazı Boyutu</label>
        <div class="tool-range-container">
          <input type="range" class="tool-range" id="watermarkSize" min="20" max="120" value="60">
          <span class="tool-range-value" id="watermarkSizeVal">60</span>
        </div>
      </div>`,
  });
  $('watermarkOpacity').addEventListener('input', e => { $('watermarkOpacityVal').textContent = e.target.value + '%'; });
  $('watermarkSize').addEventListener('input', e => { $('watermarkSizeVal').textContent = e.target.value; });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf', multiple: false, icon: '💧', title: 'PDF Dosyası Seçin',
    subtitle: 'Filigran eklemek istediğiniz PDF\'i seçin', formats: ['PDF'],
    onFiles: files => { $('watermarkBtn').disabled = !files.length; }
  });
  $('watermarkBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    const text = $('watermarkText').value.trim();
    if (!file) return;
    if (!text) return showToast('⚠️ Filigran metni girin', true);
    const opacity = parseInt($('watermarkOpacity').value) / 100;
    const baseSize = parseInt($('watermarkSize').value);
    const [r, g, b] = $('watermarkColor').value.split(',').map(Number);
    const tile = $('watermarkLayout').value === 'tile';
    runTask('Filigran ekleniyor...', async () => {
      const doc = await loadPdfDoc(file);
      const font = await embedUnicodeFont(doc, 'Bold');
      const pages = doc.getPages();
      const ang = 45 * Math.PI / 180, cos = Math.cos(ang), sin = Math.sin(ang);
      pages.forEach((page, i) => {
        updateProgress(20 + (i / pages.length) * 70, `Sayfa ${i + 1}/${pages.length}`, '');
        const { width, height } = page.getSize();
        let size = baseSize;
        const diag = Math.hypot(width, height) * (tile ? 0.45 : 0.85);
        while (font.widthOfTextAtSize(text, size) > diag && size > 8) size -= 2;
        const tw = font.widthOfTextAtSize(text, size), th = size * 0.7;
        const draw = (cx, cy) => page.drawText(text, {
          x: cx - (tw / 2) * cos + (th / 2) * sin, y: cy - (tw / 2) * sin - (th / 2) * cos,
          size, font, color: PDFLib.rgb(r, g, b), opacity, rotate: PDFLib.degrees(45),
        });
        if (tile) {
          const stepX = tw * 0.9 + size * 2, stepY = size * 4;
          for (let y = -height; y < height * 2; y += stepY) for (let x = -width; x < width * 2; x += stepX) {
            const cx = x + (Math.round(y / stepY) % 2) * stepX / 2;
            if (cx > -tw && cx < width + tw && y > -tw && y < height + tw) draw(cx, y);
          }
        } else draw(width / 2, height / 2);
      });
      await savePdf(doc, baseName(file.name) + '_filigranli.pdf', `${pages.length} sayfaya filigran eklendi`);
    });
  });
}

// ─── PDF / Resimden Metin Çekme (gerçek OCR destekli) ───
let _ocrWorker = null;
async function getOcrWorker(onLog) {
  await loadLib('tesseract');
  if (_ocrWorker) { _ocrWorker._log = onLog; return _ocrWorker; }
  const abs = p => new URL(VENDOR + p, location.href).href;
  const holder = { _log: onLog };
  const worker = await Tesseract.createWorker('tur+eng', 1, {
    workerPath: abs('tesseract/worker.min.js'),
    corePath: abs('tesseract/'),
    langPath: abs('tesseract/lang'),
    gzip: true,
    logger: m => holder._log && holder._log(m),
  });
  _ocrWorker = Object.assign(worker, holder);
  return _ocrWorker;
}

function renderPdfOcr(workspace) {
  pdfToolShell(workspace, {
    btnId: 'ocrBtn', button: '🔍 Metin Çıkar',
    info: 'PDF\'teki metin doğrudan çıkarılır. <strong>Taranmış belgeler ve fotoğraflar</strong> için Türkçe+İngilizce OCR (yazı tanıma) otomatik devreye girer. İlk OCR kullanımında ~6 MB dil verisi indirilir.',
    extra: '<div id="ocrResult"></div>',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: '.pdf,application/pdf,image/*', multiple: false, icon: '🔍', title: 'PDF veya Resim Seçin',
    subtitle: 'Metin çıkarmak istediğiniz PDF\'i ya da fotoğrafı seçin', formats: ['PDF', 'JPG', 'PNG'],
    onFiles: files => { $('ocrBtn').disabled = !files.length; }
  });
  $('ocrBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    $('ocrResult').innerHTML = '';
    runTask('Metin çıkarılıyor...', async () => {
      const pagesText = [];
      let ocrUsed = 0;
      const ocrCanvas = async (canvas, label) => {
        const w = await getOcrWorker(m => {
          if (m.status === 'recognizing text') updateProgress(null, label, `Yazı tanınıyor %${Math.round(m.progress * 100)}`);
          else if (/load|initializ/i.test(m.status)) updateProgress(null, 'OCR hazırlanıyor...', 'Dil verisi yükleniyor (ilk seferde biraz sürer)');
        });
        const { data } = await w.recognize(canvas);
        ocrUsed++;
        return (data.text || '').trim();
      };
      if (file.type.startsWith('image/')) {
        const bmp = await decodeImage(file);
        const c = makeCanvas(bmp.width, bmp.height); c.getContext('2d').drawImage(bmp, 0, 0);
        pagesText.push(await ocrCanvas(c, 'Resim okunuyor...'));
      } else {
        await loadLib('pdfjs');
        let pdf;
        try { pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise; }
        catch (e) { throw new Error(/password/i.test(e.message) ? 'Bu PDF şifreli. Önce şifresini kaldırın.' : 'PDF okunamadı.'); }
        for (let i = 1; i <= pdf.numPages; i++) {
          updateProgress(5 + ((i - 1) / pdf.numPages) * 90, `Sayfa ${i}/${pdf.numPages}`, 'Metin çıkarılıyor');
          const page = await pdf.getPage(i);
          const tc = await page.getTextContent();
          let lastY = null, txt = '';
          for (const it of tc.items) {
            if (lastY !== null && Math.abs(it.transform[5] - lastY) > 5) txt += '\n';
            else if (txt && !txt.endsWith(' ') && it.str && !it.str.startsWith(' ') && lastY !== null) txt += it.hasEOL ? '\n' : '';
            txt += it.str; lastY = it.transform[5];
            if (it.hasEOL) { txt += '\n'; lastY = null; }
          }
          txt = txt.replace(/\n{3,}/g, '\n\n').trim();
          if (txt.replace(/\s/g, '').length < 15) { // metin katmanı yok → OCR
            const vp = page.getViewport({ scale: 2 });
            const c = makeCanvas(vp.width, vp.height);
            const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
            await page.render({ canvasContext: g, viewport: vp }).promise;
            txt = await ocrCanvas(c, `Sayfa ${i}/${pdf.numPages} (OCR)`);
          }
          pagesText.push(txt);
        }
      }
      showProgress(false);
      const allText = pagesText.length === 1 ? pagesText[0] : pagesText.map((t, i) => `--- Sayfa ${i + 1} ---\n${t}`).join('\n\n');
      if (!allText.replace(/---.*---/g, '').trim()) {
        $('ocrResult').innerHTML = `<div class="info-card warning"><span class="info-icon">⚠️</span><p>Bu dosyada okunabilir metin bulunamadı. Görüntü çok bulanık veya düşük çözünürlüklü olabilir.</p></div>`;
        return;
      }
      const words = allText.split(/\s+/).filter(Boolean).length;
      $('ocrResult').innerHTML = `
        <div class="tool-result">
          <div class="tool-result-header">
            <span class="tool-result-title">📄 Çıkarılan Metin</span>
            <div style="display:flex;gap:0.5rem;">
              <button class="copy-btn" id="copyOcrBtn">📋 Kopyala</button>
              <button class="tool-btn tool-btn-success" style="padding:0.3rem 0.6rem;font-size:0.7rem;" id="downloadOcrBtn">📥 İndir</button>
            </div>
          </div>
          <div class="tool-result-stats">
            <div class="stat-item"><span class="stat-label">Sayfa</span><span class="stat-value">${pagesText.length}</span></div>
            <div class="stat-item"><span class="stat-label">Kelime</span><span class="stat-value">${words.toLocaleString('tr-TR')}</span></div>
            <div class="stat-item"><span class="stat-label">Karakter</span><span class="stat-value">${allText.length.toLocaleString('tr-TR')}</span></div>
            <div class="stat-item"><span class="stat-label">OCR</span><span class="stat-value">${ocrUsed ? ocrUsed + ' sayfa' : 'Gerekmedi'}</span></div>
          </div>
          <div class="tool-result-content" id="ocrText" style="margin-top:0.75rem;max-height:400px;overflow-y:auto;white-space:pre-wrap;font-size:0.8rem;line-height:1.5;">${escapeHtml(allText)}</div>
        </div>`;
      $('copyOcrBtn').addEventListener('click', () => copyText(allText, $('copyOcrBtn')));
      $('downloadOcrBtn').addEventListener('click', () => {
        downloadBlob(new Blob([allText], { type: 'text/plain;charset=utf-8' }), baseName(file.name) + '_metin.txt');
        showToast('📥 Metin dosyası indiriliyor...');
      });
      showToast(`✅ ${words} kelime çıkarıldı`);
    });
  });
}


// ═══════════════════════════════════════════════════════════
// RESİM ARAÇLARI
// ═══════════════════════════════════════════════════════════

function imgToolShell(workspace, { inputs = '', info = '', button, btnId, extra = '' }) {
  workspace.innerHTML = `<div id="fileUploadContainer"></div>
    ${inputs}
    ${info ? `<div class="info-card"><span class="info-icon">💡</span><p>${info}</p></div>` : ''}
    <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="${btnId}" disabled>${button}</button></div>
    ${extra}`;
}

function rangeInput(id, label, min, max, val, suffix = '') {
  return `<div class="tool-input-group">
    <label class="tool-label">${label}</label>
    <div class="tool-range-container">
      <input type="range" class="tool-range" id="${id}" min="${min}" max="${max}" value="${val}">
      <span class="tool-range-value" id="${id}Val">${val}${suffix}</span>
    </div></div>`;
}
function bindRange(id, suffix = '') { $(id).addEventListener('input', e => { $(id + 'Val').textContent = e.target.value + suffix; }); }

// Birden fazla resmi tek tek işleyip tek dosya ya da ZIP olarak verir
async function processImages(files, fn, zipName, label) {
  const outputs = [];
  for (let i = 0; i < files.length; i++) {
    updateProgress(5 + (i / files.length) * 88, `${label} (${i + 1}/${files.length})`, files[i].name);
    try { outputs.push(await fn(files[i])); }
    catch (e) { if (files.length === 1) throw e; showToast(`⚠️ ${files[i].name}: ${e.message}`, true); }
  }
  return outputs;
}

// ─── Arka Plan Kaldırma ─────────────────────────────────
// Kenarlardan başlayarak sadece arka planla bağlantılı benzer renkleri siler;
// nesnenin içindeki benzer renkler (ör. beyaz gömlek) korunur. Kenarlar yumuşatılır.
function renderImgRemoveBg(workspace) {
  imgToolShell(workspace, {
    btnId: 'removeBgBtn', button: '✨ Arka Planı Kaldır',
    info: 'Düz veya tek renkli arka planlar (ürün fotoğrafı, logo, imza, beyaz fon) için tasarlanmıştır. Arka plan kenarlardan algılanır; nesnenin içindeki benzer renkler <strong>silinmez</strong>.',
    inputs: `<div style="margin-top:1rem;">${rangeInput('bgThreshold', 'Hassasiyet (arka plan rengine ne kadar benzerse silinsin)', 5, 120, 40)}</div>`,
    extra: '<div id="bgResult"></div>',
  });
  bindRange('bgThreshold');
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: false, icon: '✨', title: 'Resim Seçin',
    subtitle: 'Arka planını kaldırmak istediğiniz resmi seçin', formats: ['JPG', 'PNG', 'WEBP'],
    onFiles: files => { $('removeBgBtn').disabled = !files.length; }
  });
  $('removeBgBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const thr = parseInt($('bgThreshold').value);
    runTask('Arka plan kaldırılıyor...', async () => {
      const bmp = await decodeImage(file);
      const c = makeCanvas(bmp.width, bmp.height);
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0);
      updateProgress(30, 'Arka plan algılanıyor...', `${c.width}×${c.height}`);
      await sleep(20);
      const img = ctx.getImageData(0, 0, c.width, c.height);
      removeBackgroundFlood(img, thr);
      ctx.putImageData(img, 0, 0);
      updateProgress(90, 'Kaydediliyor...', '');
      const blob = await canvasToBlob(c, 'image/png');
      $('bgResult').innerHTML = `<div class="canvas-preview" style="background:repeating-conic-gradient(#ccc 0 25%,#fff 0 50%) 0/20px 20px;"><img src="${URL.createObjectURL(blob)}" alt="Sonuç" style="max-width:100%"></div>`;
      showSuccessOverlay(blob, baseName(file.name) + '_arkaplansiz.png', `Arka plan kaldırıldı (${formatFileSize(blob.size)})`);
    });
  });
}

function removeBackgroundFlood(img, thr) {
  const { width: w, height: h, data: d } = img;
  // Kenar piksellerinden arka plan rengini bul (en sık görülen renk kümesi)
  const buckets = new Map();
  const sample = (x, y) => { const o = (y * w + x) * 4; const k = (d[o] >> 4) << 8 | (d[o + 1] >> 4) << 4 | (d[o + 2] >> 4); buckets.set(k, (buckets.get(k) || 0) + 1); };
  for (let x = 0; x < w; x += 2) { sample(x, 0); sample(x, h - 1); }
  for (let y = 0; y < h; y += 2) { sample(0, y); sample(w - 1, y); }
  let best = 0, bestK = 0; buckets.forEach((v, k) => { if (v > best) { best = v; bestK = k; } });
  const br = ((bestK >> 8) & 15) * 16 + 8, bg = ((bestK >> 4) & 15) * 16 + 8, bb = (bestK & 15) * 16 + 8;
  const dist = o => Math.abs(d[o] - br) + Math.abs(d[o + 1] - bg) + Math.abs(d[o + 2] - bb);
  const limit = thr * 3, soft = limit * 1.6;
  const mark = new Uint8Array(w * h); // 1 = arka plan
  const stack = new Int32Array(w * h); let sp = 0;
  const pushIf = i => { if (!mark[i] && d[i * 4 + 3] > 0 && dist(i * 4) <= limit) { mark[i] = 1; stack[sp++] = i; } else if (!mark[i] && d[i * 4 + 3] === 0) { mark[i] = 1; stack[sp++] = i; } };
  for (let x = 0; x < w; x++) { pushIf(x); pushIf((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { pushIf(y * w); pushIf(y * w + w - 1); }
  while (sp) {
    const i = stack[--sp], x = i % w, y = (i / w) | 0;
    if (x > 0) pushIf(i - 1); if (x < w - 1) pushIf(i + 1);
    if (y > 0) pushIf(i - w); if (y < h - 1) pushIf(i + w);
  }
  for (let i = 0; i < w * h; i++) {
    if (mark[i]) { d[i * 4 + 3] = 0; continue; }
    // Arka plana komşu kenar pikselleri yumuşat (kenar tırtıklarını azaltır)
    const x = i % w, y = (i / w) | 0;
    const nb = (x > 0 && mark[i - 1]) || (x < w - 1 && mark[i + 1]) || (y > 0 && mark[i - w]) || (y < h - 1 && mark[i + w]);
    if (nb) {
      const dd = dist(i * 4);
      if (dd < soft) d[i * 4 + 3] = Math.round(d[i * 4 + 3] * Math.max(0.15, (dd - limit) / (soft - limit)));
    }
  }
}

// ─── Resim Sıkıştırma ───────────────────────────────────
function renderImgCompress(workspace) {
  imgToolShell(workspace, {
    btnId: 'compressImgBtn', button: '📦 Sıkıştır',
    inputs: `<div style="margin-top:1rem;">${rangeInput('imgQuality', '📦 Kalite', 10, 95, 70, '%')}
      <div class="tool-input-group">
        <label class="tool-label">📐 En Büyük Kenar</label>
        <select class="tool-select" id="imgMaxSide">
          <option value="0">Orijinal boyut</option>
          <option value="2560">2560 px</option>
          <option value="1920" selected>1920 px (önerilen)</option>
          <option value="1280">1280 px</option>
          <option value="800">800 px</option>
        </select>
      </div></div>`,
    info: 'Birden fazla resim seçerseniz hepsi tek ZIP dosyasında verilir. Şeffaf PNG\'ler beyaz zeminle JPG\'ye çevrilir. Sıkıştırılmış hali daha büyük çıkarsa orijinal korunur.',
  });
  bindRange('imgQuality', '%');
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '📦', title: 'Resim Seçin',
    subtitle: 'Sıkıştırmak istediğiniz resimleri seçin', formats: ['JPG', 'PNG', 'WEBP', 'BMP'],
    onFiles: files => { $('compressImgBtn').disabled = !files.length; }
  });
  $('compressImgBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (!files.length) return;
    const q = parseInt($('imgQuality').value) / 100, maxSide = parseInt($('imgMaxSide').value);
    runTask('Resimler sıkıştırılıyor...', async () => {
      let before = 0, after = 0, kept = 0;
      const outputs = await processImages(files, async f => {
        const bmp = await decodeImage(f);
        const s = maxSide ? Math.min(1, maxSide / Math.max(bmp.width, bmp.height)) : 1;
        const c = makeCanvas(bmp.width * s, bmp.height * s);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(bmp, 0, 0, c.width, c.height);
        let blob = await canvasToBlob(c, 'image/jpeg', q), name = baseName(f.name) + '_sikistirilmis.jpg';
        if (blob.size >= f.size && s === 1) { blob = f; name = f.name; kept++; }
        before += f.size; after += blob.size;
        return { name, blob };
      }, 'sikistirilmis_resimler.zip', 'Sıkıştırılıyor');
      const pct = Math.max(0, (before - after) / before * 100).toFixed(0);
      const keptNote = kept ? ` · ${kept} resim zaten optimize olduğu için orijinali korundu` : '';
      await deliverOutputs(outputs, 'sikistirilmis_resimler.zip', kept === outputs.length && outputs.length === 1
        ? `Bu resim zaten optimize; sıkıştırılmış hali daha büyük çıktığı için orijinali korundu (${formatFileSize(before)}). Daha küçük boyut için "En Büyük Kenar" değerini düşürün.`
        : `${formatFileSize(before)} → ${formatFileSize(after)} (%${pct} küçüldü${outputs.length > 1 ? ', ' + outputs.length + ' resim ZIP içinde' : ''})${keptNote}`);
    });
  });
}

// ─── Format Dönüştürme (JPG↔PNG, WEBP↔PNG) ──────────────
function renderImgJpgPng(workspace) { renderImgFormatConverter(workspace, 'JPG', 'PNG'); }
function renderImgWebpPng(workspace) { renderImgFormatConverter(workspace, 'WEBP', 'PNG'); }

function renderImgFormatConverter(workspace, formatA, formatB) {
  imgToolShell(workspace, {
    btnId: 'convertImgBtn', button: '🔄 Dönüştür',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔄 Hedef Format</label>
        <select class="tool-select" id="targetFormat">
          <option value="${formatB.toLowerCase()}">${formatA} → ${formatB}</option>
          <option value="${formatA.toLowerCase()}">${formatB} → ${formatA}</option>
        </select>
      </div>`,
    info: 'Birden fazla resim seçerseniz sonuçlar tek ZIP dosyasında verilir. JPG\'ye çevrilen şeffaf resimlere beyaz zemin eklenir.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '🔄', title: 'Resim Seçin',
    subtitle: 'Dönüştürmek istediğiniz resimleri seçin', formats: [formatA, formatB],
    onFiles: files => {
      $('convertImgBtn').disabled = !files.length;
      // Seçilen dosya zaten hedef formattaysa yönü otomatik çevir
      if (files.length && extOf(files[0].name).replace('jpeg', 'jpg') === formatB.toLowerCase()) $('targetFormat').value = formatA.toLowerCase();
    }
  });
  $('convertImgBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (!files.length) return;
    const target = $('targetFormat').value;
    const mime = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[target];
    runTask('Dönüştürülüyor...', async () => {
      const outputs = await processImages(files, async f => {
        const bmp = await decodeImage(f);
        const c = makeCanvas(bmp.width, bmp.height);
        const ctx = c.getContext('2d');
        if (target === 'jpg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(bmp, 0, 0);
        const blob = await canvasToBlob(c, mime, 0.92);
        if (target === 'webp' && blob.type !== 'image/webp') throw new Error('Tarayıcınız WEBP kaydetmeyi desteklemiyor.');
        return { name: `${baseName(f.name)}.${target}`, blob };
      }, `donusturulmus_${target}.zip`, 'Dönüştürülüyor');
      await deliverOutputs(outputs, `donusturulmus_${target}.zip`);
    });
  });
}

// ─── Yeniden Boyutlandırma ──────────────────────────────
function renderImgResize(workspace) {
  imgToolShell(workspace, {
    btnId: 'resizeBtn', button: '📐 Yeniden Boyutlandır',
    inputs: `<div id="resizeControls" style="display:none;margin-top:1rem;">
      <div class="tool-input-group"><label class="tool-label">📐 Genişlik (px)</label><input type="number" class="tool-input" id="resizeWidth" min="1"></div>
      <div class="tool-input-group"><label class="tool-label">📐 Yükseklik (px)</label><input type="number" class="tool-input" id="resizeHeight" min="1"></div>
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem;">
        <input type="checkbox" id="keepRatio" checked style="accent-color:var(--accent-indigo);">
        <label for="keepRatio" style="font-size:0.78rem;color:var(--text-secondary);">En-boy oranını koru</label>
      </div></div>`,
  });
  let ow = 0, oh = 0;
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: false, icon: '📐', title: 'Resim Seçin',
    subtitle: 'Boyutlandırmak istediğiniz resmi seçin', formats: ['JPG', 'PNG', 'WEBP'],
    onFiles: async files => {
      $('resizeBtn').disabled = true; $('resizeControls').style.display = 'none';
      if (!files.length) return;
      try {
        const bmp = await decodeImage(files[0]);
        ow = bmp.width; oh = bmp.height;
        $('resizeWidth').value = ow; $('resizeHeight').value = oh;
        $('resizeControls').style.display = 'block'; $('resizeBtn').disabled = false;
      } catch (e) { showToast('❌ ' + e.message, true); }
    }
  });
  $('resizeWidth').addEventListener('input', () => { if ($('keepRatio').checked && ow && $('resizeWidth').value) $('resizeHeight').value = Math.max(1, Math.round(parseInt($('resizeWidth').value) * oh / ow)); });
  $('resizeHeight').addEventListener('input', () => { if ($('keepRatio').checked && oh && $('resizeHeight').value) $('resizeWidth').value = Math.max(1, Math.round(parseInt($('resizeHeight').value) * ow / oh)); });
  $('resizeBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    const nw = parseInt($('resizeWidth').value), nh = parseInt($('resizeHeight').value);
    if (!file) return;
    if (!(nw > 0 && nh > 0)) return showToast('⚠️ Geçerli genişlik ve yükseklik girin', true);
    if (nw * nh > 16384 * 16384 / 2) return showToast('⚠️ Bu boyut çok büyük', true);
    runTask('Yeniden boyutlandırılıyor...', async () => {
      const bmp = await decodeImage(file);
      // Çok küçültmede kalite için adım adım küçült
      let src = bmp, sw = bmp.width, sh = bmp.height;
      while (sw / 2 > nw && sh / 2 > nh) {
        const t = makeCanvas(sw / 2, sh / 2); t.getContext('2d').drawImage(src, 0, 0, t.width, t.height);
        src = t; sw = t.width; sh = t.height;
      }
      const out = outputTypeFor(file);
      const c = makeCanvas(nw, nh);
      const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high';
      if (out.mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, nw, nh); }
      ctx.drawImage(src, 0, 0, nw, nh);
      const blob = await canvasToBlob(c, out.mime, out.quality);
      showSuccessOverlay(blob, `${baseName(file.name)}_${nw}x${nh}.${out.ext}`, `${ow}×${oh} → ${nw}×${nh} (${formatFileSize(blob.size)})`);
    });
  });
}

// ─── Toplu İşleme ───────────────────────────────────────
function renderImgBatch(workspace) {
  imgToolShell(workspace, {
    btnId: 'batchBtn', button: '📚 Toplu İşle',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔧 İşlem Seçin</label>
        <select class="tool-select" id="batchOp">
          <option value="compress">Sıkıştır (JPEG %70)</option>
          <option value="resize50">%50 Küçült</option>
          <option value="resize25">%25 Küçült</option>
          <option value="max1920">En büyük kenar 1920 px</option>
          <option value="topng">PNG'ye Dönüştür</option>
          <option value="tojpg">JPG'ye Dönüştür</option>
          <option value="towebp">WEBP'ye Dönüştür</option>
          <option value="gray">Siyah-Beyaz Yap</option>
        </select>
      </div>`,
    info: 'Tüm sonuçlar tek bir ZIP dosyasında indirilir (telefonlar art arda çok sayıda indirmeyi engellediği için).',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '📚', title: 'Resimleri Seçin',
    subtitle: 'Toplu işlemek istediğiniz resimleri seçin', formats: ['JPG', 'PNG', 'WEBP', 'BMP'],
    onFiles: files => { $('batchBtn').disabled = !files.length; }
  });
  $('batchBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (!files.length) return;
    const op = $('batchOp').value;
    runTask('Toplu işleniyor...', async () => {
      const outputs = await processImages(files, async f => {
        const bmp = await decodeImage(f);
        let s = op === 'resize50' ? 0.5 : op === 'resize25' ? 0.25 : op === 'max1920' ? Math.min(1, 1920 / Math.max(bmp.width, bmp.height)) : 1;
        const c = makeCanvas(bmp.width * s, bmp.height * s);
        const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high';
        let out = outputTypeFor(f);
        if (op === 'compress' || op === 'tojpg') out = { mime: 'image/jpeg', ext: 'jpg', quality: op === 'compress' ? 0.7 : 0.92 };
        if (op === 'topng') out = { mime: 'image/png', ext: 'png' };
        if (op === 'towebp') out = { mime: 'image/webp', ext: 'webp', quality: 0.85 };
        if (out.mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        if (op === 'gray') ctx.filter = 'grayscale(1)';
        ctx.drawImage(bmp, 0, 0, c.width, c.height);
        return { name: `${baseName(f.name)}.${out.ext}`, blob: await canvasToBlob(c, out.mime, out.quality) };
      }, 'toplu_islem.zip', 'İşleniyor');
      if (outputs.length > 1 || files.length > 1) {
        updateProgress(96, 'ZIP hazırlanıyor...', '');
        const zip = await makeZip(outputs);
        showSuccessOverlay(zip, 'toplu_islem.zip', `${outputs.length} resim işlendi, tek ZIP içinde (${formatFileSize(zip.size)})`);
      } else await deliverOutputs(outputs, 'toplu_islem.zip');
    });
  });
}

// ─── Döndürme ───────────────────────────────────────────
function renderImgRotate(workspace) {
  imgToolShell(workspace, {
    btnId: 'rotateImgBtn', button: '🔄 Döndür',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔄 Döndürme</label>
        <select class="tool-select" id="imgRotateAngle">
          <option value="90">90° Saat Yönünde</option>
          <option value="180">180°</option>
          <option value="270">90° Saat Yönü Tersine</option>
          <option value="flipH">Yatay Çevir (ayna)</option>
          <option value="flipV">Dikey Çevir</option>
        </select>
      </div>`,
    info: 'Birden fazla resim seçebilirsiniz; orijinal format (JPG/PNG/WEBP) korunur.',
  });
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '🔄', title: 'Resim Seçin',
    subtitle: 'Döndürmek istediğiniz resimleri seçin', formats: ['JPG', 'PNG', 'WEBP'],
    onFiles: files => { $('rotateImgBtn').disabled = !files.length; }
  });
  $('rotateImgBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (!files.length) return;
    const a = $('imgRotateAngle').value;
    runTask('Döndürülüyor...', async () => {
      const outputs = await processImages(files, async f => {
        const bmp = await decodeImage(f);
        const swap = a === '90' || a === '270';
        const c = makeCanvas(swap ? bmp.height : bmp.width, swap ? bmp.width : bmp.height);
        const ctx = c.getContext('2d');
        const out = outputTypeFor(f);
        if (out.mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        if (a === '90') { ctx.translate(c.width, 0); ctx.rotate(Math.PI / 2); }
        else if (a === '180') { ctx.translate(c.width, c.height); ctx.rotate(Math.PI); }
        else if (a === '270') { ctx.translate(0, c.height); ctx.rotate(-Math.PI / 2); }
        else if (a === 'flipH') { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
        else if (a === 'flipV') { ctx.translate(0, c.height); ctx.scale(1, -1); }
        ctx.drawImage(bmp, 0, 0);
        return { name: `${baseName(f.name)}_dondurulmus.${out.ext}`, blob: await canvasToBlob(c, out.mime, out.quality) };
      }, 'dondurulmus.zip', 'Döndürülüyor');
      await deliverOutputs(outputs, 'dondurulmus.zip');
    });
  });
}

// ─── Filigran ───────────────────────────────────────────
function renderImgWatermark(workspace) {
  imgToolShell(workspace, {
    btnId: 'imgWmBtn', button: '💧 Filigran Ekle',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">💧 Filigran Metni</label>
        <input type="text" class="tool-input" id="imgWatermarkText" placeholder="Filigran metni girin">
      </div>
      ${rangeInput('imgWatermarkOpacity', 'Saydamlık', 5, 90, 35, '%')}
      <div class="tool-input-group">
        <label class="tool-label">Konum</label>
        <select class="tool-select" id="imgWatermarkPos">
          <option value="center">Orta</option><option value="topleft">Sol Üst</option><option value="topright">Sağ Üst</option>
          <option value="bottomleft">Sol Alt</option><option value="bottomright" selected>Sağ Alt</option><option value="tile">Tekrarlı (Döşeme)</option>
        </select>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">Renk</label>
        <select class="tool-select" id="imgWatermarkColor">
          <option value="#ffffff">Beyaz (gölgeli)</option><option value="#000000">Siyah</option><option value="#e11d48">Kırmızı</option>
        </select>
      </div>`,
    info: 'Birden fazla resim seçebilirsiniz; orijinal format korunur.',
  });
  bindRange('imgWatermarkOpacity', '%');
  const uploader = createFileUploadUI($('fileUploadContainer'), {
    accept: 'image/*', multiple: true, icon: '💧', title: 'Resim Seçin',
    subtitle: 'Filigran eklemek istediğiniz resimleri seçin', formats: ['JPG', 'PNG', 'WEBP'],
    onFiles: files => { $('imgWmBtn').disabled = !files.length; }
  });
  $('imgWmBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    const text = $('imgWatermarkText').value.trim();
    if (!files.length) return;
    if (!text) return showToast('⚠️ Filigran metni girin', true);
    const opacity = parseInt($('imgWatermarkOpacity').value) / 100, pos = $('imgWatermarkPos').value, color = $('imgWatermarkColor').value;
    runTask('Filigran ekleniyor...', async () => {
      const outputs = await processImages(files, async f => {
        const bmp = await decodeImage(f);
        const c = makeCanvas(bmp.width, bmp.height);
        const ctx = c.getContext('2d');
        const out = outputTypeFor(f);
        ctx.drawImage(bmp, 0, 0);
        const W = c.width, H = c.height;
        let fs = Math.max(14, Math.min(W, H) / (pos === 'tile' ? 14 : 12));
        ctx.font = `bold ${fs}px Inter, Arial, sans-serif`;
        while (ctx.measureText(text).width > W * 0.85 && fs > 10) { fs -= 2; ctx.font = `bold ${fs}px Inter, Arial, sans-serif`; }
        ctx.globalAlpha = opacity; ctx.fillStyle = color; ctx.textBaseline = 'middle';
        if (color === '#ffffff') { ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = fs / 8; }
        const tw = ctx.measureText(text).width, m = fs * 0.8;
        if (pos === 'tile') {
          ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-Math.PI / 6);
          const R = Math.hypot(W, H);
          for (let y = -R; y < R; y += fs * 3.5) for (let x = -R; x < R; x += tw + fs * 2.5) ctx.fillText(text, x + ((y / (fs * 3.5)) % 2 ? (tw + fs * 2.5) / 2 : 0), y);
          ctx.restore();
        } else {
          const xy = { center: [(W - tw) / 2, H / 2], topleft: [m, m + fs / 2], topright: [W - tw - m, m + fs / 2], bottomleft: [m, H - m - fs / 2], bottomright: [W - tw - m, H - m - fs / 2] }[pos];
          ctx.fillText(text, xy[0], xy[1]);
        }
        return { name: `${baseName(f.name)}_filigranli.${out.ext}`, blob: await canvasToBlob(c, out.mime, out.quality) };
      }, 'filigranli.zip', 'Filigran ekleniyor');
      await deliverOutputs(outputs, 'filigranli.zip');
    });
  });
}

// ─── QR Kod (gerçek, telefonla okunabilir) ──────────────
function renderQrGenerate(workspace) {
  workspace.innerHTML = `
    <div class="tool-input-group">
      <label class="tool-label">📱 QR Kod İçeriği</label>
      <textarea class="tool-input" id="qrText" rows="3" placeholder="URL, metin, telefon numarası, Wi-Fi bilgisi..."></textarea>
    </div>
    ${rangeInput('qrSize', '📐 Boyut (px)', 128, 1024, 512)}
    <div class="tool-input-group">
      <label class="tool-label">🛡️ Hata Düzeltme</label>
      <select class="tool-select" id="qrEcc">
        <option value="L">Düşük (daha sade kod)</option><option value="M" selected>Orta (önerilen)</option>
        <option value="Q">Yüksek</option><option value="H">En yüksek (üzerine logo/kir olsa da okunur)</option>
      </select>
    </div>
    <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="qrBtn">📱 QR Kod Oluştur</button></div>
    <div id="qrResult"></div>`;
  bindRange('qrSize');
  $('qrBtn').addEventListener('click', async () => {
    const text = $('qrText').value.trim();
    if (!text) return showToast('⚠️ QR kod içeriği girin', true);
    try {
      await loadLib('qrcode');
      qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      const qr = qrcode(0, $('qrEcc').value);
      qr.addData(text, 'Byte'); qr.make();
      const n = qr.getModuleCount(), quiet = 4, size = parseInt($('qrSize').value);
      const cell = Math.max(1, Math.floor(size / (n + quiet * 2)));
      const px = cell * (n + quiet * 2);
      const c = makeCanvas(px, px), ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, px, px); ctx.fillStyle = '#000';
      for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (qr.isDark(r, col)) ctx.fillRect((col + quiet) * cell, (r + quiet) * cell, cell, cell);
      $('qrResult').innerHTML = `<div class="canvas-preview" style="margin-top:1rem;background:#fff;"></div>
        <div class="tool-btn-row"><button class="tool-btn tool-btn-success" id="downloadQr">📥 QR Kodu İndir (PNG)</button></div>`;
      c.style.maxWidth = '100%'; c.style.imageRendering = 'pixelated';
      $('qrResult').querySelector('.canvas-preview').appendChild(c);
      $('downloadQr').addEventListener('click', async () => { downloadBlob(await canvasToBlob(c), 'qrkod.png'); showToast('📥 QR kod indirildi'); });
    } catch (e) {
      showToast('❌ ' + (/overflow|length/i.test(e.message || e) ? 'Metin QR kod için çok uzun.' : (e.message || e)), true);
    }
  });
}

// ─── Barkod (gerçek Code128 / Code39 / EAN-13) ──────────
function renderBarcodeGenerate(workspace) {
  workspace.innerHTML = `
    <div class="tool-input-group">
      <label class="tool-label">📊 Barkod İçeriği</label>
      <input type="text" class="tool-input" id="barcodeText" placeholder="Sayısal veya metin girin">
    </div>
    <div class="tool-input-group">
      <label class="tool-label">Barkod Türü</label>
      <select class="tool-select" id="barcodeType">
        <option value="code128">Code 128 (harf + rakam, en yaygın)</option>
        <option value="code39">Code 39 (büyük harf + rakam)</option>
        <option value="ean13">EAN-13 (ürün barkodu, 12-13 rakam)</option>
      </select>
    </div>
    <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="barcodeBtn">📊 Barkod Oluştur</button></div>
    <div id="barcodeResult"></div>`;
  $('barcodeBtn').addEventListener('click', async () => {
    let text = $('barcodeText').value.trim();
    const type = $('barcodeType').value;
    if (!text) return showToast('⚠️ Barkod içeriği girin', true);
    try {
      await loadLib('barcode');
      const fmt = { code128: 'CODE128', code39: 'CODE39', ean13: 'EAN13' }[type];
      if (type === 'code39') text = text.toLocaleUpperCase('tr-TR').replace(/İ/g, 'I');
      if (type === 'code39' && !/^[0-9A-Z \-.$/+%]+$/.test(text)) throw new Error('Code 39 sadece A-Z, 0-9 ve - . $ / + % boşluk karakterlerini destekler (Türkçe harf yok).');
      if (type === 'ean13' && !/^\d{12,13}$/.test(text)) throw new Error('EAN-13 için 12 veya 13 haneli rakam girin.');
      if (type === 'code128' && /[^\x00-\x7F]/.test(text)) throw new Error('Code 128 Türkçe karakter (ç, ğ, ı, ö, ş, ü) desteklemez.');
      const c = document.createElement('canvas');
      let valid = true;
      JsBarcode(c, text, { format: fmt, width: 3, height: 120, margin: 20, fontSize: 22, background: '#ffffff', valid: v => { valid = v; } });
      if (!valid) throw new Error('Bu içerik seçilen barkod türü için geçersiz (EAN-13\'te son hane kontrol hanesidir).');
      $('barcodeResult').innerHTML = `<div class="canvas-preview" style="margin-top:1rem;background:#fff;"></div>
        <div class="tool-btn-row"><button class="tool-btn tool-btn-success" id="downloadBarcode">📥 Barkod İndir (PNG)</button></div>`;
      c.style.maxWidth = '100%';
      $('barcodeResult').querySelector('.canvas-preview').appendChild(c);
      $('downloadBarcode').addEventListener('click', async () => { downloadBlob(await canvasToBlob(c), `barkod_${text.replace(/[^\w-]/g, '_')}.png`); showToast('📥 Barkod indirildi'); });
    } catch (e) { showToast('❌ ' + (e.message || e), true); }
  });
}


// ═══════════════════════════════════════════════════════════
// METİN ARAÇLARI
// ═══════════════════════════════════════════════════════════

function copyText(text, btn) {
  const done = () => {
    if (btn) { const old = btn.textContent; btn.classList.add('copied'); btn.textContent = '✅ Kopyalandı'; setTimeout(() => { btn.classList.remove('copied'); btn.textContent = old; }, 2000); }
    else showToast('📋 Kopyalandı');
  };
  const fallback = () => {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { showToast('❌ Kopyalanamadı', true); }
    document.body.removeChild(ta);
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(fallback);
  else fallback();
}

function textToolShell(workspace, { label, placeholder, buttons = '', options = '', rows = 6, mono = false }) {
  workspace.innerHTML = `
    <div class="tool-input-group">
      <label class="tool-label">${label}</label>
      <textarea class="tool-textarea" id="textInput" placeholder="${placeholder}" rows="${rows}" ${mono ? 'style="font-family:Consolas,Monaco,monospace;font-size:0.78rem;" spellcheck="false"' : ''}></textarea>
    </div>
    ${options}
    ${buttons ? `<div class="tool-btn-row">${buttons}</div>` : ''}
    <div id="textResult"></div>`;
}

function renderTextUppercase(workspace) {
  textToolShell(workspace, { label: '📝 Metninizi Girin', placeholder: 'Büyük harfe çevirmek istediğiniz metni yazın...', buttons: '<button class="tool-btn tool-btn-primary" id="transformBtn">🔠 Büyük Harfe Çevir</button>' });
  $('transformBtn').addEventListener('click', () => {
    const text = $('textInput').value;
    if (!text.trim()) return showToast('⚠️ Metin girin', true);
    const result = text.toLocaleUpperCase('tr-TR'); // i→İ, ı→I doğru çevrilir
    $('textInput').value = result;
    showTextResult('textResult', result);
    showToast('✅ Metin büyük harfe çevrildi');
  });
}

function renderTextLowercase(workspace) {
  textToolShell(workspace, { label: '📝 Metninizi Girin', placeholder: 'Küçük harfe çevirmek istediğiniz metni yazın...', buttons: '<button class="tool-btn tool-btn-primary" id="transformBtn">🔡 Küçük Harfe Çevir</button>' });
  $('transformBtn').addEventListener('click', () => {
    const text = $('textInput').value;
    if (!text.trim()) return showToast('⚠️ Metin girin', true);
    const result = text.toLocaleLowerCase('tr-TR'); // I→ı, İ→i doğru çevrilir
    $('textInput').value = result;
    showTextResult('textResult', result);
    showToast('✅ Metin küçük harfe çevrildi');
  });
}

function statsHtml(items) {
  return `<div class="tool-result"><div class="tool-result-stats">${items.map(([l, v]) => `<div class="stat-item"><span class="stat-label">${l}</span><span class="stat-value">${v.toLocaleString('tr-TR')}</span></div>`).join('')}</div></div>`;
}

function renderTextWordCount(workspace) {
  textToolShell(workspace, { label: '📝 Metninizi Girin', placeholder: 'Kelime saymak istediğiniz metni yazın veya yapıştırın...', buttons: '<button class="tool-btn tool-btn-primary" id="countBtn">🔢 Say</button>' });
  const run = () => {
    const text = $('textInput').value, t = text.trim();
    const words = t ? (t.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu) || []).length : 0;
    const sentences = t ? t.split(/(?<=[.!?…])\s+|\n+/).filter(s => /[\p{L}\p{N}]/u.test(s)).length : 0;
    const paragraphs = t ? t.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
    const lines = t ? text.replace(/\n+$/, '').split('\n').length : 0;
    const minutes = Math.max(words ? 1 : 0, Math.round(words / 200));
    $('textResult').innerHTML = statsHtml([['Kelime', words], ['Karakter', [...text].length], ['Boşluksuz', [...text.replace(/\s/g, '')].length], ['Cümle', sentences], ['Paragraf', paragraphs], ['Satır', lines], ['Okuma (dk)', minutes]]);
  };
  $('textInput').addEventListener('input', run);
  $('countBtn').addEventListener('click', run);
  run();
}

function renderTextCharCount(workspace) {
  textToolShell(workspace, { label: '📝 Metninizi Girin', placeholder: 'Karakter saymak istediğiniz metni yazın...' });
  const run = () => {
    const chars = [...$('textInput').value];
    const total = chars.length;
    const spaces = chars.filter(c => /\s/.test(c)).length;
    const letters = chars.filter(c => /\p{L}/u.test(c)).length;
    const digits = chars.filter(c => /\p{N}/u.test(c)).length;
    const upper = chars.filter(c => /\p{Lu}/u.test(c)).length;
    $('textResult').innerHTML = statsHtml([['Toplam', total], ['Boşluksuz', total - spaces], ['Harf', letters], ['Rakam', digits], ['Boşluk', spaces], ['Noktalama/Özel', total - spaces - letters - digits], ['Büyük Harf', upper], ['Küçük Harf', letters - upper]]);
  };
  $('textInput').addEventListener('input', run);
  run();
}

function renderTextClean(workspace) {
  const cb = (id, label, checked) => `<label style="display:flex;align-items:center;gap:0.5rem;font-size:0.78rem;color:var(--text-secondary);"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''} style="accent-color:var(--accent-indigo);"> ${label}</label>`;
  textToolShell(workspace, {
    label: '📝 Temizlenecek Metin', placeholder: 'Temizlemek istediğiniz metni yapıştırın...',
    options: `<div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1rem;">
      ${cb('cleanExtraSpaces', 'Fazla boşlukları ve sekmeleri tek boşluğa indir', true)}
      ${cb('cleanEmptyLines', 'Art arda boş satırları teke indir', true)}
      ${cb('cleanTrim', 'Satır başı/sonundaki boşlukları temizle', true)}
      ${cb('cleanLineBreaks', 'Tüm satır sonlarını kaldır (tek paragraf yap)', false)}
      ${cb('cleanInvisible', 'Görünmez karakterleri temizle (PDF/Word\'den kopyalamada çıkanlar)', true)}
    </div>`,
    buttons: '<button class="tool-btn tool-btn-primary" id="cleanBtn">🧹 Temizle</button>',
  });
  $('cleanBtn').addEventListener('click', () => {
    let text = $('textInput').value;
    if (!text.trim()) return showToast('⚠️ Metin girin', true);
    text = text.replace(/\r\n?/g, '\n');
    if ($('cleanInvisible').checked) text = text.replace(/[​-‍﻿­]/g, '').replace(/ /g, ' ');
    if ($('cleanExtraSpaces').checked) text = text.replace(/[ \t]{2,}/g, ' ').replace(/\t/g, ' ');
    if ($('cleanTrim').checked) text = text.split('\n').map(l => l.trim()).join('\n').trim();
    if ($('cleanEmptyLines').checked) text = text.replace(/\n{3,}/g, '\n\n');
    if ($('cleanLineBreaks').checked) text = text.replace(/\s*\n+\s*/g, ' ').trim();
    $('textInput').value = text;
    showTextResult('textResult', text);
    showToast('✅ Metin temizlendi');
  });
}

function renderTextHtmlClean(workspace) {
  textToolShell(workspace, { label: '🌐 HTML İçerikli Metin', placeholder: '<p>HTML içerikli metni buraya yapıştırın...</p>', buttons: '<button class="tool-btn tool-btn-primary" id="cleanHtmlBtn">🌐 HTML Temizle</button>' });
  $('cleanHtmlBtn').addEventListener('click', () => {
    const text = $('textInput').value;
    if (!text.trim()) return showToast('⚠️ HTML girin', true);
    // DOMParser betik çalıştırmaz → yapıştırılan zararlı kod tetiklenmez
    const doc = new DOMParser().parseFromString(text, 'text/html');
    doc.querySelectorAll('script,style,noscript,template,head').forEach(n => n.remove());
    doc.querySelectorAll('br').forEach(n => n.replaceWith('\n'));
    doc.querySelectorAll('li').forEach(n => n.prepend('• '));
    doc.querySelectorAll('p,div,li,tr,h1,h2,h3,h4,h5,h6,blockquote,pre,section,article,header,footer,table,ul,ol').forEach(n => { n.append('\n'); });
    doc.querySelectorAll('td,th').forEach(n => n.append('\t'));
    const clean = (doc.body.textContent || '').replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    showTextResult('textResult', clean);
    showToast('✅ HTML etiketleri temizlendi');
  });
}

function renderTextJsonFormat(workspace) {
  textToolShell(workspace, {
    label: '{ } JSON Girin', placeholder: '{"key": "value", "array": [1, 2, 3]}', rows: 8, mono: true,
    buttons: '<button class="tool-btn tool-btn-primary" id="formatJsonBtn">{ } Formatla</button><button class="tool-btn tool-btn-secondary" id="minifyJsonBtn">Küçült</button>',
  });
  const run = minify => {
    const text = $('textInput').value.trim();
    if (!text) return showToast('⚠️ JSON girin', true);
    try {
      const out = JSON.stringify(JSON.parse(text), null, minify ? 0 : 2);
      $('textInput').value = out;
      showTextResult('textResult', out);
      showToast(minify ? '✅ JSON küçültüldü' : '✅ JSON formatlandı');
    } catch (e) {
      const m = /position (\d+)/.exec(e.message);
      let where = '';
      if (m) { const pos = +m[1], before = text.slice(0, pos); where = ` (satır ${before.split('\n').length}, sütun ${pos - before.lastIndexOf('\n')})`; }
      showToast('❌ Geçersiz JSON' + where + ': ' + e.message.replace(/^JSON\.parse: /, ''), true);
    }
  };
  $('formatJsonBtn').addEventListener('click', () => run(false));
  $('minifyJsonBtn').addEventListener('click', () => run(true));
}

function renderTextXmlFormat(workspace) {
  textToolShell(workspace, {
    label: '&lt; &gt; XML Girin', placeholder: '<root><item>value</item></root>', rows: 8, mono: true,
    buttons: '<button class="tool-btn tool-btn-primary" id="formatXmlBtn">&lt; &gt; Formatla</button><button class="tool-btn tool-btn-secondary" id="minifyXmlBtn">Küçült</button>',
  });
  const run = minify => {
    const text = $('textInput').value.trim();
    if (!text) return showToast('⚠️ XML girin', true);
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    const err = doc.querySelector('parsererror');
    if (err) {
      const msg = (err.textContent || '').split('\n').find(l => /line|satır|error/i.test(l)) || 'yapı hatalı';
      return showToast('❌ Geçersiz XML: ' + msg.trim().slice(0, 140), true);
    }
    const out = minify ? text.replace(/>\s+</g, '><').trim() : formatXML(doc, text);
    $('textInput').value = out;
    showTextResult('textResult', out);
    showToast(minify ? '✅ XML küçültüldü' : '✅ XML formatlandı');
  };
  $('formatXmlBtn').addEventListener('click', () => run(false));
  $('minifyXmlBtn').addEventListener('click', () => run(true));
}

function formatXML(doc, original) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const attr = s => esc(s).replace(/"/g, '&quot;');
  const lines = [];
  const decl = /^\s*(<\?xml[^?]*\?>)/.exec(original);
  if (decl) lines.push(decl[1]);
  const walk = (node, depth) => {
    const pad = '  '.repeat(depth);
    for (const n of node.childNodes) {
      if (n.nodeType === 1) {
        const attrs = Array.from(n.attributes).map(a => ` ${a.name}="${attr(a.value)}"`).join('');
        const kids = Array.from(n.childNodes).filter(k => !(k.nodeType === 3 && !k.textContent.trim()));
        if (!kids.length) lines.push(`${pad}<${n.nodeName}${attrs}/>`);
        else if (kids.length === 1 && kids[0].nodeType === 3) lines.push(`${pad}<${n.nodeName}${attrs}>${esc(kids[0].textContent.trim())}</${n.nodeName}>`);
        else { lines.push(`${pad}<${n.nodeName}${attrs}>`); walk(n, depth + 1); lines.push(`${pad}</${n.nodeName}>`); }
      } else if (n.nodeType === 3 && n.textContent.trim()) lines.push(pad + esc(n.textContent.trim()));
      else if (n.nodeType === 4) lines.push(`${pad}<![CDATA[${n.textContent}]]>`);
      else if (n.nodeType === 8) lines.push(`${pad}<!--${n.textContent}-->`);
      else if (n.nodeType === 7) lines.push(`${pad}<?${n.target} ${n.data}?>`);
    }
  };
  walk(doc, 0);
  return lines.join('\n');
}

function renderTextMdConvert(workspace) {
  textToolShell(workspace, {
    label: '📋 Markdown Girin', placeholder: '# Başlık\n\nBu bir **kalın** ve *italik* metin.\n\n- Liste öğesi 1\n- Liste öğesi 2', rows: 8,
    buttons: '<button class="tool-btn tool-btn-primary" id="convertMdBtn">📋 HTML\'e Dönüştür</button>',
  });
  workspace.insertAdjacentHTML('beforeend', '<div id="mdPreview" style="display:none;margin-top:1rem;"></div>');
  $('convertMdBtn').addEventListener('click', async () => {
    const text = $('textInput').value;
    if (!text.trim()) return showToast('⚠️ Markdown girin', true);
    try { await loadLib('marked'); } catch (e) { return showToast('❌ ' + e.message, true); }
    const html = marked.parse(text, { gfm: true, breaks: true });
    showTextResult('textResult', html);
    $('mdPreview').style.display = 'block';
    $('mdPreview').innerHTML = `<div class="tool-result"><div class="tool-result-header"><span class="tool-result-title">👁️ Önizleme</span></div></div>`;
    // Önizleme yalıtılmış çerçevede: Markdown içindeki betikler çalışmaz
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-same-origin'); // allow-scripts YOK → betikler çalışmaz
    frame.style.cssText = 'width:100%;min-height:200px;border:0;border-radius:var(--radius-md);background:#fff;';
    frame.srcdoc = `<!doctype html><meta charset="utf-8"><style>body{font-family:system-ui,Arial,sans-serif;color:#111;line-height:1.55;padding:12px;margin:0}pre{background:#f3f4f6;padding:10px;border-radius:6px;overflow:auto}code{background:#f3f4f6;padding:1px 4px;border-radius:4px}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}blockquote{border-left:4px solid #ddd;margin:0;padding-left:12px;color:#555}img{max-width:100%}</style>${html}`;
    frame.onload = () => { try { frame.style.height = Math.min(800, frame.contentDocument.body.scrollHeight + 30) + 'px'; } catch (e) { frame.style.height = '400px'; } };
    $('mdPreview').querySelector('.tool-result').appendChild(frame);
    showToast('✅ Markdown HTML\'e dönüştürüldü');
  });
}


// ═══════════════════════════════════════════════════════════
// VİDEO ARAÇLARI (Mediabunny + WebCodecs: donanım hızlandırmalı,
// videoyu gerçek zamanlı oynatmaya gerek kalmadan işler)
// ═══════════════════════════════════════════════════════════

async function mbReady() {
  if (typeof VideoEncoder === 'undefined' || typeof AudioEncoder === 'undefined') {
    throw new Error('Tarayıcınız video işlemeyi desteklemiyor. Chrome, Edge veya güncel Safari (16.4+) kullanın.');
  }
  await loadLib('mediabunny');
  return window.Mediabunny;
}
let _aacRegistered = false, _mp3Registered = false;
async function ensureAacEncoder() {
  const M = await mbReady();
  if (_aacRegistered || await M.canEncodeAudio('aac')) return;
  await loadLib('aac'); MediabunnyAacEncoder.registerAacEncoder(); _aacRegistered = true;
}
async function ensureMp3Encoder() {
  const M = await mbReady();
  if (_mp3Registered || await M.canEncodeAudio('mp3')) return;
  await loadLib('mp3'); MediabunnyMp3Encoder.registerMp3Encoder(); _mp3Registered = true;
}
function mbInput(file) { const M = window.Mediabunny; return new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS }); }

const VIDEO_CONTAINERS = {
  mp4: { make: M => new M.Mp4OutputFormat({ fastStart: 'in-memory' }), mime: 'video/mp4' },
  webm: { make: M => new M.WebMOutputFormat(), mime: 'video/webm' },
  mov: { make: M => new M.MovOutputFormat({ fastStart: 'in-memory' }), mime: 'video/quicktime' },
  mkv: { make: M => new M.MkvOutputFormat(), mime: 'video/x-matroska' },
};

async function probeVideo(file) {
  const M = await mbReady();
  const input = mbInput(file);
  let v, a, duration;
  try {
    v = await input.getPrimaryVideoTrack();
    a = await input.getPrimaryAudioTrack();
    duration = await input.computeDuration();
  } catch (e) {
    throw new Error(`${file.name} okunamadı. Desteklenen formatlar: MP4, MOV, WEBM, MKV.`);
  }
  const info = { input, v, a, duration };
  if (v) { info.width = await v.getDisplayWidth(); info.height = await v.getDisplayHeight(); info.vcodec = v.codec; }
  if (a) { info.sampleRate = await a.getSampleRate(); info.channels = await a.getNumberOfChannels(); info.acodec = a.codec; }
  return info;
}

async function runConversion(opts, label) {
  const M = window.Mediabunny;
  const conv = await M.Conversion.init({ ...opts, showWarnings: false });
  if (!conv.isValid) {
    const why = conv.discardedTracks.map(t => t.reason).join(', ');
    throw new Error('Bu dosya bu şekilde dönüştürülemiyor' + (why ? ` (${why})` : '') + '. Başka bir format deneyin.');
  }
  const lostAudio = conv.discardedTracks.some(t => t.track.type === 'audio' && t.reason !== 'discarded_by_user');
  const t0 = performance.now();
  conv.onProgress = p => {
    const el = (performance.now() - t0) / 1000;
    const eta = p > 0.03 ? Math.max(0, Math.round(el / p - el)) : null;
    updateProgress(5 + p * 90, label, `%${Math.round(p * 100)}${eta !== null ? ` · kalan ~${eta} sn` : ''}`);
  };
  await conv.execute();
  if (lostAudio) showToast('⚠️ Ses kanalı bu formatta desteklenmediği için çıkarıldı', true);
}

function outputBlob(output, mime) { return new Blob([output.target.buffer], { type: mime }); }

function videoToolShell(workspace, { inputs = '', info = '', button, btnId, accept = 'video/*', multiple = false, title = 'Video Seçin', subtitle, onFiles }) {
  workspace.innerHTML = `<div id="fileUploadContainer"></div>
    <div id="videoMeta" style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.5rem;"></div>
    ${inputs}
    ${info ? `<div class="info-card"><span class="info-icon">💡</span><p>${info}</p></div>` : ''}
    <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="${btnId}" disabled>${button}</button></div>`;
  return createFileUploadUI($('fileUploadContainer'), {
    accept, multiple, icon: '🎥', title, subtitle, formats: ['MP4', 'MOV', 'WEBM', 'MKV'],
    onFiles: async files => {
      $(btnId).disabled = multiple ? files.length < 2 : !files.length;
      $('videoMeta').textContent = '';
      if (files.length && !multiple) {
        try {
          const i = await probeVideo(files[0]);
          $('videoMeta').textContent = `ℹ️ ${i.width ? i.width + '×' + i.height + ' · ' : ''}${fmtDuration(i.duration)} · ${formatFileSize(files[0].size)}${i.vcodec ? ' · ' + i.vcodec.toUpperCase() : ''}${i.acodec ? ' + ' + i.acodec.toUpperCase() : ' · sessiz'}`;
          if (onFiles) onFiles(files, i);
        } catch (e) { $('videoMeta').textContent = '⚠️ ' + e.message; }
      } else if (onFiles) onFiles(files);
    }
  });
}

function fmtDuration(s) {
  if (!isFinite(s)) return '?';
  const m = Math.floor(s / 60), sec = Math.round(s % 60);
  return m ? `${m} dk ${sec} sn` : `${(Math.round(s * 10) / 10)} sn`;
}

// ─── Format Dönüştürme ──────────────────────────────────
function renderVideoConvert(workspace) {
  const uploader = videoToolShell(workspace, {
    btnId: 'convertVideoBtn', button: '🔄 Dönüştür', subtitle: 'Dönüştürmek istediğiniz videoyu seçin',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🔄 Hedef Format</label>
        <select class="tool-select" id="videoFormat">
          <option value="mp4">MP4 (her cihazda açılır)</option>
          <option value="webm">WEBM (web için)</option>
          <option value="mov">MOV (Apple)</option>
          <option value="mkv">MKV</option>
        </select>
      </div>`,
    info: 'Dönüştürme tarayıcınızda donanım hızlandırmalı yapılır, dosya hiçbir yere yüklenmez. Codec uyumluysa video yeniden kodlanmadan saniyeler içinde dönüştürülür.',
  });
  $('convertVideoBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const fmt = $('videoFormat').value;
    runTask('Video dönüştürülüyor...', async () => {
      const M = await mbReady();
      if (fmt !== 'webm') await ensureAacEncoder();
      const input = mbInput(file);
      const output = new M.Output({ format: VIDEO_CONTAINERS[fmt].make(M), target: new M.BufferTarget() });
      // MP4/MOV her cihazda açılsın diye H.264 + AAC; WEBM için VP9/VP8 + Opus. Codec zaten uygunsa yeniden kodlanmaz (hızlı).
      const codecs = { mp4: ['avc', 'aac'], mov: ['avc', 'aac'], webm: [null, 'opus'], mkv: [null, null] }[fmt];
      const video = codecs[0] ? { codec: codecs[0] } : (fmt === 'webm' ? async t => ({ codec: ['vp9', 'vp8', 'av1'].includes(t.codec) ? t.codec : (await M.canEncodeVideo('vp9') ? 'vp9' : 'vp8') }) : undefined);
      await runConversion({ input, output, video, audio: codecs[1] ? { codec: codecs[1] } : undefined }, 'Video dönüştürülüyor...');
      const blob = outputBlob(output, VIDEO_CONTAINERS[fmt].mime);
      showSuccessOverlay(blob, `${baseName(file.name)}.${fmt}`, `${extOf(file.name).toUpperCase()} → ${fmt.toUpperCase()} (${formatFileSize(blob.size)})`);
    });
  });
}

// ─── Sıkıştırma ─────────────────────────────────────────
function renderVideoCompress(workspace) {
  let meta = null;
  const uploader = videoToolShell(workspace, {
    btnId: 'compressVideoBtn', button: '📦 Sıkıştır', subtitle: 'Sıkıştırmak istediğiniz videoyu seçin',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">📦 Sıkıştırma Seviyesi</label>
        <select class="tool-select" id="compressLevel">
          <option value="high">Hafif — kalite yüksek (en fazla 1080p)</option>
          <option value="medium" selected>Orta — önerilen (en fazla 720p)</option>
          <option value="low">Güçlü — en küçük dosya (en fazla 480p)</option>
        </select>
      </div>`,
    info: 'Sonuç her cihazda açılan MP4 olarak kaydedilir. İşlem donanım hızlandırmalıdır; çoğu video, süresinden çok daha kısa sürede sıkıştırılır.',
    onFiles: (f, i) => { meta = i || null; },
  });
  $('compressVideoBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const level = $('compressLevel').value;
    runTask('Video sıkıştırılıyor...', async () => {
      const M = await mbReady();
      await ensureAacEncoder();
      const info = meta || await probeVideo(file);
      if (!info.v) throw new Error('Bu dosyada görüntü yok. Ses dosyaları için "Videodan Ses Ayırma" aracını kullanın.');
      const preset = { high: { h: 1080, f: 0.7, ab: 128000 }, medium: { h: 720, f: 0.45, ab: 96000 }, low: { h: 480, f: 0.25, ab: 64000 } }[level];
      const srcKbps = file.size * 8 / Math.max(1, info.duration);
      const short = Math.min(info.width, info.height);
      const scale = Math.min(1, preset.h / short);
      const outW = Math.round(info.width * scale / 2) * 2, outH = Math.round(info.height * scale / 2) * 2;
      const pixelBudget = outW * outH * 30 * 0.1; // makul üst sınır
      const vb = Math.max(250000, Math.min(srcKbps * preset.f, pixelBudget));
      const output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
      await runConversion({
        input: info.input, output,
        video: { width: outW, height: outH, fit: 'contain', codec: 'avc', bitrate: Math.round(vb), forceTranscode: true },
        audio: { codec: 'aac', bitrate: preset.ab, forceTranscode: !!info.a && info.acodec !== 'aac' },
      }, 'Video sıkıştırılıyor...');
      let blob = outputBlob(output, 'video/mp4');
      if (blob.size >= file.size) throw new Error('Video zaten iyi sıkıştırılmış; daha küçük hali oluşturulamadı. "Güçlü" seviyesini deneyin.');
      const pct = ((file.size - blob.size) / file.size * 100).toFixed(0);
      showSuccessOverlay(blob, `${baseName(file.name)}_sikistirilmis.mp4`, `${formatFileSize(file.size)} → ${formatFileSize(blob.size)} (%${pct} küçüldü, ${outW}×${outH})`);
    });
  });
}

// ─── Videodan Ses Ayırma ────────────────────────────────
function renderVideoExtractAudio(workspace) {
  let meta = null;
  const uploader = videoToolShell(workspace, {
    btnId: 'extractBtn', button: '🎧 Ses Ayır', subtitle: 'Ses çıkarmak istediğiniz videoyu seçin',
    inputs: `<div class="tool-input-group" style="margin-top:1rem;">
        <label class="tool-label">🎵 Ses Formatı</label>
        <select class="tool-select" id="audioOutFormat">
          <option value="mp3" selected>MP3 (her yerde çalar)</option>
          <option value="original">Orijinal ses (en hızlı, kayıpsız: M4A/OGG)</option>
          <option value="wav">WAV (sıkıştırmasız)</option>
        </select>
      </div>`,
    info: 'Videodaki ses saniyeler içinde ayrılır; video oynatılmaz, işlem tamamen cihazınızda yapılır.',
    onFiles: (f, i) => { meta = i || null; },
  });
  $('extractBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const fmt = $('audioOutFormat').value;
    runTask('Ses ayrılıyor...', async () => {
      const M = await mbReady();
      const info = meta || await probeVideo(file);
      if (!info.a) throw new Error('Bu videoda ses kanalı yok.');
      let format, ext, mime, audio = {};
      if (fmt === 'mp3') { await ensureMp3Encoder(); format = new M.Mp3OutputFormat(); ext = 'mp3'; mime = 'audio/mpeg'; audio = { codec: 'mp3', bitrate: 192000 }; }
      else if (fmt === 'wav') { format = new M.WavOutputFormat(); ext = 'wav'; mime = 'audio/wav'; audio = { codec: 'pcm-s16' }; }
      else {
        const c = info.acodec;
        if (c === 'aac') { format = new M.Mp4OutputFormat({ fastStart: 'in-memory' }); ext = 'm4a'; mime = 'audio/mp4'; }
        else if (c === 'opus' || c === 'vorbis') { format = new M.OggOutputFormat(); ext = 'ogg'; mime = 'audio/ogg'; }
        else if (c === 'mp3') { format = new M.Mp3OutputFormat(); ext = 'mp3'; mime = 'audio/mpeg'; }
        else { await ensureMp3Encoder(); format = new M.Mp3OutputFormat(); ext = 'mp3'; mime = 'audio/mpeg'; audio = { codec: 'mp3', bitrate: 192000 }; }
      }
      const output = new M.Output({ format, target: new M.BufferTarget() });
      await runConversion({ input: info.input, output, video: { discard: true }, audio }, 'Ses ayrılıyor...');
      const blob = outputBlob(output, mime);
      showSuccessOverlay(blob, `${baseName(file.name)}.${ext}`, `Ses ayrıldı: ${ext.toUpperCase()}, ${fmtDuration(info.duration)} (${formatFileSize(blob.size)})`);
    });
  });
}

// ─── Videodan Ekran Görüntüsü ───────────────────────────
function renderVideoScreenshot(workspace) {
  workspace.innerHTML = `<div id="fileUploadContainer"></div>
    <div id="screenshotControls" style="display:none;margin-top:1rem;">
      <div class="tool-input-group">
        <label class="tool-label">⏱️ Zaman</label>
        <div class="tool-range-container">
          <input type="range" class="tool-range" id="screenshotTime" min="0" max="100" value="0" step="0.04">
          <span class="tool-range-value" id="screenshotTimeVal">0.0s</span>
        </div>
        <div style="display:flex;gap:0.4rem;margin-top:0.4rem;">
          <button class="tool-btn" id="ssPrev" style="flex:1;">⏪ -1 sn</button>
          <button class="tool-btn" id="ssPrevF" style="flex:1;">◀ Kare</button>
          <button class="tool-btn" id="ssNextF" style="flex:1;">Kare ▶</button>
          <button class="tool-btn" id="ssNext" style="flex:1;">+1 sn ⏩</button>
        </div>
      </div>
      <div class="tool-input-group">
        <label class="tool-label">🖼️ Format</label>
        <select class="tool-select" id="ssFormat"><option value="jpg">JPG</option><option value="png">PNG (kayıpsız)</option></select>
      </div>
      <div class="canvas-preview" id="screenshotPreview"></div>
      <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="captureBtn">📸 Yakala ve İndir</button></div>
    </div>`;
  let videoEl = null, canvasEl = null, fileName = 'video', fps = 30;
  const seek = t => {
    if (!videoEl) return;
    t = Math.max(0, Math.min(videoEl.duration || 0, t));
    $('screenshotTime').value = t; $('screenshotTimeVal').textContent = t.toFixed(2) + 's';
    videoEl.currentTime = t;
  };
  createFileUploadUI($('fileUploadContainer'), {
    accept: 'video/*', multiple: false, icon: '📸', title: 'Video Seçin',
    subtitle: 'Ekran görüntüsü almak istediğiniz videoyu seçin', formats: ['MP4', 'WEBM', 'MOV'],
    onFiles: async files => {
      $('screenshotControls').style.display = 'none';
      if (!files.length) return;
      fileName = baseName(files[0].name);
      if (videoEl) URL.revokeObjectURL(videoEl.src);
      videoEl = document.createElement('video');
      videoEl.muted = true; videoEl.playsInline = true; videoEl.preload = 'auto';
      videoEl.src = URL.createObjectURL(files[0]);
      try { await new Promise((res, rej) => { videoEl.onloadeddata = res; videoEl.onerror = () => rej(new Error('Video açılamadı; tarayıcınız bu formatı oynatamıyor olabilir.')); }); }
      catch (e) { return showToast('❌ ' + e.message, true); }
      canvasEl = makeCanvas(videoEl.videoWidth, videoEl.videoHeight);
      canvasEl.style.maxWidth = '100%';
      $('screenshotPreview').innerHTML = ''; $('screenshotPreview').appendChild(canvasEl);
      videoEl.onseeked = () => canvasEl.getContext('2d').drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
      $('screenshotTime').max = videoEl.duration;
      $('screenshotControls').style.display = 'block';
      seek(0);
    }
  });
  $('screenshotTime').addEventListener('input', () => seek(parseFloat($('screenshotTime').value)));
  $('ssPrev').addEventListener('click', () => seek(videoEl.currentTime - 1));
  $('ssNext').addEventListener('click', () => seek(videoEl.currentTime + 1));
  $('ssPrevF').addEventListener('click', () => seek(videoEl.currentTime - 1 / fps));
  $('ssNextF').addEventListener('click', () => seek(videoEl.currentTime + 1 / fps));
  // Dinleyici sadece bu araçtaki butona bağlı (önceden belgeye bağlanıyor ve araç her açıldığında çoğalıyordu)
  $('captureBtn').addEventListener('click', async () => {
    if (!canvasEl) return;
    const png = $('ssFormat').value === 'png';
    const blob = await canvasToBlob(canvasEl, png ? 'image/png' : 'image/jpeg', 0.95);
    downloadBlob(blob, `${fileName}_${videoEl.currentTime.toFixed(2).replace('.', '_')}s.${png ? 'png' : 'jpg'}`);
    showToast('📸 Ekran görüntüsü indirildi');
  });
}

// ─── Video Birleştirme ──────────────────────────────────
function renderVideoMerge(workspace) {
  const uploader = videoToolShell(workspace, {
    btnId: 'mergeVideoBtn', button: '📎 Videoları Birleştir', multiple: true, title: 'Videoları Seçin',
    subtitle: 'Birleştirmek istediğiniz videoları sırasıyla seçin',
    info: 'Videolar seçim sırasıyla tek MP4\'te birleştirilir. Farklı boyuttaki videolar ilk videonun boyutuna sığdırılır (siyah kenar eklenir). Sesi olmayan videolar için sessizlik eklenir.',
  });
  $('mergeVideoBtn').addEventListener('click', () => {
    const files = uploader.getFiles();
    if (files.length < 2) return;
    runTask('Videolar birleştiriliyor...', () => mergeVideos(files));
  });
}

async function mergeVideos(files) {
  const M = await mbReady();
  await ensureAacEncoder();
  const infos = [];
  for (const f of files) {
    const i = await probeVideo(f);
    if (!i.v) throw new Error(`${f.name} içinde görüntü yok.`);
    infos.push(i);
  }
  const total = infos.reduce((s, i) => s + i.duration, 0);
  let W = infos[0].width, H = infos[0].height;
  const s = Math.min(1, 1920 / Math.max(W, H)); W = Math.round(W * s / 2) * 2; H = Math.round(H * s / 2) * 2;
  const output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
  const vcodec = await M.getFirstEncodableVideoCodec(output.format.getSupportedVideoCodecs(), { width: W, height: H });
  if (!vcodec) throw new Error('Tarayıcınız video kodlamayı desteklemiyor.');
  const canvas = new OffscreenCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const videoSource = new M.CanvasSource(canvas, { codec: vcodec, bitrate: M.QUALITY_HIGH });
  output.addVideoTrack(videoSource);
  const SR = 48000, CH = 2;
  const hasAudio = infos.some(i => i.a);
  let audioSource = null;
  if (hasAudio) {
    const acodec = await M.getFirstEncodableAudioCodec(output.format.getSupportedAudioCodecs(), { numberOfChannels: CH, sampleRate: SR });
    if (acodec) { audioSource = new M.AudioSampleSource({ codec: acodec, bitrate: 128000 }); output.addAudioTrack(audioSource); }
  }
  await output.start();
  let offset = 0;
  for (let k = 0; k < infos.length; k++) {
    const info = infos[k];
    const label = `Birleştiriliyor (${k + 1}/${infos.length})`;
    // Görüntü: her kare ortak tuvale sığdırılıp kodlanır
    const sink = new M.VideoSampleSink(info.v);
    let first = null;
    for await (const sample of sink.samples()) {
      if (first === null) first = sample.timestamp;
      const t = sample.timestamp - first;
      if (t >= info.duration + 0.05) { sample.close(); break; }
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      const sw = sample.displayWidth, sh = sample.displayHeight, r = Math.min(W / sw, H / sh);
      sample.draw(ctx, (W - sw * r) / 2, (H - sh * r) / 2, sw * r, sh * r);
      await videoSource.add(offset + t, sample.duration || 1 / 30);
      sample.close();
      updateProgress(5 + ((offset + t) / total) * 88, label, `${fmtDuration(offset + t)} / ${fmtDuration(total)}`);
    }
    // Ses: farklı örnekleme hızları ortak formata çevrilir, ses yoksa sessizlik eklenir
    if (audioSource) {
      if (info.a && info.sampleRate === SR && info.channels === CH) {
        let aFirst = null;
        for await (const a of new M.AudioSampleSink(info.a).samples()) {
          if (aFirst === null) aFirst = a.timestamp;
          const t = a.timestamp - aFirst;
          if (t >= info.duration) { a.close(); break; }
          a.setTimestamp(offset + t); await audioSource.add(a); a.close();
        }
      } else {
        const len = Math.max(1, Math.ceil(info.duration * SR));
        let buf;
        if (info.a) {
          const oc = new OfflineAudioContext(CH, len, SR);
          let aFirst = null;
          for await (const wb of new M.AudioBufferSink(info.a).buffers()) {
            if (aFirst === null) aFirst = wb.timestamp;
            const src = oc.createBufferSource(); src.buffer = wb.buffer; src.connect(oc.destination); src.start(Math.max(0, wb.timestamp - aFirst));
          }
          buf = await oc.startRendering();
        } else buf = new AudioBuffer({ length: len, numberOfChannels: CH, sampleRate: SR });
        for (const a of M.AudioSample.fromAudioBuffer(buf, offset)) { await audioSource.add(a); a.close(); }
      }
    }
    offset += info.duration;
  }
  updateProgress(96, 'Video kaydediliyor...', '');
  await output.finalize();
  const blob = outputBlob(output, 'video/mp4');
  showSuccessOverlay(blob, 'birlestirilmis_video.mp4', `${files.length} video birleştirildi: ${fmtDuration(total)}, ${W}×${H} (${formatFileSize(blob.size)})`);
}

// ─── Video Kırpma ───────────────────────────────────────
function renderVideoTrim(workspace) {
  let duration = 0;
  const uploader = videoToolShell(workspace, {
    btnId: 'trimBtn', button: '✂️ Videoyu Kırp', subtitle: 'Kırpmak istediğiniz videoyu seçin',
    inputs: `<div id="trimControls" style="display:none;margin-top:1rem;">
        <div class="tool-input-group"><label class="tool-label">⏱️ Başlangıç (saniye veya dk:sn)</label><input type="text" inputmode="decimal" class="tool-input" id="trimStart" value="0"></div>
        <div class="tool-input-group"><label class="tool-label">⏱️ Bitiş (saniye veya dk:sn)</label><input type="text" inputmode="decimal" class="tool-input" id="trimEnd" value="0"></div>
      </div>`,
    info: 'Seçtiğiniz aralık orijinal formatta (MP4/WEBM/MOV/MKV) kaydedilir. İşlem videoyu oynatmadan, hızlıca yapılır.',
    onFiles: (files, info) => {
      $('trimControls').style.display = files.length && info ? 'block' : 'none';
      if (info) { duration = info.duration; $('trimEnd').value = (Math.floor(duration * 10) / 10).toString(); $('trimStart').value = '0'; }
      $('trimBtn').disabled = !(files.length && info);
    },
  });
  const parseT = s => { s = String(s).trim().replace(',', '.'); if (s.includes(':')) return s.split(':').reduce((a, p) => a * 60 + parseFloat(p || 0), 0); return parseFloat(s); };
  $('trimBtn').addEventListener('click', () => {
    const file = uploader.getFiles()[0];
    if (!file) return;
    const start = parseT($('trimStart').value), end = Math.min(parseT($('trimEnd').value), duration);
    if (!(start >= 0) || !(end > 0)) return showToast('⚠️ Geçerli zaman girin (örn: 12.5 veya 1:30)', true);
    if (start >= end) return showToast('⚠️ Başlangıç, bitişten küçük olmalı', true);
    runTask('Video kırpılıyor...', async () => {
      const M = await mbReady();
      let ext = extOf(file.name); if (!VIDEO_CONTAINERS[ext]) ext = 'mp4';
      if (ext !== 'webm') await ensureAacEncoder();
      const output = new M.Output({ format: VIDEO_CONTAINERS[ext].make(M), target: new M.BufferTarget() });
      await runConversion({ input: mbInput(file), output, trim: { start, end } }, 'Video kırpılıyor...');
      const blob = outputBlob(output, VIDEO_CONTAINERS[ext].mime);
      showSuccessOverlay(blob, `${baseName(file.name)}_kirpilmis.${ext}`, `${fmtDuration(end - start)} uzunluğunda bölüm kesildi (${formatFileSize(blob.size)})`);
    });
  });
}

// ─── URL'den Video / Ses İndirme (sunucu: yt-dlp) ───────
const BACKEND = 'https://yt-sunucu.onrender.com';

function renderVideoDownload(workspace) { renderUrlDownloader(workspace, false); }
function renderAudioDownload(workspace) { renderUrlDownloader(workspace, true); }

function renderUrlDownloader(workspace, audioOnly) {
  workspace.innerHTML = `
    <div class="tool-input-group">
      <label class="tool-label">🔗 Video Bağlantısı</label>
      <input type="url" class="tool-input" id="mediaUrl" placeholder="https://..." autocomplete="off">
    </div>
    <div class="tool-input-group">
      <label class="tool-label">${audioOnly ? '🎵 Ses Formatı' : '📐 Kalite'}</label>
      <select class="tool-select" id="mediaQuality">
        ${audioOnly
          ? '<option value="mp3" selected>MP3</option><option value="m4a">M4A (orijinal, daha hızlı)</option>'
          : '<option value="1080">1080p (Full HD)</option><option value="720" selected>720p (HD)</option><option value="480">480p</option><option value="360">360p (en küçük)</option>'}
      </select>
    </div>
    <div class="info-card warning">
      <span class="info-icon">⚠️</span>
      <p>Twitter/X, Instagram, TikTok, Facebook, Vimeo, Reddit ve yüzlerce siteden indirir. <br><small style="color:#f87171;">YouTube, sunucu IP'lerini sık sık engellediği için çalışmayabilir. Sunucu uykudaysa ilk istek 30-50 sn sürebilir.</small></p>
    </div>
    <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="downloadBtn2" disabled>${audioOnly ? '🎵 Ses İndir' : '⬇️ Video İndir'}</button></div>
    <div id="mediaResult"></div>`;
  $('mediaUrl').addEventListener('input', () => { $('downloadBtn2').disabled = !/^https?:\/\/\S+\.\S+/.test($('mediaUrl').value.trim()); });
  $('downloadBtn2').addEventListener('click', async () => {
    const url = $('mediaUrl').value.trim();
    const q = $('mediaQuality').value;
    const btn = $('downloadBtn2');
    btn.disabled = true;
    const started = Date.now();
    const tick = setInterval(() => { btn.innerHTML = `⏳ Sunucu hazırlıyor... ${Math.round((Date.now() - started) / 1000)} sn`; }, 1000);
    btn.innerHTML = '⏳ Sunucu hazırlıyor...';
    $('mediaResult').innerHTML = `<div class="info-card" style="margin-top:1rem;"><span class="info-icon">⏳</span><p>Video sunucuda indiriliyor ve hazırlanıyor. Uzun videolarda bu birkaç dakika sürebilir, lütfen sayfayı kapatmayın.</p></div>`;
    try {
      const params = new URLSearchParams({ url, audio: audioOnly ? '1' : '0', quality: q });
      const r = await fetch(`${BACKEND}/api/media/prepare?${params}`, { method: 'POST' });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.detail || `Sunucu hatası (${r.status})`);
      const link = BACKEND + data.url;
      const a = document.createElement('a'); a.href = link; a.rel = 'noopener'; a.download = data.filename || '';
      document.body.appendChild(a); a.click(); a.remove();
      $('mediaResult').innerHTML = `
        <div class="tool-result" style="margin-top:1rem;">
          <div class="tool-result-header"><span class="tool-result-title">✅ İndirme Başladı</span></div>
          <div class="tool-result-content" style="margin-top:0.5rem;">
            <p style="font-size:0.85rem;"><b>${escapeHtml(data.title || data.filename || '')}</b><br>${data.size ? formatFileSize(data.size) : ''}</p>
            <p style="font-size:0.8rem;margin-top:0.4rem;">Başlamadıysa: <a href="${link}" download="${escapeHtml(data.filename || '')}" style="color:#a78bfa;">📥 buraya dokunun</a> (bağlantı 10 dk geçerli)</p>
          </div>
        </div>`;
      showToast('✅ İndirme başladı');
    } catch (err) {
      const msg = err instanceof TypeError ? 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin (sunucu uyanıyorsa 30 sn sonra).' : err.message;
      $('mediaResult').innerHTML = `<div class="info-card warning" style="margin-top:1rem;"><span class="info-icon">⚠️</span><p>${escapeHtml(msg)}</p></div>`;
      showToast('❌ İndirilemedi', true);
    } finally {
      clearInterval(tick);
      btn.disabled = false;
      btn.innerHTML = audioOnly ? '🎵 Ses İndir' : '⬇️ Video İndir';
    }
  });
}


// ═══════════════════════════════════════════════════════════
// YAPAY ZEKA ARAÇLARI (Gemini, anahtar sunucuda saklı)
// ═══════════════════════════════════════════════════════════

// Yanıtı yazıldıkça alır. onStatus: bekleme durumu, onText: o ana kadarki metin.
async function streamAi(path, body, { onStatus, onText, signal }) {
  const t0 = Date.now();
  let started = false, text = '';
  const report = () => {
    const s = Math.round((Date.now() - t0) / 1000);
    onStatus(started ? 'Düşünüyor…' : s < 4 ? 'Gönderiliyor…' : `Sunucu uyanıyor… ${s} sn (ilk soruda 1 dakikayı bulabilir)`);
  };
  report();
  const tick = setInterval(() => { if (!text) report(); }, 1000);
  try {
    for (let attempt = 0; ; attempt++) {
      const ctrl = new AbortController();
      const stop = () => ctrl.abort();
      if (signal.aborted) stop();
      signal.addEventListener('abort', stop);
      let idle, timedOut = false;
      const arm = ms => { clearTimeout(idle); idle = setTimeout(() => { timedOut = true; ctrl.abort(); }, ms); };
      try {
        arm(90000); // uyuyan sunucunun açılması için
        const r = await fetch(BACKEND + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
        if (!r.ok) {
          const d = await r.json().catch(() => ({}));
          const err = new Error(typeof d.detail === 'string' ? d.detail : `Sunucu hatası (${r.status})`);
          err.retry = [502, 503, 504].includes(r.status) && !d.detail;
          throw err;
        }
        const reader = r.body.getReader(), dec = new TextDecoder();
        let buf = '', finished = false;
        while (!finished) {
          arm(50000);
          const { done, value } = await reader.read();
          buf += done ? dec.decode() : dec.decode(value, { stream: true });
          const lines = buf.split('\n');
          buf = lines.pop();
          for (const l of lines) {
            if (!l.trim()) continue;
            const m = JSON.parse(l);
            if (m.start) { started = true; report(); }
            if (m.t) { text += m.t; onText(text); }
            if (m.error) throw new Error(m.error);
            if (m.done) finished = true;
          }
          if (done && !finished) throw Object.assign(new Error('Bağlantı yarıda koptu.'), { retry: true });
        }
        return text.trim();
      } catch (e) {
        if (signal.aborted) throw Object.assign(new Error('Durduruldu.'), { stopped: true, partial: text });
        const network = e instanceof TypeError;
        if (!text && attempt === 0 && !timedOut && (network || e.retry)) {
          started = false;
          await new Promise(res => setTimeout(res, 2500));
          continue; // bir kez kendiliğinden tekrar dene
        }
        throw Object.assign(new Error(timedOut ? 'Yanıt çok uzun sürdü.' : network ? 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.' : e.message), { partial: text });
      } finally { clearTimeout(idle); signal.removeEventListener('abort', stop); }
    }
  } finally { clearInterval(tick); }
}

function autoGrow(el) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; }

function renderAiEmailImprover(workspace) {
  workspace.innerHTML = `
    <div class="info-card" style="background: linear-gradient(135deg, #10b98122, #05966922); border-color: #10b981;">
      <span class="info-icon">🤖</span>
      <p>Özensiz veya hızlıca yazdığınız metinleri saniyeler içinde <strong>profesyonel, kurumsal ve kusursuz</strong> bir e-postaya dönüştürür. Google Gemini altyapısını kullanır.</p>
    </div>
    <div class="tool-input-group" style="margin-top: 1rem;">
      <label class="tool-label">✍️ Taslak Metniniz</label>
      <textarea class="tool-input" id="draftInput" rows="5" placeholder="Örn: abi şu işi halledemedik yarın göndericem kusura bakma..."></textarea>
    </div>
    <div class="tool-input-group">
      <label class="tool-label">🎯 İstenen Ton / Üslup</label>
      <select class="tool-select" id="emailTone">
        <option value="Çok profesyonel ve ciddi bir kurumsal e-posta">Kurumsal & Ciddi</option>
        <option value="Profesyonel ama samimi ve kibar bir e-posta">Profesyonel & Samimi</option>
        <option value="Özür dileyen, durumu açıklayan profesyonel bir e-posta">Özür & Telafi</option>
        <option value="İkna edici, pazarlama/satış odaklı profesyonel bir e-posta">İkna Edici / Satış</option>
        <option value="Kısa ve net, gereksiz kelime içermeyen bir iş mesajı">Kısa & Net</option>
        <option value="Akıcı ve profesyonel İngilizce bir e-posta (metni İngilizceye çevirerek)">İngilizce E-posta</option>
      </select>
    </div>
    <div class="tool-btn-row">
      <button class="tool-btn tool-btn-primary" id="improveBtn" disabled style="background: linear-gradient(135deg, #10b981, #059669); border-color: #059669;">✨ Profesyonelleştir</button>
    </div>
    <div id="aiResultContainer" style="display: none; margin-top: 1.5rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
        <label class="tool-label" style="margin: 0;">✅ Profesyonel Sonuç</label>
        <button id="copyAiBtn" class="copy-btn">📋 Kopyala</button>
      </div>
      <textarea class="tool-input" id="aiOutput" rows="8" style="background-color: #1e293b; border-color: #10b98155; color: #f8fafc;"></textarea>
    </div>`;
  $('draftInput').addEventListener('input', function () { $('improveBtn').disabled = !this.value.trim(); autoGrow(this); });
  $('copyAiBtn').addEventListener('click', () => { if ($('aiOutput').value) copyText($('aiOutput').value, $('copyAiBtn')); });
  wakeServers();
  const btn = $('improveBtn'), out = $('aiOutput'), box = $('aiResultContainer'), draft = $('draftInput');
  btn.addEventListener('click', async () => {
    const draftText = draft.value.trim();
    if (!draftText) return;
    btn.disabled = true;
    try {
      const text = await streamAi('/api/ai/email/stream', { draftText, tone: $('emailTone').value }, {
        signal: new AbortController().signal,
        onStatus: s => { btn.textContent = '⏳ ' + s; },
        onText: t => { btn.textContent = '✍️ Yazıyor…'; box.style.display = 'block'; out.value = t; autoGrow(out); },
      });
      out.value = text; autoGrow(out);
      showToast('✨ E-postanız profesyonelleştirildi');
    } catch (e) { showToast('❌ ' + e.message + (e.partial ? ' Metin eksik olabilir.' : ''), true); }
    finally { btn.textContent = '✨ Profesyonelleştir'; btn.disabled = !draft.value.trim(); }
  });
}

function renderAiChat(workspace) {
  const history = [];
  workspace.innerHTML = `
    <div class="info-card" style="background: linear-gradient(135deg, #10b98122, #05966922); border-color: #10b981;">
      <span class="info-icon">💬</span>
      <p>Yapay zekaya istediğiniz soruyu sorun. Önceki sorularınızı hatırlar, böylece devam soruları sorabilirsiniz. Arka planda <strong>Google Gemini</strong> kullanılır.</p>
    </div>
    <div id="chatLog" style="display:flex;flex-direction:column;gap:0.6rem;margin-top:1rem;"></div>
    <div class="tool-input-group" style="margin-top: 1rem;">
      <label class="tool-label">Soru veya İsteğiniz</label>
      <textarea class="tool-input" id="askInput" rows="3" placeholder="Örn: Fiber optik kabloda OTDR ölçümü nasıl yorumlanır?"></textarea>
      <div style="font-size:0.7rem;color:var(--text-secondary);margin-top:0.25rem;">Ctrl+Enter ile gönder</div>
    </div>
    <div class="tool-btn-row">
      <button class="tool-btn tool-btn-primary" id="askBtn" disabled style="background: linear-gradient(135deg, #10b981, #059669); border-color: #059669;">🚀 Gönder</button>
      <button class="tool-btn tool-btn-secondary" id="stopBtn" style="display:none;">⏹ Durdur</button>
      <button class="tool-btn tool-btn-secondary" id="newChatBtn" style="display:none;">🗑 Yeni Sohbet</button>
    </div>`;
  wakeServers();
  const log = $('chatLog'), input = $('askInput'), askBtn = $('askBtn'), stopBtn = $('stopBtn'), newBtn = $('newChatBtn');
  let ctrl = null; // yanıt sürerken dolu
  const syncBtn = () => { askBtn.disabled = !!ctrl || !input.value.trim(); };
  const smallBtn = (label, fn) => {
    const b = document.createElement('button');
    b.className = 'copy-btn'; b.textContent = label; b.style.cssText = 'margin:0.5rem 0.4rem 0 0;';
    b.addEventListener('click', () => fn(b));
    return b;
  };
  const bubble = (role, text) => {
    const d = document.createElement('div'), body = document.createElement('div');
    d.style.cssText = `padding:0.7rem 0.85rem;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;font-size:0.85rem;${role === 'user' ? 'align-self:flex-end;background:#4f46e533;border:1px solid #6366f155;max-width:85%;' : 'background:#1e293b;border:1px solid #10b98155;color:#f8fafc;'}`;
    body.textContent = text;
    d.appendChild(body); log.appendChild(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return { d, body };
  };
  const ask = async question => {
    const my = ctrl = new AbortController();
    syncBtn(); stopBtn.style.display = ''; newBtn.style.display = 'none';
    const { d, body } = bubble('model', '');
    body.style.opacity = '0.7';
    try {
      const text = await streamAi('/api/ai/ask/stream', { question, history: history.slice(-8) }, {
        signal: my.signal,
        onStatus: s => { body.textContent = '⏳ ' + s; },
        onText: t => { body.style.opacity = ''; body.textContent = t; },
      });
      body.textContent = text;
      history.push({ role: 'user', text: question }, { role: 'model', text });
      d.appendChild(smallBtn('📋 Kopyala', b => copyText(text, b)));
    } catch (e) {
      body.style.opacity = '';
      const note = (e.stopped ? '⏹ ' : '⚠️ ') + e.message;
      body.textContent = e.partial ? e.partial + '\n\n' + note : note;
      d.appendChild(smallBtn('🔄 Tekrar dene', () => { if (!ctrl) { d.remove(); ask(question); } }));
    } finally {
      ctrl = null; stopBtn.style.display = 'none'; newBtn.style.display = ''; syncBtn();
    }
  };
  const send = () => {
    const question = input.value.trim();
    if (!question || ctrl) return;
    bubble('user', question);
    input.value = ''; autoGrow(input);
    ask(question);
  };
  stopBtn.addEventListener('click', () => { if (ctrl) ctrl.abort(); });
  input.addEventListener('input', () => { syncBtn(); autoGrow(input); });
  $('askInput').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
  askBtn.addEventListener('click', send);
  newBtn.addEventListener('click', () => { history.length = 0; log.innerHTML = ''; newBtn.style.display = 'none'; });
}

// ═══════════════════════════════════════════════════════════
// SHARED UI HELPERS
// ═══════════════════════════════════════════════════════════

function showTextResult(containerId, text) {
  const container = $(containerId);
  container.innerHTML = `
    <div class="tool-result">
      <div class="tool-result-header">
        <span class="tool-result-title">📄 Sonuç</span>
        <button class="copy-btn" id="copyResultBtn">📋 Kopyala</button>
      </div>
      <div class="tool-result-content" id="resultContent">${escapeHtml(text)}</div>
    </div>`;

  $('copyResultBtn').addEventListener('click', () => copyText(text, $('copyResultBtn')));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ═══════════════════════════════════════════════════════════
// OVERLAYS & PWA
// ═══════════════════════════════════════════════════════════

function setupOverlays() {
  // Download button
  $('downloadBtn').addEventListener('click', () => {
    if (!appState.resultBlob) return;
    downloadBlob(appState.resultBlob, appState.resultName);
    showToast('📥 Dosya indiriliyor...');
  });

  // Close success
  $('closeSuccess').addEventListener('click', () => {
    $('successOverlay').classList.remove('active');
  });
}

function setupInstall() {
  let deferredPrompt;

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    $('installBanner').classList.add('show');
  });

  $('installBtn').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('🎉 Uygulama yüklendi!');
    }
    deferredPrompt = null;
    $('installBanner').classList.remove('show');
  });

  $('installDismiss').addEventListener('click', () => {
    $('installBanner').classList.remove('show');
  });
}

// ─── Service Worker Registration ─────────────────────────
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => console.log('SW registered:', reg.scope))
    .catch(err => console.log('SW registration failed:', err));
}




// ═══════════════════════════════════════════════════════════
// CİHAZLAR ARASI AKTAR (Pano) — telefondan PC'ye geçici aktarım
// Sunucu dosyaları 10 dakika sonra siler. Aynı "Aktarma Anahtarı"nı
// giren cihazlar aynı kutuyu görür; anahtar sunucuda saklanmaz (hash).
// ═══════════════════════════════════════════════════════════

const PANO_API = 'https://pano-aktar.onrender.com/api/clipboard'; // Frankfurt sunucusu
let panoTimer = null;
let panoTick = null;

function panoFmtSize(b) {
  if (!b && b !== 0) return '';
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / 1024 / 1024).toFixed(1) + ' MB';
}

function panoFmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function panoEsc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderPanoAktar(workspace) {
  clearInterval(panoTimer); clearInterval(panoTick);
  const savedKey = localStorage.getItem('panoKey') || '';

  workspace.innerHTML = `
    <div class="info-card" style="background: linear-gradient(135deg, #6366f122, #0ea5e922); border-color: #6366f1;">
      <span class="info-icon">📲</span>
      <p>Telefondan dosya veya metin yükle, bilgisayarda aynı anahtarla aç ve indir. Her şey <strong>10 dakika</strong> sonra sunucudan otomatik silinir.</p>
    </div>

    <div class="tool-input-group">
      <label class="tool-label">🔑 Aktarma Anahtarı <span style="color:#94a3b8;font-weight:normal;">(iki cihazda da aynı olmalı)</span></label>
      <div style="display:flex; gap:0.5rem;">
        <input type="password" class="tool-input" id="panoKey" placeholder="En az 6 karakter, sadece sen bil" value="${panoEsc(savedKey)}" autocomplete="off" style="flex:1;">
        <button class="tool-btn" id="panoKeyShow" style="flex:0 0 auto; width:auto; padding:0 0.9rem;">👁</button>
      </div>
      <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
        <button class="tool-btn" id="panoKeyGen" style="flex:1;">🎲 Rastgele üret</button>
        <button class="tool-btn tool-btn-primary" id="panoKeySave" style="flex:1;">💾 Kaydet</button>
      </div>
    </div>

    <div class="tool-input-group" style="margin-top:1rem;">
      <label class="tool-label">⬆️ Dosya Gönder</label>
      <div class="upload-area" id="panoUploadArea">
        <input type="file" id="panoFileInput" multiple>
        <div class="upload-area-content">
          <div class="upload-icon">📤</div>
          <div class="upload-title">Dosya seç veya sürükle</div>
          <div class="upload-subtitle">Her dosya en fazla 1 GB</div>
        </div>
      </div>
      <div id="panoProgress" style="display:none; margin-top:0.5rem;">
        <div style="height:8px; background:#1e293b; border-radius:4px; overflow:hidden;">
          <div id="panoProgressBar" style="height:100%; width:0%; background:linear-gradient(90deg,#6366f1,#0ea5e9); transition:width .2s;"></div>
        </div>
        <div id="panoProgressText" style="font-size:0.85rem; color:#94a3b8; margin-top:0.25rem;"></div>
      </div>
    </div>

    <div class="tool-input-group">
      <label class="tool-label">📝 Metin / Link Gönder</label>
      <textarea class="tool-input" id="panoText" rows="3" placeholder="Bir link, not veya kopyaladığın bir metin..."></textarea>
      <div class="tool-btn-row"><button class="tool-btn tool-btn-primary" id="panoSendText">Gönder</button></div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.5rem;">
      <label class="tool-label" style="margin:0;">📥 Gelen Kutusu</label>
      <button class="tool-btn" id="panoRefresh" style="padding:0.4rem 0.8rem; flex:0 0 auto; width:auto;">🔄 Yenile</button>
    </div>
    <div id="panoStatus" style="font-size:0.85rem; color:#94a3b8; margin:0.25rem 0 0.75rem;"></div>
    <div id="panoList"></div>
  `;

  const getKey = () => $('panoKey').value.trim();
  // Sunucuya giden anahtar: Türkçe harfler (ş, ğ, ı...) istek başlığında kullanılamadığı için kodlanır.
  // İngilizce harf/rakamdan oluşan eski anahtarlar aynen kalır, yani mevcut kutular bozulmaz.
  const sendKey = () => encodeURIComponent(getKey().normalize('NFC'));
  let items = { texts: [], files: [] };

  $('panoKeyShow').addEventListener('click', () => {
    const i = $('panoKey'); i.type = i.type === 'password' ? 'text' : 'password';
  });
  $('panoKeyGen').addEventListener('click', () => {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    const arr = crypto.getRandomValues(new Uint32Array(12));
    const k = Array.from(arr, n => chars[n % chars.length]).join('').replace(/(.{4})(?!$)/g, '$1-');
    $('panoKey').value = k; $('panoKey').type = 'text';
    showToast('Anahtarı diğer cihazda da aynen gir');
  });
  $('panoKeySave').addEventListener('click', () => {
    if (getKey().length < 6) return showToast('Anahtar en az 6 karakter olmalı', true);
    localStorage.setItem('panoKey', getKey());
    showToast('✅ Anahtar bu cihaza kaydedildi');
    load();
  });

  function needKey() {
    if (getKey().length < 6) { showToast('Önce Aktarma Anahtarı gir (en az 6 karakter)', true); return false; }
    localStorage.setItem('panoKey', getKey());
    return true;
  }

  // ── Yükleme (ilerleme çubuklu) ──
  const area = $('panoUploadArea'), input = $('panoFileInput');
  area.addEventListener('click', () => input.click());
  area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('dragover'); });
  area.addEventListener('dragleave', () => area.classList.remove('dragover'));
  area.addEventListener('drop', e => { e.preventDefault(); area.classList.remove('dragover'); uploadAll(Array.from(e.dataTransfer.files)); });
  input.addEventListener('change', () => { uploadAll(Array.from(input.files)); input.value = ''; });

  async function uploadAll(files) {
    if (!files.length || !needKey()) return;
    $('panoProgress').style.display = 'block';
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (f.size > 1024 * 1024 * 1024) { showToast(`${f.name} 1 GB'tan büyük`, true); continue; }
      try {
        await uploadOne(f, (p, speed) => {
          $('panoProgressBar').style.width = p + '%';
          $('panoProgressText').textContent = `(${i + 1}/${files.length}) ${f.name} — %${p}${speed || ''}`;
        });
      } catch (err) {
        showToast('❌ ' + err.message, true);
      }
    }
    $('panoProgressText').textContent = '✅ Yükleme tamamlandı';
    setTimeout(() => { $('panoProgress') && ($('panoProgress').style.display = 'none'); }, 2000);
    showToast('✅ Gönderildi — 10 dk içinde indir');
    load();
  }

  function uploadOne(file, onProgress) {
    // Ham gövde ile PUT: sunucu form ayrıştırmadan doğrudan diske yazar (çok daha hızlı)
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', PANO_API + '/upload');
      xhr.setRequestHeader('X-Pano-Key', sendKey());
      xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
      xhr.setRequestHeader('Content-Type', 'application/octet-stream');
      const t0 = Date.now();
      xhr.upload.onprogress = e => {
        if (!e.lengthComputable) return;
        const sec = (Date.now() - t0) / 1000;
        const speed = sec > 0.5 ? ` · ${(e.loaded / 1024 / 1024 / sec).toFixed(1)} MB/sn` : '';
        onProgress(Math.round(e.loaded / e.total * 100), speed);
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) return resolve();
        let msg = 'Yükleme başarısız (' + xhr.status + ')';
        try { msg = JSON.parse(xhr.responseText).detail || msg; } catch (_) {}
        reject(new Error(msg));
      };
      xhr.onerror = () => reject(new Error('Sunucuya ulaşılamadı (uyanıyor olabilir, 30 sn sonra tekrar dene)'));
      xhr.send(file);
    });
  }


  // ── Metin gönder ──
  $('panoSendText').addEventListener('click', async () => {
    const text = $('panoText').value;
    if (!text.trim() || !needKey()) return;
    const btn = $('panoSendText'); btn.disabled = true; btn.textContent = '⏳';
    try {
      const fd = new FormData(); fd.append('key', sendKey()); fd.append('text', text);
      const r = await fetch(PANO_API + '/text', { method: 'POST', body: fd });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail || 'Gönderilemedi');
      $('panoText').value = '';
      showToast('✅ Metin gönderildi');
      load();
    } catch (e) { showToast('❌ ' + e.message, true); }
    btn.disabled = false; btn.textContent = 'Gönder';
  });

  // ── Listeleme ──
  async function load(silent) {
    if (getKey().length < 6) {
      $('panoStatus').textContent = 'Gelen kutusunu görmek için anahtarını gir.';
      $('panoList').innerHTML = '';
      return;
    }
    if (!silent) $('panoStatus').textContent = '⏳ Yükleniyor... (sunucu uykudaysa ilk açılış ~30-50 sn sürebilir)';
    try {
      const r = await fetch(PANO_API + '/data', { headers: { 'X-Pano-Key': sendKey() } });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail || 'Alınamadı');
      const data = await r.json();
      const now = Date.now();
      data.texts.forEach(t => t.expires = now + t.remaining * 1000);
      data.files.forEach(f => f.expires = now + f.remaining * 1000);
      items = data;
      $('panoStatus').textContent = `Son kontrol: ${new Date().toLocaleTimeString('tr-TR')} · otomatik yenileniyor`;
      draw();
    } catch (e) {
      $('panoStatus').textContent = '⚠️ ' + e.message;
    }
  }

  function draw() {
    const list = $('panoList'); if (!list) return;
    const now = Date.now();
    const files = items.files.filter(f => f.expires > now);
    const texts = items.texts.filter(t => t.expires > now);
    if (!files.length && !texts.length) {
      list.innerHTML = `<div style="text-align:center; color:#94a3b8; padding:1.25rem; border:1px dashed #334155; border-radius:8px;">Kutu boş</div>`;
      return;
    }
    const row = (inner, id, expires) => `
      <div style="display:flex; align-items:center; gap:0.6rem; padding:0.7rem; background:#1e293b; border:1px solid #334155; border-radius:10px; margin-bottom:0.5rem;">
        ${inner}
        <span class="pano-left" data-exp="${expires}" style="font-variant-numeric:tabular-nums; font-size:0.8rem; color:#fbbf24; min-width:2.6rem; text-align:right;">${panoFmtTime(Math.max(0, Math.round((expires - now) / 1000)))}</span>
        <button class="pano-del" data-id="${id}" title="Sil" style="background:none; border:none; cursor:pointer; font-size:1rem;">🗑</button>
      </div>`;
    const total = files.reduce((n, f) => n + f.size, 0);
    list.innerHTML =
      (files.length > 1 ? `<button class="tool-btn tool-btn-primary" id="panoZip" style="width:100%; margin-bottom:0.75rem;">📦 Tümünü indir (ZIP) · ${files.length} dosya, ${panoFmtSize(total)}</button>` : '') +
      files.map(f => row(`
        <span style="font-size:1.4rem;">📄</span>
        <div style="flex:1; min-width:0;">
          <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:#f8fafc;">${panoEsc(f.filename)}</div>
          <div style="font-size:0.8rem; color:#94a3b8;">${panoFmtSize(f.size)} · ${f.time_str}</div>
        </div>
        <button class="tool-btn tool-btn-primary pano-dl" data-id="${f.id}" data-name="${panoEsc(f.filename)}" style="padding:0.4rem 0.8rem; flex:0 0 auto; width:auto;">⬇️ İndir</button>`, f.id, f.expires)).join('') +
      texts.map(t => row(`
        <span style="font-size:1.4rem;">📝</span>
        <div style="flex:1; min-width:0;">
          <div style="white-space:pre-wrap; word-break:break-word; color:#f8fafc; max-height:6rem; overflow:auto;">${panoEsc(t.content)}</div>
          <div style="font-size:0.8rem; color:#94a3b8;">${t.time_str}</div>
        </div>
        <button class="tool-btn pano-copy" data-id="${t.id}" style="padding:0.4rem 0.8rem; flex:0 0 auto; width:auto;">📋</button>`, t.id, t.expires)).join('');

    const zipBtn = $('panoZip');
    if (zipBtn) zipBtn.addEventListener('click', () => startDownload('/zip', 'aktarilan_dosyalar.zip', zipBtn));
    list.querySelectorAll('.pano-dl').forEach(b => b.addEventListener('click', () => download(b.dataset.id, b.dataset.name, b)));
    list.querySelectorAll('.pano-copy').forEach(b => b.addEventListener('click', () => {
      const t = items.texts.find(x => x.id === b.dataset.id);
      if (t) { navigator.clipboard.writeText(t.content); showToast('✅ Panoya kopyalandı'); }
    }));
    list.querySelectorAll('.pano-del').forEach(b => b.addEventListener('click', async () => {
      await fetch(PANO_API + '/' + b.dataset.id, { method: 'DELETE', headers: { 'X-Pano-Key': sendKey() } }).catch(() => {});
      showToast('🗑 Silindi'); load(true);
    }));
  }

  const download = (id, name, btn) => startDownload('/link/' + id, name, btn);

  async function startDownload(path, name, btn) {
    const old = btn.textContent; btn.disabled = true; btn.textContent = '⏳';
    try {
      // Kısa ömürlü link al, tarayıcı dosyayı doğrudan indirsin (1 GB'lık dosya belleğe alınmaz)
      const r = await fetch(PANO_API + path, { method: 'POST', headers: { 'X-Pano-Key': sendKey() } });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail || 'İndirilemedi');
      const { url } = await r.json();
      const a = document.createElement('a');
      a.href = PANO_API.replace('/api/clipboard', '') + url;
      a.download = name; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      showToast('⬇️ İndirme başladı');
    } catch (e) { showToast('❌ ' + e.message, true); }
    btn.disabled = false; btn.textContent = old;
  }


  $('panoRefresh').addEventListener('click', () => load());

  // Geri sayım her saniye, sunucu kontrolü her 8 sn (sadece bu ekran açıkken)
  panoTick = setInterval(() => {
    if (!document.getElementById('panoList')) { clearInterval(panoTick); clearInterval(panoTimer); return; }
    const now = Date.now();
    let expired = false;
    document.querySelectorAll('.pano-left').forEach(el => {
      const left = Math.round((+el.dataset.exp - now) / 1000);
      if (left <= 0) expired = true;
      el.textContent = panoFmtTime(Math.max(0, left));
    });
    if (expired) draw();
  }, 1000);
  panoTimer = setInterval(() => { if (!document.hidden) load(true); }, 8000);

  load();
}

// ═══════════════════════════════════════════════════════════
// KARŞILAMA + SUNUCULARI ÖNDEN UYANDIRMA
// Ücretsiz sunucular 15 dk kullanılmayınca uyur, açılmaları 30-50 sn sürer.
// Uygulama açılır açılmaz ikisi de uyandırılır; karşılama ekranı bu sırada görünür.
// ═══════════════════════════════════════════════════════════

const SERVERS = [BACKEND, new URL(PANO_API).origin];
const WARM_MS = 12 * 60 * 1000; // bu süre içinde yanıt veren sunucu uyanık sayılır
const _warmAt = {}, _waking = {};
let _lastUse = Date.now();

function wakeServer(origin) {
  if (Date.now() - (_warmAt[origin] || 0) < WARM_MS) return Promise.resolve(true);
  return _waking[origin] = _waking[origin] || (async () => {
    const end = Date.now() + 120000;
    while (Date.now() < end) {
      const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 70000);
      try {
        const r = await fetch(origin + '/api/health', { cache: 'no-store', signal: ctrl.signal });
        if (r.ok) { _warmAt[origin] = Date.now(); return true; }
      } catch (e) { /* henüz uyanmadı ya da internet yok */ }
      finally { clearTimeout(timer); }
      await new Promise(res => setTimeout(res, 3000));
    }
    return false;
  })().finally(() => { delete _waking[origin]; });
}

let _wakeRun = null;
function wakeServers() {
  if (_wakeRun) return _wakeRun;
  const chip = $('serverChip');
  const show = (text, hideMs) => {
    clearTimeout(chip._t);
    chip.textContent = text; chip.style.display = 'block';
    if (hideMs) chip._t = setTimeout(() => { chip.style.display = 'none'; }, hideMs);
  };
  // Sunucu zaten uyanıksa hiç yazı gösterme
  const slow = setTimeout(() => show('🟡 Sunucu hazırlanıyor…'), 1500);
  _wakeRun = Promise.all(SERVERS.map(wakeServer)).then(ok => {
    clearTimeout(slow);
    if (!ok.every(Boolean)) show('🔴 Sunucuya ulaşılamadı', 6000);
    else if (chip.style.display === 'block') show('🟢 Sunucu hazır', 3000);
    return ok.every(Boolean);
  }).finally(() => { _wakeRun = null; });
  return _wakeRun;
}

function showWelcome() {
  const w = $('welcome');
  const h = new Date().getHours();
  $('welcomeHi').textContent = h < 5 ? 'İyi geceler!' : h < 12 ? 'Günaydın!' : h < 18 ? 'İyi günler!' : h < 22 ? 'İyi akşamlar!' : 'İyi geceler!';
  w.style.display = 'flex';
  $('welcomeBtn').focus({ preventScroll: true });
  $('welcomeBtn').addEventListener('click', () => { w.style.display = 'none'; wakeServers(); });
}

['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { _lastUse = Date.now(); }, { passive: true }));
// Uygulamaya geri dönülünce uyumuşsa yeniden uyandır
document.addEventListener('visibilitychange', () => { if (!document.hidden) { _lastUse = Date.now(); wakeServers(); } });
// Kullanıldığı sürece uyanık tut; açık unutulan sekme aylık ücretsiz saatleri harcamasın diye 20 dk işlem yoksa bırak
setInterval(() => { if (!document.hidden && Date.now() - _lastUse < 20 * 60 * 1000) wakeServers(); }, 60 * 1000);

wakeServers();
showWelcome();
