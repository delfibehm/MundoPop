document.addEventListener("DOMContentLoaded", function () {
    let slideIndex = 0;
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            dots[i].classList.remove("active");
        });

        slides[index].classList.add("active");
        dots[index].classList.add("active");
        slideIndex = index;
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    }

    // Iniciar carrusel
    showSlide(slideIndex);

    // Rotación automática cada 5 segundos
    let slideInterval = setInterval(nextSlide, 5000);

    // Activar navegación por dots
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            showSlide(i);
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    });
});


  function abrirLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const titulo = document.getElementById('lightbox-obra');
    const autor = document.getElementById('lightbox-autor');

    if (!lightbox || !img || !titulo || !autor) {
      console.error("Elementos del lightbox no encontrados");
      return;
    }

    img.src = element.src;
    img.alt = element.alt;
    titulo.textContent = element.dataset.obra;
    autor.textContent = `Autor: ${element.dataset.autor}`;
    lightbox.style.display = 'flex';
  }

  function cerrarLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
      lightbox.style.display = 'none';
    }
  }


