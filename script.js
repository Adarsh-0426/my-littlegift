
// =====================================
// 1. OPEN THE GIFT
// =====================================

const openGift = document.getElementById("openGift");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

openGift.addEventListener("click", function () {

    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startHearts();
    typeLetter();

});


// =====================================
// 2. PHOTO DATA
// =====================================

const photos = [
    {
        src: "./our1.jpeg",
        caption: "A beautiful memory ❤️"
    },
    {
        src: "./our2.jpeg",
        caption: "A cute memory 💖"
    },
    {
        src: "./our3.jpeg",
        caption: "One of my favourite moments 🌸"
    }
];


// =====================================
// 3. SLIDESHOW
// =====================================

let currentSlide = 0;

const slideImage = document.getElementById("slideImage");
const slideCounter = document.getElementById("slideCounter");

function showSlide(index) {

    currentSlide = (index + photos.length) % photos.length;

    slideImage.src = photos[currentSlide].src;

    slideCounter.textContent =
        `${currentSlide + 1} / ${photos.length}`;

}

document.getElementById("nextSlide").addEventListener("click", function () {

    showSlide(currentSlide + 1);

});

document.getElementById("previousSlide").addEventListener("click", function () {

    showSlide(currentSlide - 1);

});


// Automatic slideshow

setInterval(function () {

    if (!mainContent.classList.contains("hidden")) {
        showSlide(currentSlide + 1);
    }

}, 4000);


// =====================================
// 4. PHOTO GALLERY
// =====================================

const gallery = document.getElementById("gallery");

photos.forEach(function (photo) {

    const card = document.createElement("div");

    card.className = "photo-card";

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = "A special memory";
    image.loading = "lazy";

    const caption = document.createElement("p");
    caption.textContent = photo.caption;

    card.appendChild(image);
    card.appendChild(caption);

    gallery.appendChild(card);

});


// =====================================
// 5. PERSONAL LETTER
// =====================================

// Change this message to your own!

const message = `Shavu me na khup lucky ahe ki tu majya life madhe ahes .
Me na tujya var khup prem karto baby girl majya kad words nahi ahet he explain karayla ki me kiti lucky aahe 
aani tujya var prem karto tya sathi 💘🫠
Shavu tu majya life madhe aahes naa mahnun mee khup jast happy aahee.
You are the best and precious person in my life myy love.
For you I can do anything my sweet baby girl
and Your my everything my love.
I love you sooo sooo so soo much my wife 🫂❤️
I love you more than anything in this world my baby girl 💘

Thank you for being you my baby girl ❤️`;


let letterIndex = 0;

function typeLetter() {

    const letterText = document.getElementById("letterText");

    if (letterIndex < message.length) {

        letterText.textContent += message.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter, 45);

    }

}


// =====================================
// 6. FINAL SURPRISE
// =====================================

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", function () {

    surpriseMessage.classList.remove("hidden");

    surpriseButton.textContent = "You are special ❤️";

    startHearts();

});


// =====================================
// 7. FLOATING HEART ANIMATION
// =====================================

function startHearts() {

    const container = document.getElementById("hearts");

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("span");

        heart.className = "heart";
        heart.textContent = "💗";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        container.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 7000);

    }

}
