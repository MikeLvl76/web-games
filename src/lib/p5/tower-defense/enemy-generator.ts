import p5 from "p5";
import { Enemy } from "./enemy";
import { Tower } from "./tower";
import { Bullet } from "./bullet";

export class EnemyGenerator {
  p: p5;
  count: number | "unlimited";
  displayCount: number;
  target: Tower;
  enemies: Enemy[];
  killed: number;

  constructor(
    p: p5,
    count: number | "unlimited",
    displayCount: number,
    target: Tower,
  ) {
    this.p = p;
    this.count = count;
    this.displayCount = displayCount;
    this.target = target;
    this.enemies = Array.from({ length: displayCount }, (_, k) => {
      const enemy = new Enemy(p, 20, target);
      enemy.setPositionOutside(p.width, p.height);
      enemy.setDirection();
      return enemy;
    });
    this.killed = 0;
  }

  generate() {
    if (this.enemies.length < this.displayCount) {
      const range = this.displayCount - this.enemies.length;
      if (this.count !== "unlimited") {
        this.count -= range;
        if (this.count <= 0) {
          // cannot generate more enemies
          return;
        }
      }
      for (let i = 0; i < range; i++) {
        const enemy = new Enemy(this.p, 20, this.target);
        enemy.setPositionOutside(this.p.width, this.p.height);
        enemy.setDirection();
        this.enemies.push(enemy);
      }
    }
  }

  increaseSpeed() {
    for (const enemy of this.enemies) {
      enemy.speed += Math.floor(enemy.speed * 0.05);
    }
  }

  manage(bullets: Bullet[], onTargetHit: () => void) {
    for (let index = 0; index < this.enemies.length; index++) {
      const enemy = this.enemies[index];

      enemy.move();
      enemy.draw();

      if (enemy.hitTarget()) {
        this.enemies.splice(index, 1);
        onTargetHit();
      }

      if (enemy.hitBy(bullets)) {
        this.enemies.splice(index, 1);
        this.killed++;
      }
    }
  }
}
