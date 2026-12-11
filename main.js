// const sketch = require("./circle_points");
// const sketch = require("./polygon");
// const sketch = require("./waves");
// const sketch = require("./ellipse");
// const sketch = require("./angle");
const sketch = require("./trig_pattern");

const loop = (world) => {
  while (sketch.running()) {
    sketch.update(world);
    sketch.draw(world);
  }
};

const main = () => {
  const world = sketch.setup();
  loop(world);
  sketch.teardown();
};

main();
