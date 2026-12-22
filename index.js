let homeScore = 0
let homeScoreEl = document.getElementById("home")

function onePoint(){
  
  homeScore +=1
  
  homeScoreEl.textContent = homeScore
}

function twoPoints(){
  
  homeScore +=2
  
  homeScoreEl.textContent = homeScore
}
function threePoints(){
  
  homeScore +=3
  
  homeScoreEl.textContent = homeScore
}


let guestScore = 0
let guestScoreEl = document.getElementById("guest")



function guestOnePoint(){
  
  guestScore +=1
  
  guestScoreEl.textContent = guestScore
}

function guestTwoPoints(){
  
  guestScore +=2
  
  guestScoreEl.textContent = guestScore
}
function guestThreePoints(){
  
  guestScore +=3
  
  guestScoreEl.textContent = guestScore
}

let reset = 0
let resetEl = document.getElementById("newGameBtn")

function newGame(){
  
  guestScore = 0
  homeScore = 0
  homeScoreEl.textContent = homeScore
  guestScoreEl.textContent = guestScore
  
  
}