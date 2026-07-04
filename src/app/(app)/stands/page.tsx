"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Shield, Flame, Radio, Calendar, Activity, Mic, Plus, Bell, ArrowLeft, Zap, ChevronDown, Camera, Sparkles } from "lucide-react";

/**
 * StandsPage Component
 * 
 * This is the main directory page for audio/interactive "Stands" in the Stimmung platform.
 * It contains:
 * - A Featured Hero card for the highest-performing live stand.
 * - A horizontally scrollable list of Live Stands using Tailwind's flex-scroll utility.
 * - Scheduled Stands listed with notification toggles.
 * - Creator Top Voices and My Clubs directory lists.
 * - A Floating Action Button (FAB) styled like X's layout to trigger the "Push Agenda" pop-up.
 */
export default function StandsPage() {
  const router = useRouter();
  
  // Modal State for agenda creation flow
  const [isPushAgendaOpen, setIsPushAgendaOpen] = useState(false);
  const [agendaTitle, setAgendaTitle] = useState("");
  const [heatLevel, setHeatLevel] = useState(50); // Represents debate temperature (0 = ice, 100 = fire)
  const [hasCover, setHasCover] = useState(false); // Optional visual backdrop configuration
  const [isMatchSelectOpen, setIsMatchSelectOpen] = useState(false); // Controls search filter dropdown
  
  // List of available matches that creators can link their Stand agenda to
  const availableMatches = [
    { team1: "MCI", team2: "ARS", logo1: "https://crests.football-data.org/65.svg", logo2: "https://crests.football-data.org/57.svg" },
    { team1: "LIV", team2: "CHE", logo1: "https://crests.football-data.org/64.svg", logo2: "https://crests.football-data.org/61.svg" },
    { team1: "MUN", team2: "TOT", logo1: "https://crests.football-data.org/66.svg", logo2: "https://crests.football-data.org/73.svg" }
  ];

  const [targetMatch, setTargetMatch] = useState(availableMatches[0]);

  /**
   * Submits the new Stand agenda and redirects the creator to their moderation workspace.
   */
  const handlePushAgenda = () => {
    router.push("/stands/moderate");
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto min-h-screen text-foreground bg-background relative overflow-hidden">
      {/* Background Radial Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2FE]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#FF4500]/5 blur-[120px] pointer-events-none" />

      <div className="p-4 md:p-8 space-y-12 relative z-10">
        
        {/* HERO SECTION: Featured Live Stand */}
        <motion.section 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full rounded-3xl overflow-hidden group border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black"
        >
          {/* Animated Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#00F2FE]/15 via-black to-[#FF4500]/15 z-0" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-1000 z-0 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/90 to-transparent z-10" />
          
          <div className="relative z-20 p-5 md:p-8 flex flex-col lg:flex-row items-end justify-between gap-6">
            <div className="max-w-2xl text-left">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/30 text-[9px] font-black tracking-widest text-[#FF4500] flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,69,0,0.15)] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500] animate-pulse" /> ON AIR
                </span>
                <span className="text-[9px] font-black text-[#00F2FE] tracking-widest bg-[#00F2FE]/10 px-3 py-1.5 rounded-full border border-[#00F2FE]/20 uppercase">
                  🔥 12.4K LISTENING
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-black text-foreground leading-tight mb-4 tracking-wide drop-shadow-md">
                Arsenal vs Man City:<br/>Title Decider Post-Match
              </h1>
              <p className="text-muted-foreground font-medium md:text-base max-w-xl mb-8">
                The biggest game of the season just ended. Tactical breakdowns, controversial VAR calls, and fan debates. Tap join to take the stage.
              </p>

              <div className="flex items-center gap-4">
                <Link href="/stands/1" className="bg-[#00F2FE] text-black font-black tracking-widest text-xs px-8 py-4 rounded-2xl hover:bg-white transition-all shadow-[0_0_25px_rgba(0,242,254,0.35)] hover:shadow-[0_0_35px_rgba(0,242,254,0.55)] hover:scale-105 active:scale-95 uppercase">
                  JOIN STAND
                </Link>
                <div className="flex -space-x-2">
                  <img className="w-8 h-8 rounded-full border border-black shadow-lg" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Host1" alt="Host"/>
                  <img className="w-8 h-8 rounded-full border border-black shadow-lg" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Host2" alt="Host"/>
                  <img className="w-8 h-8 rounded-full border border-black shadow-lg" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Host3" alt="Host"/>
                </div>
              </div>
            </div>

            {/* Featured Speakers Mini-list */}
            <div className="border border-white/5 bg-black/40 backdrop-blur-xl rounded-3xl p-5 w-full lg:w-auto min-w-[280px]">
              <h4 className="text-[9px] font-black text-gray-500 tracking-widest uppercase mb-4">ON STAGE</h4>
              <div className="space-y-4">
                {[
                  { name: "Gooner4Life", role: "HOST", active: true, seed: "Host1" },
                  { name: "CityZenX", role: "CO-HOST", active: false, seed: "Host2" },
                  { name: "TacticsGuy", role: "SPEAKER", active: false, seed: "Host3" }
                ].map((speaker, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border border-white/10 overflow-hidden bg-[#1A1A1A]">
                      <img className="w-full h-full object-cover" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${speaker.seed}`} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-foreground">{speaker.name}</p>
                      <p className={`text-[8px] font-black tracking-wider uppercase ${speaker.active ? 'text-[#00F2FE]' : 'text-muted-foreground/60'}`}>{speaker.role}</p>
                    </div>
                    {speaker.active && <Mic className="w-3.5 h-3.5 text-[#00F2FE] ml-auto animate-pulse" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* LIVE NOW SECTION - Highly Compact Cards */}
        <section id="live-now" className="scroll-mt-32 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h2 className="text-sm font-black tracking-widest text-foreground flex items-center gap-2 uppercase">
              <Flame className="w-4 h-4 text-[#FF4500]" />
              Live Stands
            </h2>
          </div>

          <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar w-full scroll-smooth">
            {[
              { id: "1", title: "Liverpool post-match: Salah MVP debate", listeners: "5.2K", bg: "https://images.unsplash.com/photo-1518605368461-1ee12523b1c4?q=80&w=1000", host: "LFCFanTV", seed: "E" },
              { id: "2", title: "VAR controversy: Every big call discussed", listeners: "3.1K", bg: "https://images.unsplash.com/photo-1552318965-6e6be7484ada?q=80&w=1000", host: "TheRef", seed: "I" },
              { id: "3", title: "Transfer Rumors: Mbappe to Madrid?", listeners: "1.8K", bg: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000", host: "MadridistaHQ", seed: "M1" },
              { id: "4", title: "Serie A Title Race: Inter's dominance", listeners: "950", bg: "https://images.unsplash.com/photo-1574629810360-7efbb1925846?q=80&w=1000", host: "CalcioTalk", seed: "S1" }
            ].map(card => (
              <Link href={`/stands/${card.id}`} key={card.id} className="block group shrink-0 w-[240px] md:w-[280px]">
                <div className="aspect-[1.4] rounded-2xl overflow-hidden relative border border-white/5 bg-black/40 backdrop-blur-md group-hover:border-[#00F2FE]/30 transition-all group-hover:shadow-[0_0_35px_rgba(0,242,254,0.1)] flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                  <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('${card.bg}')` }} />
                  
                  <div className="relative z-20 p-4 flex flex-col h-full justify-between text-left">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/30 text-[7px] font-black text-[#FF4500] flex items-center gap-1 uppercase tracking-widest shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500] animate-pulse" /> Live
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-black/50 border border-white/10 backdrop-blur-md text-[7px] font-black text-foreground tracking-widest">
                        {card.listeners}
                      </span>
                    </div>

                    <div className="mt-auto space-y-2">
                      <h3 className="text-xs font-black text-foreground leading-tight line-clamp-2 group-hover:text-[#00F2FE] transition-colors">
                        {card.title}
                      </h3>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <img className="w-4 h-4 rounded-full border border-white/10 shrink-0" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${card.seed}`} alt="host" />
                          <span className="text-[7.5px] text-muted-foreground font-black uppercase tracking-widest truncate">{card.host}</span>
                        </div>
                        <span className="px-2.5 py-0.5 bg-white/5 group-hover:bg-[#00F2FE] text-foreground group-hover:text-black font-black text-[8px] tracking-widest uppercase rounded-full transition-colors border border-white/5 group-hover:border-transparent">
                          JOIN
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SCHEDULED SECTION */}
        <section id="scheduled" className="scroll-mt-32 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h2 className="text-sm font-black tracking-widest text-foreground uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FFB300]" />
              Scheduled Today
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { time: "19:00", title: "UCL Semi-final Preview", relative: "In 2h 15m" },
              { time: "20:30", title: "Transfer Deadline Talk", relative: "In 3h 45m" },
              { time: "22:00", title: "La Liga Title Race", relative: "In 5h 15m" }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-all group cursor-pointer text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-black/60 flex flex-col items-center justify-center border border-white/10 shadow-inner shrink-0 group-hover:border-[#FFB300]/30 transition-colors">
                  <span className="text-xs font-black text-muted-foreground">{item.time}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-foreground text-sm group-hover:text-[#FFB300] transition-colors truncate">{item.title}</h4>
                  <p className="text-[9px] text-[#FFB300] font-black uppercase tracking-widest mt-1">{item.relative}</p>
                </div>
                <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5 shrink-0">
                  <Bell className="w-3.5 h-3.5 text-foreground" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* COMPACT TOP VOICES & MY CLUBS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* TOP VOICES */}
          <section id="trending" className="scroll-mt-32 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <h2 className="text-xs font-black tracking-widest text-foreground uppercase flex items-center gap-2">
                <Mic className="w-3.5 h-3.5 text-[#00FF66]" />
                Top Voices
              </h2>
              <span className="text-[8px] text-muted-foreground font-black hover:text-foreground cursor-pointer transition-colors uppercase tracking-widest">Discover</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: "Gooner4Life", followers: "12.4K Fans", seed: "Gooner", following: false },
                { name: "TacticsGuy", followers: "8.2K Fans", seed: "Tactics", following: false },
                { name: "MadridistaHQ", followers: "5.9K Fans", seed: "MadridHQ", following: true }
              ].map((creator, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-white/5 border border-white/5 p-2.5 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer text-left">
                  <div className="w-8 h-8 rounded-full border border-white/10 shrink-0 overflow-hidden bg-black/60">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${creator.seed}`} alt="Creator" className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-foreground text-xs truncate">{creator.name}</h4>
                    <p className="text-[8px] text-muted-foreground/60 font-black uppercase tracking-widest mt-0.5 truncate">{creator.followers}</p>
                  </div>
                  <button className={`px-3 py-1 rounded-full text-[8px] font-black tracking-widest transition-all shrink-0 ${
                    creator.following 
                      ? "border border-white/10 text-foreground hover:bg-white/5" 
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                    {creator.following ? "FOLLOWING" : "FOLLOW"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* MY CLUBS */}
          <section id="my-clubs" className="scroll-mt-32 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <h2 className="text-xs font-black tracking-widest text-foreground uppercase flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-gray-400" />
                My Clubs
              </h2>
              <span className="text-[8px] text-muted-foreground font-black hover:text-foreground cursor-pointer transition-colors uppercase tracking-widest">Manage</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: "Liverpool FC", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", live: "2 LIVE ROOMS", active: true, color: "text-[#00F2FE]" },
                { name: "Arsenal FC", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", live: "1 LIVE ROOM", active: true, color: "text-[#FF4500]" },
                { name: "Tottenham Hotspur", logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg", live: "NO ROOMS", active: false, color: "text-muted-foreground/60" }
              ].map((club, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-white/5 border border-white/5 p-2.5 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer text-left">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1.5 shrink-0 border border-white/10 shadow-inner">
                    <img src={club.logo} alt="Club" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-foreground truncate">{club.name}</h4>
                    <p className={`text-[8px] font-black mt-0.5 flex items-center gap-1 uppercase tracking-widest truncate ${club.color}`}>
                      {club.active && <span className={`w-1.5 h-1.5 rounded-full bg-current ${idx === 0 ? 'animate-pulse' : ''}`} />}
                      {club.live}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </div>

      {/* Floating Action Button (FAB) - Twitter/X style */}
      <button 
        onClick={() => setIsPushAgendaOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-[#00F2FE] text-black w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:shadow-[0_0_30px_rgba(0,242,254,0.65)] hover:scale-110 active:scale-95 transition-all cursor-pointer border border-[#00F2FE]/20"
        title="Push Agenda"
      >
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>

      {/* Push Agenda Form Overlay Modal */}
      <AnimatePresence>
        {isPushAgendaOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            {/* Click outside to close */}
            <div className="absolute inset-0" onClick={() => setIsPushAgendaOpen(false)} />
            
            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#0c0c0c] border border-white/10 rounded-[2rem] p-6 shadow-[0_0_50px_rgba(0,242,254,0.15)] flex flex-col gap-5 max-h-[85vh] overflow-y-auto z-10"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <button 
                  onClick={() => setIsPushAgendaOpen(false)}
                  className="group w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-white/70 group-hover:text-white" />
                </button>
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#00F2FE] animate-pulse" />
                  <span className="text-xs font-black tracking-widest uppercase">Push Agenda</span>
                </div>
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 bg-black">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aye" alt="Avatar" className="w-full h-full animate-pulse-slow" />
                </div>
              </div>

              {/* 
                Match Selection Dropdown Component:
                Allows the creator to attach their stand to a specific live or upcoming match.
                Clicking toggles `isMatchSelectOpen` state to reveal the dropdown options list.
              */}
              <div className="relative">
                <div 
                  onClick={() => setIsMatchSelectOpen(!isMatchSelectOpen)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between hover:bg-white/10 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2.5">
                      <img src={targetMatch.logo1} className="w-7 h-7 rounded-full bg-white/10 p-0.5 border border-white/10" />
                      <img src={targetMatch.logo2} className="w-7 h-7 rounded-full bg-white/10 p-0.5 border border-white/10 z-10" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider text-white">
                      {targetMatch.team1} <span className="text-white/30 mx-0.5">VS</span> {targetMatch.team2}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/70 transition-transform duration-300 ${isMatchSelectOpen ? 'rotate-180' : ''}`} />
                </div>

                {isMatchSelectOpen && (
                  <div className="absolute top-full mt-2 left-0 w-full bg-[#121212] border border-white/10 rounded-2xl p-1.5 shadow-2xl z-50">
                    {availableMatches.map((m, idx) => (
                      <div 
                        key={idx}
                        onClick={() => { setTargetMatch(m); setIsMatchSelectOpen(false); }}
                        className="w-full p-2.5 flex items-center gap-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <div className="flex -space-x-1.5">
                          <img src={m.logo1} className="w-6 h-6 rounded-full bg-white/10 p-0.5" />
                          <img src={m.logo2} className="w-6 h-6 rounded-full bg-white/10 p-0.5 z-10" />
                        </div>
                        <span className="font-bold uppercase tracking-wider text-white text-xs">
                          {m.team1} <span className="text-white/30">VS</span> {m.team2}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Agenda Headline Input */}
              <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black tracking-widest text-white/55 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Headline
                  </span>
                  <span className={`text-[8px] font-mono font-bold ${agendaTitle.length > 35 ? 'text-red-500' : 'text-white/40'}`}>{agendaTitle.length}/40</span>
                </div>
                <textarea 
                  placeholder="E.g. PALMER IS THE SYSTEM." 
                  maxLength={40}
                  rows={2}
                  value={agendaTitle}
                  onChange={(e) => setAgendaTitle(e.target.value)}
                  className="w-full bg-transparent border-none p-0 text-xl font-black uppercase tracking-tighter focus:outline-none focus:ring-0 placeholder:text-white/10 resize-none text-white leading-tight"
                />
              </div>

              {/* Cover evidence selection */}
              <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black tracking-widest text-white/55 uppercase flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-white/40" /> Evidence
                  </span>
                  <span className="text-[7px] text-white/40 tracking-wider font-mono">OPTIONAL</span>
                </div>
                <button 
                  onClick={() => setHasCover(!hasCover)}
                  className={`w-full aspect-[2.4] rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 overflow-hidden relative group ${hasCover ? 'border-[#00F2FE]/50 bg-[#00F2FE]/5' : 'border-white/10 border-dashed bg-white/[0.01] hover:border-white/20 hover:bg-white/5'}`}
                >
                  <Camera className={`w-5 h-5 ${hasCover ? 'text-[#00F2FE]' : 'text-white/30'}`} />
                  <span className={`text-[9px] font-black tracking-wider uppercase ${hasCover ? 'text-[#00F2FE]' : 'text-white/30'}`}>
                    {hasCover ? "EVIDENCE ATTACHED" : "ADD SCREENSHOT / CLIP"}
                  </span>
                </button>
              </div>

              {/* Heat Slider */}
              <div className="flex flex-col gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 text-left relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-[9px] font-black tracking-widest text-white/55 uppercase flex items-center gap-1.5">
                    <Flame className={`w-3.5 h-3.5 ${heatLevel > 70 ? 'text-red-500 animate-pulse' : heatLevel > 30 ? 'text-yellow-400' : 'text-[#00F2FE]'}`} /> 
                    Temperature
                  </span>
                  <span className="text-xs font-black font-mono text-white/80">{heatLevel}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={heatLevel}
                  onChange={(e) => setHeatLevel(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/15 rounded-full appearance-none cursor-pointer outline-none relative z-10"
                  style={{ 
                    background: `linear-gradient(to right, ${heatLevel > 70 ? '#FF3B30' : heatLevel > 30 ? '#FFCC00' : '#00F2FE'} ${heatLevel}%, rgba(255,255,255,0.1) ${heatLevel}%)` 
                  }}
                />
              </div>

              {/* Action Buttons */}
              <button 
                onClick={handlePushAgenda}
                disabled={!agendaTitle.trim()}
                className="w-full bg-[#00F2FE] disabled:bg-white/10 disabled:text-white/30 text-black font-black tracking-widest text-xs py-3.5 rounded-2xl hover:bg-white transition-all shadow-[0_0_20px_rgba(0,242,254,0.25)] uppercase mt-2"
              >
                Push Agenda
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
