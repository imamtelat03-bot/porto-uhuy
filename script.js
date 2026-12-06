/* Portfolio Imam Wafi Li Barri - interaksi */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ----- Data project (ganti thumbnail/teks sesuai kebutuhan) ----- */
  const projects = [
    { title: 'Personal Portfolio Website', cat: 'Web Development', img: 'project-1.jpg', desc: 'Website portofolio pribadi untuk menampilkan profil, kemampuan, dan hasil karya.' },
    { title: 'Sistem Informasi Perpustakaan', cat: 'Information System', img: 'project-2.jpg', desc: 'Konsep sistem pengelolaan data buku, anggota, peminjaman, dan pengembalian.' },
    { title: 'Website E-Commerce', cat: 'Web Design', img: 'project-3.jpg', desc: 'Website toko online dengan tampilan produk dan halaman informasi produk.' },
    { title: 'Aplikasi Manajemen Data Mahasiswa', cat: 'Database', img: 'project-4.jpg', desc: 'Konsep aplikasi untuk mengelola informasi dan data mahasiswa.' },
    { title: 'Website Company Profile', cat: 'Web Design', img: 'project-5.jpg', desc: 'Website profil perusahaan yang menampilkan informasi, layanan, dan kontak.' }
  ];
  $('#projectGrid').innerHTML = projects.map((p, i) => `
    <div class="col-md-6 col-lg-4 reveal">
      <article class="card-x proj">
        <div class="thumb"><img src="${p.img}" alt="Thumbnail ${p.title}" loading="lazy"></div>
        <div class="proj-body">
          <span class="cat align-self-start">${p.cat}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <button class="btn btn-ol btn-sm align-self-start" data-proj="${i}">View Details</button>
        </div>
      </article>
    </div>`).join('');

  const modal = new bootstrap.Modal($('#projModal'));
  $('#projectGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-proj]');
    if (!b) return;
    const p = projects[b.dataset.proj];
    $('#pmTitle').textContent = p.title;
    $('#pmImg').src = p.img;
    $('#pmImg').alt = 'Thumbnail ' + p.title;
    $('#pmCat').textContent = p.cat;
    $('#pmDesc').textContent = p.desc;
    modal.show();
  });

  /* ----- Indikator skill dari data-level (1-5) ----- */
  $$('.skill').forEach(s => {
    const level = +s.dataset.level;
    $('.dots', s).innerHTML = [1, 2, 3, 4, 5].map(n => `<span class="${n <= level ? 'on' : ''}"></span>`).join('');
  });

  /* ----- Navbar: efek scroll + link aktif ----- */
  const nav = $('#mainNav');
  const links = $$('.nav-link');
  const sections = links.map(l => $(l.getAttribute('href')));
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 30);
    const pos = scrollY + 120;
    let current = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= pos) current = i; });
    links.forEach((l, i) => l.classList.toggle('active', i === current));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- Smooth scroll + tutup menu mobile ----- */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const target = $(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    const menu = $('#navMenu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  /* ----- Animasi saat section terlihat ----- */
  const io = new IntersectionObserver((entries, obs) => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('show'); obs.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ----- Efek spotlight mengikuti kursor pada card ----- */
  document.addEventListener('mousemove', e => {
    const c = e.target.closest('.card-x');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px');
    c.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });

  /* ----- Validasi form kontak ----- */
  const form = $('#contactForm');
  const status = $('#formStatus');
  const rules = {
    name: v => v.length >= 3 || 'Nama minimal 3 karakter.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Masukkan email yang valid, contoh: nama@email.com.',
    subject: v => v.length >= 3 || 'Subjek minimal 3 karakter.',
    message: v => v.length >= 10 || 'Pesan minimal 10 karakter.'
  };
  const check = id => {
    const input = $('#' + id);
    const res = rules[id](input.value.trim());
    input.classList.toggle('is-invalid', res !== true);
    input.classList.toggle('is-valid', res === true);
    input.nextElementSibling.textContent = res === true ? '' : res;
    return res === true;
  };
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => check(id)));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    status.classList.remove('d-none', 'alert-danger', 'alert-info');
    if (!ok) {
      status.classList.add('alert-danger');
      status.textContent = 'Periksa kembali kolom yang ditandai merah.';
      return;
    }
    // Tanpa backend: buka aplikasi email dengan isi yang sudah terisi
    const body = `Nama: ${$('#name').value.trim()}\nEmail: ${$('#email').value.trim()}\n\n${$('#message').value.trim()}`;
    status.classList.add('alert-info');
    status.textContent = 'Aplikasi email dibuka. Pesan baru terkirim setelah Anda menekan kirim di aplikasi email.';
    location.href = `mailto:imamwafilibarri@gmail.com?subject=${encodeURIComponent($('#subject').value.trim())}&body=${encodeURIComponent(body)}`;
  });

  /* ----- Tombol kembali ke atas ----- */
  const toTop = $('#toTop');
  addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 500), { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ----- Tema terang/gelap (tersimpan di browser) ----- */
  const root = document.documentElement;
  $('#themeToggle').addEventListener('click', () => {
    const next = root.dataset.bsTheme === 'light' ? 'dark' : 'light';
    root.classList.add('theming');
    root.dataset.bsTheme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* abaikan */ }
    setTimeout(() => root.classList.remove('theming'), 500);
  });

  /* ----- Foto About: hover (desktop), tap/Enter (sentuh & keyboard) ----- */
  const ring = $('.ring');
  const flip = () => ring.classList.toggle('flipped');
  ring.addEventListener('click', () => { if (matchMedia('(hover:none)').matches) flip(); });
  ring.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });

  /* ----- Lanyard: kartu ID yang bisa ditarik dan diayun ----- */
  const wrap = $('#lanyard'), card = $('#idCard'), strap = $$('.strap-svg path');
  const K = .055, DAMP = .94, REST = 6; // kekuatan pegas, redaman, sudut diam (derajat)
  let x = 0, y = 0, vx = 0, vy = 0, ang = REST, drag = null, raf = 0, last = 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const draw = () => {
    const cx = card.offsetLeft + card.offsetWidth / 2, top = card.offsetTop;
    const d = `M${cx} -90 Q${cx + x * .25} ${(top + y - 90) / 2} ${cx + x} ${top + y}`;
    strap.forEach(p => p.setAttribute('d', d));
    card.style.transform = `translate(${x}px,${y}px) rotate(${ang}deg)`;
  };
  const step = t => {
    const dt = Math.min(2, (t - last) / 16.67 || 1); last = t;
    if (!drag) { // pegas menarik kartu kembali ke posisi gantung
      vx -= K * x * dt; vy -= K * y * dt;
      vx *= DAMP ** dt; vy *= DAMP ** dt;
      x += vx * dt; y += vy * dt;
    }
    ang += (clamp(REST + x * .12 + vx * .8, -40, 40) - ang) * .2;
    draw();
    const still = !drag && Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) < .08 && Math.abs(ang - REST) < .05;
    raf = still ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  card.addEventListener('pointerdown', e => {
    card.setPointerCapture(e.pointerId);
    drag = { sx: e.clientX - x, sy: e.clientY - y, px: e.clientX, py: e.clientY, t: performance.now() };
    vx = vy = 0; wrap.classList.add('grabbing', 'used'); wake();
  });
  card.addEventListener('pointermove', e => {
    if (!drag) return;
    x = clamp(e.clientX - drag.sx, -170, 170); y = clamp(e.clientY - drag.sy, -10, 150);
    vx = clamp((e.clientX - drag.px) * .9, -35, 35); vy = clamp((e.clientY - drag.py) * .9, -35, 35);
    drag.px = e.clientX; drag.py = e.clientY; drag.t = performance.now();
  });
  const release = () => {
    if (drag && performance.now() - drag.t > 80) vx = vy = 0; // ditahan diam = tidak dilempar
    drag = null; wrap.classList.remove('grabbing'); wake();
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
  card.addEventListener('keydown', e => { // alternatif keyboard
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { vx += e.key === 'ArrowLeft' ? -9 : 9; wrap.classList.add('used'); wake(); }
  });
  addEventListener('resize', draw);
  addEventListener('load', draw);
  draw();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setTimeout(() => { vx = 7; wake(); }, 2600); // ayunan pembuka

  /* ----- Tahun footer ----- */
  $('#year').textContent = new Date().getFullYear();
})();
