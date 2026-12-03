/*
 * In ảnh tại quầy in — Ngày hội Tình nguyện 2026.
 *
 * Chỉ trang quầy in (may-in.html, laptop nối máy in) mới in. Điện thoại không
 * in được: bấm "In ảnh" trên điện thoại chỉ hiện mã in và mời qua quầy.
 * Mỗi ảnh in tối đa SO_LUOT lần, đếm ngay trên máy quầy (localStorage).
 *
 * Mỗi lần in ra MỘT PHÔI kiểu photobooth: dải dọc 99 × 210 mm (1/3 tờ A4 cắt dọc),
 * cùng một ảnh lặp 3 lần, dưới cùng là chữ chương trình.
 * Hai khổ giấy (chọn trên trang quầy in, nhớ trong localStorage 'tl_kho'):
 *   'phoi' : giấy đã cắt sẵn 99 × 210 mm (cần khai báo khổ tuỳ chỉnh trong máy in).
 *   'a4'   : tờ A4 nằm ngang, phôi in ở 1/3 bên trái, có vạch cắt (dự phòng / in thử).
 *
 * Mở Chrome với cờ --kiosk-printing thì bấm In là in thẳng, không hiện hộp thoại.
 */
(function () {
  var SO_LUOT = 5;
  var KHOA = 'tl_so_in', KHOA_KHO = 'tl_kho';
  var MM = 300 / 25.4;                       // 300 dpi
  var DAI_W = 99, DAI_H = 210;               // mm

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
  var nenTL = null;
  function tainguyen() {
    if (!nenTL) nenTL = Promise.all([napAnh('img/nd-nen.jpg').catch(function () { return null; }),
      napAnh('img/nd-typo-2026.png').catch(function () { return null; })]);
    return nenTL;
  }
  function boGoc(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  /**
   * Dựng phôi 99 × 210 mm ở 300 dpi (1169 × 2480 px) từ một ảnh tường.
   * Ảnh tường là khung check-in 1080 × 1350: lấy đúng ô ảnh (kèm nhãn hashtag) để 3 ảnh đủ lớn.
   */
  async function dungPhoi(src) {
    var anh = await napAnh(src), tl = await tainguyen(), nen = tl[0], chu = tl[1];
    var W = Math.round(DAI_W * MM), H = Math.round(DAI_H * MM);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = '#eaf3ff'; c.fillRect(0, 0, W, H);
    if (nen) { var s = Math.max(W / nen.width, H / nen.height); c.drawImage(nen, (W - nen.width * s) / 2, (H - nen.height * s) / 2, nen.width * s, nen.height * s); }
    // vùng cắt trong ảnh gốc
    var sw = anh.naturalWidth, sh = anh.naturalHeight, cx, cy, cw, ch, R = 970 / 609;
    if (Math.abs(sw / sh - 0.8) < 0.02) { cx = sw * 55 / 1080; cy = sh * 486 / 1350; cw = sw * 970 / 1080; ch = sh * 609 / 1350; }
    else if (sw / sh > R) { ch = sh; cw = sh * R; cx = (sw - cw) / 2; cy = 0; }
    else { cw = sw; ch = sw / R; cx = 0; cy = (sh - ch) / 2; }
    var pw = Math.round(84 * MM), ph = Math.round(pw / R), px = Math.round((W - pw) / 2);
    var gap = Math.round(2.5 * MM), y = Math.round(5 * MM), r = Math.round(3 * MM), vien = Math.round(0.9 * MM);
    for (var i = 0; i < 3; i++) {
      c.save(); c.shadowColor = 'rgba(10,47,124,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
      boGoc(c, px - vien, y - vien, pw + 2 * vien, ph + 2 * vien, r + vien); c.fillStyle = '#fff'; c.fill(); c.restore();
      c.save(); boGoc(c, px, y, pw, ph, r); c.clip(); c.drawImage(anh, cx, cy, cw, ch, px, y, pw, ph); c.restore();
      y += ph + gap;
    }
    if (chu) {
      var cw2 = Math.round(84 * MM), chh = cw2 * chu.height / chu.width, cyy = y + (H - Math.round(5 * MM) - y - chh) / 2;
      c.drawImage(chu, (W - cw2) / 2, cyy, cw2, chh);
    }
    return cv;
  }

  function vung() {
    var v = document.getElementById('vungIn');
    if (!v) {
      var st = document.createElement('style'); st.id = 'cssIn'; document.head.appendChild(st);
      v = document.createElement('div'); v.id = 'vungIn'; v.setAttribute('aria-hidden', 'true');
      document.body.appendChild(v);
    }
    var k = kho(), trang = k === 'a4' ? '297mm 210mm' : DAI_W + 'mm ' + DAI_H + 'mm';
    document.getElementById('cssIn').textContent = '#vungIn{display:none}' +
      '@media print{@page{size:' + trang + ';margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}' +
      'body>*:not(#vungIn){display:none!important}' +
      '#vungIn{display:block!important;position:fixed;left:0;top:0;width:' + (k === 'a4' ? '297mm' : DAI_W + 'mm') + ';height:210mm;background:#fff}' +
      '#vungIn canvas{position:absolute;left:0;top:0;width:' + DAI_W + 'mm;height:' + DAI_H + 'mm}' +
      '#vungIn .cat{position:absolute;top:0;bottom:0;width:0;border-left:0.2mm dashed #9aa}}';
    return v;
  }

  async function inCanvas(cv) {
    var v = vung(); v.innerHTML = ''; v.appendChild(cv);
    if (kho() === 'a4') v.insertAdjacentHTML('beforeend', '<i class="cat" style="left:99mm"></i><i class="cat" style="left:198mm"></i>');
    await new Promise(function (r) { setTimeout(r, 250); });
    window.print();
    setTimeout(function () { v.innerHTML = ''; }, 1500);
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
