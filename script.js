
/* =====================================================
   PERANANDHAN M. - CYBERSECURITY PORTFOLIO
   JavaScript Animations and Interactions
===================================================== */


/* ================= DEVICE DETECTION ================= */

let isMobile = window.matchMedia("(max-width: 700px)").matches;


/* ================= MOBILE NAVIGATION ================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}


/* ================= BACK TO TOP ================= */

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {
    backToTop?.classList.toggle("show", window.scrollY > 350);
}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

updateBackToTop();

backToTop?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(
    ".section-title, .intro-box, .timeline-item, .contact-content"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("revealed");
    });
}


/* ================= SKILLS ROW REVEAL ================= */

const skillCards = document.querySelectorAll(".skill-card");

function getSkillColumns() {
    if (window.innerWidth <= 700) return 2;
    if (window.innerWidth <= 1000) return 3;
    return 4;
}

if ("IntersectionObserver" in window) {

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const card = entry.target;
                const index = Array.from(skillCards).indexOf(card);
                const columns = getSkillColumns();

                const row = Math.floor(index / columns);
                const column = index % columns;

                card.style.transitionDelay = isMobile
                    ? `${row * 0.08 + column * 0.04}s`
                    : `${row * 0.22 + column * 0.09}s`;

                card.classList.add("skill-visible");

                observer.unobserve(card);
            });
        },
        {
            threshold: 0.15
        }
    );

    skillCards.forEach(card => {
        card.classList.add("skill-hidden");
        skillObserver.observe(card);
    });

} else {
    skillCards.forEach(card => {
        card.classList.add("skill-visible");
    });
}


/* ================= EDUCATION TIMELINE ================= */

const educationTimeline = document.querySelector(
    ".education-timeline"
);

if (educationTimeline && "IntersectionObserver" in window) {

    const timelineObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    educationTimeline.classList.add("timeline-active");
                    timelineObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.25
        }
    );

    timelineObserver.observe(educationTimeline);
}


/* =====================================================
   CYBERSECURITY BACKGROUND
   Shield + Lock + 18 Circuit Traces
===================================================== */

(() => {

    const canvas = document.createElement("canvas");
    canvas.id = "lava-network";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let traces = [];
    let animationId = null;
    let lastFrame = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const frameInterval = 1000 / 30;


    /* ================= CANVAS ================= */

    function resizeCanvas() {

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            isMobile ? 1 : 1.5
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createTraces();

        draw(0);
    }


    /* ================= CIRCUIT PATHS ================= */

    function createTraces() {

        traces = [];

        const centerX = width / 2;
        const centerY = height / 2;

        const shieldWidth = Math.min(width * 0.36, 260);
        const shieldHeight = Math.min(height * 0.52, 310);

        const left = centerX - shieldWidth / 2;
        const right = centerX + shieldWidth / 2;

        const top = centerY - shieldHeight / 2;
        const bottom = centerY + shieldHeight / 2;


        const paths = [

            // LEFT SIDE - 9 TRACES

            [
                { x: 0, y: top + 15 },
                { x: left - 45, y: top + 15 },
                { x: left - 45, y: top + 45 },
                { x: left, y: top + 45 }
            ],

            [
                { x: 0, y: top + 55 },
                { x: left - 65, y: top + 55 },
                { x: left - 65, y: top + 85 },
                { x: left, y: top + 85 }
            ],

            [
                { x: 0, y: top + 95 },
                { x: left - 35, y: top + 95 },
                { x: left - 35, y: top + 125 },
                { x: left, y: top + 125 }
            ],

            [
                { x: 0, y: centerY - 15 },
                { x: left - 55, y: centerY - 15 },
                { x: left - 55, y: centerY + 15 },
                { x: left, y: centerY + 15 }
            ],

            [
                { x: 0, y: centerY + 45 },
                { x: left - 35, y: centerY + 45 },
                { x: left - 35, y: centerY + 75 },
                { x: left, y: centerY + 75 }
            ],

            [
                { x: 0, y: bottom - 95 },
                { x: left - 65, y: bottom - 95 },
                { x: left - 65, y: bottom - 65 },
                { x: left, y: bottom - 65 }
            ],

            [
                { x: 0, y: bottom - 55 },
                { x: left - 40, y: bottom - 55 },
                { x: left - 40, y: bottom - 25 },
                { x: left, y: bottom - 25 }
            ],

            [
                { x: left - 25, y: top - 30 },
                { x: left - 25, y: top - 65 },
                { x: left + 25, y: top - 65 }
            ],

            [
                { x: left - 25, y: bottom + 25 },
                { x: left - 25, y: bottom + 55 },
                { x: left + 25, y: bottom + 55 }
            ],


            // RIGHT SIDE - 9 TRACES

            [
                { x: width, y: top + 15 },
                { x: right + 45, y: top + 15 },
                { x: right + 45, y: top + 45 },
                { x: right, y: top + 45 }
            ],

            [
                { x: width, y: top + 55 },
                { x: right + 65, y: top + 55 },
                { x: right + 65, y: top + 85 },
                { x: right, y: top + 85 }
            ],

            [
                { x: width, y: top + 95 },
                { x: right + 35, y: top + 95 },
                { x: right + 35, y: top + 125 },
                { x: right, y: top + 125 }
            ],

            [
                { x: width, y: centerY - 15 },
                { x: right + 55, y: centerY - 15 },
                { x: right + 55, y: centerY + 15 },
                { x: right, y: centerY + 15 }
            ],

            [
                { x: width, y: centerY + 45 },
                { x: right + 35, y: centerY + 45 },
                { x: right + 35, y: centerY + 75 },
                { x: right, y: centerY + 75 }
            ],

            [
                { x: width, y: bottom - 95 },
                { x: right + 65, y: bottom - 95 },
                { x: right + 65, y: bottom - 65 },
                { x: right, y: bottom - 65 }
            ],

            [
                { x: width, y: bottom - 55 },
                { x: right + 40, y: bottom - 55 },
                { x: right + 40, y: bottom - 25 },
                { x: right, y: bottom - 25 }
            ],

            [
                { x: right + 25, y: top - 30 },
                { x: right + 25, y: top - 65 },
                { x: right - 25, y: top - 65 }
            ],

            [
                { x: right + 25, y: bottom + 25 },
                { x: right + 25, y: bottom + 55 },
                { x: right - 25, y: bottom + 55 }
            ]

        ];


        paths.forEach((points, index) => {

            traces.push({
                points,
                phase: index * 0.13,
                speed: 0.000025 + index * 0.000002
            });

        });
    }


    /* ================= SHIELD AND LOCK ================= */

    function drawShield() {

        const centerX = width / 2;
        const centerY = height / 2;

        const shieldWidth = Math.min(width * 0.36, 260);
        const shieldHeight = Math.min(height * 0.52, 310);

        const left = centerX - shieldWidth / 2;
        const right = centerX + shieldWidth / 2;

        const top = centerY - shieldHeight / 2;
        const bottom = centerY + shieldHeight / 2;

        ctx.save();


        // OUTER SHIELD

        ctx.beginPath();

        ctx.moveTo(centerX, top);

        ctx.lineTo(right, top + shieldHeight * 0.15);

        ctx.lineTo(right, top + shieldHeight * 0.52);

        ctx.quadraticCurveTo(
            right,
            bottom - 30,
            centerX,
            bottom
        );

        ctx.quadraticCurveTo(
            left,
            bottom - 30,
            left,
            top + shieldHeight * 0.52
        );

        ctx.lineTo(left, top + shieldHeight * 0.15);

        ctx.closePath();

        ctx.fillStyle = "rgba(255, 85, 25, 0.18)";
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 100, 45, 0.28)";
        ctx.lineWidth = 2.5;
        ctx.stroke();


        // INNER SHIELD

        ctx.beginPath();

        ctx.moveTo(centerX, top + 16);

        ctx.lineTo(right - 17, top + shieldHeight * 0.17);

        ctx.lineTo(right - 17, top + shieldHeight * 0.51);

        ctx.quadraticCurveTo(
            right - 17,
            bottom - 40,
            centerX,
            bottom - 20
        );

        ctx.quadraticCurveTo(
            left + 17,
            bottom - 40,
            left + 17,
            top + shieldHeight * 0.51
        );

        ctx.lineTo(left + 17, top + shieldHeight * 0.17);

        ctx.closePath();

        ctx.strokeStyle = "rgba(255, 90, 35, 0.17)";
        ctx.lineWidth = 1.5;
        ctx.stroke();


        // LOCK POSITION

        const lockWidth = shieldWidth * 0.27;
        const lockHeight = shieldHeight * 0.17;

        const lockX = centerX - lockWidth / 2;
        const lockY = centerY - lockHeight / 2 + 10;


        // LOCK BODY

        ctx.beginPath();

        ctx.roundRect(
            lockX,
            lockY,
            lockWidth,
            lockHeight,
            7
        );

        ctx.fillStyle = "rgba(255, 85, 25, 0.10)";
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 115, 55, 0.25)";
        ctx.lineWidth = 2;
        ctx.stroke();


        // LOCK SHACKLE

        ctx.beginPath();

        ctx.arc(
            centerX,
            lockY,
            lockWidth * 0.25,
            Math.PI,
            0
        );

        ctx.strokeStyle = "rgba(255, 145, 75, 0.65)";
        ctx.lineWidth = 6;
        ctx.stroke();


        // KEYHOLE

        ctx.beginPath();

        ctx.arc(
            centerX,
            lockY + lockHeight * 0.35,
            4,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(255, 175, 100, 0.8)";
        ctx.fill();


        ctx.beginPath();

        ctx.moveTo(
            centerX,
            lockY + lockHeight * 0.42
        );

        ctx.lineTo(
            centerX,
            lockY + lockHeight * 0.7
        );

        ctx.strokeStyle = "rgba(255, 175, 100, 0.8)";
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.restore();
    }


    /* ================= CIRCUIT LINES ================= */

    function drawTraces() {

        traces.forEach(trace => {

            ctx.beginPath();

            ctx.moveTo(
                trace.points[0].x,
                trace.points[0].y
            );

            trace.points.slice(1).forEach(point => {
                ctx.lineTo(point.x, point.y);
            });

            ctx.strokeStyle = "rgba(255, 105, 40, 0.48)";

            // Expensive glow disabled on mobile
            ctx.shadowBlur = isMobile ? 0 : 6;

            ctx.shadowColor = "rgba(255, 75, 20, 0.5)";

            ctx.lineWidth = 2.8;
            ctx.lineJoin = "miter";

            ctx.stroke();


            // ENDPOINT PAD

            const last = trace.points[
                trace.points.length - 1
            ];

            ctx.beginPath();

            ctx.arc(
                last.x,
                last.y,
                3,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle = "rgba(255, 110, 45, 0.35)";
            ctx.lineWidth = 1;

            ctx.stroke();

        });

        ctx.shadowBlur = 0;
    }


    /* ================= ENERGY PULSES ================= */

    function drawPulses(time) {

        // Pulses disabled on mobile
        if (reducedMotion || isMobile) return;

        traces.forEach(trace => {

            const progress = (
                time * trace.speed + trace.phase
            ) % 1;

            const points = trace.points;

            const totalSegments = points.length - 1;

            const position = progress * totalSegments;

            const segment = Math.min(
                Math.floor(position),
                totalSegments - 1
            );

            const fraction = position - segment;

            const a = points[segment];
            const b = points[segment + 1];

            const x = a.x + (b.x - a.x) * fraction;
            const y = a.y + (b.y - a.y) * fraction;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                3,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#ff9b50";

            ctx.shadowBlur = 12;
            ctx.shadowColor = "#ff4500";

            ctx.fill();

            ctx.shadowBlur = 0;

        });
    }


    /* ================= DRAW BACKGROUND ================= */

    function draw(time) {

        ctx.clearRect(0, 0, width, height);

        drawTraces();

        drawShield();

        drawPulses(time);
    }


    /* ================= DESKTOP ANIMATION ================= */

    function animate(time) {

        if (time - lastFrame >= frameInterval) {

            draw(time);

            lastFrame = time;
        }

        if (!reducedMotion && !isMobile) {
            animationId = requestAnimationFrame(animate);
        }
    }


    /* ================= RESIZE ================= */

    function handleResize() {

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        isMobile = window.matchMedia(
            "(max-width: 700px)"
        ).matches;

        resizeCanvas();

        lastFrame = 0;

        if (!reducedMotion && !isMobile) {
            animationId = requestAnimationFrame(animate);
        }
    }


    /* ================= START ================= */

    window.addEventListener("resize", handleResize, {
        passive: true
    });

    resizeCanvas();

    if (!reducedMotion && !isMobile) {
        animationId = requestAnimationFrame(animate);
    }

})();

/* ================= END CYBERSECURITY BACKGROUND ================= */
