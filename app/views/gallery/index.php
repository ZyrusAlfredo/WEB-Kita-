<?php
$data = $data ?? [];
?>

<!-- Main Content -->
<main class="page-content gallery-page">
    <div class="container">
        <div class="page-header gallery-header">
            <h1 class="page-title">Galeri & Dokumentasi</h1>
            <p class="page-subtitle">Lihat momen seru dan pengalaman bersama Jetski Mahakam.</p>
        </div>
        <div class="gallery-grid-modern" id="galleryGrid">
            <?php foreach (($data['gallery'] ?? []) as $item) : ?>
                <div class="gallery-card" onclick="openImagePreview('<?= BASEURL; ?>/img/gallery/<?= $item['image_url']; ?>')">
                    <img 
                        src="<?= BASEURL; ?>/img/gallery/<?= $item['image_url']; ?>" 
                        alt="Galeri Jetski Mahakam" 
                        class="gallery-image-modern"
                        onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'"
                    >
                    <div class="gallery-card-overlay">
                        <p class="gallery-date-modern">
                            <i class="bi bi-calendar-event"></i>
                            <?= date('d M Y', strtotime($item['upload_date'])); ?>
                        </p>

                        <span class="gallery-view-icon">
                            <i class="bi bi-arrows-fullscreen"></i>
                        </span>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
        <div class="image-preview-modal" id="imagePreviewModal" onclick="closeImagePreview()">
            <button class="image-preview-close" type="button" onclick="event.stopPropagation(); closeImagePreview();">×</button>
            <img id="imagePreviewSrc" src="" alt="Preview Gambar" onclick="event.stopPropagation();">
        </div>
    </div>
</main>