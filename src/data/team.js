// Team cards ka data. Abhi placeholders hain (aapke app.js jaise) —
// asli naam / mobile / email / photo yahin bharo. `photo` = image URL ya import.
export const TEAM = [
  { id: "bpm", role: { hi: "शाखा डाकपाल", en: "Branch Postmaster" }, short: "BPM", name: { hi: "जगत देव सिंह", en: "Jagat Dev Singh" },
    mobile: "9125774611", email: "bo@example.com", photo: "/jagat-dev-singh.png" },
  { id: "abpm", role: { hi: "सहायक शाखा डाकपाल", en: "Assistant Branch Postmaster" }, short: "ABPM", name: { hi: "अनुभव मिश्रा", en: "Anubhav Mishra" },
    mobile: "9119621379", email: "anubhavm1234@gmail.com", photo: "/anubhav-mishra.jpg" },
];
export const TEAM_LABELS = {
  hi: { mobile: "मोबाइल नंबर", email: "ईमेल", hours: "कार्यालय समय" },
  en: { mobile: "Mobile number", email: "Email", hours: "Office hours" },
};
export const MOBILE_PLACEHOLDER = "+91 XXXXX XXXXX";
