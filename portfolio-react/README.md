# Priyanshi's Portfolio (React)

An interactive React portfolio with a chat assistant.

## Run the portfolio
```
cd client
npm install
npm run dev
```
Open the link it prints. The chat box works right away with ready-made answers.
To change your content, edit `client/src/data.js`. Your photo is `client/public/photo.jpg`.

## Optional: connect the real chatbot
The rest of this file explains how to connect the chat box to Firebase and Gemini.
Then put your function URL in `client/.env` as `VITE_CHAT_URL`.

## Chatbot backend

**Built with:** React (Vite), Tailwind CSS, react-icons, Firebase Functions, Firestore, Gemini API

## How it works
1. `functions/seed.js` saves facts about you in Firestore (`knowledge` collection).
2. The React widget sends the visitor's question to the `chat` Firebase Function.
3. The function reads the facts from Firestore and asks Gemini to answer using only those facts.
4. The Gemini key stays in Firebase Secret Manager, never in the browser.

## Set up
1. Create a Firebase project, enable **Firestore**, and install the CLI: `npm i -g firebase-tools`, then `firebase login`.
2. `firebase use --add` and choose your project.
3. Get a Gemini API key from Google AI Studio, then run `firebase functions:secrets:set GEMINI_API_KEY`.
4. Copy `functions/.env.example` to `functions/.env` and set `GEMINI_MODEL` to a current model name from AI Studio.
5. Download a service account key, save it as `functions/serviceAccountKey.json`, then run `cd functions && npm install && npm run seed`. Edit `seed.js` first so the facts are accurate.
6. Deploy: `cd client && npm install && npm run build`, then from the project root `firebase deploy`.

Deploying functions needs Firebase's pay-as-you-go (Blaze) plan. Set a budget alert in Google Cloud.

## Ideas to extend
Rate limiting per visitor, saving unanswered questions, streaming replies.
