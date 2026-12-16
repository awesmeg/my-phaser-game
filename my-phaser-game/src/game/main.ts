import { MainGame } from "./scenes/mainGame";
import { GameOver } from "./scenes/gameOver";
import { AUTO, Game, Scale, Types } from "phaser";
import { GameUi } from "./scenes/game-ui";
import { PreLoader } from "./scenes/pre-loader";
import { Level02 } from "./scenes/level-02";
import { Victory } from "./scenes/victory";
import { Level03 } from "./scenes/level-03";
import { Level04 } from "./scenes/level-04";
import { Level05 } from "./scenes/level-05";

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
  type: AUTO, // most performant engine
  width: 800,
  height: 600,
  parent: "game-container",
  backgroundColor: "#028af8",
  scale: {
    mode: Scale.FIT,
    autoCenter: Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 800 },
      debug: false,
    },
  },
  scene: [
    PreLoader,
    MainGame,
    GameOver,
    Level02,
    Level03,
    Level04,
    Level05,
    GameUi,
    Victory,
  ],
};

const StartGame = (parent: string) => {
  return new Game({ ...config, parent });
};

export default StartGame;
