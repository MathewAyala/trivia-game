let currentIndex = 0;
let score = 0;
//--------------Phase 1---------------------------------
//All of the unique elements aka ID's
const gameTitle = document.getElementById("game-title");
const scoreDisplay = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionCard = document.getElementById("question-card");
const answerList = document.getElementById("answer-list");
const nextBtn = document.getElementById("next-btn");
const endScreen = document.getElementById("end-screen");

const answerBtnsCollection = document.getElementsByClassName("answer-btn");
//Since all of my buttons in HTML have "answer-btn"
//document.getElementByClassName("answer-btn") would also work
const answerBtnsNodeList = document.querySelectorAll(".answer-btn"); 

const btnsArray = Array.from(answerBtnsNodeList); //created the array so that I could use .map()

btnsArray.forEach((button) => {
  ("click", (event) => {
    console.log("Clicked: ", event.target.textContent);
  });
});