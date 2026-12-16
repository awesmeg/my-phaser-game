import { Scene, Math } from "phaser";
import { levels } from "../utils/constants";
import { Player } from "../entities/players";

export class BaseLevel extends Scene {
  player: any;
  platforms: any;
  stars: any;
  enemies: any;
  nextLevel: string;
  isGameOver: boolean = false;
  cursors: any;
  lives: any;

  setupColliders() {
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.playerHit,
      undefined,
      this,
    );
  }

  collectStar(_player: any, star: any) {
    this.registry.inc("score", 1);
    star.destroy();

    let starsLeft = this.stars.getChildren();
    if (starsLeft.length === 0) {
      this.scene.start(this.nextLevel);
    }
  }

  playerHit(_player: any, _enemy: any) {
    console.log("Player hit!");
    this.isGameOver = true;
  }

  spawnSaw(x: number, y: number, x2: number, x3: number, y2: number, y3: number,): void {
    const saw = this.enemies.create(x, y, "blocks", "saw");
    saw
      .setScale(0.25)
      .setCollideWorldBounds(true)
      .setVelocityX(Math.Between(x2, x3))
      .setVelocityY(Math.Between(y2, y3))
      .setBounce(1);

    saw.body.setAllowGravity(false);
  }
  spawnSpike(x: number, y: number): void {
    const spikes = this.enemies.create(x, y, "blocks", "spikes");
    spikes.setScale(0.25);
    spikes.body.setAllowGravity(false);
  }
}
