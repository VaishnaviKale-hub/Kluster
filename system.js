const r = require("raylib");

const CONFIG = {
  width: 1000,
  height: 1000,
  fps: 60,
  gameRadius: 400,
  magnetRadius: 30,
  gamePadding: 30,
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
    magneticField: 100,
  };

  const cluster = {
    detectedClusters: [],
    startTime: 0,
    pauseDuration: 1,
  };

  const players = {
    A: {
      total: 12,
      current: 12,
    },

    B: {
      total: 12,
      current: 12,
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
  };

  return {
    gameArea,
    gameStates,
    magnet,
    cluster,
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

const calcDistance = function (magnet, position) {
  const dx = magnet.x - position.x;
  const dy = magnet.y - position.y;

  return Math.sqrt(dx * dx + dy * dy);
};

const detectCluster = function (placedMagnets, position, magnet) {
  return placedMagnets.filter((placedMagnet) => {
    const distance = calcDistance(placedMagnet, position);

    return distance <= magnet.magneticField;
  });
};

const removeClusters = function (game, clusters) {
  game.placedMagnets = game.placedMagnets.filter(
    (magnet) => !clusters.includes(magnet),
  );
};

const handleMagnetPlacing = function (game) {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

  const { players, gameArea, cluster, magnet } = game;

  const position = r.GetMousePosition();

  if (!isInsideGameArea(position, gameArea)) return;

  players.position = position;

  cluster.detectedClusters = detectCluster(
    game.placedMagnets,
    position,
    magnet,
  );

  game.placedMagnets.push(position);

  players[players.current].current -= 1;
  players.hasPlayed = true;

  if (cluster.detectedClusters.length > 0) {
    cluster.startTime = r.GetTime();
    cluster.detectedClusters.push(position);
    removeClusters(game, cluster.detectedClusters);

    game.gameStates.currentState = game.gameStates.show_clusters;

    return;
  }
  game.gameStates.currentState = game.gameStates.turn_end;
};

const showClusters = function (game) {
  const { gameStates, players, cluster } = game;

  const elapsedTime = r.GetTime() - cluster.startTime;

  if (elapsedTime < cluster.pauseDuration) {
    return;
  }
  players[players.current].current += cluster.detectedClusters.length;

  cluster.detectedClusters = [];
  cluster.startTime = 0;

  gameStates.currentState = gameStates.turn_end;
};

const drawGameArea = function (gameArea) {
  r.DrawRing(
    {
      x: gameArea.x,
      y: gameArea.y,
    },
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

const drawClusters = function (clusters, magnet) {
  for (const position of clusters) {
    r.DrawCircle(position.x, position.y, magnet.radius, r.GRAY);
  }
};

const drawPlayers = function (players) {
  r.DrawText(`Player A : ${players.A.current}`, 50, 40, 40, r.BLACK);

  r.DrawText(`Player B : ${players.B.current}`, 50, 100, 40, r.BLACK);

  r.DrawText(`Current Player: ${players.current}`, 570, 40, 40, r.BLACK);
};

const handleStates = function (game) {
  const { gameStates } = game;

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
      switchTurn(game.players);

      gameStates.currentState = gameStates.magnet_placing;
      break;

    case gameStates.game_over:
      break;

    case gameStates.restart:
      break;
  }
};

module.exports = {
  CONFIG,
  createGameData,
  handleStates,
  handleMagnetPlacing,
  drawGameArea,
  drawMagnets,
  drawClusters,
  drawPlayers,
};
