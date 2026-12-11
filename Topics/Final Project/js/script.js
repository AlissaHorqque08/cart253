/**
FIGHT AGAINST KALI!
*  ALISSA HORQQUE
 * 
 * A Fight against my original character with 3 randomized attacks.
 */

"use strict";

// NAME 
let name = '';

// Entry Screen
let state = 'Entry';

// Battle Box
let rectX = 25;
let rectY = 435;
let rectWidth = 850;
let rectHeight = 200;

// Attack Box
let ATKrectX = 220;
let ATKrectY = 405;
let ATKrectWidth = 450;
let ATKrectHeight = 230;

let battlePhase = 'Menu';

// Player!
let player = {
    x: 40,
    y: 720,
    image:undefined,
    visible:true,
};

let speed = 6;

let playerHitbox = {
    x: player.x,
    y: player.y,
    size: 12
};

// PLAYER CHOOSING THE BUTTON
let playerstate = 'buttons';

//BUTTON POSITION
let selectedButton = 0;

let buttonPositions = [
    {x: 40, y:720, w: 190, h: 70},//FIGHT
    {x: 270, y: 720, w: 190, h: 70},//ACT
    {x: 490, y: 720, w: 190, h: 69.3},//ITEM
    {x: 710, y:720, w: 190, h: 69.3}//MERCY
];

let menubuttonPositions = [
    {x: 80, y: 482}
]


// Battle Options
let fight = {
    image: undefined,
    highlight: undefined
    
};
let act = {
    image: undefined,
    highlight: undefined
};
let item = {
    image: undefined,
    highlight: undefined
};
let mercy = {
    image: undefined,
    highlight: undefined
};

//INSIDE BATTLE OPTIONS
let options = "";

let fightoption = false;
let actoption = false;
let itemoption = false;
let mercyoption = false;

// FIGHTING 
let fighting;

// MERCY
let mercychoice = 0;
let mercydialogue = false;

//ACT
let actchoice = 0;
let actdialogue = false;

//KALI
let kali;

let kalihurtsprite = {
    video: undefined,
    visible: false,
    playing: false
}

//KALI HEALTH
let kaliMAXHP = 5000;
let kaliHP = 5000;
//KALI MID HEALTH
let kaliWeak = false;
let kaliWeakThreshold = 2500;
let kaliWeakImage;

// TEXT FONT
let undertaleFont;

// Healthbar Number
let health = 48;
let maxHealth = 48;

//TEXT

//MENU SPEECH
let menu_speech = [
    "* You should feel scared",
    "* Shaking in your boots",
    "* Gotta lock in!"
]
// Dialogue to be displayed
let menuIndex = 0;

//MERCY DIALOGUE
let mercy_speech = [
    "* Pathetic",
    "* Useless",
    "* Should've ran while you had the chance",
    "* Weak",
    "* You can't even leave a scratch",
    "* What? We're just having fun.",
    "* I love to see you bleed",
    "* I'm not letting you run away this time",
    "* We're just getting started.",
    "* You're nothing."
]

let mercyIndex = 0;

let currentCharacter = 0;
let mercyCharacter = 0;
// Typing speed
let typingSpeed = 0.3



// BATTLE MENU
let battleMenu = 'Dialogue';

//FIGHT SCREEN
let fightscreen = {
    image: undefined
}

//FIGHT BAR
let fightbar = {
    x: 50,
    y: 530,
    speed: 6,
    direction: 1,
    visible: false
}

let fightoptionhit = false;

let damage = 0;

let fightbarhit = {
    image: undefined
}
let fightbaridle = {
    image: undefined
}

// ATTACK MOVES (1)
let obstacles = [];

const minimumObstaclesDelay = 200;
const maximumObstaclesDelay = 450;
let obstaclesDelay = maximumObstaclesDelay

let spawningObstacles = false;

// ATTACK MOVES (2)
let circle = {
    x: 415,
    y: 520,
    size: 70,

    velocity: {
        x: -5,
        y: -5,
    },
};

let circleCollision

// ATTACK MOVES (3)

let growingCircle = {
    x: 445,
    y: 520,
    startSize: 10,
    size: 10,
    maxSize: 210,

    shaking: 0
}

let growingCircleCollision = false;

// ATTACK TIMEr

let attackDuration = 8000;
let attackStartTime = 0;
let attackTimeLeft = 0;

// ATTACK PHASE
let currentAttackphase = 1;

// VICTORY 
let kalidust = {
    video: undefined,
    visible: false,
    playing: false,
    finished: false
};

let victoryDialogue = false;
let victoryText = "* I'll win next time.";
let victoryCharacter = 0 

// PRELOADING IMAGES
async function preload(){
    // HEART
    player.image = await loadImage("assets/images/utdrheart.png");

    // Buttons
    fight.image = await loadImage("assets/images/fightbutton.png");
    act.image = await loadImage("assets/images/actbutton.png");
    item.image = await loadImage("assets/images/itembutton.png");
    mercy.image = await loadImage("assets/images/mercybutton.png");

    //Highlighted buttons
    fight.highlight = await loadImage("assets/images/fightbuttonhighlighted.png")
    act.highlight = await loadImage("assets/images/actbuttonhighlighted.png")
    item.highlight = await loadImage("assets/images/itembuttonhighlighted.png")
    mercy.highlight = await loadImage("assets/images/mercybuttonhighlighted.png")

    //FONT
    undertaleFont = await loadFont('assets/DeterminationSansWebRegular.ttf');

    //KALI POSES
    
    kali = await loadImage("assets/images/kali.gif");

    kaliWeakImage = await loadImage("assets/images/kaligifweak.gif")

    //kali video
    kalihurtsprite.video = await createVideo("assets/images/kalihurtsprite.mov")
    kalihurtsprite.video.hide();
    kalihurtsprite.video.pause();
    kalihurtsprite.video.elt.onended = kaliAnimationEnded;

    //FIGHTOPTION
    fighting = await loadImage("assets/images/attackmenu.png");
    fightbaridle = await loadImage("assets/images/attackbaridle.png");
    fightbarhit = await loadImage("assets/images/attackbarhit.png");

    //KALI DUST
    kalidust.video = createVideo("assets/images/disappearing_kali.mp4")
    kalidust.video.hide();
    kalidust.video.pause();

}

/**
 * Creating Canvas, Making sure IMAGES remained center, Setting to no cursor
 * And resizing the player IMAGE
*/
async function setup() {
    createCanvas(900,800);

    await preload();
    
    imageMode(CENTER);


    noCursor();

    // HEART
    player.image.resize(35,35);
    

}


/**
 * Draw SUMMONS the state for each state of Battle
*/
function draw() {
    //STATE 

    // Name Entering State
    if (state === 'Entry'){
        Entry();
    }

    // Battle MODE
    else if (state === 'Battle'){
        Battle();
    }

    //GAME WON
    else if (state === 'KaliDefeated'){
        KaliDefeated();
    }

    // GAME LOST
    else if (state === 'GameOver'){
        GameOver();
    }

}

// NAME ENTERING SCREEN
function Entry(){
    background(0,0,0);

    //PROMPT
    push();
    textFont(undertaleFont);
    fill('white');
    textSize(50)

    textAlign(CENTER, CENTER);
    text("Name yourself! A battle awaits.",465,140);
    pop();

    // ENTER TO CONTINUE

    push();
    textFont(undertaleFont);
    fill('white');
    textSize(40)

    textAlign(CENTER, CENTER);
    text("Enter to continue!",440,440);
    pop();


    //A line under their text entry
    push();
    stroke('white');
    line(width/4,height/2, 3*width/4, height/2);
    pop();

    // Current Name Data
    push();
    textFont(undertaleFont);
    fill('white');
    textSize(48);
    textAlign(CENTER,BOTTOM);
    text(name,width/2,height/2);
    pop();

}


// BATTLE SCREEN
function Battle(){
    background(0,0,0);

    //KALI
    drawKali();
    if (battlePhase === 'Menu'){
        // BATTLE BOX
        drawBattleBox();
        
        //BUTTONS
        drawFightButton();
        drawActButton();
        drawItemButton();
        drawMercyButton();

        //GUI
        drawLV();
        drawHP();
        drawHEALTHBAR();
        drawHPBARNUMBER();

        // NAME
        drawName();

        // BATTLE MENU
        displayBattleMenu();

        //OPTIONS
        displayFightoption();
        displayActoption();
        // displayItemoption();
        displayMercyoption();

        //PLAYER
        drawPlayer();  
        
        //moving the hit bar
        moveFightbar();
    }

    // KALI's TIME TO FIGHT
    else if (battlePhase === 'Attack'){

        //HOW LONG THE FIGHT GOES ON FOR
        updateAttackTimer();

        //GUI
        drawBattleBox();
        
        drawFightButton();
        drawActButton();
        drawItemButton();
        drawMercyButton();

        drawLV();
        drawHP();
        drawHEALTHBAR();
        drawHPBARNUMBER();
        drawName();

        //PLAYER
        movePlayer();
        updatePlayerHitbox();
        drawPlayer();

        //KALI's ATTACKS
        if (currentAttackphase === 1){
            kaliAttack();
        }
        else if (currentAttackphase === 2){
            kaliAttackTwo();
        }
        else if (currentAttackphase === 3){
            kaliAttackThree();
        }
    }
}

// U WIN SCREEN
function GameWon(){
    background(0);

    push();
    fill(255);
    textFont(undertaleFont);
    textSize(70);
    textAlign(CENTER, CENTER);

    text("I'll win next time!", width/2, height/2);
    pop();
}

// U LOST SCREEN
function GameOver(){
    background(0);

    push();
    fill(255);
    textFont(undertaleFont);
    textSize(70);
    textAlign(CENTER, CENTER);

    text("Boooo, refresh to try again!", width/2, height/2);
    pop();
}

// CHECKING HEALTH & THEN PROCEED TO U WIN OR GO TO U LOST SCREEN
function checkGameEND(){
    if (kaliHP <= 0 && state === 'Battle'){
        state = 'KaliDefeated';
        
        kalidust.visible = true;
        kalidust.playing = true;
        kalidust.finished = false;
        kalidust.video.time(0);
        kalidust.video.play();
    }
    else if (health<= 0 && state === 'Battle'){
        state = 'GameOver';
    }
}

// U WIN! STATE
function KaliDefeated(){
    
    background(0);
    if (kalidust.playing){
        image(kalidust.video, 440,243,260,390);
    }
    // BATTLE BOX
    push();
    strokeWeight(7);
    stroke('white')
    fill(0,0,0);
    rect(rectX,rectY,rectWidth,rectHeight);
    pop();
    

    //BUTTONS
    drawFightButton();
    drawActButton();
    drawItemButton();
    drawMercyButton();

    //GUI
    drawLV();
    drawHP();
    drawHEALTHBAR();
    drawHPBARNUMBER();

    // NAME
    drawName();

    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(45);

    text(victoryText.substring(0,victoryCharacter),55,495);
    pop();

    if (victoryCharacter < victoryText.length){
        victoryCharacter += typingSpeed;
    }
}

// KALI DUSTED OUT VIDEO
function kaliDustEnded(){
    kalidust.visible = false;
    kalidust.playing = false;
    kalidust.finished = true;
}

// KALI FIRST ATK OBSTACLES
function addObstacles(){

    if (!spawningObstacles){
        return;
    }

    const obstacle = createObstacle();

    obstacles.push(obstacle);

    obstaclesDelay -= random(0,100);
    obstaclesDelay = constrain(obstaclesDelay, minimumObstaclesDelay, maximumObstaclesDelay);
    
    setTimeout(addObstacles, obstaclesDelay);
}

// OBSTACLE VARIABLES
function createObstacle(){
    const obstacles = {
        x: random(ATKrectX + 20, ATKrectX + ATKrectWidth - 20),
        y: ATKrectY + 10,
        velocity: {
            x: 0,
            y: random(3,7)
        },
        size: random(15,55),
        fill:(255,255,255)
    };
    return obstacles;
}

// KALI HURT ANIMATION VIA BATTLE BAR
function kaliAnimationEnded(){
    kalihurtsprite.visible = false;
    kalihurtsprite.playing = false;

    preKaliAttack();
}

// KALI ATTACK BATTLE BOX & RANDOMIZING ATTACKS
function preKaliAttack(){
    // STATE
    battlePhase = 'Attack';

    // RANDOMIZING
    currentAttackphase = floor(random(1,4));

    // ATK TIME
    attackStartTime = millis();


    // KALI ATK 1

    if (currentAttackphase === 1){
        obstaclesDelay = maximumObstaclesDelay;
        spawningObstacles = true;
        setTimeout(addObstacles, obstaclesDelay);
    }
    else {
        spawningObstacles = false;
    }

    // KALI ATK 2
    circleCollision = false

    // KALI ATK 3
    if (currentAttackphase === 3){
        growingCircle.x = 445;
        growingCircle.y = 520;
        growingCircle.size = growingCircle.startSize;
        growingCircleCollision = false;
    }

    // BATTLE OPTIONS HIDE
    fightoption = false;
    fightoptionhit = false;
    fightbar.active = false;

    actoption = false;
    itemoption = false;
    mercyoption = false;

    mercydialogue = false;
    actdialogue = false;

    // PLAYER TRANSPORT
    player.visible = true;
    player.x = 430;
    player.y = 490;

}

// END KALI ATK AND THEN MOVE BACK TO MENU STATE
function endKaliAttack(){
    battlePhase = 'Menu';
    spawningObstacles = false;

    battleMenu = 'Dialogue';

    fightoption = false;
    actoption = false;
    itemoption = false;
    mercyoption = false;

    player.visible = true;

    player.x = buttonPositions[0].x;
    player.y = buttonPositions[0].y;

    selectedButton = 0;
}

// BATTLE MENU
function displayBattleMenu(){

    if (fightoption){
        return;
    }
    if (actoption){
        return;
    }
    if (itemoption){
        return;
    }
    if (mercyoption){
        return;
    }

    // IF MENU BUTTONS WERE PRESSED
    if (battleMenu === 'Dialogue'){
        displayMidDialog();
    }
    else if (battleMenu === 'Fight'){
        displayFightMenu();
    }
    else if (battleMenu === 'Act'){
        displayActMenu();
    }
    else if (battleMenu === 'Item'){
        displayItemMenu();
    }
    else if (battleMenu === 'Mercy'){
        displayMercyMenu();
    }
}

//TIME

function updateAttackTimer(){
    attackTimeLeft = attackDuration - (millis() - attackStartTime);

    if (attackTimeLeft <= 0){
        endKaliAttack();
    }

}

// OPTION SCREENS
function displayFightoption(){
    if (fightoption){
        
        player.visible = false
        
        image(fighting,450,530,830,180);
    
        
        if(!fightoptionhit){
            image(fightbaridle, fightbar.x, 530,30,150);
        }
    
        if (fightoptionhit){
            image(fightbarhit,fightbar.x, 530,30,150);

            push();
            // DMG text
            fill(255,0,0);
            textFont(undertaleFont);
            textSize(60);
            textAlign(CENTER);
            text(damage,450,200)
            pop();

        }
    }
}

// ANIMATION FIGHT BAR FOR ATTACK MNEU
function moveFightbar(){
    if (!fightbar.visible || fightoptionhit){
        return;
    }

    fightbar.x += fightbar.speed * fightbar.direction;

    if (fightbar.x >= 850){
        fightbar.direction = -1;
    }
    if (fightbar.x<=50){
        fightbar.direction = 1;
    }

}

//MOVE FUNCTION
function movePlayer(){
    if (keyIsDown(LEFT_ARROW) === true){
        player.x -= speed;
    }

    if (keyIsDown(RIGHT_ARROW) === true){
        player.x += speed;
    }

    if (keyIsDown(UP_ARROW) === true){
        player.y -= speed;
    }

    if (keyIsDown(DOWN_ARROW) === true){
        player.y += speed;
    }

    player.x = constrain(player.x, ATKrectX + 17.5, ATKrectX + ATKrectWidth - 17.5);
    player.y = constrain(player.y, ATKrectY + 17.5, ATKrectY + ATKrectHeight - 17.5);

}


//FIRST KALI FIGHT

function kaliAttack(){
    

    for (let obstacle of obstacles){
        moveObstacle(obstacle);
        drawObstacle(obstacle);

        if (checkObstacleCollision(obstacle)){
            health = max(0, health - 4);

            checkGameEND();

            obstacle.hit = true
        }
    }

    obstacles = obstacles.filter(obstacle => !obstacle.hit && obstacle.y < height);
}

// OBSTACLES TO MOVE
function moveObstacle(obstacle){
    obstacle.x += obstacle.velocity.x;
    obstacle.y += obstacle.velocity.y;
}

// DRAWING OBSTACLES
function drawObstacle(obstacle){
    push();
    noStroke();
    fill(obstacle.fill);
    ellipse(obstacle.x,obstacle.y,obstacle.size);
    pop();
}

// KALI ATTACK TWO
function kaliAttackTwo(){
    circle.x += circle.velocity.x;
    circle.y += circle.velocity.y;

    // left and right
    if (circle.x + circle.size / 2 >= ATKrectX + ATKrectWidth){
        circle.velocity.x *= -1;
    }
    else if (circle.x - circle.size / 2 <= ATKrectX){
        circle.velocity.x *= -1;
    }

    // top and bottom
    if (circle.y + circle.size / 2 >= ATKrectY + ATKrectHeight){
        circle.velocity.y *= -1;
    }
    else if (circle.y - circle.size / 2 <= ATKrectY){
        circle.velocity.y *= -1;
    }

    // circle
    push();
    noStroke();
    fill(255,255,255)

    ellipse(circle.x, circle.y, circle.size)
    pop();

    checkCircleCollision();

}

//CHECK OVERLAP ATK 2
function checkCircleCollision(){
    let distance = dist(
        playerHitbox.x,
        playerHitbox.y,
        circle.x,
        circle.y
    );

    let collisionDistance = 
        (playerHitbox.size/2) + (circle.size/2);

    let overlap = distance < collisionDistance;

    if (overlap && !circleCollision){
        health = max(0, health-4);
        checkGameEND();
    }

    circleCollision = overlap
}

//KALI ATK 3
function kaliAttackThree(){

    let progress = (millis() - attackStartTime)/attackDuration;

    progress = constrain(progress,0,1)

    growingCircle.size = map(
        progress,
        0,
        1,
        growingCircle.startSize,
        growingCircle.maxSize
    );

    let shakeAmount = map(progress, 0,1,0,10);

    const growingCircleX = growingCircle.x + random(-shakeAmount, shakeAmount)
    const growingCircleY = growingCircle.y + random(-shakeAmount, shakeAmount)
    push();
    noStroke();
    fill(255);
    ellipse(
        growingCircleX,
        growingCircleY,
        growingCircle.size
    )
    pop();
    
    checkGrowingCircleCollision();
}

//CHECK OVERLAP ATK 3
function checkGrowingCircleCollision(){
    let distance = dist(
        playerHitbox.x,
        playerHitbox.y,
        growingCircle.x,
        growingCircle.y
    );

    let collisionDistance =
        (playerHitbox.size /2) +
        (growingCircle.size/2);
    let overlap = distance < collisionDistance;

    if (overlap && !growingCircleCollision){
        health = max(0,health-6);
        checkGameEND();
    }

    growingCircleCollision = overlap;
}

// ACT MENU
function displayActoption(){
    if (actoption){
        push();
        textSize(50);
        textFont(undertaleFont);
        fill(255,255,255);

        if (!actdialogue){
            text("* Check", 125, 495);
        }
        else {
            if (actchoice === 0){
                player.visible = false
                text ("* KALI - ATK 26 DEF 12", 60, 495)
                text ("* A wolf in sheep's clothing.", 60, 540)
            }
        }
        pop();
    }
}

// MERCY MENU
function displayMercyoption(){    

    if (mercyoption){
        push();
        textFont(undertaleFont);
        textSize(50);
        fill(255,255,255);
        

        if (!mercydialogue){
            text("* Spare",125,495);
            text("* Flee", 125, 555);

            if (mercychoice === 0){
                player.x = 80;
                player.y = 482;
            }
            else if (mercychoice === 1){
                player.x = 80;
                player.y = 540;
            }

        }
        
        else {
            player.visible = false
            if (mercychoice === 0){
                let currentStringMercy = mercy_speech[mercyIndex]

                text(currentStringMercy.substring(0,mercyCharacter), 55, 495);

                //type writer effect
                if (mercyCharacter < currentStringMercy.length){
                    mercyCharacter += typingSpeed;
                }
            }
            else if (mercychoice === 1){
                player.visible = false
                if (mercychoice === 0){
                    let currentStringMercy = mercy_speech[mercyIndex]

                    text(currentStringMercy.substring(0,mercyCharacter), 55, 495);

                    //type writer effect
                    if (mercyCharacter < currentStringMercy.length){
                        mercyCharacter += typingSpeed;
                    }
                }
            }
        }
        pop();
    }
}

// DIALOGUE MENU
function displayMidDialog(){
    let currentStringMidDialog = menu_speech[menuIndex]

    // MID MENU DIALOGUE
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(45);
    text(currentStringMidDialog.substring(0,currentCharacter), 55, 495)
    pop();
    //type writer effect
    if (currentCharacter < currentStringMidDialog.length){
        currentCharacter += typingSpeed;
    }
}
// TARGET SCREEN
function displayFightMenu(){
    // kali
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();

    // healthbar variables
    let healthbarX = 275;
    let healthbarY = 469;
    let healthbarWidth = 120;
    let healthbarHeight = 25;

    let currentKaliHealthWidth = (kaliHP / kaliMAXHP) * healthbarWidth

    push();
    noStroke();
    fill(255,36,0);
    rect(healthbarX,healthbarY,healthbarWidth,healthbarHeight);
    pop();

    push();
    noStroke();
    fill(57,255,20);
    rect(healthbarX,healthbarY,currentKaliHealthWidth,healthbarHeight)
    pop();
}

// ACT MENU
function displayActMenu(){
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();
}

// ITEM MENU
function displayItemMenu(){
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();
}
// MERCY MENU
function displayMercyMenu(){
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();
}

//PLAYERR
function drawPlayer(){
    if (player.visible){
    image(player.image,player.x,player.y)
    }
};


//Player HITBOX
function updatePlayerHitbox(){
    playerHitbox.x = player.x;
    playerHitbox.y = player.y;
}
// CHECK ATK 1
function checkObstacleCollision(obstacle){

    let distance = dist(
        playerHitbox.x,
        playerHitbox.y,
        obstacle.x,
        obstacle.y
    );

    let collisionDistance = 
        (playerHitbox.size/2) + (obstacle.size / 2);

    return distance < collisionDistance;
}

// Create the battle design
function drawBattleBox(){
    if (battlePhase === 'Menu'){
        push();
        strokeWeight(7);
        stroke('white')
        fill(0,0,0);
        rect(rectX,rectY,rectWidth,rectHeight);
        pop();
    }
    else if (battlePhase === 'Attack'){
        push();
        strokeWeight(7);
        stroke('white')
        fill(0,0,0);
        rect(ATKrectX,ATKrectY,ATKrectWidth,ATKrectHeight);
        pop();
    }
}

// UPDATING KALI SPRITE IF MID HEALTH
function updateKaliState(){
    if(kaliHP <= kaliWeakThreshold){
        kaliWeak = true;
    }
    else {
        kaliWeak = false;
    }
}

// KALI
function drawKali(){

    
    if (kalihurtsprite.visible){
        image(kalihurtsprite.video, 440,243,260,390);
    }
    else if (kaliWeak){
        image(kaliWeakImage,440,243,260,390);
    }

    else if (battlePhase === 'Menu'){
        image(kali,440,243,260,390);
    }
    else if (battlePhase === 'Attack'){
        image(kali,440,223,260,390);

    }
}



// Create the options for battle
function drawFightButton(){
    if (isOverlapping(player, buttonPositions[0])){
        image(fight.highlight,110,720,190,70);
    }
    else {

        image(fight.image,110,720,190,70)
    }
}

function drawActButton(){
    if (isOverlapping(player, buttonPositions[1])){
        image(act.highlight,335,720,190,70);
    }
    else {
        image(act.image,335,720,190,70)
    }
}

function drawItemButton(){
    if (isOverlapping(player, buttonPositions[2])){
        image(item.highlight,560,720,190,69.3);
    }
    else {
        image(item.image,560,720,190,69.3)
    }
}

function drawMercyButton(){
    if (isOverlapping(player, buttonPositions[3])){
        image(mercy.highlight,780,720,190,69.3);
    }
    else {
    image(mercy.image,780,720,190,69.3)
    }
}

//NAME ENTER
function drawName(){
    push();
    fill(255,255,255);
    noStroke();
    textSize(43)
    textFont(undertaleFont);
    textAlign(CENTER, CENTER);
    text(name, 120,660);
    pop();
}


//TEXT IMPLEMENTED IN GAME - HP, LV, HEALTHBAR
function drawLV(){
    push();
    textFont(undertaleFont);
    fill(255,255,255);
    textSize(40);
    strokeWeight(1);
    textAlign(CENTER,CENTER);
    text('LV 8', 235,660);
    pop();

}

function drawHP(){
    push();
    textFont(undertaleFont);
    fill(255,255,255);
    textSize(35);
    strokeWeight(1);
    textAlign(CENTER,CENTER);
    text('HP', 340,660);
    pop();

}

// HEALTH would be 48
function drawHEALTHBAR(){
    push();
    noStroke();
    let generalbarwidth = 100;
    let currenhealthhwidth = (health/maxHealth) * generalbarwidth;

    // RED HEALTH (Current health)
    fill(255,36,0);
    rect(370,645,generalbarwidth,30);

    // YELLOW HEALTH! (Max health)
    fill(255,255,0);
    rect(370,645,currenhealthhwidth,30);

    pop();
}

// TEXT BESIDE HEALTHBAR
function drawHPBARNUMBER(){
    push();
    textFont(undertaleFont);
    fill(255,255,255);
    textSize(40);
    textAlign(CENTER,CENTER);
    text(health,500,660);
    text('/ 48',555,660)
    pop();
}


//Create the key press function to change between options

function isOverlapping(player,button){
    const overlap = 
        player.x + 35/2 > button.x - button.w / 2 &&
        player.x - 35/2 < button.x + button.w / 2 &&
        player.y + 35/2 > button.y - button.h / 2 &&
        player.y - 35/2 < button.y + button.h / 2;
    return overlap;
}

// Name Typing function


function keyTyped() {
  if (state === `Entry`) {
        if (key.length === 1 && name.length < 8){
        name += key.toUpperCase();
        }
  }
}



// MENUS.

function keyPressed(event) {
    // ENTRY SCREEN 
  if (state === `Entry`) {
    if (event.key === BACKSPACE) {
      // This is a way to remove the last character in a string!
      name = name.slice(0, name.length - 1);
    }
    else if (event.key === ENTER) {
      state = `Battle`;
    }
  }
  
  // BATTLE SCREEN
  else if (state === 'Battle'){
        if (mercyoption){
            if (!mercydialogue){
                if (event.key === UP_ARROW){
                    mercychoice = 0;
                }
                else if (event.key === DOWN_ARROW){
                    mercychoice = 1;
                }
                else if (event.key === ENTER){
                    mercydialogue = true;
                }
            }
            else if (mercydialogue && mercychoice === 0 && event.key === ENTER){
                preKaliAttack();
            }
            else if (mercydialogue && mercychoice === 1 && event.key === ENTER){
                preKaliAttack();
            }
        }

        // ACT DIALOGUE
        if (actoption){
            if (actdialogue && event.key === ENTER){
                preKaliAttack();
            }
            else if (event.key === ENTER){
                actdialogue = true
            }
        }
        
        //KALI HURT ANIMATION VIDEO 
        if (kalihurtsprite.playing){
            return false;
        }

        // FIGHT MENU
        if (fightoption){

            if (fightoption && event.key === ENTER && !fightoptionhit){
                fightbar.visible = false;

                fightoptionhit = true;

                //Damange
                damage = floor(random(800,1200));

                // kali hp
                kaliHP -= damage;
                kaliHP = max(0,kaliHP);

                updateKaliState();
                checkGameEND();

                //kali animation
                kalihurtsprite.visible = true;
                kalihurtsprite.playing = true;

                kalihurtsprite.video.time(0);
                kalihurtsprite.video.play();

                return false;
            }
            else if (event.key === ENTER){
                fightoption = true
            }
        }

    // PRESSING ON MENU BUTTONS 
    if (event.key === ENTER){

        if (battleMenu === 'Dialogue'){
            if (selectedButton === 0){
                battleMenu = 'Fight';
            }
            else if (selectedButton === 1){
                battleMenu = 'Act';
                
                actchoice = 0;
                actdialogue = false;
            }
            // else if (selectedButton === 2){
            //     battleMenu = 'Item';

            // }
            else if (selectedButton === 3){
                battleMenu = 'Mercy';
                
                mercychoice = 0;
                mercyCharacter = 0;
                mercydialogue = false;

            }
            
            options = "* Kali"

            player.x = menubuttonPositions[0].x;
            player.y = menubuttonPositions[0].y;
        }
        else if (battleMenu === 'Fight'){
            fightoption = true;

            //fightbar animation
            fightbar.visible = true;
            fightbar.x = 50;
            fightbar.direction = 1;

            fightoptionhit = false;

        }
        else if (battleMenu === 'Act'){
            actoption = true;
        }
        else if (battleMenu === 'Item'){
            itemoption = true;
        }
        else if (battleMenu === 'Mercy'){
            mercyoption = true;
        }
    }

    // MOVING PLAYER AROUND BUTTONS
    else if (battleMenu === 'Dialogue'){
        if (event.key === RIGHT_ARROW){
            selectedButton++;
            if (selectedButton > 3){
                selectedButton = 0;
            }
        }
        else if (event.key === LEFT_ARROW){
            selectedButton--;
            if (selectedButton<0){
                selectedButton = 3;
            }
        
        }
        player.x = buttonPositions[selectedButton].x;
        player.y = buttonPositions[selectedButton].y;
        }
        
        // TRANSPORTING BACK TO MENU
        if (event.key === ESCAPE){
            battleMenu = 'Dialogue';

            player.visible = true;
            fightoption = false;
            actoption = false;
            itemoption = false;
            mercyoption = false;

            mercydialogue = false;
            mercyoption = 0;
            
            player.x = buttonPositions[selectedButton].x;
            player.y = buttonPositions[selectedButton].y;
        }

    }
}
