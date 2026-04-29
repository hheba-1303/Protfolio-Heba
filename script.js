const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const toggleIcon = themeToggle.querySelector("i");
const toggleText = themeToggle.querySelector("span");

const applyTheme = (theme) => {
  const isLight = theme === "light";
  body.classList.toggle("light-mode", isLight);
  toggleIcon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
  toggleText.textContent = isLight ? "Light" : "Dark";
};

const savedTheme = localStorage.getItem("theme-mode");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = body.classList.contains("light-mode") ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("theme-mode", nextTheme);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((section) => {
  observer.observe(section);
});

document.querySelectorAll(".nav-links a").forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
