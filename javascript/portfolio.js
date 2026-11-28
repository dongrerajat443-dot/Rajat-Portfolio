/*==================================================
   RAJAT DONGRE PORTFOLIO
   HTML + CSS + VANILLA JAVASCRIPT
================================================== */

/* ==================================================
   1. SELECT HTML ELEMENTS
================================================== */

const menuBtn =document.querySelector("#menuBtn");
const navLinks =document.querySelector("#navLinks");
const navLinksItems =document.querySelectorAll(".nav-links");

const themeBtn =document.querySelector("#themeBtn");
const typingElement =document.querySelector("#typing");

const projectsGrid =document.querySelector("#projectsGrid");
const filterButtons =document.querySelectorAll(".filter-btn");

const contactForm = document.querySelector("#contactForm");
const fromMessage = document.querySelector("#formMessage");

const topBtn = document.querySelector("#topBtn");

/* ==================================================
   2. PROJECT DATA
================================================== */
const projects =[
    {
    title:"Admin Dashboard",
    file:"admindashboard.html",
    category:"CSS3",
    icon:"fa-solid fa-chart-line",
    description:"Interactive admin dashboard with mordern UL components."
    },

    {
    title:"Bank Website",
    file:"bankwebsite.html",
    category:"website",
    icon:"fa-solid fa-building-columns",
    description:"Bank website with responsive layout and clean design."
    },
    
     {
    title:"User Dashboard",
    file:"dashboard.html",
    category:"javascript",
    icon:"fa-solid fa-gauge-high",
    description:"Dashboard layout with interactive interface."
    },

     {
    title:"DOM Evenets",
    file:"DomEvents.html",
    category:"javascript",
    icon:"fa-solid fa-bolt",
    description:"JavaScript DOM events and interactive functionality."
    },

     {
    title:"News Website",
    file:"news.html",
    category:"website",
    icon:"fa-solid fa-newspaper",
    description:"News website design with different news sections."
    },

     {
    title:"Raksha Bandhan",
    file:"rakshabandhan.html",
    category:"design",
    icon:"fa-solid fa-heart",
    description:"Creative festive webpage for Raksha Bandhan."
    },

     {
    title:"Responsive Website",
    file:"responsivewebpage.html",
    category:"website",
    icon:"fa-solid fa-mobile-screen",
    description:"Responsive webpage for different screen sizes."
    },

     {
    title:"CSS Transform",
    file:"transform.html",
    category:"design",
    icon:"fa-solid fa-wand-magic-sparkles",
    description:"CSS transform, transition and visual effects."
    },
];


/* ==================================================
   3. DISPLAY PROJECT CARDS
================================================== */
function displayProjects(projectArray) {

    // Clear previous cards
    projectsGrid.innerHTML = "";

    projectArray.forEach(function(project) {

        // Create anchor tag
        const card = document.createElement("a");

        // Add CSS class
        card.classList.add("project-card");

        card.setAttribute("href", project.file);

        // Open in same tab
        card.setAttribute("target", "_self");

        // Add title
        card.setAttribute("title", "Open " + project.title);

        // Add accessibility label
        card.setAttribute("aria-label", "Open project " + project.title);

        // Create card content
        card.innerHTML = `

            <div class="project-thumb">
                <i class="${project.icon}"></i>
            </div>

            <div class="project-info">

                <span class="project-category">
                    ${project.category}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <span class="project-open">
                    Open Project
                    <i class="fa-solid fa-arrow-right"></i>
                </span>

            </div>

        `;

        // Add card to project container
        projectsGrid.appendChild(card);

    });

}

// Load projects immediately
displayProjects(projects);


/* ==================================================
   4. PROJECT FILTER
   JavaScript DOM EVENT: CLICK
================================================== */

// Event delegation
document.querySelector(".filters").addEventListener("click",function(event){

   // Find clicked filter button
   const button =event.target.closest(".filter-btn");

   // if click is not on button, stop
   if (!button)return;

   // Remove active class from all buttons
   filterButtons.forEach(function(btn){
      btn.classList.remove("active");      
   });

       // Add active class to clicked button
       button.classList.add("active");

           // Get category from data-filter
         const category = button.dataset.filter;

         //   Show all Projects
         if(category === "all"){
            displayProjects(projects);

            return;
         }

         // Filter Projects
         const filterdProjects = project.filter(function(project){
            return project.category === "category";
         });

         // Display filtered data
         displayProjects(filterdProjects); 
});


/* ==================================================
   5. MOBILE MENU
   JavaScript DOM EVENT: CLICK
================================================== */
menuBtn.addEventListener("click",function(){

    // Toggle Menu
    navLinks.classList.toggle("show");

    // Get menu icon
    const icon = menuBtn.querySelector("i");

    // Change icon
    if(navLinks.classList.contains("show")){

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }else{
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }
});

// Close menu when clicking navigation links
navLinksItems.forEach(function(link){

    link.addEventListener("click",function(){

        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

/* ==================================================
   6. DARK / LIGHT THEME
   JavaScript DOM EVENT: CLICK
================================================== */

themeBtn.addEventListener("click",function(){

    // Toggle theme class
    document.body.classList.toggle("light-theme");

    // Select icon
    const icon = themeBtn.querySelector("i");

    // Change icon based on theme
    if (document.body.classList.contains("light-theme")){

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun")
    }else {

        icon.classList.remove("fa-sun")
        icon.classList.add("fa-moon")
    }
});

/* ==================================================
   7. TYPING ANIMATION
   setTimeout + textContent
================================================== */

const roles = [
    "Developer",
    "JavaScript Developer",
    "Python Developer",
    "Full Stack Developer"
];

let roleIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeAnimation() {

    const currentRole = roles[roleIndex];

    // Typing text
    if (isDeleting === false) {

        typingElement.textContent =
            currentRole.substring(0, letterIndex + 1);

        letterIndex++;

        // Stop after completing word
        if (letterIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeAnimation, 1200);

            return;
        }

    } else {

        // Delete text
        typingElement.textContent =
            currentRole.substring(0, letterIndex - 1);

        letterIndex--;

        // Move to next word
        if (letterIndex === 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }

        }

    }

    // Typing and deleting speed
    const speed = isDeleting ? 50 : 100;

    setTimeout(typeAnimation, speed);

}

// Start typing animation
typeAnimation();

/* ==================================================
   8. SCROLL EVENT
   Reveal animation + top button
================================================== */

window.addEventListener("scroll",function(){

    // Back to top button
    if(window.scrollY > 300){

        topBtn.classList.add("show");
    }else{

        topBtn.classList.remove("show");

    }

    // Reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    revealElements.forEach(function(element){

        const elementPosition =
        
            element.getBoundingClientRect().top;

            if(elementPosition < window.innerHeight - 100){

                element.classList.add("visible");

            }
    });
});

/* ==================================================
   9. BACK TO TOP
   JavaScript DOM EVENT: CLICK
================================================== */

topBtn.addEventListener("click", function() {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/* ==================================================
   10. CONTACT FORM
   JavaScript DOM EVENT: SUBMIT
================================================== */

contactForm.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Get input values
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    // Check empty fields
    if (!name || !email || !subject || !message) {

        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "#ef4444";

        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email.";
        formMessage.style.color = "#ef4444";

        return;
    }

    // Show success message
    formMessage.textContent = "Opening your email application...";
    formMessage.style.color = "#22c55e";

    // Prepare email content
    const mailBody =
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message: " + message;

    // Create mailto URL
    const mailURL =
        "mailto:dongrerajat443@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(mailBody);

    // Open email application
    window.location.href = mailURL;

});

/* ==================================================
   11. DYNAMIC COPYRIGHT YEAR
================================================== */

document.querySelector("#year").textContent =
    new Date().getFullYear();

/* ==================================================
   12. REVEAL ON PAGE LOAD
================================================== */

window.addEventListener("load", function() {

    const revealElements = document.querySelectorAll(".reveal");

    revealElements.forEach(function(element) {

        const position = element.getBoundingClientRect().top;

        if (position < window.innerHeight) {

            element.classList.add("visible");

        }

    });

});

/* ==================================================
   13. ACTIVE NAVIGATION LINK
================================================== */

const pageSections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function() {

    let currentSection = "";

    pageSections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinkItems.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


