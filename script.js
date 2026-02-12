document.addEventListener("DOMContentLoaded", function () {

    const btn = document.querySelector(".love-btn");
    const popup = document.querySelector(".popup");
    const closeBtn = document.querySelector(".close-btn");
    const heartsContainer = document.querySelector(".hearts");
    const typewriter = document.querySelector(".typewriter");
    // ------------------ Gallery Modal ------------------
    const galleryImages = document.querySelectorAll(".gallery-item img");
    const modal = document.querySelector(".image-modal");
    const modalImg = document.querySelector(".modal-img");
    const closeModal = document.querySelector(".close-modal");
    const sparkleSound = document.getElementById("sparkle-sound");
    // Timeline Images Modal Support
    const timelineImages = document.querySelectorAll(".timeline-img");

    // Parallax Effect
    window.addEventListener("scroll", function () {
        const scrollY = window.scrollY;
        const hero = document.querySelector(".hero");

        hero.style.backgroundPositionY = scrollY * 0.5 + "px";
    });

    timelineImages.forEach(img => {
        img.addEventListener("click", () => {
            modal.classList.add("active");
            modalImg.src = img.src;
        });
    });

    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            modal.classList.add("active");
            modalImg.src = img.src;
        });
    });

    closeModal.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    // ------------------ Scroll Reveal ------------------
    function revealOnScroll() {
        const reveals = document.querySelectorAll(".reveal");

        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();



    // ------------------ Floating Hearts ------------------
    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    setInterval(createHeart, 300);

    // ------------------ Popup ------------------
    btn.addEventListener("click", () => {
        popup.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        popup.classList.remove("active");

        // Sound play
        sparkleSound.currentTime = 0;
        sparkleSound.play().catch(() => { });

        // Fireworks
        launchFireworks();
    });


    // ------------------ Typewriter ------------------
    const text = "You are the reason behind my smile... ❤️";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typewriter.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeEffect, 70);
        }
    }

    typeEffect();

    // ------------------ Fireworks ------------------
    function launchFireworks() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            if (typeof confetti === "function") {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 }
                });

                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 }
                });
            }

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    }

});
