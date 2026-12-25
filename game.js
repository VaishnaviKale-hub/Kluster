const r = require("raylib");
const system = require("./system");

const createGame = function () {
  let game;

  const create = function () {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(system.CONFIG.width, system.CONFIG.height, "Kluster");
    r.SetTargetFPS(system.CONFIG.fps);

    game = system.createGameData();
  };

  const update = function () {
    system.handleStates(game);
  };

  const draw = function () {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    system.drawGameArea(game.gameArea);

    system.drawMagnets(game.placedMagnets, game.magnet);

    system.drawClusters(game.cluster.detectedClusters, game.magnet);

    system.drawPlayers(game.players);

    r.EndDrawing();
  };

  return {
    create,
    update,
    draw,
  };
};

module.exports = createGame;
