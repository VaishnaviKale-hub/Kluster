const r = require("raylib");

const { drawGame } = require("./drawUI");
const {
  handleMagnetPlacement,
  showCluster,
  switchTurn,
  handleGameOver,
  handleRestart,
} = require("./stateHandlers");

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
    START: "START",
    MAGNET_PLACING: "MAGNET_PLACING",
    SHOW_CLUSTER: "SHOW_CLUSTER",
    TURN_END: "TURN_END",
    GAME_END: "GAME_END",
    RESTART: "RESTART",
    CURRENT_STATE: "START",
    IS_GAME_OVER: false,
  };

  const background = r.LoadTexture("assets/background.png");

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

  switch (gameStates.CURRENT_STATE) {
    case gameStates.START:
      gameStates.CURRENT_STATE = gameStates.MAGNET_PLACING;
      break;

    case gameStates.MAGNET_PLACING:
      handleMagnetPlacement(game);
      break;

    case gameStates.SHOW_CLUSTER:
      showCluster(game);
      break;

    case gameStates.TURN_END:
      switchTurn(players, gameStates);
      break;

    case gameStates.GAME_OVER:
      handleGameOver(gameStates);
      break;

    case gameStates.RESTART:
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
