import { useRef, useEffect } from "react";

const BrainActivity = ({ intensity }) => {
  const canvasRef = useRef(null);

  // Intensity 0-100:
  // 0 = clear, rhythmic
  // 100 = chaotic static/fog

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.05 + intensity * 0.005; // Speed up with intensity
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = 50 + intensity * 5;
      const chaos = intensity / 100;

      for (let i = 0; i < particles; i++) {
        const x = (Math.sin(time + i) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(time + i * 1.5) * 0.5 + 0.5) * canvas.height;

        // Chaos offset
        const xOff = (Math.random() - 0.5) * chaos * 50;
        const yOff = (Math.random() - 0.5) * chaos * 50;

        ctx.beginPath();
        ctx.arc(x + xOff, y + yOff, 2 + chaos * 3, 0, Math.PI * 2);

        // Color shift from Blue (calm) to Grey/Red (stress)
        const r = 100 + chaos * 155;
        const g = 100 - chaos * 100;
        const b = 255 - chaos * 200;
        const alpha = 0.3 + chaos * 0.3;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();

        // Connect lines for "synapses"
        if (i > 0 && Math.random() > 0.95 - chaos * 0.1) {
          ctx.beginPath();
          ctx.moveTo(x + xOff, y + yOff);
          // Connect to previous particle
          ctx.lineTo(
            (Math.sin(time + (i - 1)) * 0.5 + 0.5) * canvas.width,
            (Math.cos(time + (i - 1) * 1.5) * 0.5 + 0.5) * canvas.height,
          );
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.5})`;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default BrainActivity;
