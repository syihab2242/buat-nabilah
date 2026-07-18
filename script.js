const pages = document.querySelectorAll('.page');
const music = document.getElementById('bg-music');
let hasPlayed = false;

// Mengatur tumpukan kedalaman halaman (Z-Index) awal buku
function initAlbum() {
    pages.forEach((page, index) => {
        page.style.zIndex = pages.length - index;
    });
}

pages.forEach((page, index) => {
    page.addEventListener('click', () => {
        
        // Putar audio otomatis pada ketukan layar pertama pengguna
        if (!hasPlayed) {
            music.play().catch(error => {
                console.log("Musik memerlukan interaksi klik untuk aktif.");
            });
            hasPlayed = true;
        }

        // Logika membalik halaman
        if (!page.classList.contains('flipped')) {
            page.classList.add('flipped');
            // Menyesuaikan urutan tumpukan saat halaman terbuka ke kiri
            setTimeout(() => {
                page.style.zIndex = index + 1;
            }, 300);
        } else {
            page.classList.remove('flipped');
            // Mengembalikan urutan tumpukan saat halaman ditutup kembali ke kanan
            setTimeout(() => {
                page.style.zIndex = pages.length - index;
            }, 300);
        }
    });
});

// Jalankan tumpukan halaman saat file dimuat
initAlbum();