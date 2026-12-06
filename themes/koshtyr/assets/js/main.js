
function telescope_expand(e) {
  const ts = e.target
  const inner = ts.querySelector('.inner')
  if(inner) {
    ts.innerHTML = inner.innerHTML
  }
  ts.classList.remove('telescope')  
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".telescope").forEach((ts) => {
    ts.addEventListener('click', telescope_expand)
  })
});
