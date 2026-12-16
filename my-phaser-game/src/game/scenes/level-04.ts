import { levels } from "../utils/constants";
import { Player } from "../entities/players";
import { BaseLevel } from "./base-level";
import { Math } from "phaser";


// tips for beating the level:
// stay around the edge of the top platform and jump after it bounces off the roof
// repeat for the other platform
// then jump on the edge of the platform to get past the spikes and onto the rightmost platform
// carefully fall onto the bottom platform and get the star


export class Level04 extends BaseLevel {
  constructor() {
    super(levels.level04);
    this.nextLevel = levels.level05;
  }

  create() {
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();

    // other platforms
    this.platforms.create(400, 400, "ground");
    this.platforms.create(200, 100, "ground");
    this.platforms.create(400, 100, "ground");
    this.platforms.create(800, 200, "ground");
    this.platforms.create(965, 450, "ground");
    this.platforms.create(565, 600, "ground");
    this.platforms.create(460, 600, "ground");
    this.platforms.create(1065, 600, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 5,
      setXY: { x: 688, y: 400, stepX: -70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.1, 0.3));
    }

    this.enemies = this.physics.add.group();
    this.player = new Player(this, 100, 0);
    this.setupColliders();
    this.scene.launch("GameUi");

    this.spawnSaw(630, 50, 0, 0, 400, 400);

    this.spawnSpike(708, 443.5);
    this.spawnSpike(700, 443.5);
    this.spawnSpike(670, 443.5);
    this.spawnSpike(640, 443.5);
    this.spawnSpike(610, 443.5);
    this.spawnSpike(580, 443.5);

    // floor kill box
    this.spawnSpike(800, 603.5);
    this.spawnSpike(780, 603.5);
    this.spawnSpike(760, 603.5);
    this.spawnSpike(740, 603.5);
    this.spawnSpike(720, 603.5);
    this.spawnSpike(700, 603.5);
    this.spawnSpike(680, 603.5);
    this.spawnSpike(660, 603.5);
    this.spawnSpike(640, 603.5);
    this.spawnSpike(620, 603.5);
    this.spawnSpike(600, 603.5);
    this.spawnSpike(580, 603.5);
    this.spawnSpike(560, 603.5);
    this.spawnSpike(540, 603.5);
    this.spawnSpike(520, 603.5);
    this.spawnSpike(500, 603.5);
    this.spawnSpike(480, 603.5);
    this.spawnSpike(460, 603.5);
    this.spawnSpike(440, 603.5);
    this.spawnSpike(420, 603.5);
    this.spawnSpike(400, 603.5);
    this.spawnSpike(380, 603.5);
    this.spawnSpike(360, 603.5);
    this.spawnSpike(340, 603.5);
    this.spawnSpike(320, 603.5);
    this.spawnSpike(300, 603.5);
    this.spawnSpike(280, 603.5);
    this.spawnSpike(260, 603.5);
    this.spawnSpike(240, 603.5);
    this.spawnSpike(220, 603.5);
    this.spawnSpike(200, 603.5);
    this.spawnSpike(180, 603.5);
    this.spawnSpike(160, 603.5);
    this.spawnSpike(140, 603.5);
    this.spawnSpike(120, 603.5);
    this.spawnSpike(100, 603.5);
    this.spawnSpike(80, 603.5);
    this.spawnSpike(60, 603.5);
    this.spawnSpike(40, 603.5);
    this.spawnSpike(20, 603.5);
    this.spawnSpike(0, 603.5);
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }
  }
}
