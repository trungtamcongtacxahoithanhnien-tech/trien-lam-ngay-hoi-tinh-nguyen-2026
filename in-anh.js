/*
 * In ảnh tại quầy in — Ngày hội Tình nguyện 2026.
 *
 * Chỉ trang quầy in (may-in.html, laptop nối máy in) mới in. Điện thoại không
 * in được: bấm "In ảnh" trên điện thoại chỉ hiện mã in và mời qua quầy.
 * Mỗi ảnh in tối đa SO_LUOT lần, đếm ngay trên máy quầy (localStorage).
 *
 * Mỗi lần in ra MỘT ẢNH check-in nguyên khung, cỡ 64,7 × 80,8 mm, trên phôi 70 × 99 mm
 * (1/9 tờ A4: cắt A4 thành 3 × 3).
 * Hai khổ giấy (chọn trên trang quầy in, nhớ trong localStorage 'tl_kho'):
 *   'phoi' : phôi đã cắt sẵn 70 × 99 mm (cần khai báo khổ tuỳ chỉnh trong máy in).
 *   'a4'   : tờ A4 dọc, ảnh in ở ô 70 × 99 mm góc trên trái, có vạch cắt (dự phòng / in thử).
 *
 * Mở Chrome với cờ --kiosk-printing thì bấm In là in thẳng, không hiện hộp thoại.
 */
(function () {
  var SO_LUOT = 5;
  var KHOA = 'tl_so_in', KHOA_KHO = 'tl_kho';
  var MM = 300 / 25.4;                       // 300 dpi
  var PHOI_W = 70, PHOI_H = 99;              // phôi 1/9 tờ A4, mm
  var ANH_W = 64.7, ANH_H = 80.8;            // ảnh in, mm (tỉ lệ 4:5 của khung check-in)

  function docDem() { try { return JSON.parse(localStorage.getItem(KHOA) || '{}'); } catch (_) { return {}; } }
  function ghiDem(o) { try { localStorage.setItem(KHOA, JSON.stringify(o)); } catch (_) {} }
  function daIn(k) { return docDem()[k] || 0; }
  function conLai(k) { return Math.max(0, SO_LUOT - daIn(k)); }
  function cong(k) { var o = docDem(); o[k] = (o[k] || 0) + 1; ghiDem(o); return o[k]; }
  function chuyen(tu, den) { var o = docDem(); if (o[tu]) { o[den] = (o[den] || 0) + o[tu]; delete o[tu]; ghiDem(o); } }
  /** Người trực mở khoá: trả lại một lượt in cho ảnh đã in đủ. */
  function moKhoa(k) { var o = docDem(); o[k] = Math.max(0, (o[k] || 0) - 1); ghiDem(o); }
  /** Mã in 4 ký tự lấy từ mã ảnh, để người dùng đọc tại quầy. */
  function maIn(id) { return String(id || '').slice(-4).toUpperCase(); }

  function kho(v) {
    if (v === 'phoi' || v === 'a4') { try { localStorage.setItem(KHOA_KHO, v); } catch (_) {} return v; }
    var k; try { k = localStorage.getItem(KHOA_KHO); } catch (_) {}
    return k === 'a4' ? 'a4' : 'phoi';
  }

  function napAnh(src) {
    return new Promise(function (ok, hong) {
      var i = new Image(); i.referrerPolicy = 'no-referrer';
      i.onload = function () { ok(i); }; i.onerror = function () { hong(new Error('Không tải được ảnh để in.')); };
      i.src = src;
    });
  }

  /**
   * Dựng phôi 70 × 99 mm (1/9 tờ A4) ở 300 dpi: MỘT ảnh check-in nguyên khung,
   * cỡ 64,7 × 80,8 mm, đặt giữa phôi. Ảnh không đúng tỉ lệ 4:5 thì cắt giữa cho vừa.
   */
  async function dungPhoi(src) {
    var anh = await napAnh(src);
    var W = Math.round(PHOI_W * MM), H = Math.round(PHOI_H * MM);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    var pw = Math.round(ANH_W * MM), ph = Math.round(ANH_H * MM), px = Math.round((W - pw) / 2), py = Math.round((H - ph) / 2);
    var sw = anh.naturalWidth, sh = anh.naturalHeight, R = pw / ph, cx = 0, cy = 0, cw = sw, ch = sh;
    if (sw / sh > R) { cw = sh * R; cx = (sw - cw) / 2; } else { ch = sw / R; cy = (sh - ch) / 2; }
    c.drawImage(anh, cx, cy, cw, ch, px, py, pw, ph);
    return cv;
  }

  function vung() {
    var v = document.getElementById('vungIn');
    if (!v) {
      var st = document.createElement('style'); st.id = 'cssIn'; document.head.appendChild(st);
      v = document.createElement('div'); v.id = 'vungIn'; v.setAttribute('aria-hidden', 'true');
      document.body.appendChild(v);
    }
    var k = kho(), trang = k === 'a4' ? '210mm 297mm' : PHOI_W + 'mm ' + PHOI_H + 'mm';
    document.getElementById('cssIn').textContent = '#vungIn{display:none}' +
      '@media print{@page{size:' + trang + ';margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}' +
      'body>*:not(#vungIn){display:none!important}' +
      '#vungIn{display:block!important;position:fixed;left:0;top:0;width:' + (k === 'a4' ? '210mm;height:297mm' : PHOI_W + 'mm;height:' + PHOI_H + 'mm') + ';background:#fff}' +
      '#vungIn canvas{position:absolute;left:0;top:0;width:' + PHOI_W + 'mm;height:' + PHOI_H + 'mm}' +
      '#vungIn .cat{position:absolute;border:0 dashed #9aa}}';
    return v;
  }

  var henXoa = null;
  async function inCanvas(cv) {
    clearTimeout(henXoa);
    var v = vung(); v.innerHTML = ''; v.appendChild(cv);
    if (kho() === 'a4') v.insertAdjacentHTML('beforeend', '<i class="cat" style="left:' + PHOI_W + 'mm;top:0;height:' + PHOI_H + 'mm;border-left-width:0.2mm"></i><i class="cat" style="top:' + PHOI_H + 'mm;left:0;width:' + PHOI_W + 'mm;border-top-width:0.2mm"></i>');
    await new Promise(function (r) { setTimeout(r, 250); });
    window.print();
    henXoa = setTimeout(function () { v.innerHTML = ''; }, 1500);
  }

  /** In một phôi từ ảnh src, trừ một lượt của khoá k. */
  async function inAnh(src, k) {
    if (conLai(k) <= 0) throw new Error('Ảnh này đã in đủ ' + SO_LUOT + ' lần.');
    var cv = await dungPhoi(src);
    await inCanvas(cv);
    cong(k);
    return conLai(k);
  }
  /** In thử một phôi mẫu, không trừ lượt. */
  async function inThu(src) { await inCanvas(await dungPhoi(src)); }

  window.InAnh = { SO_LUOT: SO_LUOT, inAnh: inAnh, inThu: inThu, dungPhoi: dungPhoi, kho: kho, conLai: conLai, daIn: daIn, moKhoa: moKhoa, chuyen: chuyen, maIn: maIn };
})();
