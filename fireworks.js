const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let w, h;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const fireworks = [];

class Firework {
  constructor() {
    this.x = Math.random() * w;
    this.y = h;
    this.targetY = Math.random() * h / 2;
    this.color = `hsl(${Math.random() * 360},100%,60%)`;
    this.speed = 4 + Math.random() * 3;
    this.exploded = false;
    this.particles = [];
  }
  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      if (this.y <= this.targetY) {
        this.exploded = true;
        for (let i = 0; i < 40; i++) {
          this.particles.push({
            x: this.x,
            y: this.y,
            vx: Math.cos(i) * Math.random() * 4,
            vy: Math.sin(i) * Math.random() * 4,
            life: 60
          });
        }
      }
    } else {
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
      });
    }
  }
  draw() {
    if (!this.exploded) {
      ctx.fillStyle = this.color;
      ctx.fillRect(this.x, this.y, 2, 6);
    } else {
      this.particles.forEach(p => {
        ctx.fillStyle = this.color;
        ctx.fillRect(p.x, p.y, 2, 2);
      });
    }
  }
}

function loop() {
  ctx.clearRect(0, 0, w, h);
  if (Math.random() < 0.05) fireworks.push(new Firework());
  fireworks.forEach((f, i) => {
    f.update();
    f.draw();
    if (f.exploded && f.particles.every(p => p.life <= 0)) fireworks.splice(i, 1);
  });
  requestAnimationFrame(loop);
}
loop();
