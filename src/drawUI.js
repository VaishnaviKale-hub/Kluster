const r = require("raylib");

const drawGameArea = (gameArea) => {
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

const drawMagnets = (placedMagnets, magnet) => {
  for (const position of placedMagnets) {
    r.DrawCircle(position.x, position.y, magnet.radius, magnet.color);
  }
};

const drawPlayers = (players) => {
  r.DrawText(`Player A : ${players.A.currentMagnet}`, 50, 40, 40, r.BLACK);
  r.DrawText(`Player B : ${players.B.currentMagnet}`, 50, 100, 40, r.BLACK);
  r.DrawText(`Current Player: ${players.current}`, 570, 40, 40, r.BLACK);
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

const drawBackground = (background) => {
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

const drawGame = (game) => {
  drawBackground(game.background);
  drawGameArea(game.gameArea);
  drawMagnets(game.placedMagnets, game.magnet);

  if (game.cluster.target) {
    drawMagnets(game.cluster.magnets, game.magnet);
  }
  if (game.gameStates.IS_GAME_OVER) {
    drawRestart(game.players);
  }

  drawPlayers(game.players);
};

module.exports = {
  drawGame,
};
