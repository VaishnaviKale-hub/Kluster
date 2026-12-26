const r = require("raylib");
const createGame = require("./src/game");

const game = createGame();

game.create();

const main = () => {
  while (!r.WindowShouldClose()) {
    game.update();
    game.draw();
  }

  r.CloseWindow();
};

main();
