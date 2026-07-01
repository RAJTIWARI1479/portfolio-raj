// ===== TYPING EFFECT =====
const text = "MERN Stack Developer | Full Stack Engineer";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typed").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// ===== PARTICLES =====
particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#00ffe5" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    line_linked: {
      enable: true,
      color: "#ff3cac"
    },
    move: {
      enable: true,
      speed: 2
    }
  }
});