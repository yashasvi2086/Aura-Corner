import React, { useEffect, useRef } from 'react';

export default function CanvasBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const particleCount = 50;
    const particles = [];

    const getThemeColor = () => {
      switch (theme) {
        case 'ghibli': return [52, 211, 153]; // emerald leaf
        case 'underwater': return [56, 189, 248]; // cyan ocean
        case 'nature': return [163, 230, 53]; // lime pollen
        case 'dessert': return [244, 114, 182]; // pastel pink
        case 'vaporwave': return [6, 182, 212]; // cyan neon
        case 'sakura': return [251, 113, 133];
        case 'matcha': return [52, 211, 153];
        case 'cyber': return [56, 189, 248];
        case 'midnight': return [244, 63, 94];
        default: return [236, 72, 153];
      }
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 4 + 1.5;
        this.speedX = (Math.random() - 0.5) * 0.5;

        // Direction based on theme (Underwater bubbles float UP, Ghibli leaves sway sideways/down)
        if (theme === 'underwater') {
          this.speedY = -Math.random() * 1.2 - 0.4;
        } else if (theme === 'ghibli') {
          this.speedY = Math.random() * 0.6 + 0.2; // falling leaf
        } else {
          this.speedY = -Math.random() * 0.5 - 0.2;
        }

        this.alpha = Math.random() * 0.6 + 0.2;
        this.pulse = Math.random() * 0.02 + 0.005;
        this.pulseDir = 1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.03;
      }

      update() {
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        const parallaxX = (mouse.x - width / 2) * 0.01;
        const parallaxY = (mouse.y - height / 2) * 0.01;

        this.x += this.speedX + parallaxX * 0.1;
        this.y += this.speedY + parallaxY * 0.1;
        this.rotation += this.rotSpeed;

        this.alpha += this.pulse * this.pulseDir;
        if (this.alpha > 0.8 || this.alpha < 0.2) {
          this.pulseDir *= -1;
        }

        if (this.y < -15) this.y = height + 15;
        if (this.y > height + 15) this.y = -15;
        if (this.x < -15) this.x = width + 15;
        if (this.x > width + 15) this.x = -15;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        const [r, g, b] = getThemeColor();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.alpha})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.8)`;

        if (theme === 'underwater') {
          // Hollow glowing bubble
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${this.alpha})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, this.size * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (theme === 'ghibli') {
          // Leaf shape
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size * 1.8, this.size * 0.8, Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (theme === 'dessert') {
          // Cute heart / sprinkle shape
          ctx.beginPath();
          ctx.arc(-this.size * 0.4, 0, this.size * 0.6, Math.PI, 0, false);
          ctx.arc(this.size * 0.4, 0, this.size * 0.6, Math.PI, 0, false);
          ctx.lineTo(0, this.size * 1.2);
          ctx.closePath();
          ctx.fill();
        } else {
          // Sparkling 4-point star
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.lineTo(Math.cos((i * Math.PI) / 2) * this.size * 2, Math.sin((i * Math.PI) / 2) * this.size * 2);
            ctx.lineTo(Math.cos(((i + 0.5) * Math.PI) / 2) * (this.size * 0.6), Math.sin(((i + 0.5) * Math.PI) / 2) * (this.size * 0.6));
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <div id="canvas-container"><canvas ref={canvasRef} /></div>;
}
