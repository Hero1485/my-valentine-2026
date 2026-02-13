function moveButton(button) {
    // Kinukuha ang screen size
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Kinukuha ang button size
    const btnWidth = button.offsetWidth;
    const btnHeight = button.offsetHeight;

    // Random position na hindi lalabas sa screen
    const newX = Math.random() * (width - btnWidth);
    const newY = Math.random() * (height - btnHeight);

    button.style.position = "fixed";
    button.style.left = newX + "px";
    button.style.top = newY + "px";
}

function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    triggerConfetti();
}

function goToStep3() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    triggerConfetti();
}

function finalStep() {
    document.getElementById('step3').classList.remove('active');
    document.getElementById('finalMessage').style.display = 'block';
    triggerConfetti();
    for(let i=0; i<3; i++) setTimeout(triggerConfetti, 500 * i);
}

function triggerConfetti() {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
}

// Falling hearts animation
setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '-20px';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 300);

// Add fall animation to CSS dynamically
const style = document.createElement('style');
style.innerHTML = `@keyframes fall { to { transform: translateY(110vh); } }`;
document.head.appendChild(style);