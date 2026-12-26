const r = require("raylib");

const { calcDistance } = require("./helpers");

const detectCluster = (magnets, position, magnet) => {
  return magnets.filter(
    (placedMagnet) =>
      calcDistance(placedMagnet, position) <= magnet.magneticField,
  );
};

const removeCluster = (game, clusters) => {
  game.placedMagnets = game.placedMagnets.filter(
    (magnet) => !clusters.includes(magnet),
  );
};

const manageCluster = (game, clusterMagnets, cluster, position) => {
  clusterMagnets.push(position);

  cluster.magnets = clusterMagnets.map((magnet) => ({
    x: magnet.x,
    y: magnet.y,
    startX: magnet.x,
    startY: magnet.y,
  }));

  cluster.target = position;
  cluster.startTime = r.GetTime();

  removeCluster(game, clusterMagnets);
  game.gameStates.CURRENT_STATE = game.gameStates.SHOW_CLUSTER;

  return;
};

const updateClusterAnimation = (game) => {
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

module.exports = { detectCluster, manageCluster, updateClusterAnimation };
