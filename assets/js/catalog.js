/* Catalog sản phẩm: lọc theo danh mục / nhóm / từ khoá, phân trang có URL. Bản WordPress dùng taxonomy + trang tĩnh cho SEO. */
(function () {
  const P = window.GG_PRODUCTS, CATS = window.GG_CATS, PER = 24;
  const qs = new URLSearchParams(location.search);
  const st = { dm: qs.get('dm') || '', nhom: qs.getAll('nhom'), q: qs.get('q') || '', page: +qs.get('page') || 1 };
  const $ = id => document.getElementById(id);
  const catOf = id => CATS.find(c => c.id === id);

  function norm(s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }

  function filtered() {
    const q = norm(st.q);
    return P.filter(p => (!st.dm || p.dm === st.dm) && (!st.nhom.length || st.nhom.includes(p.nhom)) &&
      (!q || norm(p.ten + ' ' + p.ma + ' ' + p.nhom).includes(q)));
  }

  function url(over = {}) {
    const s = Object.assign({}, st, over), u = new URLSearchParams();
    if (s.dm) u.set('dm', s.dm); s.nhom.forEach(n => u.append('nhom', n)); if (s.q) u.set('q', s.q); if (s.page > 1) u.set('page', s.page);
    const str = u.toString(); return 'san-pham.html' + (str ? '?' + str : '');
  }
  function go(over) { Object.assign(st, over); history.replaceState(null, '', url()); render(); }

  function renderHead() {
    const c = catOf(st.dm);
    $('ph-title').textContent = c ? c.name : 'Danh mục sản phẩm khách sạn';
    $('ph-desc').textContent = c ? c.desc : 'Thiết bị khách sạn, đồ phòng, amenities, F&B, housekeeping và vật tư vận hành cho khách sạn/resort.';
    $('ph-crumb').innerHTML = '<a href="index.html">Trang chủ</a><span>/</span>' + (c ? '<a href="san-pham.html">Sản phẩm</a><span>/</span>' + esc(c.name) : 'Sản phẩm');
    if (c) $('ph-bg').src = c.img;
    document.title = (c ? c.name : 'Sản phẩm khách sạn') + ' | Global Galaxy';
    $('cat-strip').style.display = c ? 'none' : '';
  }

  function renderFilters() {
    const dmCounts = {}; P.forEach(p => dmCounts[p.dm] = (dmCounts[p.dm] || 0) + 1);
    $('f-dm').innerHTML = `<label class="fopt"><input type="radio" name="dm" value="" ${!st.dm ? 'checked' : ''}>Tất cả<span class="n">${P.length}</span></label>` +
      CATS.map(c => `<label class="fopt"><input type="radio" name="dm" value="${c.id}" ${st.dm === c.id ? 'checked' : ''}>${esc(c.short)}<span class="n">${dmCounts[c.id] || 0}</span></label>`).join('');
    const pool = P.filter(p => !st.dm || p.dm === st.dm), nh = {};
    pool.forEach(p => nh[p.nhom] = (nh[p.nhom] || 0) + 1);
    const keys = Object.keys(nh);
    $('g-nhom').style.display = keys.length ? '' : 'none';
    $('f-nhom').innerHTML = keys.map(n => `<label class="fopt"><input type="checkbox" value="${esc(n)}" ${st.nhom.includes(n) ? 'checked' : ''}>${esc(n)}<span class="n">${nh[n]}</span></label>`).join('');
    $('f-q').value = st.q;
  }

  function card(p) {
    const sp = p.tt[0] ? `${esc(p.tt[0][0])}: ${esc(p.tt[0][1])}` : esc(p.nhom);
    return `<article class="pcard">
      <a class="img" href="san-pham-chi-tiet.html?ma=${p.ma}"><img src="${p.anh}" alt="${esc(p.ten)} — mã ${p.ma}" loading="lazy"></a>
      <div class="body"><span class="code">MÃ ${p.ma} · ${esc(p.nhom).toUpperCase()}</span>
        <h3><a href="san-pham-chi-tiet.html?ma=${p.ma}">${esc(p.ten)}</a></h3><p class="spec">${sp}</p>
        <div class="acts"><a href="san-pham-chi-tiet.html?ma=${p.ma}">Xem chi tiết</a><button data-quote="${esc(p.ten)} (mã ${p.ma})">Nhận báo giá</button></div></div>
    </article>`;
  }

  function render() {
    renderHead(); renderFilters();
    const list = filtered(), pages = Math.max(1, Math.ceil(list.length / PER));
    if (st.page > pages) st.page = pages;
    const slice = list.slice((st.page - 1) * PER, st.page * PER);
    $('count').innerHTML = `<b>${list.length}</b> sản phẩm`;
    const chips = [];
    if (st.dm) chips.push(`<button class="chip x" data-rm="dm">${esc(catOf(st.dm).short)}</button>`);
    st.nhom.forEach(n => chips.push(`<button class="chip x" data-rm-nhom="${esc(n)}">${esc(n)}</button>`));
    if (st.q) chips.push(`<button class="chip x" data-rm="q">“${esc(st.q)}”</button>`);
    $('chips').innerHTML = chips.join('');
    if (!slice.length) {
      const c = catOf(st.dm);
      $('grid').innerHTML = `<div class="empty" style="grid-column:1/-1"><h3 style="margin-bottom:8px">${c && !st.q && !st.nhom.length ? 'Danh mục ' + esc(c.name) + ' đang cập nhật lên web' : 'Không tìm thấy sản phẩm phù hợp'}</h3>
        <p style="margin-bottom:20px">${c && !st.q ? esc(c.desc) + ' Gửi yêu cầu để nhận catalogue và báo giá riêng.' : 'Thử từ khoá khác hoặc gửi yêu cầu — chúng tôi có hơn 16.000 mã chưa đưa hết lên web.'}</p>
        <button class="btn btn-gold" data-quote="${c ? 'Catalogue ' + esc(c.name) : 'Sản phẩm: ' + esc(st.q)}">Nhận catalogue & báo giá</button></div>`;
    } else $('grid').innerHTML = slice.map(card).join('');
    let pg = '';
    if (pages > 1) for (let i = 1; i <= pages; i++) pg += `<a href="${url({ page: i })}" data-page="${i}" class="${i === st.page ? 'on' : ''}">${i}</a>`;
    $('pager').innerHTML = pg;
  }

  document.addEventListener('change', e => {
    if (e.target.name === 'dm') go({ dm: e.target.value, nhom: [], page: 1 });
    if (e.target.closest('#f-nhom')) go({ nhom: [...document.querySelectorAll('#f-nhom input:checked')].map(i => i.value), page: 1 });
  });
  let t; $('f-q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => go({ q: e.target.value.trim(), page: 1 }), 250); });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-page]');
    if (a && a.closest('#pager')) { e.preventDefault(); go({ page: +a.dataset.page }); $('list-top').scrollIntoView({ behavior: 'smooth' }); }
    const r = e.target.closest('[data-rm]'); if (r) go({ [r.dataset.rm]: '', page: 1, ...(r.dataset.rm === 'dm' ? { nhom: [] } : {}) });
    const rn = e.target.closest('[data-rm-nhom]'); if (rn) go({ nhom: st.nhom.filter(n => n !== rn.dataset.rmNhom), page: 1 });
    if (e.target.closest('#f-reset')) go({ dm: '', nhom: [], q: '', page: 1 });
    if (e.target.closest('[data-toggle]')) e.target.closest('.fgroup').classList.toggle('closed');
    if (e.target.closest('.mfilter-btn')) $('filters').classList.add('open');
    if (e.target.closest('#f-close') || (e.target.id === 'filters')) $('filters').classList.remove('open');
  });

  $('cat-strip-grid').innerHTML = CATS.map(ggCatCard).join('');
  render(); ggReveal();
})();
