import React, { useEffect, useRef } from 'react';

/**
 * AgentCanvas
 * Light-themed interactive multi-agent network visualization.
 */
export default function AgentCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 360);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 360;
    };
    window.addEventListener('resize', handleResize);

    const nodes = [
      { id: 'coord', label: 'Coordinator Agent', x: 0.5, y: 0.44, r: 8.5, color: '#4F46E5', pulse: 0 },
      { id: 'vision', label: 'Document OCR', x: 0.22, y: 0.26, r: 6, color: '#2563EB', pulse: 0.5 },
      { id: 'extract', label: 'Data Parser', x: 0.2, y: 0.68, r: 5.5, color: '#3B82F6', pulse: 1.2 },
      { id: 'pipeline', label: 'n8n Workflow Hub', x: 0.5, y: 0.82, r: 7, color: '#2563EB', pulse: 1.8 },
      { id: 'ledger', label: 'Spreadsheet Sync', x: 0.78, y: 0.7, r: 5.5, color: '#60A5FA', pulse: 2.3 },
      { id: 'alert', label: 'Alert Router', x: 0.8, y: 0.3, r: 6, color: '#3B82F6', pulse: 0.9 },
      { id: 'tool', label: 'Tool Execution', x: 0.5, y: 0.14, r: 5.5, color: '#2563EB', pulse: 1.5 }
    ];

    const links = [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 0, to: 3 },
      { from: 0, to: 4 },
      { from: 0, to: 5 },
      { from: 0, to: 6 },
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 3, to: 4 },
      { from: 4, to: 5 }
    ];

    const packets = [
      { linkIndex: 0, progress: 0.1, speed: 0.006 },
      { linkIndex: 1, progress: 0.6, speed: 0.008 },
      { linkIndex: 2, progress: 0.3, speed: 0.007 },
      { linkIndex: 3, progress: 0.8, speed: 0.0055 },
      { linkIndex: 4, progress: 0.4, speed: 0.0065 },
      { linkIndex: 7, progress: 0.2, speed: 0.009 },
      { linkIndex: 8, progress: 0.5, speed: 0.007 }
    ];

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Subtle light background fill
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, width, height);

      // Faint grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      const gridSize = 32;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw links
      links.forEach((link) => {
        const source = nodes[link.from];
        const target = nodes[link.to];

        const x1 = source.x * width;
        const y1 = source.y * height;
        const x2 = target.x * width;
        const y2 = target.y * height;

        ctx.beginPath();
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // Draw traveling data packets
      packets.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const link = links[p.linkIndex];
        if (!link) return;

        const source = nodes[link.from];
        const target = nodes[link.to];

        const x1 = source.x * width;
        const y1 = source.y * height;
        const x2 = target.x * width;
        const y2 = target.y * height;

        const currentX = x1 + (x2 - x1) * p.progress;
        const currentY = y1 + (y2 - y1) * p.progress;

        ctx.beginPath();
        ctx.arc(currentX, currentY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#2563eb';
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((node) => {
        const nx = node.x * width;
        const ny = node.y * height;

        const dist = Math.hypot(mouse.x - nx, mouse.y - ny);
        const isHovered = dist < 44;

        // Subtle pulse ring
        const pulseFactor = Math.sin(time * 2 + node.pulse) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(nx, ny, node.r + pulseFactor * 7 + (isHovered ? 4 : 0), 0, Math.PI * 2);
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.22 * (1 - pulseFactor);
        ctx.stroke();
        ctx.globalAlpha = 1.0;

        // Main node circle
        ctx.beginPath();
        ctx.arc(nx, ny, node.r + (isHovered ? 2 : 0), 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // White inner dot
        ctx.beginPath();
        ctx.arc(nx, ny, Math.max(2, node.r * 0.38), 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Node label
        ctx.font = '500 11px "Inter", sans-serif';
        ctx.fillStyle = isHovered ? '#0f172a' : '#475569';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, nx, ny + node.r + 16);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '340px' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-color)'
        }}
      />
    </div>
  );
}
