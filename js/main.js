// 40-Day Countdown Timer
const countdownDate = new Date();
countdownDate.setDate(countdownDate.getDate() + 40);

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;
  const days = Math.floor(distance / (1000*60*60*24));
  const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
  const minutes = Math.floor((distance % (1000*60*60))/(1000*60));
  const seconds = Math.floor((distance % (1000*60))/1000);

  daysEl.innerText = days;
  hoursEl.innerText = hours.toString().padStart(2,'0');
  minutesEl.innerText = minutes.toString().padStart(2,'0');
  secondsEl.innerText = seconds.toString().padStart(2,'0');

  if(distance < 0){ clearInterval(timerInterval); }
}
const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Snowfall Canvas
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const snowflakes = [];
for(let i=0;i<100;i++){ snowflakes.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*4+1, d:Math.random()*1}) }

function drawSnow(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='white'; ctx.beginPath();
  snowflakes.forEach(f=>{ ctx.moveTo(f.x,f.y); ctx.arc(f.x,f.y,f.r,0,Math.PI*2,true); });
  ctx.fill(); updateSnow(); requestAnimationFrame(drawSnow);
}
function updateSnow(){ snowflakes.forEach(f=>{ f.y += Math.pow(f.d,2)+0.5; f.x += Math.sin(f.d); if(f.y>canvas.height){ f.y=0; f.x=Math.random()*canvas.width; } }); }
drawSnow();

// Wolf Eyes Cursor Tracking
document.addEventListener('mousemove', e => {
  const eyes = document.querySelector('.wolf-eyes');
  eyes.style.left = e.clientX + 'px';
  eyes.style.top = e.clientY + 'px';
});

// Background Video Rotation
const videoFiles = [
  'videos/video1.mp4',
  'videos/video2.mp4',
  'videos/video3.mp4',
  'videos/video4.mp4',
  'videos/video5.mp4'
];
let currentVideo = 0;
const bgVideo = document.getElementById('bgVideo');

setInterval(() => {
  currentVideo = (currentVideo + 1) % videoFiles.length;
  bgVideo.src = videoFiles[currentVideo];
  bgVideo.play();
}, 15000); // Switch video every 15 seconds