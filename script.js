/*=====================================
        PRELOADER
======================================*/

window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(()=>{

            loader.classList.add("hide");

        },800);

    }

});


/*=====================================
        HEADER SCROLL
======================================*/

const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});


/*=====================================
        PROGRESS BAR
======================================*/

const progressBar = document.getElementById("progress-bar");


window.addEventListener("scroll",()=>{

    let scrollTop = document.documentElement.scrollTop;

    let height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;


    let progress =
    (scrollTop / height) * 100;


    if(progressBar){

        progressBar.style.width = progress + "%";

    }

});


/*=====================================
        MOBILE MENU
======================================*/

const menuBtn = document.getElementById("menu-btn");
const closeMenu = document.getElementById("close-menu");
const mobileMenu = document.getElementById("mobile-menu");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        mobileMenu.classList.add("active");

    });

}


if(closeMenu){

    closeMenu.addEventListener("click",()=>{

        mobileMenu.classList.remove("active");

    });

}


document.querySelectorAll("#mobile-menu a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        mobileMenu.classList.remove("active");

    });

});



/*=====================================
        SCROLL REVEAL
======================================*/


const revealElements = document.querySelectorAll(
".service-card, .gallery-item, .testimonial-card, .about-image, .about-content"
);


const revealObserver = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){

        entry.target.classList.add("show");

    }


});


},
{
    threshold:.15
});


revealElements.forEach(el=>{

    el.classList.add("reveal");

    revealObserver.observe(el);

});



/*=====================================
        COUNTERS
======================================*/

const counters = document.querySelectorAll(".counter");


const counterObserver = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


let counter = entry.target;

let target = +counter.dataset.target;

let count = 0;


let speed = target / 100;


let update = ()=>{


if(count < target){

count += speed;

counter.innerText =
Math.ceil(count);

requestAnimationFrame(update);


}else{

counter.innerText = target + "+";

}


};


update();


counterObserver.unobserve(counter);


}


});


},
{
threshold:.7
});


counters.forEach(counter=>{

counterObserver.observe(counter);

});

/*=====================================
        LIGHTBOX GALERIE
======================================*/

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector("#lightbox img");
const closeLightbox = document.getElementById("close-lightbox");


galleryImages.forEach(image=>{


    image.addEventListener("click",()=>{


        if(lightbox && lightboxImg){


            lightbox.classList.add("active");

            lightboxImg.src = image.src;


        }


    });


});


if(closeLightbox){


    closeLightbox.addEventListener("click",()=>{


        lightbox.classList.remove("active");


    });


}



if(lightbox){


    lightbox.addEventListener("click",(e)=>{


        if(e.target === lightbox){


            lightbox.classList.remove("active");


        }


    });


}




/*=====================================
        ESC POUR FERMER LIGHTBOX
======================================*/


document.addEventListener("keydown",(e)=>{


    if(e.key === "Escape" && lightbox){


        lightbox.classList.remove("active");


    }


});



/*=====================================
        SCROLL TOP BUTTON
======================================*/


const scrollTop = document.getElementById("scrollTop");


window.addEventListener("scroll",()=>{


    if(scrollTop){


        if(window.scrollY > 500){


            scrollTop.style.display="flex";


        }else{


            scrollTop.style.display="none";


        }


    }


});



if(scrollTop){


    scrollTop.addEventListener("click",()=>{


        window.scrollTo({

            top:0,

            behavior:"smooth"

        });


    });


}





/*=====================================
        HERO ANIMATION
======================================*/


const heroTitle = document.querySelector(".hero-content h1");

const heroText = document.querySelector(".hero-content p");


window.addEventListener("load",()=>{


    if(heroTitle){

        heroTitle.style.opacity="0";

        heroTitle.style.transform="translateY(40px)";


        setTimeout(()=>{


            heroTitle.style.transition=".8s";

            heroTitle.style.opacity="1";

            heroTitle.style.transform="translateY(0)";


        },500);


    }



    if(heroText){


        heroText.style.opacity="0";

        heroText.style.transform="translateY(40px)";


        setTimeout(()=>{


            heroText.style.transition=".8s";

            heroText.style.opacity="1";

            heroText.style.transform="translateY(0)";


        },800);


    }


});




/*=====================================
        SMOOTH NAVIGATION
======================================*/


document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        let target =
        document.querySelector(this.getAttribute("href"));


        if(target){


            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});



/*=====================================
        CURRENT YEAR FOOTER
======================================*/


const year = document.getElementById("year");


if(year){


    year.innerText = new Date().getFullYear();


}


/*=====================================
        HERO PARALLAX
======================================*/

const hero = document.querySelector("#hero");


window.addEventListener("scroll",()=>{


if(hero){


let offset =
window.pageYOffset;


hero.style.backgroundPositionY =
offset * 0.5 + "px";


}


});



const form =
document.querySelector(".contact-form");


const message =
document.getElementById("form-message");


if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();


message.style.display="block";


form.reset();


});


}

/*=====================================
        GALLERY FILTER
======================================*/

const filters =
document.querySelectorAll(".gallery-filter button");


const items =
document.querySelectorAll(".gallery-item");


filters.forEach(button=>{


button.addEventListener("click",()=>{


filters.forEach(btn=>
btn.classList.remove("active")
);


button.classList.add("active");


let filter =
button.dataset.filter;



items.forEach(item=>{


if(filter==="all" ||
item.classList.contains(filter)){


item.style.display="block";


}else{


item.style.display="none";


}


});


});


});