const r = require("raylib");

const resetGame = function (game) {
  game.cluster = {
    magnets: [],
    target: null,
    startTime: 0,
  };

  game.players = {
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

  game.gameStates = {
    ...game.gameStates,
    currentState: game.gameStates.magnet_placing,
    isGameOver: false,
  };

  game.placedMagnets = [];
};

const switchTurn = function (players, gameStates) {
  if (!players.hasPlayed) return;

  const {
    A: { currentMagnet: score1 },
    B: { currentMagnet: score2 },
  } = players;

  if (score1 * score2 === 0) {
    gameStates.currentState = gameStates.game_over;
    return;
  }

  players.current = players.current === "A" ? "B" : "A";
  players.hasPlayed = false;
  gameStates.currentState = gameStates.magnet_placing;
};

const isInsideGameArea = function (position, gameArea) {
  const gamePadding = 30;
  const dx = position.x - gameArea.x;
  const dy = position.y - gameArea.y;
  const radius = gameArea.radius - gamePadding;

  return dx * dx + dy * dy < radius * radius;
};

const calcDistance = function (first, second) {
  const dx = first.x - second.x;
  const dy = first.y - second.y;

  return Math.sqrt(dx * dx + dy * dy);
};

const detectCluster = function (magnets, position, magnet) {
  return magnets.filter(
    (placedMagnet) =>
      calcDistance(placedMagnet, position) <= magnet.magneticField,
  );
};

const removeClusters = function (game, clusters) {
  game.placedMagnets = game.placedMagnets.filter(
    (magnet) => !clusters.includes(magnet),
  );
};

const manageClusters = function (game, clusterMagnets, cluster, position) {
  clusterMagnets.push(position);

  cluster.magnets = clusterMagnets.map((magnet) => ({
    x: magnet.x,
    y: magnet.y,
    startX: magnet.x,
    startY: magnet.y,
  }));

  cluster.target = position;
  cluster.startTime = r.GetTime();

  removeClusters(game, clusterMagnets);
  game.gameStates.currentState = game.gameStates.show_clusters;

  return;
};

const updatePlayer = function (players, position) {
  players.position = position;
  players[players.current].currentMagnet--;
  players.hasPlayed = true;
};

const handleMagnetPlacing = function (game) {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

  const { players, gameArea, cluster, magnet, gameStates } = game;
  const position = r.GetMousePosition();

  if (!isInsideGameArea(position, gameArea)) return;

  const clusterMagnets = detectCluster(game.placedMagnets, position, magnet);

  if (clusterMagnets.length > 0) {
    manageClusters(game, clusterMagnets, cluster, position, magnet);
    players.hasPlayed = true;
    return;
  }

  game.placedMagnets.push(position);
  updatePlayer(players, position);

  gameStates.currentState = gameStates.turn_end;
};

const updateClusterAnimation = function (game) {
  const { cluster, magnet } = game;

  const progress = Math.min((r.GetTime() - cluster.startTime) / 0.4, 1);

  for (const movingMagnet of cluster.magnets) {
    const dx = cluster.target.x - movingMagnet.startX;
    const dy = cluster.target.y - movingMagnet.startY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance <= 0) continue;

    const stoppingDistance = Math.min(distance, magnet.radius * 2);

    const targetX = cluster.target.x - (dx / distance) * stoppingDistance;
    const targetY = cluster.target.y - (dy / distance) * stoppingDistance;

    movingMagnet.x =
      movingMagnet.startX + (targetX - movingMagnet.startX) * progress;

    movingMagnet.y =
      movingMagnet.startY + (targetY - movingMagnet.startY) * progress;
  }
};

const showClusters = function (game) {
  const { cluster, players, gameStates } = game;

  updateClusterAnimation(game);

  if (r.GetTime() - cluster.startTime < 1) return;

  players[players.current].currentMagnet += cluster.magnets.length - 1;

  cluster.magnets = [];
  cluster.target = null;
  cluster.startTime = 0;

  gameStates.currentState = gameStates.turn_end;
};

const drawGameArea = function (gameArea) {
  const diameter = gameArea.radius * 2 + 100;

  r.DrawTexturePro(
    gameArea.texture,
    {
      x: 0,
      y: 0,
      width: gameArea.texture.width,
      height: gameArea.texture.height,
    },
    {
      x: gameArea.x - gameArea.radius,
      y: gameArea.y - gameArea.radius,
      width: diameter,
      height: diameter,
    },
    {
      x: 50,
      y: 50,
    },
    0,
    r.WHITE,
  );
};

const drawMagnets = function (placedMagnets, magnet) {
  for (const position of placedMagnets) {
    r.DrawCircle(position.x, position.y, magnet.radius, magnet.color);
  }
};

const drawPlayers = function (players) {
  r.DrawText(`Player A : ${players.A.currentMagnet}`, 50, 40, 40, r.BLACK);
  r.DrawText(`Player B : ${players.B.currentMagnet}`, 50, 100, 40, r.BLACK);
  r.DrawText(`Current Player: ${players.current}`, 570, 40, 40, r.BLACK);
};

const handleGameOver = function (gameStates) {
  gameStates.isGameOver = true;
  gameStates.currentState = gameStates.restart;
};

const handleRestart = function (game) {
  if (r.IsKeyPressed(r.KEY_R)) {
    resetGame(game);
  }
};

const drawRestart = (players) => {
  const restart = "Press 'R' for restart the game";
  const restartWidth = r.MeasureText(restart, 25);
  const winner = players.A.currentMagnet === 0 ? "Player A" : "Player B";

  r.DrawText(
    `${winner} Won`,
    r.GetScreenWidth() / 2 - restartWidth / 3,
    r.GetScreenHeight() / 2.5,
    40,
    r.GREEN,
  );

  r.DrawText(
    restart,
    r.GetScreenWidth() / 2 - restartWidth / 1.5,
    r.GetScreenHeight() / 2,
    35,
    r.GOLD,
  );
};

const drawBackground = function (background) {
  r.DrawTexturePro(
    background,
    {
      x: 0,
      y: 0,
      width: background.width,
      height: background.height,
    },
    {
      x: 0,
      y: 0,
      width: r.GetScreenWidth(),
      height: r.GetScreenHeight(),
    },
    {
      x: 0,
      y: 0,
    },
    0,
    r.WHITE,
  );
};

const drawGame = function (game) {
  drawBackground(game.background);
  drawGameArea(game.gameArea);
  drawMagnets(game.placedMagnets, game.magnet);

  if (game.cluster.target) {
    drawMagnets(game.cluster.magnets, game.magnet);
  }
  if (game.gameStates.isGameOver) {
    drawRestart(game.players);
  }

  drawPlayers(game.players);
};

module.exports = {
  handleMagnetPlacing,
  showClusters,
  switchTurn,
  handleGameOver,
  handleRestart,
  drawGame,
};
