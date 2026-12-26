const calcDistance = (first, second) => {
  const dx = first.x - second.x;
  const dy = first.y - second.y;

  return Math.sqrt(dx * dx + dy * dy);
};

const isInsideGameArea = (position, gameArea) => {
  const gamePadding = 30;
  const dx = position.x - gameArea.x;
  const dy = position.y - gameArea.y;
  const radius = gameArea.radius - gamePadding;

  return dx * dx + dy * dy < radius * radius;
};

const resetGame = (game) => {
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
    CURRENT_STATE: game.gameStates.MAGNET_PLACING,
    IS_GAME_OVER: false,
  };

  game.placedMagnets = [];
};

const updatePlayer = (players, position) => {
  players.position = position;
  players[players.current].currentMagnet--;
  players.hasPlayed = true;
};

module.exports = {
  calcDistance,
  isInsideGameArea,
  resetGame,
  updatePlayer,
};
