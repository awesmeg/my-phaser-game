import { Scene } from "phaser";

export class Victory extends Scene {
  constructor() {
    super("Victory");
  }

  create() {
    this.add.text(400, 400, "Win", {
      fontFamily: "Arial Black",
      fontSize: 64,
    });
  }
}
