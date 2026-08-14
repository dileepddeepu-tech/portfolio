import { useEffect, useRef } from 'react';

export default function CanvasParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];
    let nebulae = [];
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = {
      x: null,
      y: null,
      radius: 140,
    };

    const isDark = () => document.documentElement.classList.contains('dark');

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initSpace();
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Nebula glow blobs
    class Nebula {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 200 + 150;
        this.color = Math.random() > 0.5 ? 'rgba(99, 102, 241, 0.04)' : 'rgba(139, 92, 246, 0.04)';
        this.vx = (Math.random() - 0.5) * 0.1;
        this.vy = (Math.random() - 0.5) * 0.1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -this.radius) this.x = width + this.radius;
        if (this.x > width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = height + this.radius;
        if (this.y > height + this.radius) this.y = -this.radius;
      }

      draw() {
        if (!isDark()) return; // Nebula is only shown in dark mode
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Twinkling space stars
    class Star {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.12;
        this.vy = (Math.random() - 0.5) * 0.12;
        this.radius = Math.random() * 1.5 + 0.5;
        this.baseAlpha = Math.random() * 0.5 + 0.15;
        this.alpha = this.baseAlpha;
        this.twinkleSpeed = Math.random() * 0.01 + 0.003;
        this.direction = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Twinkling shimmer effect
        this.alpha += this.twinkleSpeed * this.direction;
        if (this.alpha > 0.75 || this.alpha < 0.1) {
          this.direction = -this.direction;
        }

        // Connect to mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            // Gravitational pull slightly towards mouse
            this.x -= (dx / dist) * force * 0.4;
            this.y -= (dy / dist) * force * 0.4;
          }
        }
      }

      draw() {
        const starColor = isDark()
          ? `rgba(255, 255, 255, ${this.alpha})`
          : `rgba(99, 102, 241, ${this.alpha * 1.2})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = starColor;
        ctx.fill();
      }
    }

    const initSpace = () => {
      stars = [];
      nebulae = [];

      // Density equations
      const starDensity = Math.min(130, Math.floor((width * height) / 10000));
      for (let i = 0; i < starDensity; i++) {
        stars.push(new Star());
      }

      // Generate 3 large nebula clouds
      for (let i = 0; i < 3; i++) {
        nebulae.push(new Nebula());
      }
    };

    const drawConnections = () => {
      const maxDistance = 110;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const s1 = stars[i];
          const s2 = stars[j];
          const dx = s1.x - s2.x;
          const dy = s1.y - s2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.15 * Math.min(s1.alpha, s2.alpha);
            
            // Neon constellation link lines
            const strokeColor = isDark()
              ? `rgba(139, 92, 246, ${alpha})`
              : `rgba(99, 102, 241, ${alpha * 1.5})`;

            ctx.beginPath();
            ctx.moveTo(s1.x, s1.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      // Background colors
      ctx.fillStyle = isDark() ? '#050816' : '#F9FAFB';
      ctx.fillRect(0, 0, width, height);

      // Render nebulas first
      nebulae.forEach((n) => {
        n.update();
        n.draw();
      });

      // Render stars
      stars.forEach((s) => {
        s.update();
        s.draw();
      });

      drawConnections();
      animationFrameId = requestAnimationFrame(animate);
    };

    initSpace();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block pointer-events-none" />;
}
