// GameHub Particle Background
// Using canvas for smooth, high-performance interactive backdrop effects

window.GameHub = window.GameHub || {};

window.GameHub.Particles = (() => {
  let canvas;
  let ctx;
  let particlesList = [];
  let mouse = { x: null, y: null, radius: 150 };
  let animationFrameId = null;
  let isLightTheme = false;

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 1.5 + 1;
      
      // Cyber colors: cyan, purple, magenta
      const colors = ['#a855f7', '#06b6d4', '#ec4899'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      
      if (isLightTheme) {
        ctx.fillStyle = 'rgba(79, 70, 229, 0.4)'; // Subdued indigo for light mode
      } else {
        ctx.fillStyle = this.color;
      }
      ctx.fill();
    }

    update() {
      // Repel from mouse
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const forceX = (dx / distance) * force * 1.5;
          const forceY = (dy / distance) * force * 1.5;
          
          this.vx += forceX;
          this.vy += forceY;
        }
      }

      // Apply drag
      this.vx *= 0.95;
      this.vy *= 0.95;

      // Add minimum drift velocity
      const speed = Math.hypot(this.vx, this.vy);
      if (speed < 0.2) {
        this.vx += (Math.random() - 0.5) * 0.1;
        this.vy += (Math.random() - 0.5) * 0.1;
      }

      // Clamp speed
      const maxSpeed = 1.2;
      const currentSpeed = Math.hypot(this.vx, this.vy);
      if (currentSpeed > maxSpeed) {
        this.vx = (this.vx / currentSpeed) * maxSpeed;
        this.vy = (this.vy / currentSpeed) * maxSpeed;
      }

      this.x += this.vx;
      this.y += this.vy;

      // Wrap around edges
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Scale density based on screen resolution
    const density = Math.min(Math.floor((canvas.width * canvas.height) / 9000), 120);
    initParticles(density);
  }

  function initParticles(count) {
    particlesList = [];
    for (let i = 0; i < count; i++) {
      particlesList.push(new Particle(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      ));
    }
  }

  function connectParticles() {
    const maxDistance = 120;
    for (let i = 0; i < particlesList.length; i++) {
      for (let j = i + 1; j < particlesList.length; j++) {
        const p1 = particlesList[i];
        const p2 = particlesList[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          
          if (isLightTheme) {
            ctx.strokeStyle = `rgba(79, 70, 229, ${alpha})`;
          } else {
            // Gradient lines between adjacent nodes
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
          }
          
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesList.length; i++) {
      particlesList[i].update();
      particlesList[i].draw();
    }
    
    connectParticles();
    animationFrameId = requestAnimationFrame(drawFrame);
  }

  function init() {
    canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    resizeCanvas();
    
    window.addEventListener('resize', resizeCanvas);
    
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    drawFrame();
  }

  function setTheme(lightMode) {
    isLightTheme = lightMode;
  }

  return {
    init,
    setTheme
  };
})();
