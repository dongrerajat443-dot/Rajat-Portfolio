const menuBtn = document.querySelector("#menuBtn");
const navLinks = document.querySelector("#navLinks");
const navLinksItems = document.querySelectorAll(".nav-links .nav-link");

const themeBtn = document.querySelector("#themeBtn");
const typingElement = document.querySelector("#typing");

const projectsGrid = document.querySelector("#projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

const topBtn = document.querySelector("#topBtn");

const projects = [
  {
    title: "Admin Dashboard",
    file: "HTML/admindashboard.html",
    category: "CSS3",
    filter: "design",
    icon: "fa-solid fa-chart-line",
    description: "Interactive admin dashboard with modern UI components.",
  },
  {
    title: "Bank Website",
    file: "HTML/bankwebsite.html",
    category: "website",
    filter: "website",
    icon: "fa-solid fa-building-columns",
    description: "Bank website with responsive layout and clean design.",
  },
  {
    title: "User Dashboard",
    file: "HTML/dashboard.html",
    category: "javascript",
    filter: "javascript",
    icon: "fa-solid fa-gauge-high",
    description: "Dashboard layout with interactive interface.",
  },
  {
    title: "DOM Events",
    file: "HTML/DomEvents.html",
    category: "javascript",
    filter: "javascript",
    icon: "fa-solid fa-bolt",
    description: "JavaScript DOM events and interactive functionality.",
  },
  {
    title: "News Website",
    file: "HTML/news.html",
    category: "website",
    filter: "website",
    icon: "fa-solid fa-newspaper",
    description: "News website design with different news sections.",
  },
  {
    title: "Raksha Bandhan",
    file: "HTML/rakshabandhan.html",
    category: "design",
    filter: "design",
    icon: "fa-solid fa-heart",
    description: "Creative festive webpage for Raksha Bandhan.",
  },
  {
    title: "Responsive Website",
    file: "HTML/responsivewebpage.html",
    category: "website",
    filter: "website",
    icon: "fa-solid fa-mobile-screen",
    description: "Responsive webpage for different screen sizes.",
  },
  {
    title: "CSS Transform",
    file: "HTML/transform.html",
    category: "design",
    filter: "design",
    icon: "fa-solid fa-wand-magic-sparkles",
    description: "CSS transform, transition and visual effects.",
  },
];

function displayProjects(projectArray) {
  projectsGrid.innerHTML = "";

  projectArray.forEach(function (project) {
    const card = document.createElement("a");
    card.classList.add("project-card");
    card.setAttribute("href", project.file);
    card.setAttribute("target", "_self");
    card.setAttribute("title", "Open " + project.title);
    card.setAttribute("aria-label", "Open project " + project.title);

    card.innerHTML = `
            <div class="project-thumb">
                <i class="${project.icon}"></i>
            </div>

            <div class="project-info">
                <span class="project-category">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>

                <span class="project-open">
                    Open Project
                    <i class="fa-solid fa-arrow-right"></i>
                </span>
            </div>
        `;

    projectsGrid.appendChild(card);
  });
}

displayProjects(projects);

document.querySelector(".filters").addEventListener("click", function (event) {
  const button = event.target.closest(".filter-btn");

  if (!button) return;

  filterButtons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  const category = button.dataset.filter;

  if (category === "all") {
    displayProjects(projects);
    return;
  }

  const filteredProjects = projects.filter(function (project) {
    return project.filter === category;
  });

  displayProjects(filteredProjects);
});

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const icon = menuBtn.querySelector("i");

  if (navLinks.classList.contains("show")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

navLinksItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");

    const icon = menuBtn.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");

  const icon = themeBtn.querySelector("i");

  if (document.body.classList.contains("light-theme")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});

const roles = [
  "Developer",
  "JavaScript Developer",
  "Python Developer",
  "Full Stack Developer",
];

let roleIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeAnimation() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingElement.textContent = currentRole.substring(0, letterIndex + 1);

    letterIndex++;

    if (letterIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeAnimation, 1200);
      return;
    }
  } else {
    typingElement.textContent = currentRole.substring(0, letterIndex - 1);

    letterIndex--;

    if (letterIndex === 0) {
      isDeleting = false;
      roleIndex++;

      if (roleIndex === roles.length) {
        roleIndex = 0;
      }
    }
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(typeAnimation, speed);
}

typeAnimation();

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }

  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach(function (element) {
    const elementPosition = element.getBoundingClientRect().top;

    if (elementPosition < window.innerHeight - 100) {
      element.classList.add("visible");
    }
  });
});

topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "#ef4444";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email.";
    formMessage.style.color = "#ef4444";
    return;
  }

  formMessage.textContent = "Opening your email application...";
  formMessage.style.color = "#22c55e";

  const mailBody =
    "Name: " + name + "\n" + "Email: " + email + "\n\n" + "Message: " + message;

  const mailURL =
    "mailto:dongrerajat443@gmail.com" +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(mailBody);

  window.location.href = mailURL;
});

document.querySelector("#year").textContent = new Date().getFullYear();

window.addEventListener("load", function () {
  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach(function (element) {
    const position = element.getBoundingClientRect().top;

    if (position < window.innerHeight) {
      element.classList.add("visible");
    }
  });
});

const pageSections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
  let currentSection = "";

  pageSections.forEach(function (section) {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinksItems.forEach(function (link) {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});
