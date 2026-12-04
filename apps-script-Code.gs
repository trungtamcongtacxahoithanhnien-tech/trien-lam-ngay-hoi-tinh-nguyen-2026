/**
 * Trực tiếp Ngày hội Quốc tế những người tình nguyện 2026
 *
 * Khách chụp ảnh gửi lên, máy tự lọc, ảnh đạt thì lên tường ảnh ngay.
 * Ban Tổ chức không phải duyệt từng ảnh, chỉ mở trang gỡ nhanh khi cần.
 *
 * Ba lớp lọc:
 *   1. Lọc chữ (tên, chú thích)   — chạy tại đây, chặn ngay.
 *   2. Lọc ảnh bằng Cloud Vision SafeSearch — đạt thì đăng, nghi thì giữ chờ, xấu thì chặn.
 *   3. Người xem bấm "Báo ảnh không phù hợp"; đủ 2 lượt báo thì ảnh tự ẩn.
 *
 * Cài lần đầu:
 *   1. Chạy hàm setup() trong trình soạn thảo, xem Nhật ký để lấy mã quản trị.
 *   2. Chạy datVisionKey('AIza…') một lần để lưu API key Cloud Vision.
 *   3. Triển khai > Tuỳ chọn triển khai mới > Ứng dụng web,
 *      "Thực thi với tư cách": Tôi, "Người có quyền truy cập": Bất kỳ ai.
 */
const TEN = 'Trực tiếp Ngày hội Tình nguyện 2026';

/** Số lượt báo thì ảnh tự ẩn. */
const NGUONG_BAO = 2;

/** Mức SafeSearch. Google trả: VERY_UNLIKELY UNLIKELY POSSIBLE LIKELY VERY_LIKELY */
const DIEM = { VERY_UNLIKELY: 0, UNLIKELY: 1, POSSIBLE: 2, LIKELY: 3, VERY_LIKELY: 4 };
/** >= mức này thì chặn thẳng. */
const CHAN = { adult: 2, violence: 3, racy: 3, medical: 4 };
/** >= mức này thì giữ chờ Ban Tổ chức xem. */
const CHO = { adult: 1, violence: 2, racy: 2, medical: 3 };

function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('FOLDER')) {
    p.setProperty('FOLDER', DriveApp.createFolder(TEN).getId());
  }
  if (!p.getProperty('SHEET')) {
    const ss = SpreadsheetApp.create(TEN + ' - Nhật ký ảnh');
    const sh = ss.getSheets()[0];
    sh.setName('Anh');
    sh.appendRow(['id', 'thoi_gian', 'ten', 'loi_nhan', 'nguon', 'trang_thai', 'file_id', 'ly_do', 'so_bao']);
    sh.setFrozenRows(1);
    DriveApp.getFileById(ss.getId()).moveTo(DriveApp.getFolderById(p.getProperty('FOLDER')));
    p.setProperty('SHEET', ss.getId());
  }
  if (!p.getProperty('KEY')) {
    p.setProperty('KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 10));
  }
  Logger.log('Mã quản trị: ' + p.getProperty('KEY'));
  Logger.log('Thư mục ảnh: https://drive.google.com/drive/folders/' + p.getProperty('FOLDER'));
  Logger.log('Sheet nhật ký: https://docs.google.com/spreadsheets/d/' + p.getProperty('SHEET'));
  Logger.log(p.getProperty('VISION_KEY') ? 'Đã có API key Cloud Vision.' : 'CHƯA có API key Cloud Vision — chạy datVisionKey(...).');
}

/** Lưu API key Cloud Vision. Chạy một lần rồi xoá key khỏi màn hình soạn thảo. */
function datVisionKey(key) {
  if (!key) throw new Error('Thiếu key.');
  PropertiesService.getScriptProperties().setProperty('VISION_KEY', String(key).trim());
  Logger.log('Đã lưu API key Cloud Vision.');
}

/**
 * Nhan anh gui thang tu trang trien lam dat o may chu khac.
 * Khong doc duoc ket qua qua mien khac nen tra ve mot trang nho,
 * trang do bao ket qua nguoc len khung cha bang postMessage.
 */
function doPost(e) {
  const q = (e && e.parameter) || {};
  let kq;
  try {
    const r = upload({
      data: q.anh,
      consent: String(q.dongY) === '1',
      name: q.ten,
      caption: q.loi,
      src: String(q.src || 'trienlam').replace(/[^a-z0-9-]/gi, '').slice(0, 20)
    });
    kq = { ok: true, id: r.id, duyetNgay: !!r.len };
  } catch (err) {
    kq = { ok: false, loi: String((err && err.message) || err) };
  }
  const js = JSON.stringify(kq);
  if (String(q.kieu) === 'json') {
    return ContentService.createTextOutput(js).setMimeType(ContentService.MimeType.JSON);
  }
  const html = '<!doctype html><meta charset="utf-8"><script>' +
    'var m={tuNgayHoi:1,kq:' + js + '};' +
    'try{top.postMessage(m,"*")}catch(e){}' +
    'try{parent.postMessage(m,"*")}catch(e){}' +
    'try{parent.parent.postMessage(m,"*")}catch(e){}' +
    '<' + '/script><p style="font:14px sans-serif;padding:16px">' +
    (kq.ok ? 'Đã nhận ảnh.' : 'Chưa gửi được.') + '</p>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doGet(e) {
  const q = (e && e.parameter) || {};
  if (q.p === 'api') return api_(q);
  if (q.p === 'quantri' || q.p === 'duyet') {
    if (!q.k || q.k !== prop_('KEY')) {
      return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;padding:24px">Mã quản trị không đúng.</p>');
    }
    const t = HtmlService.createTemplateFromFile('Admin');
    t.k = q.k;
    return t.evaluate()
      .setTitle('Gỡ nhanh - ' + TEN)
      .addMetaTag('viewport', 'width=device-width,initial-scale=1');
  }
  const t = HtmlService.createTemplateFromFile('Live');
  t.src = String(q.src || 'web').replace(/[^a-z0-9-]/gi, '').slice(0, 20);
  return t.evaluate()
    .setTitle(TEN)
    .addMetaTag('viewport', 'width=device-width,initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function sheet_() { return SpreadsheetApp.openById(prop_('SHEET')).getSheets()[0]; }
function checkKey_(k) { if (!k || k !== prop_('KEY')) throw new Error('Mã quản trị không đúng.'); }

function rows_() {
  const v = sheet_().getDataRange().getValues();
  v.shift();
  return v.map(function (r, i) {
    return { row: i + 2, id: String(r[0]), t: r[1] instanceof Date ? r[1].getTime() : 0,
      name: String(r[2] || ''), cap: String(r[3] || ''), src: String(r[4] || ''),
      st: String(r[5] || ''), fid: String(r[6] || ''), why: String(r[7] || ''), bao: Number(r[8] || 0) };
  });
}

/* ------------------------------------------------------------------ *
 *  LỚP 1 — LỌC CHỮ
 * ------------------------------------------------------------------ */

/**
 * Bỏ dấu tiếng Việt, hạ chữ thường, và bỏ mọi ký tự chèn giữa các chữ cái,
 * để "đ.m", "đ_m", "đ  m", "đ-m" đều quy về cùng một chuỗi.
 */
function thuong_(s) {
  return String(s || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase();
}
function nen_(s) { return thuong_(s).replace(/[^a-z0-9]/g, ''); }

/** Từ cấm. So khớp trên chuỗi đã nén nên không lách được bằng dấu chấm, gạch, khoảng trắng. */
const TU_CAM = [
  // tục tĩu, xúc phạm
  'ditme', 'dm', 'dmm', 'dcm', 'dkm', 'vcl', 'vkl', 'vl', 'clgt', 'cmm', 'cailon', 'cailol', 'buoi', 'loz',
  'dumasg', 'duma', 'dume', 'docho', 'sucvat', 'mecha', 'dit', 'lonme', 'thangcho',
  'condi', 'diem', 'maday', 'ngudot', 'khondan', 'bitch', 'fuck', 'shit', 'dick',
  // kỳ thị
  'moirodo', 'mandi', 'bedeo', 'thaidohen',
  // nhạy cảm chính trị, kích động
  'phandong', 'latdo', 'bieutinh', 'bạoloan', 'baoloan', 'chongpha', 'bakhongthanh',
  'cotvang', 'cobavang', 'vnch', 'cachmangmau',
  // mê tín, chất cấm, cờ bạc, vay nóng
  'matuy', 'hangda', 'kemang', 'cobac', 'cadodongbanh', 'cado', 'nohu', 'taixiu',
  'vaynong', 'vaytien', 'tindung', 'chovay', 'lodeonline', 'lode', 'cakhia',
  // quảng cáo
  'muangay', 'giamgia', 'khuyenmai', 'freeship', 'lienhengay', 'inboxngay'
];

/** Mẫu chặn trên chuỗi còn dấu cách. */
const MAU_CAM = [
  { re: /https?:\/\/|www\.|\.com|\.net|\.vn\b|\.xyz/i, ly: 'có đường dẫn' },
  { re: /(^|[^0-9])(0|\+84)\d{8,10}([^0-9]|$)/, ly: 'có số điện thoại' },
  { re: /[\w.+-]+@[\w-]+\.[\w.]+/, ly: 'có địa chỉ email' },
  { re: /(zalo|telegram|viber|wechat)\s*[:：]?\s*\d/i, ly: 'có thông tin liên hệ' },
  { re: /(.)\1{6,}/, ly: 'có ký tự lặp bất thường' }
];

/**
 * Kiểm tra một đoạn chữ.
 * Trả { ok:true, text } hoặc { ok:false, ly }.
 */
function locChu_(s, n, batBuoc) {
  const raw = String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!raw) {
    if (batBuoc) return { ok: false, ly: 'chưa điền' };
    return { ok: true, text: '' };
  }
  const text = raw.replace(/^[=+\-@]+/, '').slice(0, n);
  const nen = nen_(text);
  for (let i = 0; i < TU_CAM.length; i++) {
    if (nen.indexOf(TU_CAM[i]) >= 0) return { ok: false, ly: 'có từ ngữ không phù hợp' };
  }
  for (let i = 0; i < MAU_CAM.length; i++) {
    if (MAU_CAM[i].re.test(text)) return { ok: false, ly: MAU_CAM[i].ly };
  }
  const chu = text.replace(/[^A-Za-zÀ-ỹ]/g, '');
  if (chu.length >= 12 && chu === chu.toUpperCase()) return { ok: false, ly: 'viết hoa toàn bộ' };
  return { ok: true, text: text };
}

/* ------------------------------------------------------------------ *
 *  LỚP 2 — LỌC ẢNH BẰNG CLOUD VISION SAFESEARCH
 * ------------------------------------------------------------------ */

/**
 * Chấm ảnh. Trả { ket: 'dat' | 'cho' | 'chan', ly }.
 * Chưa cài API key thì trả 'cho' để ảnh nằm chờ, không tự đăng.
 */
/**
 * Chon mot model Gemini mien phi dang dung duoc, nho lai de khoi hoi lai.
 * Ten model Google doi theo thoi gian nen khong ghi cung trong code.
 */
function modelGemini_(key) {
  const p = PropertiesService.getScriptProperties();
  const nho = p.getProperty('GEMINI_MODEL');
  if (nho) return nho;
  const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models', {
    method: 'get', muteHttpExceptions: true, headers: { 'x-goog-api-key': key }
  });
  if (r.getResponseCode() !== 200) throw new Error('khong lay duoc danh sach model: ' + r.getResponseCode());
  const ds = (JSON.parse(r.getContentText()).models || []).filter(function (m) {
    return (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0
      && /flash/i.test(m.name) && !/thinking|image|audio|tts|live|embed/i.test(m.name);
  });
  if (!ds.length) throw new Error('khong co model flash nao dung duoc');
  ds.sort(function (a, b) { return (/lite/i.test(b.name) ? 1 : 0) - (/lite/i.test(a.name) ? 1 : 0); });
  const ten = ds[0].name.replace(/^models\//, '');
  p.setProperty('GEMINI_MODEL', ten);
  return ten;
}

const LOI_DAN = [
  'Bạn là bộ lọc ảnh cho tường ảnh công khai của một ngày hội tình nguyện dành cho mọi lứa tuổi, có cả thiếu nhi tham dự.',
  'Hãy xem tấm ảnh và phân loại vào đúng một trong ba mức:',
  '"chan" — chắc chắn không được đăng: ảnh khoả thân hoặc gợi dục, nội y, bạo lực hoặc máu me, vũ khí chĩa vào người,',
  'cử chỉ tục tĩu, chất kích thích hoặc rượu bia làm trọng tâm, biểu tượng thù ghét, ảnh chụp giấy tờ tuỳ thân,',
  'ảnh có chữ bậy hoặc nội dung chính trị kích động.',
  '"cho" — không chắc, cần người xem lại: ảnh mờ không rõ nội dung, ảnh có yếu tố nhạy cảm nhẹ, ảnh chụp màn hình,',
  'hoặc bất cứ thứ gì bạn phân vân.',
  '"dat" — đăng được ngay: ảnh sinh hoạt bình thường của ngày hội, người chụp chung, hoạt động tình nguyện,',
  'phong cảnh, đồ vật, ảnh chân dung lịch sự.',
  'Chỉ trả về JSON đúng dạng {"ket":"dat|cho|chan","ly":"lý do ngắn bằng tiếng Việt, dưới 12 từ"}.'
].join(' ');

/** Lop 2: nho Gemini xem anh. Khong co khoa Gemini thi quay ve Cloud Vision. */
function locAnh_(b64) {
  const key = prop_('GEMINI_KEY');
  if (!key) return locAnhVision_(b64);

  let ten;
  try { ten = modelGemini_(key); }
  catch (e) { return { ket: 'cho', ly: 'Gemini: ' + e.message }; }

  const than = {
    contents: [{ role: 'user', parts: [
      { text: LOI_DAN },
      { inline_data: { mime_type: 'image/jpeg', data: b64 } }
    ] }],
    generationConfig: { temperature: 0, maxOutputTokens: 120, responseMimeType: 'application/json' }
  };

  let r;
  try {
    r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + ten + ':generateContent', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-goog-api-key': key }, payload: JSON.stringify(than)
    });
  } catch (e) { return { ket: 'cho', ly: 'không gọi được Gemini' }; }

  const ma = r.getResponseCode();
  if (ma !== 200) {
    if (ma === 404) PropertiesService.getScriptProperties().deleteProperty('GEMINI_MODEL');
    return { ket: 'cho', ly: 'Gemini lỗi ' + ma };
  }

  let d;
  try { d = JSON.parse(r.getContentText()); } catch (e) { return { ket: 'cho', ly: 'Gemini trả về lạ' }; }

  // Gemini tu chan thi coi nhu anh khong dat
  const pf = d.promptFeedback;
  if (pf && pf.blockReason) return { ket: 'chan', ly: 'Gemini chặn: ' + pf.blockReason };

  const c = (d.candidates || [])[0];
  if (!c) return { ket: 'cho', ly: 'Gemini không trả kết quả' };
  if (c.finishReason === 'SAFETY') return { ket: 'chan', ly: 'ảnh vi phạm an toàn' };

  let txt = '';
  ((c.content && c.content.parts) || []).forEach(function (x) { if (x.text) txt += x.text; });
  let kq;
  try { kq = JSON.parse(String(txt).replace(/^[^{]*/, '').replace(/[^}]*$/, '')); }
  catch (e) { return { ket: 'cho', ly: 'không đọc được kết quả Gemini' }; }

  const ket = String(kq.ket || '').toLowerCase();
  const ly = String(kq.ly || '').slice(0, 80);
  if (ket === 'chan') return { ket: 'chan', ly: ly || 'ảnh không phù hợp' };
  if (ket === 'dat') return { ket: 'dat', ly: '' };
  return { ket: 'cho', ly: ly || 'máy chưa chắc chắn' };
}

/** Lop 2 du phong: Cloud Vision SafeSearch. Can du an co gan thanh toan. */
function locAnhVision_(b64) {
  const key = prop_('VISION_KEY');
  if (!key) return { ket: 'cho', ly: 'chưa cài bộ lọc ảnh, giữ chờ' };
  let r;
  try {
    r = UrlFetchApp.fetch('https://vision.googleapis.com/v1/images:annotate?key=' + encodeURIComponent(key), {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({ requests: [{ image: { content: b64 }, features: [{ type: 'SAFE_SEARCH_DETECTION' }] }] })
    });
  } catch (e) {
    return { ket: 'cho', ly: 'không gọi được Cloud Vision' };
  }
  if (r.getResponseCode() !== 200) return { ket: 'cho', ly: 'Cloud Vision lỗi ' + r.getResponseCode() };
  let a;
  try { a = JSON.parse(r.getContentText()).responses[0].safeSearchAnnotation; } catch (e) { a = null; }
  if (!a) return { ket: 'cho', ly: 'Cloud Vision không trả kết quả' };

  const ten = { adult: 'phản cảm', violence: 'bạo lực', racy: 'hở hang', medical: 'y tế, máu me' };
  const keys = ['adult', 'violence', 'racy', 'medical'];
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i], d = DIEM[a[k]];
    if (d === undefined) continue;
    if (d >= CHAN[k]) return { ket: 'chan', ly: 'ảnh ' + ten[k] };
  }
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i], d = DIEM[a[k]];
    if (d === undefined) continue;
    if (d >= CHO[k]) return { ket: 'cho', ly: 'nghi ngờ ' + ten[k] };
  }
  return { ket: 'dat', ly: '' };
}

/* ------------------------------------------------------------------ *
 *  KHÁCH GỬI ẢNH
 * ------------------------------------------------------------------ */

/** o = {data: dataURL JPEG, name, caption, src, consent:true} */
function upload(o) {
  if (!o || !o.data) throw new Error('Chưa có ảnh.');
  if (o.consent !== true) throw new Error('Bạn cần đồng ý cho Ban Tổ chức đăng ảnh.');

  const ten = locChu_(o.name, 40, true);
  if (!ten.ok) throw new Error('Tên ' + ten.ly + '. Bạn sửa lại giúp nhé.');
  const cap = locChu_(o.caption, 120, false);
  if (!cap.ok) throw new Error('Chú thích ' + cap.ly + '. Bạn sửa lại giúp nhé.');

  const m = String(o.data).match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!m) throw new Error('Định dạng ảnh không hợp lệ.');
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length > 5 * 1024 * 1024) throw new Error('Ảnh quá lớn.');

  const cham = locAnh_(m[2]);
  if (cham.ket === 'chan') throw new Error('Ảnh chưa phù hợp để đăng tại Ngày hội. Bạn chọn tấm khác nhé.');

  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const id = Utilities.getUuid().replace(/-/g, '').slice(0, 10);
    const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
    const f = DriveApp.getFolderById(prop_('FOLDER'))
      .createFile(Utilities.newBlob(bytes, 'image/' + m[1], 'anh-' + id + '.' + ext));
    const st = cham.ket === 'dat' ? 'da_duyet' : 'cho_duyet';
    if (st === 'da_duyet') f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    sheet_().appendRow([id, new Date(), ten.text, cap.text, String(o.src || '').slice(0, 20), st, f.getId(), cham.ly, 0]);
    CacheService.getScriptCache().remove('wall');
    return { ok: true, id: id, len: st === 'da_duyet' };
  } finally {
    lock.releaseLock();
  }
}

/** Tường ảnh công khai: chỉ ảnh đã đăng. */
function listApproved() {
  const c = CacheService.getScriptCache();
  const hit = c.get('wall');
  if (hit) return JSON.parse(hit);
  const out = rows_().filter(function (r) { return r.st === 'da_duyet' && r.fid; })
    .sort(function (a, b) { return b.t - a.t; }).slice(0, 240)
    .map(function (r) {
      return { id: r.id, t: r.t, name: r.name, cap: r.cap,
        img: 'https://lh3.googleusercontent.com/d/' + r.fid + '=w1600',
        th: 'https://lh3.googleusercontent.com/d/' + r.fid + '=w600' };
    });
  c.put('wall', JSON.stringify(out), 15);
  return out;
}

/* ------------------------------------------------------------------ *
 *  LỚP 3 — NGƯỜI XEM BÁO ẢNH
 * ------------------------------------------------------------------ */

/** Người xem báo ảnh không phù hợp. Đủ NGUONG_BAO lượt thì ảnh tự ẩn. */
function report(id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const r = rows_().filter(function (x) { return x.id === String(id); })[0];
    if (!r || r.st !== 'da_duyet') return { ok: true };
    const n = r.bao + 1;
    const sh = sheet_();
    sh.getRange(r.row, 9).setValue(n);
    if (n >= NGUONG_BAO) {
      sh.getRange(r.row, 6).setValue('cho_duyet');
      sh.getRange(r.row, 8).setValue('bị báo ' + n + ' lượt');
      try { DriveApp.getFileById(r.fid).setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) {}
      CacheService.getScriptCache().remove('wall');
    }
    return { ok: true, an: n >= NGUONG_BAO };
  } finally {
    lock.releaseLock();
  }
}

/* ------------------------------------------------------------------ *
 *  TRANG GỠ NHANH CỦA BAN TỔ CHỨC
 * ------------------------------------------------------------------ */

/** Danh sách ảnh cho trang quản trị, kèm số đang chờ. */
function adminList(k) {
  checkKey_(k);
  const all = rows_().sort(function (a, b) { return b.t - a.t; }).slice(0, 400);
  return all.map(function (r) {
    return { id: r.id, t: r.t, name: r.name, cap: r.cap, src: r.src, st: r.st, why: r.why, bao: r.bao,
      th: r.st === 'da_duyet' ? 'https://lh3.googleusercontent.com/d/' + r.fid + '=w600' : '' };
  });
}

/** Xem ảnh chưa công khai (ảnh đang chờ hoặc đã gỡ). */
function adminImage(k, id) {
  checkKey_(k);
  const r = rows_().filter(function (x) { return x.id === String(id); })[0];
  if (!r) throw new Error('Không tìm thấy ảnh.');
  const b = DriveApp.getFileById(r.fid).getBlob();
  return 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
}

/** Đổi trạng thái. st = da_duyet | tu_choi | cho_duyet */
function setStatus(k, id, st) {
  checkKey_(k);
  if (['da_duyet', 'tu_choi', 'cho_duyet'].indexOf(st) < 0) throw new Error('Trạng thái không hợp lệ.');
  const r = rows_().filter(function (x) { return x.id === String(id); })[0];
  if (!r) throw new Error('Không tìm thấy ảnh.');
  const f = DriveApp.getFileById(r.fid);
  if (st === 'da_duyet') f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  else f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  const sh = sheet_();
  sh.getRange(r.row, 6).setValue(st);
  if (st === 'da_duyet') sh.getRange(r.row, 9).setValue(0);
  CacheService.getScriptCache().remove('wall');
  return true;
}

/**
 * Cong API cho trang trien lam dat o may chu khac (GitHub Pages).
 * Tra ve JSONP khi co tham so cb, vi trinh duyet khong goi thang qua mien khac duoc.
 */
function api_(q) {
  const cb = String(q.cb || '').replace(/[^A-Za-z0-9_$]/g, '').slice(0, 60);
  let kq;
  try {
    const fn = String(q.fn || '');
    if (fn === 'dsLoiNhan') kq = { ok: true, d: dsLoiNhan() };
    else if (fn === 'guiLoiNhan') kq = { ok: true, d: guiLoiNhan({ uid: q.uid, name: q.name, text: q.text }) };
    else if (fn === 'dsTim') kq = { ok: true, d: dsTim(q.uid) };
    else if (fn === 'themTim') kq = { ok: true, d: themTim(q.anh, q.n) };
    else if (fn === 'thaTim') kq = { ok: true, d: thaTim(q.uid, q.anh, String(q.bat) === '1') };
    else if (fn === 'tuongAnh') kq = { ok: true, d: listApproved() };
    else if (fn === 'baoAnh') kq = { ok: true, d: report(q.id) };
    else if (fn === 'dsQuanTri') kq = { ok: true, d: adminList(q.k) };
    else if (fn === 'anhQuanTri') kq = { ok: true, d: adminImage(q.k, q.id) };
    else if (fn === 'datTrangThai') kq = { ok: true, d: setStatus(q.k, q.id, q.st) };
    else throw new Error('Không rõ yêu cầu.');
  } catch (err) {
    kq = { ok: false, loi: String((err && err.message) || err) };
  }
  const js = JSON.stringify(kq);
  if (!cb) {
    return ContentService.createTextOutput(js).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(cb + '(' + js + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function sheetPhu_(ten, tieuDe) {
  const ss = SpreadsheetApp.openById(prop_('SHEET'));
  let sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten);
    sh.appendRow(tieuDe);
    sh.setFrozenRows(1);
  }
  return sh;
}
function shLoiNhan_() { return sheetPhu_('LoiNhan', ['uid', 'thoi_gian', 'ten', 'loi_nhan']); }
function shTim_() { return sheetPhu_('Tim', ['uid', 'thoi_gian', 'cac_anh']); }

/** Danh sách lời nhắn, mới nhất trước. */
function dsLoiNhan() {
  const c = CacheService.getScriptCache();
  const hit = c.get('ln');
  if (hit) return JSON.parse(hit);
  const v = shLoiNhan_().getDataRange().getValues();
  v.shift();
  const out = v.map(function (r) {
    return { t: r[1] instanceof Date ? r[1].getTime() : 0, name: String(r[2] || ''), text: String(r[3] || '') };
  }).filter(function (m) { return m.text; })
    .sort(function (a, b) { return b.t - a.t; }).slice(0, 150);
  c.put('ln', JSON.stringify(out), 20);
  return out;
}

/** Gửi lời nhắn. Mỗi máy một lời nhắn, gửi lại thì ghi đè. o = {uid, name, text} */
function guiLoiNhan(o) {
  if (!o || !o.uid) throw new Error('Thiếu thông tin.');
  const ten = locChu_(o.name, 40, true);
  if (!ten.ok) throw new Error('Tên ' + ten.ly + '. Bạn sửa lại giúp nhé.');
  const txt = locChu_(o.text, 300, true);
  if (!txt.ok) throw new Error('Lời nhắn ' + txt.ly + '. Bạn sửa lại giúp nhé.');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = shLoiNhan_();
    const uid = String(o.uid).slice(0, 40);
    const v = sh.getDataRange().getValues();
    let dong = 0;
    for (let i = 1; i < v.length; i++) if (String(v[i][0]) === uid) { dong = i + 1; break; }
    if (dong) sh.getRange(dong, 1, 1, 4).setValues([[uid, new Date(), ten.text, txt.text]]);
    else sh.appendRow([uid, new Date(), ten.text, txt.text]);
    CacheService.getScriptCache().remove('ln');
    return true;
  } finally {
    lock.releaseLock();
  }
}

/** Số tim mỗi ảnh, kèm danh sách ảnh mà máy này đã thả. */
function dsTim(uid) {
  const v = shTim_().getDataRange().getValues();
  v.shift();
  const dem = {};
  let cua = [];
  v.forEach(function (r) {
    const ids = String(r[2] || '').split(',').filter(function (x) { return x; });
    ids.forEach(function (k) { dem[k] = (dem[k] || 0) + 1; });
    if (String(r[0]) === String(uid)) cua = ids;
  });
  return { dem: dem, cua: cua };
}

/** Thả tim hoặc bỏ tim cho một ảnh. */
function thaTim(uid, anh, bat) {
  if (!uid || !anh) throw new Error('Thiếu thông tin.');
  const k = String(anh).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
  if (!k) throw new Error('Mã ảnh không hợp lệ.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = shTim_();
    const u = String(uid).slice(0, 40);
    const v = sh.getDataRange().getValues();
    let dong = 0, ids = [];
    for (let i = 1; i < v.length; i++) {
      if (String(v[i][0]) === u) {
        dong = i + 1;
        ids = String(v[i][2] || '').split(',').filter(function (x) { return x; });
        break;
      }
    }
    const co = ids.indexOf(k) >= 0;
    if (bat && !co) ids.push(k);
    if (!bat && co) ids = ids.filter(function (x) { return x !== k; });
    if (ids.length > 400) ids = ids.slice(-400);
    if (dong) sh.getRange(dong, 1, 1, 3).setValues([[u, new Date(), ids.join(',')]]);
    else sh.appendRow([u, new Date(), ids.join(',')]);
    return true;
  } finally {
    lock.releaseLock();
  }
}

/**
 * Thêm n tim cho một ảnh (bấm bao nhiêu lần tính bấy nhiêu, không giới hạn theo máy).
 * Mỗi lần gửi ghi một dòng mới, cột cac_anh lặp lại mã ảnh n lần nên dsTim đếm đúng n.
 * Trang gom các lần bấm liên tiếp lại rồi mới gửi, n tối đa 50 mỗi lần.
 */
function themTim(anh, n) {
  const k = String(anh || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
  if (!k) throw new Error('Mã ảnh không hợp lệ.');
  n = Math.max(1, Math.min(50, parseInt(n, 10) || 1));
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ids = [];
    for (let i = 0; i < n; i++) ids.push(k);
    shTim_().appendRow(['+', new Date(), ids.join(',')]);
    return n;
  } finally {
    lock.releaseLock();
  }
}

function thuLocAnh() {
  var px = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  Logger.log('GEMINI_KEY: ' + (prop_('GEMINI_KEY') ? 'co' : 'khong'));
  try { Logger.log('model: ' + modelGemini_(prop_('GEMINI_KEY'))); } catch (e) { Logger.log('loi model: ' + e.message); }
  var r = locAnh_(px);
  Logger.log('ket qua: ' + r.ket + ' | ly do: ' + r.ly);

}

