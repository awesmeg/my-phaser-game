import { levels } from "../utils/constants";
import { Player } from "../entities/players";
import { BaseLevel } from "./base-level";
import { Math } from "phaser";


// tips for beating the level:
// hold jump to bounce off a star
// 

export class Level05 extends BaseLevel {
  constructor() {
    super(levels.level05);
    this.nextLevel = levels.victory;
  }

  create() {
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    // bottom ground
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    // other platforms
    this.platforms.create(70, 370, "ground");
    this.platforms.create(730, 370, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 9,
      setXY: { x: 82, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.1, 0.3));
    }
    this.enemies = this.physics.add.group();
    this.enemies = this.physics.add.group();
    this.spawnSaw(400,400,0,0, 500,500);
    this.spawnSaw(400,400,-300,-300, -300,-300);
    this.spawnSaw(400,400,200,200,200,200);
    this.player = new Player(this, 100, 250);
    this.setupColliders();
    this.scene.launch("GameUi");

    this.spawnSpike(790, 530.5);
    this.spawnSpike(760, 530.5);
    this.spawnSpike(730, 530.5);
    this.spawnSpike(700, 530.5);
    this.spawnSpike(670, 530.5);
    this.spawnSpike(640, 530.5);
    this.spawnSpike(610, 530.5);
    this.spawnSpike(580, 530.5);
    this.spawnSpike(550, 530.5);
    this.spawnSpike(520, 530.5);
    this.spawnSpike(490, 530.5);
    this.spawnSpike(460, 530.5);
    this.spawnSpike(430, 530.5);
    this.spawnSpike(400, 530.5);
    this.spawnSpike(370, 530.5);
    this.spawnSpike(340, 530.5);
    this.spawnSpike(310, 530.5);
    this.spawnSpike(280, 530.5);
    this.spawnSpike(250, 530.5);
    this.spawnSpike(220, 530.5);
    this.spawnSpike(190, 530.5);
    this.spawnSpike(160, 530.5);
    this.spawnSpike(130, 530.5);
    this.spawnSpike(100, 530.5);
    this.spawnSpike(70, 530.5);
    this.spawnSpike(40, 530.5);
    this.spawnSpike(10, 530.5);
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }
  }
}
