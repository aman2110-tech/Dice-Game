let h3a=document.querySelector(".h3a");

 let h3b=document.querySelector(".h3b");

  

 let button1=document.querySelector("#dice1");
 let button2=document.querySelector("#dice2");

 let player1=document.querySelector(".player1");
 let player2=document.querySelector(".player2");

  let random1=Math.floor(Math.random() * 6) + 1;
 let  random2=Math.floor(Math.random() * 6) + 1;

 let dice1num1=document.querySelector("#dice1num1");
  let dice2num1=document.querySelector("#dice2num1");
  let dice3num1=document.querySelector("#dice3num1");
  let dice4num1=document.querySelector("#dice4num1");
  let dice5num1=document.querySelector("#dice5num1");
  let dice6num1=document.querySelector("#dice6num1");

   let dice1num2=document.querySelector("#dice1num2");
  let dice2num2=document.querySelector("#dice2num2");
  let dice3num2=document.querySelector("#dice3num2");
  let dice4num2=document.querySelector("#dice4num2");
  let dice5num2=document.querySelector("#dice5num2");
  let dice6num2=document.querySelector("#dice6num2");

 let diceimage1= document.querySelectorAll(".diceimage1");
 let diceimage2= document.querySelectorAll(".diceimage2");
 
 let audio1 = document.querySelector("#audio1");
 let audio2 = document.querySelector("#audio2");

   let lose2 = document.querySelector("#lose2");
  let crown2 = document.querySelector("#crown1");

    let crown = document.querySelector(".crown");
  let lose = document.querySelector(".lose");

  let h3down=document.createElement("h3");
  h3down.classList.add("h3down");
  h3down.style.textAlign = "center";
  h3down.style.color = "black";

  let buttoncontainer=document.querySelector(".buttoncontainer");
   buttoncontainer.prepend(h3down);

  
   

 button1.addEventListener("click", function() {


  dice1.style.display = "none";
  if (random1 === 1) {
   dice1num1.style.display = "block";
  }
  else if (random1 === 2) {
   dice2num1.style.display = "block";
  } 
  else if (random1 === 3) {
   dice3num1.style.display = "block";
  } 
  else if (random1 === 4) {
   dice4num1.style.display = "block";
  } 
  else if (random1 === 5) {
   dice5num1.style.display = "block";
  } 
  else {
   dice6num1.style.display = "block";
  }
 audio1.play();
 random1
  h3a.innerHTML=`You rolled a  ${random1}`;

  

 });

 button2.addEventListener("click", function() {



  dice2.style.display = "none";

    if (random2 === 1) {
   dice1num2.style.display = "block";
  }
  else if (random2 === 2) {
   dice2num2.style.display = "block";
  } 
  else if (random2 === 3) {
   dice3num2.style.display = "block";
  } 
  else if (random2 === 4) {
   dice4num2.style.display = "block";
  } 
  else if (random2 === 5) {
   dice5num2.style.display = "block";
  } 
  else {
   dice6num2.style.display = "block";
  }
  audio2.play();
  random2
  h3b.innerHTML=`You rolled a  ${random2}`;

  
  setTimeout(function() {
   if(random1 > random2) {
  player1.style.backgroundColor="lightgreen";
  player2.style.backgroundColor="lightgray";
   h3down.innerText = " 🏆 Player 1 Wins!";
  let crown1 = document.querySelector("#crown1");
  crown1.style.display = "block";
  let lose2 = document.querySelector("#lose2");
  lose2.style.display = "block";

  
 }
 
 else if(random1 < random2) {
  player2.style.backgroundColor="lightgreen";
    player1.style.backgroundColor="lightgray";
   h3down.innerText = " 🏆 Player 2 Wins!";
  let crown2 = document.querySelector("#crown2");
  crown2.style.display = "block";
  let lose1 = document.querySelector("#lose1");
  lose1.style.display = "block";}

   else{
    h3a.innerHTML = "It's a tie!";
    h3b.innerHTML = "It's a tie!";
    h3down.innerText = "🤝 It's a tie!";
   } 1500;})});
  
 let resetButton = document.querySelector("#reset");

 resetButton.addEventListener("click", function() {
  h3a.innerHTML = "";
  h3b.innerHTML = "";
  h3down.innerText = "";
  player1.style.backgroundColor = "white";
  player2.style.backgroundColor = "white";

  let crown2 = document.querySelector("#crown2");

lose2.style.display = "none";
 crown2.style.display = "none";
  crown.style.display = "none";
  lose.style.display = "none";

  // Add this line to hide Player 1's crown too
  let crown1 = document.querySelector("#crown1");
  crown1.style.display = "none";

  dice1.style.display = "block";
  dice2.style.display = "block";

  random1 = Math.floor(Math.random() * 6) + 1;
  random2 = Math.floor(Math.random() * 6) + 1;

  diceimage1.forEach(img => img.style.display = "none");
  diceimage2.forEach(img => img.style.display = "none");
});
