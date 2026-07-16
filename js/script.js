// const observer = new IntersectionObserver((entries)=>{

//     entries.forEach(entry=>{

//         if(entry.isIntersecting){

//             entry.target.style.opacity="1";
//             entry.target.style.transform="translateY(0)";
//             entry.target.style.transition=".8s";

//         }

//     });

// });

// const observer = new IntersectionObserver((entries)=>{

//     entries.forEach(entry=>{

//         if(entry.isIntersecting){

//             entry.target.classList.add("show");

//             observer.unobserve(entry.target);

//         }

//     });

// },{
//     threshold:0.15
// });


// document.querySelectorAll(
// ".project-card, .timeline-content, .education-card, .certificate-card"
// )
// .forEach(item=>{

//     item.classList.add("hidden");

//     observer.observe(item);

// });

// // const scrollBtn = document.getElementById("scrollTop");
// const scrollBtn = document.getElementById("scrollTop");


// if(scrollBtn){

//     window.addEventListener("scroll",()=>{

//         scrollBtn.style.display =
//         window.scrollY > 500
//         ? "block"
//         : "none";

//     });


//     scrollBtn.addEventListener("click",()=>{

//         window.scrollTo({

//             top:0,

//             behavior:"smooth"

//         });

//     });

// }

// window.addEventListener("scroll",()=>{

//     if(window.scrollY > 500){

//         scrollBtn.style.display="block";

//     }

//     else{

//         scrollBtn.style.display="none";

//     }

// });


// // scrollBtn.addEventListener("click",()=>{

// //     window.scrollTo({

// //         top:0,

// //         behavior:"smooth"

// //     });

// // });


// // const hamburger = document.querySelector(".hamburger");

// // const navLinks = document.querySelector(".nav-links");


// // hamburger.addEventListener("click",()=>{


// //     navLinks.classList.toggle("active");


// // });

// // document.querySelectorAll(".nav-link")
// // .forEach(link=>{


// //     link.addEventListener("click",()=>{

// //         navLinks.classList.remove("active");

// //     });


// // });

// const hamburger =
// document.querySelector(".hamburger");

// const navLinks =
// document.querySelector(".nav-links");


// if(hamburger){

// hamburger.addEventListener("click",()=>{

// navLinks.classList.toggle("active");

// });

// }

// Scroll reveal

// const observer = new IntersectionObserver((entries)=>{

// entries.forEach(entry=>{

// if(entry.isIntersecting){

// entry.target.classList.add("show");

// observer.unobserve(entry.target);

// }

// });

// },{
// threshold:.15
// });


document.querySelectorAll(
".project-card, .timeline-content, .education-card, .certificate-card"
)
.forEach(item=>{

item.classList.add("hidden");

observer.observe(item);

});



// Mobile Menu

const hamburger =
document.querySelector(".hamburger");


const navLinks =
document.querySelector(".nav-links");


if(hamburger){

hamburger.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}


document.querySelectorAll(".nav-link")
.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

});

});