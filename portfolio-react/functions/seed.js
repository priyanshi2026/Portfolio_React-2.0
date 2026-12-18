// Run once to fill Firestore:  cd functions && npm run seed
// Needs a service account key (Firebase Console > Project settings > Service accounts)
// saved as functions/serviceAccountKey.json. It is git-ignored; never commit it.
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

initializeApp({ credential: cert(JSON.parse(readFileSync("./serviceAccountKey.json", "utf8"))) });
const db = getFirestore();

const knowledge = {
  about: ["About", "Priyanshi Tiwari is a B.Tech CSE student at Galgotias College of Engineering and Technology and a full-stack developer who also mentors in coding."],
  skills: ["Skills", "JavaScript, C/C++, Java, React.js, Node.js, Express.js, MongoDB, PostgreSQL, Tailwind CSS, Docker, Git and GitHub, OpenAI API, prompt engineering."],
  dsa: ["DSA", "She has solved more than 250 DSA questions in C++."],
  work: ["Experience", "Full Stack Developer Intern at SaaS AI Labs since June 2026 (REST APIs with Node.js, Express and MongoDB). Earlier, Frontend Developer Intern at The SocialKash from September 2025 to May 2026."],
  project: ["Projects", "Team project: a RAG-based SaaS knowledge platform using React, Express, PostgreSQL with pgvector and the OpenAI API."],
  contact: ["Contact", "Email priyanshitiwari.2026@gmail.com. LinkedIn: priyanshi-tiwari-087558327. GitHub: priyanshi2026. LeetCode: priyanshi_2026."],
};

for (const [id, [title, text]] of Object.entries(knowledge)) {
  await db.collection("knowledge").doc(id).set({ title, text });
}
console.log("Knowledge base saved.");
