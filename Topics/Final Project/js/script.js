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
    visible:true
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

let kaliMAXHP = 5000;
let kaliHP = 5000;

// TEXT FONT
let undertaleFont;

// Healthbar Number
let health = 48;

//TEXT

//MENU SPEECH
let menu_speech = [
    "* You should feel scared",
    "* Shaking in your boots",
    "* Gotta lock in!"
]
// Dialogue to be displayed
let menuIndex = 0;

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

    //FIGHTOPTION
    fighting = await loadImage("assets/images/attackmenu.png")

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
    }

    else if (battlePhase === 'Attack'){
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
        drawPlayer();

        kaliAttack();
    }
}

function preKaliAttack(){
    battlePhase = 'Attack';

    fightoption = false;
    actoption = false;
    itemoption = false;
    mercyoption = false;

    mercydialogue = false;
    actdialogue = false;

    player.visible = true;
    player.x = 430;
    player.y = 490;

}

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
// OPTION SCREENS
function displayFightoption(){
    if (fightoption){
        push();
        player.visible = false
        image(fighting,450,530,830,180);
        pop();
    }
}

function kaliAttack(){

}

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

    push();
    noStroke();
    fill(255,36,0);
    rect(healthbarX,healthbarY,healthbarWidth,healthbarHeight);
    pop();

    push();
    noStroke();
    fill(57,255,20);
    rect(healthbarX,healthbarY,healthbarWidth,healthbarHeight)
    pop();
}

function displayActMenu(){
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();
}

function displayItemMenu(){
    push();
    fill(255,255,255);
    textFont(undertaleFont);
    textSize(50);
    text(options, 125, 495)
    pop();
}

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



// KALI
function drawKali(){
    if (battlePhase === 'Menu'){
        image(kali,440,243,260,390);
    }
    if (battlePhase === 'Attack'){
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
        }

        if (actoption){
            if (event.key === ENTER){
                actdialogue = true
            }
        }

    if (battlePhase === 'Menu' && mercydialogue && mercychoice && event.key === ENTER){
        preKaliAttack();
    }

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
