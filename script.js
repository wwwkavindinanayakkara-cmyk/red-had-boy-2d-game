//run sound
var runSound=new Audio("run.mp3");
runSound.loop = true;

//jump sound
var jumpSound=new Audio("jump.mp3")
//dead sound
var deadSound=new Audio("dead.mp3");



function keyCheck(event){
    
    //Enter Key
   if(event.which==13){
    if(runWorkerId==0){
        runWorkerId = setInterval(run,100);
            runSound.play();
        
        
        moveBackgroundWorkerId=setInterval(moveBackground,100);
        scoreWorkerId=setInterval(updateScore,100);
        creatBlockWorkerId=setInterval(creatBlock,100);
        moveBlockWorkerId = setInterval(moveBlock,100);
    }
        
    }

   
  
    //Space Key
   if(event.which==32){
    if(jumpWorkId==0){
        
        clearInterval(runWorkerId);
        runSound.pause();
        runWorkerId=-1;
        
        jumpWorkId = setInterval(jump,100);
        jumpSound.play();
    }
    }
    


}

   

//boy run
var runImageNumber=1;
var boyId = document.getElementById("boy");
var runWorkerId=0;


function run(){
    runImageNumber++;
    
    
    //Run image cash
    
    if(runImageNumber==9){
    runImageNumber=1;
}
    boyId.src = "Run (" +runImageNumber+ ").png";

}




//boy jump
var jumpImageNumber = 1;
var jumpWorkId = 0;
var boyMarginTop = 370;

function jump(){
    jumpImageNumber++;
    

    //jump fly
    if(jumpImageNumber <= 7){
        boyMarginTop = boyMarginTop - 30;
        boyId.style.marginTop = boyMarginTop + "px";

    }

    //jump land
    if(jumpImageNumber >= 8){
        boyMarginTop = boyMarginTop +30;
        boyId.style.marginTop = boyMarginTop + "px";
    }

    //jump crash
    if(jumpImageNumber==13){
    jumpImageNumber=1;
    
    clearInterval(jumpWorkId);
    runWorkerId = setInterval(run,100);
    runSound.play();
    
    jumpWorkId = 0;


    //starte a jump
    if(scoreWorkerId==0){
        scoreWorkerId = setInterval(updateScore,100);}
    
    if(moveBackgroundWorkerId==0){
        moveBackgroundWorkerId=setInterval(moveBackground,100);}
    
    if(creatBlockWorkerId==0){
        creatBlockWorkerId = setInterval(creatBlock,100);}
    
     if(moveBlockWorkerId==0){
        moveBlockWorkerId = setInterval(moveBlock,100);}
        
    }
    boyId.src = "Jump (" +jumpImageNumber+ ").png";

}

//Move background
var background=document.getElementById("background");
var positionX = 0;
var moveBackgroundWorkerId =0;

function moveBackground(){
    positionX = positionX - 20;
    background.style.backgroundPositionX=positionX + "px";
}



//score
var scoreId=document.getElementById("score");
var scoreWorkerId=0;
var newScore=0;

function updateScore(){
    newScore++;
    scoreId.innerHTML = newScore;
}



//creat block
var blockMarginLeft = 500;
var creatBlockWorkerId = 0;
var blockNumber= 1;

function creatBlock(){
    var block = document.createElement("div");
    
    block.className="block";
    block.id ="block" + blockNumber;
   
    blockNumber++;
    
    //random vidiyata block akak genarate kireema.
    var gap = Math.random()*(1000-400)+400;
    
    blockMarginLeft = blockMarginLeft + gap;
    block.style.marginLeft = blockMarginLeft + "px";
    
    document.getElementById("background").appendChild(block); 
}

//block Move
var moveBlockWorkerId =0; 

function moveBlock(){
    
    for(var i=1; i<=blockNumber; i++){

var currentBlock = document.getElementById("block"+i);
var currentBlockMarginLeft = currentBlock.style.marginLeft;    
var newBlockMarginLeft = parseInt(currentBlockMarginLeft)-20;

currentBlock.style.marginLeft = newBlockMarginLeft + "px";

//alert(newBlockMarginLeft);
//149-49 value range

if(newBlockMarginLeft < 149 & newBlockMarginLeft >49){
    
//140 jump value
    //alert(boyMarginTop);
    if(boyMarginTop >250){

        clearInterval(runWorkerId);
        runSound.pause();
        
        clearInterval(jumpWorkId);
        jumpWorkId=-1;

        clearInterval(scoreWorkerId);
        clearInterval(moveBackgroundWorkerId);
        clearInterval(creatBlockWorkerId);
        clearInterval(moveBlockWorkerId);

        
        deadWorkerId=setInterval(dead,100);
        deadSound.play();
        //alert("Dead");
    }
}


}

}

//dead boy
var deadWorkerId =0;
var deadImageNumber =1;

function dead(){
    deadImageNumber++;


//dead image crash
if(deadImageNumber==11){
    deadImageNumber=10;

    boyId.style.marginTop="370px";

    document.getElementById("endscreen").style.visibility="visible";
document.getElementById("endscore").innerHTML = newScore;
}
    

boyId.src ="Dead (" +deadImageNumber+ ").png";


}

//page rload
function reload(){
    location.reload();
}






  
  
  
  
   