
const box = document.getElementById("box");

window.addEventListener("mousemove", function (event) {
  gsap.to(box, {
    left: event.clientX,
    top: event.clientY,
    ease: "power3.out",
    duration: .5
  });
});
