// Initialize the qualitative-results carousel and small UX helpers.
document.addEventListener('DOMContentLoaded', function () {
  const gallery = document.querySelector('.comparison-gallery');
  if (gallery) {
    const controls = gallery.querySelector('.gallery-controls');
    const selectors = Array.from(controls.querySelectorAll('button[aria-controls]'));
    const status = controls.querySelector('[role="status"]');
    let currentIndex = 0;

    function showDataset(index) {
      currentIndex = (index + selectors.length) % selectors.length;
      selectors.forEach((button, i) => {
        const selected = i === currentIndex;
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      status.textContent = selectors[currentIndex].textContent + ' (' + (currentIndex + 1) + '/' + selectors.length + ')';
    }

    selectors.forEach((button, index) => {
      button.addEventListener('click', () => showDataset(index));
    });
    controls.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => showDataset(currentIndex + Number(button.dataset.step)));
    });
    controls.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showDataset(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
      selectors[currentIndex].focus();
    });
    showDataset(0);
    controls.hidden = false;
  }

  // bulma-carousel
  if (window.bulmaCarousel) {
    bulmaCarousel.attach('#results-carousel', {
      slidesToScroll: 1,
      slidesToShow: 2,
      loop: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 4000,
      pauseOnHover: true,
      breakpoints: [{ changePoint: 640, slidesToShow: 1, slidesToScroll: 1 }],
    });
  }

  // bulma-slider (if any range sliders are added later)
  if (window.bulmaSlider) {
    bulmaSlider.attach();
  }

  // Play the Baseline-vs-Ours wipe videos only while on screen (10 clips -> avoid
  // decoding them all at once). preload="none" means data loads on first play().
  var cmpVideos = document.querySelectorAll('.video-compare-container video');
  if ('IntersectionObserver' in window && cmpVideos.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.play().catch(function () {}); }
        else { e.target.pause(); }
      });
    }, { threshold: 0.25 });
    cmpVideos.forEach(function (v) { io.observe(v); });
  } else {
    cmpVideos.forEach(function (v) { v.play().catch(function () {}); });
  }
});
