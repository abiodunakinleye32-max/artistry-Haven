const menuToggle = document.getElementById("mobile-menu");
const navlist = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
  navlist.classList.toggle("active");
});

// Hide Mobile Nav when ressizing to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navlist.classList.remove("active");
    menuToggle.classList.remove("active");
  }
});

// Hide Mobile Nav when resizing to desktop
window.addEventListener("resize", () => {
  const navbar = document.querySelector("header");
  if (window.scrollY > 0) {
    navbar.classList.add("scoll-bar");
  } else {
    navbar, classList.remove("scoll-bar");
  }
});
