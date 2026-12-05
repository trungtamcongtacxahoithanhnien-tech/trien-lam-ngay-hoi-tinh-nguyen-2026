/* Giu tu ghep, dia danh, so di kem tren cung mot dong: noi cac tieng bang dau cach khong ngat (U+00A0).
   Dung chung cho index.html, man-hinh.html, may-in.html, quan-tri.html. Them tu moi vao TU. */
(()=>{
  const TU=`TP. Hồ Chí Minh|Hồ Chí Minh|Bà Rịa - Vũng Tàu|Bà Rịa|Vũng Tàu|Long Bình|Hạ Long|Hoa Lư|Việt Nam|Bình Dương|Trường Sa|Lâm Đồng|Sao Bắc Đẩu|Bếp Hoa Từ Tâm|Từ Tâm|Sài Gòn|Champasak|Google Maps|P.A.S.T|Galaxy Innovation Hub|Tân Tiến|Bình Châu|Long Sơn|
truyền thông|công viên|không rác|lối sống|tái chế|ống kính|ghi hình|tình nguyện viên|tình nguyện|thiện nguyện|thành phố|thanh niên|thanh thiếu nhi|thiếu nhi|tổ quốc|hành trình|khát vọng|kỹ năng|liên hoan|ngày hội|quốc tế|cảnh sát|mùa hè xanh|mùa hè|trung thu|tháng ba|an sinh|anh hùng|biên giới|biên phòng|biển đảo|bão lũ|bình yên|chung tay|chính sách|chính thức|chăm lo|chương trình|cán bộ|câu lạc bộ|công trình|công tác|cơ động|cộng đồng|cột mốc|cứu trợ|di tích|dòng kênh|dấu chân|gia đình|góp mặt|hoạt động|huấn luyện viên|huấn luyện|hình ảnh|học bổng|học sinh|tân sinh viên|sinh viên|hỗ trợ|khánh thành|khó khăn|không gian|kỷ niệm|lực lượng|miền Bắc|miền Trung|mặt trời|năng lượng|nụ cười|phong trào|rèn luyện|sân chơi|thể chất|tham quan|trẻ thơ|trái tim|trường học|tuyên dương|tươi đẹp|tường ảnh|tổ chức|vũ trang|vệ sinh|xây dựng|yêu thương|đặc nhiệm|đồng bào|đội ngũ|chiến sĩ|xe đạp|nghiệp vụ|xung kích|sắc màu|lời nhắn|vận động|nguồn lực|ra quân|chắn rác|phòng chống|đuối nước|văn hóa|sức trẻ|mệnh lệnh|gắn kết|vững bước|tương lai|giao lưu|bộ lọc|bức tường|người xem|trình chiếu|điện thoại|máy in|mã in|đố vui|triển lãm|phòng ảnh|đơn vị|Đội CTXH|Công an|
cộng tác viên|người trực|khách tham gia|Ban Tổ chức|quét mã|mã QR|toàn màn hình|chờ duyệt|gỡ nhanh|quản trị|thả tim|kiểm duyệt|tự động|lượt báo|lượt in|máy quầy|quầy triển lãm|mã in|Nhà văn hóa|ý nghĩa|đồng đội|niềm vui|hạnh phúc|đồng hành|quyết định`
    .split('|').map(s=>s.trim()).filter(Boolean).sort((a,b)=>b.length-a.length)
    .map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'[ \\u00a0]'));
  const RE=new RegExp(`(?<![\\p{L}\\p{M}])(?:${TU.join('|')})(?![\\p{L}\\p{M}])`,'giu'),
    SO=/(năm|thứ|số|mốc|lần|Phòng) (?=\d)/giu, NGOAC=/ (?=\(\d+\))/g, BO=/^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT)$/;
  const DV=/(\d) (?=(?:cm|mm|px|giây|phút|lần|lượt|ảnh|câu|phòng)(?![\p{L}\p{M}]))/gu, NHAN=/(\d) × (?=\d)/g;
  const sua=t=>t.replace(RE,m=>m.replace(/ /g,'\u00a0')).replace(SO,'$1\u00a0').replace(NGOAC,'\u00a0').replace(DV,'$1\u00a0').replace(NHAN,'$1\u00a0×\u00a0');
  function quet(goc){
    if(goc.nodeType===3){const p=goc.parentNode;if(p&&!BO.test(p.nodeName)){const t=sua(goc.data);if(t!==goc.data)goc.data=t}return}
    if(goc.nodeType!==1||BO.test(goc.nodeName)||goc.isContentEditable)return;
    const tw=document.createTreeWalker(goc,NodeFilter.SHOW_TEXT);let n;
    while(n=tw.nextNode()){if(BO.test(n.parentNode.nodeName))continue;const t=sua(n.data);if(t!==n.data)n.data=t}
  }
  quet(document.body);
  new MutationObserver(ds=>{for(const d of ds){if(d.type==='characterData')quet(d.target);else d.addedNodes.forEach(quet)}})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
})();
