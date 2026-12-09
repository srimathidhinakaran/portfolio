
/* =========================================
   SRIMATHI DHINAKARAN - PORTFOLIO
   Main JavaScript
========================================= */


/* =========================================
   1. MULTILINGUAL INTRO ANIMATION
========================================= */

const intro = document.getElementById("intro");
const introName = document.getElementById("introName");
const introStatus = document.getElementById("introStatus");
const loadingProgress = document.getElementById("loadingProgress");
const skipIntro = document.getElementById("skipIntro");


const introNames = [
  "Srimathi",       // English
  "ஸ்ரீமதி",        // Tamil
  "श्रीमती",        // Hindi
  "శ్రీమతి",        // Telugu
  "ಶ್ರೀಮತಿ",        // Kannada
  "ശ്രീമതി",        // Malayalam
  "শ্রীমতি",        // Bengali
  "શ્રીમતી",        // Gujarati
  "श्रीमती",        // Marathi
  "ଶ୍ରୀମତୀ",        // Odia
  "শ্রীমতী",        // Assamese
  "শ্রীমতি",        // Sylheti (approx.)
  "শ্রীমতি",        // Bishnupriya (approx.)
  "श्रीमती",        // Nepali
  "श्रीमती",        // Sanskrit
  "ශ්‍රීමති",       // Sinhala (approx.)
  "سریمتی",         // Urdu
  "سريماثي",        // Arabic (approx.)
  "سریماٹی",        // Persian (approx.)
  "سریماٿي",        // Pashto (approx.)
  "سریماٹی",        // Sindhi (approx.)
  "શ્રીમતી",        // Kutchi (approx.)
  "শ্রীমতি",        // Meitei (approx.)
  "ᱥᱨᱤᱢᱟᱛᱤ",       // Santali (approx.)
  "শ্রীমতি",        // Kokborok (approx.)
  "ಶ್ರೀಮತಿ",        // Tulu (approx.)
  "ಶ್ರೀಮತಿ",        // Konkani (approx.)
  "श्रीमती",        // Dogri (approx.)
  "श्रीमती",        // Kashmiri (approx.)
  "श्रीमती",        // Maithili (approx.)
  "श्रीमती",        // Bhojpuri (approx.)
  "શ્રીમતી",        // Rajasthani (approx.)
  "શ્રીમતી",        // Marwari (approx.)
  "श्रीमती",        // Chhattisgarhi (approx.)
  "श्रीमती",        // Haryanvi (approx.)
  "श्रीमती",        // Garhwali (approx.)
  "श्रीमती",        // Kumaoni (approx.)
  "श्रीमती",        // Bodo (approx.)
  "Srimathi",       // French
  "Srimathi",       // Spanish
  "Srimathi",       // Portuguese
  "Srimathi",       // German
  "Srimathi",       // Italian
  "Srimathi",       // Dutch
  "Srimathi",       // Swedish
  "Srimathi",       // Norwegian
  "Srimathi",       // Danish
  "Srimathi",       // Finnish
  "Srimathi",       // Icelandic
  "Srimathi",       // Irish
  "Srimathi",       // Welsh
  "Srimathi",       // Scottish Gaelic
  "Srimathi",       // Polish
  "Сримати",        // Russian (approx.)
  "Сріматі",        // Ukrainian (approx.)
  "Сримати",        // Bulgarian (approx.)
  "Сримати",        // Serbian (approx.)
  "Сримати",        // Macedonian (approx.)
  "Σριμάθι",        // Greek (approx.)
  "Սրիմաթի",        // Armenian (approx.)
  "სრიმათი",        // Georgian (approx.)
  "Srimathi",       // Turkish
  "Srimathi",       // Azerbaijani
  "Srimathi",       // Uzbek
  "Srimathi",       // Kazakh
  "Сримати",        // Kyrgyz (approx.)
  "Srimathi",       // Turkmen
  "Srimathi",       // Indonesian
  "Srimathi",       // Malay
  "Srimathi",       // Filipino
  "Srimathi",       // Vietnamese
  "Srimathi",       // Thai (Latin)
  "ស្រីមាធី",       // Khmer (approx.)
  "Srimathi",       // Lao (Latin)
  "စရီမာသီ",       // Burmese (approx.)
  "スリマティ",       // Japanese
  "스리마티",        // Korean
  "斯里玛蒂",       // Chinese Simplified (approx.)
  "斯里瑪蒂",       // Chinese Traditional (approx.)
  "Srimathi",       // Swahili
  "Srimathi",       // Zulu
  "Srimathi",       // Xhosa
  "Srimathi",       // Afrikaans
  "Srimathi",       // Amharic (Latin)
  "ስሪማቲ",         // Amharic (approx.)
  "Srimathi",       // Somali
  "Srimathi",       // Hausa
  "Srimathi",       // Yoruba
  "Srimathi",       // Igbo
  "Srimathi",       // Oromo
  "Srimathi",       // Malagasy
  "Srimathi",       // Māori
  "Srimathi",       // Hawaiian
  "Srimathi",       // Samoan
  "Srimathi",       // Tongan
  "Srimathi",       // Fijian
  "Srimathi",       // Haitian Creole
  "Srimathi",       // Esperanto
  "Srimathi"        // Latin
];


const introMessages = [
    "INITIALIZING DEVELOPER EXPERIENCE...",
    "உங்கள் டிஜிட்டல் உலகத்திற்கு வரவேற்கிறோம்...",
    "DIGITAL IDENTITY LOADING...",
    "CREATING SOMETHING EXTRAORDINARY...",
    "WELCOME TO MY UNIVERSE..."
];

let introFinished = false;
let introTimer;

function finishIntro() {

    if (introFinished) return;

    introFinished = true;

    clearInterval(introTimer);

    loadingProgress.style.width = "100%";

    intro.classList.add("hidden");

    setTimeout(() => {
        intro.style.display = "none";
    }, 900);

}


function startIntro() {
  if (!introName) {
    finishIntro();
    return;
  }


let nameIndex = 0;

function showNextName() {
  const nameElement = document.getElementById("introName");

  if (!nameElement || introFinished) return;

  nameElement.style.opacity = "0";

  setTimeout(() => {
    if (introFinished) return;

    nameElement.textContent = introNames[nameIndex];

    nameElement.style.opacity = "1";

    nameIndex = (nameIndex + 1) % introNames.length;
  }, 100);
}


  showNextName();

  introTimer = setInterval(() => {
    if (introFinished) return;

    showNextName();

    introProgress = Math.min(introProgress + 1, 100);

    if (progressBar) {
      progressBar.style.width = introProgress + "%";
    }

    if (introStatus) {
      introStatus.textContent = "Loading " +
        introNames[nameIndex] + "...";
    }

    if (introProgress >= 100) {
      finishIntro();
    }
  }, 100);
}


if (skipIntro) {
    skipIntro.addEventListener("click", finishIntro);
}

startIntro();


/* =========================================
   2. THREE.JS GALAXY BACKGROUND
========================================= */

const canvas = document.getElementById("starfield");

if (canvas && window.THREE) {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: false
    });

    renderer.setSize(window.innerWidth, window.innerHeight);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
    );

    camera.position.z = 5;

    const isMobile = window.innerWidth < 768;

    const particleCount = isMobile ? 700 : 1800;

    const positions = new Float32Array(particleCount * 3);

    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {

        const i3 = i * 3;

        positions[i3] = (Math.random() - 0.5) * 30;

        positions[i3 + 1] = (Math.random() - 0.5) * 20;

        positions[i3 + 2] = (Math.random() - 0.5) * 20;

        const purple = Math.random();

        colors[i3] = purple > 0.5 ? 0.1 : 0.6;

        colors[i3 + 1] = purple > 0.5 ? 0.8 : 0.3;

        colors[i3 + 2] = 1;

    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
    );

    const material = new THREE.PointsMaterial({

        size: isMobile ? 0.035 : 0.045,

        vertexColors: true,

        transparent: true,

        opacity: 0.8,

        blending: THREE.AdditiveBlending,

        depthWrite: false

    });

    const stars = new THREE.Points(geometry, material);

    scene.add(stars);

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("pointermove", (event) => {

        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.3;

        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.3;

    }, { passive: true });

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrame;

    function animateGalaxy() {

        animationFrame = requestAnimationFrame(animateGalaxy);

        if (!reducedMotion) {

            stars.rotation.y += 0.0003;

            stars.rotation.x += 0.0001;

            stars.rotation.y += mouseX * 0.0002;

            stars.rotation.x += mouseY * 0.0002;

        }

        renderer.render(scene, camera);

    }

    animateGalaxy();

    window.addEventListener("resize", () => {

        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );

    });

    window.addEventListener("pagehide", () => {

        cancelAnimationFrame(animationFrame);

        geometry.dispose();

        material.dispose();

        renderer.dispose();

    });

}


/* =========================================
   3. TYPING ANIMATION
========================================= */

const typedRole = document.getElementById("typedRole");

const roles = [

    "Computer Science Student",

    "Full Stack Developer",

    "AI / ML Explorer",

    "Creative Problem Solver"

];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typedRole) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typedRole.textContent = currentRole.substring(
            0,
            characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeAnimation, 1500);

            return;

        }

    } else {

        typedRole.textContent = currentRole.substring(
            0,
            characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(typeAnimation, deleting ? 45 : 90);

}

typeAnimation();


/* =========================================
   4. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("nav");

const navLinks = document.querySelectorAll(".nav a");

function closeMenu() {

    nav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");

    menuToggle.textContent = "☰";

}

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        closeMenu();

    });

});


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   6. GAMIFICATION - XP SYSTEM
========================================= */

const defaultGame = {

    xp: 0,

    visited: [],

    exploredProjects: [],

    badges: []

};

let gameData;

try {

    gameData = JSON.parse(
        localStorage.getItem("srimathiPortfolioGame")
    ) || structuredClone(defaultGame);

} catch (error) {

    gameData = { ...defaultGame };

}

const xpValue = document.getElementById("xpValue");

const xpBar = document.getElementById("xpBar");

const levelName = document.getElementById("levelName");

const xpNext = document.getElementById("xpNext");

const toast = document.getElementById("toast");

const levels = [

    { name: "BEGINNER", xp: 0 },

    { name: "CODE EXPLORER", xp: 50 },

    { name: "PROBLEM SOLVER", xp: 100 },

    { name: "FULL STACK BUILDER", xp: 175 },

    { name: "DIGITAL INNOVATOR", xp: 250 }

];

const badgeRequirements = {

    explorer: 10,

    learner: 25,

    builder: 60,

    connector: 100

};

let toastTimer;

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);

}

function saveGame() {

    localStorage.setItem(
        "srimathiPortfolioGame",
        JSON.stringify(gameData)
    );

}

function updateGameUI() {

    xpValue.textContent = gameData.xp;

    let currentLevel = levels[0];

    let nextLevel = null;

    levels.forEach((level, index) => {

        if (gameData.xp >= level.xp) {

            currentLevel = level;

            nextLevel = levels[index + 1] || null;

        }

    });

    levelName.textContent =
        `LEVEL ${levels.indexOf(currentLevel) + 1} · ${currentLevel.name}`;

    if (nextLevel) {

        const progress =
            ((gameData.xp - currentLevel.xp) /
            (nextLevel.xp - currentLevel.xp)) * 100;

        xpBar.style.width = Math.min(progress, 100) + "%";

        xpNext.textContent =
            `${nextLevel.xp - gameData.xp} XP remaining for ${nextLevel.name}`;

    } else {

        xpBar.style.width = "100%";

        xpNext.textContent = "MAX LEVEL ACHIEVED! ✨";

    }

    Object.keys(badgeRequirements).forEach(badge => {

        const badgeElement = document.querySelector(
            `[data-badge="${badge}"]`
        );

        if (badgeElement) {

            badgeElement.classList.toggle(
                "unlocked",
                gameData.badges.includes(badge)
            );

        }

    });

}

function awardXP(amount, reason) {

    gameData.xp += amount;

    saveGame();

    updateGameUI();

    showToast(`+${amount} XP · ${reason}`);

    checkBadges();

}

function checkBadges() {

    Object.entries(badgeRequirements).forEach(([badge, requiredXP]) => {

        if (
            gameData.xp >= requiredXP &&
            !gameData.badges.includes(badge)
        ) {

            gameData.badges.push(badge);

            saveGame();

            const badgeElement = document.querySelector(
                `[data-badge="${badge}"]`
            );

            if (badgeElement) {

                badgeElement.classList.add("unlocked");

            }

            showToast(`🏆 NEW BADGE UNLOCKED: ${badge.toUpperCase()}!`);

        }

    });

}

function awardOnce(key, amount, reason) {

    if (gameData.visited.includes(key)) return;

    gameData.visited.push(key);

    awardXP(amount, reason);

}


/* =========================================
   7. SECTION EXPLORATION XP
========================================= */

const sectionXP = {

    about: [10, "ABOUT EXPLORED"],

    education: [10, "EDUCATION EXPLORED"],

    skills: [15, "SKILLS DISCOVERED"],

    achievements: [10, "ACHIEVEMENTS VIEWED"],

    contact: [25, "CONTACT REACHED"]

};

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const id = entry.target.id;

            if (sectionXP[id]) {

                awardOnce(
                    id,
                    sectionXP[id][0],
                    sectionXP[id][1]
                );

            }

        }

    });

}, {

    threshold: 0.3

});

Object.keys(sectionXP).forEach(id => {

    const section = document.getElementById(id);

    if (section) {

        sectionObserver.observe(section);

    }

});


/* =========================================
   8. PROJECT EXPLORATION XP
========================================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    const projectName = card.dataset.project;

    const projectObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                if (!gameData.exploredProjects.includes(projectName)) {

                    gameData.exploredProjects.push(projectName);

                    awardXP(20, `${projectName.toUpperCase()} PROJECT EXPLORED`);

                    saveGame();

                }

                projectObserver.unobserve(card);

            }

        });

    }, {

        threshold: 0.5

    });

    projectObserver.observe(card);

});


/* =========================================
   9. LEVEL-UP NOTIFICATIONS
========================================= */

let previousLevel = 0;

levels.forEach((level, index) => {

    if (gameData.xp >= level.xp) {

        previousLevel = index;

    }

});

const originalAwardXP = awardXP;

awardXP = function(amount, reason) {

    const oldLevel = levels.reduce((result, level, index) => {

        return gameData.xp >= level.xp ? index : result;

    }, 0);

    originalAwardXP(amount, reason);

    const newLevel = levels.reduce((result, level, index) => {

        return gameData.xp >= level.xp ? index : result;

    }, 0);

    if (newLevel > oldLevel) {

        setTimeout(() => {

            showToast(`🚀 LEVEL UP! ${levels[newLevel].name}`);

        }, 1000);

    }

};


/* =========================================
   10. RESET GAME
========================================= */

const resetGame = document.getElementById("resetGame");

resetGame.addEventListener("click", () => {

    const confirmed = confirm(
        "Are you sure you want to reset all XP and achievements?"
    );

    if (!confirmed) return;

    gameData = {

        xp: 0,

        visited: [],

        exploredProjects: [],

        badges: []

    };

    saveGame();

    updateGameUI();

    showToast("GAME PROGRESS RESET!");

});


/* =========================================
   11. NAVIGATION ACTIVE STATE
========================================= */

const sections = document.querySelectorAll("main section[id]");

const activeObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(

                    "active",

                    link.getAttribute("href") === "#" + entry.target.id

                );

            });

        }

    });

}, {

    rootMargin: "-30% 0px -60% 0px"

});

sections.forEach(section => {

    activeObserver.observe(section);

});


/* =========================================
   12. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(

        "show",

        window.scrollY > 500

    );

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================================
   13. OPTIONAL DESKTOP CARD TILT
========================================= */

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.querySelectorAll(".project-card, .skill-card").forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;

            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 5;

            const rotateX = ((0.5 - y / rect.height) * 5);

            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });

}


/* =========================================
   14. FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   15. INITIALIZE GAME
========================================= */

updateGameUI();

checkBadges();

console.log(
    "%c SRIMATHI.EXE ",
    "background:#080817;color:#00e5ff;font-size:20px;font-weight:bold;padding:10px;"
);

console.log("Portfolio initialized successfully.");
