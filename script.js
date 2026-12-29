// WEBSITE ELEMENTS

const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

const flame = document.getElementById("flame");
const smoke = document.getElementById("smoke");

const countdown = document.getElementById("countdown");
const cakeStatus = document.getElementById("cakeStatus");

const lightButton = document.getElementById("lightButton");
const blowButton = document.getElementById("blowButton");
const wishMessage = document.getElementById("wishMessage");

let timer = null;
let deadline = 0;
let candleLit = false;
let smokeTimer = null;


// INITIALIZE THE WEBSITE

function initialize() {

    document.getElementById("musicControl").hidden = false;

    music.volume = 0.5;

    music.play().then(function() {
        musicButton.textContent = "🔇 PAUSE MUSIC";
    }).catch(function() {
        musicButton.textContent = "🎵 PLAY MUSIC";
    });

    showPage(2);
    celebrate();
}


// CHANGE BETWEEN PAGES

function showPage(pageNumber) {

    for (let i = 1; i <= 5; i++) {

        const page = document.getElementById("page" + i);

        page.hidden = i !== pageNumber;
    }

    if (pageNumber !== 4) {
        resetCandle();
    }

    window.scrollTo(0, 0);
}


// MUSIC CONTROL

function toggleMusic() {

    if (music.paused) {

        music.play().then(function() {
            musicButton.textContent = "🔇 PAUSE MUSIC";
        }).catch(function() {
            musicButton.textContent = "🎵 PLAY MUSIC";
        });

    } else {

        music.pause();

        musicButton.textContent = "🎵 PLAY MUSIC";
    }
}


// RESET CANDLE

function resetCandle() {

    clearInterval(timer);
    clearTimeout(smokeTimer);

    timer = null;
    candleLit = false;

    flame.hidden = true;
    smoke.hidden = true;

    countdown.textContent = "10";

    lightButton.disabled = false;
    blowButton.disabled = true;

    wishMessage.hidden = true;

    cakeStatus.textContent = "Ready to make your wish?";
}


// LIGHT CANDLE

function lightCandle() {

    resetCandle();

    candleLit = true;
    flame.hidden = false;

    lightButton.disabled = true;
    blowButton.disabled = false;

    cakeStatus.textContent = "Make your wish!";

    deadline = Date.now() + 10000;

    timer = setInterval(updateCountdown, 100);

}


// UPDATE COUNTDOWN

function updateCountdown() {

    const remaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
    );

    countdown.textContent = remaining;

    if (remaining === 0) {

        clearInterval(timer);
        timer = null;

        candleLit = false;
        flame.hidden = true;

        lightButton.disabled = false;
        blowButton.disabled = true;

        cakeStatus.textContent =
            "Time's up! Try again! ⏰";
    }
}


// BLOW OUT CANDLE

function blowCandle() {

    if (!candleLit) {
        return;
    }

    if (Date.now() >= deadline) {
        updateCountdown();
        return;
    }

    clearInterval(timer);
    timer = null;

    candleLit = false;
    flame.hidden = true;

    blowButton.disabled = true;
    lightButton.disabled = false;

    smoke.hidden = false;

    // Restart the smoke animation
    smoke.style.animation = "none";
    void smoke.offsetWidth;
    smoke.style.animation = "";

    clearTimeout(smokeTimer);

    smokeTimer = setTimeout(function() {
        smoke.hidden = true;
    }, 2000);

    cakeStatus.textContent = "Your wish has been made! ❤️";

    wishMessage.hidden = false;

    celebrate();
}


// BALLOONS AND BIRTHDAY CAKES

function celebrate() {

    const decorations = [
        "🎈", "🎂", "🎉", "❤️", "⚡", "🎁"
    ];

    for (let i = 0; i < 40; i++) {

        setTimeout(function() {

            const item = document.createElement("div");

            item.className = "party-item";

            item.textContent = decorations[
                Math.floor(Math.random() * decorations.length)
            ];

            item.style.left = Math.random() * 90 + "vw";

            item.style.fontSize =
                (25 + Math.random() * 25) + "px";

            const duration = 4 + Math.random() * 3;

            item.style.animationDuration = duration + "s";

            document.getElementById("partyContainer")
                .appendChild(item);

            setTimeout(function() {
                item.remove();
            }, (duration + 0.2) * 1000);

        }, i * 100);
    }
}


// RESTART EXPERIENCE

function restartExperience() {

    resetCandle();

    music.pause();
    music.currentTime = 0;

    document.getElementById("musicControl").hidden = true;

    showPage(1);
}


// IRON MAN BIRTHDAY ANIMATION

let ironmanTimers = [];

function launchIronMan() {

    const scene = document.getElementById("ironmanScene");
    const ironman = document.getElementById("ironmanFlying");
    const message = document.getElementById("ironmanMessage");

    // Clear any previous animation timers
    ironmanTimers.forEach(clearTimeout);
    ironmanTimers = [];

    // Show the scene
    scene.hidden = false;
    message.hidden = true;

    ironman.className = "";

    // Start flying animation
    ironman.classList.add("fly-in");

    // After 3 seconds Iron Man stops
    ironmanTimers.push(setTimeout(function() {

        ironman.classList.remove("fly-in");
        ironman.classList.add("hovering");

        // Deliver birthday message
        message.hidden = false;

    }, 3000));

    // Iron Man flies away
    ironmanTimers.push(setTimeout(function() {

        message.hidden = true;

        ironman.classList.remove("hovering");
        ironman.classList.add("fly-away");

    }, 8500));

    // Close scene and celebrate
    ironmanTimers.push(setTimeout(function() {

        scene.hidden = true;
        ironman.className = "";

        celebrate();

    }, 10500));
}