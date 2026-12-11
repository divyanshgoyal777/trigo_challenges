const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { height: 400, width: 400, title: "Regular Polygon", fps: 60 };
  const polygon = { x: 200, y: 200, radius: 150, sides: 7 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, polygon };
};

const calculatePolygonPoint = (polygon, index) => {
  const gap = 360 / polygon.sides;
  const angle = index * gap;
  const radians = (angle * Math.PI) / 180;

  return {
    x: polygon.x + polygon.radius * Math.cos(radians),
    y: polygon.y + polygon.radius * Math.sin(radians),
  };
};

const calculateVertices = (polygon) => {
  const vertices = [];

  for (let i = 0; i < polygon.sides; i++) {
    vertices.push(calculatePolygonPoint(polygon, i));
  }

  return vertices;
};

const drawPolygonPoint = (x, y) => {
  r.DrawCircle(x, y, 10, r.RED);
};

const drawPolygonPoints = (vertices) => {
  for (const vertex of vertices) {
    drawPolygonPoint(vertex.x, vertex.y);
  }
};

const drawPolygonOutline = (polygon) => {
  r.DrawCircleLines(polygon.x, polygon.y, polygon.radius, r.WHITE);
};

const drawPolygonLines = (vertices) => {
  for (let i = 0; i < vertices.length; i++) {
    const current = vertices[i];
    const next = vertices[(i + 1) % vertices.length];

    r.DrawLine(current.x, current.y, next.x, next.y, r.RED);
  }
};

const update = () => {};

const draw = (world) => {
  const { polygon } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  const vertices = calculateVertices(polygon);

  drawPolygonOutline(polygon);
  drawPolygonLines(vertices);
  drawPolygonPoints(vertices);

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
