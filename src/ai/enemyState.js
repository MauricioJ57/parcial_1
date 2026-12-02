export const ENEMY_MODE = Object.freeze({
  PATROL: 'PATROL',
  ALERT: 'ALERT',
});

export function distanceBetween(a, b) {
  if (!a || !b) {
    return Number.POSITIVE_INFINITY;
  }

  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function modeForDistance(distance, detectionRadius) {
  return distance <= detectionRadius ? ENEMY_MODE.ALERT : ENEMY_MODE.PATROL;
}

export function advanceToward(position, target, step) {
  const dx = target.x - position.x;
  const dy = target.y - position.y;
  const distance = Math.hypot(dx, dy);

  if (distance === 0 || distance <= step) {
    return { x: target.x, y: target.y, arrived: true };
  }

  return {
    x: position.x + (dx / distance) * step,
    y: position.y + (dy / distance) * step,
    arrived: false,
  };
}

export function nextWaypointIndex(currentIndex, waypointCount) {
  if (waypointCount <= 0) {
    return 0;
  }

  return (currentIndex + 1) % waypointCount;
}
