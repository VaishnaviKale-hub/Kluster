const r = require("raylib");

const drawBackground = (background) => {
  r.DrawTexturePro(
    background,
    { x: 0, y: 0, width: background.width, height: background.height },
    { x: 0, y: 0, width: r.GetScreenWidth(), height: r.GetScreenHeight() },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

const drawHeading = () => {
  const width = r.GetScreenWidth();

  r.DrawRectangle(0, 0, width, 110, r.BLACK);

  const heading = "KLUSTER";
  const subtitle = "A friendly magnetic game";

  r.DrawText(
    heading,
    (width - r.MeasureText(heading, 36)) / 2,
    15,
    36,
    r.WHITE,
  );
  r.DrawText(
    subtitle,
    (width - r.MeasureText(subtitle, 22)) / 2,
    68,
    22,
    r.LIGHTGRAY,
  );

  r.DrawLine(30, 110, width - 30, 110, r.GRAY);
};

const drawPlayers = (players) => {
  const width = r.GetScreenWidth();

  r.DrawRectangleRounded(
    { x: 25, y: 125, width: 220, height: 85 },
    0.15,
    10,
    r.BLACK,
  );
  r.DrawText("PLAYER A", 45, 138, 20, r.SKYBLUE);
  r.DrawText(`Magnets: ${players.A.currentMagnet}`, 45, 170, 22, r.WHITE);

  r.DrawRectangleRounded(
    { x: width - 245, y: 125, width: 220, height: 85 },
    0.15,
    10,
    r.BLACK,
  );
  r.DrawText("PLAYER B", width - 225, 138, 20, r.ORANGE);
  r.DrawText(
    `Magnets: ${players.B.currentMagnet}`,
    width - 225,
    170,
    22,
    r.WHITE,
  );

  const turn = `PLAYER ${players.current}'S TURN`;

  r.DrawRectangleRounded(
    { x: width / 2 - 130, y: 110, width: 260, height: 50 },
    0.3,
    10,
    r.BLACK,
  );

  r.DrawText(turn, (width - r.MeasureText(turn, 22)) / 2, 125, 22, r.GREEN);
};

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
    { x: 50, y: 40 },
    0,
    r.WHITE,
  );
};

const drawMagnets = (magnets, magnet) => {
  for (const position of magnets) {
    r.DrawCircle(position.x, position.y, magnet.radius, magnet.color);
  }
};

const drawRestart = (players) => {
  const width = r.GetScreenWidth();
  const height = r.GetScreenHeight();

  const winner = players.A.currentMagnet === 0 ? "PLAYER A" : "PLAYER B";
  const heading = `${winner} WINS!`;
  const instruction = "PRESS R TO RESTART";

  r.DrawRectangle(0, 0, width, height, { r: 0, g: 0, b: 0, a: 150 });

  r.DrawRectangleRounded(
    { x: width / 2 - 220, y: height / 2 - 90, width: 440, height: 180 },
    0.15,
    10,
    r.DARKGRAY,
  );

  r.DrawText(
    "GAME OVER",
    (width - r.MeasureText("GAME OVER", 18)) / 2,
    height / 2 - 65,
    18,
    r.LIGHTGRAY,
  );

  r.DrawText(
    heading,
    (width - r.MeasureText(heading, 45)) / 2,
    height / 2 - 25,
    45,
    r.GREEN,
  );

  r.DrawText(
    instruction,
    (width - r.MeasureText(instruction, 25)) / 2,
    height / 2 + 40,
    25,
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

  drawHeading();
  drawPlayers(game.players);

  if (game.gameStates.IS_GAME_OVER) {
    drawRestart(game.players);
  }
};

module.exports = { drawGame };
