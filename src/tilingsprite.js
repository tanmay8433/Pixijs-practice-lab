import { Application, Assets, TilingSprite } from 'pixi.js';

(async () => {
    // 1. Initialize the Application
    const app = new Application();
    await app.init({ 
        resizeTo: window, 
        background: 0x1099bb, 
    });
    
    document.getElementById('pixi-container').appendChild(app.canvas);

    // 2. Asynchronously load the seamless background image
    const texture = await Assets.load('assets/images.jpg');

    // 3. Create the TilingSprite using the loaded texture
    // TilingSprite is a high-performance scene object used to render a repeating texture across a rectangular area.
    const background = new TilingSprite({ 
        texture: texture, 
        width: app.screen.width, 
        height: app.screen.height 
    });

    // Add it to the stage
    app.stage.addChild(background);

    // 4. Animate the texture coordinates
    app.ticker.add((ticker) => {
        // In v8, the ticker callback passes a Ticker object. Use ticker.deltaTime if needed.
        background.tilePosition.x -= 2;
    });
})();
