// ---------------- START BUTTON ----------------
const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const birthdayLayout = document.getElementById("birthday-layout");
const birthdayName = document.getElementById("birthday-name");
const music = document.getElementById("birthday-music");

// Color palette for confetti/blasts and name
const colors = ["#ff4d4d","#2bb7b3","#8cc63e","#ffd700","#ff69b4"];

// Start button click
startBtn.addEventListener("click", ()=>{
    startScreen.style.display = "none";
    birthdayLayout.style.display = "block";
    startConfetti();

    // Play music safely
    music.currentTime = 0;
    music.play().catch(function(error){
        console.log("Music play blocked:", error);
    });
});

// ---------------- BIRTHDAY BLAST FUNCTION ----------------
function birthdayBlast(x, y, container){
    for(let i=0;i<50;i++){
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
        confetti.style.left = x + "px";
        confetti.style.top = y + "px";
        confetti.style.width = confetti.style.height = (4 + Math.random()*6) + "px";

        const angle = Math.random()*2*Math.PI;
        const speed = 50 + Math.random()*100;
        const vx = Math.cos(angle)*speed;
        const vy = Math.sin(angle)*speed;

        let startTime = null;
        function animate(time){
            if(!startTime) startTime = time;
            const t = (time - startTime)/1000;
            confetti.style.transform = `translate(${vx*t}px, ${vy*t + 0.5*200*t*t}px) rotate(${t*360}deg)`;
            confetti.style.opacity = `${1 - t/2}`;
            if(t<2) requestAnimationFrame(animate);
            else confetti.remove();
        }
        requestAnimationFrame(animate);
        container.appendChild(confetti);
    }

    if(birthdayName && container===birthdayLayout){
        const moveX = (Math.random()-0.5)*20;
        const moveY = (Math.random()-0.5)*20;
        const color = colors[Math.floor(Math.random()*colors.length)];
        birthdayName.style.transform = `translate(${moveX}px, ${moveY}px)`;
        birthdayName.style.color = color;

        setTimeout(()=>{
            birthdayName.style.transform = `translate(0,0)`;
            birthdayName.style.color = '#d94c5c';
        }, 300);
    }
}

// ---------------- CLICK BLAST ON START SCREEN ----------------
startScreen.addEventListener("click", (e)=>{
    birthdayBlast(e.clientX, e.clientY, startScreen);
});

// ---------------- CLICK BLAST ON BIRTHDAY LAYOUT ----------------
birthdayLayout.addEventListener("click", (e)=>{
    birthdayBlast(e.clientX, e.clientY, birthdayLayout);
});

// ---------------- BIRTHDAY CONFETTI (Entire Page) ----------------
function createConfetti(){
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);
    confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = -10 + "px";

    const angle = Math.random()*Math.PI/4 - Math.PI/8;
    const speed = 100 + Math.random()*100;
    const vx = Math.sin(angle)*speed;
    const vy = speed;

    let startTime = null;
    function animate(time){
        if(!startTime) startTime = time;
        const t = (time - startTime)/1000;
        confetti.style.transform = `translate(${vx*t}px, ${vy*t + 0.5*100*t*t}px) rotate(${t*360}deg)`;
        confetti.style.opacity = `${1 - t/5}`;
        if(t<5) requestAnimationFrame(animate);
        else confetti.remove();
    }
    requestAnimationFrame(animate);
}

let confettiInterval;
function startConfetti(){
    confettiInterval = setInterval(createConfetti, 150);
}