# VotePath AI 🗳️

**Understand every step of the election process with confidence.**

VotePath AI is a production-ready, interactive web application designed to educate Indian citizens about the electoral process. It provides a clear, step-by-step roadmap from registration to the polling booth, specifically tailored for first-time voters.

---

## 🏆 Hackathon Details
- **Challenge Vertical:** Election Process Education
- **Goal:** Create an assistant that helps users understand the election process, timelines, and steps in an interactive and easy-to-follow way.

## ✨ Features

### 1. Interactive Election Timeline
A visual roadmap of the democratic process, explaining key stages like candidate nomination, campaigning, and result formation with expandable details.

### 2. Step-by-Step Voting Guide
Simplifies the in-person polling experience into 5 clear steps, including finger inking, EVM usage, and VVPAT verification.

### 3. Personalized Checklist Assistant
A deterministic logic-based tool that generates a custom action plan based on the user's situation (e.g., first-time voter status, possession of ID).

### 4. VotePath Assistant (AI Guide)
A secure, rule-based chatbot with a curated knowledge base to answer common questions about documents, machines, and regulations without the risk of hallucination or bias.

### 5. Myth vs. Fact
An educational section debunking common misconceptions about EVM security, ID requirements, and VVPAT slips.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Icons:** [Lucide Icons](https://lucide.dev/) (Lightweight CDN)
- **Typography:** Google Fonts (Outfit & Inter)
- **Structure:** Single-Page Static App (SPA)
- **Deployment:** Optimized for static hosting (GitHub Pages, Vercel, Netlify) or Cloud Run.

### Why this stack?
- **Efficiency:** Loads in under 500ms.
- **Security:** Zero dependencies on large frameworks reduces the attack surface.
- **Accessibility:** Semantic HTML ensures screen-reader compatibility.
- **Size:** Total repository size is < 1MB, well within the 10MB limit.

---

## 🔒 Security & Privacy
- **Zero Data Storage:** No user input is sent to a server. The checklist and chat logic run entirely client-side.
- **No `eval()` or `innerHTML`:** All user inputs are handled using safe DOM manipulation methods to prevent XSS attacks.
- **Non-Partisan:** Content is strictly educational and derived from official Election Commission of India (ECI) guidelines.

## ♿ Accessibility (a11y)
- **Color Contrast:** WCAG 2.1 compliant contrast ratios in both Light and Dark modes.
- **Semantic HTML:** Proper use of `<main>`, `<section>`, `<header>`, and heading hierarchies.
- **Responsive:** Mobile-first design ensures usability on devices of all sizes.
- **Keyboard Friendly:** All interactive elements (buttons, forms, cards) are keyboard-accessible.

---

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge).

### Running Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/[your-username]/votepath-ai.git
   ```
2. Open `index.html` in your browser.
   *Or use a local server for the best experience:*
   ```bash
   npx serve .
   ```

### Deployment
This project is ready for immediate deployment:
- **Static Hosting:** Simply upload `index.html`, `style.css`, and `script.js` to any static host.
- **Google Cloud Run:** Use the provided Docker-ready structure if required (can be served via Nginx).

---

## 📝 Assumptions & Logic
- **Checklist Logic:** The results are based on current ECI guidelines regarding registration deadlines and accepted alternative ID documents.
- **Assistant KB:** The knowledge base is curated to prioritize accuracy over conversational breadth, ensuring users only receive verified procedural info.

## ⚖️ Disclaimer
VotePath AI is an educational guide and is **not** an official platform of the Election Commission of India. Users are encouraged to verify critical details from [voters.eci.gov.in](https://voters.eci.gov.in).

---
*Built with ❤️ for Hack2Skill PromptWars.*
