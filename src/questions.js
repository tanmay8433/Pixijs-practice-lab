import gsap from "gsap";
import { Application, Graphics } from "pixi.js"

(async()=>{

const app=new Application()
await app.init({
  resizeTo:window,
  background:0xff0000
})

document.getElementById("pixi-container").appendChild(app.canvas);
// Creating a Graphics and moving it around the screen using Gsap timeline
// create the different different graphics like polygeon,rect,rectround,circle,ellipse etc 
// color change click on the sprite or graphic 
// move the sprite or graphic based on the mouse by using pointermove
const box=new Graphics()

// rect--x,y,w,h
// .rect(0,100,100,100)   

// circle--x,y,radius
// .circle(100,100,50)

// star- x,y,point,radius,inneradius?,rotation?
// .star(100,100,5,50)

// moveto and lineto(x,y)   
// box.moveTo(50,100)   //// Starting point
// box.lineTo(300,100)  // // end point
// box.stroke({
//   color:0xffffff,
//   width:4
// })

// box.poly([
//         // { x: 200, y: 50 },
//         // { x: 250, y: 100 },
//         // { x: 200, y: 150 },
//         // { x: 150, y: 100 }

//         // below we create the triagle using poly
//          100, 50,   // Top point
//     50, 150,   // Bottom-left point
//     150, 150,  // Bottom-right point
//     ])
// (x,y,radiusx,radiusy)
    // box.ellipse(100,100,50,30)

    // (x,y,w ,h,radius?)
    box.roundRect(50, 50, 100, 75, 15)
.fill("white")
// stroke draws the outline or border.
// .stroke({
//         width: 2,
//         color: 0x19bb00
//     })
    // Transform----Position, rotation, scale, pivot, and skew control how the object appears on the screen.
// box.x = 100;
// box.y = 50;
// box.rotation = 0;
// box.scale.set(1.2);
// Make the graphic interactive
// box.eventMode="static"
// box.cursor="pointer"


// box.on("pointerdown",()=>{
// const randomColor=Math.floor(Math.random() * 0xffffff)
// box.clear()
//   box.roundRect(50, 50, 100, 75, 15)
//   .fill(randomColor)

// reuse the graphic for change the color
// tint is a property that changes the color of a graphic or sprite.
// box.tint=Math.floor(Math.random() * 0xffffff)
// })

app.stage.addChild(box)
// gsap.timeline() creates an animation timeline.
// a timeline is used to manage multiple animations in sequence or at the same time.
// const timeline=gsap.timeline()

// timeline.to(box, { x: 300, duration: 2 }) moves the rectangle to the right over 2 seconds.
// timeline.to(box,{
//   x:300,
//   duration:2,
//   ease:"power1.inOut"
// })
// Move box with mouse
  app.stage.eventMode = "static";
  app.stage.hitArea = app.screen;

  app.stage.on("pointermove", (event) => {
    box.x = event.global.x;
    box.y = event.global.y;
  });


  
// below code used for dragging start---------
// box.eventMode="static"
// box.cursor="grab";
// let dragging=false;
// let offsetX=0;
// let offsetY=0;

// box.on("pointerdown",(event)=>{
//    dragging=true;
// offsetX=event.global.x - box.x
// offsetY=event.global.y - box.y



// })
//  app.stage.eventMode = "static";
//   app.stage.hitArea = app.screen;

// app.stage.on("pointermove",(event)=>{
//   if(!dragging) return;
//   box.position.set(event.global.x-offsetX , event.global.y-offsetY)

//  })
// app.stage.on("pointerup",()=>dragging=false)
// app.stage.on("pointeroutside",()=>dragging=false)

// below code used for dragging end---------
})()