"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Shield, Flame, Radio, Calendar, Activity, Mic, Plus, Bell } from "lucide-react";

export default function StandsPage() {
  const [activeTab, setActiveTab] = useState("live-now");

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto min-h-screen text-foreground bg-background relative overflow-hidden">
      {/* Background Radial Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F2FE]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#FF4500]/5 blur-[120px] pointer-events-none" />

      {/* Sticky Header Navigation Ribbon */}
      <div className="sticky top-0 z-50 bg-[#020202]/85 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-2 overflow-x-auto pb-2 hover-scrollbar hide-scrollbar-mobile flex-1">
          {[
            { id: "live-now", label: "LIVE NOW", icon: Radio, activeColor: "bg-[#00F2FE]/10 border-[#00F2FE]/30 text-[#00F2FE] shadow-[0_0_20px_rgba(0,242,254,0.15)]" },
            { id: "scheduled", label: "SCHEDULED", icon: Calendar, activeColor: "bg-[#FFB300]/10 border-[#FFB300]/30 text-[#FFB300] shadow-[0_0_20px_rgba(255,179,0,0.15)]" },
            { id: "trending", label: "TOP VOICES", icon: Activity, activeColor: "bg-[#00FF66]/10 border-[#00FF66]/30 text-[#00FF66] shadow-[0_0_20px_rgba(0,255,102,0.15)]" },
            { id: "my-clubs", label: "MY CLUBS", icon: Shield, activeColor: "bg-white/10 border-white/20 text-white" },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`px-5 py-2 rounded-full border text-xs font-black tracking-widest flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive 
                    ? tab.activeColor 
                    : "border-white/5 text-muted-foreground/60 hover:bg-white/5 hover:text-foreground"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${tab.id === 'live-now' && isActive ? 'animate-pulse' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Create Stand Button */}
        <Link 
          href="/stands/create"
          className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#00F2FE]/40 hover:border-[#00F2FE] text-foreground hover:text-black hover:bg-[#00F2FE] font-black text-xs tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(0,242,254,0.1)] hover:shadow-[0_0_25px_rgba(0,242,254,0.3)] shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Push Agenda
        </Link>
      </div>

      <div className="p-4 md:p-8 space-y-16 relative z-10">
        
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
          
          <div className="relative z-20 p-6 md:p-12 flex flex-col lg:flex-row items-end justify-between gap-8 min-h-[420px]">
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
            <span className="text-[10px] text-muted-foreground font-black hover:text-foreground cursor-pointer transition-colors uppercase tracking-widest">View All</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[
              { id: "1", title: "Liverpool post-match: Salah MVP debate", listeners: "5.2K", bg: "https://images.unsplash.com/photo-1518605368461-1ee12523b1c4?q=80&w=1000", host: "LFCFanTV", seed: "E" },
              { id: "2", title: "VAR controversy: Every big call discussed", listeners: "3.1K", bg: "https://images.unsplash.com/photo-1552318965-6e6be7484ada?q=80&w=1000", host: "TheRef", seed: "I" },
              { id: "3", title: "Transfer Rumors: Mbappe to Madrid?", listeners: "1.8K", bg: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000", host: "MadridistaHQ", seed: "M1" },
              { id: "4", title: "Serie A Title Race: Inter's dominance", listeners: "950", bg: "https://images.unsplash.com/photo-1574629810360-7efbb1925846?q=80&w=1000", host: "CalcioTalk", seed: "S1" }
            ].map(card => (
              <Link href={`/stands/${card.id}`} key={card.id} className="block group">
                <div className="aspect-[1.4] rounded-2xl overflow-hidden relative border border-white/5 bg-black/40 backdrop-blur-md group-hover:border-[#00F2FE]/30 transition-all group-hover:shadow-[0_0_35px_rgba(0,242,254,0.1)] flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                  <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('${card.bg}')` }} />
                  
                  <div className="relative z-20 p-4 flex flex-col h-full justify-between text-left">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/30 text-[7px] font-black text-[#FF4500] flex items-center gap-1 uppercase tracking-widest shadow-lg">
                        <span className="w-1 h-1 rounded-full bg-[#FF4500] animate-pulse" /> Live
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
            <span className="text-[10px] text-muted-foreground font-black hover:text-foreground cursor-pointer transition-colors uppercase tracking-widest">See all</span>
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

        {/* COMPACT TOP VOICES & MY CLUBS (Reduced space layout) */}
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
                      {club.active && <span className={`w-1 h-1 rounded-full bg-current ${idx === 0 ? 'animate-pulse' : ''}`} />}
                      {club.live}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
