await Canvas(1120,630);
let outerCubeImg=await loadImage('./assets/outerCube.png');
let innerCubeImg=await loadImage('./assets/innerCube.png');
let shipColor1Img=await loadImage('./assets/shipColor1.png');
let shipColor2Img=await loadImage('./assets/shipColor2.png');
let CBlockCHbxImg=await loadImage('./assets/CBlockCHbx.png');
let CBlockDHbxImg=await loadImage('./assets/CBlockDHbx.png');
let level1PlayButtonImg=await loadImage('./assets/playButton.png');
let pauseBgImg=await loadImage('./assets/pauseBg.png');
let restartButtonImg=await loadImage('./assets/restartButton.png');
let unpauseButtonImg=await loadImage('./assets/unpauseButton.png');
let exitButtonImg=await loadImage('./assets/exitButton.png');
let debugButtonImg=await loadImage('./assets/debugButton.png');
let blockImg=await loadImage('./assets/block.png');
let spikeImg=await loadImage('./assets/spike.png');
let orbHbxImg=await loadImage('./assets/orbHbx.png')
let yOrbHbxImg=await loadImage('./assets/yellowOrb.png');
let bOrbHbxImg=await loadImage('./assets/blueOrb.png');
let pOrbHbxImg=await loadImage('./assets/pinkOrb.png');
let gOrbHbxImg=await loadImage('./assets/greenOrb.png');
let rOrbHbxImg=await loadImage('./assets/redOrb.png');
let downGravPortalImg=await loadImage('./assets/downGravPortal.png');
let upGravPortalImg=await loadImage('./assets/upGravPortal.png');
let shipPortalImg=await loadImage('./assets/shipPortal.png');
let cubePortalImg=await loadImage('./assets/cubePortal.png');
let sWideSpikeImg=await loadImage('./assets/sWideSpike.png');
let yellowPadImg=await loadImage('./assets/yellowPad.png');
let bluePadImg=await loadImage('./assets/bluePad.png');
let pinkPadImg=await loadImage('./assets/pinkPad.png');
let redPadImg=await loadImage('./assets/redPad.png');
let groundTextureImg=await loadImage('./assets/ground.png');
let groundGlareImg=await loadImage('./assets/groundGlare.png')
let pusabFont=await load('/assets/fonts/PUSAB___.otf');
frameRate(120);
const TPS=240;
const TICK_MS=1000/TPS;
const TICK_SCALE=60/TPS;
world.autoStep=false;
world.updateRate=60;
world.timeScale=TICK_SCALE;
world.subSteps=1;
let debugMode=false;
allSprites.strokeWeight=0;
camera.zoom=1.1;
let cameraAnchor=new Sprite(200,200,5,5,KIN);
cameraAnchor.visible=false;
cameraAnchor.collider='none';
let ground=new Sprite(200,350,400,100,KIN);
ground.visible=false;
ground.collider='none';
let topGround=new Sprite(200,600,800,200,KIN);
topGround.visible=false;
topGround.collider='none';
let groundBottom=new Sprite(200,875,1200,150,KIN);
groundBottom.visible=false;
groundBottom.shapeColor='#000000';
groundBottom.collider='none';
let cube=new Sprite(120,275,50,50,KIN);
cube.collider='none';
cube.img=outerCubeImg;
cube.image.scale=0.2;
cube.visible=false;
cube.tint="#00ff00";
let ship=new Sprite(120,275,50,50,KIN);
ship.collider='none';
ship.visible=false;
ship.img=shipColor1Img;
ship.tint="#00ff00";
ship.image.scale=0.3;
let shipI=new Sprite(120,275,50,50,KIN);
shipI.collider='none';
shipI.visible=false;
shipI.img=shipColor2Img;
shipI.tint="#0099ff";
shipI.image.scale=0.3;
let shipHbx=new Sprite(120,275,50,50,KIN);
shipHbx.collider='none';
shipHbx.visible=false;
shipHbx.img=CBlockCHbxImg;
shipHbx.image.scale=0.2;
let cubeInner=new Sprite(120,275,50,50,KIN);
cubeInner.collider='none';
cubeInner.img=innerCubeImg;
cubeInner.image.scale=0.2;
cubeInner.visible=false;
cubeInner.tint="#0099ff";
let CBlockCHbx=new Sprite(120,275,50,50,KIN);
CBlockCHbx.collider='none';
CBlockCHbx.visible=false;
CBlockCHbx.img=CBlockCHbxImg;
CBlockCHbx.image.scale=0.2;
let CBlockDHbx=new Sprite(120,275,15,15,KIN);
CBlockDHbx.collider='none';
CBlockDHbx.visible=false;
CBlockDHbx.img=CBlockDHbxImg;
CBlockDHbx.image.scale=0.05;
let level=new Group();
let blocks=new Group();
let spikes=new Group();
let orbHbxs=new Group();
let yOrbs=new Group();
let bOrbs=new Group();
let pOrbs=new Group();
let gOrbs=new Group();
let rOrbs=new Group();
let dPortals=new Group();
let uPortals=new Group();
let sPortals=new Group();
let cPortals=new Group();
let yPads=new Group();
let bPads=new Group();
let pPads=new Group();
let rPads=new Group();
let grounds=new Group();
let topGrounds=new Group();
let ggg=new Group();
let ggg2=new Group();
let yOrbStates=[];
let bOrbStates=[];
let pOrbStates=[];
let gOrbStates=[];
let rOrbStates=[];
let dPortalStates=[];
let uPortalStates=[];
let sPortalStates=[];
let cPortalStates=[];
let yPadStates=[];
let bPadStates=[];
let pPadStates=[];
let rPadStates=[];
let page="levelSelect";
let level1PlayButton=new Sprite(200,200,150,90,KIN);
level1PlayButton.collider='none';
level1PlayButton.img=level1PlayButtonImg;
level1PlayButton.tint="#2d2dff";
level1PlayButton.image.scale=0.6;
let inAir=false;
let onBlock=false;
let level1Types=["s","s", "s","yO", "s", "s","yO", "s", "s", "s", "s", "s", "b", "b", "b","bO","bO","yO","bO", "b", "b", "b", "b", "b", "b", "s", "s","bO", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "b", "b", "b", "b", "b", "b", "b", "b","yO","yO", "b", "b", "b", "b", "b", "s", "s","yO","gO","gO","pO","rO", "b", "b", "b", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s", "s","sG","cG","yPa"];
let level1Xs=   [925,975,1025, 975,1325,1375,1675,1725,1775,1825,1875,1925,1775,1825,1875,2025,2125,2150,2325,2375,2425,2475,2525,2575,2625,2575,2625,2775,2725,2775,2825,1975,2025,2075,2125,2175,2225,2275,2325,2375,2425,2475,3135,3175,3215,3075,3125,3175,3225,3275,3075,3175,3275,3125,3225,3075,3125,3175,3225,3275,3075,3275,3475,3600,3750,3900,4000,4150,4200,4250,3575,3625,3675,3725,3775,3825,3875,3925,3975,4025,4075,4125,4675,4875,  400];
let level1Ys=   [275,275, 275, 225, 275, 275, 175, 275, 275, 275, 275, 275, 125, 125, 125, 225, -25, 125, 125,-125,-125,-125,-125,-125,-125, -75, -75,-275,-350,-350,-350, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 100, 100, 100, 100, 100,  50,  50,  50,  50,  50,   0,   0,   0,   0,   0, 150, 150, 225, 125, 125, 150, 150,   0,   0,   0, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 275, 225, 225,  275];
let level1Rots= [  0,  0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,    0,  0,   0,   0,   0,   0, 180, 180,   0, 180, 180, 180,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0, 180, 180,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0,    0];
let objectCreated=[];
let level1SGm="cube";
let level1SSpeed=-8.583;
let cubeVis=true;
let deadTime=0;
let dead=false;
let levelNum=0;
let gameMode="cube";
let goingUp=false;
let goingDown=false;
let canBuffer=true;
let gravity="down";
let groundCreated=false;
let level1Gravity="down";
let maxHeight=-3000;
let speed=-8.583;
const CUBE_JUMP=16.45;
const CUBE_GRAVITY=0.3233925;
const CUBE_MAX_FALL=22.5;
const SHIP_MAX_RISE=12;
const SHIP_MAX_FALL=9.6;
const SHIP_THRUST=31.02;
const SHIP_STRONG_THRUST=38.82;
const SHIP_GRAVITY=37.26;
const SHIP_WEAK_GRAVITY=24.84;
const SHIP_FALL_THRESHOLD=2.874;
let xOffset=0;
let objects=new Group();
let isUpsideDown=false;
let isRightSideUp=true;
let abovePlayerH=7;
let levelState;
let yVelCache;
let wait=false;
let pauseSprites=new Group();
let shipCamResetY;
let shipCamPlaced=false;
let camYVelCache;
let mouseWait=false;
let offMouseX=0;
let offMouseY=0;
let rectValTop;
let rectValLeft;
let accumulator=0;
let previousFrameTime=performance.now();
let inputQueue=[];
let heldKeys=new Set();
let jumpHeld=false;
let jumpPressed=false;
let jumpReleased=false;
let cursorThing=new Sprite(200,200,1,1);
cursorThing.collider='none';
cursorThing.layer=20;
cursorThing.visible=false;
let pauseBg=new Sprite(camera.x,camera.y,386,386,KIN);
pauseBg.collider='none';
pauseBg.img=pauseBgImg;
pauseBg.image.scale=2;
pauseSprites.add(pauseBg);
let restartButton=new Sprite(camera.x+125,camera.y+50,75,75,KIN);
restartButton.collider='none';
restartButton.img=restartButtonImg;
restartButton.image.scale=0.3;
pauseSprites.add(restartButton);
let unpauseButton=new Sprite(camera.x,camera.y+50,90,90,KIN);
unpauseButton.collider='none';
unpauseButton.img=unpauseButtonImg;
unpauseButton.image.scale=0.36;
pauseSprites.add(unpauseButton);
let exitButton=new Sprite(camera.x-125,camera.y+50,75,75,KIN);
exitButton.collider='none';
exitButton.img=exitButtonImg;
exitButton.image.scale=0.3;
pauseSprites.add(exitButton);
wait=true;
let debugButton=new Sprite(camera.x-140,camera.y-140,75,75,KIN);
debugButton.collider='none';
debugButton.img=debugButtonImg;
debugButton.image.scale=0.2;
pauseSprites.add(debugButton);
for (let i=0; i<level1Types.length; i++){
  objectCreated.push(false);
}

window.addEventListener('keydown', (event)=>{
  if (event.code=="Space" || event.code=="ArrowUp"){
    if (!event.repeat){
      inputQueue.push({
        key:event.code,
        held:true,
        time:performance.now()
      });
    }
  }
});

window.addEventListener('keyup', (event)=>{
  if (event.code=="Space" || event.code=="ArrowUp"){
    inputQueue.push({
      key:event.code,
      held:false,
      time:performance.now()
    });
  }
});

window.addEventListener('blur', ()=>{
  inputQueue.push({
    clear:true,
    time:performance.now()
  });
});

function pauseGame(){
  if (gameMode=="cube"){
    yVelCache=cube.vel.y;
    cube.vel.y=0;
    cube.rotationSpeed=0;
    cameraAnchor.vel.y=0;
  }else if (gameMode=="ship"){
    yVelCache=ship.vel.y;
    ship.vel.y=0;
    shipI.y=ship.y;
  }
  camYVelCache=cameraAnchor.vel.y;
  cameraAnchor.vel.y=0;
  //camera.vel.y=0;
  levelState="paused";
  pauseBg.x=camera.x;
  pauseBg.y=camera.y;
  restartButton.x=camera.x+125;
  restartButton.y=camera.y+50;
  unpauseButton.x=camera.x;
  unpauseButton.y=camera.y+50;
  exitButton.x=camera.x-125;
  exitButton.y=camera.y+50;
  debugButton.x=camera.x-140;
  debugButton.y=camera.y-140;
  pauseSprites.layer=102;
  level.vel.x=0;
  wait=true;
}
function unpauseGame(){
  if (gameMode=="cube"&&dead==false){
    cube.vel.y=yVelCache;
    if (gravity=="down"&&inAir==true){
      cube.rotationSpeed=6;
    }else if (gravity=="up"&&inAir==true){
      cube.rotationSpeed=-6;
    }
  }else if (gameMode=="ship"&&dead==false){
    ship.vel.y=yVelCache;
  }
  levelState="running";
  if(dead==false){
    level.vel.x=speed;
  }
  cameraAnchor.vel.y=camYVelCache;
  wait=true;
}

function updateMenus(){
  if (wait==true){
    wait=false;
  }
  if (kb.presses('1')&&levelState=="running"&&wait==false&&page=="inLevel"){
    pauseGame();
  }
  if (kb.presses('1')&&levelState=="paused"&&wait==false&&page=="inLevel"){
    unpauseGame();
  }
  if (mouse.pressing()==false&&mouseWait==true){
    mouseWait=false;
  }
  if (mouse.pressing()&&cursorThing.overlapping(level1PlayButton)&&page=="levelSelect"&&mouseWait==false){
    levelNum=1;
    page="inLevel";
    findMaxHeight();
    gameMode=level1SGm;
    gravity=level1Gravity;
    levelState="running";
    cameraAnchor.y=150;
    mouseWait=true;
    level1PlayButton.visible=false;
  }
  if (levelState=="paused"){
    if (pauseSprites.length==5){
      if (mouse.pressing()&&cursorThing.overlapping(restartButton)){
        unpauseGame();
        xOffset=0;
        cube.y=275;
        ship.y=275;
        ship.vel.y=0;
        cube.vel.y=0;
        speed=-8.583;
        camera.y=200;
        cameraAnchor.y=200;
        if(levelNum==1){
          gameMode=level1SGm;
        }
        for (let i=0; i<yOrbStates.length; i++){
          yOrbStates.splice(0,1);
        }
        for (let i=0; i<bOrbStates.length; i++){
          bOrbStates.splice(0,1);
        }
        for (let i=0; i<pOrbStates.length; i++){
          pOrbStates.splice(0,1);
        }
        for (let i=0; i<gOrbStates.length; i++){
          gOrbStates.splice(0,1);
        }
        for (let i=0; i<rOrbStates.length; i++){
          rOrbStates.splice(0,1);
        }
        for (let i=0; i<dPortalStates.length; i++){
          dPortalStates.splice(0,1);
        }
        for (let i=0; i<uPortalStates.length; i++){
          uPortalStates.splice(0,1);
        }
        for (let i=0; i<sPortalStates.length; i++){
          sPortalStates.splice(0,1);
        }
        for (let i=0; i<cPortalStates.length; i++){
          cPortalStates.splice(0,1);
        }
        for (let i=0; i<yPadStates.length; i++){
          yPadStates.splice(0,1);
        }
        for (let i=0; i<bPadStates.length; i++){
          bPadStates.splice(0,1);
        }
        for (let i=0; i<pPadStates.length; i++){
          pPadStates.splice(0,1);
        }
        for (let i=0; i<rPadStates.length; i++){
          rPadStates.splice(0,1);
        }
        for (let i=0; i<objectCreated.length; i++){
          objectCreated[i]=false;
        }
        level.deleteAll();
        grounds.deleteAll();
        topGrounds.deleteAll();
        ggg[0].delete();
        ggg2[0].delete();
        groundCreated=false;
        dead=false;
        deadTime=0;
        cube.rotation=0;
        ship.rotation=0;
        gravity=level1Gravity;
        isUpsideDown=false;
        isRightSideUp=false;
        mouseWait=true;
      }
    }
    if (pauseSprites.length==5){
      if (mouse.pressing()&&cursorThing.overlapping(unpauseButton)){
        unpauseGame();
        mouseWait=true;
      }
    }
    if (pauseSprites.length==5){
      if (mouse.pressing()&&cursorThing.overlapping(exitButton)){
        unpauseGame();
        xOffset=0;
        cube.y=275;
        ship.y=275;
        ship.vel.y=0;
        cube.vel.y=0;
        speed=-8.583;
        camera.y=200;
        cameraAnchor.y=200;
        gameMode=level1SGm;
        for (let i=0; i<yOrbStates.length; i++){
          yOrbStates.splice(0,1);
        }
        for (let i=0; i<bOrbStates.length; i++){
          bOrbStates.splice(0,1);
        }
        for (let i=0; i<pOrbStates.length; i++){
          pOrbStates.splice(0,1);
        }
        for (let i=0; i<gOrbStates.length; i++){
          gOrbStates.splice(0,1);
        }
        for (let i=0; i<rOrbStates.length; i++){
          rOrbStates.splice(0,1);
        }
        for (let i=0; i<dPortalStates.length; i++){
          dPortalStates.splice(0,1);
        }
        for (let i=0; i<uPortalStates.length; i++){
          uPortalStates.splice(0,1);
        }
        for (let i=0; i<sPortalStates.length; i++){
          sPortalStates.splice(0,1);
        }
        for (let i=0; i<cPortalStates.length; i++){
          cPortalStates.splice(0,1);
        }
        for (let i=0; i<yPadStates.length; i++){
          yPadStates.splice(0,1);
        }
        for (let i=0; i<bPadStates.length; i++){
          bPadStates.splice(0,1);
        }
        for (let i=0; i<pPadStates.length; i++){
          pPadStates.splice(0,1);
        }
        for (let i=0; i<rPadStates.length; i++){
          rPadStates.splice(0,1);
        }
        for (let i=0; i<objectCreated.length; i++){
          objectCreated[i]=false;
        }
        level.deleteAll();
        grounds.deleteAll();
        topGrounds.deleteAll();
        ggg[0].delete();
        ggg2[0].delete();
        groundCreated=false;
        dead=false;
        deadTime=0;
        cube.rotation=0;
        ship.rotation=0;
        gravity=level1Gravity;
        isUpsideDown=false;
        isRightSideUp=false;
        page="levelSelect";
        mouseWait=true;
      }
    }
    if (pauseSprites.length==5){
      if (mouse.pressing()&&cursorThing.overlapping(debugButton)&&mouseWait==false){
        if (debugMode==false){
          debugMode=true;
        }else if(debugMode==true){
          debugMode=false;
        }
        mouseWait=true;
      }
    }
  }
  window.addEventListener('mousemove', (event) => {
    const x=event.clientX;
    const y=event.clientY;
    const rect=canvas.getBoundingClientRect();
    cursorThing.x=(event.clientX-rect.left)/1.1-310;
    cursorThing.y=(event.clientY-rect.top)/1.1-87.5+camera.y-200;
    offMouseX=event.clientX;
    offMouseY=event.clientY;
    rectValLeft=rect.left;
    rectValTop=rect.top;
  });
  if (Number.isFinite((offMouseX-rectValLeft)/1.1-310)&&Number.isFinite((offMouseY-rectValTop)/1.1-87.5+camera.y-200)){  
    cursorThing.x=(offMouseX-rectValLeft)/1.1-310;
    cursorThing.y=(offMouseY-rectValTop)/1.1-87.5+camera.y-200;
  }
}

function sampleInput(tickTime){
  jumpPressed=false;
  jumpReleased=false;

  while (
    inputQueue.length>0 &&
    inputQueue[0].time<=tickTime
  ){
    let input=inputQueue.shift();
    let wasHeld=heldKeys.size>0;

    if (input.clear){
      heldKeys.clear();
    }else if (input.held){
      heldKeys.add(input.key);
    }else{
      heldKeys.delete(input.key);
    }

    jumpHeld=heldKeys.size>0;

    if (!wasHeld && jumpHeld){
      jumpPressed=true;
    }

    if (wasHeld && !jumpHeld){
      jumpReleased=true;
    }
  }
}

function physicsTick(){
  if (groundCreated==false){
    createGround();
    groundCreated=true;
    grounds.vel.x=speed;
    topGrounds.vel.x=speed;
  }
  ggg[0].y=grounds[0].y-91;
  ggg2[0].y=topGrounds[0].y+91;
  if (page=="inLevel"&&dead==false&&levelNum==1){
    for (let i=0; i<level1Types.length; i++){
      if(level1Xs[i]+xOffset<=1000&&objectCreated[i]==false){
        objectCreated[i]=true;
        let objectX=level1Xs[i]+xOffset;
        if (level1Types[i]=="b"){
          createBlock(objectX,level1Ys[i]);
        }else if(level1Types[i]=="s"){
          createSpike(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="yO"){
          createYOrb(objectX,level1Ys[i]);
        }else if(level1Types[i]=="bO"){
          createBOrb(objectX,level1Ys[i]);
        }else if(level1Types[i]=="pO"){
          createPOrb(objectX,level1Ys[i]);
        }else if(level1Types[i]=="gO"){
          createGOrb(objectX,level1Ys[i]);
        }else if(level1Types[i]=="rO"){
          createROrb(objectX,level1Ys[i]);
        }else if(level1Types[i]=="dP"){
          createDPortal(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="uP"){
          createUPortal(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="sG"){
          createShipPortal(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="cG"){
          createCubePortal(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="wS"){
          createWSpike(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="yPa"){
          createYPad(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="bPa"){
          createBPad(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="pPa"){
          createPPad(objectX,level1Ys[i],level1Rots[i]);
        }else if(level1Types[i]=="rPa"){
          createRPad(objectX,level1Ys[i],level1Rots[i]);
        }
        level.vel.x=speed;
        level.physics='static';
      }
    }
  }

  for(let i=0; i<grounds.length; i++){
    if (grounds[i].x<=-480){
      grounds[i].x=960;
    }
  }
  for(let i=0; i<topGrounds.length; i++){
    if (topGrounds[i].x<=-480){
      topGrounds[i].x=960;
    }
  }
  for(let i=0; i<objects.length; i++){
    if (objects[i].x<=-600&&dead==false){
      objects[i].delete();
      i=i-1;
      if(yOrbs.length<yOrbStates.length){
        yOrbStates.splice(0,1);
      }
      if(bOrbs.length<bOrbStates.length){
        bOrbStates.splice(0,1);
      }
      if(pOrbs.length<pOrbStates.length){
        pOrbStates.splice(0,1);
      }
      if(gOrbs.length<gOrbStates.length){
        gOrbStates.splice(0,1);
      }
      if(rOrbs.length<rOrbStates.length){
        rOrbStates.splice(0,1);
      }
      if(dPortals.length<dPortalStates.length){
        dPortalStates.splice(0,1);
      }
      if(uPortals.length<uPortalStates.length){
        uPortalStates.splice(0,1);
      }
      if(sPortals.length<sPortalStates.length){
        sPortalStates.splice(0,1);
      }
      if(cPortals.length<cPortalStates.length){
        cPortalStates.splice(0,1);
      }
      if(yPads.length<yPadStates.length){
        yPadStates.splice(0,1);
      }
      if(bPads.length<bPadStates.length){
        bPadStates.splice(0,1);
      }
      if(pPads.length<pPadStates.length){
        pPadStates.splice(0,1);
      }
      if(rPads.length<rPadStates.length){
        rPadStates.splice(0,1);
      }
    }
  }

  //cube gamemode control stuff :)
  if (gameMode=="cube"&&levelState=="running"){
    for(let i=0; i<grounds.length; i++){
      CBlockDHbx.x=cube.x;
      CBlockDHbx.y=cube.y;
      CBlockDHbx.rotation=cube.rotation;
      if (CBlockDHbx.overlapping(grounds[i])&&deadTime==0&&gravity=="up"){
        level.vel.x=0;
        dead=true;
        inAir=false;
        cube.vel.y=0;
        cube.rotationSpeed=0;
      }
    }
    for(let i=0; i<blocks.length; i++){
      CBlockDHbx.x=cube.x;
      CBlockDHbx.y=cube.y;
      CBlockDHbx.rotation=cube.rotation;
      if (CBlockDHbx.overlapping(blocks[i])&&deadTime==0){
        level.vel.x=0;
        dead=true;
        inAir=false;
        cube.vel.y=0;
        cube.rotationSpeed=0;
      }
    }
    for(let i=0; i<spikes.length; i++){
      if (CBlockCHbx.overlapping(spikes[i])&&deadTime==0){
        level.vel.x=0;
        dead=true;
        inAir=false;
        cube.vel.y=0;
        cube.rotationSpeed=0;
      }
    }
    if(cube.y<=maxHeight&&deadTime==0){
      level.vel.x=0;
      dead=true;
      inAir=false;
      cube.vel.y=0;
      cube.rotationSpeed=0;
    }
    if (dead==true){
      deadTime=deadTime+1;
    }
    if (deadTime>=TPS*1.5&&dead==true){
      cube.y=275;
      level.deleteAll();
      dead=false;
      deadTime=0;
      cube.rotation=0;
      groundCreated=false;
      camera.y=200;
      gravity=level1Gravity;
      xOffset=0;
      cameraAnchor.y=200;
      shipCamPlaced=false;
      if(levelNum==1){
        gameMode=level1SGm;
      }
      
      if(gameMode=="cube"){
        cube.y=275;
      }else if(gameMode=="ship"){
        ship.y=275;
      }
      for (let i=0; i<yOrbStates.length; i++){
        yOrbStates.splice(0,1);
      }
      for (let i=0; i<bOrbStates.length; i++){
        bOrbStates.splice(0,1);
      }
      for (let i=0; i<pOrbStates.length; i++){
        pOrbStates.splice(0,1);
      }
      for (let i=0; i<gOrbStates.length; i++){
        gOrbStates.splice(0,1);
      }
      for (let i=0; i<rOrbStates.length; i++){
        rOrbStates.splice(0,1);
      }
      for (let i=0; i<dPortalStates.length; i++){
        dPortalStates.splice(0,1);
      }
      for (let i=0; i<uPortalStates.length; i++){
        uPortalStates.splice(0,1);
      }
      for (let i=0; i<sPortalStates.length; i++){
        sPortalStates.splice(0,1);
      }
      for (let i=0; i<cPortalStates.length; i++){
        cPortalStates.splice(0,1);
      }
      for (let i=0; i<yPadStates.length; i++){
        yPadStates.splice(0,1);
      }
      for (let i=0; i<bPadStates.length; i++){
        bPadStates.splice(0,1);
      }
      for (let i=0; i<pPadStates.length; i++){
        pPadStates.splice(0,1);
      }
      for (let i=0; i<rPadStates.length; i++){
        rPadStates.splice(0,1);
      }
      for (let i=0; i<objectCreated.length; i++){
        objectCreated[i]=false;
      }
      grounds.deleteAll();
      topGrounds.deleteAll();
      ggg[0].delete();
      ggg2[0].delete();
    }
    if (canBuffer==false&&jumpReleased&&inAir==true){
      canBuffer=true;
    }
    //yalllllow orbesss
    for (let i=0; i<yOrbs.length; i++){
      if (cube.overlapping(yOrbs[i])&&jumpHeld&&yOrbStates[i]=="active"&&canBuffer==true&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-16.77;
        }else if(gravity=="up"){
          cube.vel.y=16.77;
        }
        yOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    
    //blu orbes
    for (let i=0; i<bOrbs.length; i++){
      if (cube.overlapping(bOrbs[i])&&jumpHeld&&bOrbStates[i]=="active"&&canBuffer==true&&dead==false){
        if(gravity=="down"){
          gravity="up";
          cube.vel.y=-6.71;
          if(inAir==true){
            cube.rotationSpeed=-6;
          }
        }else if(gravity=="up"){
          gravity="down";
          cube.vel.y=6.71;
          if(inAir==true){
            cube.rotationSpeed=6;
          }
        }
        bOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    
    //Pink Orbess
    for (let i=0; i<pOrbs.length; i++){
      if (cube.overlapping(pOrbs[i])&&jumpHeld&&pOrbStates[i]=="active"&&canBuffer==true&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-12.07;
        }else if(gravity=="up"){
          cube.vel.y=12.07;
        }
        pOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    
    //gren orbes
    for (let i=0; i<gOrbs.length; i++){
      if (cube.overlapping(gOrbs[i])&&jumpHeld&&gOrbStates[i]=="active"&&canBuffer==true&&dead==false){
        if(gravity=="down"){
          gravity="up";
          cube.vel.y=16.77;
        }else if(gravity=="up"){
          gravity="down";
          cube.vel.y=-16.77;
        }
        gOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    
    //red orbesss
    for (let i=0; i<rOrbs.length; i++){
      if (cube.overlapping(rOrbs[i])&&jumpHeld&&rOrbStates[i]=="active"&&canBuffer==true&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-23.14;
        }else if(gravity=="up"){
          cube.vel.y=23.14;
        }
        rOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    
    //down Portal
    for (let i=0; i<dPortals.length; i++){
      if (cube.overlapping(dPortals[i])&&dPortalStates[i]=="active"&&dead==false){
        dPortalStates[i]="inactive";
        gravity="down";
      }
    }
    
    //up Portal
    for (let i=0; i<uPortals.length; i++){
      if (cube.overlapping(uPortals[i])&&uPortalStates[i]=="active"&&dead==false){
        uPortalStates[i]="inactive";
        gravity="up";
      }
    }
    //cube Portal
    for (let i=0; i<cPortals.length; i++){
      if (cube.overlapping(cPortals[i])&&cPortalStates[i]=="active"&&dead==false){
        cPortalStates[i]="inactive";
      }
    }
    //ship Portal
    for (let i=0; i<sPortals.length; i++){
      if (cube.overlapping(sPortals[i])&&sPortalStates[i]=="active"&&dead==false){
        sPortalStates[i]="inactive";
        if (sPortals[i].y<50){
          //cameraAnchor.y=sPortals[i].y;
          shipCamResetY=sPortals[i].y;
          cameraAnchor.vel.y=-(cameraAnchor.y-sPortals[i].y)/10;
          ground.y=sPortals[i].y+300;
          topGround.y=sPortals[i].y-300;
          for (let i=0; i<topGrounds.length; i++){
            topGrounds[i].y=topGround.y-22;
          }
          for (let i=0; i<grounds.length; i++){
            grounds[i].y=ground.y+22;
          }
        }
        gameMode="ship";
      }
    }
    //yelllllow padsss
    for (let i=0; i<yPads.length; i++){
      if (cube.overlapping(yPads[i])&&yPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-24;
          cube.rotationSpeed=6;
        }else if(gravity=="up"){
          cube.vel.y=24;
          cube.rotationSpeed=-6;
        }
        inAir=true;
        yPadStates[i]="inactive";
      }
    }
    //blu padsss
    for (let i=0; i<bPads.length; i++){
      if (cube.overlapping(bPads[i])&&bPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          cube.rotationSpeed=-6;
          gravity="up";
          cube.vel.y=-9.6;
        }else if(gravity=="up"){
          cube.rotationSpeed=6;
          gravity="down";
          cube.vel.y=9.6;
        }
        inAir=true;
        bPadStates[i]="inactive";
      }
    }
    //ponk padsss
    for (let i=0; i<pPads.length; i++){
      if (cube.overlapping(pPads[i])&&pPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-15.6;
          cube.rotationSpeed=6;
        }else if(gravity=="up"){
          cube.vel.y=15.6;
          cube.rotationSpeed=-6;
        }
        inAir=true;
        pPadStates[i]="inactive";
      }
    }
    //redd padsss
    for (let i=0; i<rPads.length; i++){
      if (cube.overlapping(rPads[i])&&rPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          cube.vel.y=-30;
          cube.rotationSpeed=6;
        }else if(gravity=="up"){
          cube.vel.y=30;
          cube.rotationSpeed=-6;
        }
        inAir=true;
        rPadStates[i]="inactive";
      }
    }
    
  //blocky collision 
    if (gameMode=="cube" && dead==false){
      let dir=gravity=="down" ? 1 : -1;
      let halfCube=25;
      let halfBlock=25;
      let supported=false;
      let landingBlock=null;
      let landingDistance=Infinity;
      let nextVelY=inAir
        ? predictCubeVelocity()
        : cube.vel.y;
      let nextY=cube.y+nextVelY*TICK_SCALE;
      for (let i=0; i<blocks.length; i++){
        let block=blocks[i];
        let nextBlockX=block.x+block.vel.x*TICK_SCALE;
        let horizontalOverlap=
          cube.x+halfCube>nextBlockX-halfBlock &&
          cube.x-halfCube<nextBlockX+halfBlock;
        if (!horizontalOverlap){
          continue;
        }
        let surfaceY=block.y-dir*(halfBlock+halfCube);
        if (Math.abs(cube.y-surfaceY)<0.1){
          supported=true;
        }
        let distance=(surfaceY-cube.y)*dir;
        if (
          inAir &&
          nextVelY*dir>0 &&
          distance>=-0.1 &&
          (nextY-surfaceY)*dir>=0 &&
          distance<landingDistance
        ){
          landingBlock=block;
          landingDistance=distance;
        }
      }
      if (landingBlock!==null){
        cube.y=landingBlock.y-dir*(halfBlock+halfCube);
        cube.vel.y=0;
        cube.rotation=0;
        cube.rotationSpeed=0;

        inAir=false;
        onBlock=true;
        supported=true;
      }
      if (onBlock && !inAir && !supported){
        inAir=true;
        onBlock=false;
        cube.vel.y=0;
        cube.rotationSpeed=6*dir;
      }
    }
    if (
      gameMode=="cube" &&
      inAir==true &&
      gravity=="down" &&
      predictCubeVelocity()>0 &&
      dead==false &&
      cube.y+predictCubeVelocity()*TICK_SCALE>=ground.y-ground.h/2-cube.h/2
    ){
      inAir=false;
      cube.vel.y=0;
      cube.rotationSpeed=0;
      cube.rotation=0;
      cube.y=ground.y-ground.h/2-cube.h/2;
      onBlock=false;
    }
    
    if(CBlockCHbx.overlapping(ground)&&inAir==false&&gameMode=="cube"&&cube.vel.y==0&&gravity=="up"){
      inAir=true;
      cube.vel.y=0;
      cube.rotationSpeed=-6;
    }
    
    //downy downson
    if (jumpHeld&&page=="inLevel"&&gameMode=="cube"&&inAir==false&&dead==false&&gravity=="down"){
      cube.vel.y=-CUBE_JUMP;
      cube.rotationSpeed=6;
      inAir=true;
      canBuffer=false;
    }
    //uppy upson
    if (jumpHeld&&page=="inLevel"&&gameMode=="cube"&&inAir==false&&dead==false&&gravity=="up"){
      cube.vel.y=CUBE_JUMP;
      cube.rotationSpeed=-6;
      inAir=true;
      canBuffer=false;
    }
    if (inAir && gameMode=="cube" && !dead){
      cube.vel.y=predictCubeVelocity();
    }
    if (cube.overlapping(ground)==false&&blocks.overlapping(cube)==false&&cube.vel.y!=0){
      inAir=true;
      if (gravity=="down"){
          cube.rotationSpeed=6;
        }else if(gravity=="up"){
          cube.rotationSpeed=-6;
        }
    }
    if (gravity=="down"&&gameMode=="cube"){
      if (inAir==true&&camera.y<125&&cube.vel.y>=0){
        cameraAnchor.vel.y=cube.vel.y;
        goingDown=true;
      }
      if (inAir==false&&cube.vel.y<=0&&goingDown==true&&camera.y<125){
        cameraAnchor.vel.y=0;
        goingDown=false;
      }
      if (inAir==true&&cube.vel.y>=0&&goingDown==true&&camera.y>=125){
        cameraAnchor.vel.y=0;
        goingDown=false;
      }
      if ((inAir==false&&camera.y==125)||goingUp==true){
        cameraAnchor.vel.y=0;
      }
      if (cameraAnchor.y>150){
        cameraAnchor.y=150;
      }
      if (cube.y<=camera.y-50){
        cameraAnchor.vel.y=-5;
        goingUp=true;
      }
      if ((cube.y<=camera.y)==false&&goingUp==true){
        cameraAnchor.vel.y=0;
        goingUp=false;
      }
    }
    
    if (gravity=="up"&&gameMode=="cube"){
      if (inAir==true&&cube.vel.y<=0&&cube.y<=camera.y-55){
        cameraAnchor.vel.y=cube.vel.y;
        goingUp=false;
        goingDown=true;
      }
      if (inAir==false&&cube.vel.y==0&&goingDown==true){
        cameraAnchor.vel.y=0;
        goingDown=false;
      }
      
      if (cube.y>=camera.y&&camera.y<150&&cube.vel.y>0){
        cameraAnchor.vel.y=cube.vel.y;
        goingUp=true;
        goingDown=false;
      }
      if (((cube.y>=camera.y)==false&&goingUp==true)||goingUp==true&&camera.y>=150){
        cameraAnchor.vel.y=0;
        goingUp=false;
      }
    }
    ship.vel.y=cube.vel.y/2;
    ship.y=cube.y;
  }

  //ship gamemode handling stuffy stuff >:)
  if (gameMode=="ship"&&levelState=="running"){
    inAir=true;
    if (level1SGm=="ship"&&camera.y>50&&shipCamPlaced==false){
      cameraAnchor.y=50;
      camera.y=50;
    }
    CBlockCHbx.x=ship.x;
    CBlockCHbx.y=ship.y;
    shipHbx.y=ship.y;
    if (isUpsideDown==false&&gravity=="up"){
      ship.scale.y=-1;
      shipI.scale.y=-1;
      isUpsideDown=true;
      isRightSideUp=false;
    }
    if (isRightSideUp==false&&gravity=="down"){
      ship.scale.y=1;
      shipI.scale.y=1;
      isRightSideUp=true;
      isUpsideDown=false;
    }
    if (page=="inLevel" && dead==false){
      ship.vel.y=predictShipVelocity();
    }
    
    //yelllllow orbesss
    for (let i=0; i<yOrbs.length; i++){
      if (shipHbx.overlapping(yOrbs[i])&&jumpPressed&&yOrbStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-7;
        }else if(gravity=="up"){
          ship.vel.y=7;
        }
        yOrbStates[i]="inactive";
      }
    }
    //blu orbes
    for (let i=0; i<bOrbs.length; i++){
      if (shipHbx.overlapping(bOrbs[i])&&jumpPressed&&bOrbStates[i]=="active"&&dead==false){
        if(gravity=="down"){
          gravity="up";
        }else if(gravity=="up"){
          gravity="down";
        }
        bOrbStates[i]="inactive";
        canBuffer=false;
      }
    }
    //Pink Orbess
    for (let i=0; i<pOrbs.length; i++){
      if (shipHbx.overlapping(pOrbs[i])&&jumpPressed&&pOrbStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-4;
        }else if(gravity=="up"){
          ship.vel.y=4;
        }
        pOrbStates[i]="inactive";
      }
    }
    //gren orbes
    for (let i=0; i<gOrbs.length; i++){
      if (shipHbx.overlapping(gOrbs[i])&&jumpPressed&&gOrbStates[i]=="active"&&dead==false){
        if(gravity=="down"){
          gravity="up";
          ship.vel.y=7;
        }else if(gravity=="up"){
          gravity="down";
          ship.vel.y=-7;
        }
        gOrbStates[i]="inactive";
      }
    }
    //red orbesss
    for (let i=0; i<rOrbs.length; i++){
      if (shipHbx.overlapping(rOrbs[i])&&jumpPressed&&rOrbStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-9;
        }else if(gravity=="up"){
          ship.vel.y=9;
        }
        rOrbStates[i]="inactive";
      }
    }
    //down Portal
    for (let i=0; i<dPortals.length; i++){
      if (shipHbx.overlapping(dPortals[i])&&dPortalStates[i]=="active"&&dead==false){
        dPortalStates[i]="inactive";
        gravity="down";
      }
    }
    //up Portal
    for (let i=0; i<uPortals.length; i++){
      if (shipHbx.overlapping(uPortals[i])&&uPortalStates[i]=="active"&&dead==false){
        uPortalStates[i]="inactive";
        gravity="up";
      }
    }
    //ship Portal
    for (let i=0; i<sPortals.length; i++){
      if (shipHbx.overlapping(sPortals[i])&&sPortalStates[i]=="active"&&dead==false){
        sPortalStates[i]="inactive";
      }
    }
    //cube Portal
   for (let i=0; i<cPortals.length; i++){
      if (shipHbx.overlapping(cPortals[i])&&cPortalStates[i]=="active"&&dead==false){
        cPortalStates[i]="inactive";
        ground.y=350;
        gameMode="cube";
        inAir=true;
        onBlock=false;
      }
    }
    //yelllllow padsss
    for (let i=0; i<yPads.length; i++){
      if (shipHbx.overlapping(yPads[i])&&yPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-7;
        }else if(gravity=="up"){
          ship.vel.y=7;
        }
        yPadStates[i]="inactive";
      }
    }
    //blu padsss
    for (let i=0; i<bPads.length; i++){
      if (shipHbx.overlapping(bPads[i])&&bPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          gravity="up";
        }else if(gravity=="up"){
          gravity="up";
        }
        bPadStates[i]="inactive";
      }
    }
    //ponk padsss
    for (let i=0; i<pPads.length; i++){
      if (shipHbx.overlapping(pPads[i])&&pPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-4;
        }else if(gravity=="up"){
          ship.vel.y=4;
        }
        pPadStates[i]="inactive";
      }
    }
    //redd padsss
    for (let i=0; i<rPads.length; i++){
      if (shipHbx.overlapping(rPads[i])&&rPadStates[i]=="active"&&dead==false){
        if (gravity=="down"){
          ship.vel.y=-9;
        }else if(gravity=="up"){
          ship.vel.y=9;
        }
        rPadStates[i]="inactive";
      }
    }
    
    if (gameMode=="ship" && !dead){
      let nextY=ship.y+ship.vel.y*TICK_SCALE;

      let floorY=ground.y-75;
      let ceilingY=topGround.y+75;

      if (nextY>=floorY && ship.vel.y>0){
        ship.y=floorY;
        ship.vel.y=0;
        inAir=false;
      }

      if (nextY<=ceilingY && ship.vel.y<0){
        ship.y=ceilingY;
        ship.vel.y=0;
        inAir=false;
      }
    }
    
    for(let i=0; i<blocks.length; i++){
      CBlockDHbx.y=ship.y;
      CBlockDHbx.rotation=ship.rotation;
      if (CBlockDHbx.overlapping(blocks[i])&&deadTime==0){
        level.vel.x=0;
        dead=true;
        inAir=false;
        ship.vel.y=0;
        ship.rotationSpeed=0;
      }
    }
    for(let i=0; i<spikes.length; i++){
      if (shipHbx.overlapping(spikes[i])&&deadTime==0){
        level.vel.x=0;
        dead=true;
        inAir=false;
        ship.vel.y=0;
        ship.rotationSpeed=0;
      }
    }
    if (dead==true){
      deadTime=deadTime+1;
    }
    if (deadTime>=TPS*1.5&&dead==true){
      level.deleteAll();
      dead=false;
      deadTime=0;
      ship.rotation=0;
      groundCreated=false;
      camera.y=200;
      gravity=level1Gravity;
      xOffset=0;
      cameraAnchor.y=200;
      shipCamPlaced=false;
      if(levelNum==1){
        gameMode=level1SGm;
      }
      if(gameMode=="cube"){
        cube.y=275;
      }else if(gameMode=="ship"){
        ship.y=275;
      }
      for (let i=0; i<yOrbStates.length; i++){
        yOrbStates.splice(0,1);
      }
      for (let i=0; i<bOrbStates.length; i++){
        bOrbStates.splice(0,1);
      }
      for (let i=0; i<pOrbStates.length; i++){
        pOrbStates.splice(0,1);
      }
      for (let i=0; i<gOrbStates.length; i++){
        gOrbStates.splice(0,1);
      }
      for (let i=0; i<rOrbStates.length; i++){
        rOrbStates.splice(0,1);
      }
      for (let i=0; i<dPortalStates.length; i++){
        dPortalStates.splice(0,1);
      }
      for (let i=0; i<uPortalStates.length; i++){
        uPortalStates.splice(0,1);
      }
      for (let i=0; i<sPortalStates.length; i++){
        sPortalStates.splice(0,1);
      }
      for (let i=0; i<cPortalStates.length; i++){
        cPortalStates.splice(0,1);
      }
      for (let i=0; i<yPadStates.length; i++){
        yPadStates.splice(0,1);
      }
      for (let i=0; i<bPadStates.length; i++){
        bPadStates.splice(0,1);
      }
      for (let i=0; i<pPadStates.length; i++){
        pPadStates.splice(0,1);
      }
      for (let i=0; i<rPadStates.length; i++){
        rPadStates.splice(0,1);
      }
      for (let i=0; i<objectCreated.length; i++){
        objectCreated[i]=false;
      }
      grounds.deleteAll();
      topGrounds.deleteAll();
      ggg[0].delete();
      ggg2[0].delete();
    }
    
    for(let i=0; i<blocks.length; i++){
      CBlockCHbx.y=ship.y;
      CBlockCHbx.x=ship.x;
      if (ship.y>=blocks[i].y-50&&ship.y<=blocks[i].y-40&&ship.overlapping(blocks[i])&&ship.vel.y>0&&dead==false){
        inAir=false;
        ship.vel.y=0;
        ship.y=blocks[i].y-50;
        onBlock=true;
      }else if (ship.y<=blocks[i].y+50&&ship.y>=blocks[i].y+40&&ship.overlapping(blocks[i])&&ship.vel.y<0&&dead==false){
        inAir=false;
        ship.vel.y=0;
        ship.y=blocks[i].y+50;
        onBlock=true;
      }
    }
    if (dead==false){
      ship.rotation=(Math.atan2(ship.vel.y,speed*-1)*180/Math.PI);
    }
    cube.vel.y=ship.vel.y;
    shipI.y=ship.y;
    shipI.rotation=ship.rotation;
    shipHbx.y=ship.y;
    shipHbx.rotation=ship.rotation;
    cube.y=ship.y;
    if(camera.y>-25&&page=="inLevel"){
      topGround.y=ground.y-600;
      cameraAnchor.vel.y=-(camera.y-50)/5;
      for (let i=0; i<topGrounds.length; i++){
        topGrounds[i].y=-290;
      }
    }
    if (camera.y==ground.y-300&&cameraAnchor.vel.y!=0){
      cameraAnchor.vel.y=0;
    }
    if (cameraAnchor.y==shipCamResetY&&cameraAnchor.vel.y!=0){
      cameraAnchor.vel.y=0;
    }
  }

  
  CBlockDHbx.x=cube.x;
  CBlockDHbx.y=cube.y;
  CBlockDHbx.rotation=cube.rotation;
  CBlockCHbx.x=cube.x;
  CBlockCHbx.y=cube.y;
  cubeInner.x=cube.x;
  cubeInner.y=cube.y;
  cubeInner.rotation=cube.rotation;
  if (
    page=="inLevel" &&
    levelState=="running" &&
    dead==false
  ){
    xOffset+=speed*TICK_SCALE;
  }

}

function syncVisuals(){
  if (page=="levelSelect"){
    level1PlayButton.visible=true;
  }else{
    level1PlayButton.visible=false;
  }
  pauseSprites.visible=levelState=="paused";
  if (page=="inLevel"){
    cameraAnchor.visible=debugMode;
    cube.visible=cubeVis;
    cubeInner.visible=cubeVis;
    ground.visible=false;
    groundBottom.visible=true;
    CBlockDHbx.visible=debugMode&&cubeVis;
    CBlockCHbx.visible=debugMode&&cubeVis;
    if (ggg[0]) ggg[0].visible=true;
    level1PlayButton.visible=false;

    grounds.visible=true;
    spikes.visible=debugMode;
    yOrbs.visible=debugMode;
    bOrbs.visible=debugMode;
    pOrbs.visible=debugMode;
    gOrbs.visible=debugMode;
    rOrbs.visible=debugMode;
    dPortals.visible=debugMode;
    uPortals.visible=debugMode;
    sPortals.visible=debugMode;
    cPortals.visible=debugMode;
    yPads.visible=debugMode;
    bPads.visible=debugMode;
    pPads.visible=debugMode;
    rPads.visible=debugMode;
    if (gameMode=="ship"){
      ship.visible=true;
      shipI.visible=true;
      cube.visible=false;
      cubeInner.visible=false;
      shipHbx.visible=debugMode;
      topGround.visible=false;
      topGrounds.visible=true;
      if (ggg2[0]) ggg2[0].visible=true;
    }else{
      ship.visible=false;
      shipI.visible=false;
      ggg2.visible=false;
      topGrounds.visible=false;
      shipHbx.visible=false;
    }
  }else{
    cube.visible=false;
    cubeInner.visible=false;
    ground.visible=false;
    CBlockDHbx.visible=false;
    CBlockCHbx.visible=false;
    cameraAnchor.visible=false;
    groundBottom.visible=false;
    if (ggg[0]) ggg[0].visible=false;
    if (ggg2[0]) ggg2[0].visible=false;
    ship.visible=false;
    shipI.visible=false;
    shipHbx.visible=false;
    topGround.visible=false;
    
    grounds.visible=false;
    spikes.visible=false;
    yOrbs.visible=false;
    bOrbs.visible=false;
    pOrbs.visible=false;
    gOrbs.visible=false;
    rOrbs.visible=false;
    dPortals.visible=false;
    uPortals.visible=false;
    sPortals.visible=false;
    cPortals.visible=false;
    topGrounds.visible=false;
    yPads.visible=false;
    bPads.visible=false;
    pPads.visible=false;
    rPads.visible=false;
  }
  camera.x=cameraAnchor.x;
  camera.y=cameraAnchor.y;
  CBlockDHbx.x=cube.x;
  CBlockDHbx.y=cube.y;
  CBlockDHbx.rotation=cube.rotation;
  CBlockCHbx.x=cube.x;
  CBlockCHbx.y=cube.y;
  cubeInner.x=cube.x;
  cubeInner.y=cube.y;
  cubeInner.rotation=cube.rotation;
  shipI.x=ship.x;
  shipI.y=ship.y;
  shipI.rotation=ship.rotation;
}

function renderGame(){
  background("#0a13c8");
  if (page=="levelSelect"){
    push();
    textFont(pusabFont);
    textSize(48);
    fill(255,255,255);
    stroke(0);
    strokeWeight(8);
    textAlign(CENTER,CENTER);
    text('Test Madness',0,-150);
    pop();
  }
}

function predictCubeVelocity(){
  let dir=gravity=="down" ? 1 : -1;

  return Math.min(
    cube.vel.y*dir+CUBE_GRAVITY,
    CUBE_MAX_FALL
  )*dir;
}

function predictShipVelocity(){
  let dir=gravity=="down" ? 1 : -1;

  let vel=ship.vel.y*dir;

  let fallingFast=vel>SHIP_FALL_THRESHOLD;

  if (jumpHeld){
    let acceleration=fallingFast
      ? SHIP_STRONG_THRUST
      : SHIP_THRUST;

    if (vel>-SHIP_MAX_RISE){
      vel=Math.max(
        vel-acceleration/TPS,
        -SHIP_MAX_RISE
      );
    }
  }else{
    let acceleration=fallingFast
      ? SHIP_WEAK_GRAVITY
      : SHIP_GRAVITY;

    if (vel<SHIP_MAX_FALL){
      vel=Math.min(
        vel+acceleration/TPS,
        SHIP_MAX_FALL
      );
    }
  }

  return vel*dir;
}

function createGround(){
  //original y=372
  let x=-480;
  let y=390;
  for (let i=0; i<6; i++){
    let groundTexture=new Sprite(x,y,120,72,KIN);
    groundTexture.img=groundTextureImg;
    groundTexture.image.scale=0.5;
    groundTexture.collider='none';
    level.add(groundTexture);
    grounds.add(groundTexture);
    groundTexture.tint="#0625a0";
    x=x+240;
  }
  let groundGlare=new Sprite(200,318,5,5,KIN);
  groundGlare.collider='none';
  groundGlare.img=groundGlareImg;
  ggg.add(groundGlare);
  x=-480;
  for (let i=0; i<6; i++){
    let groundTexture=new Sprite(x,-82,120,72,KIN);
    groundTexture.img=groundTextureImg;
    groundTexture.scale.y=-1;
    groundTexture.image.scale=0.5;
    groundTexture.collider='none';
    level.add(groundTexture);
    topGrounds.add(groundTexture);
    groundTexture.tint="#0625a0";
    x=x+240;
  }
  let groundGlare2=new Sprite(200,24,5,5,KIN);
  groundGlare2.img=groundGlareImg;
  ggg2.add(groundGlare2);
}
function createBlock(x,y){
  let block=new Sprite(x,y,50,50,KIN);
  block.img=blockImg;
  block.image.scale=0.4;
  block.collider='none';
  level.add(block);
  blocks.add(block);
  objects.add(block);
  block.layer=abovePlayerH;
}
function createSpike(x,y,rot){
  let spike=new Sprite(x,y,50,50,KIN);
  spike.img=spikeImg;
  spike.image.scale=0.2;
  spike.collider='none';
  spike.rotation=rot;
  let spikeHbx=new Sprite(x,y,10,20,KIN);
  spikeHbx.shapeColor="red";
  spikeHbx.rotation=rot;
  let rads=(rot+90)*(Math.PI/180);
  spikeHbx.x=spikeHbx.x-1*Math.cos(rads);
  spikeHbx.y=spikeHbx.y-1*Math.sin(rads);
  spikeHbx.collider='none';
  level.add(spike);
  level.add(spikeHbx);
  objects.add(spike);
  objects.add(spikeHbx);
  spikes.add(spikeHbx);
  spikeHbx.visible=false;
  spike.layer=abovePlayerH;
}
function createYOrb(x,y){
  let yOrbHbx=new Sprite(x,y,60,60,KIN);
  yOrbHbx.img=orbHbxImg;
  yOrbHbx.visible=false;
  yOrbHbx.collider='none';
  yOrbHbx.image.scale=2;
  orbHbxs.add(yOrbHbx);
  yOrbs.add(yOrbHbx);
  level.add(yOrbHbx);
  yOrbStates.push("active");
  let yOrb=new Sprite(x,y,50,50,KIN);
  yOrb.img=yOrbHbxImg;
  yOrb.image.scale=0.26;
  yOrb.collider='none';
  level.add(yOrb);
  objects.add(yOrbHbx);
  objects.add(yOrb);
  yOrb.layer=3;
}
function createBOrb(x,y){
  let bOrbHbx=new Sprite(x,y,60,60,KIN);
  bOrbHbx.img=orbHbxImg;
  bOrbHbx.visible=false;
  bOrbHbx.collider='none';
  bOrbHbx.image.scale=2;
  orbHbxs.add(bOrbHbx);
  bOrbs.add(bOrbHbx);
  level.add(bOrbHbx);
  bOrbStates.push("active");
  let bOrb=new Sprite(x,y,50,50,KIN);
  bOrb.img=bOrbHbxImg;
  bOrb.image.scale=0.26;
  bOrb.collider='none';
  level.add(bOrb);
  objects.add(bOrbHbx);
  objects.add(bOrb);
  bOrb.layer=3;
}
function createPOrb(x,y){
  let pOrbHbx=new Sprite(x,y,60,60,KIN);
  pOrbHbx.img=orbHbxImg;
  pOrbHbx.visible=false;
  pOrbHbx.collider='none';
  pOrbHbx.image.scale=2;
  orbHbxs.add(pOrbHbx);
  pOrbs.add(pOrbHbx);
  level.add(pOrbHbx);
  pOrbStates.push("active");
  let pOrb=new Sprite(x,y,50,50,KIN);
  pOrb.img=pOrbHbxImg;
  pOrb.image.scale=0.26;
  pOrb.collider='none';
  level.add(pOrb);
  objects.add(pOrbHbx);
  objects.add(pOrb);
  pOrb.layer=3;
}
function createGOrb(x,y){
  let gOrbHbx=new Sprite(x,y,60,60,KIN);
  gOrbHbx.img=orbHbxImg;
  gOrbHbx.visible=false;
  gOrbHbx.collider='none';
  gOrbHbx.image.scale=2;
  orbHbxs.add(gOrbHbx);
  gOrbs.add(gOrbHbx);
  level.add(gOrbHbx);
  gOrbStates.push("active");
  let gOrb=new Sprite(x,y,50,50,KIN);
  gOrb.img=gOrbHbxImg;
  gOrb.image.scale=0.26;
  gOrb.collider='none';
  gOrb.rotationSpeed=2;
  level.add(gOrb);
  objects.add(gOrbHbx);
  objects.add(gOrb);
  gOrb.layer=3;
}
function createROrb(x,y){
  let rOrbHbx=new Sprite(x,y,60,60,KIN);
  rOrbHbx.img=orbHbxImg;
  rOrbHbx.visible=false;
  rOrbHbx.collider='none';
  rOrbHbx.image.scale=2;
  orbHbxs.add(rOrbHbx);
  rOrbs.add(rOrbHbx);
  level.add(rOrbHbx);
  rOrbStates.push("active");
  let rOrb=new Sprite(x,y,50,50,KIN);
  rOrb.img=rOrbHbxImg;
  rOrb.image.scale=0.26;
  rOrb.collider='none';
  level.add(rOrb);
  objects.add(rOrbHbx);
  objects.add(rOrb);
  rOrb.layer=3;
}
function createDPortal(x,y,rot){
  let dPortalHbx=new Sprite(x,y,50,116,KIN);
  dPortalHbx.shapeColor='#32ff32';
  dPortalHbx.visible=false;
  dPortalHbx.collider='none';
  dPortals.add(dPortalHbx);
  level.add(dPortalHbx);
  dPortalHbx.rotation=rot;
  dPortalStates.push("active");
  let dPortal=new Sprite(x,y,50,150,KIN);
  dPortal.img=downGravPortalImg;
  dPortal.image.scale=0.46;
  dPortal.collider='none';
  dPortal.rotation=rot;
  level.add(dPortal);
  objects.add(dPortalHbx);
  objects.add(dPortal);
  dPortal.layer=5;
}
function createUPortal(x,y,rot){
  let uPortalHbx=new Sprite(x,y,50,116,KIN);
  uPortalHbx.shapeColor='#32ff32';
  uPortalHbx.visible=true;
  uPortalHbx.collider='none';
  uPortals.add(uPortalHbx);
  level.add(uPortalHbx);
  uPortalHbx.rotation=rot;
  uPortalStates.push("active");
  let uPortal=new Sprite(x,y,50,150,KIN);
  uPortal.img=upGravPortalImg;
  uPortal.image.scale=0.46;
  uPortal.collider='none';
  uPortal.rotation=rot;
  level.add(uPortal);
  objects.add(uPortalHbx);
  objects.add(uPortal);
  uPortal.layer=5;
}
function createShipPortal(x,y,rot){
  let sPortalHbx=new Sprite(x,y,50,116,KIN);
  sPortalHbx.shapeColor='#32ff32';
  sPortalHbx.visible=true;
  sPortalHbx.collider='none';
  sPortals.add(sPortalHbx);
  level.add(sPortalHbx);
  sPortalHbx.rotation=rot;
  sPortalStates.push("active");
  let sPortal=new Sprite(x,y,50,150,KIN);
  sPortal.img=shipPortalImg;
  sPortal.image.scale=0.46;
  sPortal.collider='none';
  sPortal.rotation=rot;
  level.add(sPortal);
  objects.add(sPortalHbx);
  objects.add(sPortal);
  sPortal.layer=5;
}
function createCubePortal(x,y,rot){
  let cPortalHbx=new Sprite(x,y,50,116,KIN);
  cPortalHbx.shapeColor='#32ff32';
  cPortalHbx.visible=true;
  cPortalHbx.collider='none';
  cPortals.add(cPortalHbx);
  level.add(cPortalHbx);
  cPortalHbx.rotation=rot;
  cPortalStates.push("active");
  let cPortal=new Sprite(x,y,50,150,KIN);
  cPortal.img=cubePortalImg;
  cPortal.image.scale=0.46;
  cPortal.collider='none';
  cPortal.rotation=rot;
  level.add(cPortal);
  objects.add(cPortalHbx);
  objects.add(cPortal);
  cPortal.layer=5;
}
function createWSpike(x,y,rot){
  let wSpike=new Sprite(x,y,50,50,KIN);
  wSpike.img=sWideSpikeImg;
  wSpike.image.scale=0.2;
  wSpike.collider='none';
  wSpike.rotation=rot;
  let wSpikeHbx=new Sprite(x,y,10,10,KIN);
  wSpikeHbx.shapeColor="red";
  wSpikeHbx.rotation=rot;
  let rads=(rot+90)*(Math.PI/180);
  wSpikeHbx.x=wSpikeHbx.x+15*Math.cos(rads);
  wSpikeHbx.y=wSpikeHbx.y+15*Math.sin(rads);
  wSpikeHbx.collider='none';
  level.add(wSpike);
  level.add(wSpikeHbx);
  objects.add(wSpike);
  objects.add(wSpikeHbx);
  spikes.add(wSpikeHbx);
  wSpikeHbx.visible=false;
  wSpike.layer=abovePlayerH;
}
function createYPad(x,y,rot){
  let rads=(rot+90)*(Math.PI/180);
  let yPad=new Sprite(x,y,50,50,KIN);
  yPad.x=yPad.x+2*Math.cos(rads);
  yPad.y=yPad.y+2*Math.sin(rads);
  yPad.img=yellowPadImg;
  yPad.image.scale=0.18;
  yPad.collider='none';
  yPad.rotation=rot;
  yPadStates.push("active");
  let yPHbx=new Sprite(x,y,45,14,KIN);
  yPHbx.shapeColor='#32ff32';
  yPHbx.rotation=rot;
  yPHbx.x=yPHbx.x+18*Math.cos(rads);
  yPHbx.y=yPHbx.y+18*Math.sin(rads);
  yPHbx.collider='none';
  level.add(yPad);
  level.add(yPHbx);
  objects.add(yPad);
  objects.add(yPHbx);
  yPads.add(yPHbx);
  yPHbx.visible=false;
  yPad.layer=abovePlayerH;
}
function createBPad(x,y,rot){
  let rads=(rot+90)*(Math.PI/180);
  let bPad=new Sprite(x,y,50,50,KIN);
  bPad.x=bPad.x+2*Math.cos(rads);
  bPad.y=bPad.y+2*Math.sin(rads);
  bPad.img=bluePadImg;
  bPad.image.scale=0.18;
  bPad.collider='none';
  bPad.rotation=rot;
  bPadStates.push("active");
  let bPHbx=new Sprite(x,y,45,14,KIN);
  bPHbx.shapeColor='#32ff32';
  bPHbx.rotation=rot;
  bPHbx.x=bPHbx.x+18*Math.cos(rads);
  bPHbx.y=bPHbx.y+18*Math.sin(rads);
  bPHbx.collider='none';
  level.add(bPad);
  level.add(bPHbx);
  objects.add(bPad);
  objects.add(bPHbx);
  bPads.add(bPHbx);
  bPHbx.visible=false;
  bPad.layer=abovePlayerH;
}
function createPPad(x,y,rot){
  let rads=(rot+90)*(Math.PI/180);
  let pPad=new Sprite(x,y,50,50,KIN);
  pPad.x=pPad.x+2*Math.cos(rads);
  pPad.y=pPad.y+2*Math.sin(rads);
  pPad.img=pinkPadImg;
  pPad.image.scale=0.18;
  pPad.collider='none';
  pPad.rotation=rot;
  pPadStates.push("active");
  let pPHbx=new Sprite(x,y,45,14,KIN);
  pPHbx.shapeColor='#32ff32';
  pPHbx.rotation=rot;
  pPHbx.x=pPHbx.x+18*Math.cos(rads);
  pPHbx.y=pPHbx.y+18*Math.sin(rads);
  pPHbx.collider='none';
  level.add(pPad);
  level.add(pPHbx);
  objects.add(pPad);
  objects.add(pPHbx);
  pPads.add(pPHbx);
  pPHbx.visible=false;
  pPad.layer=abovePlayerH;
}
function createRPad(x,y,rot){
  let rads=(rot+90)*(Math.PI/180);
  let rPad=new Sprite(x,y,50,50,KIN);
  rPad.x=rPad.x+2*Math.cos(rads);
  rPad.y=rPad.y+2*Math.sin(rads);
  rPad.img=redPadImg;
  rPad.image.scale=0.18;
  rPad.collider='none';
  rPad.rotation=rot;
  rPadStates.push("active");
  let rPHbx=new Sprite(x,y,45,14,KIN);
  rPHbx.shapeColor='#32ff32';
  rPHbx.rotation=rot;
  rPHbx.x=rPHbx.x+18*Math.cos(rads);
  rPHbx.y=rPHbx.y+18*Math.sin(rads);
  rPHbx.collider='none';
  level.add(rPad);
  level.add(rPHbx);
  objects.add(rPad);
  objects.add(rPHbx);
  rPads.add(rPHbx);
  rPHbx.visible=false;
  rPad.layer=abovePlayerH;
}

function findMaxHeight(){
  let y=400;
  if (levelNum==1){
    for(let i=0; i<level1Ys.length; i++){
      if(level1Ys[i]<y){
        y=level1Ys[i];
      }
    }
  }
  if (y<maxHeight){
    maxHeight=y-600;
  }
}

function draw(){
  updateMenus();
  let now=performance.now();
  accumulator+=Math.min(
    now-previousFrameTime,100
  );
  previousFrameTime=now;
  while (accumulator>=TICK_MS){
    sampleInput(now-accumulator+TICK_MS);
    physicsTick();
    world.physicsUpdate();
    camera.y=cameraAnchor.y;
    accumulator-=TICK_MS;
  }
  syncVisuals();
  renderGame();
}
window.draw=draw;