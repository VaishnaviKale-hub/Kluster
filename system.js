const r = require("raylib");

const CONFIG = {
  width: 1000,
  height: 1000,
  fps: 60,
  gameRadius: 400,
  magnetRadius: 30,
  gamePadding: 40,
};

const createGameData = function () {
  const gameArea = {
    x: CONFIG.width / 2,
    y: CONFIG.height / 2,
    radius: CONFIG.gameRadius,
  };

  const magnet = {
    radius: CONFIG.magnetRadius,
    color: r.GRAY,
  };

  const players = {
    A: { total: 12, current: 12 },
    B: { total: 12, current: 12 },
    current: "A",
    hasPlayed: false,
  };

  return {
    gameArea,
    magnet,
    players,
    placedMagnets: [],
  };
};

const switchTurn = function (players) {
  if (!players.hasPlayed) return;

  players.current = players.current === "A" ? "B" : "A";
  players.hasPlayed = false;
};

const isInsideGameArea = function (position, gameArea) {
  const dx = position.x - gameArea.x;
  const dy = position.y - gameArea.y;
  const radius = gameArea.radius - CONFIG.gamePadding;

  return dx * dx + dy * dy < radius * radius;
};

const handleInput = function (game) {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

  const position = r.GetMousePosition();

  if (!isInsideGameArea(position, game.gameArea)) return;

  switchTurn(game.players);

  game.placedMagnets.push(position);
  game.players.hasPlayed = true;
};

const drawGameArea = function (gameArea) {
  r.DrawRing(
    { x: gameArea.x, y: gameArea.y },
    gameArea.radius - 10,
    gameArea.radius,
    0,
    360,
    50,
    r.BLACK,
  );
};

const drawMagnets = function (placedMagnets, magnet) {
  for (const position of placedMagnets) {
    r.DrawCircle(position.x, position.y, magnet.radius, magnet.color);
  }
};

module.exports = {
  CONFIG,
  createGameData,
  handleInput,
  drawGameArea,
  drawMagnets,
};
