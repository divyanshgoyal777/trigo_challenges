const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 600, height: 400, title: "Angle", fps: 60 };
  const points = { a: { x: 100, y: 300 }, b: { x: 350, y: 150 } };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, points };
};

const calculateAngle = (points) => {
  const dx = points.b.x - points.a.x;
  const dy = points.b.y - points.a.y;

  const radians = Math.atan2(-dy, dx);
  const degrees = radians * (180 / Math.PI);

  return { dx, dy, radians, degrees };
};

const drawPoint = (point, label, offsetX, offsetY) => {
  r.DrawCircle(point.x, point.y, 5, r.WHITE);
  r.DrawText(label, point.x + offsetX, point.y + offsetY, 20, r.WHITE);
};

const drawMainLine = (points) => {
  r.DrawLine(points.a.x, points.a.y, points.b.x, points.b.y, r.RED);
};

const drawHorizontalLine = (points) => {
  r.DrawLine(points.a.x, points.a.y, points.b.x, points.a.y, r.GREEN);
};

const drawVerticalLine = (points) => {
  r.DrawLine(points.b.x, points.a.y, points.b.x, points.b.y, r.BLUE);
};

const drawLines = (points) => {
  drawMainLine(points);
  drawHorizontalLine(points);
  drawVerticalLine(points);
};

const drawPoints = (points) => {
  drawPoint(points.a, "A", -20, 10);
  drawPoint(points.b, "B", 10, -10);
};

const drawMeasurements = (angle) => {
  r.DrawText(`dx = ${angle.dx}`, 180, 315, 18, r.GREEN);
  r.DrawText(`dy = ${Math.abs(angle.dy)}`, 365, 220, 18, r.BLUE);
  r.DrawText(
    `Angle = ${angle.degrees.toFixed(2)} degrees`,
    20,
    20,
    22,
    r.WHITE,
  );
};

const update = () => {};

const draw = (world) => {
  const { points } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  const angle = calculateAngle(points);

  drawLines(points);
  drawPoints(points);
  drawMeasurements(angle);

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
