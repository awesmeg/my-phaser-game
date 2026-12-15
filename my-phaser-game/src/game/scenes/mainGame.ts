import { levels } from "../utils/constants";
import { Player } from "../entities/players";
import { BaseLevel } from "./base-level";
import { Math } from "phaser";

export class MainGame extends BaseLevel {
  constructor() {
    super(levels.level01);
    this.nextLevel = levels.level02;
  }

  create() {
    this.lives = 3;
    let iframe = 32;

    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    // bottom ground
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    // other platforms
    this.platforms.create(400, 400, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 2,
      setXY: { x: 322, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.1, 0.3));
    }
    this.enemies = this.physics.add.group();
    this.enemies = this.physics.add.group();
    this.spawnSpike(500,532);
    this.spawnSpike(300,532);
    this.player = new Player(this, 400, 450);
    this.setupColliders();
    this.scene.launch("GameUi");
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }
  }
}
