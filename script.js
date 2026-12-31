
 // MUSIC PLAYER

const music = document.getElementById("music");
const musicStatus = document.getElementById("musicStatus");

// AUTO PLAY MUSIC WHEN WEBSITE OPENS

window.addEventListener("load", function () {
    startMusic();
});

function startMusic() {
    music.play()
        .then(() => {
            musicStatus.textContent =
                "Playing Ovvundraai Thirudugiraai 🎶";
        })
        .catch(() => {
            musicStatus.textContent =
                "Tap Play / Pause to start the song";
        });
}

function toggleMusic() {
    if (music.paused) {
        startMusic();
    } else {
        music.pause();
        musicStatus.textContent = "Song Paused";
    }
}


// SECTION CHANGING FUNCTION

function showSection(sectionId) {

    document.querySelectorAll("section").forEach(section => {
        section.classList.add("hidden");
    });

    const nextPage = document.getElementById(sectionId);

    if (nextPage) {
        nextPage.classList.remove("hidden");
    } else {
        alert("Page not found: " + sectionId);
        return;
    }

    if (
        sectionId === "welcome" ||
        sectionId === "start"
    ) {
        if (music && music.paused) {
            startMusic();
        }
    }

    window.scrollTo(0, 0);
}


// FLOATING BALLOONS

for (let i = 0; i < 13; i++) {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.textContent =
        ["🎈", "🌻", "🎈", "💛"][i % 4];

    balloon.style.left =
        (Math.random() * 95) + "%";

    balloon.style.animationDelay =
        (Math.random() * 8) + "s";

    document.body.appendChild(balloon);
}


// CONFETTI ANIMATION

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let pieces = [];


// CANVAS SIZE

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


// CONFETTI BURST

function burst() {

    for (let i = 0; i < 100; i++) {

        pieces.push({

            x: window.innerWidth / 2,
            y: window.innerHeight / 2,

            vx: (Math.random() - 0.5) * 9,
            vy: (Math.random() - 0.8) * 10,

            size: 3 + Math.random() * 5,
            life: 70

        });

    }

}


// DRAW CONFETTI

function drawConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    pieces = pieces.filter(piece => piece.life-- > 0);

    pieces.forEach(piece => {

        piece.x += piece.vx;
        piece.y += piece.vy;

        piece.vy += 0.12;

        ctx.fillStyle = [
            "#ffda27",
            "#ffd65c",
            "#fff",
            "#171717"
        ][Math.floor(Math.random() * 4)];

        ctx.fillRect(
            piece.x,
            piece.y,
            piece.size,
            piece.size
        );

    });

    requestAnimationFrame(drawConfetti);

}

drawConfetti();


// ROMANTIC ENGLISH POEMS

const poems = [

    `In your smile, I lose my way,
In your thoughts, I spend my day.
A love I never dared to say,
Lives in my heart in a silent way. ❤️`,

    `Under the moonlit sky,
I dream of you every night.
Some feelings remain unspoken,
Yet my heart holds them tight. 🌙`,

    `Every time I see your face,
My heart skips a little beat.
You make my ordinary world,
Feel wonderfully sweet. 💌`,

    `Like a sunflower follows the sun,
My heart follows you alone.
Your smile brightens up my day,
Even when you're far away. 🌻`,

    `You are my sweetest secret,
My unspoken melody.
Though I may never say it,
You mean the world to me. ❤️`

];


// BALLOON POP AND POEM

function popBalloon(balloon, index) {

    if (balloon.classList.contains("balloon-pop")) {
        return;
    }

    balloon.classList.add("balloon-pop");

    const poemBox =
        balloon.parentElement.querySelector(".balloon-poem");

    poemBox.innerText = poems[index];

    setTimeout(function () {

        balloon.style.display = "none";

        poemBox.classList.remove("hidden");

        burst();

    }, 500);

}


// NEXT PAGE NAVIGATION

function nextSurprise() {

    showSection("sunflower");

}


// PROPOSAL RESPONSE

function proposalResponse(answer) {

    const message =
        document.getElementById("proposalMessage");

    if (answer === "accept") {

        message.innerText =
           "Thank you for understanding my feelings. ❤️ " +
           "At least, I finally expressed what was in my heart. " +
           "Now I feel so relaxed and happy because I don't have to hide my feelings anymore. 😊";
    } else {

        message.innerText =
        "That's okay. I understand your feelings. ❤️ " +
         "I just wanted you to know how special you are to me. " +
         "Okay, at least I expressed what was in my heart. " +
         "Now I feel a little relaxed and peaceful because I finally shared my feelings with you. 😊";

    }

    message.classList.remove("hidden");

    burst();

}


