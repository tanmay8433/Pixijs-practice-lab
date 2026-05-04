import { Application, Assets, BitmapText } from "pixi.js";
import { Spine } from "@esotericsoftware/spine-pixi-v8";

(async () => {
  const app = new Application();

  await app.init({
    resizeTo: window,
    background: "#1099bb",
  });

  document.getElementById("pixi-container").appendChild(app.canvas);

  await Assets.load([
    "assets/spineboy-ess.json",
    "assets/spineboy.atlas",
    "https://pixijs.com/assets/bitmap-font/desyrel.xml"
  ]);

  const spine = Spine.from({
    skeleton: "assets/spineboy-ess.json",
    atlas: "assets/spineboy.atlas"
  });

  spine.x = app.screen.width / 2;
  spine.y = app.screen.height / 1;
  spine.scale.set(0.5);

  app.stage.addChild(spine);

  spine.state.setAnimation(0, "death", true);

  // Counter
  let count = 0;

  const counterText = new BitmapText({
    text: `Count: ${count}`,
    style: {
      fontFamily: "Desyrel",
      fontSize: 55,
      align:"left"
    }
  });

  // counterText.x = app.screen.width / 2 - 100;
  // counterText.y = 100;

  counterText.eventMode = "static";
  counterText.cursor = "pointer";

  counterText.on("pointerdown", () => {
    count++;
    counterText.text = `Count: ${count}`;
  });

  app.stage.addChild(counterText);
})();