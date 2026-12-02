import Phaser from 'phaser';
import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';

const WAYPOINTS = [
  { x: 200, y: 150 },
  { x: 600, y: 150 },
  { x: 600, y: 450 },
  { x: 200, y: 450 },
];

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    this.drawWaypointPath();

    this.player = new Player(this, 400, 300);
    this.enemy = new Enemy(this, WAYPOINTS, {
      speed: 90,
      detectionRadius: 150,
      startIndex: 0,
    });

    this.add
      .text(16, 16, 'IA Enemigos', {
        fontFamily: 'monospace',
        fontSize: '20px',
        color: '#e2e8f0',
      })
      .setDepth(10);

    this.add
      .text(16, 46, 'Mover: Flechas / WASD', {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: '#94a3b8',
      })
      .setDepth(10);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
    });
  }

  drawWaypointPath() {
    const graphics = this.add.graphics().setDepth(1);
    graphics.lineStyle(2, 0x334155, 1);
    graphics.beginPath();
    graphics.moveTo(WAYPOINTS[0].x, WAYPOINTS[0].y);

    for (let index = 1; index < WAYPOINTS.length; index += 1) {
      graphics.lineTo(WAYPOINTS[index].x, WAYPOINTS[index].y);
    }

    graphics.closePath();
    graphics.strokePath();

    for (const waypoint of WAYPOINTS) {
      this.add.circle(waypoint.x, waypoint.y, 6, 0x334155).setDepth(1);
    }
  }

  update(time, delta) {
    this.player.update(delta, this.cursors, this.wasd);
    this.enemy.update(delta, this.player);
  }
}
