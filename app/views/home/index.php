    <!-- Hero Section -->
    <section class="hero">

        <!-- SLIDER BARU -->
        <div class="hero-slider">
            <div class="hero-slide slide-1"></div>
            <div class="hero-slide slide-2"></div>
            <div class="hero-slide slide-3"></div>
            <div class="hero-slide slide-4"></div>
            <div class="hero-slide slide-5"></div>

            <div class="hero-dots">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>

        <!-- SHAPES (BIAR TETAP ESTETIK) -->
        <div class="hero-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
        </div>
        
        <!-- CONTENT (TIDAK DIUBAH) -->
        <div class="hero-content">
            <span class="hero-tagline">Buka Pengalaman Baru</span>
            <h1>Jelajahi Mahakam <br><span class="text-gradient">Tanpa Batas</span></h1>
            <p class="hero-subtitle">Rasakan Pengalaman Baru Dengan Adrenalin di Atas Sungai Mahakam Dengan Armada Jet Ski Premium Kami.</p>
            <div class="hero-buttons">
                <a href="<?= BASEURL; ?>/catalog" class="btn btn-primary btn-lg">Sewa Sekarang</a>
                <a href="<?= BASEURL; ?>/about" class="btn btn-outline btn-lg">Pelajari Lebih Lanjut</a>
            </div>
        </div>

        <!-- SCROLL INDICATOR -->
        <div class="scroll-indicator">
            <div class="mouse">
                <div class="wheel"></div>
            </div>
            <div class="arrows">
                <span></span>
                <span></span>
            </div>
        </div>
    </section>



    <!-- Weather Section -->
    <section class="weather-forecast" id="weather">
        <div class="container">
            <div class="weather-card">
                <div class="weather-info">
                    <div class="weather-main">
                        <h2 class="section-title">Kondisi Cuaca <span class="text-primary">Samarinda</span></h2>
                        <div id="weather-display" class="weather-loading">
                            <div class="loader"></div>
                            <p>Memuat prakiraan cuaca...</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Information Section -->
    <section class="info-features">
        <div class="container">
            <div class="section-header">
                <span class="h2-tagline">Informasi Penting</span>
                <h2>Persiapan Sebelum Bermain</h2>
                <p class="page-subtitle">Pahami panduan keselamatan dan cara pemesanan sebelum melakukan petualangan bersama Jetski Mahakam.</p>
            </div>
            <div class="info-grid">
                <div class="info-card" onclick="openImagePreview('<?= BASEURL; ?>/img/info/safety.png')">
                    <img src="<?= BASEURL; ?>/img/info/safety.png" alt="Safety Briefing">
                </div>
                <div class="info-card" onclick="openImagePreview('<?= BASEURL; ?>/img/info/lifejacket.png')">
                    <img src="<?= BASEURL; ?>/img/info/lifejacket.png" alt="Life Jacket">
                </div>
                <div class="info-card" onclick="openImagePreview('<?= BASEURL; ?>/img/info/tutorial.png')">
                    <img src="<?= BASEURL; ?>/img/info/tutorial.png" alt="Tutorial Pemesanan">
                </div>
            </div>
        </div>
    </section>

    <div class="image-preview-modal" id="imagePreviewModal" onclick="closeImagePreview()">
        <button class="image-preview-close" type="button" onclick="event.stopPropagation(); closeImagePreview();">×</button>
        <img id="imagePreviewSrc" src="" alt="Preview Gambar" onclick="event.stopPropagation();">
    </div>

    <!-- CTA Section -->
    <section class="cta">
        <div class="cta-content container">
            <div class="cta-text">
                <h2>Siap Mengacu <span class="text-primary">Adrenalin?</span></h2>
                <p>Bergabunglah dengan ratusan pelanggan yang telah merasakan serunya menjelajahi Mahakam bersama kami.</p>
            </div>
            <div class="cta-actions">
                <a href="<?= BASEURL; ?>/catalog" class="btn btn-primary btn-lg">Pesan Unit Sekarang</a>
                <a href="https://wa.me/628123456789" class="btn btn-outline btn-lg">Kontak Admin</a>
            </div>
        </div>
    </section>
