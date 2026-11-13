import React, { useEffect, useRef } from 'react';

/**
 * AgentCanvas
 * Interactive AI & Multi-Agent Network Visualization
 * Renders an autonomous multi-agent network graph with pulsing agent nodes,
 * connecting data pipelines, and animated traveling packets.
 */
export default function AgentCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 420);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 420;
    };
    window.addEventListener('resize', handleResize);

    // Agent nodes representing an intelligent multi-agent orchestration architecture
    const nodes = [
      { id: 'coord', label: 'Coordinator Agent', x: 0.5, y: 0.42, r: 8, color: '#2dd4bf', pulse: 0, isMain: true },
      { id: 'vision', label: 'Vision / OCR Agent', x: 0.22, y: 0.28, r: 6, color: '#38bdf8', pulse: 0.5 },
      { id: 'extract', label: 'Expense Parser', x: 0.18, y: 0.68, r: 5, color: '#2dd4bf', pulse: 1.2 },
      { id: 'pipeline', label: 'n8n Workflow Hub', x: 0.5, y: 0.82, r: 7, color: '#f59e0b', pulse: 1.8 },
      { id: 'ledger', label: 'Sheets DB Sync', x: 0.78, y: 0.72, r: 5, color: '#38bdf8', pulse: 2.3 },
      { id: 'alert', label: 'Budget Guardian', x: 0.82, y: 0.32, r: 6, color: '#ec4899', pulse: 0.9 },
      { id: 'tool', label: 'Tool Execution Loop', x: 0.5, y: 0.15, r: 5, color: '#2dd4bf', pulse: 1.5 }
    ];

    // Connecting links between specialized agents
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

    // Data packets traveling across links
    const packets = [
      { linkIndex: 0, progress: 0.1, speed: 0.007 },
      { linkIndex: 1, progress: 0.6, speed: 0.009 },
      { linkIndex: 2, progress: 0.3, speed: 0.008 },
      { linkIndex: 3, progress: 0.8, speed: 0.006 },
      { linkIndex: 4, progress: 0.4, speed: 0.007 },
      { linkIndex: 7, progress: 0.2, speed: 0.01 },
      { linkIndex: 8, progress: 0.5, speed: 0.008 }
    ];

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw faint background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 36;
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

      // Draw agent links
      links.forEach((link) => {
        const source = nodes[link.from];
        const target = nodes[link.to];

        const x1 = source.x * width;
        const y1 = source.y * height;
        const x2 = target.x * width;
        const y2 = target.y * height;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, 'rgba(45, 212, 191, 0.25)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // Draw animated traveling data packets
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

        // Glowing packet dot
        ctx.save();
        ctx.beginPath();
        ctx.arc(currentX, currentY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#2dd4bf';
        ctx.shadowColor = '#2dd4bf';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      });

      // Draw agent nodes
      nodes.forEach((node) => {
        const nx = node.x * width;
        const ny = node.y * height;

        // Mouse hover interaction
        const dist = Math.hypot(mouse.x - nx, mouse.y - ny);
        const isHovered = dist < 50;

        // Outer pulse ring
        const pulseFactor = Math.sin(time * 2 + node.pulse) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(nx, ny, node.r + pulseFactor * 8 + (isHovered ? 6 : 0), 0, Math.PI * 2);
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.25 * (1 - pulseFactor);
        ctx.stroke();
        ctx.globalAlpha = 1.0;

        // Main node circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(nx, ny, node.r + (isHovered ? 2 : 0), 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = isHovered ? 16 : 8;
        ctx.fill();
        ctx.restore();

        // Inner core
        ctx.beginPath();
        ctx.arc(nx, ny, Math.max(2, node.r * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = '#0b0f12';
        ctx.fill();

        // Node Label
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isHovered ? '#ffffff' : 'rgba(226, 232, 240, 0.75)';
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
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '380px' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          borderRadius: 'var(--radius-lg)'
        }}
      />
      {/* Visual Status Tag in Canvas Corner */}
      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          right: '16px',
          background: 'rgba(11, 15, 18, 0.85)',
          border: '1px solid var(--border-accent)',
          borderRadius: 'var(--radius-full)',
          padding: '4px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--accent-teal)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            boxShadow: '0 0 6px #10b981'
          }}
        />
        <span>Multi-Agent Swarm • Live</span>
      </div>
    </div>
  );
}

