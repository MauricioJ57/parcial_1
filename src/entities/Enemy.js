import {
  ENEMY_MODE,
  advanceToward,
  distanceBetween,
  modeForDistance,
  nextWaypointIndex,
} from '../ai/enemyState.js';

export class Enemy {
  constructor(scene, waypoints, options = {}) {
    if (!Array.isArray(waypoints) || waypoints.length < 2) {
      throw new Error('El enemigo necesita al menos dos waypoints.');
    }

    const {
      speed = 90,
      detectionRadius = 150,
      startIndex = 0,
      color = 0xff4d4d,
      alertColor = 0xfacc15,
    } = options;

    this.waypoints = waypoints;
    this.speed = speed;
    this.detectionRadius = detectionRadius;
    this.color = color;
    this.alertColor = alertColor;
    this.mode = ENEMY_MODE.PATROL;
    this.currentIndex = nextWaypointIndex(startIndex, waypoints.length);

    const start = waypoints[startIndex];
    this.rect = scene.add
      .rectangle(start.x, start.y, 30, 30, color)
      .setStrokeStyle(2, 0x7f1d1d)
      .setDepth(6);

    this.detectionCircle = scene.add
      .circle(start.x, start.y, detectionRadius, color, 0.1)
      .setStrokeStyle(2, color, 0.45)
      .setDepth(3);
  }

  get x() {
    return this.rect.x;
  }

  get y() {
    return this.rect.y;
  }

  update(delta, player) {
    const dt = delta / 1000;
    const distance = distanceBetween(this.rect, player.rect);
    const nextMode = modeForDistance(distance, this.detectionRadius);

    if (nextMode !== this.mode) {
      this.setMode(nextMode);
    }

    if (this.mode === ENEMY_MODE.PATROL) {
      const target = this.waypoints[this.currentIndex];
      const next = advanceToward(this.rect, target, this.speed * dt);

      this.rect.setPosition(next.x, next.y);

      if (next.arrived) {
        this.currentIndex = nextWaypointIndex(
          this.currentIndex,
          this.waypoints.length,
        );
      }
    }

    this.detectionCircle.setPosition(this.rect.x, this.rect.y);
  }

  setMode(mode) {
    this.mode = mode;
    const isAlert = mode === ENEMY_MODE.ALERT;
    const activeColor = isAlert ? this.alertColor : this.color;

    this.rect.setFillStyle(activeColor);
    this.detectionCircle.setFillStyle(activeColor, isAlert ? 0.18 : 0.1);
    this.detectionCircle.setStrokeStyle(2, activeColor, isAlert ? 0.8 : 0.45);
  }
}
