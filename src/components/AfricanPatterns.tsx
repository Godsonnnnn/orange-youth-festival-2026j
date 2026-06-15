import React from "react";

// Official OYF Palette:
// Deep Brown: #7C3602
// Festival Red: #9D072A
// Festival Orange: #F06D01
// Golden Amber: #F7B346
// Cream: #FDECCE
// Royal Purple: #7D2272

export interface PatternProps {
  className?: string;
  opacity?: number;
  color1?: string; // default gold #F7B346 or orange #F06D01
  color2?: string; // default purple #7D2272
}

/**
 * 1. PatternBackground
 * Renders an elegant, continuous micro-pattern containing tribal geometric elements
 * with low opacity as a repeatable background overlay on containers.
 */
export function PatternBackground({
  className = "",
  opacity = 0.08,
  color1 = "#F7B346",
  color2 = "#7D2272",
}: PatternProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none mix-blend-overlay overflow-hidden ${className}`} style={{ opacity }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="african-heritage-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Triangular chevron motif */}
            <path d="M 10 20 L 20 5 L 30 20 Z" fill="none" stroke={color1} strokeWidth="1.2" />
            <path d="M 14 20 L 20 10 L 26 20 Z" fill="none" stroke={color1} strokeWidth="0.8" />
            
            {/* Concentric square spiral (Greek fret / step motif) */}
            <path d="M 45 10 h 16 v 16 h -12 v -12 h 8 v 8 h -4" fill="none" stroke={color1} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Wavy line with dots */}
            <path d="M 0 50 Q 10 40 20 50 T 40 50 T 60 50 T 80 50" fill="none" stroke={color2} strokeWidth="1.2" />
            <circle cx="10" cy="42" r="1" fill={color2} />
            <circle cx="30" cy="42" r="1" fill={color2} />
            <circle cx="50" cy="42" r="1" fill={color2} />
            <circle cx="70" cy="42" r="1" fill={color2} />
            
            {/* Hatching patterns (parrallel line marks) */}
            <line x1="5" y1="70" x2="20" y2="55" stroke={color1} strokeWidth="1" />
            <line x1="10" y1="75" x2="25" y2="60" stroke={color1} strokeWidth="1" />
            <line x1="15" y1="80" x2="30" y2="65" stroke={color1} strokeWidth="1" />
            <line x1="20" y1="85" x2="35" y2="70" stroke={color1} strokeWidth="1" />

            {/* Sparkle or simple diamond */}
            <path d="M 60 65 L 65 60 L 70 65 L 65 70 Z" fill={color2} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#african-heritage-grid)" />
      </svg>
    </div>
  );
}

/**
 * 2. PatternCornerAccent
 * Renders exquisite corner motifs inspired by the curves, wavy lines, and dots.
 * Perfect for placement in container corners.
 */
export function PatternCornerAccent({
  className = "",
  opacity = 0.15,
  color1 = "#F7B346", // Gold
  color2 = "#7D2272", // Purple
  position = "top-right", // top-left, top-right, bottom-left, bottom-right
}: PatternProps & { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const rotationMap = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-left": "rotate-[270deg]",
    "bottom-right": "rotate-180",
  };

  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  };

  return (
    <div 
      className={`absolute w-32 h-32 pointer-events-none overflow-hidden ${positionClasses[position]} ${rotationMap[position]} ${className}`}
      style={{ opacity }}
    >
      <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Concentric circular lines and dots */}
        <path d="M 0,0 C 30,0 60,30 60,60" stroke={color2} strokeWidth="2" strokeDasharray="3,3" />
        <path d="M 0,15 C 20,15 45,40 45,60" stroke={color1} strokeWidth="2" />
        
        {/* Repeating triangles on curve */}
        <path d="M 0,30 L 10,25 L 15,35 L 25,30 L 30,40 M 30,40 C 35,45 35,55 35,60" stroke={color1} strokeWidth="1.5" fill="none" />
        
        {/* Square spiral / Greek-fret accent */}
        <path d="M 85,0 v 15 h -15 v -10 h 10 v 5" stroke={color1} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Dots */}
        <circle cx="10" cy="50" r="2" fill={color2} />
        <circle cx="20" cy="58" r="2.5" fill={color2} />
        <circle cx="40" cy="20" r="2" fill={color1} />
        <circle cx="50" cy="10" r="3" fill={color2} />
        
        {/* Wavy line in extreme corner */}
        <path d="M 2,2 Q 10,12 18,2 T 34,2 T 50,2" stroke={color2} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/**
 * 3. PatternDivider
 * An elegant horizontal separation bar with beautiful chevrons, dots, and wavy patterns in local styling.
 */
export function PatternDivider({
  className = "",
  opacity = 1,
  color1 = "#F06D01", // Orange
  color2 = "#7C3602", // Deep Brown
}: PatternProps) {
  return (
    <div className={`w-full flex items-center justify-center my-4 pointer-events-none select-none ${className}`} style={{ opacity }}>
      <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(to right, transparent, ${color1})` }} />
      <div className="flex items-center gap-2.5 px-4 font-normal text-xs shrink-0 select-none">
        {/* Decorative elements representing the spiral chevrons/triangles */}
        <svg width="84" height="14" viewBox="0 0 84 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Waves on left and right */}
          <path d="M 2 7 Q 6 3 10 7 T 18 7" stroke={color2} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 66 7 Q 70 3 74 7 T 82 7" stroke={color2} strokeWidth="1.5" strokeLinecap="round" />
          
          {/* Central tribal diamond or chevron */}
          <polygon points="42,0 49,7 42,14 35,7" fill={color1} />
          <polygon points="42,3 46,7 42,11 38,7" fill="white" />
          
          {/* Accompanying dots */}
          <circle cx="24" cy="7" r="1.5" fill={color2} />
          <circle cx="28" cy="7" r="2" fill={color1} />
          <circle cx="32" cy="7" r="1.5" fill={color2} />
          
          <circle cx="60" cy="7" r="1.5" fill={color2} />
          <circle cx="56" cy="7" r="2" fill={color1} />
          <circle cx="52" cy="7" r="1.5" fill={color2} />
        </svg>
      </div>
      <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(to left, transparent, ${color1})` }} />
    </div>
  );
}

/**
 * 4. PatternHeroOverlay
 * A stunning, large-scale watermark element reproducing the majestic circular/crescent design from the original image.
 * Uses nested spiral triangles, Greek keys, wavy dot patterns, and parallel hatches.
 */
export function PatternHeroOverlay({
  className = "",
  opacity = 0.12,
  color1 = "#F7B346", // Gold
  color2 = "#7D2272", // Purple
}: PatternProps) {
  return (
    <div 
      className={`absolute pointer-events-none select-none transition-all duration-300 ${className}`} 
      style={{ opacity }}
    >
      {/* 
        This is a full scale recreation of the beautiful crescent shape from the user's uploaded visual.
        It starts with top wavy/curvy lines, arcs through nested chevrons, concentric square steps (Greek keys),
        and terminates in parallel hatching lines with elegant purple waves.
      */}
      <svg viewBox="0 0 600 800" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Top Purple Waves & Dots (highly resembling top of uploaded file) */}
        <g stroke={color2} strokeWidth="5" strokeLinecap="round">
          <path d="M 120 10 Q 180 80 240 10 T 360 10" />
          <path d="M 140 30 Q 180 90 220 30" strokeWidth="4" />
          <circle cx="180" cy="45" r="5" fill={color2} stroke="none" />
          <circle cx="220" cy="45" r="4" fill={color2} stroke="none" />
        </g>

        {/* Large Gold Spiral-Triangle Arch of nested chevrons (imitating middle-upper left crescent) */}
        <g stroke={color1} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {/* Triangular nested spirals curving down */}
          {/* Motif 1: Top-most chevron */}
          <path d="M 220 100 L 160 180 L 250 160 Z" />
          <path d="M 210 120 L 180 165 L 230 155" strokeWidth="2.5" />
          
          {/* Motif 2 */}
          <path d="M 175 190 L 110 260 L 200 250 Z" />
          <path d="M 165 210 L 130 245 L 180 240" strokeWidth="2.5" />
          
          {/* Motif 3 */}
          <path d="M 140 280 L 70 340 L 160 340 Z" />
          <path d="M 130 300 L 90 325 L 140 325" strokeWidth="2.5" />
        </g>

        {/* Golden Concentric Square Spirals / Step Keys arching in the middle */}
        <g stroke={color1} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {/* Square Spiral Motif 1 */}
          <path d="M 145 360 L 50 360 L 50 430 L 130 430 L 130 385 L 75 385 L 75 410 L 110 410 v -10" />
          {/* Square Spiral Motif 2 */}
          <path d="M 145 445 L 50 445 L 50 515 L 130 515 L 130 470 L 75 470 L 75 495 L 110 495 v -10" />
          {/* Square Spiral Motif 3 */}
          <path d="M 145 530 L 50 530 L 50 600 L 130 600 L 130 555 L 75 555 L 75 580 L 110 580 v -10" />
        </g>

        {/* Gold Parallel Hatchings & Diagonals (curving at bottom-right) */}
        <g stroke={color1} strokeWidth="5" strokeLinecap="round">
          {/* Series of prominent slanted rods reproducing the linear hatching in bottom right of uploaded file */}
          <line x1="180" y1="620" x2="180" y2="720" />
          <line x1="210" y1="600" x2="250" y2="710" />
          <line x1="240" y1="590" x2="310" y2="690" />
          <line x1="270" y1="580" x2="370" y2="670" />
          
          <line x1="300" y1="580" x2="430" y2="650" />
          <line x1="330" y1="590" x2="480" y2="640" />
          <line x1="360" y1="600" x2="520" y2="630" />
          <line x1="390" y1="610" x2="550" y2="620" />

          {/* Golden border steps */}
          <path d="M 460 660 L 490 690 L 520 660 L 550 690 L 580 660" strokeWidth="4" fill="none" />
        </g>

        {/* Purple Wavy Line with Dots circling the bottom perimeter */}
        <g stroke={color2} strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M 30 580 Q 90 710 180 770 T 360 780 T 540 730" />
          <path d="M 50 610 Q 100 730 180 790 T 360 800" strokeWidth="4" opacity="0.8" />
          
          {/* Dots on the curves */}
          <circle cx="110" cy="700" r="6" fill={color2} stroke="none" />
          <circle cx="160" cy="740" r="5" fill={color2} stroke="none" />
          <circle cx="220" cy="765" r="5" fill={color2} stroke="none" />
          <circle cx="290" cy="780" r="6" fill={color2} stroke="none" />
          <circle cx="360" cy="780" r="5" fill={color2} stroke="none" />
          <circle cx="430" cy="765" r="6" fill={color2} stroke="none" />
          <circle cx="500" cy="730" r="5" fill={color2} stroke="none" />
        </g>

        {/* Floating spiral bits & sparkles */}
        <g fill={color1}>
          <circle cx="65" cy="220" r="6" />
          <circle cx="106" cy="115" r="8" />
          <circle cx="85" cy="140" r="5" />
        </g>
        <g fill={color2}>
          <path d="M 500,450 L 508,458 L 500,466 L 492,458 Z" />
          <path d="M 450,250 L 460,260 L 450,270 L 440,260 Z" />
        </g>
      </svg>
    </div>
  );
}

/**
 * 5. PatternBadgeFrame
 * Renders an exquisite double-line SVG frame using traditional tribal triangles, spirals, and waves to overlay
 * on any badge components.
 */
export function PatternBadgeFrame({
  className = "",
  color1 = "#F7B346", // Gold
  color2 = "#7D2272", // Purple
}: PatternProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none border-2 border-[#F7B346]/20 rounded-2xl ${className}`}>
      {/* Small corner-positioned designs that overlay a gorgeous authentic geometric frame */}
      <div className="absolute top-1 left-1 right-1 bottom-1 border border-dashed border-[#7D2272]/30 rounded-xl" />
      
      {/* Top Left Tribal Accent */}
      <svg className="absolute -top-[1px] -left-[1px] w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0 H20 L24 4 L4 24 L0 20 Z" fill={color1} />
        <path d="M0 0 L14 14" stroke={color2} strokeWidth="1.5" />
        <circle cx="8" cy="8" r="1.5" fill="white" />
      </svg>

      {/* Top Right Tribal Accent */}
      <svg className="absolute -top-[1px] -right-[1px] w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 0 H12 L8 4 L28 24 L32 20 Z" fill={color1} />
        <path d="M32 0 L18 14" stroke={color2} strokeWidth="1.5" />
        <circle cx="24" cy="8" r="1.5" fill="white" />
      </svg>

      {/* Bottom Left Tribal Accent */}
      <svg className="absolute -bottom-[1px] -left-[1px] w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 32 H20 L24 28 L4 8 L0 12 Z" fill={color1} />
        <path d="M0 32 L14 18" stroke={color2} strokeWidth="1.5" />
        <circle cx="8" cy="24" r="1.5" fill="white" />
      </svg>

      {/* Bottom Right Tribal Accent */}
      <svg className="absolute -bottom-[1px] -right-[1px] w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 32 H12 L8 28 L28 8 L32 12 Z" fill={color1} />
        <path d="M32 32 L18 18" stroke={color2} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="1.5" fill="white" />
      </svg>
    </div>
  );
}
