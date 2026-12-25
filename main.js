const r = require("raylib");

const setup = () => {
  const width = 1000;
  const height = 1000;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "Kluster");
  r.SetTargetFPS(60);

  const gameArea = {
    x: width / 2,
    y: height / 2,
    radius: 400,
  };

  const magnet = {
    radius: 30,
    color: r.GRAY,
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
    hasPlayed: false,
  };
  players.current = "A";

  const placedMagnets = [];

  return { gameArea, magnet, placedMagnets, players };
};

const manageTurn = (players) => {
  if (players.hasPlayed) {
    players.current = players.current === "A" ? "B" : "A";
    hasPlayed = false;
  }
};

const isInsideGameArea = (position, gameArea) => {
  const { x, y, radius: r } = gameArea;
  const { x: posX, y: posY } = position;
  const dx = posX - x;
  const dy = posY - y;
  const newRadius = r - 40;

  return dx * dx + dy * dy < newRadius * newRadius;
};

const getPlacedMagnetPos = (placedMagnets, gameArea, players) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const mousePosition = r.GetMousePosition();
    manageTurn(players);

    if (isInsideGameArea(mousePosition, gameArea)) {
      console.log(players.current);
      placedMagnets.push(mousePosition);
      players.hasPlayed = true;
    }
  }
};

const drawMagnets = (placedMagnets, magnet) => {
  placedMagnets.forEach((element) => {
    r.DrawCircle(element.x, element.y, magnet.radius, magnet.color);
  });
};

const main = () => {
  const world = setup();
  const { gameArea, magnet, placedMagnets, players } = world;

  while (!r.WindowShouldClose()) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    r.DrawRing(
      { x: gameArea.x, y: gameArea.y },
      gameArea.radius - 10,
      gameArea.radius,
      0,
      360,
      50,
      r.BLACK,
    );
    getPlacedMagnetPos(placedMagnets, gameArea, players);
    drawMagnets(placedMagnets, magnet);
    r.EndDrawing();
  }

  r.CloseWindow();
};

main();
