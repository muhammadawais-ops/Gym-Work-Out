/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Utensils, 
  Calendar, 
  Scale, 
  ChevronRight, 
  Info, 
  Target, 
  Clock, 
  Image as ImageIcon,
  MessageSquare,
  Send,
  X,
  TrendingDown,
  ChevronLeft
} from 'lucide-react';
import { WEEKLY_PLAN, BUDGET_DIET, MACHINE_GUIDE } from './constants';
import { WorkoutDay } from './types';
import { chatWithTrainer } from './services/geminiService';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<WorkoutDay>(
    WEEKLY_PLAN[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]
  );
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'model', parts: { text: string }[] }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mobileView, setMobileView] = useState<'stats' | 'workout' | 'diet'>('workout');

  // Statistics
  const startWeight = 84.7;
  const currentWeight = 79.8;
  const targetWeight = 65;
  const progressPercent = ((startWeight - currentWeight) / (startWeight - targetWeight)) * 100;

  // Prefetch today's animations for "Quick Response"
  useEffect(() => {
    if (selectedDay) {
      selectedDay.exercises.forEach(ex => {
        if (ex.imageUrl) {
          const img = new Image();
          img.src = ex.imageUrl;
        }
      });
    }
  }, [selectedDay]);

  const askTrainer = async (msg: string) => {
    setShowChat(true);
    if (isLoading) return;
    
    const newHistory = [...chatMessages, { role: 'user' as const, parts: [{ text: msg }] }];
    setChatMessages(newHistory);
    setIsLoading(true);

    try {
      const response = await chatWithTrainer(msg, chatMessages);
      setChatMessages([...newHistory, { role: 'model' as const, parts: [{ text: response }] }]);
    } catch (error) {
      setChatMessages([...newHistory, { role: 'model' as const, parts: [{ text: "Error connecting to trainer." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isLoading) return;
    const msg = chatInput;
    setChatInput('');
    await askTrainer(msg);
  };

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-primary selection:text-bg">
      {/* Header */}
      <header className="border-b-2 border-primary py-8 px-8 flex justify-between items-end sticky top-0 bg-bg/95 backdrop-blur-md z-30">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-primary leading-none">AWAIS 65.0</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-text-dim mt-2 font-bold">Mission: Wedding Ready</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-black leading-none text-text">43</div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-text-dim font-bold">Days Remaining</div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="lg:grid lg:grid-cols-[300px_1fr_300px] lg:h-[calc(100vh-130px)] lg:overflow-hidden divide-x divide-border">
        
        {/* Left Sidebar: Stats (Always visible on large, dynamic on mobile) */}
        <aside className={`p-8 bg-bg flex flex-col gap-12 overflow-y-auto ${mobileView === 'stats' ? 'block' : 'hidden lg:flex'}`}>
          <div className="stat-block outline outline-1 outline-border p-6 rounded-none">
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold mb-4">Current Weight</div>
            <div className="text-6xl font-black text-text leading-none flex items-baseline">
              {currentWeight}
              <span className="text-xl text-text-dim ml-1 font-normal uppercase">kg</span>
            </div>
            <div className="h-1 bg-border mt-6 relative w-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="absolute inset-y-0 left-0 bg-primary"
              />
            </div>
          </div>

          <div className="stat-block">
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold mb-4">Goal Weight</div>
            <div className="text-6xl font-black text-primary leading-none flex items-baseline">
              {targetWeight}
              <span className="text-xl text-primary/50 ml-1 font-normal uppercase">kg</span>
            </div>
          </div>

          <div className="stat-block space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold mb-4">User Details</div>
            <p className="text-lg font-bold text-text">Age: 26</p>
            <p className="text-lg font-bold text-text">Height: 5.5'</p>
            <p className="text-sm font-medium text-text-dim italic mt-4">"Har mushkil ka hal exercise aur sahi diet mein hai."</p>
          </div>
        </aside>

        {/* Center: Workout (Machine specific focus) */}
        <main className={`bg-bg p-8 overflow-y-auto ${mobileView === 'workout' ? 'block' : 'hidden lg:block'}`}>
          <div className="flex justify-between items-center mb-10 border-b border-border pb-4">
            <div className="text-[14px] font-black uppercase tracking-[0.3em] text-primary">
              {selectedDay.day}: {selectedDay.focus}
            </div>
            {/* Day Selector for Desktop */}
            <div className="hidden xl:flex gap-1">
              {WEEKLY_PLAN.map(day => (
                <button 
                  key={day.day}
                  onClick={() => setSelectedDay(day)}
                  className={`w-8 h-8 flex items-center justify-center text-[10px] font-black border transition-all ${
                    selectedDay.day === day.day ? 'bg-primary text-bg border-primary' : 'border-border text-text-dim hover:border-text'
                  }`}
                >
                  {day.day.charAt(0)}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Day Selector for Mobile/Smaller grids */}
          <div className="xl:hidden flex gap-2 mb-8 overflow-x-auto pb-4 scrollbar-hide no-scrollbar border-b border-border">
            {WEEKLY_PLAN.map(day => (
              <button 
                  key={day.day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2 flex-shrink-0 text-[11px] font-black border uppercase tracking-widest transition-all ${
                    selectedDay.day === day.day ? 'bg-primary text-bg border-primary' : 'border-border text-text-dim'
                  }`}
              >
                {day.day}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {selectedDay.exercises.map((ex, idx) => (
              <motion.div 
                key={`${selectedDay.day}-${ex.name}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-surface p-8 border-l-4 border-primary/20 hover:border-primary transition-all group"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                  <div className="w-24 h-24 border-2 border-primary flex-shrink-0 flex items-center justify-center relative font-black text-[10px] tracking-tighter text-primary group-hover:bg-primary/10 transition-all">
                    <div className="absolute inset-0 border border-primary/20 m-1" />
                    {ex.duration ? 'TIME' : (ex.angle ? 'ANGLE' : 'EXC')}
                    <br />
                    {ex.duration || ex.angle?.split(' ')[1] || 'HARD'}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-black text-text uppercase tracking-tight">{ex.name}</h3>
                      {ex.sets && (
                        <div className="text-[12px] font-black text-primary bg-primary/10 px-3 py-1 border border-primary/20">
                          {ex.sets}S × {ex.reps}R
                        </div>
                      )}
                    </div>
                    
                    <p className="text-sm text-text-dim font-medium leading-relaxed mb-6">
                      {ex.machine ? `Using the ${ex.machine}. ` : ''}
                      {ex.angle || 'Follow standard form for maximum burn.'}
                    </p>

                    {ex.imageUrl && (
                      <div className="mb-6 rounded-2xl overflow-hidden bg-surface-dark border border-border shadow-2xl relative">
                        {/* Tab-like header */}
                        <div className="bg-bg/50 px-6 py-3 flex gap-6 border-b border-border">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary border-b-2 border-primary pb-1">Animation</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-text-dim/40 cursor-not-allowed">Video</span>
                        </div>
                        
                        <div className="relative aspect-video bg-black flex items-center justify-center min-h-[200px]">
                          {/* Built-in Loading State */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-dark z-0">
                            <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-dim animate-pulse">Preloading Animation...</div>
                          </div>

                          <img 
                            src={ex.imageUrl} 
                            alt={ex.name} 
                            className="w-full h-full object-contain relative z-10"
                            referrerPolicy="no-referrer"
                            style={{ opacity: 0 }}
                            onLoad={(e) => {
                              (e.target as HTMLImageElement).style.opacity = '1';
                              (e.target as HTMLImageElement).parentElement?.querySelector('.absolute.inset-0.flex')?.classList.add('hidden');
                            }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none'; // Hide the broken image completely
                              const loadingEl = target.parentElement?.querySelector('.absolute.inset-0.flex');
                              if (loadingEl) {
                                loadingEl.classList.remove('hidden');
                                loadingEl.innerHTML = `
                                  <div class="flex flex-col items-center justify-center p-8 text-center bg-surface-dark/90 backdrop-blur-md w-full h-full">
                                    <div class="w-12 h-12 border border-primary/30 flex items-center justify-center mb-4">
                                      <div class="w-6 h-6 bg-primary/20 animate-pulse"></div>
                                    </div>
                                    <div class="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Technical Preview</div>
                                    <div class="text-[8px] uppercase tracking-widest text-text-dim max-w-[150px]">Form Guide for ${ex.name} coming soon</div>
                                  </div>
                                `;
                              }
                            }}
                          />
                          <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-md px-2 py-1 rounded text-[8px] font-black text-primary uppercase tracking-tighter z-20">Live Demo</div>
                        </div>

                        <div className="p-4 bg-bg/30 text-center">
                           <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text">{ex.name}</h4>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                      {ex.tip && (
                        <div className="inline-block bg-primary text-bg px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-none">
                          INFO: {ex.tip}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </main>

        {/* Right Sidebar: Diet */}
        <aside className={`p-8 bg-bg overflow-y-auto ${mobileView === 'diet' ? 'block' : 'hidden lg:block'}`}>
          <div className="text-[14px] font-black uppercase tracking-[0.3em] text-primary mb-10 border-b border-border pb-4">
            Budget Diet Plan
          </div>

          <div className="space-y-10">
            {BUDGET_DIET.map((meal, idx) => (
              <div key={meal.type} className="border-b border-border pb-8 last:border-0">
                <div className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-4">{meal.type}</div>
                <div className="space-y-3">
                  {meal.items.map((item, i) => (
                    <div key={i} className="text-lg font-bold text-text leading-tight">{item}</div>
                  ))}
                </div>
                {meal.costNote && (
                  <div className="mt-6 text-xs text-text-dim font-bold italic uppercase tracking-wider flex items-center gap-2">
                    <div className="w-1 h-1 bg-primary" /> {meal.costNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Modern Static Bottom Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-primary text-bg px-8 py-3 flex gap-8 overflow-x-auto whitespace-nowrap z-20">
        <span className="text-xs font-black tracking-[0.1em] flex items-center gap-2">
          <div className="w-2 h-2 bg-bg animate-pulse" /> STATUS: ACTIVE
        </span>
        <span className="text-xs font-black tracking-[0.1em] border-l border-bg/20 pl-8">MODE: HARDCORE WEIGHT LOSS</span>
        <span className="text-xs font-black tracking-[0.1em] border-l border-bg/20 pl-8">TRAINER: AI PERSONAL COACH</span>
      </footer>

      {/* Floating Chat Interface */}
      <AnimatePresence>
        {showChat ? (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg lg:w-[400px] lg:left-auto lg:right-0 lg:border-l lg:border-border"
          >
            <div className="p-8 border-b-2 border-primary flex justify-between items-center bg-bg shrink-0">
               <h2 className="text-2xl font-black text-primary tracking-tighter italic uppercase">AI STRATEGY</h2>
               <button onClick={() => setShowChat(false)} className="bg-primary p-2 text-bg hover:scale-110 transition-all">
                 <X size={20} />
               </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide no-scrollbar">
              {chatMessages.length === 0 && (
                <div className="uppercase">
                  <p className="text-3xl font-black text-text leading-none mb-4 tracking-tighter">Ready for war, Awais?</p>
                  <p className="text-sm text-text-dim font-bold tracking-widest">Aapki shadi 43 days mein hai. No room for excuses.</p>
                </div>
              )}
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-6 max-w-[90%] text-sm font-black uppercase tracking-wider leading-relaxed ${
                    msg.role === 'user' ? 'bg-primary text-bg' : 'bg-surface text-text outline outline-1 outline-border'
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-surface p-6 font-black text-primary animate-pulse tracking-[0.3em] uppercase underline decoration-2 offset-4">
                    STRATEGIZING...
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-bg border-t border-border">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="ASK THE COMMANDER"
                  className="w-full bg-surface border-2 border-border p-6 font-black text-sm text-text uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-text-dim/30"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim() || isLoading}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 p-3 transition-all ${
                    chatInput.trim() && !isLoading ? 'text-primary' : 'text-text-dim/20'
                  }`}
                >
                  <Send size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <button
            onClick={() => setShowChat(true)}
            className="fixed bottom-12 right-8 w-16 h-16 bg-primary text-bg flex items-center justify-center hover:scale-110 transition-all z-[55] shadow-[0_0_30px_rgba(204,255,0,0.3)] group overflow-hidden"
          >
            <div className="absolute inset-x-0 bottom-0 top-full bg-bg/10 group-hover:top-0 transition-all duration-300" />
            <MessageSquare size={24} className="relative z-10" />
          </button>
        )}
      </AnimatePresence>

      {/* Mobile Nav Switcher */}
      <div className="lg:hidden fixed bottom-14 left-0 right-0 bg-surface/90 backdrop-blur-md border-t border-border flex justify-around p-3 z-20">
        <button onClick={() => setMobileView('stats')} className={`text-[10px] font-black uppercase tracking-widest ${mobileView === 'stats' ? 'text-primary underline' : 'text-text-dim'}`}>Stats</button>
        <button onClick={() => setMobileView('workout')} className={`text-[10px] font-black uppercase tracking-widest ${mobileView === 'workout' ? 'text-primary underline' : 'text-text-dim'}`}>Work</button>
        <button onClick={() => setMobileView('diet')} className={`text-[10px] font-black uppercase tracking-widest ${mobileView === 'diet' ? 'text-primary underline' : 'text-text-dim'}`}>Food</button>
      </div>

    </div>
  );
}
