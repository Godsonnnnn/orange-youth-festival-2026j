import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { motion } from "motion/react";
import { Calendar, MapPin, Users, Award, Bell, ArrowRight, Clock, Star, Zap, Megaphone, Ticket, Handshake, BookOpen, Trophy, Sparkles, MessageSquare } from "lucide-react";
import { PatternBackground, PatternCornerAccent, PatternDivider, PatternHeroOverlay } from "./AfricanPatterns";
import { UserProfile } from "../types";

function AfricanCardPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-overlay overflow-hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <pattern id="tribal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 0 20 L 20 0 L 40 20 L 20 40 Z M 20 0 L 20 40 M 0 20 L 40 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="2.5" fill="currentColor" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#tribal-grid)" />
      </svg>
    </div>
  );
}

export default function Dashboard({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { currentUser, announcements, sessions, runSmartMatching, matches, isMatchingLoading, sendConnectionRequest } = useApp();
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  // Calculate official Countdown ticker to 19th Aug 2026
  useEffect(() => {
    const targetDate = new Date("2026-08-19T09:00:00Z").getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days: d, hours: h, mins: m, secs: s });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Quick matchmaking on reload
  useEffect(() => {
    if (currentUser && matches.length === 0) {
      runSmartMatching();
    }
  }, [currentUser]);

  const ongoingSessions = sessions.filter(s => s.isNow || s.isNext);

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 py-3">
      {/* Dynamic Notification Center / Priority Banner - Styling identical to Design HTML Important Update */}
      {announcements.some(a => a.type === "priority") && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[24px] bg-[#9D072A] p-6 shadow-sm text-white flex-1 border border-red-900/10"
        >
          <div className="flex items-center gap-3 mb-4">
            <Megaphone className="w-5 h-5 text-white animate-bounce" />
            <div className="leading-tight">
              <h3 className="font-display font-semibold text-base text-white">Important Update</h3>
              <p className="text-[9px] uppercase tracking-wider text-white/70">Secretariat Bulletin Dispatch</p>
            </div>
            <span className="text-xs text-white/60 ml-auto font-mono">
              {new Date(announcements.find(a => a.type === "priority")?.timestamp || "").toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <h4 className="font-display font-bold text-sm text-white/95 leading-snug mb-2">{announcements.find(a => a.type === "priority")?.title}</h4>
          <p className="text-sm leading-relaxed mb-4 text-white/90">
            {announcements.find(a => a.type === "priority")?.content}
          </p>
          <button 
            onClick={() => setActiveTab("schedule")} 
            className="px-4 py-2 bg-white/20 hover:bg-white/30 transition-colors rounded-xl text-xs font-bold text-white cursor-pointer font-sans"
          >
            Read Full Bulletin Agenda
          </button>
        </motion.div>
      )}

      {/* Main African Renaissance Hero Banner with Vibrant Gradient */}
      <section 
        className="rounded-[32px] p-8 md:p-10 flex flex-col justify-center relative overflow-hidden text-white shadow-md border border-[#F7B346]/10"
        style={{ background: "linear-gradient(135deg, #7C3602 0%, #9D072A 100%)" }}
      >
        {/* Dynamic hand-drawn African design system watermark layers from original file */}
        <PatternHeroOverlay opacity={0.12} color1="#F7B346" color2="#7D2272" className="absolute -right-24 -bottom-48 w-[480px] h-[600px]" />
        <PatternBackground opacity={0.08} color1="#F7B346" color2="#F06D01" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-lg">
            <span className="bg-white/10 text-white border border-white/20 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase font-sans">
              Youth Arise Organisation
            </span>
            <h1 className="text-3xl md:text-[48px] font-display font-bold tracking-tight leading-none uppercase">
              Innovating for Sovereignty
            </h1>
            <p className="text-lg opacity-90 font-light leading-relaxed max-w-lg font-sans">
              African Youth as Architects of Agenda 2063. Day 3 of the Festival.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-white/80 mt-2 font-sans">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-white" /> 19th – 23rd August 2026</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-white" /> Valley View University, Accra</span>
            </div>
          </div>

          {/* Countdown Clock Panel with Premium glass elements and pattern overlays */}
          <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl border border-white/20 self-start md:self-auto flex flex-col items-center min-w-[210px] shadow-sm relative overflow-hidden">
            <PatternBackground opacity={0.14} color1="#F7B346" color2="#F06D01" className="absolute inset-0" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/95 mb-2 flex items-center gap-1.5 font-sans relative z-10">
              <Clock className="w-4 h-4 text-white" /> SYMPOSIUM COUNTDOWN
            </span>
            <div className="flex gap-3 text-center relative z-10">
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-mono">{countdown.days}</span>
                <span className="text-[9px] text-white/75 uppercase font-medium">Days</span>
              </div>
              <span className="text-white/60 text-xl font-bold">:</span>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-mono">{countdown.hours}</span>
                <span className="text-[9px] text-white/75 uppercase font-medium">Hrs</span>
              </div>
              <span className="text-white/60 text-xl font-bold">:</span>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-mono">{countdown.mins}</span>
                <span className="text-[9px] text-white/75 uppercase font-medium">Mins</span>
              </div>
              <span className="text-white/60 text-xl font-bold">:</span>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-mono text-[#F7B346]">{countdown.secs}</span>
                <span className="text-[9px] text-[#F7B346] uppercase font-bold">Secs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative separating line */}
      <PatternDivider color1="#F06D01" color2="#7C3602" className="my-2" />

      {/* Quick Action Bento Grid with custom rounded values */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          { 
            label: "My Digital Badge", 
            desc: "Show QR Passport", 
            tab: "badge", 
            gradient: "from-[#F06D01] to-[#F7B346]", 
            shadow: "shadow-[0_8px_20px_rgba(240,109,1,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(240,109,1,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Ticket className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Peers Directory", 
            desc: "Connect Hub Floor", 
            tab: "directory", 
            gradient: "from-[#7D2272] to-[#9D072A]", 
            shadow: "shadow-[0_8px_20px_rgba(125,34,114,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(125,34,114,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Handshake className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Symposium Agenda", 
            desc: "Daily Track Details", 
            tab: "schedule", 
            gradient: "from-[#9D072A] to-[#F06D01]", 
            shadow: "shadow-[0_8px_20px_rgba(157,7,42,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(157,7,42,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Calendar className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Policy Labs", 
            desc: "Resolution Builder", 
            tab: "labs", 
            gradient: "from-[#7C3602] to-[#9D072A]", 
            shadow: "shadow-[0_8px_20px_rgba(124,54,2,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(124,54,2,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <BookOpen className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Impact Dashboard", 
            desc: "Secretariat & Stats", 
            tab: "admin", 
            gradient: "from-[#F7B346] to-[#F06D01]", 
            shadow: "shadow-[0_8px_20px_rgba(247,179,70,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(247,179,70,0.30)]",
            textColor: "text-[#7C3602]", 
            descColor: "text-[#7C3602]/85",
            icon: <Trophy className="w-8 h-8 text-[#7C3602]" />, 
            iconBg: "bg-[#7C3602]/10" 
          },
          { 
            label: "Messages", 
            desc: "Consensus Chat", 
            tab: "messaging", 
            gradient: "from-[#9D072A] to-[#7D2272]", 
            shadow: "shadow-[0_8px_20px_rgba(157,7,42,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(157,7,42,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <MessageSquare className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Resources", 
            desc: "Library & Assets", 
            tab: "labs", 
            gradient: "from-[#7C3602] to-[#F06D01]", 
            shadow: "shadow-[0_8px_20px_rgba(124,54,2,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(124,54,2,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <BookOpen className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Notifications", 
            desc: "Live Bulletins", 
            tab: "dashboard", 
            gradient: "from-[#F06D01] to-[#9D072A]", 
            shadow: "shadow-[0_8px_20px_rgba(240,109,1,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(240,109,1,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Bell className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Startup Hub", 
            desc: "African Expo", 
            tab: "exhibitors", 
            gradient: "from-[#7D2272] to-[#F7B346]", 
            shadow: "shadow-[0_8px_20px_rgba(125,34,114,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(125,34,114,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Zap className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          },
          { 
            label: "Innovation Labs", 
            desc: "Aspirations Sandbox", 
            tab: "labs", 
            gradient: "from-[#7C3602] to-[#F7B346]", 
            shadow: "shadow-[0_8px_20px_rgba(124,54,2,0.15)]", 
            hoverShadow: "hover:shadow-[0_15px_30px_rgba(124,54,2,0.30)]",
            textColor: "text-white", 
            descColor: "text-white/80",
            icon: <Sparkles className="w-8 h-8 text-white" />, 
            iconBg: "bg-white/15" 
          }
        ].map((act, idx) => (
          <motion.button
            key={idx}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(act.tab)}
            className={`p-6 rounded-[24px] text-left flex flex-col justify-between cursor-pointer border-none h-36 relative overflow-hidden transition-all duration-300 group ${act.textColor} ${act.shadow} ${act.hoverShadow}`}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${act.gradient} transition-all duration-300 group-hover:brightness-105 group-hover:saturate-110`} />
            
            {/* Traditional African Geometric over-laid pattern details */}
            <AfricanCardPattern />

            {/* Inner text content relative layout */}
            <div className="relative z-10 flex flex-col h-full justify-between w-full">
              <div className={`p-2 rounded-xl inline-block self-start ${act.iconBg}`}>
                {act.icon}
              </div>
              <div className="mt-2 text-left">
                <h3 className="font-display font-semibold text-[15px] xl:text-[16px] tracking-tight leading-tight" style={{ color: "inherit" }}>
                  {act.label}
                </h3>
                <p className={`text-[10px] opacity-90 mt-0.5 font-medium font-sans ${act.descColor || 'text-white/80'}`}>
                  {act.desc}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Decorative separating line */}
      <PatternDivider color1="#7D2272" color2="#F7B346" className="my-4" />

      {/* Main Bottom Split Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Side: Live Workshop Placements matching Now & Next design */}
        <div className="md:col-span-2 space-y-4">
          
          <div className="rounded-[24px] bg-white p-6 shadow-sm border border-orange-100 flex flex-col gap-4 font-sans relative overflow-hidden">
            <PatternCornerAccent position="top-right" opacity={0.08} color1="#F06D01" color2="#7D2272" />
            <div className="relative z-10 flex justify-between items-center">
              <h3 className="font-display font-semibold text-[24px]" style={{ color: "#7C3602" }}>Now & Next Sessions</h3>
              <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-1 rounded">LIVE</span>
            </div>

            <div className="space-y-4">
              {ongoingSessions.map((session, sidx) => {
                const colors = sidx % 2 === 0 
                  ? { border: "border-l-4 border-orange-500", bg: "bg-orange-50/50" } 
                  : { border: "border-l-4 border-purple-500", bg: "bg-white" };
                return (
                  <div key={session.id} className={`flex gap-4 p-3.5 rounded-2xl ${colors.border} ${colors.bg} transition-all`}>
                    <div className="text-center min-w-[55px] border-r border-slate-100 pr-3">
                      <p className="text-xs font-bold text-slate-850 font-mono">{session.time.split(" ")[0] || "09:00"}</p>
                      <p className="text-[9px] uppercase text-slate-400 font-semibold tracking-wider font-mono">GMT</p>
                    </div>
                    <div className="flex-1 min-w-0 font-sans">
                      <h4 className="font-display font-semibold text-[18px] text-slate-900 leading-snug">{session.title}</h4>
                      <p className="text-[11px] opacity-70 mt-0.5 text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#7C3602]" /> {session.venue} • {session.duration} • Co-led by <span className="font-semibold text-oyf-heritage">{session.speakerNames[0]}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* User Score Performance Widget */}
          <motion.div 
            whileHover={{ y: -4, scale: 1.01 }}
            className="rounded-[24px] p-6 shadow-[0_8px_20px_rgba(157,7,42,0.15)] hover:shadow-[0_15px_30px_rgba(157,7,42,0.30)] transition-all duration-300 relative overflow-hidden group text-white bg-gradient-to-br from-[#9D072A] to-[#7C3602] space-y-4 font-sans border-none"
          >
            {/* Background transition wrapper */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#9D072A] to-[#7C3602] transition-all duration-300 group-hover:brightness-105 group-hover:saturate-110" />
            <AfricanCardPattern />

            <div className="relative z-10 space-y-4 text-left">
              <h3 className="font-display font-bold text-[18px] text-white">Continental Networking Activity Indicator</h3>
              <div className="flex items-center justify-between font-sans">
                <div className="flex items-center gap-3">
                  <div className="bg-white/15 p-2.5 rounded-2xl flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-[#F7B346]" />
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Credited points index</p>
                    <p className="text-lg font-black font-display text-white">{currentUser?.networkingScore || 100} Points</p>
                  </div>
                </div>
                <div className="bg-white/10 px-4 py-2 rounded-xl text-center border border-white/10">
                  <span className="text-[9px] uppercase tracking-wider text-white/70 block font-semibold">Tier status</span>
                  <span className="text-xs font-bold text-[#F7B346]">African Youth Leaders Catalyst</span>
                </div>
              </div>
              <p className="text-[11px] text-white/80 leading-relaxed font-sans flex items-start gap-1">
                <Sparkles className="w-4 h-4 text-[#F7B346] shrink-0 mt-0.5" />
                <span>You accumulate networking authority marks dynamically by exchanging greetings with regional peers. Joining policy lab brainstorm sessions deposits **+15 Points** credentials into your badge instantly.</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: AI Smart Matching with Design style */}
        <motion.div 
          whileHover={{ y: -4, scale: 1.01 }}
          className="rounded-[24px] shadow-[0_8px_20px_rgba(125,34,114,0.15)] hover:shadow-[0_15px_30px_rgba(125,34,114,0.30)] flex flex-col h-full relative overflow-hidden group text-white bg-gradient-to-br from-[#7D2272] to-[#F06D01] border-none font-sans"
        >
          {/* Background transition wrapper */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#7D2272] to-[#F06D01] transition-all duration-300 group-hover:brightness-105 group-hover:saturate-110" />
          <AfricanCardPattern />

          <div className="relative z-10 flex flex-col h-full p-6">
            <div className="pb-4 border-b border-white/10 flex justify-between items-center">
              <h3 className="font-display font-bold text-[18px] text-white">AI Smart Matching</h3>
              <button 
                onClick={runSmartMatching}
                disabled={isMatchingLoading}
                className="text-[10px] font-black uppercase tracking-wide bg-white/20 px-2.5 py-1 rounded-md cursor-pointer hover:bg-white/30 border border-white/10 active:scale-95 transition-all font-sans text-white animate-none"
              >
                Recalc
              </button>
            </div>

            <div className="flex-1 pt-4 flex flex-col gap-3 font-sans">
              <p className="text-xs italic text-white/80 mb-1 text-left">
                "{currentUser?.fullName.split(" ")[0]}, based on your background and alignment interests, you should meet:"
              </p>

              {isMatchingLoading ? (
                <div className="space-y-3 py-12 text-center text-white/70">
                  <div className="w-8 h-8 rounded-full border-2 border-white border-t-transparent animate-spin mx-auto"></div>
                  <p className="text-xs font-medium animate-pulse mt-1">Sorting African catalysts...</p>
                </div>
              ) : matches.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-white/20 rounded-xl space-y-2">
                  <p className="text-xs text-white/70">Complete your details to calculate instant matches!</p>
                </div>
              ) : (
                <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
                  {matches.slice(0, 3).map((item) => (
                    <div 
                      key={item.profile.id} 
                      onClick={() => setActiveTab("directory")}
                      className="flex items-center gap-4 p-3 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/15 hover:border-white/10 transition-all cursor-pointer font-sans"
                    >
                      <img 
                        src={item.profile.profilePhoto} 
                        alt={item.profile.fullName} 
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/15"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-white truncate font-sans">{item.profile.fullName}</h5>
                          <span className="text-[9px] bg-[#F7B346]/20 text-[#F7B346] px-1.5 py-0.5 rounded font-mono font-bold">{item.score}%</span>
                        </div>
                        <p className="text-[10px] text-white/70 truncate font-sans">{item.profile.position} • {item.profile.country}</p>
                      </div>
                      <MessageSquare className="w-4 h-4 text-[#F7B346]" />
                    </div>
                  ))}
                </div>
              )}

              {/* AI Prompt Concierge with direct workspace redirect */}
              <div className="mt-auto p-4 bg-white/10 rounded-2xl text-center border border-white/10">
                <p className="text-[11px] text-[#F7B346] font-bold mb-2 uppercase tracking-wide">AI Prompt Concierge</p>
                <button 
                  onClick={() => setActiveTab("concierge")}
                  className="w-full py-2 bg-[#F7B346] rounded-lg text-xs font-bold text-[#7C3602] cursor-pointer hover:bg-[#ffe082] transition-all font-sans border-none shadow-[0_2px_10px_rgba(247,179,70,0.2)]"
                >
                  "Who should I meet today?"
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
