const cases = [
  {
    title: "Case 001: The Scholarship Scam",
    story: "A student entered personal information after receiving a scholarship message.",
    culprit: "suspect1",
    hint: "Look closely at the URL, the urgency, and whether the page asks for sensitive personal information.",
    correctEvidence: ["urgent", "suspicious-url", "personal-info"],
    explanation: "The scam used urgency, a suspicious non-school URL, and asked for sensitive personal information.",
    suspects: {
      suspect1: {
        image: "/static/images/case1_suspect1.png",
        description: "Website URL: http://bmcc-scholarship-help.com. Message: Claim your award now! Enter your SSN before midnight."
      },
      suspect2: {
        image: "/static/images/case1_suspect2.png",
        description: "Website URL: https://www.bmcc.cuny.edu. Message: Visit the financial aid office page for scholarship updates."
      },
      suspect3: {
        image: "/static/images/case1_suspect3.png",
        description: "Website URL: https://studentaid.gov. Message: Federal Student Aid information and official FAFSA resources."
      }
    }
  },

  {
    title: "Case 002: The Fake Package Alert",
    story: "Someone lost login information after clicking a fake package tracking link.",
    culprit: "suspect2",
    hint: "Check whether the message asks for payment or uses a strange delivery-related domain.",
    correctEvidence: ["suspicious-url", "urgent", "payment-request", "lookalike"],
    explanation: "The fake delivery email used a lookalike delivery domain, urgency, a suspicious URL, and a payment request.",
    suspects: {
      suspect1: {
        image: "/static/images/case2_suspect1.png",
        description: "Email from updates@usps.com with a normal tracking number and no login request."
      },
      suspect2: {
        image: "/static/images/case2_suspect2.png",
        description: "Email from delivery-alert@uspstrack-help.net saying your package is blocked and asking for card payment."
      },
      suspect3: {
        image: "/static/images/case2_suspect3.png",
        description: "Store receipt from a real purchase with no links."
      }
    }
  },

  {
    title: "Case 003: The Bank Lockout",
    story: "A victim’s bank account was accessed after they clicked a warning message.",
    culprit: "suspect3",
    hint: "Look for fear-based language and a fake banking link.",
    correctEvidence: ["urgent", "suspicious-url", "fake-login"],
    explanation: "The scam threatened account closure and redirected the victim to a fake login page.",
    suspects: {
      suspect1: {
        image: "/static/images/case3_suspect1.png",
        description: "Official bank homepage with https and no urgent warning."
      },
      suspect2: {
        image: "/static/images/case3_suspect2.png",
        description: "Monthly bank statement notification with no links."
      },
      suspect3: {
        image: "/static/images/case3_suspect3.png",
        description: "Text message saying your bank account will close unless you verify at http://secure-bank-login-alert.net."
      }
    }
  },

  {
    title: "Case 004: The Job Offer Trap",
    story: "A student received a remote job offer and later had money stolen.",
    culprit: "suspect1",
    hint: "Be suspicious of easy money offers that ask for banking information before an interview.",
    correctEvidence: ["too-good", "personal-info", "grammar"],
    explanation: "The fake job promised unrealistic pay, asked for personal information too early, and used poor grammar.",
    suspects: {
      suspect1: {
        image: "/static/images/case4_suspect1.png",
        description: "Email offering $900/week for easy work, asking for bank info before an interview."
      },
      suspect2: {
        image: "/static/images/case4_suspect2.png",
        description: "LinkedIn job post from a verified company page."
      },
      suspect3: {
        image: "/static/images/case4_suspect3.png",
        description: "Career center email about resume workshops."
      }
    }
  },

  {
    title: "Case 005: The Password Reset Scam",
    story: "Someone’s email account was compromised after a fake password reset message.",
    culprit: "suspect2",
    hint: "Look for a lookalike domain and direct password requests.",
    correctEvidence: ["lookalike", "personal-info", "suspicious-url", "urgent"],
    explanation: "The attacker used a lookalike domain, urgency, and directly requested the victim’s password.",
    suspects: {
      suspect1: {
        image: "/static/images/case5_suspect1.png",
        description: "Password reset email the user requested from the official domain."
      },
      suspect2: {
        image: "/static/images/case5_suspect2.png",
        description: "Email from security@googIe-support.com asking the user to confirm their password."
      },
      suspect3: {
        image: "/static/images/case5_suspect3.png",
        description: "Account settings page already open in the real app."
      }
    }
  },

  {
    title: "Case 006: The Fake Invoice",
    story: "A business owner accidentally paid a fake invoice from a scammer.",
    culprit: "suspect3",
    hint: "Check whether payment instructions changed unexpectedly and whether the sender looks legitimate.",
    correctEvidence: ["unknown-sender", "payment-request", "suspicious-url", "urgent"],
    explanation: "The fake invoice came from an unfamiliar sender, used urgency, and attempted to redirect payment.",
    suspects: {
      suspect1: {
        image: "/static/images/case6_suspect1.png",
        description: "Invoice from a known vendor with matching company details."
      },
      suspect2: {
        image: "/static/images/case6_suspect2.png",
        description: "Receipt from a previous order."
      },
      suspect3: {
        image: "/static/images/case6_suspect3.png",
        description: "Invoice from billing@pay-now-services.ru with new payment instructions."
      }
    }
  },

  {
    title: "Case 007: The Social Media Login Scam",
    story: "A victim lost access to their social media account after entering login credentials.",
    culprit: "suspect1",
    hint: "Look carefully at the website URL and branding inconsistencies.",
    correctEvidence: ["fake-login", "suspicious-url", "lookalike"],
    explanation: "The phishing page copied Instagram branding but used a fake login domain.",
    suspects: {
      suspect1: {
        image: "/static/images/case7_suspect1.png",
        description: "Page says 'Instagram Verification Center' at http://insta-verify-login.com."
      },
      suspect2: {
        image: "/static/images/case7_suspect2.png",
        description: "Real app notification inside the official Instagram app."
      },
      suspect3: {
        image: "/static/images/case7_suspect3.png",
        description: "Friend request notification with no link."
      }
    }
  },

  {
    title: "Case 008: The Tax Refund Scam",
    story: "A person entered sensitive information after receiving a fake tax refund notice.",
    culprit: "suspect2",
    hint: "Watch for fake refund promises and suspicious IRS-style domains.",
    correctEvidence: ["urgent", "suspicious-url", "too-good"],
    explanation: "The scam used urgency, fake refund promises, and a suspicious IRS-style domain.",
    suspects: {
      suspect1: {
        image: "/static/images/case8_suspect1.png",
        description: "IRS information page explaining refund timelines."
      },
      suspect2: {
        image: "/static/images/case8_suspect2.png",
        description: "Message saying 'You are owed $1,240. Claim now at irs-refund-fast.net.'"
      },
      suspect3: {
        image: "/static/images/case8_suspect3.png",
        description: "Bank deposit notification from the user’s bank."
      }
    }
  },

  {
    title: "Case 009: The Campus Wi-Fi Scam",
    story: "A student’s school credentials were stolen after connecting to fake campus Wi-Fi.",
    culprit: "suspect3",
    hint: "A real campus login should use an official school domain.",
    correctEvidence: ["fake-login", "suspicious-url", "personal-info"],
    explanation: "The fake Wi-Fi page collected school credentials through a suspicious login portal.",
    suspects: {
      suspect1: {
        image: "/static/images/case9_suspect1.png",
        description: "Official campus Wi-Fi page with school domain."
      },
      suspect2: {
        image: "/static/images/case9_suspect2.png",
        description: "School IT email about password safety tips."
      },
      suspect3: {
        image: "/static/images/case9_suspect3.png",
        description: "Pop-up saying 'Reconnect to Campus Wi-Fi' and asking for full student login at campus-wifi-login.net."
      }
    }
  },

  {
    title: "Case 010: The Charity Scam",
    story: "After a disaster, someone donated money through a suspicious charity website.",
    culprit: "suspect1",
    hint: "Look for emotional pressure, missing verification, and unusual payment requests.",
    correctEvidence: ["urgent", "payment-request", "unknown-sender", "suspicious-url"],
    explanation: "The scam used emotional urgency, suspicious payment methods, and lacked proper verification.",
    suspects: {
      suspect1: {
        image: "/static/images/case10_suspect1.png",
        description: "Charity page with emotional pressure, no organization details, and payment through gift cards."
      },
      suspect2: {
        image: "/static/images/case10_suspect2.png",
        description: "Official Red Cross donation page."
      },
      suspect3: {
        image: "/static/images/case10_suspect3.png",
        description: "News article listing verified donation resources."
      }
    }
  }
];