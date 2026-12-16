import { levels } from "../utils/constants";
import { Player } from "../entities/players";
import { BaseLevel } from "./base-level";
import { Math } from "phaser";

export class Level02 extends BaseLevel {
  constructor() {
    super(levels.level02);
    this.nextLevel = levels.level03;
  }

  create() {
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    // bottom ground
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    // other platforms
    this.platforms.create(400, 400, "ground");

    this.platforms.create(800, 250, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 2,
      setXY: { x: 788, y: 0, stepX: -70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.1, 0.3));
    }

    this.enemies = this.physics.add.group();
    this.spawnSaw(580, 300, 0, 0, 500, 500);
    this.player = new Player(this, 400, 400);
    this.setupColliders();
    this.scene.launch("GameUi");
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }
  }
}
