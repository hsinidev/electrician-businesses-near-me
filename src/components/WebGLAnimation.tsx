"use client";
import React, { useRef, useEffect } from "react";

interface WebGLAnimationProps {
  type: 
    | "iot"
    | "cctv"
    | "fire"
    | "alarm"
    | "network"
    | "electronics"
    | "access"
    | "api"
    | "bms"
    | "ups";
}

export const WebGLAnimation: React.FC<WebGLAnimationProps> = ({ type }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Dynamic color parsing from CSS variables
    const styles = getComputedStyle(document.documentElement);
    const accentHex = styles.getPropertyValue("--accent-color").trim() || "#00E5FF";
    
    const hexToRgb = (hex: string) => {
      const clean = hex.replace("#", "");
      if (clean.length !== 6) return { r: 0, g: 229, b: 255 };
      return {
        r: parseInt(clean.substring(0, 2), 16),
        g: parseInt(clean.substring(2, 4), 16),
        b: parseInt(clean.substring(4, 6), 16),
      };
    };

    const accentRgb = hexToRgb(accentHex);
    const accentColor = accentHex;
    const accentColorAlpha = (alpha: number) => `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${alpha})`;

    // Common particle structures
    let particles: any[] = [];
    let extraVal = 0;

    // Initialize based on type
    if (type === "iot") {
      // Orbiting IoT nodes
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2 + 1,
          pulse: Math.random() * Math.PI,
          pulseSpeed: 0.02 + Math.random() * 0.02,
        });
      }
    } else if (type === "cctv") {
      // Volumetric scan sweep line
      extraVal = 0; // sweep angle
    } else if (type === "fire") {
      // Thermal rising grid
      for (let i = 0; i < 30; i++) {
        particles.push({
          x: Math.random() * width,
          y: height + Math.random() * 20,
          vy: -(Math.random() * 1.2 + 0.4),
          size: Math.random() * 3 + 2,
          colorVal: Math.random(), // blend between cyan and deep gray
        });
      }
    } else if (type === "alarm") {
      // Laser perimeter beams
      for (let i = 0; i < 5; i++) {
        particles.push({
          y: (height / 6) * (i + 1),
          phase: Math.random() * Math.PI * 2,
          speed: 0.01 + Math.random() * 0.02,
          direction: i % 2 === 0 ? 1 : -1,
        });
      }
    } else if (type === "network") {
      // Network switches routing packets
      // Define static nodes
      const nodesCount = 12;
      for (let i = 0; i < nodesCount; i++) {
        particles.push({
          x: (width / 5) * (1 + (i % 4)) + (Math.random() - 0.5) * 40,
          y: (height / 4) * (1 + Math.floor(i / 4)) + (Math.random() - 0.5) * 40,
          radius: 4,
          connections: [],
        });
      }
      // Link nodes
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < width / 3) {
            particles[i].connections.push(j);
          }
        }
      }
    } else if (type === "electronics") {
      // Circuit logic board traces
      for (let i = 0; i < 15; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        const length = Math.random() * 150 + 50;
        const angle = Math.random() > 0.5 ? 0 : Math.PI / 4; // horizontal or 45deg
        particles.push({
          x1: startX,
          y1: startY,
          x2: startX + Math.cos(angle) * length,
          y2: startY + Math.sin(angle) * length,
          progress: Math.random(),
          speed: 0.005 + Math.random() * 0.01,
        });
      }
    } else if (type === "access") {
      // Gate scanner pulses
      particles = [
        { radius: 10, maxRadius: 160, speed: 1.5, opacity: 1 },
        { radius: 60, maxRadius: 160, speed: 1.5, opacity: 0.7 },
        { radius: 110, maxRadius: 160, speed: 1.5, opacity: 0.4 },
      ];
    } else if (type === "api") {
      // API requests ascending
      for (let i = 0; i < 15; i++) {
        particles.push({
          x: Math.random() * width,
          y: height + Math.random() * 40,
          speed: Math.random() * 1.5 + 0.8,
          label: ["GET /telemetry", "POST /lock", "GET /status", "WS_SYNC", "MQTT_PUB", "JSON_PAYLOAD"][
            Math.floor(Math.random() * 6)
          ],
          opacity: Math.random() * 0.5 + 0.5,
        });
      }
    } else if (type === "bms") {
      // Wireframe heat zone grids
      extraVal = 0;
    } else if (type === "ups") {
      // Sine wave voltage curve
      extraVal = 0;
    }

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(4, 6, 11, 0.9)";
      ctx.fillRect(0, 0, width, height);

      // Dot background grid
      ctx.fillStyle = accentColorAlpha(0.03);
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          ctx.fillRect(x, y, 1, 1);
        }
      }

      if (type === "iot") {
        // Render nodes and distance lines
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          p1.x += p1.vx;
          p1.y += p1.vy;
          p1.pulse += p1.pulseSpeed;

          // Bounce
          if (p1.x < 0 || p1.x > width) p1.vx *= -1;
          if (p1.y < 0 || p1.y > height) p1.vy *= -1;

          // Pulsing accent node
          const glow = Math.sin(p1.pulse) * 2 + 3;
          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius + glow / 2, 0, Math.PI * 2);
          ctx.fillStyle = accentColorAlpha(0.1 + (glow - 1) / 10);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();

          // Connect nearby nodes
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 100) {
              ctx.strokeStyle = accentColorAlpha(0.15 * (1 - dist / 100));
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      } else if (type === "cctv") {
        // Scanning laser cone
        extraVal += 0.005; // Sweep angle rotation
        const scannerX = width / 2;
        const scannerY = 30;

        const sweepWidth = Math.PI / 4; // 45 degrees
        const baseAngle = Math.PI / 2 + Math.sin(extraVal) * (Math.PI / 4);

        const leftAngle = baseAngle - sweepWidth / 2;
        const rightAngle = baseAngle + sweepWidth / 2;

        const maxLen = Math.hypot(width, height);

        // Volumetric scanner cone gradient
        const grad = ctx.createRadialGradient(
          scannerX, scannerY, 0,
          scannerX, scannerY, maxLen * 0.7
        );
        grad.addColorStop(0, accentColorAlpha(0.2));
        grad.addColorStop(1, accentColorAlpha(0));

        ctx.beginPath();
        ctx.moveTo(scannerX, scannerY);
        ctx.lineTo(scannerX + Math.cos(leftAngle) * maxLen, scannerY + Math.sin(leftAngle) * maxLen);
        ctx.lineTo(scannerX + Math.cos(rightAngle) * maxLen, scannerY + Math.sin(rightAngle) * maxLen);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Scanlines inside sweep area
        ctx.strokeStyle = accentColorAlpha(0.08);
        ctx.lineWidth = 1;
        for (let i = 0; i < 5; i++) {
          const scanAngle = baseAngle + Math.sin(extraVal * 5 + i) * (sweepWidth / 2);
          ctx.beginPath();
          ctx.moveTo(scannerX, scannerY);
          ctx.lineTo(scannerX + Math.cos(scanAngle) * maxLen, scannerY + Math.sin(scanAngle) * maxLen);
          ctx.stroke();
        }

        // Camera lens housing
        ctx.fillStyle = "#0c1524";
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(scannerX, scannerY, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(scannerX, scannerY, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === "fire") {
        // Thermal fire grid
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y += p.vy;

          // Recycle rising particles
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }

          // Draw fire thermal bloom particle
          const sizeMultiplier = 1 + Math.sin(p.y * 0.05) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * sizeMultiplier, 0, Math.PI * 2);
          
          // Flame colors: mix accent and crimson/gray
          if (p.colorVal > 0.4) {
            ctx.fillStyle = accentColorAlpha(0.1 * (p.y / height));
          } else {
            ctx.fillStyle = `rgba(239, 68, 68, ${0.08 * (p.y / height)})`;
          }
          ctx.fill();
        }

        // Draw HUD box
        ctx.strokeStyle = "rgba(239, 68, 68, 0.15)";
        ctx.lineWidth = 1;
        ctx.strokeRect(40, 40, width - 80, height - 80);
        ctx.fillStyle = "rgba(239, 68, 68, 0.4)";
        ctx.font = "8px monospace";
        ctx.fillText("THERMAL_GRID_LOOP: OK", 50, 55);
      } else if (type === "alarm") {
        // Laser barrier line animations
        extraVal += 0.02;
        for (let i = 0; i < particles.length; i++) {
          const l = particles[i];
          const offset = Math.sin(extraVal + l.phase) * 15;

          // Laser line
          ctx.strokeStyle = accentColorAlpha(0.15);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, l.y + offset);
          ctx.lineTo(width, l.y + offset);
          ctx.stroke();

          // Hotspots
          ctx.fillStyle = accentColorAlpha(0.4);
          ctx.beginPath();
          const dotX = ((extraVal * 80) % width);
          ctx.arc(dotX, l.y + offset, 3, 0, Math.PI * 2);
          ctx.fill();

          // Laser emitter side icons
          ctx.fillStyle = "#0c1524";
          ctx.fillRect(0, l.y + offset - 8, 8, 16);
          ctx.fillRect(width - 8, l.y + offset - 8, 8, 16);
        }
      } else if (type === "network") {
        // Connect nodes
        ctx.strokeStyle = accentColorAlpha(0.08);
        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
          const node = particles[i];
          node.connections.forEach((targetIdx: number) => {
            const target = particles[targetIdx];
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
          });
        }

        // Draw nodes
        for (let i = 0; i < particles.length; i++) {
          const node = particles[i];
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
          ctx.strokeStyle = accentColorAlpha(0.15);
          ctx.stroke();
        }

        // Packets traversal
        extraVal += 0.015;
        ctx.fillStyle = "#10B981"; // green packet
        for (let i = 0; i < particles.length; i++) {
          const node = particles[i];
          if (node.connections.length > 0 && Math.sin(extraVal + i) > 0.5) {
            const targetIdx = node.connections[Math.floor(extraVal + i) % node.connections.length];
            const target = particles[targetIdx];
            const progress = (extraVal * 2 + i) % 1;

            const packetX = node.x + (target.x - node.x) * progress;
            const packetY = node.y + (target.y - node.y) * progress;

            ctx.beginPath();
            ctx.arc(packetX, packetY, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (type === "electronics") {
        // Circuit logical traces
        ctx.strokeStyle = accentColorAlpha(0.1);
        ctx.lineWidth = 1.5;
        for (let i = 0; i < particles.length; i++) {
          const t = particles[i];
          
          // Draw full path trace
          ctx.beginPath();
          ctx.moveTo(t.x1, t.y1);
          ctx.lineTo(t.x2, t.y2);
          ctx.stroke();

          // Signal pulse
          t.progress += t.speed;
          if (t.progress > 1) t.progress = 0;

          const signalX = t.x1 + (t.x2 - t.x1) * t.progress;
          const signalY = t.y1 + (t.y2 - t.y1) * t.progress;

          ctx.fillStyle = accentColor;
          ctx.beginPath();
          ctx.arc(signalX, signalY, 2, 0, Math.PI * 2);
          ctx.fill();

          // Draw circular connector pad at joints
          ctx.fillStyle = "#0c1524";
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(t.x1, t.y1, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (type === "access") {
        // Access biometric loops
        for (let i = 0; i < particles.length; i++) {
          const l = particles[i];
          l.radius += l.speed;
          l.opacity = 1 - l.radius / l.maxRadius;

          if (l.radius > l.maxRadius) {
            l.radius = 10;
            l.opacity = 1;
          }

          ctx.strokeStyle = accentColorAlpha(l.opacity * 0.35);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, l.radius, 0, Math.PI * 2);
          ctx.stroke();

          // Crosshairs
          ctx.strokeStyle = accentColorAlpha(l.opacity * 0.15);
          ctx.beginPath();
          ctx.moveTo(width / 2 - l.radius, height / 2);
          ctx.lineTo(width / 2 + l.radius, height / 2);
          ctx.moveTo(width / 2, height / 2 - l.radius);
          ctx.lineTo(width / 2, height / 2 + l.radius);
          ctx.stroke();
        }
      } else if (type === "api") {
        // API streams
        ctx.fillStyle = accentColorAlpha(0.4);
        ctx.font = "8px ui-monospace, monospace";
        for (let i = 0; i < particles.length; i++) {
          const req = particles[i];
          req.y -= req.speed;

          if (req.y < -20) {
            req.y = height + 20;
            req.x = Math.random() * (width - 100) + 10;
          }

          // Pulse text opacity
          ctx.fillStyle = accentColorAlpha(req.opacity * (req.y / height));
          ctx.fillText(req.label, req.x, req.y);

          // Flow line
          ctx.strokeStyle = accentColorAlpha(0.05 * (req.y / height));
          ctx.beginPath();
          ctx.moveTo(req.x + 20, req.y);
          ctx.lineTo(req.x + 20, req.y + 40);
          ctx.stroke();
        }
      } else if (type === "bms") {
        // Wireframe building grids
        extraVal += 0.01;
        ctx.strokeStyle = accentColorAlpha(0.05);
        ctx.lineWidth = 1;

        // Iso grid draw
        const gridW = width / 10;
        const gridH = height / 6;
        for (let i = 0; i < 11; i++) {
          ctx.beginPath();
          ctx.moveTo(i * gridW, 0);
          ctx.lineTo(i * gridW, height);
          ctx.stroke();
        }
        for (let j = 0; j < 7; j++) {
          ctx.beginPath();
          ctx.moveTo(0, j * gridH);
          ctx.lineTo(width, j * gridH);
          ctx.stroke();
        }

        // Iso wire boxes representing ducting/floors
        const boxX = width / 2;
        const boxY = height / 2;
        const spin = Math.sin(extraVal) * 30;

        ctx.strokeStyle = accentColorAlpha(0.15);
        ctx.strokeRect(boxX - 60 + spin, boxY - 40, 120, 80);
        ctx.strokeStyle = "rgba(16, 185, 129, 0.1)"; // combined green accent
        ctx.strokeRect(boxX - 80 - spin, boxY - 60, 160, 120);

        ctx.fillStyle = accentColorAlpha(0.4);
        ctx.font = "8px monospace";
        ctx.fillText(`ZONE_1_TEMP: 68.4 F`, boxX - 50 + spin, boxY + 5);
      } else if (type === "ups") {
        // Pure sine wave backups
        extraVal += 0.05;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.02 - extraVal) * 35;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Secondary battery discharge sine wave
        ctx.strokeStyle = "rgba(16, 185, 129, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.cos(x * 0.015 - extraVal * 0.5) * 50;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Safe bounds
        ctx.strokeStyle = accentColorAlpha(0.05);
        ctx.beginPath();
        ctx.moveTo(0, height / 2 - 35);
        ctx.lineTo(width, height / 2 - 35);
        ctx.moveTo(0, height / 2 + 35);
        ctx.lineTo(width, height / 2 + 35);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [type]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
    />
  );
};
