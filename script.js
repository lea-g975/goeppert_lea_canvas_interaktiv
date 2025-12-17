const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');
const stars = [];
const mouse = { x: -1000, y: -1000 };

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Maus-Events
canvas.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
canvas.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

// Sterne generieren
for (let i = 0; i < 200; i++) stars.push({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 2 + 1,
  opacity: 0.5
});

// Mond-Funktion
function moon(x, y, r) {
  context.shadowBlur = 0; // kein Glow
  context.beginPath();
  context.arc(x, y, r, 0, Math.PI*2);
  context.fillStyle = '#f5f3ce';
  context.fill();
}

// Animation
function animate() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  
  // Mond zeichnen
  moon(canvas.width - 150, 100, 50);

  // Sterne
  stars.forEach(s => {
    const distance = Math.hypot(s.x - mouse.x, s.y - mouse.y);

    if (distance < 100) { // Hover
      s.opacity = Math.min(s.opacity + 0.05, 1);
      s.currentRadius = s.r * 2;
      context.shadowBlur = 15; 
      context.shadowColor = 'white';
    } else {
      s.opacity = Math.max(s.opacity - 0.01, 0.5);
      s.currentRadius = s.r;
      context.shadowBlur = 0;
    }

    context.beginPath();
    context.arc(s.x, s.y, s.currentRadius, 0, Math.PI*2);
    context.fillStyle = `rgba(255,255,255,${s.opacity})`;
    context.fill();
  });

  requestAnimationFrame(animate);
}

animate();
