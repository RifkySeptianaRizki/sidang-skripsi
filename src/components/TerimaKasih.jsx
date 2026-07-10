import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Terminal, Code, Box, Database, GitBranch, Braces, Server, Settings, MousePointer2 } from 'lucide-react';

const DockIcon = ({ icon: Icon, imgSrc, color, isActive, label, isClicked, animationStage }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div 
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -12, scale: 1.1 }}
      animate={isClicked ? { scale: 0.8, filter: 'brightness(0.7)' } : { scale: 1, filter: 'brightness(1)' }}
      className="relative flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl cursor-pointer border border-white/50"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 40%, rgba(200,220,255,0.1) 60%, rgba(255,255,255,0.35) 100%)',
        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.9), inset 0 -1px 2px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.12)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      {imgSrc ? (
        <img src={imgSrc} alt={label} className="w-5 h-5 md:w-8 md:h-8 object-contain drop-shadow-sm" />
      ) : (
        <Icon size={24} color={color} className="md:w-7 md:h-7" />
      )}
      {isActive && (
        <div className="absolute -bottom-1.5 md:-bottom-2 w-1 md:w-1.5 h-1 md:h-1.5 bg-gray-800 rounded-full"></div>
      )}
      {/* Tooltip */}
      {isHovered && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-10 px-3 py-1 bg-gray-800/90 text-white text-xs font-semibold rounded-md pointer-events-none whitespace-nowrap shadow-lg"
        >
          {label}
        </motion.div>
      )}

      {/* Animated Mac Cursor - Placed here to guarantee perfect aim */}
      {animationStage !== undefined && animationStage < 4 && (
        <motion.div
          initial={{ top: '-100vh', left: '10vw', opacity: 0 }}
          animate={{
            top: animationStage >= 1 ? '50%' : '-100vh', 
            left: animationStage >= 1 ? '50%' : '10vw', 
            opacity: animationStage >= 1 && animationStage < 3 ? 1 : 0,
            scale: animationStage === 2 ? 0.8 : 1
          }}
          transition={{ duration: animationStage === 1 ? 0.8 : 0.2, ease: "easeInOut" }}
          className="absolute z-[100] pointer-events-none drop-shadow-2xl"
        >
          <MousePointer2 className="w-6 h-6 md:w-8 md:h-8 fill-[#007BFF] text-white stroke-[2px]" style={{ transform: 'translate(-20%, -20%)' }} />
        </motion.div>
      )}
    </motion.div>
  );
};

const PowerlinePrompt = () => (
  <div className="flex items-center h-6 md:h-8 font-mono text-[10px] md:text-sm flex-shrink-0 mr-2 md:mr-3 shadow-sm rounded-3xl overflow-hidden">
    {/* Apple Logo Block */}
    <div className="bg-[#42E695] h-full flex items-center px-3 md:px-4 text-white">
      <svg className="w-3 h-3 md:w-4 md:h-4 mb-0.5" viewBox="0 0 384 512" fill="currentColor">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
      </svg>
    </div>
    
    {/* Project Block */}
    <div className="bg-[#007BFF] h-full flex items-center px-4 md:px-5 text-white">
      <svg className="w-3 h-3 md:w-3.5 md:h-3.5 mr-2 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
      <span className="font-bold tracking-tight text-white">~/Desktop/luminafund/sidang-skripsi</span>
    </div>
  </div>
);

export default function TerimaKasih() {
  const [animationStage, setAnimationStage] = useState(0);
  const [typedLines, setTypedLines] = useState([]);
  const [typedCommand, setTypedCommand] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const commands = [
    'git commit -m "Lulus Sidang Skripsi, Bismillah S.Kom!"',
    'git push origin dunia-kerja'
  ];

  const asciiLines = [
    "████████╗███████╗██████╗ ██╗███╗   ███╗ █████╗ ",
    "╚══██╔══╝██╔════╝██╔══██╗██║████╗ ████║██╔══██╗",
    "   ██║   █████╗  ██████╔╝██║██╔████╔██║███████║",
    "   ██║   ██╔══╝  ██╔══██╗██║██║╚██╔╝██║██╔══██║",
    "   ██║   ███████╗██║  ██║██║██║ ╚═╝ ██║██║  ██║",
    "   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝╚═╝     ╚═╝╚═╝  ╚═╝",
    "",
    "██╗  ██╗ █████╗ ███████╗██╗██╗  ██╗",
    "██║ ██╔╝██╔══██╗██╔════╝██║██║  ██║",
    "█████╔╝ ███████║███████╗██║███████║",
    "██╔═██╗ ██╔══██║╚════██║██║██╔══██║",
    "██║  ██╗██║  ██║███████║██║██║  ██║",
    "╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝╚═╝  ╚═╝"
  ];
  
  const [typedAscii, setTypedAscii] = useState("");
  const [typedFinal, setTypedFinal] = useState("");
  const [showFinalPrompt, setShowFinalPrompt] = useState(false);
  const finalText = "Mohon arahan dan masukannya dari Bapak/Ibu Dosen Penguji.";

  useEffect(() => {
    const t1 = setTimeout(() => setAnimationStage(1), 800);
    const t2 = setTimeout(() => setAnimationStage(2), 1600);
    const t3 = setTimeout(() => setAnimationStage(3), 1900);
    const t4 = setTimeout(() => setAnimationStage(4), 3100);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  useEffect(() => {
    if (animationStage < 4) return;
    let isActive = true;
    
    const typeCommands = async () => {
      
      for (let cmdIdx = 0; cmdIdx < commands.length; cmdIdx++) {
        const cmd = commands[cmdIdx];
        let currentText = "";
        
        for (let i = 0; i < cmd.length; i++) {
          if (!isActive) return;
          currentText += cmd[i];
          setTypedCommand(currentText);
          await new Promise(r => setTimeout(r, 80));
        }
        
        if (!isActive) return;
        
        if (cmdIdx < commands.length - 1) {
          await new Promise(r => setTimeout(r, 400));
          if (!isActive) return;
          setTypedLines(prev => [...prev, cmd]);
          setTypedCommand("");
        } else {
          setTimeout(() => setShowOutput(true), 500);
        }
      }
    };

    typeCommands();
    return () => { isActive = false; };
  }, [animationStage]);

  // Typing ASCII Art when showOutput is true
  useEffect(() => {
    if (!showOutput) return;
    
    let lineIdx = 0;
    const delayAscii = setTimeout(() => {
      const asciiInterval = setInterval(() => {
        if (lineIdx < asciiLines.length) {
          setTypedAscii(asciiLines.slice(0, lineIdx + 1).join('\n'));
          lineIdx++;
        } else {
          clearInterval(asciiInterval);
          setTimeout(() => setShowFinalPrompt(true), 600);
        }
      }, 120);
    }, 800);

    return () => clearTimeout(delayAscii);
  }, [showOutput]);

  useEffect(() => {
    if (!showFinalPrompt) return;
    
    let charIdx = 0;
    const finalInterval = setInterval(() => {
      if (charIdx < finalText.length) {
        setTypedFinal(finalText.slice(0, charIdx + 1));
        charIdx++;
      } else {
        clearInterval(finalInterval);
      }
    }, 50);

    return () => clearInterval(finalInterval);
  }, [showFinalPrompt]);

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] w-full h-full flex flex-col items-center justify-center overflow-hidden p-4 md:p-8 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/banner.jpg')" }}
    >

      {/* Dashboard Mockup Container - Full Screen Size */}
      <motion.div
        initial={{ opacity: 0, scale: 0.05, y: 50 }}
        animate={animationStage >= 3 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.05, y: 50 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'calc(50% - 150px) 100%' }}
        className="w-[96vw] lg:w-[92vw] xl:w-[88vw] max-w-none h-[80vh] min-h-[600px] mt-2 relative z-10"
      >


        {/* Wrapper to hold the highlights exactly on the border without clipping */}
        <div className="relative w-full h-full z-20 flex flex-col">
          
          {/* Dashboard Container with Flawless Native CSS Gradient Border */}
          <div 
            className="rounded-[24px] overflow-hidden relative flex flex-col w-full h-full z-20
                        border-[2px] border-transparent backdrop-blur-md
                        shadow-[0_15px_40px_rgba(0,123,255,0.15)]"
            style={{
              background: 'linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)) padding-box, linear-gradient(180deg, #66B2FF 0%, rgba(0,123,255,0.15) 30%, transparent 100%) border-box'
            }}
          >
            
            {/* macOS Title Bar (Light mode) */}
            <div className="flex items-center px-5 h-12 border-b border-gray-100 bg-gray-50/90 relative z-10 w-full flex-shrink-0">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm border border-black/5"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm border border-black/5"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm border border-black/5"></div>
            </div>
            {/* Window Title */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-gray-500 text-xs font-mono font-semibold tracking-wider">Engineered Transparency v0.1</span>
            </div>
          </div>

            {/* Terminal Body */}
            <div className="p-6 md:p-10 font-mono text-sm md:text-base leading-relaxed text-gray-700 relative z-10 w-full flex-1 flex flex-col min-h-0">
              
              {/* Wrapper to prevent absolute label from being clipped by overflow */}
              <div className="relative w-full flex-1 flex flex-col min-h-0">
                
                {/* Single Layer Container */}
                <div className="border-dashed border-2 border-[#007BFF]/70 rounded-xl flex flex-col w-full h-full relative p-6 md:p-10 justify-start overflow-hidden">
                
                {/* Initial Command Line Typing */}
                <div className="flex flex-col text-left w-full text-[11px] sm:text-sm md:text-lg lg:text-xl font-mono whitespace-pre-wrap gap-2 md:gap-3">
                  
                  {/* Completed Lines */}
                  {typedLines.map((line, idx) => (
                    <div key={idx} className="flex flex-row items-center w-full">
                      <PowerlinePrompt />
                      <span className="text-gray-700 font-bold leading-relaxed">{line}</span>
                    </div>
                  ))}

                  {/* Active Typing Line */}
                  <div className="flex flex-row items-center w-full">
                    <PowerlinePrompt />
                    <span className="text-gray-700 font-bold leading-relaxed">{typedCommand}</span>
                    {!showOutput && (
                      <motion.span 
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="w-2.5 h-5 md:w-3 md:h-6 bg-[#007BFF] inline-block flex-shrink-0 ml-1"
                      />
                    )}
                  </div>
                </div>

                {showOutput && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col w-full h-full flex-1 gap-8 md:gap-16"
                  >
                    {/* Top Section: Logo & ASCII Art */}
                    <div className="flex flex-col md:flex-row w-full items-center justify-start md:gap-12 mt-6 md:mt-8">
                  
                  {/* Left Content (Logo) */}
                  <div className="flex-shrink-0 flex flex-col items-center justify-center mb-10 md:mb-0 self-start">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                      className="w-40 h-40 md:w-80 md:h-80 relative flex items-center justify-center"
                    >
                      <img src="/lumina.png" alt="Lumina Logo" className="w-full h-full object-contain" />
                    </motion.div>
                  </div>

                  {/* Right Content (ASCII Art) */}
                  <div className="flex-1 flex flex-col justify-center items-start overflow-hidden w-full">
                    {/* Big ASCII Art Block Text */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="w-full overflow-hidden flex justify-start"
                    >
                      <pre className="text-[#007BFF] font-mono text-[11px] sm:text-[14px] md:text-[17px] lg:text-[20px] xl:text-[24px] leading-[1.05] font-bold text-left" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>
{typedAscii}
                      </pre>
                    </motion.div>
                  </div>
                </div>

                {/* Bottom Section (Terminal Prompt) */}
                {showFinalPrompt && (
                  <div className="text-gray-700 font-medium flex flex-row items-center text-left w-full text-sm md:text-xl whitespace-nowrap overflow-hidden mt-auto mb-8 md:mb-16">
                    <PowerlinePrompt />
                    <span className="truncate">{typedFinal}</span>
                    <motion.span 
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-3 h-6 md:w-4 md:h-8 bg-[#007BFF] inline-block flex-shrink-0 ml-1"
                    />
                  </div>
                )}
                </motion.div>
              )}
              </div>
            </div>
          </div>

          </div>
        </div>
      </motion.div>

      {/* macOS Dock Mockup (Liquid Glass Design) - OUTSIDE dashboard for proper glass effect */}
      <div className="mt-2 md:mt-3 flex justify-center w-full z-50">
        <motion.div 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, type: "spring", bounce: 0.4 }}
          className="flex items-center gap-2 md:gap-3 px-3 py-2 md:px-4 md:py-3 z-50"
        >
          <DockIcon imgSrc="https://en.wikipedia.org/wiki/Special:FilePath/ITerm2_v3.4_icon.png" isActive={true} label="iTerm" isClicked={animationStage === 2} animationStage={animationStage} />
          <DockIcon imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" isActive={true} label="VS Code" isBouncing={true} />
          <DockIcon imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" isActive={false} label="GitHub" />
          <DockIcon imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" isActive={true} label="Docker" />
          <DockIcon imgSrc="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" isActive={false} label="Postman" />
          <DockIcon imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" isActive={false} label="Database" />
          <DockIcon imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" isActive={false} label="React" />
          <div className="w-[1px] h-8 md:h-10 bg-gray-400/30 mx-1 md:mx-2 rounded-full"></div>
          <DockIcon icon={Settings} color="#64748B" isActive={false} label="System Settings" />
        </motion.div>
      </div>
    </div>,
    document.body
  );
}
