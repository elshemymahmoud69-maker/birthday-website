/* ==========================================
   TERMINAL
========================================== */

const terminalBody =
document.getElementById("terminalBody");

const specialMessage =
document.getElementById("specialMessage");

const specialText =
document.getElementById("specialText");

const openBtnContainer =
document.getElementById("openBtnContainer");

const bgMusic =
document.getElementById("bgMusic");

/* ==========================================
   TERMINAL CONTENT
========================================== */

const terminalLines = [

    "Initializing birthday protocol...",

    "Loading memories...",

    "Checking smile database...",

    "Searching for the prettiest girl...",

    "Match found ✅",

    "Preparing surprise..."
];

const finalMessage =

`Hey Maloka ❤️

if you're reading this...

that means the surprise worked ✨

I made this just for you.`;

/* ==========================================
   TYPEWRITER
========================================== */

async function typeLine(text){

    const line =
    document.createElement("div");

    line.className =
    "terminal-line";

    terminalBody.appendChild(line);

    for(let i=0;i<text.length;i++){

        line.innerHTML +=
        text[i];

        await sleep(25);
    }
}

function sleep(ms){

    return new Promise(resolve =>
        setTimeout(resolve,ms)
    );
}

async function startTerminal(){

    const header =
    document.createElement("div");

    header.className =
    "terminal-line";

    header.innerHTML =

    `<span class="prompt-user">
        Maloka
    </span>

    @birthday

    <span class="prompt-path">
        ~
    </span>

    ❯`;

    terminalBody.appendChild(header);

    await sleep(600);

    for(const line of terminalLines){

        await typeLine(line);

        await sleep(300);
    }

    await sleep(600);

    specialText.innerHTML =
    finalMessage.replace(/\n/g,"<br>");

    specialMessage.classList.add(
        "show"
    );

    openBtnContainer.classList.add(
        "show"
    );
}

/* ==========================================
   OPEN BUTTON
========================================== */

function scrollToCake(){

    document
    .getElementById("cake-section")
    .style.display = "flex";

    document
    .getElementById("cake-section")
    .scrollIntoView({

        behavior:"smooth"
    });

    if(bgMusic){

        bgMusic.play();
    }
}

/* ==========================================
   CAKE
========================================== */

let cakeClicked = false;
function cutCake(){

    if(cakeClicked)
        return;

    cakeClicked = true;

    const wrapper =
    document.getElementById("cakeWrapper");

    const cutLine =
    document.getElementById("cutLine");

    wrapper.classList.add("cut");
    wrapper.classList.add("cut");

document.getElementById(
    "flame1"
).style.opacity = "0";

document.getElementById(
    "flame2"
).style.opacity = "0";

document.getElementById(
    "flame3"
).style.opacity = "0";

spawnFlowers();
    spawnFlowers();


      
    setTimeout(() => {

        document
        .getElementById("scrapbook-section")
        .style.display = "flex";

        document
        .getElementById("scrapbook-section")
        .scrollIntoView({

            behavior:"smooth"

        });

    },1200);

}
/* ==========================================
   PHOTOS
========================================== */

const photos = [

{
src:"images/photo1.jpg",
message:" Every picture of you is my favorite ♥️"
},

{
src:"images/photo2.jpg",
message:"My eyes always turn into hearts whenever I look at you ♥️✨"
},

{
src:"images/photo3.jpg",
message:"Beautiful as always🌹♥️"
},

{
src:"images/photo4.jpg",
message:"بجد بقي ليه عيونك قناصة ومتراعيش الجريح💫♥️ "
},

{
src:"images/photo5.jpg",
message:"بحب كل مره خرجنا فيها وكل مرة بشوفك بتبقي تحفة بحب كل حاجه فيكي✨♥️"
},

{
src:"images/photo6.jpg",
message:"ابتسامتك دي احلي حاجه انا ممكن اشوفها بتبقي اكتر حاجه بتفرحني واكتر حاجه جميله الواحد ممكن يشوفها عامة لان معتقدش ان في حاجه احلي واجمل من كدا 💫"
},

{
src:"images/photo7.jpg",
message:"I absolutely adore your soft, beautiful features. You are truly the most beautiful thing that has ever happened to me ♥️♥️♥️"
},

{
src:"images/photo8.jpg",
message:"Your beauty is simply irresistible ♥️🎉"
},

{
src:"images/photo9.jpg",
message:"The cutest thing ever 😊♥️"
},

{
src:"images/photo10.jpg",
message:"انتي جميله اووي وكيوت اوي وبحب ضحكتك دي اوي شكرا علي كل اللحظات اللي بينا كل سنه وانتي اجمل واحلي ملوكة ♥️🎂"
}

];

let flippedCount = 0;

function createPhotos(){

    const grid =
    document.getElementById(
        "photosGrid"
    );

    photos.forEach(photo=>{

        const card =
        document.createElement(
            "div"
        );

        card.className =
        "photo-card";

        card.innerHTML =

        `
        <div class="card-inner">

            <div class="card-front">

                <img src="${photo.src}">

            </div>

            <div class="card-back">

                ${photo.message}

            </div>

        </div>
        `;

        card.addEventListener(
            "click",
            ()=>{

                card.classList.toggle(
                    "flipped"
                );

                if(
                    !card.dataset.counted
                ){

                    flippedCount++;

                    card.dataset.counted =
                    "true";

                    checkAllOpened();
                }

            }
        );

        grid.appendChild(card);

    });

}

/* ==========================================
   CHECK ALL OPENED
========================================== */

function checkAllOpened(){

    if(
        flippedCount !==
        photos.length
    )
    return;

    setTimeout(()=>{

        document
        .getElementById(
            "loading-section"
        )
        .style.display =
        "flex";

        document
        .getElementById(
            "loading-section"
        )
        .scrollIntoView({

            behavior:"smooth"

        });

    },3500);


    setTimeout(()=>{

        document
        .getElementById(
            "message-section"
        )
        .style.display =
        "flex";

        document
        .getElementById(
            "message-section"
        )
        .scrollIntoView({

            behavior:"smooth"
        });

    },5000);
}

/* ==========================================
   START
========================================== */

window.onload = ()=>{


    createPhotos();

};
function spawnFlowers(){

    const emojis = [
        "🌹",
        "❤️",
        "🌸",
        "💖",
        "💕",
        "✨"
    ];

    setInterval(() => {

        const flower =
        document.createElement("div");

        flower.innerHTML =
        emojis[
            Math.floor(
                Math.random() *
                emojis.length
            )
        ];

        flower.style.position =
        "fixed";

        flower.style.left =
        Math.random() * 100 +
        "vw";

        flower.style.bottom =
        "-20px";

        flower.style.fontSize =
        (25 + Math.random()*20)
        + "px";

        flower.style.zIndex =
        "99999";

        flower.style.pointerEvents =
        "none";

        document.body
        .appendChild(flower);

        let pos = -20;

        const anim =
        setInterval(() => {

            pos += 5;

            flower.style.bottom =
            pos + "px";

            if(
                pos >
                window.innerHeight
            ){

                clearInterval(anim);

                flower.remove();
            }

        },20);

    },300);

}
document.addEventListener(
    "visibilitychange",
    () => {

        if(document.hidden){

            bgMusic.pause();

        }else{

            bgMusic.play()
            .catch(()=>{});

        }

    }
);
/* =========================================
   PASSCODE
========================================= */

let currentPass = "";

/* الترمنال يبقى مخفي */

document.getElementById(
    "terminal-section"
).style.display = "none";

function addNumber(num){

    if(currentPass.length >= 4)
    return;

    currentPass += num;

    updateDisplay();
}

function clearPass(){

    currentPass = "";

    updateDisplay();
}

function updateDisplay(){

    let formatted = "";

    for(let i = 0;
        i < currentPass.length;
        i++){

        formatted +=
        currentPass[i];
    }

    if(currentPass.length <= 2){

        formatted += " / ";
    }

    document.getElementById(
        "passDisplay"
    ).innerText = formatted;
}

function checkPass(){

    /* الباسورد */

    if(currentPass === "1006"){

        document.getElementById(
            "passcode-section"
        ).style.display = "none";

        document.getElementById(
            "terminal-section"
        ).style.display = "flex";

        startTerminal();

    }else{

        alert(
        "Wrong Passcode ❤️");
    }
}