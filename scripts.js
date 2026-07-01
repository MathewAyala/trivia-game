//------------------Phase 3--------------------------
//Questions
const questions = [{
    text: "Who is the GREATEST basketball play of all time?",
    answers: [
        "Michael Jordan", 
        "Kobe Bryant", 
        "Mathew Ayala", 
        "Lebron James"
    ],
    correct: 2,
},
{
    text: "Which Anime better than Dragon Ball Z?",
    answers: [
        "One Piece",
        "Jujutsu Kaisen",
        "Spiritied Away",
        "Nothing (JJK Fire Tho)"
    ],
    correct: 3,
},
]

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
    console.log("Clicked: ", event.answers.textContent);
  });
  
});
// getElementsByClassName returns an __ HTMLCollection.
// querySelectorAll returns a ___ NodeList.
// To use .map() on either, convert with ___Array.from(thingYouWantToConvert) or [...thingYouWantToConvert].
//---------------Phase 3--------------------------------------
function loadQuestion(index) {
  const currentQuestion = questions[index];

  // 2. Update questionNumber.textContent — should read "Question X of Y"
  //    hint: use index + 1 for the display number, questions.length for the total
  questionNumber.textContent = "Question " + (index + 1)  + " of " + (questions.length)
  // 3. Update questionText.textContent with the question's text
  questionText.textContent = currentQuestion.text;
  // 4. Loop over the four answer buttons and for each one:
  //    - Set its textContent to the matching answer from the question object
  //    - Reset its className back to "answer-btn" to clear any leftover .correct / .wrong / .disabled
  //    hint: convert answerBtnsNodeList to a real array first, then use forEach
  for (let i = 0; i < currentQuestion.answers.length; i++){
      currentQuestion.answers[i]
      btnsArray[i].textContent = currentQuestion.answers[i]
      btnsArray[i].className = "answer-btn";
  }
  // 5. Hide the next button
  nextBtn.classList.add("hidden");
  // 6. Remove the "answered" class from questionCard
  questionCard.classList.remove("answered");
}
loadQuestion(0); 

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


