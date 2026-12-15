/* Chuyển trang (15/12/2026): hòa dần chậm giữa hai slide. Khối nào giống hệt khối cùng vị trí ở slide
   trước thì đứng yên, chỉ các khối khác hòa dần. Khối được so là con trực tiếp của slide (tiêu đề,
   câu dẫn, hình…), theo thẻ, chữ hiển thị và số phần tử con. Nạp ngay sau reveal.js; Reveal.configure
   và Reveal.on được xếp hàng cho tới khi deck khởi tạo xong. */
(function () {
  if (!window.Reveal) return;
  // Số trang đếm từ 0 (15/12/2026): cột Mở bài là 0, slide đầu mỗi cột là .0, nên slide mở Phần N mang số N.0.
  // Chỉ đổi số hiển thị; địa chỉ #/h/v trên thanh địa chỉ vẫn đếm từ 1.
  // Đặt sau sự kiện ready, vì cấu hình truyền vào Reveal.initialize của deck sẽ đè lên lời gọi xếp hàng.
  Reveal.on('ready', function () {
    Reveal.configure({ transition: 'fade', backgroundTransition: 'fade', transitionSpeed: 'slow', slideNumber: function (s) {
      var i = Reveal.getIndices(s);
      return [i.h, '.', i.v || 0];
    } });
  });
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function blocks(s) {
    return Array.prototype.filter.call(s.children, function (el) {
      return !/^(ASIDE|SCRIPT|STYLE)$/.test(el.tagName);
    });
  }
  function key(el) {
    return el.tagName + '|' + el.textContent.replace(/\s+/g, ' ').trim() + '|' + el.getElementsByTagName('*').length;
  }
  Reveal.on('slidechanged', function (e) {
    var cur = e.currentSlide, prev = e.previousSlide;
    if (!cur) return;
    cur.classList.remove('nt-cont');
    if (!prev || prev === cur) return;
    var a = blocks(prev), b = blocks(cur), same = [];
    for (var i = 0; i < b.length; i++) same.push(i < a.length && key(a[i]) === key(b[i]));
    if (same.indexOf(true) < 0) return;
    cur.classList.add('nt-cont');
    if (still && still.matches) return;
    b.forEach(function (el, i) {
      if (same[i] || !el.animate) return;
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: 'ease', fill: 'backwards' });
    });
  });
})();
