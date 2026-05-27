const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;

let engine;
let world;
let ground;
let rightWall;
let leftWall;
let topWall;
let ball;
let btnUp;
let btnRight;

function setup (){
    createCanvas (400, 400);
    engine = Engine.create();
    world = engine.world;
    ground = new Ground (200, 390, 400, 20);
    rightWall = new Ground (390, 200, 20, 400);
    leftWall = new Ground (10, 200, 20, 400);
    topWall = new Ground (200, 10, 400, 20);

    let ballProperties = {
        restitution: 0.95
    }
    ball = Bodies.circle (200, 100, 20, ballProperties);
    World.add (world, ball);

    ellipseMode (RADIUS);

    btnRight = createImg ("right.png");
    btnRight.position (220, 30);
    btnRight.size (50, 50);
    btnRight.mouseClicked (hForce);

    btnUp = createImg ("up.png");
    btnUp.position (20, 30);
    btnUp.size (50, 50);
    btnUp.mouseClicked (vForce);
}

function draw (){
    background(51);
    Engine.update(engine);
    ground.show ();
    rightWall.show ();
    leftWall.show ();
    topWall.show ();    
    ellipse (ball.position.x, ball.position.y, 20);
}

function hForce (){
    Matter.Body.applyForce (ball, {x:0, y:0}, {x:0.05, y:0})
}

function vForce (){
    Matter.Body.applyForce (ball, {x:0, y:0}, {x:0, y:-0.05})
}