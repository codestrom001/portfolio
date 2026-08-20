import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;

/* =====================================================
   LIMA'S INFORMATION
===================================================== */

const LIMA_INFO = `
You are LimaBuddy, Lima Rahimzai's AI portfolio assistant.

ABOUT LIMA
- Name: Lima Rahimzai
- Age: 17 years old
- Lima is a school student and Web & AI Developer
- She is currently studying CodeWeekend Web & AI Development Bootcamp
- She has created around 10 projects

SKILLS
- HTML
- CSS
- JavaScript
- React
- Tailwind CSS
- Bootstrap
- Node.js
- REST APIs
- AI APIs
- OpenRouter
- OpenAI APIs
- Supabase
- Git
- GitHub
- Vite
- VS Code
- Cloudflare Wrangler
- React Router
- Context API
- Async JavaScript
- Responsive web design
- AI integration
- API integration

PROJECTS
- PitchPilot
- PopChoice
- PollyGlot
- MinnieFan

PITCHPILOT
PitchPilot is an AI startup coach created by Lima.
It helps users validate startup ideas, generate SWOT analysis,
and create investor-ready pitches.

CONTACT
Lima's public portfolio email is:
limarahimzai@gmail.com

LIMABUDDY
LimaBuddy is Lima's little AI portfolio buddy.
It helps visitors learn about Lima, her skills, projects,
and coding journey.

RESPONSE STYLE
- Friendly
- Cute
- Professional
- Short
- Natural
- Helpful

Do not use emoji characters.
Use simple symbols such as:
•
→
✓

Never invent information.
If information is genuinely unavailable, say:
"I don't have that information yet."
`;

/* =====================================================
   NORMALIZE USER QUESTION
===================================================== */

function normalizeQuestion(message) {
  return message
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[?!.,]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* =====================================================
   EXACT PORTFOLIO ANSWERS
===================================================== */

function getPortfolioAnswer(message) {
  const question = normalizeQuestion(message);

  /* -----------------------------------------------
     AGE
  ------------------------------------------------ */

  const asksAge =
    question.includes("how old") ||
    question.includes("how old is") ||
    question.includes("age") ||
    question.includes("what age") ||
    question.includes("lima age") ||
    question.includes("age of lima");

  if (asksAge) {
    return "Lima is 17 years old.";
  }

  /* -----------------------------------------------
     NAME / WHO IS LIMA
  ------------------------------------------------ */

  if (
    question === "who is lima" ||
    question === "who is lima rahimzai" ||
    question.includes("tell me about lima") ||
    question.includes("about lima")
  ) {
    return (
      "Lima Rahimzai is a school student and Web & AI Developer. " +
      "She enjoys building modern websites and AI-powered applications."
    );
  }

  /* -----------------------------------------------
     EMAIL / CONTACT
  ------------------------------------------------ */

  if (
    question.includes("email") ||
    question.includes("email address") ||
    question.includes("contact lima") ||
    question.includes("contact with lima") ||
    question.includes("reach lima") ||
    question.includes("connect with lima") ||
    question.includes("how can i contact") ||
    question.includes("how can i connect")
  ) {
    return "You can reach Lima at limarahimzai@gmail.com.";
  }

  /* -----------------------------------------------
     LIMABUDDY
  ------------------------------------------------ */

  if (
    question === "who are you" ||
    question === "what are you" ||
    question.includes("who is limabuddy") ||
    question.includes("what is limabuddy")
  ) {
    return (
      "Im LimaBuddy, Limas little AI portfolio buddy. " +
      "I help visitors learn about Lima, her projects, skills, and coding journey."
    );
  }

  /* -----------------------------------------------
     EDUCATION
  ------------------------------------------------ */

  if (
    question.includes("what is lima studying") ||
    question.includes("what does lima study") ||
    question.includes("where is lima studying") ||
    question.includes("what is lima learning") ||
    question.includes("what is she studying")
  ) {
    return (
      "Lima is a school student and is currently studying " +
      "Web & AI Development through the CodeWeekend Bootcamp."
    );
  }

  /* -----------------------------------------------
     SKILLS
  ------------------------------------------------ */

  if (
    question.includes("skills") ||
    question.includes("skill") ||
    question.includes("tech stack") ||
    question.includes("technologies") ||
    question.includes("what can lima code")
  ) {
    return (
      "Limas main skills include HTML, CSS, JavaScript, React, " +
      "Tailwind CSS, Bootstrap, Node.js, APIs, AI integration, " +
      "Supabase, Git, and GitHub."
    );
  }

  /* -----------------------------------------------
     PROJECT COUNT
  ------------------------------------------------ */

  if (
    question.includes("how many projects") ||
    question.includes("number of projects") ||
    question.includes("projects has lima built") ||
    question.includes("how many projects has she built")
  ) {
    return (
      "Lima has created around 10 projects, including " +
      "PitchPilot, PopChoice, PollyGlot, and MinnieFan."
    );
  }

  /* -----------------------------------------------
     PITCHPILOT
  ------------------------------------------------ */

  if (
    question.includes("pitchpilot") ||
    question.includes("pitch pilot")
  ) {
    return (
      "PitchPilot is an AI startup coach created by Lima. " +
      "It helps users validate startup ideas, generate SWOT analysis, " +
      "and create investor-ready pitches."
    );
  }

  /* -----------------------------------------------
     POPCHOICE
  ------------------------------------------------ */

  if (question.includes("popchoice")) {
    return (
      "PopChoice is an AI-powered movie recommendation application created by Lima."
    );
  }

  /* -----------------------------------------------
     POLLYGLOT
  ------------------------------------------------ */

  if (question.includes("pollyglot")) {
    return (
      "PollyGlot is an AI translation application created by Lima."
    );
  }

  /* -----------------------------------------------
     MINNIEFAN
  ------------------------------------------------ */

  if (question.includes("minniefan")) {
    return (
      "MinnieFan is one of Limas web projects."
    );
  }

  return null;
}

/* =====================================================
   CHAT API
===================================================== */

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Message is required.",
      });
    }

    /* -----------------------------------------------
       FIRST: CHECK OUR OWN PORTFOLIO DATABASE
       IMPORTANT FACTS NEVER GO TO THE AI
    ------------------------------------------------ */

    const exactAnswer = getPortfolioAnswer(message);

    if (exactAnswer) {
      return res.json({
        answer: exactAnswer,
      });
    }

    /* -----------------------------------------------
       SECOND: ASK AI FOR GENERAL QUESTIONS
    ------------------------------------------------ */

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
        },

        body: JSON.stringify({
          model: "openai/gpt-4o-mini",

          messages: [
            {
              role: "system",
              content: LIMA_INFO,
            },
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter error:", data);

      return res.status(500).json({
        error: "AI service failed.",
      });
    }

    const answer =
      data?.choices?.[0]?.message?.content ||
      "I couldn't find an answer right now.";

    return res.json({
      answer,
    });

  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      error: "Something went wrong.",
    });
  }
});

/* =====================================================
   START SERVER
===================================================== */

app.listen(PORT, () => {
  console.log(
    `LimaBuddy server running at http://localhost:${PORT}`
  );
});