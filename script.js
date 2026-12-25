
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('show');
    });
}

// Transisi ketika pindah halaman
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
        const tujuan = this.getAttribute('href');

        if (
            tujuan &&
            tujuan.endsWith('.html') &&
            !this.target
        ) {
            e.preventDefault();

            const halaman = document.querySelector('.page');

            if (halaman) {
                halaman.classList.add('leaving');
            }

            setTimeout(() => {
                window.location.href = tujuan;
            }, 300);
        }
    });
});

// Tahun otomatis
const tahun = document.querySelector('#tahun');

if (tahun) {
    tahun.textContent = new Date().getFullYear();
}
