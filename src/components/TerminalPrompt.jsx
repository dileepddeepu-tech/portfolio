import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaTerminal } from 'react-icons/fa';

export default function TerminalPrompt({ isOpen, onClose, toggleTheme }) {
  const [history, setHistory] = useState([
    { text: 'DileepOS [Version 3.2.0]', type: 'system' },
    { text: 'Initializing JVM & Python Kernels...', type: 'system' },
    { text: 'Database Check: MySQL Connection established.', type: 'system' },
    { text: 'Welcome Dileep! Type "help" to view all active options.', type: 'welcome' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Scroll to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const commands = {
    help: 'List all available command operations.',
    about: 'Scroll to "About Me" profile section.',
    skills: 'Scroll to technical competency "Skills".',
    projects: 'Scroll to Dileep\'s "Projects" repository.',
    education: 'Scroll to the vertical educational timeline.',
    contact: 'Scroll to mail utilities and socials.',
    stats: 'Display LeetCode, CodeChef & HackerRank specs.',
    theme: 'Toggle website dark / light mode parameters.',
    clear: 'Flush command terminal history logs.',
    exit: 'Close the developer terminal dashboard.'
  };

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const newHistory = [...history, { text: `dileep@portfolio:~$ ${cmdStr}`, type: 'input' }];

    if (trimmed === '') {
      setHistory(newHistory);
      return;
    }

    switch (trimmed) {
      case 'help':
        newHistory.push({ text: '--- Operational Commands ---', type: 'system' });
        Object.entries(commands).forEach(([cmd, desc]) => {
          newHistory.push({ text: `  ${cmd.padEnd(10)} - ${desc}`, type: 'output' });
        });
        break;

      case 'about':
      case 'skills':
      case 'projects':
      case 'education':
      case 'contact':
        newHistory.push({ text: `Navigating to #${trimmed} section...`, type: 'success' });
        const section = document.getElementById(trimmed);
        if (section) {
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth' });
            onClose();
          }, 400);
        } else {
          newHistory.push({ text: `Error: Section #${trimmed} not found on page.`, type: 'error' });
        }
        break;

      case 'stats':
        newHistory.push({ text: '--- Dileep\'s Coding Analytics ---', type: 'system' });
        newHistory.push({ text: '  LeetCode Solved   : 350+ Problems (Knight Badge)', type: 'output' });
        newHistory.push({ text: '  HackerRank Rank   : 5-Star Problem Solving Gold', type: 'output' });
        newHistory.push({ text: '  CodeChef Rating   : 3-Star (Max Rating 1650)', type: 'output' });
        newHistory.push({ text: '  Academic CGPA     : 8.9 / 10 (Current 3rd Year)', type: 'output' });
        break;

      case 'theme':
        toggleTheme();
        newHistory.push({ text: 'Theme parameter successfully toggled.', type: 'success' });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        break;

      default:
        newHistory.push({
          text: `Command not found: "${cmdStr}". Type "help" for a list of valid commands.`,
          type: 'error'
        });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl h-[420px] rounded-2xl border border-accent-primary/40 bg-slate-950 shadow-2xl flex flex-col overflow-hidden glow-purple"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-accent-primary/20 select-none">
          <div className="flex items-center gap-2 text-accent-cyan text-sm font-semibold font-mono">
            <FaTerminal className="w-3.5 h-3.5" />
            <span>dileep_os_terminal.sh</span>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-light-muted dark:text-dark-muted hover:text-white transition-colors"
            aria-label="Close Terminal"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Console Output */}
        <div className="flex-grow p-4 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed text-slate-300 flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-slate-800">
          {history.map((line, idx) => {
            let textColor = 'text-slate-300';
            if (line.type === 'system') textColor = 'text-slate-500';
            if (line.type === 'welcome') textColor = 'text-accent-cyan font-semibold';
            if (line.type === 'input') textColor = 'text-white font-bold';
            if (line.type === 'success') textColor = 'text-emerald-400';
            if (line.type === 'error') textColor = 'text-red-400';
            if (line.type === 'output') textColor = 'text-indigo-300';

            return (
              <div key={idx} className={textColor}>
                {line.text}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input Footer */}
        <div className="flex items-center gap-2 p-3 bg-slate-900 border-t border-accent-primary/20 font-mono text-sm">
          <span className="text-accent-cyan font-bold pl-1">dileep@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-grow bg-transparent border-none outline-none text-white focus:ring-0 p-0"
            placeholder="Type a command (e.g. 'help')"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
          />
        </div>
      </motion.div>
    </div>
  );
}
