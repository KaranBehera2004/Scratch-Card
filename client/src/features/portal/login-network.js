// Animated constellation behind the sign-in story: drifting points joined by
// fading lines, with the pointer acting as one more point. Visitors who prefer
// reduced motion get one still frame. Returns a cleanup function.
export function startLoginNetwork(canvas, host = canvas.parentElement) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, frame = 0, pointer = null, points = [];

  const createPoint = () => {
    const angle = Math.random() * Math.PI * 2, speed = 0.08 + Math.random() * 0.22;
    return {
      x: Math.random() * width, y: Math.random() * height,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      radius: 1.1 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2,
    };
  };

  // Colours come from the page theme as "r, g, b" custom properties.
  const colour = (style, name, fallback) => style.getPropertyValue(name).trim() || fallback;
  function draw(time = 0) {
    const style = getComputedStyle(canvas);
    const line = colour(style, "--network-line", "126, 184, 230");
    const link = colour(style, "--network-pointer", "255, 195, 66");
    const dot = colour(style, "--network-dot", "246, 168, 0");
    context.clearRect(0, 0, width, height);
    const reach = Math.min(180, Math.max(110, width / 5.5));
    context.lineWidth = 0.8;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j], distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance >= reach) continue;
        context.strokeStyle = `rgba(${line}, ${(1 - distance / reach) * 0.38})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
      if (pointer) {
        const distance = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (distance < reach * 1.3) {
          context.strokeStyle = `rgba(${link}, ${(1 - distance / (reach * 1.3)) * 0.55})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }
    }
    for (const point of points) {
      context.fillStyle = `rgba(${dot}, ${0.5 + Math.sin(time / 900 + point.phase) * 0.35})`;
      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function step(time) {
    for (const point of points) {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;
      point.x = Math.min(width, Math.max(0, point.x));
      point.y = Math.min(height, Math.max(0, point.y));
    }
    draw(time);
    frame = requestAnimationFrame(step);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const previous = { width, height };
    width = rect.width;
    height = rect.height;
    cancelAnimationFrame(frame);
    frame = 0;
    // A hidden panel (small screens) costs nothing until it is shown again.
    if (!width || !height) return;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Keep the existing points in place when the panel changes size.
    if (previous.width && previous.height)
      for (const point of points) {
        point.x *= width / previous.width;
        point.y *= height / previous.height;
      }
    const count = Math.round(Math.min(90, Math.max(34, (width * height) / 11000)));
    points = Array.from({ length: count }, (_, index) => points[index] || createPoint());
    if (still) draw();
    else frame = requestAnimationFrame(step);
  }

  const move = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const leave = () => { pointer = null; };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  if (!still) {
    host?.addEventListener("pointermove", move);
    host?.addEventListener("pointerleave", leave);
  }
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    host?.removeEventListener("pointermove", move);
    host?.removeEventListener("pointerleave", leave);
  };
}
