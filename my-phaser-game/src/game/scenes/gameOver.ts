import { Scene } from "phaser";

export class GameOver extends Scene {
  constructor() {
    super("GameOver");
  }

  create() {
    this.add.text(400, 400, "Ded", {
      fontFamily: "Arial Black",
      fontSize: 64,
    });
  }
}
