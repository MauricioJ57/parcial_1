function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export class Player {
  constructor(scene, x, y) {
    this.rect = scene.add
      .rectangle(x, y, 28, 28, 0x38bdf8)
      .setStrokeStyle(2, 0xe0f2fe)
      .setDepth(5);

    this.speed = 220;
    this.halfSize = 14;
    this.bounds = {
      minX: this.halfSize,
      maxX: scene.scale.width - this.halfSize,
      minY: this.halfSize,
      maxY: scene.scale.height - this.halfSize,
    };
  }

  get x() {
    return this.rect.x;
  }

  get y() {
    return this.rect.y;
  }

  update(delta, cursors, wasd) {
    const dt = delta / 1000;
    let dx = 0;
    let dy = 0;

    if (cursors.left.isDown || wasd.left.isDown) {
      dx -= 1;
    }
    if (cursors.right.isDown || wasd.right.isDown) {
      dx += 1;
    }
    if (cursors.up.isDown || wasd.up.isDown) {
      dy -= 1;
    }
    if (cursors.down.isDown || wasd.down.isDown) {
      dy += 1;
    }

    if (dx !== 0 || dy !== 0) {
      const length = Math.hypot(dx, dy);
      dx /= length;
      dy /= length;
    }

    this.rect.x = clamp(
      this.rect.x + dx * this.speed * dt,
      this.bounds.minX,
      this.bounds.maxX,
    );
    this.rect.y = clamp(
      this.rect.y + dy * this.speed * dt,
      this.bounds.minY,
      this.bounds.maxY,
    );
  }
}
