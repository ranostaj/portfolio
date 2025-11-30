import { useState, useCallback, useMemo } from "react";
import { generateText } from "ai";
import { google } from "../ai/google";
import { WorkExperience } from "@/data/work";

interface Profile {
  name?: string;
  title?: string;
  about?: string;
  education?: string;
  work_experience?: string;
  skills?: string;
  contact?: Record<string, string>;
  social_media?: Record<string, string>;
  ai_context?: string;
}

interface HistoryEntry {
  input: string;
  output?: string;
  type: "command" | "ai";
  loading?: boolean;
}

export const useAI = (
  profile: Profile,
  workExperiences: WorkExperience[],
  setHistory: React.Dispatch<React.SetStateAction<HistoryEntry[]>>
) => {
  const [isProcessing, setIsProcessing] = useState(false);

  // Memoize context to prevent rebuilding on every render
  const contextPrompt = useMemo(() => {
    if (!profile) return "You are a helpful assistant for a portfolio website.";

    const workExperienceList = workExperiences.map((job) => {
      return `- ${job.position} at ${job.company} (${job.start_date} to ${job.end_date}): ${job.description}`;
    });

    return `You are an AI assistant representing ${profile.name}, ${
      profile.title
    }.        
    Profile Information:
    - About: ${profile.about || "Not provided"}
    - Education: ${profile.education || "Not provided"}
    - Work Experience: ${workExperienceList.length > 0 ? workExperienceList.join("\n") : "Not provided"}
    - Skills: ${profile.skills || "Not provided"}
    - Contact: ${profile.contact ? JSON.stringify(profile.contact) : "Not provided"}
    - Social Media: ${
          profile.social_media
            ? JSON.stringify(profile.social_media)
            : "Not provided"
        }

    ${profile.ai_context ? `Additional Context:\n${profile.ai_context}\n` : ""}

    Answer questions about this person's experience, skills, and background in a friendly and professional manner. 
    Keep responses concise and terminal-friendly (use line breaks for readability).
    If asked about something not in the profile, politely say you don't have that information.
    ---
    Respond in Markdown format every time.
    `;
  }, [profile]);

  const handleAISubmit = useCallback(
    async (userInput: string) => {
      if (!userInput.trim() || isProcessing) return;

      setIsProcessing(true);

      // Add user input to history with loading state
      const tempEntry: HistoryEntry = {
        input: userInput,
        loading: true,
        type: "ai",
      };
      setHistory((prev) => [...prev, tempEntry]);

      try {
        // Replace this with your actual AI service call
        const response = await generateText({
          model: google("gemini-2.5-flash"),
          prompt: `${contextPrompt}\n\nUser: ${userInput}\nAI:`,
        });

        // Update the last entry with the response
        setHistory((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            input: userInput,
            output: response.text,
            type: "ai",
            loading: false,
          };
          return updated;
        });
      } catch (error) {
        setHistory((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            input: userInput,
            output: "Sorry, I encountered an error. Please try again.",
            type: "ai",
            loading: false,
          };
          return updated;
        });
      }

      setIsProcessing(false); 
    },
    [isProcessing, setHistory, contextPrompt]
  );

  return {
    handleAISubmit,
    isProcessing,
  };
};
