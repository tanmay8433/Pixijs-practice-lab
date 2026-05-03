import { Application, Assets } from "pixi.js";
import { Spine } from "@esotericsoftware/spine-pixi-v8";

(async () => {
  const app = new Application();

  await app.init({
    resizeTo: window,
    background: "#1099bb",
  });

  document.getElementById("pixi-container").appendChild(app.canvas);

  // Load assets
  await Assets.load([
    "assets/spineboy-ess.json",
    "assets/spineboy.atlas"
  ]);

  // Create spine
  const spine = Spine.from({
    skeleton: "assets/spineboy-ess.json",
    atlas: "assets/spineboy.atlas"
  });

  spine.x = app.screen.width / 2;
  spine.y = app.screen.height/1;
  spine.scale.set(0.5);

  app.stage.addChild(spine);

  // Play animation
  spine.state.setAnimation(0, "death", true);
  spine.state.timeScale = 1;
})();