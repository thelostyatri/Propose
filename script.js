function startJourney() {
    document.getElementById('bg-music').play();
    document.getElementById('landing').classList.add('hidden');
    document.getElementById('quiz').classList.remove('hidden');
}

function nextQuestion() {
    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('gallery').classList.remove('hidden');
}

function wrongAnswer() {
    alert("Wrong! I'm the lucky one to have you! 😉");
}

function showFinal() {
    document.getElementById('gallery').classList.add('hidden');
    document.getElementById('final').classList.remove('hidden');
}

function moveButton() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

function celebrate() {
    // Heart Confetti Explosion
    var end = Date.now() + (5 * 1000);
    var colors = ['#ff4d6d', '#ff758f', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    setTimeout(() => {
        alert("Yay! ❤️ See you on our big day!");
    }, 1000);
}
