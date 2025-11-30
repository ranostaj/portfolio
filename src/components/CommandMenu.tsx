import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { User, GraduationCap, Briefcase, Share2, Mail, ChevronRight, Code } from "lucide-react";

const iconMap = {
  about: User,
  education: GraduationCap,
  work: Briefcase,
  skills: Code,
  social: Share2,
  contact: Mail,
} as const;

const descriptionMap = {
  about: "Learn about my background",
  education: "My educational journey",
  work: "Professional experience",
  skills: "Technical skills & expertise",
  social: "Connect with me",
  contact: "Get in touch",
} as const;

interface CommandData {
  id: string;
  label: string;
  searchTerms: string[];
}

interface CommandMenuProps {
  commands: CommandData[];
  onSelect: (commandId: string) => void;
  selectedIndex: number;
}

export default function CommandMenu({ commands, onSelect, selectedIndex }: CommandMenuProps) {
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (menuContainerRef.current && commands.length > 0) {
      const selectedItem = menuContainerRef.current.children[selectedIndex] as HTMLElement;
      
      if (selectedItem) {
        selectedItem.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [selectedIndex, commands.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute bottom-full left-0 right-0 mb-2 bg-gray-900 border border-gray-700 rounded-lg overflow-hidden shadow-2xl z-50"
    >
      <div ref={menuContainerRef} className="max-h-80 overflow-y-auto">
        {commands.map((command, index) => {
          const IconComponent = iconMap[command.id as keyof typeof iconMap];
          const description = descriptionMap[command.id as keyof typeof descriptionMap];
          
          return (
            <motion.button
              key={command.id}
              onClick={() => onSelect(command.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                index === selectedIndex
                  ? "bg-gray-700 text-green-400"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
              whileHover={{ x: 4 }}
            >
              {IconComponent && <IconComponent className="w-4 h-4 flex-shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="font-mono text-sm">{command.label}</div>
                {description && (
                  <div className="text-xs text-gray-500">{description}</div>
                )}
              </div>
              <ChevronRight className="w-4 h-4 flex-shrink-0 opacity-50" />
            </motion.button>
          );
        })}
      </div>
      <div className="p-2 border-t border-gray-700 bg-gray-800">
        <p className="text-xs text-gray-500 font-mono">
          Use ↑↓ to navigate, Enter to select
        </p>
      </div>
    </motion.div>
  );
}