import p5 from "p5";
import { Tower } from "./tower";
import { Bullet } from "./bullet";

export class Enemy {
  p: p5;
  x: number;
  y: number;
  radius: number;
  target: Tower;
  dx: number;
  dy: number;
  speed: number;

  constructor(p: p5, radius: number, target: Tower) {
    this.p = p;
    this.x = 0;
    this.y = 0;
    this.dx = 0;
    this.dy = 0;
    this.radius = radius;
    this.target = target;
    this.speed = 25;
  }

  setDirection() {
    const angle = Math.atan2(this.target.y - this.y, this.target.x - this.x);
    this.dx = Math.cos(angle);
    this.dy = Math.sin(angle);
  }

  setPositionOutside(width: number, height: number) {
    const side = this.p.floor(this.p.random(4));

    let x: number;
    let y: number;

    if (side === 0) {
      x = -this.radius;
      y = this.p.random(-this.radius, height + this.radius);
    } else if (side === 1) {
      x = width + this.radius;
      y = this.p.random(-this.radius, height + this.radius);
    } else if (side === 2) {
      x = this.p.random(-this.radius, width + this.radius);
      y = -this.radius;
    } else {
      x = this.p.random(-this.radius, width + this.radius);
      y = height + this.radius;
    }

    this.setPosition(x, y);
  }

  setPosition(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  move() {
    const distance = this.speed * (this.p.deltaTime / 1000);

    this.setPosition(this.x + this.dx * distance, this.y + this.dy * distance);
  }

  hitTarget() {
    return (
      this.p.dist(this.x, this.y, this.target.x, this.target.y) <
      this.target.radius * 0.6
    );
  }

  hitBy(bullets: Bullet[]) {
    for (const bullet of bullets) {
      if (this.p.dist(this.x, this.y, bullet.x, bullet.y) < this.radius * 0.6) {
        return true;
      }
    }
    return false;
  }

  draw() {
    this.p.fill(200, 40, 40);
    this.p.ellipse(this.x, this.y, this.radius, this.radius);
  }
}
