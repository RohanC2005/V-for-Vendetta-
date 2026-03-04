// Fade in on load
window.addEventListener("load", function () {
  document.body.style.opacity = "1";
});

// Smooth click fade-out
document.querySelectorAll(".choice").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    let target = this.href;
    document.body.style.opacity = "0";
    setTimeout(() => {
      window.location.href = target;
    }, 500);
  });
});
