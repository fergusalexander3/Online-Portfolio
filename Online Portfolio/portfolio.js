
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.textContent = isOpen ? "×" : "☰";

});

// CLOSE MOBILE MENU AFTER CLICKING A LINK

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// SCROLL PROGRESS BAR

window.addEventListener("scroll", () => {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    document.getElementById("progressBar").style.width =
        `${progress}%`;

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// PROJECT INFORMATION

const projectDetails = {

    attendance: {

        type: "01 / WEB DEVELOPMENT",

        title: "IMS Attendance System",

        description:
            "A web-based attendance management system concept for school events. It is designed to help organizers register students and record time-in and time-out using barcode scanning, with PHP and MySQL handling the records. Add screenshots, your exact role, and a link to the source code when ready.",

        tags: [
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "MySQL",
            "QuaggaJS"
        ]

    },

        "robotic-arm": {

            type: "02 / EMBEDDED SYSTEMS",

            title: "DIY Robotic Arm",

            description:
                "A do-it-yourself robotic arm designed to perform basic movements and object handling using Arduino and servo motors. The project demonstrates the application of programming, electronics, and mechanical control in robotics.",

            tags: [
                "Arduino",
                "Servo Motors",
                "Robotics",
                "Embedded Systems"
            ]

        }
}


// OPEN PROJECT DETAILS

const dialog = document.getElementById("projectDialog");

document.querySelectorAll(".project-open").forEach(button => {

    button.addEventListener("click", () => {

        const project = projectDetails[button.dataset.project];

        document.getElementById("dialogType").textContent =
            project.type;

        document.getElementById("dialogTitle").textContent =
            project.title;

        document.getElementById("dialogDescription").textContent =
            project.description;

        const tagContainer =
            document.getElementById("dialogTags");

        tagContainer.replaceChildren();

        project.tags.forEach(tag => {

            const span = document.createElement("span");

            span.textContent = tag;

            tagContainer.appendChild(span);

        });

        dialog.showModal();

    });

});


// CLOSE PROJECT POPUP

document.getElementById("dialogClose").addEventListener("click", () => {

    dialog.close();

});


// CLOSE POPUP WHEN CLICKING OUTSIDE

dialog.addEventListener("click", event => {

    if (event.target === dialog) {

        dialog.close();

    }

});
