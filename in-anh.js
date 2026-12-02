/*
 * Hàng chờ in ảnh tại quầy — Ngày hội Tình nguyện 2026.
 *
 * Người tham gia bấm "In ảnh tại quầy" trên điện thoại → mã ảnh được đưa vào
 * hàng chờ trên máy chủ (dùng lại kho "Tim" với một người dùng riêng UID_HANG).
 * Máy tính nối máy in mở may-in.html (hoặc trang triển lãm ?tv=1&in=1):
 * cứ vài giây hỏi hàng chờ, ảnh nào đã lên tường thì in ra, in xong thì xoá
 * khỏi hàng chờ. Mỗi ảnh chỉ tự in một lần trên một máy in.
 *
 * Để in thẳng không hiện hộp thoại: mở Chrome bằng cờ --kiosk-printing
 * (xem hướng dẫn trong may-in.html). Không có cờ này thì mỗi lần in Chrome
 * hiện hộp thoại, người trực chỉ cần bấm Enter.
 */
(function () {
  var LIVE = 'https://script.google.com/macros/s/AKfycbwCHfCjOiaS3DdBzN3bG23Cal9cFqfmF2NM49rOyqEpyK9aaP3KYvDzaIMn7nGYAgaMHg/exec';
  var API = LIVE + '?p=api';
  var UID_HANG = '__hang_in__';
  var KHOA_DA_IN = 'tl_da_in';

  var cbSo = 0;
  function goiJsonp(fn, tham) {
    return new Promise(function (xong, hong) {
      var cb = '__in' + (++cbSo) + Date.now().toString(36), sc = document.createElement('script');
      var q = Object.keys(tham || {}).map(function (k) { return k + '=' + encodeURIComponent(tham[k]); }).join('&');
      var hen = setTimeout(function () { don(); hong(new Error('Máy chủ chậm.')); }, 20000);
      function don() { clearTimeout(hen); try { delete window[cb]; } catch (_) { window[cb] = null; } sc.remove(); }
      window[cb] = function (r) { don(); r && r.ok ? xong(r.d) : hong(new Error((r && r.loi) || 'Lỗi máy chủ.')); };
      sc.onerror = function () { don(); hong(new Error('Không nối được máy chủ.')); };
      sc.src = API + '&fn=' + fn + (q ? '&' + q : '') + '&cb=' + cb;
      document.head.appendChild(sc);
    });
  }
  async function goi(fn, tham) {
    var q = Object.keys(tham || {}).map(function (k) { return k + '=' + encodeURIComponent(tham[k]); }).join('&');
    var r;
    try {
      var ac = new AbortController(), h = setTimeout(function () { ac.abort(); }, 20000);
      var res = await fetch(API + '&fn=' + fn + (q ? '&' + q : '') + '&_=' + Date.now(), { credentials: 'omit', signal: ac.signal, cache: 'no-store' });
      clearTimeout(h); r = await res.json();
    } catch (_) { return goiJsonp(fn, tham); }
    if (r && r.ok) return r.d;
    throw new Error((r && r.loi) || 'Lỗi máy chủ.');
  }

  /** Phía người tham gia: đưa một ảnh vào hàng chờ in. */
  function xinIn(id) { return goi('thaTim', { uid: UID_HANG, anh: id, bat: '1' }); }

  function docDaIn() { try { return JSON.parse(localStorage.getItem(KHOA_DA_IN) || '{}'); } catch (_) { return {}; } }
  function ghiDaIn(o) { try { localStorage.setItem(KHOA_DA_IN, JSON.stringify(o)); } catch (_) {} }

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
      i.onload = function () { ok(i); }; i.onerror = function () { hong(new Error('Không tải được ảnh.')); };
      i.src = src;
    });
  }
  /** In một ảnh: đặt ảnh vào vùng in rồi gọi hộp thoại in của trình duyệt. */
  async function inMot(a) {
    var img = await napAnh(a.img);
    var v = vung(); v.innerHTML = ''; v.appendChild(img);
    await new Promise(function (r) { setTimeout(r, 300); });
    window.print();
    await new Promise(function (r) { setTimeout(r, 1500); });
    v.innerHTML = '';
  }

  /**
   * Phía máy in: bật vòng lặp hỏi hàng chờ.
   * opts.bao(trangThai) nhận {hang:[…], daIn:{id:thời gian}, dangIn, loi, tamDung}
   */
  function batMayIn(opts) {
    opts = opts || {};
    var dangChay = false, tamDung = !!opts.tamDung, dangIn = null, loi = '', hang = [], tuong = {};
    function bao() { opts.bao && opts.bao({ hang: hang, daIn: docDaIn(), dangIn: dangIn, loi: loi, tamDung: tamDung, tuong: tuong }); }
    async function vong() {
      if (dangChay) return; dangChay = true;
      try {
        var t = await goi('dsTim', { uid: UID_HANG });
        var ids = (t && t.cua) || [];
        var ds = await goi('tuongAnh');
        tuong = {}; (ds || []).forEach(function (a) { tuong[a.id] = a; });
        var daIn = docDaIn();
        hang = ids.map(function (id) { return { id: id, a: tuong[id] || null, daIn: !!daIn[id] }; });
        loi = ''; bao();
        if (tamDung) return;
        for (var i = 0; i < hang.length; i++) {
          var h = hang[i];
          if (h.daIn) { await goi('thaTim', { uid: UID_HANG, anh: h.id, bat: '0' }).catch(function () {}); continue; }
          if (!h.a) continue; // chưa lên tường (đang chờ duyệt hoặc đã bị gỡ)
          dangIn = h.a; bao();
          await inMot(h.a);
          daIn = docDaIn(); daIn[h.id] = Date.now(); ghiDaIn(daIn);
          await goi('thaTim', { uid: UID_HANG, anh: h.id, bat: '0' }).catch(function () {});
          dangIn = null; h.daIn = true; bao();
          await new Promise(function (r) { setTimeout(r, (opts.nghi || 6) * 1000); });
        }
      } catch (e) { loi = e.message || String(e); bao(); }
      finally { dangChay = false; }
    }
    vong(); var hen = setInterval(vong, (opts.chu || 6) * 1000);
    return {
      tamDung: function (v) { tamDung = v; bao(); },
      inLai: function (id) { var a = tuong[id]; if (a) return inMot(a); },
      dung: function () { clearInterval(hen); }
    };
  }

  window.HangIn = { xinIn: xinIn, batMayIn: batMayIn, inMot: inMot };
})();
