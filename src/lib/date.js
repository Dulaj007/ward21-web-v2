// Written out, because browsers and Node.js do not agree on the names of the months in Sinhala
const months = {
  en: "January February March April May June July August September October November December".split(" "),
  si: "ජනවාරි පෙබරවාරි මාර්තු අප්‍රේල් මැයි ජූනි ජූලි අගෝස්තු සැප්තැම්බර් ඔක්තෝබර් නොවැම්බර් දෙසැම්බර්".split(" "),
};

/** "2025-06-11" -> "11 June 2025" in the language of the page */
export function formatDate(date, lang) {
  const [year, month, day] = date.split("-").map(Number);
  const name = months[lang][month - 1];
  return lang === "si" ? `${year} ${name} ${day}` : `${day} ${name} ${year}`;
}
