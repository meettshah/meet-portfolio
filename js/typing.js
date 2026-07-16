// const roles = [
//     "Software Engineer",
//     "Full Stack Developer",
//     "Web Developer"
// ];

// const typingElement = document.getElementById("typing-text");

// let role = 0;

// setInterval(() => {

//     typingElement.textContent = roles[role];

//     role = (role + 1) % roles.length;

// }, 2000);

const roles = [

    "Software Engineer",

    "Full Stack Developer",

    "Web Developer"

];


const typingElement =
document.getElementById("typing-text");


let roleIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect(){


    if(!typingElement) return;



    const currentRole = roles[roleIndex];



    if(!deleting){

        typingElement.textContent =
        currentRole.substring(0,charIndex++);


        if(charIndex > currentRole.length){

            deleting = true;

            setTimeout(typeEffect,1000);

            return;

        }


    }

    else{


        typingElement.textContent =
        currentRole.substring(0,charIndex--);


        if(charIndex < 0){

            deleting=false;

            roleIndex =
            (roleIndex+1)%roles.length;

        }

    }



    setTimeout(typeEffect,80);


}


typeEffect();