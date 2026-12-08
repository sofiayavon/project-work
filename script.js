// Tab switching
const buttons = document.querySelectorAll('.nav__btn');
const views = document.querySelectorAll('.view');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('is-active'));
    views.forEach(v => v.classList.remove('is-active'));
    btn.classList.add('is-active');
    document.getElementById(btn.dataset.target).classList.add('is-active');
  });
});

// Photo placeholders: show the image if it loads, otherwise the placeholder
document.querySelectorAll('.frame').forEach(frame => {
  const img = frame.querySelector('img');
  if (!img) return;
  const ok  = () => frame.classList.add('has-image');
  const bad = () => frame.classList.add('no-image');
  if (img.complete) { img.naturalWidth ? ok() : bad(); }
  else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
});
