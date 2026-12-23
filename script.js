const Portfolio = {
    name: "Ahron",
    role: "IT Student and Aspiring Full Stack Developer & IT Support Engineer",
    subtitle: "Hardware • Software • Networking • Backend",

    About: `
        I am a second-year IT student with a passion
        for technology and programming, with a background
        in hardware, networking, and software.
        I am willing to learn, grow, and expand my
        knowledge and technical skills.
    `,

    Skills: [
        "Hardware Troubleshooting",
        "Software Troubleshooting",
        "Network Configuration",
        "Backend Development"
    ],

    Projects: [
        "Quadrilateral System Calculator",
        "Animal Interaction System",
        "Warehouse Delivery Graph System"
    ],

    Contact: {
        email: "ahronclintlaguerta@gmail.com",
        phone: "099-623-511-866",
        linkedin: "https://www.linkedin.com/in/ahron-laguerta-035662448/",
        github: "https://github.com/erxuixclnt-blip"
    }
};


const header = document.createElement("header");

const logo = document.createElement("h1");
logo.textContent = Portfolio.name;
header.appendChild(logo);

const nav = document.createElement("nav");
const sections = ["Home", "About", "Skills", "Projects", "Contact"];

sections.forEach(function (name) {
    const link = document.createElement("a");
    link.href = "#" + name.toLowerCase();
    link.textContent = name;
    nav.appendChild(link);
});

header.appendChild(nav);
document.body.appendChild(header);


const main = document.createElement("main");

function createSection(id, title) {
    const section = document.createElement("section");
    section.id = id;

    if (title) {
        const heading = document.createElement("h2");
        heading.textContent = title;
        section.appendChild(heading);
    }

    main.appendChild(section);
    return section;
}


const home = createSection("home");

const heroText = document.createElement("div");
heroText.className = "hero-text";

const greeting = document.createElement("p");
greeting.className = "greeting";
greeting.textContent = "Hi, my name is " + Portfolio.name;

const role = document.createElement("h2");
role.className = "hero-title";
role.textContent = Portfolio.role;

const subtitle = document.createElement("p");
subtitle.className = "hero-subtitle";
subtitle.textContent = Portfolio.subtitle;

const intro = document.createElement("p");
intro.textContent =
    "I build digital experiences with modern technologies and creative solutions.";

const buttons = document.createElement("div");
buttons.className = "hero-buttons";

const workButton = document.createElement("a");
workButton.href = "#projects";
workButton.className = "btn primary";
workButton.textContent = "View My Work";

const contactButton = document.createElement("a");
contactButton.href = "#contact";
contactButton.className = "btn secondary";
contactButton.textContent = "Contact Me";

buttons.append(workButton, contactButton);
heroText.append(greeting, role, subtitle, intro, buttons);


const profile = document.createElement("div");
profile.className = "profile-picture";
profile.title = "Click to change profile picture";

const profileImage = document.createElement("img");
const savedImage = localStorage.getItem("savedProfilePicture");
profileImage.src = savedImage ? savedImage : "./logo.png";
profileImage.alt = "Profile Picture";

const imageInput = document.createElement("input");
imageInput.type = "file";
imageInput.accept = "image/*";
imageInput.hidden = true;

profile.appendChild(profileImage);
profile.appendChild(imageInput);

profile.addEventListener("click", function () {
    imageInput.click();
});

imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const canvas = document.createElement("canvas");
            const size = 300;
            const scale = Math.min(size / img.width, size / img.height, 1);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

            const base64Image = canvas.toDataURL("image/jpeg", 0.8);
            profileImage.src = base64Image;

            try {
                localStorage.setItem("savedProfilePicture", base64Image);
            } catch (err) {
                alert("Masyadong malaki ang larawan. Pumili ng mas maliit.");
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

home.append(heroText, profile);


const about = createSection("about", "About Me");
const aboutText = document.createElement("p");
aboutText.textContent = Portfolio.About.trim();
about.appendChild(aboutText);


const skills = createSection("skills", "My Skills");
const skillList = document.createElement("ul");

Portfolio.Skills.forEach(function (skill) {
    const item = document.createElement("li");
    item.textContent = skill;
    skillList.appendChild(item);
});

skills.appendChild(skillList);


const projects = createSection("projects", "My Projects");
const projectList = document.createElement("ul");

Portfolio.Projects.forEach(function (project) {
    const item = document.createElement("li");
    item.textContent = project;
    projectList.appendChild(item);
});

projects.appendChild(projectList);


const contact = createSection("contact", "Contact Me");

Object.entries(Portfolio.Contact).forEach(function ([type, value]) {
    if (!value) return;

    const item = document.createElement("p");
    const link = document.createElement("a");

    if (type === "email") {
        link.href = "mailto:" + value;
    } else if (type === "phone") {
        link.href = "tel:" + value;
    } else {
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

    link.textContent = value;
    item.append(type + ": ", link);
    contact.appendChild(item);
});

document.body.appendChild(main);
