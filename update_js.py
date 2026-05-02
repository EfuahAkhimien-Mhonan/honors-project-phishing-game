import json

# The cases data as dict
cases = [
  {
    "title": "Case 001: The Scholarship Scam",
    "story": "A student entered personal information after receiving a scholarship message.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": "Suspect 1: Website URL: http://bmcc-scholarship-help.com. Message: Claim your award now! Enter your SSN before midnight.",
      "suspect2": "Suspect 2: Website URL: https://www.bmcc.cuny.edu. Message: Visit the financial aid office page for scholarship updates.",
      "suspect3": "Suspect 3: Website URL: https://studentaid.gov. Message: Federal Student Aid information and official FAFSA resources."
    },
    "correctEvidence": ["urgent", "suspicious-url", "personal-info"],
    "explanation": "The scam used urgency, a suspicious non-school URL, and asked for sensitive personal information."
  },
  {
    "title": "Case 002: The Fake Package Alert",
    "story": "Someone lost login information after clicking a package tracking link.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": "Suspect 1: Email from updates@usps.com with a normal tracking number and no login request.",
      "suspect2": "Suspect 2: Email from delivery-alert@uspstrack-help.net saying your package is blocked and asking for card payment.",
      "suspect3": "Suspect 3: Store receipt from a real purchase with no links."
    },
    "correctEvidence": ["suspicious-url", "urgent", "payment-request"],
    "explanation": "The fake delivery email used a lookalike domain, pressure language, and requested payment."
  },
  {
    "title": "Case 003: The Bank Lockout",
    "story": "A victim’s bank account was accessed after they clicked a warning message.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": "Suspect 1: Official bank homepage with https and no urgent warning.",
      "suspect2": "Suspect 2: Monthly bank statement notification with no links.",
      "suspect3": "Suspect 3: Text message saying your bank account will close unless you verify at http://secure-bank-login-alert.net."
    },
    "correctEvidence": ["urgent", "suspicious-url", "fake-login"],
    "explanation": "The scam threatened account closure and sent the victim to a fake login page."
  },
  {
    "title": "Case 004: The Job Offer Trap",
    "story": "A student received a remote job offer and later had money stolen.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": "Suspect 1: Email offering $900/week for easy work, asking for bank info before an interview.",
      "suspect2": "Suspect 2: LinkedIn job post from a verified company page.",
      "suspect3": "Suspect 3: Career center email about resume workshops."
    },
    "correctEvidence": ["too-good", "personal-info", "grammar"],
    "explanation": "The fake job was too good to be true, asked for banking details early, and had poor grammar."
  },
  {
    "title": "Case 005: The Password Reset",
    "story": "Someone’s email was hacked after a password reset message.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": "Suspect 1: Password reset email the user requested from the official domain.",
      "suspect2": "Suspect 2: Email from security@googIe-support.com asking the user to confirm their password.",
      "suspect3": "Suspect 3: Account settings page already open in the real app."
    },
    "correctEvidence": ["lookalike", "personal-info", "suspicious-url"],
    "explanation": "The sender used a lookalike domain and asked directly for a password."
  },
  {
    "title": "Case 006: The Fake Invoice",
    "story": "A small business owner received an invoice and accidentally paid a scammer.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": "Suspect 1: Invoice from a known vendor with matching company details.",
      "suspect2": "Suspect 2: Receipt from a previous order.",
      "suspect3": "Suspect 3: Invoice from billing@pay-now-services.ru with new payment instructions."
    },
    "correctEvidence": ["unknown-sender", "payment-request", "suspicious-url"],
    "explanation": "The invoice came from an unfamiliar sender and changed payment instructions."
  },
  {
    "title": "Case 007: The Social Media Login",
    "story": "A victim lost access to their social media account.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": "Suspect 1: Page says 'Instagram Verification Center' at http://insta-verify-login.com.",
      "suspect2": "Suspect 2: Real app notification inside the official Instagram app.",
      "suspect3": "Suspect 3: Friend request notification with no link."
    },
    "correctEvidence": ["fake-login", "suspicious-url", "lookalike"],
    "explanation": "The page copied Instagram branding but used a fake login domain."
  },
  {
    "title": "Case 008: The Tax Refund Scam",
    "story": "A person entered personal information after seeing a tax refund notice.",
    "culprit": "suspect2",
    "suspects": {
      "suspect1": "Suspect 1: IRS information page explaining refund timelines.",
      "suspect2": "Suspect 2: Message saying 'You are owed $1,240. Claim now at irs-refund-fast.net.'",
      "suspect3": "Suspect 3: Bank deposit notification from the user’s bank."
    },
    "correctEvidence": ["urgent", "suspicious-url", "too-good"],
    "explanation": "The scam promised fast money and used a fake IRS-style domain."
  },
  {
    "title": "Case 009: The Campus Wi-Fi Scam",
    "story": "A student’s school login was stolen after connecting to Wi-Fi.",
    "culprit": "suspect3",
    "suspects": {
      "suspect1": "Suspect 1: Official campus Wi-Fi page with school domain.",
      "suspect2": "Suspect 2: School IT email about password safety tips.",
      "suspect3": "Suspect 3: Pop-up saying 'Reconnect to Campus Wi-Fi' and asking for full student login at campus-wifi-login.net."
    },
    "correctEvidence": ["fake-login", "suspicious-url", "personal-info"],
    "explanation": "The fake Wi-Fi page collected school credentials through a suspicious domain."
  },
  {
    "title": "Case 010: The Charity Scam",
    "story": "After a disaster, someone donated through a suspicious charity page.",
    "culprit": "suspect1",
    "suspects": {
      "suspect1": "Suspect 1: Charity page with emotional pressure, no organization details, and payment through gift cards.",
      "suspect2": "Suspect 2: Official Red Cross donation page.",
      "suspect3": "Suspect 3: News article listing verified donation resources."
    },
    "correctEvidence": ["urgent", "payment-request", "unknown-sender"],
    "explanation": "The scam used emotional pressure, lacked verification, and requested unusual payment."
  }
]

# Update suspects to objects with image and description
for i, case in enumerate(cases, 1):
    case_num = f"case{i:03d}"
    for suspect in ["suspect1", "suspect2", "suspect3"]:
        desc = case["suspects"][suspect]
        image = f"/static/images/{case_num}-{suspect}.svg"
        case["suspects"][suspect] = {"image": image, "description": desc}

# Output the updated cases as JS
print("const cases = " + json.dumps(cases, indent=2) + ";")