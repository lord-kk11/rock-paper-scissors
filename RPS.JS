

const respondisplay = document.getElementById("respond");
const buttoncontainer = document.getElementById("b-container");
const reloadbutton = document.getElementById("reload");
const displayscore = document.getElementById("sc-1");
const buyheart = document.getElementById("buyheart");
let heart = document.querySelectorAll(".heart");
const winning = document.getElementById("won");
const leftHandrock = new Image();
const rightHandrock = new Image();
const leftHandpaper = new Image();
const rightHandpaper = new Image();
const leftHandscissors = new Image();
const rightHandscissors = new Image();
const userImg = document.getElementById("user-img");
const comImage = document.getElementById("com-img");
const vs = document.getElementById("vs")
const userName = document.getElementById("user-input");
const heartPopSound = new Audio("259704__mattskydoodle__pop-human-mouth-effect.mp3")
const gemSound = new Audio("506053__mellau__button-click-2.wav")
const heartRecoverSound = new Audio("64080__deleted_user_389799__heart_beat.wav")
const respondSound = new Audio("156859__multimax2121__button-1.wav")


leftHandrock.src = "left hand rock.png"
rightHandrock.src = "right hand rock.png"
leftHandpaper.src = "paper - Copy.jpeg"
rightHandpaper.src = "paper - RH.jpg"
leftHandscissors.src = "scissors - Copy.jpeg" 
rightHandscissors.src = "R scissors - Copy.jpeg"

let score = 0;// score of the computer but not in the UI used instead to control the heart at each time user loses
let score1 = 0; // score of the user represented in the UI
let score1x = 0; // score of the user not represented in the UI





 //const buttonkill = document.querySelector(".kill");
 const hearts = document.querySelectorAll(".heart");
 const heartscontainer = document.querySelector(".hearts-container");

 class h {
  constructor(a, b) {
    this.bottomLeft = [a, b]
  }
}

 const hs = [new h(), new h(), new h(), new h(), new h()];

function addheart() {
  for (let i = 0; i < hs.length; i++) {
    const heart = document.createElement("div")
    heart.classList.add("heart")
    heart.style.left = hs[i].bottomLeft[0] + "px"
    heart.style.bottom = hs[i].bottomLeft[1] + "px"
    heartscontainer.appendChild(heart)
  }

}
addheart()






const level =  document.querySelector(".level") 

const blockstart = [145]

let levelposition =  blockstart;

//add level block
const block =  document.createElement("div")
block.classList.add("block");
level.appendChild(block);


// draw the block

function drawLevelBlock() {
  block.style.left = levelposition[0] + "px"
 // block.style.bottom = levelposition[1] + "px"
}


drawLevelBlock()



//buttonkill.addEventListener("click", heartsremoval);


const allHearts = Array.from(document.querySelectorAll(".heart"));

 function heartsremoval() {

  
    allHearts[0].classList.remove("heart");
   console.log("HEART")
  };
 
  const levelinsPRO = Array.from(document.querySelectorAll(".levelin"));





 
function animate(){
gsap.fromTo(".img",{
  ease:"Linear",
  y:30,
  duration:0
  
 
},{
  ease:"back",
  y:-30,
  duration:1,
  repeat:2
})
}


function animateHeart(){
  gsap.fromTo(".heart",{
    ease:"Linear",
    scale:2,
     duration:2,
     delay:1,
  },{
    ease:"linear",
    scale:1,
  
  })
}


//creating help button

const helpButton = document.createElement("button")
helpButton.classList.add("help-b")
document.body.appendChild(helpButton)
helpButton.innerHTML="Help!"



helpButton.addEventListener("click", addinstruction);


const instuctions = document.getElementById("intro-c");
const userNameIntro = document.getElementById("user-name");


//add instruction display
function addinstruction() {

document.body.removeChild(helpButton);
instuctions.style.display = "grid"
 userNameIntro.innerHTML = `${userName.value}`

}



const removeHelp = document.getElementById("remove-help");

removeHelp.addEventListener("click", removeinstructions);

//remove instruction display
function removeinstructions (){
instuctions.style.display = "none"
document.body.appendChild(helpButton);
}

//const  enterName = document.getElementById("enter-name");





const choices = ["rock", "paper", "scissors"];

const buttons = document.querySelectorAll("#button");
buttons.forEach((button) => {
  button.addEventListener("click", RPS);
});

function RPS(e) {
  let computerchoice = choices[Math.floor(Math.random() * choices.length)];
  let userchoice = e.target.innerHTML;
 const allHearts = Array.from(document.querySelectorAll(".heart"));




  userName.style.display = "none"
 
  const userRealName = document.getElementById("user-real-name")

  userRealName.innerHTML = `${userName.value}` 
  

  userImg.innerHTML = "" 
  comImage.innerHTML = ""
  userImg.appendChild(leftHandrock);
  comImage.appendChild(rightHandrock);
  
  

  switch (userchoice + computerchoice) {
    case "rockscissors":
    
        buttoncontainer.style.backgroundColor = "";
      
        score1x +=10;
        

      setTimeout(()=>{ 
        
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
        userImg.appendChild(leftHandrock);
        comImage.appendChild(rightHandscissors)
        buttoncontainer.style.backgroundColor = "green";
        displayscore.innerHTML = score1 += 10;
        levelposition[0] += 10
          drawLevelBlock()
        //animateGem()
        gemSound.play()
         vs.innerHTML = `${userName.value} Win`
         },3000);


     
      break;

    case "scissorspaper":
     
      buttoncontainer.style.backgroundColor = "";
      vs.innerHTML = "";
            
   score1x +=10
    
     
      setTimeout(()=>{ 
        
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
        userImg.appendChild(leftHandscissors);
        comImage.appendChild(rightHandpaper)
        buttoncontainer.style.backgroundColor = "green";
      //  animateGem()
       displayscore.innerHTML = score1 += 10
        
        levelposition[0] += 10
         drawLevelBlock()
       gemSound.play()
       vs.innerHTML = `${userName.value} Win`},3000);
     
      break;

    case "paperrock":

      buttoncontainer.style.backgroundColor = "";
       vs.innerHTML = "";
             
 score1x +=10;


      setTimeout(()=>{ 
        
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
        userImg.appendChild(leftHandpaper);
        comImage.appendChild(rightHandrock)
        buttoncontainer.style.backgroundColor = "green";
        //animateGem()
        displayscore.innerHTML = score1 += 10;
         
           levelposition[0] += 10
     drawLevelBlock()
         gemSound.play()
        vs.innerHTML = `${userName.value} Win`},3000);
     
      
      break;

    case "scissorsrock":
    
      buttoncontainer.style.backgroundColor = "";
       vs.innerHTML = "";
       ++score
    
      setTimeout(()=>{ 
        
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
        userImg.appendChild(leftHandscissors);
        comImage.appendChild(rightHandrock)
        buttoncontainer.style.backgroundColor = "red"
        animateHeart()
         
           levelposition[0] -= 30
            drawLevelBlock()
        allHearts[0].classList.remove("heart")
        heartPopSound.play();
          vs.innerHTML = `Com Win`
        
      },3000);
     
    
      break;

    case "paperscissors":
      
      buttoncontainer.style.backgroundColor = "";
       vs.innerHTML = "";
       ++score
      
      setTimeout(()=>{ 
        
       
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
      userImg.appendChild(leftHandpaper);
      comImage.appendChild(rightHandscissors)
      buttoncontainer.style.backgroundColor = "red";
      vs.innerHTML = `Com Win`
        levelposition[0] -= 30
      heartPopSound.play();
      animateHeart()
       drawLevelBlock()
      allHearts[0].classList.remove("heart")},3000);
     
      break;

    case "rockpaper":
      
        buttoncontainer.style.backgroundColor = "";
        vs.innerHTML = "";
        ++score

      setTimeout(()=>{ 
       
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
        userImg.appendChild(leftHandrock);
      comImage.appendChild(rightHandpaper)
      buttoncontainer.style.backgroundColor = "red";
          vs.innerHTML = `Com Win`
          heartPopSound.play();
           
            levelposition[0] -= 30
             drawLevelBlock()
          animateHeart()
      allHearts[0].classList.remove("heart");
    },3000);
     
      break;

    case "rockrock":
     
     buttoncontainer.style.backgroundColor = "";
      vs.innerHTML = "";
      setTimeout(()=>{ 
       
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
          vs.innerHTML = `Draw`
        userImg.appendChild(leftHandrock);
        comImage.appendChild(rightHandrock)
        buttoncontainer.style.backgroundColor = "yellow";},3000);
     
     
      break;

    case "paperpaper":
      
    buttoncontainer.style.backgroundColor = ""
     vs.innerHTML = "";
      setTimeout(()=>{ 
       
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
         vs.innerHTML = `Draw`
        userImg.appendChild(leftHandpaper);
        comImage.appendChild(rightHandpaper)
        buttoncontainer.style.backgroundColor = "yellow";},3000);
     
      break;

    case "scissorsscissors":
      
      buttoncontainer.style.backgroundColor = "";
      vs.innerHTML = "";

      setTimeout(()=>{ 
       
      userImg.innerHTML = "" 
      comImage.innerHTML = ""
         vs.innerHTML = `Draw`
        userImg.appendChild(leftHandscissors);
      comImage.appendChild(rightHandscissors)
      buttoncontainer.style.backgroundColor = "yellow";},3000);
     
      break;
  }
 
animate()
lose()
wingame()


}







function lose() {
  if (score === 5 && score1x >= 50) {
    setTimeout(()=>{ 
      buyheart.style.display = "flex";
      buttoncontainer.style.display = "none";},3000)
   
    
  } else if (score === 5 && score1x < 50) {
    setTimeout(()=>{
      reloadgame();
    })
 
  }
}


buyheart.addEventListener("click", () => {
  if (score1x >= 50 && score === 5) {
   setTimeout(()=>{
  
    buttoncontainer.style.display = "block";
    respondisplay.innerHTML = "All your hears are recovered";
   },2000); 
   heartRecoverSound.play()


   score1x -=50;
    displayscore.innerHTML = score1 -= 50;
    score = 0
    setInterval(() => {
      respondisplay.innerHTML = " ";
    }, 5000)

    setTimeout(() => {
     heart[0].classList.add("heart");
     
    }, 500);
    setTimeout(() => {
     heart[1].classList.add("heart")
    }, 900);
    setTimeout(() => {
     heart[2].classList.add("heart");
     
    }, 1100);
    setTimeout(() => {
     heart[3].classList.add("heart");
    
    }, 1300);
   setTimeout(() => {
     heart[4].classList.add("heart");
    }, 1500); }

    else if(score < 5 ){
      score1x
      score1
      displayscore.innerHTML = score1;
      respondisplay.innerHTML = "YOU STILL HAVE HEARTS"
      respondSound.play()
      setTimeout(()=>{
      respondisplay.innerHTML = " "},3000)}

   else if(score1x < 50) {
    respondisplay.innerHTML = "win 50 gems";
    respondSound.play()
    setTimeout(() => {
      respondisplay.innerHTML = " ";
    }, 3000);}

  
  })
  
   

function reloadgame() {
  setTimeout(()=>{  buttoncontainer.style.display = "none";
    respondSound.play()
    reloadbutton.style.display = "block";},3000)

}
reloadbutton.addEventListener("click", () => {
window.location.reload()
});


function wingame(){
  if(score1x >= 150){
    
   setTimeout(()=>{ 
     buttoncontainer.style.display = "none";
    winning.innerHTML = "You won the game";
 },3000)
  
  }
}
