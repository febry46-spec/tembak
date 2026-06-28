// Fungsi ketika target ditembak
function dorr(event) {
    // 1. Ambil koordinat klik untuk membuat efek ledakan warna-warni
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX;
    const clickY = event.clientY;

    // Buat 30 partikel warna-warni saat ditembak
    for (let i = 0; i < 30; i++) {
        createParticle(clickX, clickY);
    }

    // 2. Beri jeda sedikit agar efek ledakan kelihatan, lalu ganti tampilan
    setTimeout(() => {
        document.getElementById('game-stage').classList.add('hidden');
        
        const loveStage = document.getElementById('love-stage');
        loveStage.classList.remove('hidden');
        loveStage.style.animation = 'pulse 0.5s ease-out';
    }, 300);
}

// Fungsi membuat partikel warna-warni (Confetti Ledakan)
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    document.body.appendChild(particle);

    // Ukuran acak
    const size = Math.random() * 12 + 6;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Warna cerah acak
    const colors = ['#ff007f', '#00f3ff', '#ffee00', '#00ff66', '#ff00ff'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    // Posisi awal pas di target tembakan
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    // Jarak arah ledakan acak menggunakan CSS Variabel
    const destinationX = (Math.random() - 0.5) * 300;
    const destinationY = (Math.random() - 0.5) * 300;
    particle.style.setProperty('--x', `${destinationX}px`);
    particle.style.setProperty('--y', `${destinationY}px`);

    // Hapus elemen partikel setelah animasi selesai agar web tidak lemot
    particle.addEventListener('animationend', () => {
        particle.remove();
    });
}

// Fungsi tombol 'Enggak' kabur/menghindar secara responsif
function lari(tombol) {
    // Memberikan batas agar tombol tidak kabur keluar dari layar browser
    const padding = 60;
    const maxX = window.innerWidth - tombol.clientWidth - padding;
    const maxY = window.innerHeight - tombol.clientHeight - padding;

    // Koordinat acak baru yang aman
    const acakX = Math.max(padding, Math.floor(Math.random() * maxX));
    const acakY = Math.max(padding, Math.floor(Math.random() * maxY));

    tombol.style.position = 'fixed';
    tombol.style.left = `${acakX}px`;
    tombol.style.top = `${acakY}px`;
}

// Fungsi ketika dia mengklik tombol 'Mau!'
function terima() {
    alert('Yeaaay! 🥰💖 Makasih banyak ya udah diterima! Tolong screenshot layar ini terus kirim ke WhatsApp aku sekarang juga ya! febri');
}