// Word (.docx) birleştirme motoru — tamamen tarayıcıda çalışır, JSZip gerektirir.
// İlk belge temel alınır; diğerleri kendi stilleri, numaralandırmaları, üst/alt bilgileri,
// resimleri ve dipnotlarıyla ayrı bölümler olarak arkasına eklenir.
(() => {
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const O = 'urn:schemas-microsoft-com:office:office';
  const A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
  const WP = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing';
  const MC = 'http://schemas.openxmlformats.org/markup-compatibility/2006';
  const XMLNS = 'http://www.w3.org/2000/xmlns/';
  const CT_NS = 'http://schemas.openxmlformats.org/package/2006/content-types';
  const REL_NS = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const CT = k => `application/vnd.openxmlformats-officedocument.wordprocessingml.${k}+xml`;

  const PPR = 'pStyle keepNext keepLines pageBreakBefore framePr widowControl numPr suppressLineNumbers pBdr shd tabs suppressAutoHyphens kinsoku wordWrap overflowPunct topLinePunct autoSpaceDE autoSpaceDN bidi adjustRightInd snapToGrid spacing ind contextualSpacing mirrorIndents suppressOverlap jc textDirection textAlignment textboxTightWrap outlineLvl divId cnfStyle rPr sectPr pPrChange'.split(' ');
  const RPR = 'rStyle rFonts b bCs i iCs caps smallCaps strike dstrike outline shadow emboss imprint noProof snapToGrid vanish webHidden color spacing w kern position sz szCs highlight u effect bdr shd fitText vertAlign rtl cs em lang eastAsianLayout specVanish oMath rPrChange'.split(' ');
  const SECT = 'headerReference footerReference footnotePr endnotePr type pgSz pgMar paperSrc pgBorders lnNumType pgNumType cols formProt vAlign noEndnote titlePg textDirection bidi rtlGutter docGrid printerSettings sectPrChange'.split(' ');
  const STYLE = 'name aliases basedOn next link autoRedefine hidden uiPriority semiHidden unhideWhenUsed qFormat locked personal personalCompose personalReply rsid pPr rPr tblPr trPr tcPr tblStylePr'.split(' ');
  const AFTER_EVENODD = 'bookFoldRevPrinting bookFoldPrinting bookFoldPrintingSheets drawingGridHorizontalSpacing drawingGridVerticalSpacing displayHorizontalDrawingGridEvery displayVerticalDrawingGridEvery doNotUseMarginsForDrawingGridOrigin drawingGridHorizontalOrigin drawingGridVerticalOrigin doNotShadeFormData noPunctuationKerning characterSpacingControl printTwoOnOne strictFirstAndLastChars noLineBreaksAfter noLineBreaksBefore savePreviewPicture doNotValidateAgainstSchema saveInvalidXml ignoreMixedContent alwaysShowPlaceholderText doNotDemarcateInvalidXml saveXmlDataOnly useXSLTWhenSaving saveThroughXslt showXMLTags alwaysMergeEmptyNamespace updateFields hdrShapeDefaults footnotePr endnotePr compat docVars rsids mathPr attachedSchema themeFontLang clrSchemeMapping doNotIncludeSubdocsInStats doNotAutoCompressPictures forceUpgrade captions readModeInkLockDown smartTagType schemaLibrary shapeDefaults doNotEmbedSmartTags decimalSymbol listSeparator'.split(' ');
  const AFTER_ENDNOTE = AFTER_EVENODD.slice(AFTER_EVENODD.indexOf('compat'));

  // ─── XML yardımcıları ───
  const parse = (text, what) => {
    const d = new DOMParser().parseFromString(text, 'application/xml');
    if (d.getElementsByTagName('parsererror').length) throw new Error(`${what} okunamadı, dosya bozuk olabilir`);
    return d;
  };
  const ser = d => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + new XMLSerializer().serializeToString(d.documentElement);
  const all = (n, name) => Array.from(n.getElementsByTagNameNS(W, name));
  const kids = (n, name) => n ? Array.from(n.children).filter(c => c.namespaceURI === W && (!name || c.localName === name)) : [];
  const kid = (n, name) => kids(n, name)[0] || null;
  const val = (n, a = 'val') => n ? n.getAttributeNS(W, a) : null;
  const set = (n, v, a = 'val') => { n.setAttributeNS(W, 'w:' + a, v); return n; };
  const el = (doc, name, attrs = {}) => { const e = doc.createElementNS(W, 'w:' + name); for (const k in attrs) set(e, attrs[k], k); return e; };
  function put(parent, child, order) { // şemadaki sıraya uygun ekler
    const i = order.indexOf(child.localName);
    const next = Array.from(parent.children).find(c => c.namespaceURI !== W || order.indexOf(c.localName) > i);
    parent.insertBefore(child, next || null);
    return child;
  }
  const need = (parent, name, order) => kid(parent, name) || put(parent, el(parent.ownerDocument, name), order);
  const pPrOf = p => kid(p, 'pPr') || p.insertBefore(el(p.ownerDocument, 'pPr'), p.firstChild);
  const emptyRoot = (name) => parse(`<w:${name} xmlns:w="${W}" xmlns:r="${R}"/>`, name);

  function unionNs(dst, src) { // mc:Choice Requires="..." önekleri kökte tanımlı kalmalı
    for (const a of Array.from(src.attributes)) {
      if (a.prefix === 'xmlns' && !dst.hasAttribute(a.name)) dst.setAttributeNS(XMLNS, a.name, a.value);
    }
    const ign = n => (n.getAttributeNS(MC, 'Ignorable') || '').split(/\s+/).filter(Boolean);
    const u = [...new Set([...ign(dst), ...ign(src)])].filter(p => dst.hasAttribute('xmlns:' + p));
    if (u.length) {
      if (!dst.hasAttribute('xmlns:mc')) dst.setAttributeNS(XMLNS, 'xmlns:mc', MC);
      dst.setAttributeNS(MC, 'mc:Ignorable', u.join(' '));
    }
  }

  // ─── Paket (zip) erişimi ───
  const relsPath = p => p.replace(/([^/]*)$/, '_rels/$1.rels');
  function resolve(base, target) {
    if (target.startsWith('/')) return target.slice(1);
    const out = base.split('/').slice(0, -1);
    for (const s of target.split('/')) { if (s === '..') out.pop(); else if (s && s !== '.') out.push(s); }
    return out.join('/');
  }
  class Pkg {
    static async open(blob) {
      const p = new Pkg();
      const head = new Uint8Array(await blob.slice(0, 4).arrayBuffer());
      if (head[0] === 0xD0 && head[1] === 0xCF) throw new Error('şifreli ya da eski .doc biçiminde. Word\'de açıp şifresiz .docx olarak kaydedin');
      try { p.zip = await JSZip.loadAsync(await blob.arrayBuffer()); } catch (e) { throw new Error('geçerli bir .docx değil ya da bozuk'); }
      if (!p.zip.file('[Content_Types].xml')) throw new Error('geçerli bir .docx değil');
      p.ct = parse(await p.text('[Content_Types].xml'), 'İçerik listesi');
      const root = await p.rels('');
      const main = root.find(r => r.type.endsWith('/officeDocument'));
      if (!main || !p.zip.file(main.path)) throw new Error('geçerli bir Word belgesi değil');
      if (main.type.includes('purl.oclc.org')) throw new Error('"Strict Open XML" biçiminde. Word\'de normal .docx olarak kaydedin');
      p.main = main.path;
      p.doc = parse(await p.text(p.main), 'Belge');
      p.body = kid(p.doc.documentElement, 'body');
      if (!p.body) throw new Error('geçerli bir Word belgesi değil');
      p.mainRels = await p.rels(p.main);
      return p;
    }
    async text(path) { const f = this.zip.file(path); return f ? f.async('string') : null; }
    async rels(path) {
      const t = await this.text(path ? relsPath(path) : '_rels/.rels');
      if (!t) return [];
      return Array.from(parse(t, 'Bağlantılar').getElementsByTagNameNS(REL_NS, 'Relationship')).map(r => {
        const ext = r.getAttribute('TargetMode') === 'External', target = r.getAttribute('Target') || '';
        return { id: r.getAttribute('Id'), type: r.getAttribute('Type'), ext, target, path: ext ? null : resolve(path, target.split('#')[0]) };
      });
    }
    contentType(path) {
      const o = Array.from(this.ct.getElementsByTagNameNS(CT_NS, 'Override')).find(x => x.getAttribute('PartName').toLowerCase() === '/' + path.toLowerCase());
      if (o) return o.getAttribute('ContentType');
      const e = path.split('.').pop().toLowerCase();
      const d = Array.from(this.ct.getElementsByTagNameNS(CT_NS, 'Default')).find(x => x.getAttribute('Extension').toLowerCase() === e);
      return d ? d.getAttribute('ContentType') : 'application/octet-stream';
    }
    addType(path, type) {
      const o = this.ct.createElementNS(CT_NS, 'Override');
      o.setAttribute('PartName', '/' + path); o.setAttribute('ContentType', type);
      this.ct.documentElement.appendChild(o);
    }
    partOf(kind) { const r = this.mainRels.find(x => !x.ext && x.type.endsWith('/' + kind)); return r && this.zip.file(r.path) ? r.path : null; }
    async xml(kind) { const p = this.partOf(kind); return p ? parse(await this.text(p), kind) : null; }
  }
  const relsXml = list => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="${REL_NS}">` + list.map(r => {
    const q = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<Relationship Id="${q(r.id)}" Type="${q(r.type)}" Target="${q(r.target)}"${r.ext ? ' TargetMode="External"' : ''}/>`;
  }).join('') + '</Relationships>';

  // Ana belgeyle paylaşılan ya da gereksiz parçalar; olduğu gibi kopyalanmaz
  const SHARED = /\/(styles|numbering|settings|webSettings|fontTable|theme|footnotes|endnotes|comments\w*|people|customXml|glossaryDocument|stylesWithEffects|keyMapCustomizations|attachedToolbars|vbaProject|documentTasks)$/;

  // ─── Tema: ilk belgenin teması geçerli olacağı için diğerlerinin yazı tipi/renkleri sabitlenir ───
  function readTheme(text) {
    const t = { fonts: {}, colors: {} };
    if (!text) return t;
    const d = parse(text, 'Tema'), one = (n, x) => n && n.getElementsByTagNameNS(A, x)[0];
    for (const k of ['major', 'minor']) {
      const f = one(d, k + 'Font'), face = x => { const e = one(f, x); return e ? e.getAttribute('typeface') : ''; };
      t.fonts[k + 'HAnsi'] = t.fonts[k + 'Ascii'] = face('latin');
      t.fonts[k + 'EastAsia'] = face('ea'); t.fonts[k + 'Bidi'] = face('cs');
    }
    const s = one(d, 'clrScheme');
    for (const c of s ? Array.from(s.children) : []) { const v = c.firstElementChild; if (v) t.colors[c.localName] = v.getAttribute('lastClr') || v.getAttribute('val'); }
    Object.assign(t.colors, { bg1: t.colors.lt1, tx1: t.colors.dk1, bg2: t.colors.lt2, tx2: t.colors.dk2 });
    return t;
  }
  function freezeTheme(root, theme) {
    for (const f of all(root, 'rFonts')) {
      for (const [ta, a] of [['asciiTheme', 'ascii'], ['hAnsiTheme', 'hAnsi'], ['eastAsiaTheme', 'eastAsia'], ['cstheme', 'cs']]) {
        const v = val(f, ta);
        if (!v) continue;
        f.removeAttributeNS(W, ta);
        if (theme.fonts[v]) set(f, theme.fonts[v], a);
      }
    }
    for (const n of Array.from(root.getElementsByTagName('*'))) {
      if (n.namespaceURI === W) for (const a of ['themeColor', 'themeTint', 'themeShade', 'themeFill', 'themeFillTint', 'themeFillShade']) n.removeAttributeNS(W, a);
      else if (n.namespaceURI === A && n.localName === 'schemeClr' && theme.colors[n.getAttribute('val')]) {
        const c = n.ownerDocument.createElementNS(A, 'a:srgbClr');
        c.setAttribute('val', theme.colors[n.getAttribute('val')]);
        while (n.firstChild) c.appendChild(n.firstChild);
        n.replaceWith(c);
      }
    }
  }

  // ─── Stiller ───
  const MERGE_ATTRS = new Set(['spacing', 'rFonts', 'ind', 'lang']);
  function mergeProps(target, source, order) { // source: altta kalan (varsayılan) değerler
    for (const s of kids(source)) {
      if (/Change$/.test(s.localName)) continue;
      const t = kid(target, s.localName);
      if (!t) put(target, target.ownerDocument.importNode(s, true), order);
      else if (MERGE_ATTRS.has(s.localName)) for (const a of Array.from(s.attributes)) if (a.namespaceURI === W && !t.hasAttributeNS(W, a.localName)) set(t, a.value, a.localName);
    }
  }
  class Styles {
    constructor(doc) {
      this.doc = doc; this.root = doc.documentElement; this.map = new Map();
      for (const s of kids(this.root, 'style')) this.map.set(val(s, 'styleId'), s);
      const def = t => { const s = [...this.map.values()].filter(x => val(x, 'type') === t && /^(1|true|on)$/.test(val(x, 'default') || '')).pop(); return s ? val(s, 'styleId') : null; };
      this.defP = def('paragraph'); this.defT = def('table');
      this.defaults = kid(this.root, 'docDefaults');
    }
    chain(id) { const out = []; while (id && this.map.has(id) && out.length < 20) { const s = this.map.get(id); out.push(s); id = val(kid(s, 'basedOn')); } return out; }
    names(id, pr) { const s = new Set(); for (const x of this.chain(id)) for (const c of kids(kid(x, pr))) s.add(c.localName); return s; }
  }

  // Belge varsayılanları farklıysa tablo stilinin verdiği biçim paragrafa yazılır (yoksa satırlar açılır)
  function bakeTables(root, st) {
    for (const p of all(root, 'p')) {
      let t = p.parentNode;
      while (t && !(t.namespaceURI === W && (t.localName === 'tbl' || t.localName === 'txbxContent'))) t = t.parentNode;
      if (!t || t.localName !== 'tbl') continue;
      const chain = st.chain(val(kid(kid(t, 'tblPr'), 'tblStyle')) || st.defT);
      if (!chain.some(s => kid(s, 'pPr') || kid(s, 'rPr'))) continue;
      const ps = val(kid(kid(p, 'pPr'), 'pStyle')) || st.defP;
      const own = { pPr: st.names(ps, 'pPr'), rPr: st.names(ps, 'rPr') };
      const add = (host, kind, order) => { for (const s of chain) for (const c of kids(kid(s, kind))) if (!own[kind].has(c.localName) && !kid(host, c.localName)) put(host, host.ownerDocument.importNode(c, true), order); };
      if (chain.some(s => kid(s, 'pPr'))) add(pPrOf(p), 'pPr', PPR);
      if (chain.some(s => kid(s, 'rPr'))) for (const r of all(p, 'r')) add(kid(r, 'rPr') || r.insertBefore(el(r.ownerDocument, 'rPr'), r.firstChild), 'rPr', RPR);
    }
  }

  // ─── Bölümler (sayfa düzeni) ───
  const sections = body => all(body, 'sectPr').filter(s => s.parentNode === body || s.parentNode.localName === 'pPr');
  function lastSect(body) {
    const s = kids(body, 'sectPr').pop();
    if (s) return s;
    const n = el(body.ownerDocument, 'sectPr');
    n.append(el(body.ownerDocument, 'pgSz', { w: 11906, h: 16838 }), el(body.ownerDocument, 'pgMar', { top: 1417, right: 1417, bottom: 1417, left: 1417, header: 708, footer: 708, gutter: 0 }));
    return body.appendChild(n);
  }
  function sealSection(body) { // belgenin son bölüm ayarını son paragrafına taşır, böylece arkasına belge eklenebilir
    const sect = lastSect(body);
    sect.remove();
    const last = Array.from(body.children).pop(), d = body.ownerDocument;
    let p = last && last.namespaceURI === W && last.localName === 'p' && !kid(kid(last, 'pPr'), 'sectPr') ? last : null;
    if (!p) { // tabloyla bitiyorsa yer kaplamayan bir paragraf
      p = body.appendChild(el(d, 'p'));
      const pr = pPrOf(p), rp = el(d, 'rPr');
      rp.append(el(d, 'sz', { val: 2 }), el(d, 'szCs', { val: 2 }));
      pr.append(el(d, 'spacing', { before: 0, after: 0, line: 20, lineRule: 'exact' }), rp);
    }
    put(pPrOf(p), sect, PPR);
  }

  // Tek bölümlü belgede "Sayfa 1 / 3" birleşince "1 / 250" olmasın
  function localPageCount(root) {
    for (const t of all(root, 'instrText')) t.textContent = t.textContent.replace(/\bNUMPAGES\b/g, 'SECTIONPAGES');
    for (const f of all(root, 'fldSimple')) set(f, (val(f, 'instr') || '').replace(/\bNUMPAGES\b/g, 'SECTIONPAGES'), 'instr');
  }

  async function mergeDocx(files, { duplex = false, onProgress = () => {} } = {}) {
    const open = async f => { try { return await Pkg.open(f); } catch (e) { throw new Error(`${f.name}: ${e.message}.`); } };
    onProgress(0, files[0].name);
    const base = await open(files[0]);
    const rels = base.mainRels;
    const root = base.doc.documentElement;
    const NOTE = { footnotes: 'footnote', endnotes: 'endnote', comments: 'comment' };
    const dst = {};
    for (const k of ['styles', 'numbering', 'settings', 'footnotes', 'endnotes', 'comments']) dst[k] = await base.xml(k);
    const noteRels = {};
    for (const k in NOTE) noteRels[k] = dst[k] ? await base.rels(base.partOf(k)) : [];
    dst.styles = dst.styles || emptyRoot('styles');
    dst.settings = dst.settings || emptyRoot('settings');
    const baseTheme = base.partOf('theme') ? await base.text(base.partOf('theme')) : '';
    const baseStylesText = base.partOf('styles') ? await base.text(base.partOf('styles')) : '';
    const baseDefaults = new Styles(dst.styles);
    const defaultsKey = (d, theme) => (d ? new XMLSerializer().serializeToString(d) : '') + '|' + theme;
    const styleCache = new Map([[baseStylesText + '|' + baseTheme, null]]);
    const isEven = s => { const e = kid(s && s.documentElement, 'evenAndOddHeaders'); return !!e && !/^(0|false|off)$/.test(val(e) || ''); };
    const evens = [isEven(dst.settings)], docSects = [sections(base.body)];
    lastSect(base.body); docSects[0] = sections(base.body);
    if (docSects[0].length === 1) {
      localPageCount(base.doc);
      for (const r of rels) if (/\/(header|footer)$/.test(r.type) && !r.ext && base.zip.file(r.path)) {
        const t = await base.text(r.path);
        if (/NUMPAGES/.test(t)) { const x = parse(t, 'Üst bilgi'); localPageCount(x); base.zip.file(r.path, ser(x)); }
      }
    }
    const maxId = (nodes, a) => nodes.reduce((m, n) => Math.max(m, parseInt(val(n, a)) || 0), 0);
    let bmId = maxId(all(root, 'bookmarkStart'), 'id') + 1, drawId = 100000, hasEndnotes = false;
    const bmNames = new Set(all(root, 'bookmarkStart').map(b => val(b, 'name')));
    const emptyRef = {};
    const emptyHf = kind => { // önceki belgenin üst/alt bilgisi sonrakine sızmasın
      if (!emptyRef[kind]) {
        const path = `word/merge_empty_${kind}.xml`, tag = kind === 'header' ? 'hdr' : 'ftr';
        base.zip.file(path, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:${tag} xmlns:w="${W}"><w:p/></w:${tag}>`);
        base.addType(path, CT(kind));
        emptyRef[kind] = 'mergeEmpty_' + kind;
        rels.push({ id: emptyRef[kind], type: `${R}/${kind}`, target: '/' + path });
      }
      return emptyRef[kind];
    };

    for (let i = 1; i < files.length; i++) {
      onProgress(i / files.length, files[i].name);
      await new Promise(r => setTimeout(r)); // ekran donmasın
      const src = await open(files[i]);
      const pre = `m${i}_`, dir = `word/m${i}/`;
      const S = {};
      for (const k of ['styles', 'numbering', 'settings', 'footnotes', 'endnotes', 'comments']) S[k] = await src.xml(k);
      const themeText = src.partOf('theme') ? await src.text(src.partOf('theme')) : '';
      const stylesText = src.partOf('styles') ? await src.text(src.partOf('styles')) : '';
      const st = new Styles(S.styles || emptyRoot('styles'));
      const themeDiff = themeText !== baseTheme;
      const defDiff = defaultsKey(st.defaults, themeText) !== defaultsKey(baseDefaults.defaults, baseTheme);
      const theme = readTheme(themeText);
      const styleKey = stylesText + '|' + themeText;
      if (!styleCache.has(styleKey)) styleCache.set(styleKey, { pre: `m${i}`, done: new Set() });
      const sc = styleCache.get(styleKey); // null: ilk belgeyle birebir aynı stiller
      const sid = id => (sc && id && st.map.has(id) ? `${sc.pre}_${id}` : id);
      const usedStyles = new Set();

      // Parçaları (resim, grafik, üst/alt bilgi...) yeni adla kopyala
      const copied = new Map();
      const copyPart = async path => {
        if (copied.has(path)) return copied.get(path);
        const f = src.zip.file(path);
        if (!f) return null;
        const to = dir + path.replace(/^word\//, '');
        copied.set(path, to);
        base.addType(to, src.contentType(path));
        const r = await copyRels(await src.rels(path), '');
        if (r.length) base.zip.file(relsPath(to), relsXml(r));
        const ct = src.contentType(path);
        if (/wordprocessingml\.(header|footer)\+xml$/.test(ct)) {
          const x = parse(await f.async('string'), 'Üst/alt bilgi');
          fixRefs(x.documentElement);
          if (single) localPageCount(x);
          base.zip.file(to, ser(x));
        } else if (themeDiff && /\+xml$/.test(ct) && /drawingml/.test(ct)) {
          const x = parse(await f.async('string'), 'Çizim');
          freezeTheme(x.documentElement, theme);
          base.zip.file(to, ser(x));
        } else base.zip.file(to, await f.async('uint8array'), { compression: /\.(png|jpe?g|gif|zip|docx|xlsx)$/i.test(to) ? 'STORE' : 'DEFLATE' });
        return to;
      };
      const copyRels = async (list, prefix) => {
        const out = [];
        for (const r of list) {
          if (SHARED.test(r.type)) continue;
          if (r.ext) out.push({ ...r, id: prefix + r.id });
          else { const to = await copyPart(r.path); if (to) out.push({ id: prefix + r.id, type: r.type, target: '/' + to }); }
        }
        return out;
      };

      // Numaralandırma (madde imleri, listeler)
      const numMap = new Map(), noteMap = {};
      if (S.numbering) {
        if (!dst.numbering) dst.numbering = emptyRoot('numbering');
        const N = dst.numbering.documentElement, X = S.numbering.documentElement;
        unionNs(N, X);
        const absOff = maxId(kids(N, 'abstractNum'), 'abstractNumId') + 1, numOff = maxId(kids(N, 'num'), 'numId') + 1, picOff = maxId(kids(N, 'numPicBullet'), 'numPicBulletId') + 1;
        const nr = S.numbering && src.partOf('numbering') ? await src.rels(src.partOf('numbering')) : [];
        const moved = await copyRels(nr, pre);
        if (moved.length) (dst.numRels = dst.numRels || (base.partOf('numbering') ? await base.rels(base.partOf('numbering')) : [])).push(...moved);
        fixRelIds(X, pre);
        const add = (e, before) => N.insertBefore(dst.numbering.importNode(e, true), before.map(b => kid(N, b)).find(Boolean) || null);
        for (const e of kids(X, 'numPicBullet')) { set(e, +val(e, 'numPicBulletId') + picOff, 'numPicBulletId'); add(e, ['abstractNum', 'num', 'numIdMacAtCleanup']); }
        for (const e of all(X, 'lvlPicBulletId')) set(e, +val(e) + picOff);
        for (const e of kids(X, 'abstractNum')) {
          set(e, +val(e, 'abstractNumId') + absOff, 'abstractNumId');
          const ns = kid(e, 'nsid'); if (ns) set(ns, ((Math.random() * 0x7FFFFFF0 + 1) >>> 0).toString(16).toUpperCase().padStart(8, '0'));
          for (const n of ['pStyle', 'styleLink', 'numStyleLink']) for (const s of all(e, n)) { usedStyles.add(val(s)); set(s, sid(val(s))); }
          if (themeDiff || defDiff) freezeTheme(e, theme);
          add(e, ['num', 'numIdMacAtCleanup']);
        }
        for (const e of kids(X, 'num')) {
          const id = +val(e, 'numId'); numMap.set(id, id + numOff);
          set(e, id + numOff, 'numId'); const a = kid(e, 'abstractNumId'); if (a) set(a, +val(a) + absOff);
          add(e, ['numIdMacAtCleanup']);
        }
      }
      for (const k in NOTE) {
        noteMap[k] = new Map();
        if (!S[k]) continue;
        const items = kids(S[k].documentElement, NOTE[k]).filter(n => !val(n, 'type') || val(n, 'type') === 'normal');
        if (!items.length) continue;
        if (!dst[k]) { dst[k] = emptyRoot(k); for (const n of kids(S[k].documentElement, NOTE[k])) if (!items.includes(n)) dst[k].documentElement.appendChild(dst[k].importNode(n, true)); }
        let next = maxId(kids(dst[k].documentElement, NOTE[k]), 'id') + 1;
        for (const n of items) { noteMap[k].set(val(n, 'id'), String(next)); set(n, next++, 'id'); }
        if (k === 'endnotes') hasEndnotes = true;
      }

      // Yer imleri: kimlikler ve çakışan adlar
      const bmMap = new Map(), bmIdMap = new Map();
      for (const b of all(src.doc, 'bookmarkStart')) {
        bmIdMap.set(val(b, 'id'), bmId++);
        const n = val(b, 'name');
        if (bmNames.has(n)) bmMap.set(n, `${n}_m${i}`.slice(-40));
        bmNames.add(bmMap.get(n) || n);
      }

      function fixRelIds(node, prefix) {
        for (const n of [node, ...Array.from(node.getElementsByTagName('*'))]) for (const a of Array.from(n.attributes)) {
          if ((a.namespaceURI === R || (a.namespaceURI === O && a.localName === 'relid')) && a.value) a.value = prefix + a.value;
        }
      }
      function fixRefs(node) { // gövde, üst/alt bilgi ve dipnotlardaki tüm göndermeleri yeni kimliklere çevirir
        if (defDiff) bakeTables(node, st);
        for (const n of all(node, 'numId')) if (numMap.has(+val(n))) set(n, numMap.get(+val(n)));
        for (const [k, names] of [['footnotes', ['footnoteReference']], ['endnotes', ['endnoteReference']], ['comments', ['commentReference', 'commentRangeStart', 'commentRangeEnd']]]) {
          for (const nm of names) for (const n of all(node, nm)) if (noteMap[k].has(val(n, 'id'))) set(n, noteMap[k].get(val(n, 'id')), 'id');
        }
        for (const nm of ['bookmarkStart', 'bookmarkEnd']) for (const b of all(node, nm)) {
          if (bmIdMap.has(val(b, 'id'))) set(b, bmIdMap.get(val(b, 'id')), 'id');
          if (bmMap.has(val(b, 'name'))) set(b, bmMap.get(val(b, 'name')), 'name');
        }
        for (const h of all(node, 'hyperlink')) if (bmMap.has(val(h, 'anchor'))) set(h, bmMap.get(val(h, 'anchor')), 'anchor');
        if (bmMap.size) {
          const swap = s => s.replace(/[\p{L}_][\p{L}\p{N}_.]*/gu, w => bmMap.get(w) || w);
          for (const t of all(node, 'instrText')) if (/\b(REF|PAGEREF|NOTEREF|HYPERLINK)\b/.test(t.textContent) || /^\s*_/.test(t.textContent)) t.textContent = swap(t.textContent);
          for (const f of all(node, 'fldSimple')) set(f, swap(val(f, 'instr') || ''), 'instr');
        }
        for (const d of Array.from(node.getElementsByTagNameNS(WP, 'docPr'))) d.setAttribute('id', drawId++);
        for (const s of all(node, 'sdtPr')) for (const x of [...kids(s, 'id'), ...kids(s, 'dataBinding')]) x.remove();
        if (themeDiff || defDiff) freezeTheme(node, theme);
        for (const nm of ['pStyle', 'rStyle', 'tblStyle']) for (const s of all(node, nm)) { usedStyles.add(val(s)); if (sc) set(s, sid(val(s))); }
        if (sc) {
          if (st.defP) { usedStyles.add(st.defP); for (const p of all(node, 'p')) { const pr = pPrOf(p); if (!kid(pr, 'pStyle')) put(pr, el(p.ownerDocument, 'pStyle', { val: sid(st.defP) }), PPR); } }
          if (st.defT) { usedStyles.add(st.defT); for (const t of all(node, 'tbl')) { const pr = kid(t, 'tblPr'); if (pr && !kid(pr, 'tblStyle')) pr.insertBefore(el(t.ownerDocument, 'tblStyle', { val: sid(st.defT) }), pr.firstChild); } }
        }
      }
      if (sc && !st.defP) { // stil tanımı olmayan belgeler
        const n = el(st.doc, 'style', { type: 'paragraph', default: 1, styleId: 'Normal' });
        n.append(el(st.doc, 'name', { val: 'Normal' })); st.root.append(n); st.map.set('Normal', n); st.defP = 'Normal';
      }

      lastSect(src.body);
      const sects = sections(src.body), single = sects.length === 1;
      if (single) localPageCount(src.doc);
      rels.push(...await copyRels(src.mainRels, pre));
      fixRefs(src.doc.documentElement);
      fixRelIds(src.doc.documentElement, pre);
      for (const k in NOTE) {
        if (!noteMap[k].size) continue;
        const X = S[k].documentElement, ids = new Set(noteMap[k].values());
        noteRels[k].push(...await copyRels(await src.rels(src.partOf(k)), pre));
        fixRefs(X); fixRelIds(X, pre);
        unionNs(dst[k].documentElement, X);
        for (const n of kids(X, NOTE[k])) if (ids.has(val(n, 'id')) && (!val(n, 'type') || val(n, 'type') === 'normal')) dst[k].documentElement.appendChild(dst[k].importNode(n, true));
      }

      // Kullanılan stilleri (bağlı olduklarıyla) aktar
      if (sc) {
        const D = dst.styles.documentElement, stack = [...usedStyles];
        unionNs(D, st.root);
        while (stack.length) {
          const id = stack.pop(), s = st.map.get(id);
          if (!s || sc.done.has(id)) continue;
          sc.done.add(id);
          const c = dst.styles.importNode(s, true);
          for (const n of ['basedOn', 'next', 'link']) { const r = kid(c, n); if (r) { stack.push(val(r)); set(r, sid(val(r))); } }
          set(c, sid(id), 'styleId'); c.removeAttributeNS(W, 'default');
          const nm = kid(c, 'name'); if (nm) set(nm, `${val(nm)} (${sc.pre})`);
          kids(c, 'aliases').forEach(a => a.remove());
          for (const n of all(c, 'numId')) if (numMap.has(+val(n))) set(n, numMap.get(+val(n)));
          if (themeDiff || defDiff) freezeTheme(c, theme);
          if (defDiff && val(s, 'type') === 'paragraph' && !kid(s, 'basedOn')) {
            const pd = kid(kid(st.defaults, 'pPrDefault'), 'pPr'), rd = kid(kid(st.defaults, 'rPrDefault'), 'rPr');
            const d = dst.styles, rst = { p: el(d, 'pPr'), r: el(d, 'rPr') };
            rst.p.append(el(d, 'spacing', { before: 0, after: 0, line: 240, lineRule: 'auto' }));
            const T = 'Times New Roman';
            rst.r.append(el(d, 'rFonts', { ascii: T, hAnsi: T, eastAsia: T, cs: T }), el(d, 'kern', { val: 0 }), el(d, 'sz', { val: 20 }), el(d, 'szCs', { val: 20 }));
            for (const [n, def, r, o] of [['pPr', pd, rst.p, PPR], ['rPr', rd, rst.r, RPR]]) {
              const t = need(c, n, STYLE);
              if (def) { const x = d.importNode(def, true); freezeTheme(x, theme); mergeProps(t, x, o); }
              mergeProps(t, r, o);
            }
          }
          D.appendChild(c);
        }
      }

      // İlk bölüm: yeni sayfadan başla, sayfa numarasını 1'den başlat, önceki üst/alt bilgiyi devralma
      const f = sects[0], fd = f.ownerDocument;
      kids(f, 'type').forEach(t => t.remove());
      put(f, el(fd, 'type', { val: duplex ? 'oddPage' : 'nextPage' }), SECT);
      const pg = need(f, 'pgNumType', SECT); if (!pg.hasAttributeNS(W, 'start')) set(pg, 1, 'start');
      for (const k of ['header', 'footer']) for (const t of ['default', 'first', 'even']) {
        if (kids(f, k + 'Reference').some(r => (val(r, 'type') || 'default') === t)) continue;
        const r = el(fd, k + 'Reference', { type: t }); r.setAttributeNS(R, 'r:id', emptyHf(k)); put(f, r, SECT);
      }
      for (const [k, n] of [['footnotes', 'footnotePr'], ['endnotes', 'endnotePr']]) if (noteMap[k].size) {
        const x = need(f, n, SECT); if (!kid(x, 'numRestart')) x.append(el(fd, 'numRestart', { val: 'eachSect' }));
      }
      evens.push(isEven(S.settings));

      sealSection(base.body);
      unionNs(root, src.doc.documentElement);
      const nodes = Array.from(src.body.childNodes).map(n => base.body.appendChild(base.doc.importNode(n, true)));
      docSects.push(nodes.filter(n => n.nodeType === 1).flatMap(n => n.localName === 'sectPr' ? [n] : all(n, 'sectPr').filter(s => s.parentNode.localName === 'pPr')));
    }

    // Tek/çift sayfa üst bilgisi ayarı tüm dosya için ortaktır; kullanmayan belgelerde çift sayfa = normal sayfa
    const X = dst.settings.documentElement;
    if (evens.some(Boolean) && !evens.every(Boolean)) {
      if (!evens[0]) { kids(X, 'evenAndOddHeaders').forEach(e => e.remove()); X.insertBefore(el(dst.settings, 'evenAndOddHeaders'), Array.from(X.children).find(c => c.namespaceURI !== W || AFTER_EVENODD.includes(c.localName)) || null); }
      docSects.forEach((list, i) => { if (!evens[i]) for (const s of list) for (const k of ['headerReference', 'footerReference']) {
        const d = kids(s, k).find(r => (val(r, 'type') || 'default') === 'default');
        kids(s, k).filter(r => val(r, 'type') === 'even').forEach(r => r.remove());
        if (d) { const e = d.cloneNode(true); set(e, 'even', 'type'); d.after(e); }
      } });
    }
    if (hasEndnotes) { // sonnotlar dosyanın değil, kendi belgesinin sonunda çıksın
      let e = kid(X, 'endnotePr');
      if (!e) e = X.insertBefore(el(dst.settings, 'endnotePr'), Array.from(X.children).find(c => c.namespaceURI !== W || AFTER_ENDNOTE.includes(c.localName)) || null);
      kids(e, 'pos').forEach(p => p.remove()); e.insertBefore(el(dst.settings, 'pos', { val: 'sectEnd' }), e.firstChild);
      for (const list of docSects) for (const s of list.slice(0, -1)) if (!kid(s, 'noEndnote')) put(s, el(s.ownerDocument, 'noEndnote'), SECT);
    }

    onProgress(0.97, 'Kaydediliyor');
    for (const k of ['styles', 'numbering', 'settings', 'footnotes', 'endnotes', 'comments']) {
      if (!dst[k]) continue;
      let path = base.partOf(k);
      if (!path) {
        path = `word/merge_${k}.xml`;
        base.addType(path, CT(k)); rels.push({ id: 'merge_' + k, type: `${R}/${k}`, target: '/' + path });
      }
      base.zip.file(path, ser(dst[k]));
      const r = k === 'numbering' ? dst.numRels : noteRels[k];
      if (r && r.length) base.zip.file(relsPath(path), relsXml(r));
    }
    base.zip.file(base.main, ser(base.doc));
    base.zip.file(relsPath(base.main), relsXml(rels));
    base.zip.file('[Content_Types].xml', ser(base.ct));
    return base.zip.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  window.DocxMerge = { merge: mergeDocx };
})();
