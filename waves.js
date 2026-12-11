const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = {
    width: 600,
    height: 400,
    title: "Sine and Cosine Waves",
    fps: 60,
  };

  const graph = {
    originX: 50,
    originY: 200,
    width: 520,
    height: 100,
    step: 10,
  };

  const waves = {
    sine: { name: "Sine", color: r.BLUE, isSine: true },
    cosine: { name: "Cosine", color: r.ORANGE, isSine: false },
  };

  const angles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, 2 * Math.PI];

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, graph, waves, angles };
};

const getScreenPoint = (graph, angle, isSine) => {
  const value = isSine ? Math.sin(angle) : Math.cos(angle);

  return {
    x: graph.originX + (angle / (2 * Math.PI)) * graph.width,
    y: graph.originY - value * graph.height,
  };
};

const drawAxes = (world) => {
  const { screen, graph } = world;
  const { originX, originY, height } = graph;

  r.DrawLine(originX, 20, originX, screen.height - 20, r.WHITE);
  r.DrawLine(originX, originY, screen.width - 20, originY, r.WHITE);

  r.DrawText("1", originX - 20, originY - height - 8, 16, r.WHITE);
  r.DrawText("0", originX - 20, originY - 8, 16, r.WHITE);
  r.DrawText("-1", originX - 25, originY + height - 8, 16, r.WHITE);
};

const drawWave = (graph, wave) => {
  let previous = getScreenPoint(graph, 0, wave.isSine);

  for (let x = graph.step; x <= graph.width; x += graph.step) {
    const angle = (x / graph.width) * 2 * Math.PI;
    const current = getScreenPoint(graph, angle, wave.isSine);

    r.DrawLine(previous.x, previous.y, current.x, current.y, wave.color);

    previous = current;
  }
};

const drawWaves = (world) => {
  const { graph, waves } = world;

  drawWave(graph, waves.sine);
  drawWave(graph, waves.cosine);
};

const drawMarker = (graph, angle, wave) => {
  const point = getScreenPoint(graph, angle, wave.isSine);

  r.DrawCircle(Math.round(point.x), Math.round(point.y), 5, wave.color);
};

const drawWaveMarkers = (graph, angles, wave) => {
  for (const angle of angles) {
    drawMarker(graph, angle, wave);
  }
};

const drawAllMarkers = (world) => {
  const { graph, angles, waves } = world;

  drawWaveMarkers(graph, angles, waves.sine);
  drawWaveMarkers(graph, angles, waves.cosine);
};

const drawLegend = (waves) => {
  r.DrawText(waves.sine.name, 500, 40, 18, waves.sine.color);
  r.DrawText(waves.cosine.name, 500, 65, 18, waves.cosine.color);
};

const update = () => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawAxes(world);
  drawWaves(world);
  drawAllMarkers(world);
  drawLegend(world.waves);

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
