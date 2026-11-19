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

async function preload(){
    heart.image = await loadImage("assets/images/utdrheart.png")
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

    drawBattleBox();
    drawFightBox();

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

function drawFightBox(){
    push()    
}


//Create the key press function to change between options