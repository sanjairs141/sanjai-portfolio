import React, { useEffect, useRef } from 'react';
import './MagicalMouse.css';

const MagicalMouse = () => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const mouse = useRef({ x: 0, y: 0, moved: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.moved = true;
      
      // Add multiple particles per movement for a thicker streak
      for(let i = 0; i < 3; i++) {
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          size: Math.random() * 4 + 1,
          color: `hsl(${Math.random() * 60 + 240}, 100%, 70%)`, // Purples and blues
          speedX: (Math.random() - 0.5) * 2,
          speedY: (Math.random() - 0.5) * 2 + 1, // Slight downward drift
          life: 1
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.current.length; i++) {
        const p = particles.current[i];
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.fill();
        
        p.x += p.speedX;
        p.y += p.speedY;
        p.life -= 0.02; // Fade out speed
        p.size *= 0.95; // Shrink speed
        
        if (p.life <= 0 || p.size <= 0.1) {
          particles.current.splice(i, 1);
          i--;
        }
      }
      
      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="magical-mouse-canvas" />;
};

export default MagicalMouse;
