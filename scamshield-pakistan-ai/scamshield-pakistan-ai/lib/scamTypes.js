// Central list of scam categories ScamShield recognizes.
// Used by: the AI prompt (so the model's labels match our UI),
// the Education tab, and the Trends dashboard.

export const SCAM_CATEGORIES = [
  {
    id: "bank_sms",
    label: { en: "Fake Bank / Easypaisa / JazzCash SMS", ur: "Jaali Bank / Easypaisa / JazzCash SMS" },
    seedCount: 41,
    redFlags: {
      en: [
        "Urgent tone: 'your account will be blocked in 24 hours'",
        "Asks you to click a link to 'verify' or 'update' your account",
        "Sender ID looks like the bank but the link domain doesn't match",
        "Asks for CNIC, card number, OTP or PIN over SMS or call",
      ],
      ur: [
        "Jaldi wala tone: 'aapka account 24 ghante mein band ho jayega'",
        "Account 'verify' ya 'update' karne ke liye link pe click karwaya jata hai",
        "Sender bank jaisa lagta hai lekin link ka domain match nahi karta",
        "CNIC, card number, OTP ya PIN SMS/call par manga jata hai",
      ],
    },
  },
  {
    id: "courier",
    label: { en: "Fake Parcel / Courier Link", ur: "Jaali Parcel / Courier Link" },
    seedCount: 27,
    redFlags: {
      en: [
        "You didn't order anything but a 'parcel is held at customs'",
        "Small 'customs fee' or 'redelivery fee' demanded via link",
        "Courier name (TCS, Leopards, Trax) spelled slightly wrong",
        "Link goes to a random domain, not the courier's real site",
      ],
      ur: [
        "Aapne kuch order nahi kiya lekin 'parcel customs mein ruka hai' bola jata hai",
        "Chhoti si 'customs fee' ya 'dobara delivery fee' link se mangi jati hai",
        "Courier ka naam (TCS, Leopards, Trax) thora ghalat likha hota hai",
        "Link kisi random domain pe jata hai, courier ki asli site pe nahi",
      ],
    },
  },
  {
    id: "job_offer",
    label: { en: "Fake Job Offer", ur: "Jaali Job Offer" },
    seedCount: 19,
    redFlags: {
      en: [
        "High salary for very little work, no interview needed",
        "Asks for 'registration fee' or 'training fee' upfront",
        "Contact only on WhatsApp, no company email or office address",
        "Vague job title like 'online task worker' or 'data entry agent'",
      ],
      ur: [
        "Bohat kam kaam pe bohat zyada salary, koi interview nahi",
        "'Registration fee' ya 'training fee' pehle se mangi jati hai",
        "Sirf WhatsApp pe contact, koi company email ya office address nahi",
        "Job title vague hota hai jaise 'online task worker' ya 'data entry agent'",
      ],
    },
  },
  {
    id: "prize_lottery",
    label: { en: "Prize / Lottery Scam", ur: "Inaam / Lottery Scam" },
    seedCount: 23,
    redFlags: {
      en: [
        "You won a prize/lottery/SIM competition you never entered",
        "Asks you to pay a 'processing' or 'tax' fee to release the prize",
        "Uses a well-known brand name (e.g. a telecom or bank) without official channels",
        "Creates urgency: 'claim within 2 hours or prize is forfeited'",
      ],
      ur: [
        "Aapne kisi lottery/prize/SIM competition mein hissa nahi liya phir bhi 'jeet gaye' bola jata hai",
        "Inaam release karne ke liye 'processing' ya 'tax' fee mangi jati hai",
        "Kisi jaani-mani company (telecom/bank) ka naam istemal hota hai bina official channel ke",
        "Jaldi machai jati hai: '2 ghante mein claim karo warna inaam khatam'",
      ],
    },
  },
  {
    id: "otp_phishing",
    label: { en: "OTP / SIM-Swap Phishing Call", ur: "OTP / SIM-Swap Phishing Call" },
    seedCount: 15,
    redFlags: {
      en: [
        "Caller claims to be from your bank/telecom and asks for the OTP you just received",
        "Caller creates panic: 'your SIM will be blocked, give us the code now'",
        "Real banks and telecoms never ask you to read out an OTP over a call",
      ],
      ur: [
        "Caller bank/telecom se hone ka dawa karta hai aur abhi aaya hua OTP manga jata hai",
        "Panic banaya jata hai: 'aapki SIM band ho jayegi, code batao abhi'",
        "Asli bank/telecom kabhi call par OTP nahi manghte",
      ],
    },
  },
  {
    id: "investment_romance",
    label: { en: "Investment / Romance / Crypto Scam", ur: "Investment / Romance / Crypto Scam" },
    seedCount: 11,
    redFlags: {
      en: [
        "Promises guaranteed high returns in days with 'zero risk'",
        "A new online 'friend' or partner quickly asks for money or investment",
        "Pressure to move the conversation off-platform, then to a payment app",
      ],
      ur: [
        "Kuch dinon mein guaranteed bara munafa, 'zero risk' ka wada",
        "Online naya 'dost' ya partner jaldi paise ya investment mangta hai",
        "Baat ko platform se hata kar seedha payment app pe le jane ka dabao",
      ],
    },
  },
  {
    id: "other",
    label: { en: "Other / Emerging Scam Pattern", ur: "Doosri / Nayi Scam Pattern" },
    seedCount: 8,
    redFlags: {
      en: [
        "Doesn't fit a known pattern exactly, but shares urgency, links, or payment requests",
      ],
      ur: [
        "Kisi jani-pehchani pattern mein poori tarah fit nahi hota, lekin jaldi, link ya payment ki mang shamil hai",
      ],
    },
  },
];

export function getCategoryById(id) {
  return SCAM_CATEGORIES.find((c) => c.id === id) || SCAM_CATEGORIES[SCAM_CATEGORIES.length - 1];
}
