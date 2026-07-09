const roles = [
    "Software Engineer",
    "Go Backend Developer",
    "Full Stack Developer",
    "Web Developer"
];

const typingElement = document.getElementById("typing-text");

let role = 0;

setInterval(() => {

    typingElement.textContent = roles[role];

    role = (role + 1) % roles.length;

}, 2000);