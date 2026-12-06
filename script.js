// Mobile navigation
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");
const menuIcon = document.getElementById("menuIcon");

menuButton.addEventListener("click", () => {
  const isOpen = !navMenu.classList.contains("hidden");
  navMenu.classList.toggle("hidden");
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuIcon.textContent = isOpen ? "☰" : "✕";
});

// Close the mobile menu after selecting a section.
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      navMenu.classList.add("hidden");
      menuButton.setAttribute("aria-expanded", "false");
      menuIcon.textContent = "☰";
    }
  });
});

// Update the copyright year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// The form uses the visitor's email application; no backend is connected.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const notice = document.getElementById("formNotice");

  if (!name || !email || !subject || !message) {
    notice.textContent = "Please complete all fields.";
    notice.classList.add("text-accent");
    return;
  }

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:chandikagihan2@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  notice.textContent = "Opening your email application...";
  window.location.href = mailto;
});
