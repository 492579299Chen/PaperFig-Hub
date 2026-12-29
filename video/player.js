(() => {
  const cover = document.getElementById('watch-film');
  const movie = document.querySelector('#video video');
  if (!movie?.canPlayType('video/mp4')) return;

  function showCover() {
    movie.hidden = true;
    cover.hidden = false;
    if (document.activeElement === movie) cover.focus({ preventScroll: true });
  }

  cover.addEventListener('click', event => {
    if (movie.error || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // The first explicit play gesture starts the transfer, including on mobile.
    if (!movie.hasAttribute('src')) movie.src = cover.href;
    cover.hidden = true;
    movie.hidden = false;
    movie.focus({ preventScroll: true });
    movie.play().catch(() => {
      // Keep native controls if playback needs another gesture.
      if (movie.error) showCover();
    });
  });
  movie.addEventListener('ended', showCover);
  // After an error, the next click follows the MP4 link directly.
  movie.addEventListener('error', showCover);
})();
