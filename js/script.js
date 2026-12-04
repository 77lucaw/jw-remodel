document.addEventListener("DOMContentLoaded", function () {
  // HERO TEXT ROTATION
  const subtitle = document.getElementById("subtitle");
  const cta = document.getElementById("cta");

  const messages = [
    "Built To Last",
    "Quality Work You Can Trust",
    "Serving West Seattle"
  ];

  let index = 0;

  function updateText() {
    if (subtitle) {
      subtitle.textContent = messages[index];
      index = (index + 1) % messages.length;
    }
  }

  updateText();
  setInterval(updateText, 4000);

  // CTA BUTTON TEXT
  if (cta) {
    cta.textContent = "Get a Free Quote";
    cta.href = "contact.html";
  }

  // FADE-IN ANIMATION FOR CARDS
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  cards.forEach(card => observer.observe(card));

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const images = document.querySelectorAll(".gallery img");
const closeBtn = document.querySelector(".close");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

let currentIndex = 0;

// Open image
images.forEach((img, index) => {
  img.onclick = () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
    currentIndex = index;
  };
});

// Close
closeBtn.onclick = () => modal.style.display = "none";
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Next image
function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  modalImg.src = images[currentIndex].src;
}

// Previous image
function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  modalImg.src = images[currentIndex].src;
}

rightArrow.onclick = showNext;
leftArrow.onclick = showPrev;

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (modal.style.display === "flex") {
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") modal.style.display = "none";
  }
});

});


// Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuToggle && navigation) {

  function closeMenu() {
    navigation.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}



// Automatically highlight the current navigation page

function highlightCurrentPage() {
  const currentPath = window.location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  const currentFile = currentPath.split("/").pop() || "index.html";

  const navigationLinks = document.querySelectorAll(".header nav a");

  navigationLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname
      .replace(/\/+$/, "")
      .toLowerCase();

    const linkFile = linkPath.split("/").pop() || "index.html";

    if (linkFile === currentFile) {
      link.classList.add("active-page");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active-page");
      link.removeAttribute("aria-current");
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", highlightCurrentPage);
} else {
  highlightCurrentPage();
}
