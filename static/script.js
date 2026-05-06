const evidenceLabels = {
  urgent: "Urgent Language",
  "suspicious-url": "Suspicious URL",
  grammar: "Grammar Mistakes",
  "personal-info": "Personal Information Request",
  "payment-request": "Payment Request",
  "fake-login": "Fake Login Page",
  lookalike: "Lookalike Domain",
  "too-good": "Too Good To Be True",
  "unknown-sender": "Unknown Sender"
};

let currentCaseIndex = 0;
let caseSolved = false;

const titleText = document.getElementById("case-title");
const storyText = document.getElementById("case-story");
const detailsText = document.getElementById("details-text");
const resultText = document.getElementById("result-text");

const clueCards = document.querySelectorAll(".clue-card");

const revealCard = document.getElementById("reveal-card");
const revealBack = document.getElementById("reveal-back");
const revealTitle = document.getElementById("reveal-title");
const revealMessage = document.getElementById("reveal-message");

const hintBtn = document.getElementById("hint-btn");
const hintText = document.getElementById("hint-text");

function getCurrentCase() {
  return cases[currentCaseIndex];
}

function resetEvidenceCards() {
  clueCards.forEach(function (card) {
    card.classList.remove("active");
  });
}

function getSelectedEvidence() {
  const selectedEvidence = [];

  document.querySelectorAll(".clue-card.active").forEach(function (clue) {
    selectedEvidence.push(clue.dataset.value);
  });

  return selectedEvidence;
}

function loadCase() {
  const currentCase = getCurrentCase();

  caseSolved = false;

  titleText.textContent = currentCase.title;
  storyText.textContent = currentCase.story;
  detailsText.innerHTML = "Click a suspect screen to inspect it.";
  resultText.textContent = "";
  resultText.className = "";

  document.getElementById("culprit-choice").value = "";

  resetEvidenceCards();

  revealCard.classList.remove("flipped");
  revealBack.className = "reveal-back";
  revealTitle.textContent = "Result";
  revealMessage.textContent = "Submit your accusation to reveal the truth.";

  hintBtn.classList.add("hidden");
  hintText.classList.add("hidden");
  hintText.textContent = "";
}

function inspectSuspect(suspectKey) {
  const suspect = getCurrentCase().suspects[suspectKey];

  detailsText.innerHTML = `
    <img src="${suspect.image}" alt="${suspectKey}">
    <p>${suspect.description}</p>
  `;
}

function buildEvidenceFeedback(selectedEvidence) {
  let feedback = "";

  selectedEvidence.forEach(function (evidence) {
    const evidenceName = evidenceLabels[evidence];

    if (getCurrentCase().correctEvidence.includes(evidence)) {
      feedback += `✅ ${evidenceName} is correct evidence. `;
    } else {
      feedback += `⚠ ${evidenceName} may be suspicious, but it is not one of the strongest clues in this case. `;
    }
  });

  return feedback;
}

function getMissingEvidence(selectedEvidence) {
  return getCurrentCase().correctEvidence.filter(function (evidence) {
    return !selectedEvidence.includes(evidence);
  });
}

function buildMissingFeedback(missingEvidence) {
  if (missingEvidence.length === 0) {
    return "";
  }

  const totalRequired = getCurrentCase().correctEvidence.length;
  const foundRequired = totalRequired - missingEvidence.length;

  return `You found ${foundRequired} out of ${totalRequired} required clues. Keep investigating. `;
}

function showReveal(type, title, message) {
  revealCard.classList.add("flipped");
  revealBack.className = `reveal-back ${type}`;
  revealTitle.textContent = title;
  revealMessage.textContent = message;
}

function handleAccusation() {
  const currentCase = getCurrentCase();
  const choice = document.getElementById("culprit-choice").value;
  const selectedEvidence = getSelectedEvidence();

  if (selectedEvidence.length === 0) {
    resultText.className = "warning-result";
    resultText.textContent = "You must collect evidence before accusing a suspect.";
    return;
  }

  if (choice === "") {
    resultText.className = "warning-result";
    resultText.textContent = "Choose a suspect before solving the case.";
    return;
  }

  const evidenceFeedback = buildEvidenceFeedback(selectedEvidence);
  const missingEvidence = getMissingEvidence(selectedEvidence);
  const missingFeedback = buildMissingFeedback(missingEvidence);

  if (choice === currentCase.culprit && missingEvidence.length === 0) {
    caseSolved = true;

    showReveal(
      "correct",
      "CASE SOLVED!",
      evidenceFeedback + " Explanation: " + currentCase.explanation
    );

    resultText.className = "correct-result";
    resultText.textContent =
      "Correct! You found the culprit and all required evidence. You may move to the next case.";
  } else if (choice === currentCase.culprit && missingEvidence.length > 0) {
    caseSolved = false;

    showReveal(
      "wrong",
      "RIGHT SUSPECT, BUT INCOMPLETE EVIDENCE",
      evidenceFeedback + missingFeedback + "Find all required evidence before closing the case."
    );

    resultText.className = "warning-result";
    resultText.textContent =
      "You chose the right suspect, but you need to identify all required evidence before moving on.";

    hintBtn.classList.remove("hidden");
  } else {
    caseSolved = false;

    showReveal(
      "wrong",
      "WRONG SUSPECT",
      evidenceFeedback + "Try again. Review the evidence and make another accusation."
    );

    resultText.className = "wrong-result";
    resultText.textContent = "Try again. You must solve the case before moving on.";

    hintBtn.classList.remove("hidden");
  }
}

function goToNextCase() {
  if (caseSolved === false) {
    resultText.className = "warning-result";
    resultText.textContent = "You must solve this case before moving to the next one.";
    return;
  }

  currentCaseIndex++;

  if (currentCaseIndex >= cases.length) {
    resultText.className = "correct-result";
    resultText.textContent = "You completed all 10 cases!";
    currentCaseIndex = cases.length - 1;
    return;
  }

  loadCase();
}

clueCards.forEach(function (card) {
  card.onclick = function () {
    card.classList.toggle("active");
  };
});

document.querySelectorAll(".screen").forEach(function (button) {
  button.onclick = function () {
    inspectSuspect(button.id);
  };
});

document.getElementById("accuse-btn").onclick = handleAccusation;

document.getElementById("next-case-btn").onclick = goToNextCase;

hintBtn.onclick = function () {
  hintText.textContent = "Hint: " + getCurrentCase().hint;
  hintText.classList.remove("hidden");
};

loadCase();