import React, { useEffect, useRef } from 'react';

export default function Constellation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Points that vaguely form N D L S
    const generateNDLSPoints = () => {
      const points = [];
      const centerX = width / 2;
      const centerY = height / 2;
      
      const letterWidth = Math.min(width * 0.1, 80);
      const spacing = letterWidth * 1.5;
      const startX = centerX - (spacing * 1.5);
      
      const addPoint = (lx, ly) => {
        points.push({
          x: lx,
          y: ly,
          isLetter: true,
          baseX: lx,
          baseY: ly,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2
        });
      };

      // Helper to draw a line of stars
      const addLine = (x1, y1, x2, y2, numPoints) => {
        for (let i = 0; i <= numPoints; i++) {
          addPoint(x1 + (x2 - x1) * (i / numPoints), y1 + (y2 - y1) * (i / numPoints));
        }
      };

      const top = centerY - letterWidth;
      const bottom = centerY + letterWidth;
      
      // N
      let x = startX;
      addLine(x, bottom, x, top, 5);
      addLine(x, top, x + letterWidth, bottom, 6);
      addLine(x + letterWidth, bottom, x + letterWidth, top, 5);

      // D
      x += spacing;
      addLine(x, top, x, bottom, 5);
      addLine(x, top, x + letterWidth * 0.8, top, 3);
      addLine(x + letterWidth * 0.8, top, x + letterWidth, centerY, 3);
      addLine(x + letterWidth, centerY, x + letterWidth * 0.8, bottom, 3);
      addLine(x + letterWidth * 0.8, bottom, x, bottom, 3);

      // L
      x += spacing;
      addLine(x, top, x, bottom, 5);
      addLine(x, bottom, x + letterWidth, bottom, 4);

      // S
      x += spacing;
      addLine(x + letterWidth, top, x, top, 3);
      addLine(x, top, x, centerY, 2);
      addLine(x, centerY, x + letterWidth, centerY, 3);
      addLine(x + letterWidth, centerY, x + letterWidth, bottom, 2);
      addLine(x + letterWidth, bottom, x, bottom, 3);

      return points;
    };

    const initParticles = () => {
      particles = [];
      
      // Add random background stars
      const numRandomStars = Math.floor((width * height) / 8000);
      for (let i = 0; i < numRandomStars; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          isLetter: false,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 1.5 + 0.5
        });
      }

      // Add NDLS stars
      const ndlsStars = generateNDLSPoints();
      particles = [...particles, ...ndlsStars];
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges for random stars, gently keep letter stars near base
        if (p.isLetter) {
          const dx = p.baseX - p.x;
          const dy = p.baseY - p.y;
          p.x += dx * 0.01;
          p.y += dy * 0.01;
        } else {
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isLetter ? 1.5 : p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isLetter ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.4)';
        ctx.fill();
      });

      // Draw connections
      const connectionRadius = 120;
      
      for (let i = 0; i < particles.length; i++) {
        // Connect to mouse
        const p1 = particles[i];
        const distToMouse = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
        
        if (distToMouse < connectionRadius) {
          // If it's close to mouse, it lights up more
          if (p1.isLetter) {
            ctx.beginPath();
            ctx.arc(p1.x, p1.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${1 - distToMouse / connectionRadius})`;
            ctx.fill();
          }

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            
            // Only connect stars that are near each other AND near the mouse
            if (dist < 60) {
              const opacity = (1 - distToMouse / connectionRadius) * (1 - dist / 60) * 0.8;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              // Letters get a bluish/golden tint connection, random stars get white
              if (p1.isLetter && p2.isLetter) {
                 ctx.strokeStyle = `rgba(150, 200, 255, ${opacity})`;
                 ctx.lineWidth = 1.5;
              } else {
                 ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.5})`;
                 ctx.lineWidth = 0.5;
              }
              ctx.stroke();
            }
          }
        }
      }

      requestAnimationFrame(draw);
    };

    initParticles();
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-auto"
      style={{ background: 'linear-gradient(to bottom right, #020617, #0f172a, #020617)' }}
    />
  );
}
