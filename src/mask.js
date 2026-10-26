
import {
  Application,
  Assets,
  Container,
  Graphics,
  Sprite
} from "pixi.js";

(async () => {
  const app = new Application();

  await app.init({
    resizeTo: window,
    background: 0xff0000,
    antialias: true
  });

  app.canvas.style.display = "block";
  document.body.style.margin = "0";
  // document.body.style.overflow = "hidden";
  document.body.appendChild(app.canvas);
// mask questions 
  // Load images first
  await Assets.load([
    { alias: "tree", src: "assets/normal-tree.png" },
    { alias: "lightTree", src: "assets/light-tree.png" }
  ]);

  const treeContainer = new Container();
  app.stage.addChild(treeContainer);

  // Normal tree
  const tree = new Sprite(Assets.get("tree"));
  tree.position.set(0, 0);
  treeContainer.addChild(tree);

  // Light tree, on top of normal tree
  const lightTree = new Sprite(Assets.get("lightTree"));
  lightTree.position.set(0, 0);
  treeContainer.addChild(lightTree);


// Create mask container once
const maskContainer = new Container();

maskContainer.position.set(
  lightTree.x,
  lightTree.y + lightTree.height // used when using bottom to top , 
);

// Draw mask once, with its top-left at (0, 0)
const mask = new Graphics()
  .rect(0, 0, lightTree.width, lightTree.height)
  .fill(0xffffff);

// Move the rectangle upward so its bottom aligns with the container
mask.y = -lightTree.height;

maskContainer.addChild(mask);
treeContainer.addChild(maskContainer);

// Apply mask
lightTree.mask = maskContainer;

// Update only scale
const updateMask = (percentage) => {
  // Math.max() returns the largest value, and Math.min() returns the smallest value.
  maskContainer.scale.y = Math.max(0, Math.min(100, percentage)) / 100;
};

// Test
updateMask(50);


})();
