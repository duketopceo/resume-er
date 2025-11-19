
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Profile, GeneratedResume } from "../types";

const apiKey = process.env.API_KEY || '';

const getAI = () => new GoogleGenAI({ apiKey });

// Helper to clean code blocks if the model returns markdown
const cleanText = (text: string) => {
  return text.replace(/```json\s*|```/g, '').trim();
};

// Define the Profile schema for reuse
const profileSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    fullName: { type: Type.STRING },
    email: { type: Type.STRING },
    phone: { type: Type.STRING },
    location: { type: Type.STRING },
    linkedin: { type: Type.STRING },
    portfolio: { type: Type.STRING },
    summary: { type: Type.STRING },
    skills: { type: Type.ARRAY, items: { type: Type.STRING } },
    experience: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          company: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          current: { type: Type.BOOLEAN },
          description: { type: Type.STRING }
        }
      }
    },
    education: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          degree: { type: Type.STRING },
          school: { type: Type.STRING },
          year: { type: Type.STRING }
        }
      }
    },
    projects: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          description: { type: Type.STRING }
        }
      }
    }
  },
  required: ["fullName", "email", "skills", "experience", "education"]
};

export const parseExistingResume = async (base64Data: string, mimeType: string): Promise<Profile> => {
  const ai = getAI();
  
  const prompt = `
    You are an expert Resume Parser. 
    Analyze the provided document (Resume/CV) and extract the information into the structured JSON format provided.
    
    Guidelines:
    - Extract the full name, email, phone, and location from the header.
    - Summarize the professional profile into the 'summary' field.
    - Extract all technical and soft skills into a flat list of strings.
    - For Experience:
       - Extract Job Title, Company, Start/End dates.
       - If 'Present' or 'Current', set 'current' to true.
       - Combine bullet points into a single 'description' string, separating bullets with newlines if possible, or just a paragraph.
    - For Education: Extract Degree, School, and Year.
    - For Projects: Extract Name and Description if present.
    - Generate unique IDs (e.g., using timestamps or random strings) for array items if the schema requires them, or leave them blank and I will handle it.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        { text: prompt },
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Data
          }
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: profileSchema
    }
  });

  if (!response.text) throw new Error("No response from AI");

  try {
    const cleaned = cleanText(response.text);
    const data = JSON.parse(cleaned) as Profile;
    
    // Post-processing to ensure IDs exist
    if (data.experience) data.experience.forEach(e => e.id = e.id || Date.now().toString() + Math.random());
    if (data.education) data.education.forEach(e => e.id = e.id || Date.now().toString() + Math.random());
    if (data.projects) data.projects.forEach(p => p.id = p.id || Date.now().toString() + Math.random());
    
    return data;
  } catch (e) {
    console.error("Failed to parse resume JSON", response.text);
    throw new Error("AI generated invalid JSON format.");
  }
};

export const generateTailoredResume = async (
  profile: Profile,
  jobDescription: string
): Promise<GeneratedResume> => {
  const ai = getAI();
  
  const prompt = `
    Act as a professional resume writer. 
    I have a master profile containing my entire work history and skills.
    I am applying for a specific job.
    
    Please generate a TAILORED resume structure based on the Job Description provided.
    - Select the most relevant skills from my profile.
    - Rewrite my experience bullet points to highlight achievements relevant to the job description.
    - Write a strong professional summary tailored to this role.
    - Do NOT invent facts. Only use the truth from my profile, but frame it for the job.
    - If the profile lacks specific info requested by the JD, focus on transferable skills.

    JOB DESCRIPTION:
    ${jobDescription}

    MASTER PROFILE:
    ${JSON.stringify(profile)}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          contactInfo: {
            type: Type.OBJECT,
            properties: {
              email: { type: Type.STRING },
              phone: { type: Type.STRING },
              location: { type: Type.STRING },
              linkedin: { type: Type.STRING },
              portfolio: { type: Type.STRING }
            },
            required: ["email", "phone"]
          },
          summary: { type: Type.STRING },
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                company: { type: Type.STRING },
                dates: { type: Type.STRING },
                bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "company", "dates", "bullets"]
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                degree: { type: Type.STRING },
                school: { type: Type.STRING },
                year: { type: Type.STRING }
              },
              required: ["degree", "school", "year"]
            }
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["name", "description"]
            }
          