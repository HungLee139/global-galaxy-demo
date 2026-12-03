/* Global Galaxy demo — phần dùng chung: header, footer, popup báo giá, form, hiệu ứng.
   Bản WordPress sau này: header/footer/menu/thông tin liên hệ đều sửa trong admin. */
(function () {
  const G = window.GG, CATS = window.GG_CATS || [];
  const page = document.body.dataset.page || '';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.esc = esc;

  const I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.7A8.5 8.5 0 1 1 21 11.5z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12l5 5L20 7"/></svg>',
    arrow: '<span class="arrow">→</span>'
  };
  window.GGI = I;

  const NAV = [
    ['index.html', 'Trang chủ', 'home'],
    ['gioi-thieu.html', 'Giới thiệu', 'about'],
    ['giai-phap.html', 'Giải pháp khách sạn', 'solutions'],
    ['san-pham.html', 'Sản phẩm', 'products'],
    ['du-an.html', 'Dự án', 'projects'],
    ['kien-thuc.html', 'Kiến thức', 'blog'],
    ['lien-he.html', 'Liên hệ', 'contact']
  ];
  const counts = {};
  (window.GG_PRODUCTS || []).forEach(p => counts[p.dm] = (counts[p.dm] || 0) + 1);

  /* ---------- Header ---------- */
  const navHtml = NAV.map(([h, t, k]) => {
    const act = page === k ? ' class="active"' : '';
    if (k === 'products') {
      return `<div class="dd"><a href="${h}"${act}>${t} ▾</a><div class="dd-menu">${CATS.map(c => `<a href="san-pham.html?dm=${c.id}">${esc(c.name)}<small>${counts[c.id] ? counts[c.id] + ' mã' : ''}</small></a>`).join('')}<a href="san-pham.html" style="border-top:1px solid var(--line);margin-top:6px;font-weight:600">Xem toàn bộ danh mục →</a></div></div>`;
    }
    return `<a href="${h}"${act}>${t}</a>`;
  }).join('');

  const header = `
  <div class="demo-ribbon">Bản demo để duyệt bố cục — ảnh dự án và một số nội dung là tạm, sẽ thay bằng tư liệu thật của Global Galaxy.</div>
  <div class="topbar"><div class="wrap">
    <div class="tb-left">${G.hotlines.map(h => `<a href="tel:${h.tel}">${esc(h.name)}: <b>${h.show}</b></a>`).join('')}</div>
    <div class="tb-right"><a href="mailto:${G.email}">${G.email}</a> &nbsp;·&nbsp; <a href="${G.hsnl}" target="_blank" rel="noopener">Tải hồ sơ năng lực</a></div>
  </div></div>
  <header class="header"><div class="wrap">
    <a class="logo" href="index.html" aria-label="Global Galaxy — Trang chủ"><img src="img/brand/logo-vang.png" alt="Global Galaxy" width="78" height="52"></a>
    <nav class="nav" aria-label="Menu chính">${navHtml}</nav>
    <button class="btn btn-gold btn-sm" data-quote>Nhận báo giá</button>
    <button class="burger" aria-label="Mở menu" data-drawer><span></span></button>
  </div></header>
  <div class="drawer" id="drawer"><div class="drawer-bg" data-drawer-close></div><div class="drawer-panel">
    <button class="drawer-close" data-drawer-close aria-label="Đóng">×</button>
    <img src="img/brand/logo-vang.png" alt="Global Galaxy" style="height:44px;margin-bottom:16px">
    ${NAV.map(([h, t, k]) => k === 'products' ? `<a href="${h}">${t}</a><div class="sub">${CATS.map(c => `<a href="san-pham.html?dm=${c.id}">${esc(c.name)}</a>`).join('')}</div>` : `<a href="${h}">${t}</a>`).join('')}
    <button class="btn btn-gold" data-quote style="width:100%;justify-content:center;margin-top:22px">Nhận báo giá</button>
  </div></div>`;
  document.getElementById('site-header').outerHTML = header;

  /* ---------- Footer ---------- */
  const footer = `
  <footer class="footer"><div class="wrap">
    <div class="cols">
      <div><a class="logo" href="index.html"><img src="img/brand/logo-vang.png" alt="Global Galaxy"></a>
        <p>Giải pháp cung ứng tổng thể thiết bị và vật tư cho khách sạn & resort: đồ phòng, phòng tắm, amenities, đồ vải, F&B, housekeeping và sản phẩm thiết kế theo yêu cầu.</p></div>
      <div><h4>Giải pháp</h4><a href="giai-phap.html#setup">Setup khách sạn mới</a><a href="giai-phap.html#van-hanh">Cung ứng vận hành định kỳ</a><a href="giai-phap.html#custom">Thiết kế & sản xuất theo yêu cầu</a><a href="giai-phap.html#quy-trinh">Quy trình triển khai</a></div>
      <div><h4>Sản phẩm</h4>${CATS.map(c => `<a href="san-pham.html?dm=${c.id}">${esc(c.name)}</a>`).join('')}</div>
      <div><h4>Công ty</h4><a href="gioi-thieu.html">Giới thiệu</a><a href="du-an.html">Dự án</a><a href="kien-thuc.html">Kiến thức</a><a href="${G.hsnl}" target="_blank" rel="noopener">Hồ sơ năng lực</a><a href="lien-he.html">Liên hệ</a></div>
      <div><h4>Liên hệ</h4>
        ${G.hotlines.map(h => `<a class="ci" href="tel:${h.tel}">${I.phone}<span>${esc(h.name)} (${esc(h.person)})<br><b style="color:#fff">${h.show}</b></span></a>`).join('')}
        <a class="ci" href="mailto:${G.email}">${I.mail}<span>${G.email}</span></a>
        <div class="ci">${I.pin}<span>${esc(G.address)}</span></div>
      </div>
    </div>
    <div class="bottom"><span>© ${new Date().getFullYear()} ${esc(G.company)} · MST ${G.mst}</span><span>Bản demo — Global Galaxy</span></div>
  </div></footer>
  <nav class="mbar" aria-label="Liên hệ nhanh">
    <a href="tel:${G.hotlines[0].tel}">${I.phone}Gọi ngay</a>
    <a href="${G.zalo}" target="_blank" rel="noopener">${I.chat}Zalo</a>
    <button class="q" data-quote>${I.doc}Nhận báo giá</button>
  </nav>
  <div class="modal" id="quote-modal" role="dialog" aria-modal="true" aria-labelledby="qm-title"><div class="modal-bg" data-close></div><div class="modal-box">
    <button class="modal-x" data-close aria-label="Đóng">×</button>
    <div class="qm-form">
      <span class="eyebrow">Báo giá trong ngày làm việc</span>
      <h3 id="qm-title">Nhận báo giá</h3>
      <p style="font-size:.92rem">Để lại số điện thoại, bộ phận kinh doanh sẽ liên hệ tư vấn và gửi báo giá.</p>
      <div class="ctx" id="qm-ctx" hidden></div>
      <form data-lead="popup">
        <div class="field"><label>Họ tên <i>*</i></label><input class="inp" name="ten" required autocomplete="name"></div>
        <div class="field"><label>Số điện thoại / Zalo <i>*</i></label><input class="inp" name="sdt" required inputmode="tel" pattern="[0-9 +.]{9,15}" autocomplete="tel"></div>
        <div class="field"><label>Nội dung yêu cầu</label><textarea class="inp" name="noi_dung" placeholder="Tên khách sạn/công ty, sản phẩm quan tâm, số lượng dự kiến..."></textarea></div>
        <input type="hidden" name="san_pham"><input type="hidden" name="trang">
        <button class="btn btn-gold" style="width:100%;justify-content:center">Gửi yêu cầu báo giá ${I.arrow}</button>
        <p class="form-note">Bản demo: form chưa gửi đi đâu. Khi lên hosting sẽ nối về email + trang quản trị lead.</p>
      </form>
    </div>
    <div class="ok-msg"><div class="tick">${I.check}</div><h3>Đã nhận yêu cầu</h3><p>Global Galaxy sẽ liên hệ lại sớm. Cần gấp, anh/chị gọi <a href="tel:${G.hotlines[0].tel}" style="color:var(--gold-d);font-weight:600">${G.hotlines[0].show}</a>.</p></div>
  </div></div>
  <div class="lightbox" id="lightbox"><img alt=""></div>`;
  document.getElementById('site-footer').outerHTML = footer;

  /* ---------- Behaviour ---------- */
  const drawer = document.getElementById('drawer');
  const modal = document.getElementById('quote-modal');
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-drawer],[data-drawer-close],[data-quote],[data-close],[data-zoom]');
    if (!t) return;
    if (t.matches('[data-drawer]')) drawer.classList.add('open');
    if (t.matches('[data-drawer-close]')) drawer.classList.remove('open');
    if (t.matches('[data-quote]')) { e.preventDefault(); drawer.classList.remove('open'); openQuote(t.dataset.quote); }
    if (t.matches('[data-close]')) closeQuote();
    if (t.matches('[data-zoom]')) { const lb = document.getElementById('lightbox'); lb.querySelector('img').src = t.dataset.zoom; lb.classList.add('open'); }
  });
  document.getElementById('lightbox').addEventListener('click', e => e.currentTarget.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeQuote(); drawer.classList.remove('open'); document.getElementById('lightbox').classList.remove('open'); } });

  function openQuote(ctx) {
    modal.querySelector('.qm-form').style.display = '';
    modal.querySelector('.ok-msg').style.display = 'none';
    const box = document.getElementById('qm-ctx');
    if (ctx) { box.hidden = false; box.innerHTML = 'Bạn đang hỏi giá: <b>' + esc(ctx) + '</b>'; }
    else box.hidden = true;
    modal.querySelector('[name=san_pham]').value = ctx || '';
    modal.querySelector('[name=trang]').value = location.href;
    modal.classList.add('open');
    setTimeout(() => modal.querySelector('[name=ten]').focus(), 60);
  }
  function closeQuote() { modal.classList.remove('open'); }
  window.openQuote = openQuote;

  /* Form: demo lưu tạm vào trình duyệt; bản thật gửi về email/CRM kèm URL, sản phẩm, UTM */
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-lead]');
    if (!f) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    data.nguon = f.dataset.lead; data.url = location.href; data.luc = new Date().toISOString();
    const utm = new URLSearchParams(location.search); ['utm_source', 'utm_medium', 'utm_campaign'].forEach(k => utm.get(k) && (data[k] = utm.get(k)));
    try { const a = JSON.parse(localStorage.getItem('gg_leads') || '[]'); a.push(data); localStorage.setItem('gg_leads', JSON.stringify(a)); } catch (_) {}
    if (f.dataset.lead === 'popup') { modal.querySelector('.qm-form').style.display = 'none'; modal.querySelector('.ok-msg').style.display = 'block'; }
    else { f.style.display = 'none'; const ok = f.parentElement.querySelector('.ok-msg'); if (ok) ok.style.display = 'block'; }
    f.reset();
  });

  /* Reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -60px 0px' }) : null;
  window.ggReveal = (root = document) => root.querySelectorAll('.rv:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  document.addEventListener('DOMContentLoaded', () => window.ggReveal());
  window.ggReveal();

  /* ---------- Render helpers dùng ở nhiều trang ---------- */
  window.ggProjectCard = p => `
    <a class="proj rv" href="du-an-chi-tiet.html?slug=${p.slug}">
      <div class="img"><img src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy"><span class="loc">${esc(p.loc)}</span></div>
      <div class="body"><h3>${esc(p.name)}</h3>
        <div class="meta">${p.rooms ? `<span><b>${esc(p.rooms)}</b></span>` : ''}<span>${esc(p.type)}</span></div>
        <div class="tags">${p.tags.slice(0, 3).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
    </a>`;
  window.ggPostCard = p => `
    <a class="post rv" href="bai-viet.html?slug=${p.slug}">
      <div class="img"><img src="${p.img}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="body"><span class="cat-l">${esc(p.cat)}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>
      <span class="date">${new Date(p.date).toLocaleDateString('vi-VN')} · <span class="demo-flag">Bài mẫu</span></span></div>
    </a>`;
  window.ggCatCard = c => `
    <a class="cat rv" href="san-pham.html?dm=${c.id}"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy">
      <div class="ct"><h3>${esc(c.name)}</h3><span>${counts[c.id] ? counts[c.id] + ' mã sản phẩm' : 'Liên hệ để nhận catalogue'} →</span></div></a>`;
  window.ggCounts = counts;
})();
