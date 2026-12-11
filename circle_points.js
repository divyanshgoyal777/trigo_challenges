const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { height: 400, width: 400, title: "Circle Points", fps: 60 };
  const circle = { points: 12, radius: 150, x: 200, y: 200 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, circle };
};

const calculateCirclePoint = (circle, index) => {
  const gap = 360 / circle.points;
  const angle = index * gap;
  const radians = (angle * Math.PI) / 180;

  return {
    x: circle.x + circle.radius * Math.cos(radians),
    y: circle.y + circle.radius * Math.sin(radians),
  };
};

const drawCirclePoint = (x, y) => {
  r.DrawCircle(x, y, 10, r.RED);
};

const drawCircleOutline = (circle) => {
  r.DrawCircleLines(circle.x, circle.y, circle.radius, r.WHITE);
};

const drawCirclePoints = (circle) => {
  for (let i = 0; i < circle.points; i++) {
    const point = calculateCirclePoint(circle, i);
    drawCirclePoint(point.x, point.y);
  }
};

const update = () => {};

const draw = (world) => {
  const { circle } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawCircleOutline(circle);
  drawCirclePoints(circle);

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
