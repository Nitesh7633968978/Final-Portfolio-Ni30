document.getElementById("year").textContent = new Date().getFullYear();


const subtitles = [
  "Software Engineer ",
  "Java Developer | Web Developer",
  "Data Analyst | Backend Developer",
];
const subtitleElement = document.getElementById("hero-subtitle");
let currentSubtitleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
  const currentText = subtitles[currentSubtitleIndex];
  if (isDeleting) {
   
    subtitleElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
   
    subtitleElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

 
  if (!isDeleting && charIndex === currentText.length) {
    typingSpeed = 2000; 
    isDeleting = true;
  }
  
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    currentSubtitleIndex = (currentSubtitleIndex + 1) % subtitles.length;
    typingSpeed = 500; 
  }

  setTimeout(typeWriter, typingSpeed);
}


document.addEventListener("DOMContentLoaded", () => {
  setTimeout(typeWriter, 1500); 
});


const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});


const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDarkMode = document.body.classList.contains("dark-mode");
  const icon = darkModeToggle.querySelector("i");
  if (isDarkMode) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});


const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
      }
    }
  });
});

const animateElements = document.querySelectorAll(
  ".animated, .animated-delay-1, .animated-delay-2"
);

function checkScroll() {
  animateElements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementPosition < windowHeight - 100) {
      element.style.opacity = 1;
    }
  });
}

window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);








document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const overlay = document.getElementById('image-overlay');
    const fullImage = document.getElementById('full-image');
    const closeBtn = document.getElementById('close-btn');

  
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const imgSrc = card.querySelector('.project-image').src;
            
            fullImage.src = imgSrc;
            
            overlay.classList.remove('hidden');
        });
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target.id === 'image-overlay') {
            overlay.classList.add('hidden');
        }
    });

   
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
            overlay.classList.add('hidden');
        }
    });
});


 





