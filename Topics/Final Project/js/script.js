/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let rectX = 40;
let rectY = 360;
let rectWidth = 820;
let rectHeight = 200;
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(900,700);
    noCursor();

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(0,0,0);

    drawBattleBox();

}

// Create the battle design

function drawBattleBox(){
    push();
    strokeWeight(5);
    stroke('white')
    fill(0,0,0);
    rect(rectX,rectY,rectWidth,rectHeight);
}


//Create the key press function to change between options