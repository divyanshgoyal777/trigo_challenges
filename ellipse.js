const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 600, height: 400, title: "Ellipse", fps: 60 };
  const ellipse = { x: 300, y: 200, hRadius: 200, vRadius: 100, step: 1 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, ellipse };
};

const calculateFourMainPoints = (ellipse) => {
  return {
    left: { x: ellipse.x - ellipse.hRadius, y: ellipse.y },
    right: { x: ellipse.x + ellipse.hRadius, y: ellipse.y },
    top: { x: ellipse.x, y: ellipse.y - ellipse.vRadius },
    bottom: { x: ellipse.x, y: ellipse.y + ellipse.vRadius },
  };
};

const calculateEllipsePoints = (ellipse) => {
  const points = [];

  for (let angle = 0; angle < 360; angle += ellipse.step) {
    const radians = (angle * Math.PI) / 180;

    const x = ellipse.x + Math.cos(radians) * ellipse.hRadius;
    const y = ellipse.y + Math.sin(radians) * ellipse.vRadius;

    points.push({ x, y });
  }

  return points;
};

const drawEllipsePoint = (x, y) => {
  r.DrawCircle(x, y, 2, r.RED);
};

const drawEllipsePoints = (points) => {
  for (const point of points) {
    drawEllipsePoint(point.x, point.y);
  }
};

const drawMainPoint = (point) => {
  r.DrawCircle(point.x, point.y, 5, r.WHITE);
};

const drawMainPoints = (mainPoints) => {
  for (const key in mainPoints) {
    drawMainPoint(mainPoints[key]);
  }
};

const update = () => {};

const draw = (world) => {
  const { ellipse } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  const points = calculateEllipsePoints(ellipse);
  drawEllipsePoints(points);

  const mainPoints = calculateFourMainPoints(ellipse);
  drawMainPoints(mainPoints);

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
