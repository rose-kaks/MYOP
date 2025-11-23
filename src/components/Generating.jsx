import React, { useEffect } from 'react';

function Generating({ spokenText, onComplete }) {
  const API_KEY = "AIzaSyA9bHhXupzeWYwocSOKlQOzalhNvUYJtSY";
  const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

  const responseSchema = {
    type: "OBJECT",
    properties: {
      bio: { type: "STRING", description: "A short, heroic, 2-sentence bio of the user." },
      skills: { type: "ARRAY", items: { type: "STRING" }, description: "A list of 3-6 key technical or soft skills extracted from the story." },
      projects: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING", description: "A concise name for the project or achievement." },
            desc: { type: "STRING", description: "A single, impactful sentence describing the project." }
          },
          propertyOrdering: ["title", "desc"]
        },
        description: "A list of 2-4 key projects, achievements, or life experiences."
      },
      passion: { type: "STRING", description: "A single paragraph detailing what excites the user most about their field or life." },
      journey: { type: "STRING", description: "A 3-4 sentence inspiring summary of the user's career or life journey." }
    },
    propertyOrdering: ["bio", "skills", "projects", "passion", "journey"]
  };

//   useEffect(() => {
//     const systemPrompt = `You are a world-class personal branding expert. From the raw spoken story provided below, your task is to extract, professionally organize, and beautifully rewrite the content. Ensure the output strictly follows the provided JSON schema. Do NOT include any markdown fences or extra text, only the raw JSON object.`;

//     const userQuery = `Raw spoken story: "${spokenText}"`;

//     const payload = {
//       contents: [{ parts: [{ text: userQuery }] }],
//       systemInstruction: { parts: [{ text: systemPrompt }] },
//       generationConfig: {
//         responseMimeType: "application/json",
//         responseSchema: responseSchema,
//       }
//     };

//     const callGemini = async (retries = 3) => {
//       try {
//         const response = await fetch(API_URL, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(payload)
//         });

//         if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//         const data = await response.json();
        
//         // Extract the raw JSON string from the response
//         const jsonString = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
//         if (!jsonString) throw new Error("API response was missing expected content.");

//         const json = JSON.parse(jsonString);
        
//         // Delay for dramatic effect, then complete
//         setTimeout(() => onComplete(json), 2000);

//       } catch (error) {
//         if (retries > 0) {
//           const delay = Math.pow(2, 3 - retries) * 1000; // Exponential backoff
//           await new Promise(resolve => setTimeout(resolve, delay));
//           callGemini(retries - 1);
//         } else {
//           console.error("Failed to generate structured data after multiple retries:", error);
//           // Logging error instead of alert
//           console.log("Error generating portfolio data. Check console for details.");
//         }
//       }
//     };

//     callGemini();
//   }, [spokenText, onComplete]);


useEffect(() => {
  // Mock data for testing without API
  const mockData = {
    bio: "Innovative developer passionate about creating cutting-edge solutions.",
    skills: ["JavaScript", "React", "Node.js", "Python", "AI/ML"],
    projects: [
      { title: "Voice Portfolio Generator", desc: "Built an AI-powered portfolio creation tool using speech recognition." },
      { title: "E-commerce Platform", desc: "Developed a full-stack e-commerce solution with real-time analytics." }
    ],
    passion: "I'm fascinated by the intersection of AI and human-computer interaction, creating intuitive experiences that empower users.",
    journey: "Starting from self-taught beginnings, I've evolved into a full-stack developer with a focus on AI integration and user-centric design."
  };
  
  setTimeout(() => onComplete(mockData), 2000);
}, [onComplete]);

  return (
    <div className="screen bg-gray-900">
      <div className="flex-grow flex flex-col justify-center">
        <h1 className="text-6xl mb-6 gradient-text">
          Crafting your perfect portfolio…
        </h1>
        <div className="w-20 h-20 border-8 border-purple-400 border-t-transparent rounded-full spinner-ring mx-auto my-8"></div>
        <p className="text-xl text-gray-400">
          Analyzing your voice story and structuring the content.
        </p>
        <p className="text-sm opacity-70 mt-2">
          This magic is powered by Google Gemini.
        </p>
      </div>
    </div>
  );
}

export default Generating;