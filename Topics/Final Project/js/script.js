/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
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


// Player!
let player = {
    x: 40,
    y: 720,
    image:undefined
};

// PLAYER CHOOSING THE BUTTON
let playerstate = 'buttons';

let selectedButton = 0;

let buttonPositions = [
    {x: 40, y:720, w: 190, h: 70},//FIGHT
    {x: 270, y: 720, w: 190, h: 70},
    {x: 490, y: 720, w: 190, h: 69.3},
    {x: 710, y:720, w: 190, h: 69.3}
];


// Battle Options - NON HIGHLIGHTED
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

let kali;

// TEXT FONT
let undertaleFont;

// Healthbar Number
let health = 48;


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

}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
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
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    //STATE 

    if (state === 'Entry'){
        Entry();
    }

    else if (state === 'Battle'){
        Battle();
    }


}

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

    //PLAYER
    drawPlayer();


}

//PLAYERR
function drawPlayer(){
    image(player.image,player.x,player.y)
};


// Create the battle design
function drawBattleBox(){
    push();
    strokeWeight(7);
    stroke('white')
    fill(0,0,0);
    rect(rectX,rectY,rectWidth,rectHeight);
    pop();
}

function drawKali(){
    image(kali,440,220,280,440);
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
    // RED HEALTH (Current health)
    fill(255,36,0);
    rect(370,645,100,30);

    // YELLOW HEALTH! (Max health)
    fill(255,255,0);
    rect(370,645,100,30);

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

/**
If the user types a key in entry mode, add it to their name
*/
function keyTyped() {
  if (state === `Entry`) {
        if (key.length === 1 && name.length < 8){
        name += key.toUpperCase();
        }
  }
}

/**
If the user presses backspace in entry mode, delete one character
If the user presses enter in the entry mode, create the tag
*/
function keyPressed(event) {
  if (state === `Entry`) {
    if (event.key === BACKSPACE) {
      // This is a way to remove the last character in a string!
      name = name.slice(0, name.length - 1);
    }
    else if (event.key === ENTER) {
      state = `Battle`;
    }
  }

  else if (state === 'Battle'){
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
}