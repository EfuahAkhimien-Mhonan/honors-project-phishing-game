const cases = [
  {
    "title": "Case 001: The Scholarship Scam",
    "story": "A student entered personal information after receiving a scholarship message.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case001-suspect1.svg",
        "description": "Suspect 1: Website URL: http://bmcc-scholarship-help.com. Message: Claim your award now! Enter your SSN before midnight."
      },
      "suspect2": {
        "image": "/static/images/case001-suspect2.svg",
        "description": "Suspect 2: Website URL: https://www.bmcc.cuny.edu. Message: Visit the financial aid office page for scholarship updates."
      },
      "suspect3": {
        "image": "/static/images/case001-suspect3.svg",
        "description": "Suspect 3: Website URL: https://studentaid.gov. Message: Federal Student Aid information and official FAFSA resources."
      }
    },
    "correctEvidence": [
      "urgent",
      "suspicious-url",
      "personal-info"
    ],
    "explanation": "The scam used urgency, a suspicious non-school URL, and asked for sensitive personal information."
  },
  {
    "title": "Case 002: The Fake Package Alert",
    "story": "Someone lost login information after clicking a package tracking link.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case002-suspect1.svg",
        "description": "Suspect 1: Email from updates@usps.com with a normal tracking number and no login request."
      },
      "suspect2": {
        "image": "/static/images/case002-suspect2.svg",
        "description": "Suspect 2: Email from delivery-alert@uspstrack-help.net saying your package is blocked and asking for card payment."
      },
      "suspect3": {
        "image": "/static/images/case002-suspect3.svg",
        "description": "Suspect 3: Store receipt from a real purchase with no links."
      }
    },
    "correctEvidence": [
      "suspicious-url",
      "urgent",
      "payment-request"
    ],
    "explanation": "The fake delivery email used a lookalike domain, pressure language, and requested payment."
  },
  {
    "title": "Case 003: The Bank Lockout",
    "story": "A victim’s bank account was accessed after they clicked a warning message.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case003-suspect1.svg",
        "description": "Suspect 1: Official bank homepage with https and no urgent warning."
      },
      "suspect2": {
        "image": "/static/images/case003-suspect2.svg",
        "description": "Suspect 2: Monthly bank statement notification with no links."
      },
      "suspect3": {
        "image": "/static/images/case003-suspect3.svg",
        "description": "Suspect 3: Text message saying your bank account will close unless you verify at http://secure-bank-login-alert.net."
      }
    },
    "correctEvidence": [
      "urgent",
      "suspicious-url",
      "fake-login"
    ],
    "explanation": "The scam threatened account closure and sent the victim to a fake login page."
  },
  {
    "title": "Case 004: The Job Offer Trap",
    "story": "A student received a remote job offer and later had money stolen.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case004-suspect1.svg",
        "description": "Suspect 1: Email offering $900/week for easy work, asking for bank info before an interview."
      },
      "suspect2": {
        "image": "/static/images/case004-suspect2.svg",
        "description": "Suspect 2: LinkedIn job post from a verified company page."
      },
      "suspect3": {
        "image": "/static/images/case004-suspect3.svg",
        "description": "Suspect 3: Career center email about resume workshops."
      }
    },
    "correctEvidence": [
      "too-good",
      "personal-info",
      "grammar"
    ],
    "explanation": "The fake job was too good to be true, asked for banking details early, and had poor grammar."
  },
  {
    "title": "Case 005: The Password Reset",
    "story": "Someone’s email was hacked after a password reset message.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case005-suspect1.svg",
        "description": "Suspect 1: Password reset email the user requested from the official domain."
      },
      "suspect2": {
        "image": "/static/images/case005-suspect2.svg",
        "description": "Suspect 2: Email from security@googIe-support.com asking the user to confirm their password."
      },
      "suspect3": {
        "image": "/static/images/case005-suspect3.svg",
        "description": "Suspect 3: Account settings page already open in the real app."
      }
    },
    "correctEvidence": [
      "lookalike",
      "personal-info",
      "suspicious-url"
    ],
    "explanation": "The sender used a lookalike domain and asked directly for a password."
  },
  {
    "title": "Case 006: The Fake Invoice",
    "story": "A small business owner received an invoice and accidentally paid a scammer.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case006-suspect1.svg",
        "description": "Suspect 1: Invoice from a known vendor with matching company details."
      },
      "suspect2": {
        "image": "/static/images/case006-suspect2.svg",
        "description": "Suspect 2: Receipt from a previous order."
      },
      "suspect3": {
        "image": "/static/images/case006-suspect3.svg",
        "description": "Suspect 3: Invoice from billing@pay-now-services.ru with new payment instructions."
      }
    },
    "correctEvidence": [
      "unknown-sender",
      "payment-request",
      "suspicious-url"
    ],
    "explanation": "The invoice came from an unfamiliar sender and changed payment instructions."
  },
  {
    "title": "Case 007: The Social Media Login",
    "story": "A victim lost access to their social media account.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case007-suspect1.svg",
        "description": "Suspect 1: Page says 'Instagram Verification Center' at http://insta-verify-login.com."
      },
      "suspect2": {
        "image": "/static/images/case007-suspect2.svg",
        "description": "Suspect 2: Real app notification inside the official Instagram app."
      },
      "suspect3": {
        "image": "/static/images/case007-suspect3.svg",
        "description": "Suspect 3: Friend request notification with no link."
      }
    },
    "correctEvidence": [
      "fake-login",
      "suspicious-url",
      "lookalike"
    ],
    "explanation": "The page copied Instagram branding but used a fake login domain."
  },
  {
    "title": "Case 008: The Tax Refund Scam",
    "story": "A person entered personal information after seeing a tax refund notice.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case008-suspect1.svg",
        "description": "Suspect 1: IRS information page explaining refund timelines."
      },
      "suspect2": {
        "image": "/static/images/case008-suspect2.svg",
        "description": "Suspect 2: Message saying 'You are owed $1,240. Claim now at irs-refund-fast.net.'"
      },
      "suspect3": {
        "image": "/static/images/case008-suspect3.svg",
        "description": "Suspect 3: Bank deposit notification from the user’s bank."
      }
    },
    "correctEvidence": [
      "urgent",
      "suspicious-url",
      "too-good"
    ],
    "explanation": "The scam promised fast money and used a fake IRS-style domain."
  },
  {
    "title": "Case 009: The Campus Wi-Fi Scam",
    "story": "A student’s school login was stolen after connecting to Wi-Fi.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case009-suspect1.svg",
        "description": "Suspect 1: Official campus Wi-Fi page with school domain."
      },
      "suspect2": {
        "image": "/static/images/case009-suspect2.svg",
        "description": "Suspect 2: School IT email about password safety tips."
      },
      "suspect3": {
        "image": "/static/images/case009-suspect3.svg",
        "description": "Suspect 3: Pop-up saying 'Reconnect to Campus Wi-Fi' and asking for full student login at campus-wifi-login.net."
      }
    },
    "correctEvidence": [
      "fake-login",
      "suspicious-url",
      "personal-info"
    ],
    "explanation": "The fake Wi-Fi page collected school credentials through a suspicious domain."
  },
  {
    "title": "Case 010: The Charity Scam",
    "story": "After a disaster, someone donated through a suspicious charity page.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": {
        "image": "/static/images/case010-suspect1.svg",
        "description": "Suspect 1: Charity page with emotional pressure, no organization details, and payment through gift cards."
      },
      "suspect2": {
        "image": "/static/images/case010-suspect2.svg",
        "description": "Suspect 2: Official Red Cross donation page."
      },
      "suspect3": {
        "image": "/static/images/case010-suspect3.svg",
        "description": "Suspect 3: News article listing verified donation resources."
      }
    },
    "correctEvidence": [
      "urgent",
      "payment-request",
      "unknown-sender"
    ],
    "explanation": "The scam used emotional pressure, lacked verification, and requested unusual payment."
  }
];

let currentCaseIndex = 0;

const titleText = document.getElementById("case-title");
const storyText = document.getElementById("case-story");
const detailsText = document.getElementById("details-text");
const resultText = document.getElementById("result-text");

function loadCase() {
  const currentCase = cases[currentCaseIndex];

  titleText.textContent = currentCase.title;
  storyText.textContent = currentCase.story;
  detailsText.innerHTML = "Click a suspect screen to inspect it.";
  resultText.textContent = "";

  document.getElementById("culprit-choice").value = "";

  const checkboxes = document.querySelectorAll("input[type='checkbox']");
  checkboxes.forEach(function (box) {
    box.checked = false;
  });

  // Set suspect images
  document.getElementById("suspect1").src = currentCase.suspects.suspect1.image;
  document.getElementById("suspect2").src = currentCase.suspects.suspect2.image;
  document.getElementById("suspect3").src = currentCase.suspects.suspect3.image;
}

document.getElementById("suspect1").addEventListener("click", function () {
  const suspect = cases[currentCaseIndex].suspects.suspect1;
  detailsText.innerHTML = `<img src="${suspect.image}" alt="Suspect 1" style="max-width:100%; height:auto;"><p>${suspect.description}</p>`;
});

document.getElementById("suspect2").addEventListener("click", function () {
  const suspect = cases[currentCaseIndex].suspects.suspect2;
  detailsText.innerHTML = `<img src="${suspect.image}" alt="Suspect 2" style="max-width:100%; height:auto;"><p>${suspect.description}</p>`;
});

document.getElementById("suspect3").addEventListener("click", function () {
  const suspect = cases[currentCaseIndex].suspects.suspect3;
  detailsText.innerHTML = `<img src="${suspect.image}" alt="Suspect 3" style="max-width:100%; height:auto;"><p>${suspect.description}</p>`;
});

document.getElementById("accuse-btn").onclick = function () {
  const currentCase = cases[currentCaseIndex];
  const choice = document.getElementById("culprit-choice").value;

  const selectedEvidence = [];
  const checkboxes = document.querySelectorAll("input[type='checkbox']:checked");

  checkboxes.forEach(function (box) {
    selectedEvidence.push(box.value);
  });

  if (selectedEvidence.length === 0) {
    resultText.textContent = "You must collect evidence before accusing a suspect.";
    return;
  }

  if (choice === "") {
    resultText.textContent = "Choose a suspect before solving the case.";
    return;
  }

  let evidenceFeedback = "";

  selectedEvidence.forEach(function (evidence) {
    if (currentCase.correctEvidence.includes(evidence)) {
      evidenceFeedback += `✅ ${evidence} is correct evidence. `;
    } else {
      evidenceFeedback += `❌ ${evidence} is not strong evidence for this case. `;
    }
  });

  if (choice === currentCase.culprit) {
    resultText.textContent =
      "Case solved! " +
      evidenceFeedback +
      " Explanation: " +
      currentCase.explanation;
  } else {
    resultText.textContent =
      "Wrong suspect. " +
      evidenceFeedback +
      " Review the suspects and try again.";
  }
};

document.getElementById("next-case-btn").onclick = function () {
  currentCaseIndex++;

  if (currentCaseIndex >= cases.length) {
    resultText.textContent = "You completed all 10 cases!";
    currentCaseIndex = cases.length - 1;
    return;
  }

  loadCase();
};

loadCase();