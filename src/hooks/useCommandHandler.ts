import { useCallback } from 'react';
import { formatWorkExperiences, formatEducation, formatSkills } from '../utils/formatters';
import { Education } from '@/data/education';
import { WorkExperience } from '@/data/work';

interface Profile {
  name: string;
  about?: string;
  social_media?: Record<string, string>;
  contact?: Record<string, string>;
}

export const useCommandHandler = (
  profile: Profile,
  workExperiences: WorkExperience[],
  education: Education[],
  skills: any[],
  onHistoryUpdate: (entry: any) => void
) => {
  const handleCommand = useCallback((commandId: string) => {
    const commands = {
      about: { 
        input: "/about", 
        output: profile?.about || "No information available.",
        type: "command" as const
      },
      education: { 
        input: "/education", 
        output: formatEducation(education),
        type: "command" as const
      },
      work: { 
        input: "/work", 
        output: formatWorkExperiences(workExperiences),
        type: "command" as const
      },
      skills: { 
        input: "/skills", 
        output: formatSkills(skills),
        type: "command" as const
      },
      social: { 
        input: "/social", 
        output: profile?.social_media
          ? Object.entries(profile.social_media)
              .filter(([_, value]) => value)
              .map(([platform, url]) => `- ${platform}: ${url}`)
              .join("\n") || "No social media links available."
          : "No social media links available.",
        type: "command" as const
      },
      contact: {
        input: "/contact",
        output: profile?.contact
          ? Object.entries(profile.contact)
              .filter(([_, value]) => value)
              .map(([field, value]) => ` - ${field}: ${value}`)
              .join("\n") || "No contact information available."
          : "No contact information available.",
        type: "command" as const
      }
    };

    const command = commands[commandId as keyof typeof commands];
    if (command) {
      onHistoryUpdate(command);
    }
  }, [profile, workExperiences, education, skills, onHistoryUpdate]);

  return { handleCommand };
};