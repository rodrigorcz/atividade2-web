// carregar footer parcial e injetar no dom
fetch('/footer.html')
  .then(r => r.text())
  .then(html => {
    const spot = document.getElementById('site-footer');
    if(spot) spot.innerHTML = html;
  })
  .catch(() => {});
