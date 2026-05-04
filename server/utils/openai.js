import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// ✅ OpenRouter Setup (FINAL WORKING)
export const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173",
    "X-Title": "SmartResume App",
  },
});

// ✅ Simple Response (Customize Resume)
export const getOpenAIResponse = async (prompt) => {
  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini", // 🔥 FIXED MODEL
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant. Always reply clearly and concisely.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("❌ OpenAI Error:", error.response?.data || error.message);
    throw new Error("❌ Failed to get OpenAI response.");
  }
};

// ✅ NEW: Section-wise Resume Analysis vs Job Description
export const getSectionWiseReview = async (resumeText, jdText) => {
  const prompt = `
You are an expert resume analyst. Analyze the resume SECTION-BY-SECTION against the job description.

Extract these sections from resume: Summary/Objective, Skills, Experience/Work History, Education, Projects/Certifications.

Return ONLY valid JSON:

{
  "overallScore": number (0-10),
  "summary": "Overall fit summary (1-2 sentences)",
  "sections": [
    {
      "name": "Summary",
      "score": number (0-10),
      "match": number (0-100),
      "feedback": "1-sentence feedback vs JD"
    },
    {
      "name": "Skills", 
      "score": number (0-10),
      "match": number (0-100),
      "feedback": "1-sentence feedback vs JD"
    },
    {
      "name": "Experience",
      "score": number (0-10), 
      "match": number (0-100),
      "feedback": "1-sentence feedback vs JD"
    },
    {
      "name": "Education",
      "score": number (0-10),
      "match": number (0-100),
      "feedback": "1-sentence feedback vs JD"
    },
    {
      "name": "Projects",
      "score": number (0-10),
      "match": number (0-100),
      "feedback": "1-sentence feedback vs JD"
    }
  ]
}

RESUME TEXT:
${resumeText}

JOB DESCRIPTION:
${jdText}

IMPORTANT: If section missing in resume, score 2/10, match 20%, feedback "Missing - add relevant content from JD".
`;

  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Return ONLY valid JSON. No explanations. Use exact structure.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 1200,
    });

    let result = response.choices[0].message.content.trim();
    console.log("🧠 Section-wise AI Response:\n", result);

    // Extract JSON
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) result = jsonMatch[0];

    return JSON.parse(result);

  } catch (error) {
    console.error("❌ Section-wise AI error:", error);
    return {
      overallScore: 0,
      summary: "Analysis failed",
      sections: []
    };
  }
};

// ✅ NEW: Skill Gaps + Video Recommendations
export const getSkillGapsAndVideos = async (resumeText, jdText) => {
  const prompt = `
Extract 3-5 KEY SKILLS/TOPICS from JOB DESCRIPTION that are missing or weak in RESUME.

For each gap, suggest 1 YouTube "one-shot" or preparation video (title + search URL).

Return ONLY JSON:
{
  "skillGaps": [
    {
      "skill": "React.js",
      "gap": "Missing practical projects",
      "video": {
        "title": "React One-Shot for Interviews | CodeWithHarry",
        "url": "https://www.youtube.com/results?search_query=React+One+Shot+CodeWithHarry"
      }
    }
  ],
  "overallGaps": "1-sentence summary of top gaps"
}

RESUME: ${resumeText}
JD: ${jdText}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        { role: "system", content: "Return ONLY valid JSON. Use exact structure. Video URLs as YouTube search links." },
        { role: "user", content: prompt }
      ],
      temperature: 0.5,
      max_tokens: 800,
    });

    let result = response.choices[0].message.content.trim();
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) result = jsonMatch[0];
    return JSON.parse(result);
  } catch (error) {
    console.error("❌ Skill Gaps error:", error);
    return { skillGaps: [], overallGaps: "Analysis failed" };
  }
};

// ✅ NEW: Achievement Suggestions
export const getAchievementSuggestions = async (jdText) => {
  const prompt = `
From JOB DESCRIPTION, suggest 3-5 quantifiable achievements candidates should add.

Return ONLY JSON:
{
  "achievements": [
    "Increased user engagement by 40% through A/B testing (React)",
    "Built scalable API handling 10K+ requests/day (Node.js)"
  ]
}

JD: ${jdText}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        { role: "system", content: "Return ONLY valid JSON array of achievements. Make them quantifiable and relevant." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 400,
    });

    let result = response.choices[0].message.content.trim();
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) result = jsonMatch[0];
    return JSON.parse(result);
  } catch (error) {
    console.error("❌ Achievements error:", error);
    return { achievements: [] };
  }
};

// ✅ Resume Analysis (JSON Output) - OLD
export const getAIReview = async (resumeText) => {
  const prompt = `
You are a professional resume reviewer.

Analyze the resume and return ONLY valid JSON.

{
  "score": number (0-10),
  "summary": "Short summary",
  "pros": ["Good points"],
  "cons": ["Weak points"],
  "suggestions": ["Improvements"]
}

Resume:
${resumeText}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini", 
      messages: [
        {
          role: "system",
          content: "Return ONLY valid JSON. No extra text.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
      max_tokens: 800,
    });

    let result = response.choices[0].message.content.trim();

    console.log("🧠 Raw AI Response:\n", result);

    // 🔥 JSON extract fix
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      result = jsonMatch[0];
    }

    return JSON.parse(result);

  } catch (error) {
    console.error("❌ AI Review error:", error.response?.data || error.message);

    return {
      score: 0,
      summary: "❌ AI review failed.",
      pros: [],
      cons: [],
      suggestions: [],
    };
  }
};

