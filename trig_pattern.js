const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = {
    width: 1000,
    height: 1000,
    title: "Trigonometry Pattern",
    fps: 60,
  };

  const pattern = {
    name: "PATTERN1",
    baseRadius: 120,
    points: 2000,
    centerX: 500,
    centerY: 500,
  };

  r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, pattern, time: 0 };
};

const update = (world) => (world.time += 0.02);

const getRadius = (baseRadius, angle, time, pattern) => {
  switch (pattern) {
    case "PATTERN1":
      return (
        baseRadius +
        90 * Math.sin(42 * angle + time) +
        25 * Math.cos(24 * angle - time)
      );

    case "PATTERN2":
      return (
        baseRadius +
        190 * Math.sin(2 * angle + time) +
        215 * Math.cos(224 * angle - time)
      );

    case "PATTERN3":
      return (
        baseRadius +
        190 * Math.sin(2 * angle + time) +
        215 * Math.cos(24 * angle - time)
      );

    case "PATTERN4":
      return (
        baseRadius +
        190 * Math.sin(2 * angle + time) +
        215 * Math.cos(124 * angle - time)
      );

    case "PATTERN5":
      return (
        baseRadius +
        190 * Math.sin(2 * angle + time) +
        25 * Math.cos(124 * angle - time)
      );

    case "PATTERN6":
      return (
        baseRadius +
        90 * Math.sin(2 * angle + time) +
        25 * Math.cos(124 * angle - time)
      );

    case "PATTERN7":
      return (
        baseRadius +
        0 * Math.sin(2 * angle + time) +
        25 * Math.cos(124 * angle - time)
      );

    default:
      return (
        baseRadius +
        910 * Math.sin(2 * angle + time) +
        725 * Math.cos(124 * angle - time)
      );
  }
};

const calculateColor = (angle) => {
  const red = Math.floor(127 + 128 * Math.sin(angle * 3));
  const green = Math.floor(127 + 128 * Math.sin(angle * 5));
  const blue = Math.floor(127 + 128 * Math.sin(angle * 7));

  return { r: red, g: green, b: blue, a: 255 };
};

const calculatePatternPoint = (world, angle) => {
  const { pattern, time } = world;

  const radius = getRadius(pattern.baseRadius, angle, time, pattern.name);

  return {
    x: pattern.centerX + radius * Math.cos(angle),
    y: pattern.centerY + radius * Math.sin(angle),
  };
};

const drawPatternPoint = (point, color) => {
  r.DrawCircle(point.x, point.y, 2.5, color);
};

const drawPattern = (world) => {
  const { points } = world.pattern;
  const step = (2 * Math.PI) / points;

  for (let i = 0; i < points; i++) {
    const angle = i * step;

    const color = calculateColor(angle);
    const point = calculatePatternPoint(world, angle);

    drawPatternPoint(point, color);
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawPattern(world);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
