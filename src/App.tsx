/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShieldAlert, Sparkles, PartyPopper, MessageCircleHeart, Construction, ThumbsUp, Trash2, Stars, Zap, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

const PleadingHeart = () => {
  return (
    <motion.div
      animate={{ 
        scale: [1, 1.1, 1],
        rotate: [-2, 2, -2]
      }}
      transition={{ 
        repeat: Infinity, 
        duration: 2,
        ease: "easeInOut"
      }}
      className="relative w-48 h-48 md:w-64 md:h-64 cursor-pointer"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_20px_rgba(255,183,197,0.8)]">
        <path
          d="M100 180c-50-40-90-70-90-110 0-30 20-50 50-50 20 0 30 10 40 20 10-10 20-20 40-20 30 0 50 20 50 50 0 40-40 70-90 110z"
          fill="#ffb7c5"
        />
        {/* Eyes */}
        <circle cx="70" cy="80" r="12" fill="black" />
        <circle cx="130" cy="80" r="12" fill="black" />
        {/* Eye Sparkles */}
        <circle cx="74" cy="76" r="4" fill="white" />
        <circle cx="134" cy="76" r="4" fill="white" />
        {/* Blushing */}
        <ellipse cx="55" cy="100" rx="10" ry="5" fill="#ff80a0" opacity="0.6" />
        <ellipse cx="145" cy="100" rx="10" ry="5" fill="#ff80a0" opacity="0.6" />
        {/* Mouth */}
        <path
          d="M90 110 q10 10 20 0"
          stroke="black"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      {/* Floating Tears */}
      <motion.div
        animate={{ y: [0, 20], opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
        className="absolute left-[65px] top-[85px] w-2 h-4 bg-cyan-300 rounded-full"
      />
      <motion.div
        animate={{ y: [0, 20], opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, delay: 0.8 }}
        className="absolute right-[65px] top-[85px] w-2 h-4 bg-cyan-300 rounded-full"
      />
    </motion.div>
  );
};

export default function App() {
  const [forgiven, setForgiven] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonCount, setNoButtonCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Set volume to a comfortable level
        audioRef.current.volume = 0.4;
        audioRef.current.play().catch(e => {
          console.error("Audio play failed:", e);
          alert("Click anywhere on the page first, then try the music button again! (Browser security)");
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const moveNoButton = () => {
    const x = (Math.random() - 0.5) * (window.innerWidth * 0.6);
    const y = (Math.random() - 0.5) * (window.innerHeight * 0.6);
    setNoButtonPos({ x, y });
    setNoButtonCount(prev => prev + 1);
  };

  const handleForgive = () => {
    setForgiven(true);
    setShowConfetti(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff00ff', '#00ffff', '#7000ff', '#ffb7c5']
    });
  };

  const accusations = [
    { text: "Accusing you of things you didn't do", icon: <ShieldAlert className="w-5 h-5" /> },
    { text: "Not seeing how stressed you are after moving to a new location", icon: <Construction className="w-5 h-5" /> },
    { text: "Assuming you snubbed my text", icon: <MessageCircleHeart className="w-5 h-5" /> },
  ];

  const thingsILove = [
    "I love the way you laugh laugh",
    "The way you eat something little by little",
    "The way you walk like the world is waiting for you",
    "The way you smell",
    "The way you love",
    "I love how brilliant you are",
    "I love the fact you always beat me in whot",
    "How compassionate you are when I'm down",
    "How you tell me everything will be fine",
    "How you look at me",
    "How much you love chocolate",
    "How much you love shawarma",
    "The excess pepper you use in ur food",
    "I love the fact you want to work for you own stuff",
    "I love it when you lie on my body",
    "I love it when you use my stuff",
    "I love how you act tough on the outside",
    "I love how you are soft on the inside",
    "I love when you call me snuggles",
    "I love it when I talk to you everyday",
    "I love the fact you look after people you care about",
    "I love it when you say lemme jor",
    "I love how your ass looks",
    "I love how much you love kids",
    "I love how fearless and strong you are",
    "You've faced alot of things yet you keep going"
  ];

  return (
    <div className="min-h-screen bg-[#0a0510] text-[#ffb7c5] font-cute selection:bg-cyber-pink selection:text-white overflow-x-hidden">
      {/* Audio Element */}
      <audio 
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/05/27/audio_180873748b.mp3" 
        loop 
      />

      {/* Music Toggle Button */}
      <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2">
        <button 
          onClick={toggleMusic}
          className="p-4 glass rounded-full border border-white/20 text-cyber-cyan hover:scale-110 transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]"
        >
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
        {!isPlaying && (
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] uppercase tracking-widest text-cyber-cyan font-bold bg-black/50 px-2 py-1 rounded"
          >
            Click for cute music ✨
          </motion.p>
        )}
      </div>
      {/* Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyber-purple/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyber-pink/20 blur-[120px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-cyber-cyan/10 blur-[100px] rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 text-center z-10 border-b border-white/10">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8 flex flex-col items-center"
        >
          <PleadingHeart />
          <h1 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none mt-8 neon-text-pink">
            I AM <br /> <span className="italic text-cyber-cyan neon-text-cyan">SORRY</span>
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto mt-6 text-white/80">
            To the most patient, beautiful, and (mostly) innocent human being I know.
          </p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10"
        >
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-cyber-cyan">Scroll for the peace treaty ↓</p>
        </motion.div>
      </section>

      {/* Things I Love Section */}
      <section className="relative p-12 md:p-24 z-10 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center mb-16">
            <motion.div
              initial={{ rotate: -10 }}
              whileInView={{ rotate: 10 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
            >
              <Stars className="w-16 h-16 text-cyber-cyan mb-4" />
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase neon-text-cyan italic text-center">Things I Love</h2>
            <p className="text-cyber-pink mt-4 font-bold tracking-widest uppercase text-sm">A non-exhaustive list of your perfection</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {thingsILove.map((thing, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-3xl border border-white/10 break-inside-avoid hover:border-cyber-cyan/50 transition-all group"
              >
                <div className="flex gap-4 items-start">
                  <div className="mt-1">
                    <Heart className="w-4 h-4 text-cyber-pink fill-cyber-pink/20 group-hover:fill-cyber-pink transition-all" />
                  </div>
                  <p className="text-lg font-medium text-white/90 leading-relaxed">{thing}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Statement Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center p-12 md:p-24 z-10 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-pink/5 to-cyber-cyan/5" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="max-w-5xl text-center relative z-10"
        >
          <h2 className="text-6xl md:text-9xl font-display font-black uppercase leading-none mb-8">
            <span className="neon-text-pink">You are the</span> <br />
            <span className="italic text-cyber-cyan neon-text-cyan">most beautiful</span> <br />
            <span className="neon-text-pink">girl in the world</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent mb-8"
          />
          <p className="text-2xl md:text-4xl font-bold italic text-white/90 tracking-tight">
            & my life won't be complete without you
          </p>
        </motion.div>
        
        {/* Decorative elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -left-24 w-64 h-64 border border-cyber-pink/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -right-32 w-96 h-96 border border-cyber-cyan/20 rounded-full"
        />
      </section>

      {/* The Accusation Meter */}
      <section className="relative p-12 md:p-24 z-10 border-b border-white/10 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-cyber-pink/20 rounded-2xl">
              <ShieldAlert className="w-10 h-10 text-cyber-pink" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold italic neon-text-pink">The Accusation Audit</h2>
          </div>
          
          <div className="grid gap-6">
            {accusations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass flex items-center gap-6 p-6 rounded-3xl hover:bg-white/10 transition-all group border border-white/5"
              >
                <div className="p-4 bg-cyber-purple/30 text-cyber-cyan rounded-2xl group-hover:rotate-12 transition-transform">
                  {item.icon}
                </div>
                <p className="text-lg md:text-xl font-bold text-white/90">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 p-10 glass rounded-[40px] text-center border border-cyber-pink/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-pink/10 to-cyber-cyan/10 opacity-50" />
            <p className="text-xs uppercase tracking-[0.4em] mb-3 text-cyber-cyan font-bold relative z-10">Final Verdict</p>
            <h3 className="text-5xl md:text-7xl font-display font-black neon-text-pink relative z-10">100% WRONG</h3>
            <p className="mt-6 text-lg md:text-xl text-white/80 italic relative z-10">"I am so wrong and you are a queen"</p>
          </div>
        </div>
      </section>

      {/* The Peace Treaty */}
      <section className="relative p-12 md:p-24 z-10 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-display font-black uppercase mb-16 text-center neon-text-cyan italic">The Peace Treaty</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 glass rounded-[40px] border border-cyber-pink/20 shadow-[0_0_30px_rgba(255,0,255,0.05)]"
            >
              <h4 className="text-2xl font-display font-bold mb-6 flex items-center gap-3 text-cyber-pink">
                <Heart className="fill-cyber-pink text-cyber-pink w-6 h-6" /> I Promise To:
              </h4>
              <ul className="space-y-5 text-lg font-medium text-white/80">
                <li className="flex items-center gap-3"><Zap className="w-4 h-4 text-cyber-cyan" /> Listen more</li>
                <li className="flex items-center gap-3"><Zap className="w-4 h-4 text-cyber-cyan" /> Think the best of you</li>
                <li className="flex items-center gap-3"><Zap className="w-4 h-4 text-cyber-cyan" /> Make it upto you little by little</li>
                <li className="flex items-center gap-3"><Zap className="w-4 h-4 text-cyber-cyan" /> Be a good bf to you</li>
                <li className="flex items-center gap-3"><Zap className="w-4 h-4 text-cyber-cyan" /> Understand you</li>
              </ul>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 glass rounded-[40px] border border-cyber-cyan/20 shadow-[0_0_30px_rgba(0,255,255,0.05)]"
            >
              <h4 className="text-2xl font-display font-bold mb-6 flex items-center gap-3 text-cyber-cyan">
                <Sparkles className="text-cyber-cyan w-6 h-6" /> You Get:
              </h4>
              <ul className="space-y-5 text-lg font-medium text-white/80">
                <li className="flex items-center gap-3"><Stars className="w-4 h-4 text-cyber-pink" /> Unlimited massage</li>
                <li className="flex items-center gap-3"><Stars className="w-4 h-4 text-cyber-pink" /> A dinner of your choice when we meet</li>
                <li className="flex items-center gap-3"><Stars className="w-4 h-4 text-cyber-pink" /> 1000 extra kisses</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Big Question */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          {!forgiven ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-center z-10"
            >
              <h2 className="text-6xl md:text-8xl font-display font-black mb-16 neon-text-pink italic">FORGIVE ME?</h2>
              <div className="flex flex-wrap items-center justify-center gap-10">
                <motion.button
                  whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleForgive}
                  className="px-14 py-7 bg-cyber-cyan text-black text-3xl font-display font-black rounded-full shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all"
                >
                  YES! ❤️
                </motion.button>

                <motion.button
                  animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                  onMouseEnter={moveNoButton}
                  onClick={moveNoButton}
                  className="px-14 py-7 glass border-2 border-white/20 text-3xl font-display font-black rounded-full text-white/50"
                >
                  {noButtonCount > 5 ? "STILL NO? 😭" : "NO 😤"}
                </motion.button>
              </div>
              {noButtonCount > 0 && (
                <p className="mt-10 text-xl font-bold italic text-cyber-pink animate-pulse">
                  {noButtonCount < 3 ? "Hey! Stop that!" : "You're too fast for me!"}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-center z-10"
            >
              <PartyPopper className="w-32 h-32 mx-auto mb-8 text-cyber-cyan" />
              <h2 className="text-7xl md:text-9xl font-display font-black mb-4 neon-text-cyan italic">WOHOOO!</h2>
              <p className="text-3xl font-bold italic text-cyber-pink">I love you more than snacks!</p>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="mt-12"
              >
                <Heart className="w-24 h-24 mx-auto fill-cyber-pink text-cyber-pink drop-shadow-[0_0_20px_rgba(255,0,255,0.5)]" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating background elements */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%" 
              }}
              animate={{ 
                y: [null, "-20%", "20%"],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute"
            >
              <Stars size={Math.random() * 30 + 10} className={i % 2 === 0 ? "text-cyber-pink" : "text-cyber-cyan"} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="p-12 bg-black/50 backdrop-blur-md text-white/40 text-center z-10">
        <p className="text-xs uppercase tracking-[0.5em] font-bold">
          Made with ❤️ and a lot of guilt
        </p>
      </footer>
    </div>
  );
}
