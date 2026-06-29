// GameHub Custom Gaming Cursor
// Handles coordinates tracking, smooth trailing using LERP, hover scaling, and click ripple effects

window.GameHub = window.GameHub || {};

window.GameHub.Cursor = (() => {
  let dot;
  let ring;
  
  let mouse = { x: 0, y: 0 };
  let ringPos = { x: 0, y: 0 };
  let isHovered = false;
  let isPressed = false;
  let isTouchDevice = false;

  function lerp(start, end, amt) {
    return (1 - amt) * start + amt * end;
  }

  function updateCursor() {
    if (isTouchDevice) return;

    // Render dot immediately at mouse coordinates
    if (dot) {
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
    }

    // Lerp ring for a smooth trailing effect
    ringPos.x = lerp(ringPos.x, mouse.x, 0.15);
    ringPos.y = lerp(ringPos.y, mouse.y, 0.15);

    if (ring) {
      let scale = 1;
      if (isPressed) scale = 0.8;
      else if (isHovered) scale = 1.6;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) scale(${scale})`;
    }

    requestAnimationFrame(updateCursor);
  }

  function init() {
    // Detect touch device
    isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    
    dot = document.getElementById('cursor-dot');
    ring = document.getElementById('cursor-ring');

    if (isTouchDevice) {
      if (dot) dot.style.display = 'none';
      if (ring) ring.style.display = 'none';
      return;
    }

    // Set initial position
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mousedown', () => {
      isPressed = true;
      if (ring) ring.classList.add('pressed');
    });

    window.addEventListener('mouseup', () => {
      isPressed = false;
      if (ring) ring.classList.remove('pressed');
    });

    // Setup hover listeners using event delegation
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, .game-card, .clickable, input, select, textarea, .nav-pill, .swiper-btn');
      if (target) {
        isHovered = true;
        if (ring) ring.classList.add('hover');
        if (dot) dot.classList.add('hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest('a, button, .game-card, .clickable, input, select, textarea, .nav-pill, .swiper-btn');
      if (target) {
        isHovered = false;
        if (ring) ring.classList.remove('hover');
        if (dot) dot.classList.remove('hover');
      }
    });

    // Click ripples
    document.addEventListener('click', (e) => {
      createClickRipple(e.clientX, e.clientY);
    });

    // Hide default cursor
    document.body.classList.add('custom-cursor-active');

    // Run animation frame loop
    requestAnimationFrame(updateCursor);
  }

  function createClickRipple(x, y) {
    if (isTouchDevice) return;

    const ripple = document.createElement('div');
    ripple.className = 'cursor-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    document.body.appendChild(ripple);

    // Remove element after animation finishes (0.6s in CSS)
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  return {
    init
  };
})();
