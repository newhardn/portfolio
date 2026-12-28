// Plays YouTube videos in place when clicked. Without this file they open on YouTube.
document.querySelectorAll('a.yt').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.id + '?autoplay=1';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.title = a.getAttribute('aria-label');
  a.replaceWith(f);
}));
