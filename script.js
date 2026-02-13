function moveButton(button) {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Iwasan lumabas sa gilid (padding)
    const newX = Math.random() * (width - button.offsetWidth - 30);
    const newY = Math.random() * (height - button.offsetHeight - 30);

    button.style.position = "fixed";
    button.style.left = Math.max(15, newX) + "px";
    button.style.top = Math.max(15, newY) + "px";
}

function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
}

function goToStep3() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
}

function finalStep() {
    document.getElementById('step3').classList.remove('active');
    document.getElementById('finalMessage').classList.add('active');
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
}
