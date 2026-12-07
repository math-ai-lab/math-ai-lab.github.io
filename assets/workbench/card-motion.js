(() => {
  const thumb = document.querySelector('.workbench-thumb');
  if (!thumb || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    thumb.classList.add('wb-thumb-play');
    observer.disconnect();
    setTimeout(() => thumb.classList.remove('wb-thumb-play'), 3250);
  }, { threshold: .65 });
  observer.observe(thumb);
})();
