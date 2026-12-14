(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰';
    }));
  }
  document.querySelectorAll('[data-wa-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const lines = [
        'Halo Nanda Teknik, saya ingin konsultasi layanan.',
        '',
        `Nama: ${data.get('name') || '-'}`,
        `WhatsApp: ${data.get('phone') || '-'}`,
        `Layanan: ${data.get('service') || '-'}`,
        `Lokasi: ${data.get('location') || '-'}`,
        `Jumlah unit/titik: ${data.get('quantity') || 'Belum ditentukan'}`,
        `Preferensi jadwal: ${data.get('date') || 'Fleksibel'}`,
        `Detail kebutuhan: ${data.get('details') || '-'}`,
        '',
        'Mohon informasi tindak lanjut dan estimasi setelah pengecekan kebutuhan. Terima kasih.'
      ];
      const url = `https://wa.me/6282331201148?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
