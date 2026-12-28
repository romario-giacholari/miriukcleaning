document.addEventListener('DOMContentLoaded', function () {
  const galleries = document.querySelectorAll('.gallery');

  galleries.forEach(function (gallery) {
    const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
    const dots = Array.from(gallery.querySelectorAll('.gallery-dot'));
    const previousButton = gallery.querySelector('[data-gallery-previous]');
    const nextButton = gallery.querySelector('[data-gallery-next]');
    const counter = gallery.querySelector('.gallery-count');
    const lightbox = gallery.querySelector('.gallery-lightbox');
    const lightboxImage = gallery.querySelector('.gallery-lightbox-image');
    const lightboxCloseButton = gallery.querySelector('.gallery-lightbox-close');

    if (slides.length === 0 || dots.length !== slides.length || !previousButton || !nextButton || !counter || !lightbox || !lightboxImage || !lightboxCloseButton) {
      return;
    }

    let currentIndex = 0;

    function showSlide(index) {
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.hidden = slideIndex !== currentIndex;
        dots[slideIndex].setAttribute('aria-current', String(slideIndex === currentIndex));
      });
      counter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    }

    previousButton.addEventListener('click', function () {
      showSlide(currentIndex - 1);
    });

    nextButton.addEventListener('click', function () {
      showSlide(currentIndex + 1);
    });

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        showSlide(index);
      });
    });

    slides.forEach(function (slide) {
      const imageButton = slide.querySelector('.gallery-image-button');
      const image = slide.querySelector('.gallery-image');

      if (!imageButton || !image) {
        return;
      }

      imageButton.addEventListener('click', function () {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
      });
    });

    lightboxCloseButton.addEventListener('click', function () {
      lightbox.close();
    });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener('cancel', function (event) {
      event.preventDefault();
      lightbox.close();
    });

    gallery.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(currentIndex + 1);
      }
    });

    showSlide(currentIndex);
  });
});
