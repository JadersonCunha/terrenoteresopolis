document.addEventListener('DOMContentLoaded', () => {
    const imageList = [
        'img_3.jpeg',
        'img_1.jpeg',
        'img_2.jpeg',
        'localização.jpeg',
        'localização_2.jpeg',
        'Map.jpeg'
    ];

    let currentIndex = 0;

    const track = document.getElementById('carouselTrack');
    const thumbs = document.querySelectorAll('.thumb');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const zoomableImages = document.querySelectorAll('.zoomable');

    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    function updateCarousel(index) {
        if (index < 0) {
            currentIndex = imageList.length - 1;
        } else if (index >= imageList.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === currentIndex);
        });
    }

    prevBtn.addEventListener('click', () => updateCarousel(currentIndex - 1));
    nextBtn.addEventListener('click', () => updateCarousel(currentIndex + 1));

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            updateCarousel(index);
        });
    });

    function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = imageList[currentIndex];
        lightboxModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function changeLightboxImage(direction) {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = imageList.length - 1;
        if (currentIndex >= imageList.length) currentIndex = 0;
        lightboxImg.src = imageList[currentIndex];
        updateCarousel(currentIndex);
    }

    zoomableImages.forEach((img, index) => {
        img.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        changeLightboxImage(-1);
    });
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        changeLightboxImage(1);
    });

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (lightboxModal.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') changeLightboxImage(-1);
            if (e.key === 'ArrowRight') changeLightboxImage(1);
        }
    });

    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});