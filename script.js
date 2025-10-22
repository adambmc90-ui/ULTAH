document.addEventListener('DOMContentLoaded', function () {
    // --- Inisialisasi Variabel Global ---
    let slideIndex = 1;
    let carouselInterval = null;
    // Variabel cropper dan upload sudah tidak diperlukan

    // --- Ambil Elemen dari DOM ---
    const glitterContainer = document.getElementById('glitter-container');
    const audioPlayer = document.getElementById('audio-player');
    // const carouselWrapper = document.getElementById('carousel-wrapper'); // Tidak perlu lagi
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const loveTimerElement = document.getElementById('love-timer');
    const letterModal = document.getElementById('letterModal');
    const messageBtn = document.getElementById('message-button');
    const letterCloseBtn = document.querySelector('#letterModal .close-button');
    
    // Ambil semua slide yang sudah ada di HTML
    const slides = document.getElementsByClassName("carousel-slide");

    // --- Logika Efek Glitter (Tidak Berubah) ---
    for (let i = 0; i < 50; i++) {
        const glitter = document.createElement('div');
        glitter.classList.add('glitter', 'love');
        glitter.style.left = `${Math.random() * 100}vw`;
        glitter.style.animationDuration = `${Math.random() * 5 + 5}s`;
        glitter.style.animationDelay = `${Math.random() * 5}s`;
        glitter.style.width = `${Math.random() * 5 + 2}px`;
        glitter.style.height = glitter.style.width;
        glitterContainer.appendChild(glitter);
    }

    // --- Logika Tombol Settings & Upload (SEMUA DIHAPUS) ---
    // ...
    // ... (Semua kode 'settingsBtn', 'musicInput', 'imageInput', 'cropper' dihapus) ...
    // ...

    // --- Logika CAROUSEL (Disederhanakan) ---

    function startCarousel() {
        clearInterval(carouselInterval);
        carouselInterval = setInterval(() => showSlides(slideIndex + 1), 5000);
    }

    function showSlides(n) {
        if (slides.length === 0) return; // Keluar jika tidak ada slide
        
        slideIndex = n > slides.length ? 1 : (n < 1 ? slides.length : n);
        
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex - 1].style.display = "block";
    }

    prevBtn.addEventListener('click', () => { showSlides(slideIndex - 1); startCarousel(); });
    nextBtn.addEventListener('click', () => { showSlides(slideIndex + 1); startCarousel(); });
    
    // --- INISIALISASI CAROUSEL ---
    // Cek apakah ada slide di dalam HTML
    if (slides.length > 0) {
        prevBtn.style.display = 'block'; // Tampilkan tombol
        nextBtn.style.display = 'block'; // Tampilkan tombol
        showSlides(1);     // Tampilkan slide pertama
        startCarousel(); // Mulai auto-play
    }

    // --- Logika Timer Cinta (Tidak Berubah) ---
    const startDate = new Date('2024-11-12T00:00:00');
    function updateLoveTimer() {
        const diff = new Date() - startDate;
        const years = Math.floor(diff / 31556952000);
        const days = Math.floor((diff % 31556952000) / 8640000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        loveTimerElement.innerHTML = `${years} Tahun, ${days} Hari, ${hours} Jam, ${minutes} Menit, ${seconds} Detik`;
    }
    setInterval(updateLoveTimer, 1000);
    updateLoveTimer();

    // --- Logika Modal Surat (Tidak Berubah) ---
    messageBtn.onclick = () => {
        letterModal.style.display = "block";
        // Cek apakah ada lagu dan apakah sedang di-pause, jika iya, mainkan
        if (audioPlayer.src && audioPlayer.readyState >= 2 && audioPlayer.paused) {
            audioPlayer.play();
        }
    };

    function closeLetterModal() {
        letterModal.style.display = "none";
    }

    letterCloseBtn.onclick = closeLetterModal;

    window.onclick = (event) => {
        if (event.target == letterModal) {
            closeLetterModal();
        }
    }
});