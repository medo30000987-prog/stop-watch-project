let startTime = 0;
let elapsed = 0;
let interval = null;
let running = false;
let lapCounter = 1;

const ring = document.querySelector(".ring-progress");
const circumference = 2 * Math.PI * 110;
ring.style.strokeDasharray = circumference;

function updateRing(ms){
    const seconds = (ms/1000)%60;
    const offset = circumference - (seconds/60) * circumference;
    ring.style.strokeDashoffset = offset;
}

function format(ms){
    const minutes = Math.floor(ms/60000);
    const seconds = Math.floor((ms%60000)/1000);
    const centiseconds = Math.floor((ms%1000)/10);

    return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(centiseconds).padStart(2,'0')}`;
}

function update(){
    elapsed = Date.now() - startTime;
    document.getElementById("mainTime").textContent = format(elapsed);
    updateRing(elapsed);
}

document.getElementById("startBtn").onclick = ()=>{
    if(running) return;
    running = true;
    startTime = Date.now() - elapsed;
    interval = setInterval(update,10);
    if(navigator.vibrate) navigator.vibrate(50);
};

document.getElementById("stopBtn").onclick = ()=>{
    running=false;
    clearInterval(interval);
    if(navigator.vibrate) navigator.vibrate([30,50,30]);
};

document.getElementById("resetBtn").onclick = ()=>{
    running=false;
    clearInterval(interval);
    elapsed=0;
    lapCounter=1;
    document.getElementById("mainTime").textContent="00:00.00";
    document.getElementById("laps").innerHTML="";
    ring.style.strokeDashoffset=circumference;
};

document.getElementById("lapBtn").onclick = ()=>{
    if(!running) return;
    const div=document.createElement("div");
    div.textContent=`Lap ${lapCounter++}  ${format(elapsed)}`;
    document.getElementById("laps").prepend(div);
    if(navigator.vibrate) navigator.vibrate(20);
};

if("serviceWorker" in navigator){
    navigator.serviceWorker.register("service-worker.js");
}