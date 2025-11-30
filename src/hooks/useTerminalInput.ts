import { useState, useRef, useCallback } from "react";

interface Command {
  id: string;
  label: string;
  searchTerms: string[];
}


export const useTerminalInput = (
  commands: Command[],
  onCommand: (commandId: string, userInput?: string) => void,
  onAISubmit?: (userInput: string) => Promise<void>
) => {
const [input, setInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [selectedMenuIndex, setSelectedMenuIndex] = useState(0);
  const [filteredCommands, setFilteredCommands] = useState(commands);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
 
  
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setInput(value);

      if (value.startsWith("/")) {
        setShowMenu(true);
        const searchTerm = value.slice(1).toLowerCase();
        const filtered =
          searchTerm === ""
            ? commands
            : commands.filter(
                (cmd) =>
                  cmd.searchTerms.some((term) => term.includes(searchTerm)) ||
                  cmd.label.toLowerCase().includes(searchTerm)
              );
        setFilteredCommands(filtered);
        setSelectedMenuIndex(0);
      } else {
        setShowMenu(false);
      }
    },
    [commands]
  );

const handleSubmit = useCallback(async (userInput: string) => {
    if (!userInput.trim() || isProcessing) return;

    setIsProcessing(true);
    
    if (onAISubmit) {
      await onAISubmit(userInput);
    } else {
      // Fallback to regular command handling
      onCommand('default', userInput);
    }
    
    setIsProcessing(false);
  }, [isProcessing, onAISubmit, onCommand]);


  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (showMenu) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedMenuIndex((prev) =>
            Math.min(prev + 1, filteredCommands.length - 1)
          );
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedMenuIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (filteredCommands.length > 0) {
            onCommand(filteredCommands[selectedMenuIndex].id);
            setShowMenu(false);
            setInput("");
          }
        } else if (e.key === "Escape") {
          setShowMenu(false);
          setInput("");
        }
      } else if (e.key === "Enter" && input.trim()) {
        e.preventDefault();
        const userInput = input.trim();
        onCommand("default", userInput);
        setShowMenu(false);
        setInput("");
         handleSubmit(userInput);
      }
    },
    [showMenu, filteredCommands, selectedMenuIndex, input, onCommand, handleSubmit]);

  const handleCommandWithMenuClose = useCallback((commandId: string) => {
    onCommand(commandId);
    setShowMenu(false);
    setInput('');
    inputRef.current?.focus();
  }, [onCommand]);

  return {
    input,
    setInput,
    showMenu,
    setShowMenu,
    selectedMenuIndex,
    filteredCommands,
    inputRef,
    isProcessing,
    handleInputChange,
    handleKeyDown,
    handleCommand: handleCommandWithMenuClose,
  };
};
