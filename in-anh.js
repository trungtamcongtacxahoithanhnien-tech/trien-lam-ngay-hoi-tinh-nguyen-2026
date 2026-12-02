/*
 * In ảnh tại máy quầy — Ngày hội Tình nguyện 2026.
 *
 * Chỉ máy quầy (trang mở với ?in=1, ví dụ ?tv=1&in=1) mới in. Điện thoại không
 * in được: bấm "In ảnh" trên điện thoại chỉ hiện mã in và mời qua quầy.
 * Mỗi ảnh in tối đa SO_LUOT lần, đếm ngay trên máy quầy (localStorage).
 *
 * Mở Chrome máy quầy với cờ --kiosk-printing thì bấm In là in thẳng, không
 * hiện hộp thoại. Không có cờ thì Chrome hiện hộp thoại in như bình thường.
 */
(function () {
  var SO_LUOT = 5;
  var KHOA = 'tl_so_in';

  function docDem() { try { return JSON.parse(localStorage.getItem(KHOA) || '{}'); } catch (_) { return {}; } }
  function ghiDem(o) { try { localStorage.setItem(KHOA, JSON.stringify(o)); } catch (_) {} }
  function daIn(k) { return docDem()[k] || 0; }
  function conLai(k) { return Math.max(0, SO_LUOT - daIn(k)); }
  function cong(k) { var o = docDem(); o[k] = (o[k] || 0) + 1; ghiDem(o); return o[k]; }
  function chuyen(tu, den) { var o = docDem(); if (o[tu]) { o[den] = (o[den] || 0) + o[tu]; delete o[tu]; ghiDem(o); } }
  /** Người trực mở khoá: trả lại một lượt in cho ảnh đã in đủ. */
  function moKhoa(k) { var o = docDem(); o[k] = Math.max(0, (o[k] || 0) - 1); ghiDem(o); }

  /** Mã in 4 ký tự lấy từ mã ảnh, để người dùng gõ tại quầy. */
  function maIn(id) { return String(id || '').slice(-4).toUpperCase(); }

  var css = '#vungIn{display:none}' +
    '@media print{@page{margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}' +
    'body>*:not(#vungIn){display:none!important}' +
    '#vungIn{display:flex!important;position:fixed;inset:0;align-items:center;justify-content:center;background:#fff}' +
    '#vungIn img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}}';

  function vung() {
    var v = document.getElementById('vungIn');
    if (!v) {
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      v = document.createElement('div'); v.id = 'vungIn'; v.setAttribute('aria-hidden', 'true');
      document.body.appendChild(v);
    }
    return v;
  }
  function napAnh(src) {
    return new Promise(function (ok, hong) {
      var i = new Image(); i.referrerPolicy = 'no-referrer';
      i.onload = function () { ok(i); }; i.onerror = function () { hong(new Error('Không tải được ảnh để in.')); };
      i.src = src;
    });
  }
  /** In một ảnh (đường dẫn hoặc dataURL), trừ một lượt của khoá k. */
  async function inAnh(src, k) {
    if (conLai(k) <= 0) throw new Error('Ảnh này đã in đủ ' + SO_LUOT + ' lần.');
    var img = await napAnh(src);
    var v = vung(); v.innerHTML = ''; v.appendChild(img);
    await new Promise(function (r) { setTimeout(r, 250); });
    window.print();
    cong(k);
    setTimeout(function () { v.innerHTML = ''; }, 1500);
    return conLai(k);
  }

  window.InAnh = { SO_LUOT: SO_LUOT, inAnh: inAnh, conLai: conLai, daIn: daIn, moKhoa: moKhoa, chuyen: chuyen, maIn: maIn };
})();
