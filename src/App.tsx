import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";
import ProfileHeader from "./components/ProfileHeader";
import TerminalOutput from "./components/Terminal";
import CommandMenu from "./components/CommandMenu";
import { useTerminalInput } from "./hooks/useTerminalInput";
import { useCommandHandler } from "./hooks/useCommandHandler";
import { profileData } from "./data/profile";
import {workExperienceData}  from "./data/work";
import { educationData } from "./data/education";
import { useAI } from "@/hooks";


const skillsData = [
  { id: "1", name: "JavaScript", category: "programming", proficiency: "expert", order: 10 },
  { id: "2", name: "TypeScript", category: "programming", proficiency: "advanced", order: 9 },
  { id: "3", name: "Angular 20", category: "framework", proficiency: "expert", order: 10 },
  { id: "4", name: "React", category: "framework", proficiency: "intermediate", order: 10 },
  { id: "5", name: "Node.js", category: "framework", proficiency: "advanced", order: 9 },
  {id: "6", name: "AlpineJs", category: "framework", proficiency: "intermediate", order: 7 },
  {id: "7", name: "PHP 8.0+", category: "programming", proficiency: "intermediate", order: 7 },
  { id: "8", name: "Tailwind CSS", category: "framework", proficiency: "advanced", order: 8 },
  {id: "9", name: "Material UI", category: "framework", proficiency: "intermediate", order: 7 },
  {id: "10", name: "Unit testing with Jest", category: "Testing", proficiency: "advanced", order: 6 },
  { id: "11", name: "Git", category: "tool", proficiency: "expert", order: 10 },
 
  { id: "12", name: "Docker", category: "tool", proficiency: "intermediate", order: 8 },
  { id: "13", name: "PostgreSQL", category: "tool", proficiency: "advanced", order: 9 },
  { id: "14", name: "English", category: "language", proficiency: "expert", order: 10 },
];

const commandsData = [
  { id: "about", label: "About Me", searchTerms: ["about", "me", "bio"] },
  { id: "education", label: "Education", searchTerms: ["education", "school", "university", "degree"] },
  { id: "work", label: "Work Experience", searchTerms: ["work", "experience", "job", "career"] },
  { id: "skills", label: "Skills", searchTerms: ["skills", "technologies", "expertise"] },
  { id: "social", label: "Social Media", searchTerms: ["social", "media", "links", "profiles"] },
  { id: "contact", label: "Contact", searchTerms: ["contact", "email", "phone", "reach"] },
];

export default function Terminal() {
    const [history, setHistory] = useState<Array<{
    input: string,
    output: string,
    type: 'command' | 'ai'
  }>>([]);
  
  const outputRef = useRef(null);
  const profile = profileData;
  const workExperiences = workExperienceData;
  const education = educationData;
  const skills = skillsData;

  const isCompact = history.length > 1;

  const addToHistory = (entry: any) => {
    setHistory(prev => [...prev, entry]);
   };

  const { handleCommand: executeCommand } = useCommandHandler(
    profile,
    workExperiences,
    education,
    skills,
    addToHistory
  );

   const { handleAISubmit, isProcessing } = useAI(profile, workExperiences, setHistory);

 
  const {
    input,
    showMenu,
    selectedMenuIndex,
    filteredCommands,
    inputRef,
    handleInputChange,
    handleKeyDown,
    handleCommand,
  } = useTerminalInput(commandsData, executeCommand, handleAISubmit);


  // Auto-scroll to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);


  // Welcome message
  useEffect(() => {
    setHistory([{
      input: "welcome",
      output: `Welcome to ${profile.name}'s portfolio terminal!\n\nType "/" to see quick commands or ask me anything about my experience.\n\nExamples:\n- "Tell me about your work experience"\n- "What are your skills?"\n- "How can I contact you?"`,
      type: "command",
    }]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <ProfileHeader profile={profile} isCompact={isCompact} />

        <div
          ref={outputRef}
          className="mb-8 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900"
        >
          <TerminalOutput history={history} />
        </div>

        <div className="sticky bottom-8">
          <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl shadow-green-400/10 p-4">
            <div className="flex items-center gap-3 relative">
              <TerminalIcon className="w-5 h-5 text-green-400 shrink-0" />
              <span className="text-green-400 font-mono text-sm">
                guest@portfolio:~$
              </span>

              <div className="flex-1 relative">
                <AnimatePresence>
                  {showMenu && filteredCommands.length > 0 && (
                    <CommandMenu
                      commands={filteredCommands}
                      onSelect={handleCommand}
                      selectedIndex={selectedMenuIndex}
                    />
                  )}
                </AnimatePresence>

                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  disabled={isProcessing}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder='Type "/" for commands...'
                  className="w-full bg-transparent border-none outline-none text-gray-300 font-mono placeholder-gray-600 text-sm"
                  autoFocus
                />

                {!input && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute left-0 top-0 text-green-400 font-mono pointer-events-none"
                  >
                    _
                  </motion.span>
                )}
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between text-xs text-gray-500 font-mono">
              <span>Press "/" for quick commands</span>
              <span>Enter to submit</span>
            </div>
          </div>
        </div>

        <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 opacity-50"></div>
        <div className="text-center text-gray-500 text-sm mt-4">
          <a
            href="https://github.com/ranostaj/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Built with React & Tailwind
          </a>
        </div>
      </div>
    </div>
  );
}