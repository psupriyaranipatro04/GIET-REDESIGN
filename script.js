// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ==============================
// SCROLL REVEAL ANIMATION
// ==============================
const revealElements =
    document.querySelectorAll(".reveal");

const revealOnScroll = () => {

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;


        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }



        
    });

};





window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();



// ==============================
// 3D HERO CARD MOUSE EFFECT
// ==============================

const tiltCard =
    document.getElementById("tiltCard");


if (tiltCard) {

    tiltCard.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                tiltCard.getBoundingClientRect();


            const x =
                event.clientX - rect.left;


            const y =
                event.clientY - rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                ((y - centerY) / centerY) * -8;


            const rotateY =
                ((x - centerX) / centerX) * 8;


            tiltCard.style.animation =
                "none";


            tiltCard.style.transform =
                `rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.03)`;

        }
    );


    tiltCard.addEventListener(
        "mouseleave",
        () => {

            tiltCard.style.transform = "";


            setTimeout(() => {

                tiltCard.style.animation =
                    "floatingCard 6s ease-in-out infinite";

            }, 300);

        }
    );

}


// ==============================
// 3D TILT FOR ALL CARDS
// ==============================

const tiltElements =
    document.querySelectorAll(".tilt-element");


tiltElements.forEach((card) => {

    card.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;


            const y =
                event.clientY - rect.top;


            const rotateX =
                ((y / rect.height) - 0.5) * -10;


            const rotateY =
                ((x / rect.width) - 0.5) * 10;


            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform = "";

        }
    );

});


// ==============================
// PARALLAX HERO EFFECT
// ==============================

document.addEventListener(
    "mousemove",
    (event) => {

        const visual =
            document.querySelector(".hero-visual");


        if (!visual) return;


        const x =
            event.clientX / window.innerWidth;


        const y =
            event.clientY / window.innerHeight;


        visual.style.transform =
            `translate(
                ${(x - 0.5) * 12}px,
                ${(y - 0.5) * 12}px
            )`;

    }
);