let firstLetter;
let secondLetter;
let thirdLetter;
let fourthLetter;
let lastLetter;

getQuerys();

const wordURL = "https://words.dev-apis.com/word-of-the-day?random=1";

const allInputs = document.querySelector(".all-words");

let guessedWord = "";
let wordOfDay = "";
let guessCounter = 0;

let wordA = wordOfDay.split("");
let guessA = guessedWord.split("");

let perfectMatch = [];
let almostMatch = [];

getWord();

allInputs.addEventListener("click", function () {
  focusSquare();
});

allInputs.addEventListener("keydown", function (event) {
  if (event.key === "Backspace") {
    guessedWord = guessedWord.substring(0, guessedWord.length - 1);
    goBack();
  } else if (event.key === "Enter") {
    wordIsValid();
    youLost();
  } else if (event.key === "Tab") {
  } else if (!isLetter(event.key)) {
    event.preventDefault();
  }
  buildWord(event.key);
});

allInputs.addEventListener("keyup", function (event) {
  maxOneLetter();
});

function buildWord(letters) {
  if (isLetter(letters) === true && guessedWord.length <= 4) {
    guessedWord = guessedWord + letters;
  }
}

function isLetter(letter) {
  return /^[a-zA-Z]$/.test(letter);
}

function focusSquare() {
  if (firstLetter.value.length === 0) {
    firstLetter.focus();
  } else if (secondLetter.value.length === 0) {
    secondLetter.focus();
  } else if (thirdLetter.value.length === 0) {
    thirdLetter.focus();
  } else if (fourthLetter.value.length === 0) {
    fourthLetter.focus();
  } else if (lastLetter.value.length === 0 || lastLetter.value.length === 1) {
    lastLetter.focus();
  }
}

function maxOneLetter() {
  if (firstLetter.value.length === 1 && secondLetter.value.length === 0) {
    secondLetter.focus();
  } else if (
    secondLetter.value.length === 1 &&
    thirdLetter.value.length === 0
  ) {
    thirdLetter.focus();
  } else if (
    thirdLetter.value.length === 1 &&
    fourthLetter.value.length === 0
  ) {
    fourthLetter.focus();
  } else if (fourthLetter.value.length === 1 && lastLetter.value.length === 0) {
    lastLetter.focus();
  } else if (lastLetter.value.length === 1) {
  }
}

function goBack() {
  if (secondLetter.value.length === 0) {
    firstLetter.focus();
  } else if (thirdLetter.value.length === 0) {
    secondLetter.focus();
  } else if (fourthLetter.value.length === 0) {
    thirdLetter.focus();
  } else if (lastLetter.value.length === 0) {
    fourthLetter.focus();
  }
}

async function getWord() {
  const promise = await fetch(wordURL);
  const processedResponse = await promise.json();
  wordOfDay = processedResponse.word;
}

function isWordCorrect() {
  if (guessedWord === wordOfDay) {
    alert("you win");
    const wholeRow = document.querySelectorAll(".box");
    wholeRow.forEach((child) => {
      child.classList.add("right-on");
    });
    makeRainbow();
  } else if (guessedWord.length === 5 && guessedWord != wordOfDay) {
    checkGreenLetter();
    checkYellowLetter();
    changeColors();
    goToNextGuess();
    guessCounter++;
  }
}

function goToNextGuess() {
  firstLetter.classList.remove("first-letter");
  secondLetter.classList.remove("second-letter");
  thirdLetter.classList.remove("third-letter");
  fourthLetter.classList.remove("fourth-letter");
  lastLetter.classList.remove("last-letter");
  getQuerys();
  guessedWord = "";
  firstLetter.focus();
}

function getQuerys() {
  firstLetter = document.querySelector(".first-letter");
  secondLetter = document.querySelector(".second-letter");
  thirdLetter = document.querySelector(".third-letter");
  fourthLetter = document.querySelector(".fourth-letter");
  lastLetter = document.querySelector(".last-letter");
  firstLetter.classList.add("box");
  secondLetter.classList.add("box");
  thirdLetter.classList.add("box");
  fourthLetter.classList.add("box");
  lastLetter.classList.add("box");
}

function checkGreenLetter() {
  wordA = wordOfDay.split("");
  guessA = guessedWord.split("");

  perfectMatch = [];

  for (let i = wordA.length - 1; i >= 0; i--) {
    if (wordA[i] === guessA[i]) {
      perfectMatch.push(i);
      wordA.splice(i, 1);
      guessA.splice(i, 1);
    }
  }
}

function checkYellowLetter() {
  almostMatch = [];

  for (let i = wordA.length - 1; i >= 0; i--) {
    if (wordA.includes(guessA[i])) {
      almostMatch.push(i);
      let letter = guessA[i];
      let matchingLetter = wordA.indexOf(letter);
      wordA.splice(matchingLetter, 1);
      guessA.splice(i, 1);
    }
  }
}

function changeColors() {
  const wholeRow = document.querySelectorAll(".box");

  wholeRow.forEach((child, index) => {
    if (perfectMatch.includes(index)) {
      child.classList.add("right-on");
      child.classList.remove("box");
    }
  });

  const remainingRow = document.querySelectorAll(".box");

  remainingRow.forEach((child, index) => {
    if (almostMatch.includes(index)) {
      child.classList.add("almost-right");
      child.classList.remove("box");
    } else {
      child.classList.add("locked-in");
      child.classList.remove("box");
    }
  });
}

async function wordIsValid() {
  try {
    showLoader();

    const response = await fetch("https://words.dev-apis.com/validate-word", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        word: guessedWord,
      }),
    });

    const data = await response.json();

    if (data.validWord) {
      isWordCorrect();
    } else {
      flashRed();
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    hideLoader();
  }
}

function youLost() {
  if (guessCounter === 5 && guessedWord != wordOfDay) {
    alert(`you lost, the word was ${wordOfDay}`);
  }
}

const loader = document.getElementById("loader");

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}

function makeRainbow() {
  const thistitle = document.getElementById("celebration");
  thistitle.classList.add("rainbow-boi");
  console.log(thistitle);
}

function flashRed() {
  const wholeRow = document.querySelectorAll(".box");

  wholeRow.forEach((child) => {
    child.classList.add("wrong");
  });

  setTimeout(() => {
    wholeRow.forEach((child) => {
      child.classList.remove("wrong");
    });
  }, 1000);
}
