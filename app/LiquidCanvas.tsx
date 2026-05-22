"use client";

import { useEffect, useRef } from "react";

export default function LiquidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000 };
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    resize();

    const animate = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const dist = Math.hypot(mouse.x - centerX, mouse.y - centerY);
      const size = 300 + Math.sin(time) * 50 + 10000 / (dist + 100);

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        size
      );
      gradient.addColorStop(0, "rgba(90, 216, 255, 0.3)");
      gradient.addColorStop(0.5, "rgba(168, 159, 244, 0.2)");
      gradient.addColorStop(1, "transparent");

      ctx.fillStyle = gradient;
      ctx.filter = "blur(40px)";
      ctx.beginPath();

      for (let a = 0; a < Math.PI * 2; a += 0.1) {
        const r = size + Math.sin(a * 4 + time * 2) * 20;
        const x = centerX + Math.cos(a) * r;
        const y = centerY + Math.sin(a) * r;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.closePath();
      ctx.fill();
      ctx.filter = "none";

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none w-full h-full"
    />
  );
}
