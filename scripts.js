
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
// getElementsByClassName returns an __ HTMLCollection.
// querySelectorAll returns a ___ NodeList.
// To use .map() on either, convert with ___Array.from(thingYouWantToConvert) or [...thingYouWantToConvert].
//------------------Phase 2--------------------------
gameTitle.textContent = "⚡ Quick Fire Trivia"; //update the title

console.log("First question:", questionText.textContent) // read the current questiom text and log it

questionNumber.textContent = questionNumber.textContent.toUpperCase() // change the question number label to uppercase

//Walk the tree –– no new selectors:
const firstBtn = answerBtnsNodeList[0]
const firstLi = firstBtn.parentElement

console.log("The first button:", firstBtn)
console.log("Its parent <li>:", firstLi)
console.log("The <ul> that holds all buttons:", firstLi.parentElement)

//Toggle a class on the question card:
questionCard.classList.add("answered")
// Look at the browser — does the card look different?

questionCard.classList.remove("answered")
// Back to normal


