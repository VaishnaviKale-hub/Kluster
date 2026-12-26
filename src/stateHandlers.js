const r = require("raylib");

const { isInsideGameArea, resetGame, updatePlayer } = require("./helpers");
const {
  detectCluster,
  manageCluster,
  updateClusterAnimation,
} = require("./cluster");

const handleMagnetPlacement = (game) => {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

  const { players, gameArea, cluster, magnet, gameStates } = game;
  const position = r.GetMousePosition();

  if (!isInsideGameArea(position, gameArea)) return;

  const clusterMagnets = detectCluster(game.placedMagnets, position, magnet);

  if (clusterMagnets.length > 0) {
    manageCluster(game, clusterMagnets, cluster, position, magnet);
    players.hasPlayed = true;
    return;
  }

  game.placedMagnets.push(position);
  updatePlayer(players, position);

  gameStates.CURRENT_STATE = gameStates.TURN_END;
};

const showCluster = (game) => {
  const { cluster, players, gameStates } = game;

  updateClusterAnimation(game);

  if (r.GetTime() - cluster.startTime < 1) return;

  players[players.current].currentMagnet += cluster.magnets.length - 1;

  cluster.magnets = [];
  cluster.target = null;
  cluster.startTime = 0;

  gameStates.CURRENT_STATE = gameStates.TURN_END;
};

const switchTurn = (players, gameStates) => {
  if (!players.hasPlayed) return;

  const {
    A: { currentMagnet: score1 },
    B: { currentMagnet: score2 },
  } = players;

  if (score1 * score2 === 0) {
    gameStates.CURRENT_STATE = gameStates.GAME_OVER;
    return;
  }

  players.current = players.current === "A" ? "B" : "A";
  players.hasPlayed = false;
  gameStates.CURRENT_STATE = gameStates.MAGNET_PLACING;
};

const handleGameOver = (gameStates) => {
  gameStates.IS_GAME_OVER = true;
  gameStates.CURRENT_STATE = gameStates.RESTART;
};

const handleRestart = (game) => {
  if (r.IsKeyPressed(r.KEY_R)) {
    resetGame(game);
  }
};

module.exports = {
  handleMagnetPlacement,
  showCluster,
  switchTurn,
  handleGameOver,
  handleRestart,
};
