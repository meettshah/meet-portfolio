// const observer = new IntersectionObserver((entries)=>{

// entries.forEach(entry=>{

// if(entry.isIntersecting){

// entry.target.classList.add("show");

// }

// });

// });

// document.querySelectorAll(".hidden").forEach(el=>{

// observer.observe(el);

// });

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

},{
    threshold:0.15
});


document.querySelectorAll(".hidden")
.forEach(el=>{

    observer.observe(el);

});

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");


const navObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const currentSection = entry.target.id;


            navItems.forEach(link=>{

                link.classList.remove("active");


                if(link.getAttribute("href") === `#${currentSection}`){

                    link.classList.add("active");

                }

            });

        }

    });

},{
    threshold:0.5
});


sections.forEach(section=>{

    navObserver.observe(section);

});