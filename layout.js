// smooth reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// cursor
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

window.addEventListener("mousemove", e => {
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
  ring.style.left = e.clientX - 15 + "px";
  ring.style.top = e.clientY - 15 + "px";
});

// contact form
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("status").innerText =
    "Message sent successfully 🚀";
});

document.getElementById('themeToggle').onclick = () => {
  document.body.classList.toggle('light');
};

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  document.getElementById('progress').style.width =
    (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
});

const testimonials = [
  { text: "Clean design & smooth experience.", author: "Client A" },
  { text: "Professional and responsive.", author: "Client B" },
  { text: "High-quality frontend work.", author: "Client C" }
];

let i = 0;
setInterval(() => {
  i = (i + 1) % testimonials.length;
  quote.textContent = testimonials[i].text;
  author.textContent = "— " + testimonials[i].author;
}, 3000);

const hero = document.querySelector('.hero-inner');
const bg = document.querySelector('.hero-bg');

document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  hero.style.transform = `translate(${x}px, ${y}px)`;
  bg.style.transform = `translate(${-x}px, ${-y}px)`;
});

document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0)';
  });
});

window.addEventListener('load', () => {
  document.querySelector('.hero-inner').classList.add('show');
});

// Toggle hamburger menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navbar ul');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Shadow effect saat scroll (optional, navbar tetap glass + gradient)
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 50){
    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
  }
});

