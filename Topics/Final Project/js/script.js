/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

// Battle Box
let rectX = 40;
let rectY = 360;
let rectWidth = 820;
let rectHeight = 200;


// heart cursor
let heart = {
    image: undefined
};

// Battle Options - NON HIGHLIGHTED
let fight = {
    image: undefined
};
let act = {
    image: undefined
};
let item = {
    image: undefined
};
let mercy = {
    image: undefined
};


// TEXT FONT
let undertaleFont;



async function preload(){
    // HEART
    heart.image = await loadImage("assets/images/utdrheart.png");

    // Buttons
    fight.image = await loadImage("assets/images/fightbutton.png");
    act.image = await loadImage("assets/images/actbutton.png");
    item.image = await loadImage("assets/images/itembutton.png");
    mercy.image = await loadImage("assets/images/mercybutton.png");

    //FONT
    undertaleFont = await loadFont('assets/DeterminationSansWebRegular.ttf');

}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(900,700);

    await preload();
    
    imageMode(CENTER);


    noCursor();

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(0,0,0);

    // BATTLE BOX
    drawBattleBox();
    drawFightButton();
    drawLV();
    drawHP();
    drawHEALTHBAR();
    // HEART
    heart.image.resize(35,35);
    image(heart.image, mouseX, mouseY);
    

}

// Create the battle design
function drawBattleBox(){
    push();
    strokeWeight(7);
    stroke('white')
    fill(0,0,0);
    rect(rectX,rectY,rectWidth,rectHeight);
}

// Create the options for battle
function drawFightButton(){
    image(fight.image,130,640,190,70)
}


//TEXT IMPLEMENTED IN GAME - HP, LV, HEALTHBAR
function drawLV(){
    push();
    textFont(undertaleFont);
    fill(255,255,255);
    textSize(40);
    strokeWeight(1);
    textAlign(CENTER,CENTER);
    text('LV 8', 240,584);
    pop();

}

function drawHP(){
    push();
    textFont(undertaleFont);
    fill(255,255,255);
    textSize(35);
    strokeWeight(1);
    textAlign(CENTER,CENTER);
    text('HP', 340,584);
    pop();

}

// HEALTH would be 48
function drawHEALTHBAR(){
    push();
    noStroke();
    fill(255,36,0);
    rect(370,570,100,30);
    pop();
}

//Create the key press function to change between options