const r = require("raylib");

const {
  handleMagnetPlacing,
  showClusters,
  switchTurn,
  handleGameOver,
  handleRestart,
  drawGame,
} = require("./gameLogic");

const CONFIG = {
  width: 1100,
  height: 1000,
  fps: 60,
  gameRadius: 400,
  magnetRadius: 30,
  offset: 50,
};

const createGameData = function () {
  const gameArea = {
    texture: r.LoadTexture("assets/cord.png"),
    x: CONFIG.width / 2,
    y: CONFIG.height / 2 + CONFIG.offset,
    radius: CONFIG.gameRadius,
  };

  const magnet = {
    radius: CONFIG.magnetRadius,
    color: r.BLACK,
    magneticField: 100,
    texture: r.LoadTexture("assets/magnet.png"),
  };

  const cluster = {
    magnets: [],
    target: null,
    startTime: 0,
  };

  const players = {
    A: {
      currentMagnet: 12,
    },

    B: {
      currentMagnet: 12,
    },

    current: "A",
    position: null,
    hasPlayed: false,
  };

  const gameStates = {
    start: "start",
    magnet_placing: "magnet_placing",
    show_clusters: "show_clusters",
    turn_end: "turn_end",
    game_over: "game_over",
    restart: "restart",
    currentState: "start",
    isGameOver: false,
  };

  const background = r.LoadTexture("assets/background.png");

  console.log(background);
  return {
    background,
    gameArea,
    gameStates,
    magnet,
    cluster,
    players,
    placedMagnets: [],
  };
};

const handleStates = function (game) {
  const { gameStates, players } = game;

  switch (gameStates.currentState) {
    case gameStates.start:
      gameStates.currentState = gameStates.magnet_placing;
      break;

    case gameStates.magnet_placing:
      handleMagnetPlacing(game);
      break;

    case gameStates.show_clusters:
      showClusters(game);
      break;

    case gameStates.turn_end:
      switchTurn(players, gameStates);
      break;

    case gameStates.game_over:
      handleGameOver(gameStates);
      break;

    case gameStates.restart:
      handleRestart(game);
      break;
  }
};

module.exports = {
  CONFIG,
  createGameData,
  handleStates,
  drawGame,
};
