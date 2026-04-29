<!-- Footer -->
<footer class="footer">
    <div class="container">
        <div class="footer-grid footer-grid-with-map">
            <div class="footer-col">
                <div class="footer-logo">
                    <span>Jetski Mahakam</span>
                </div>
                <p>Penyewaan Jet Ski Terbaik di Samarinda.</p>
            </div>

            <div class="footer-col">
                <h3>Navigasi</h3>
                <a href="<?= BASEURL; ?>">Beranda</a>
                <a href="<?= BASEURL; ?>/about">Tentang Kami</a>
                <a href="<?= BASEURL; ?>/catalog">Katalog</a>
                <a href="<?= BASEURL; ?>/gallery">Galeri</a>
            </div>

            <div class="footer-col">
                <h3>Kontak</h3>
                <p>Jl. Tepi Sungai Mahakam No. 123</p>
                <p>Samarinda, Kalimantan Timur</p>
                <p>Telepon: +62 812-3456-7890</p>
                <p>Email: info@jetskimahakam.com</p>
            </div>

            <div class="footer-col footer-map-col">
                <h3>Lokasi</h3>
                <div class="footer-map">
                    <iframe
                        src="https://www.google.com/maps?q=-0.502106,117.153709&output=embed"
                        loading="lazy"
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; <?= date("Y"); ?> Jetski Mahakam. All rights reserved.</p>
        </div>
    </div>
</footer>

<script src="<?= BASEURL; ?>/js/app.js?v=<?= time(); ?>"></script>
<?php if (isset($data['extra_scripts'])) : ?>
    <?php foreach ($data['extra_scripts'] as $script) : ?>
        <script src="<?= BASEURL; ?>/js/<?= $script; ?>"></script>
    <?php endforeach; ?>
<?php endif; ?>
</body>
</html>