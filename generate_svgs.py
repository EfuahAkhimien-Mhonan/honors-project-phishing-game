import os

# Define colors
phishing_color = "#FF0000"
legit_color1 = "#00FF00"
legit_color2 = "#0000FF"

# Texts for each suspect based on case
texts = {
    "case001": {
        "suspect1": "Phishing Scholarship Scam",
        "suspect2": "Legitimate BMCC Page",
        "suspect3": "Official Student Aid"
    },
    "case002": {
        "suspect1": "Legitimate USPS Email",
        "suspect2": "Phishing Fake Package",
        "suspect3": "Real Store Receipt"
    },
    "case003": {
        "suspect1": "Official Bank Homepage",
        "suspect2": "Monthly Bank Statement",
        "suspect3": "Phishing Bank Lockout SMS"
    },
    "case004": {
        "suspect1": "Phishing Fake Job Offer",
        "suspect2": "Legitimate LinkedIn Post",
        "suspect3": "Career Center Email"
    },
    "case005": {
        "suspect1": "Legitimate Password Reset",
        "suspect2": "Phishing Fake Reset Email",
        "suspect3": "Account Settings Page"
    },
    "case006": {
        "suspect1": "Legitimate Vendor Invoice",
        "suspect2": "Receipt from Order",
        "suspect3": "Phishing Fake Invoice"
    },
    "case007": {
        "suspect1": "Phishing Fake Instagram Login",
        "suspect2": "Real Instagram Notification",
        "suspect3": "Friend Request Notification"
    },
    "case008": {
        "suspect1": "Official IRS Page",
        "suspect2": "Phishing Fake Tax Refund",
        "suspect3": "Bank Deposit Notification"
    },
    "case009": {
        "suspect1": "Official Campus Wi-Fi",
        "suspect2": "School IT Email",
        "suspect3": "Phishing Fake Wi-Fi Login"
    },
    "case010": {
        "suspect1": "Phishing Fake Charity Page",
        "suspect2": "Official Red Cross Page",
        "suspect3": "News Article Resources"
    }
}

# Culprits
culprits = {
    "case001": "suspect1",
    "case002": "suspect2",
    "case003": "suspect3",
    "case004": "suspect1",
    "case005": "suspect2",
    "case006": "suspect3",
    "case007": "suspect1",
    "case008": "suspect2",
    "case009": "suspect3",
    "case010": "suspect1"
}

for case in texts:
    for suspect in ["suspect1", "suspect2", "suspect3"]:
        if suspect == culprits[case]:
            color = phishing_color
            text_color = "white"
        elif suspect == "suspect1":
            color = legit_color1
            text_color = "black"
        else:
            color = legit_color2
            text_color = "white"
        
        svg_content = f'''<svg width="200" height="150" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="150" fill="{color}"/>
  <text x="100" y="80" font-family="Arial" font-size="14" fill="{text_color}" text-anchor="middle">{texts[case][suspect]}</text>
</svg>'''
        
        filename = f"/Users/efuahakhimien/plenty of phish, but which?/static/images/{case}-{suspect}.svg"
        with open(filename, "w") as f:
            f.write(svg_content)

print("SVGs generated")