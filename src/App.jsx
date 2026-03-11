import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Shield, Zap, RotateCcw, ArrowRight, Users, Star, CheckCircle2, Settings2, Plus, Trash2, X } from "lucide-react";

const INITIAL_ATTRIBUTES = [
  "Arm Strength",
  "Accuracy",
  "Mobility",
  "Awareness",
  "Clutch Gene",
  "Leadership",
];
const TEAM_COLOR_PRESETS = {
  Cardinals: {
    primary: "from-red-700/30 to-black/20",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Falcons: {
    primary: "from-red-600/30 to-black/20",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Ravens: {
    primary: "from-purple-600/30 to-black/20",
    chip: "text-purple-100",
    glow: "border-purple-400/20 bg-purple-500/10",
    button: "hover:border-purple-300/30",
  },
  Bills: {
    primary: "from-blue-700/30 to-red-400/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Panthers: {
    primary: "from-sky-500/30 to-black/20",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Bears: {
    primary: "from-orange-500/30 to-navy-700/20",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Bengals: {
    primary: "from-orange-500/30 to-black/20",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Browns: {
    primary: "from-orange-700/30 to-brown-700/20",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Cowboys: {
    primary: "from-blue-700/30 to-slate-300/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Broncos: {
    primary: "from-orange-600/30 to-blue-400/20",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Lions: {
    primary: "from-blue-600/30 to-slate-300/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Packers: {
    primary: "from-emerald-800/30 to-yellow-400/20",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Texans: {
    primary: "from-slate-500/30 to-red-600/20",
    chip: "text-slate-100",
    glow: "border-slate-300/20 bg-slate-400/10",
    button: "hover:border-slate-300/30",
  },
  Colts: {
    primary: "from-blue-600/30 to-white/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Jaguars: {
    primary: "from-teal-600/30 to-black/20",
    chip: "text-teal-100",
    glow: "border-teal-400/20 bg-teal-500/10",
    button: "hover:border-teal-300/30",
  },
  Chiefs: {
    primary: "from-red-600/30 to-yellow-300/20",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Raiders: {
    primary: "from-slate-700/30 to-black/20",
    chip: "text-slate-100",
    glow: "border-slate-400/20 bg-slate-500/10",
    button: "hover:border-slate-300/30",
  },
  Chargers: {
    primary: "from-sky-500/30 to-yellow-300/20",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Rams: {
    primary: "from-blue-600/30 to-yellow-300/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Dolphins: {
    primary: "from-cyan-500/30 to-orange-400/20",
    chip: "text-cyan-100",
    glow: "border-cyan-400/20 bg-cyan-500/10",
    button: "hover:border-cyan-300/30",
  },
  Vikings: {
    primary: "from-purple-600/30 to-yellow-300/20",
    chip: "text-purple-100",
    glow: "border-purple-400/20 bg-purple-500/10",
    button: "hover:border-purple-300/30",
  },
  Patriots: {
    primary: "from-blue-700/30 to-red-400/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Saints: {
    primary: "from-yellow-500/30 to-black/20",
    chip: "text-yellow-100",
    glow: "border-yellow-400/20 bg-yellow-500/10",
    button: "hover:border-yellow-300/30",
  },
  Giants: {
    primary: "from-blue-700/30 to-red-400/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Jets: {
    primary: "from-emerald-700/30 to-slate-300/20",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Eagles: {
    primary: "from-emerald-700/30 to-slate-300/20",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Steelers: {
    primary: "from-yellow-500/30 to-black/20",
    chip: "text-yellow-100",
    glow: "border-yellow-400/20 bg-yellow-500/10",
    button: "hover:border-yellow-300/30",
  },
  Seahawks: {
    primary: "from-blue-800/30 to-emerald-400/20",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Buccaneers: {
    primary: "from-red-700/30 to-slate-300/20",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Titans: {
    primary: "from-sky-600/30 to-red-400/20",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Commanders: {
    primary: "from-red-700/30 to-yellow-400/20",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
};
const QB_RARITY_WEIGHTS = {
  common: 60,
  rare: 25,
  elite: 12,
  legend: 3,
};
const QB_RARITY_STYLES = {
  common: {
    badge: "bg-slate-400/20 text-slate-200 border-slate-300/30",
    glow: "",
    border: "border-white/10",
  },

  rare: {
    badge: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.35)]",
    border: "border-blue-300 ring-2 ring-blue-400/40",
  },

  elite: {
    badge: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    glow: "shadow-[0_0_34px_rgba(168,85,247,0.45)]",
    border: "border-purple-300 ring-2 ring-purple-400/45",
  },

  legend: {
    badge: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
    glow: "shadow-[0_0_60px_rgba(250,204,21,1)]",
    border: "border-yellow-200 ring-2 ring-yellow-300/70",
  },
};

const INITIAL_QB_POOL = [
  {
    name: "Patrick Mahomes",
    team: "Kansas City Chiefs",
    rarity: "elite",
    archetype: "Off-Script Genius",
    teamColors: {
      primary: "from-red-600/30 to-yellow-400/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Impossible Angles",
      "Accuracy": "Off-Platform Precision",
      "Mobility": "Escape Artist",
      "Awareness": "Chaos Processing",
      "Clutch Gene": "Big-Game Magic",
      "Leadership": "Dynasty Command",
    },
    ratings: {
      "Arm Strength": 98,
      "Accuracy": 96,
      "Mobility": 92,
      "Awareness": 97,
      "Clutch Gene": 99,
      "Leadership": 97,
    },
  },
  {
    name: "Josh Allen",
    team: "Buffalo Bills",
    rarity: "elite",
    archetype: "Power Playmaker",
    teamColors: {
      primary: "from-blue-700/30 to-red-400/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Missile Arm",
      "Accuracy": "Cross-Field Lasers",
      "Mobility": "Power Runner",
      "Awareness": "Aggressive Vision",
      "Clutch Gene": "Hero Ball",
      "Leadership": "Alpha Energy",
    },
    ratings: {
      "Arm Strength": 99,
      "Accuracy": 89,
      "Mobility": 93,
      "Awareness": 89,
      "Clutch Gene": 92,
      "Leadership": 94,
    },
  },
  {
    name: "Lamar Jackson",
    team: "Baltimore Ravens",
    rarity: "elite",
    archetype: "Human Joystick",
    teamColors: {
      primary: "from-purple-600/30 to-black/20",
      chip: "text-purple-100",
      glow: "border-purple-400/20 bg-purple-500/10",
      button: "hover:border-purple-300/30",
    },
    traits: {
      "Arm Strength": "Live Arm",
      "Accuracy": "Move-Throw Precision",
      "Mobility": "Untouchable Speed",
      "Awareness": "Scramble Vision",
      "Clutch Gene": "Momentum Breaker",
      "Leadership": "Team Spark",
    },
    ratings: {
      "Arm Strength": 91,
      "Accuracy": 89,
      "Mobility": 99,
      "Awareness": 92,
      "Clutch Gene": 94,
      "Leadership": 93,
    },
  },
  {
    name: "Joe Burrow",
    team: "Cincinnati Bengals",
    rarity: "elite",
    archetype: "Ice-Cold Assassin",
    teamColors: {
      primary: "from-orange-500/30 to-white/10",
      chip: "text-orange-100",
      glow: "border-orange-400/20 bg-orange-500/10",
      button: "hover:border-orange-300/30",
    },
    traits: {
      "Arm Strength": "Drive Throws",
      "Accuracy": "Elite Placement",
      "Mobility": "Pocket Slides",
      "Awareness": "Coverage Killer",
      "Clutch Gene": "Ice Veins",
      "Leadership": "Calm Commander",
    },
    ratings: {
      "Arm Strength": 90,
      "Accuracy": 97,
      "Mobility": 81,
      "Awareness": 96,
      "Clutch Gene": 98,
      "Leadership": 95,
    },
  },
  {
    name: "Justin Herbert",
    team: "Los Angeles Chargers",
    rarity: "rare",
    archetype: "Prototype Cannon",
    teamColors: {
      primary: "from-sky-500/30 to-yellow-300/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Laser Cannon",
      "Accuracy": "Drive Placement",
      "Mobility": "Athletic Pocket Movement",
      "Awareness": "Field Vision",
      "Clutch Gene": "Late Drive Fire",
      "Leadership": "Franchise Pillar",
    },
    ratings: {
      "Arm Strength": 99,
      "Accuracy": 93,
      "Mobility": 86,
      "Awareness": 92,
      "Clutch Gene": 89,
      "Leadership": 91,
    },
  },
  {
    name: "Jalen Hurts",
    team: "Philadelphia Eagles",
    rarity: "rare",
    archetype: "Power Dual-Threat",
    teamColors: {
      primary: "from-emerald-700/30 to-slate-300/15",
      chip: "text-emerald-100",
      glow: "border-emerald-400/20 bg-emerald-500/10",
      button: "hover:border-emerald-300/30",
    },
    traits: {
      "Arm Strength": "Drive Ball",
      "Accuracy": "Red-Zone Placement",
      "Mobility": "Power Runner",
      "Awareness": "RPO Vision",
      "Clutch Gene": "Big-Moment Calm",
      "Leadership": "Locker Room Alpha",
    },
    ratings: {
      "Arm Strength": 89,
      "Accuracy": 91,
      "Mobility": 94,
      "Awareness": 91,
      "Clutch Gene": 94,
      "Leadership": 96,
    },
  },
  {
    name: "C.J. Stroud",
    team: "Houston Texans",
    rarity: "common",
    archetype: "Precision Thrower",
    teamColors: {
      primary: "from-slate-500/30 to-red-600/20",
      chip: "text-slate-100",
      glow: "border-slate-300/20 bg-slate-400/10",
      button: "hover:border-slate-300/30",
    },
    traits: {
      "Arm Strength": "Easy RPMs",
      "Accuracy": "Layered Placement",
      "Mobility": "Smooth Escape",
      "Awareness": "Advanced Anticipation",
      "Clutch Gene": "Quiet Nerves",
      "Leadership": "Franchise Calm",
    },
    ratings: {
      "Arm Strength": 90,
      "Accuracy": 94,
      "Mobility": 84,
      "Awareness": 93,
      "Clutch Gene": 90,
      "Leadership": 91,
    },
  },
  {
    name: "Brock Purdy",
    team: "San Francisco 49ers",
    rarity: "common",
    archetype: "System Surgeon",
    teamColors: {
      primary: "from-rose-700/30 to-amber-300/20",
      chip: "text-rose-100",
      glow: "border-rose-400/20 bg-rose-500/10",
      button: "hover:border-rose-300/30",
    },
    traits: {
      "Arm Strength": "Quick Trigger",
      "Accuracy": "Timing Precision",
      "Mobility": "Pocket Movement",
      "Awareness": "Fast Processing",
      "Clutch Gene": "Late Drive Calm",
      "Leadership": "Team Confidence",
    },
    ratings: {
      "Arm Strength": 84,
      "Accuracy": 93,
      "Mobility": 78,
      "Awareness": 95,
      "Clutch Gene": 90,
      "Leadership": 91,
    },
  },
  {
    name: "Tua Tagovailoa",
    team: "Miami Dolphins",
    rarity: "common",
    archetype: "Rhythm Distributor",
    teamColors: {
      primary: "from-cyan-500/30 to-orange-400/20",
      chip: "text-cyan-100",
      glow: "border-cyan-400/20 bg-cyan-500/10",
      button: "hover:border-cyan-300/30",
    },
    traits: {
      "Arm Strength": "Quick Release",
      "Accuracy": "Timing Precision",
      "Mobility": "Pocket Drift",
      "Awareness": "Anticipation Master",
      "Clutch Gene": "Quick Strike Drives",
      "Leadership": "Offensive Conductor",
    },
    ratings: {
      "Arm Strength": 84,
      "Accuracy": 95,
      "Mobility": 79,
      "Awareness": 94,
      "Clutch Gene": 88,
      "Leadership": 90,
    },
  },
  {
    name: "Matthew Stafford",
    team: "Los Angeles Rams",
    rarity: "rare",
    archetype: "Veteran Gunslinger",
    teamColors: {
      primary: "from-blue-600/30 to-yellow-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Sidearm Rocket",
      "Accuracy": "Tight Window Darts",
      "Mobility": "Pocket Slide",
      "Awareness": "Defensive Recognition",
      "Clutch Gene": "Super Bowl Grit",
      "Leadership": "Veteran Presence",
    },
    ratings: {
      "Arm Strength": 95,
      "Accuracy": 92,
      "Mobility": 70,
      "Awareness": 93,
      "Clutch Gene": 94,
      "Leadership": 92,
    },
  },
  {
    name: "Jordan Love",
    team: "Green Bay Packers",
    rarity: "common",
    archetype: "Emerging Playmaker",
    teamColors: {
      primary: "from-emerald-800/30 to-yellow-400/20",
      chip: "text-emerald-100",
      glow: "border-emerald-400/20 bg-emerald-500/10",
      button: "hover:border-emerald-300/30",
    },
    traits: {
      "Arm Strength": "Effortless Velocity",
      "Accuracy": "Confident Placement",
      "Mobility": "Creative Escapes",
      "Awareness": "Aggressive Vision",
      "Clutch Gene": "Fearless Trigger",
      "Leadership": "New Era Energy",
    },
    ratings: {
      "Arm Strength": 93,
      "Accuracy": 88,
      "Mobility": 86,
      "Awareness": 86,
      "Clutch Gene": 87,
      "Leadership": 89,
    },
  },
  {
    name: "Kyler Murray",
    team: "Arizona Cardinals",
    rarity: "common",
    archetype: "Electric Scrambler",
    teamColors: {
      primary: "from-red-700/30 to-slate-300/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Quick Launch",
      "Accuracy": "Deep Arc Touch",
      "Mobility": "Joystick Movement",
      "Awareness": "Sudden Escape Vision",
      "Clutch Gene": "Backyard Magic",
      "Leadership": "Franchise Spark",
    },
    ratings: {
      "Arm Strength": 91,
      "Accuracy": 87,
      "Mobility": 96,
      "Awareness": 86,
      "Clutch Gene": 85,
      "Leadership": 86,
    },
  },
  {
    name: "Trevor Lawrence",
    team: "Jacksonville Jaguars",
    rarity: "common",
    archetype: "Prototype Playmaker",
    teamColors: {
      primary: "from-teal-600/30 to-black/20",
      chip: "text-teal-100",
      glow: "border-teal-400/20 bg-teal-500/10",
      button: "hover:border-teal-300/30",
    },
    traits: {
      "Arm Strength": "Smooth Velocity",
      "Accuracy": "Deep Ball Touch",
      "Mobility": "Stride Escapes",
      "Awareness": "Progression Reads",
      "Clutch Gene": "Comeback Calm",
      "Leadership": "Franchise Leader",
    },
    ratings: {
      "Arm Strength": 92,
      "Accuracy": 90,
      "Mobility": 86,
      "Awareness": 88,
      "Clutch Gene": 87,
      "Leadership": 90,
    },
  },
  {
    name: "Dak Prescott",
    team: "Dallas Cowboys",
    rarity: "common",
    archetype: "Command Distributor",
    teamColors: {
      primary: "from-blue-700/30 to-slate-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Drive Throws",
      "Accuracy": "Timing Routes",
      "Mobility": "Pocket Escapes",
      "Awareness": "Defensive Reads",
      "Clutch Gene": "Late Drive Calm",
      "Leadership": "Locker Room Anchor",
    },
    ratings: {
      "Arm Strength": 88,
      "Accuracy": 91,
      "Mobility": 84,
      "Awareness": 91,
      "Clutch Gene": 87,
      "Leadership": 92,
    },
  },
  {
    name: "Aaron Rodgers",
    team: "Pittsburgh Steelers",
    rarity: "common",
    archetype: "Precision Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Steelers,
    traits: {
      "Arm Strength": "Whip Velocity",
      "Accuracy": "Impossible Angles",
      "Mobility": "Pocket Glide",
      "Awareness": "Defensive Mastery",
      "Clutch Gene": "Ice Veins",
      "Leadership": "Veteran Authority",
    },
    ratings: {
      "Arm Strength": 94,
      "Accuracy": 98,
      "Mobility": 79,
      "Awareness": 97,
      "Clutch Gene": 96,
      "Leadership": 94,
    },
  },
  {
    name: "Jared Goff",
    team: "Detroit Lions",
    rarity: "common",
    archetype: "System Distributor",
    teamColors: {
      primary: "from-blue-600/30 to-slate-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Clean Drive",
      "Accuracy": "In-Structure Precision",
      "Mobility": "Pocket Settle",
      "Awareness": "Play-Action Reads",
      "Clutch Gene": "Measured Calm",
      "Leadership": "Calm Control",
    },
    ratings: {
      "Arm Strength": 84,
      "Accuracy": 92,
      "Mobility": 66,
      "Awareness": 91,
      "Clutch Gene": 88,
      "Leadership": 90,
    },
  },
  {
    name: "Baker Mayfield",
    team: "Tampa Bay Buccaneers",
    rarity: "common",
    archetype: "Fiery Competitor",
    teamColors: {
      primary: "from-red-700/30 to-slate-300/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Fastball Energy",
      "Accuracy": "Rhythm Strikes",
      "Mobility": "Chaos Escapes",
      "Awareness": "Risky Confidence",
      "Clutch Gene": "Underdog Edge",
      "Leadership": "Emotional Lift",
    },
    ratings: {
      "Arm Strength": 88,
      "Accuracy": 87,
      "Mobility": 80,
      "Awareness": 85,
      "Clutch Gene": 89,
      "Leadership": 90,
    },
  },
  {
    name: "Bryce Young",
    team: "Carolina Panthers",
    rarity: "common",
    archetype: "Creative Processor",
    teamColors: {
      primary: "from-sky-500/30 to-slate-300/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Quick Release",
      "Accuracy": "Anticipation Throws",
      "Mobility": "Pocket Escape",
      "Awareness": "Elite Processing",
      "Clutch Gene": "Calm Creator",
      "Leadership": "Field Commander",
    },
    ratings: {
      "Arm Strength": 82,
      "Accuracy": 91,
      "Mobility": 86,
      "Awareness": 93,
      "Clutch Gene": 88,
      "Leadership": 90,
    },
  },
  {
    name: "Caleb Williams",
    team: "Chicago Bears",
    rarity: "common",
    archetype: "Creative Rookie",
    teamColors: {
      primary: "from-orange-500/30 to-navy-700/20",
      chip: "text-orange-100",
      glow: "border-orange-400/20 bg-orange-500/10",
      button: "hover:border-orange-300/30",
    },
    traits: {
      "Arm Strength": "Elastic Arm Talent",
      "Accuracy": "Improvised Placement",
      "Mobility": "Backyard Escape",
      "Awareness": "Creative Processing",
      "Clutch Gene": "Big-Play Confidence",
      "Leadership": "Franchise Spark",
    },
    ratings: {
      "Arm Strength": 93,
      "Accuracy": 88,
      "Mobility": 92,
      "Awareness": 86,
      "Clutch Gene": 87,
      "Leadership": 88,
    },
  },
  {
    name: "Jayden Daniels",
    team: "Washington Commanders",
    rarity: "common",
    archetype: "Explosive Rookie",
    teamColors: {
      primary: "from-red-700/30 to-yellow-400/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Deep Strike",
      "Accuracy": "Move Throw Precision",
      "Mobility": "Elite Speed",
      "Awareness": "Fast Processing",
      "Clutch Gene": "Game Breaker",
      "Leadership": "Young Leader",
    },
    ratings: {
      "Arm Strength": 90,
      "Accuracy": 89,
      "Mobility": 97,
      "Awareness": 88,
      "Clutch Gene": 90,
      "Leadership": 88,
    },
  },
  {
    name: "Bo Nix",
    team: "Denver Broncos",
    rarity: "rare",
    archetype: "Quick Distributor",
    teamColors: {
      primary: "from-orange-600/30 to-blue-400/20",
      chip: "text-orange-100",
      glow: "border-orange-400/20 bg-orange-500/10",
      button: "hover:border-orange-300/30",
    },
    traits: {
      "Arm Strength": "Quick Release",
      "Accuracy": "Timing Throws",
      "Mobility": "Scramble Burst",
      "Awareness": "Fast Reads",
      "Clutch Gene": "Playmaker Edge",
      "Leadership": "Young Commander",
    },
    ratings: {
      "Arm Strength": 88,
      "Accuracy": 90,
      "Mobility": 86,
      "Awareness": 87,
      "Clutch Gene": 85,
      "Leadership": 86,
    },
  },
  {
    name: "Drake Maye",
    team: "New England Patriots",
    rarity: "common",
    archetype: "Franchise Cannon",
    teamColors: {
      primary: "from-blue-700/30 to-red-400/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Elite Cannon",
      "Accuracy": "Vertical Placement",
      "Mobility": "Athletic Escape",
      "Awareness": "Young Field Vision",
      "Clutch Gene": "Aggressive Drive",
      "Leadership": "Franchise Leader",
    },
    ratings: {
      "Arm Strength": 97,
      "Accuracy": 90,
      "Mobility": 90,
      "Awareness": 89,
      "Clutch Gene": 91,
      "Leadership": 92,
    },
  },
  {
    name: "Michael Penix Jr.",
    team: "Atlanta Falcons",
    rarity: "common",
    archetype: "Lefty Deep Thrower",
    teamColors: {
      primary: "from-red-600/30 to-black/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Deep Launcher",
      "Accuracy": "Vertical Darts",
      "Mobility": "Pocket Movement",
      "Awareness": "Coverage Anticipation",
      "Clutch Gene": "Fearless Throws",
      "Leadership": "Team Belief",
    },
    ratings: {
      "Arm Strength": 94,
      "Accuracy": 90,
      "Mobility": 75,
      "Awareness": 88,
      "Clutch Gene": 89,
      "Leadership": 88,
    },
  },
  {
    name: "Sam Darnold",
    team: "Seattle Seahawks",
    rarity: "rare",
    archetype: "Big-Arm Gambler",
    teamColors: TEAM_COLOR_PRESETS.Seahawks,
    traits: {
      "Arm Strength": "Deep Shot Power",
      "Accuracy": "Heat-Check Throws",
      "Mobility": "Pocket Escapes",
      "Awareness": "Aggressive Reads",
      "Clutch Gene": "Momentum Drives",
      "Leadership": "Competitive Fire",
    },
    ratings: {
      "Arm Strength": 92,
      "Accuracy": 83,
      "Mobility": 82,
      "Awareness": 84,
      "Clutch Gene": 86,
      "Leadership": 85,
    },
  },
  {
    name: "Tom Brady",
    team: "New England Patriots",
    rarity: "legend",
    archetype: "The GOAT",
    teamColors: {
      primary: "from-blue-700/30 to-red-400/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Clutch Deep Ball",
      "Accuracy": "Surgical Precision",
      "Mobility": "Pocket Slide",
      "Awareness": "Defensive Mastermind",
      "Clutch Gene": "28-3 Comebacks",
      "Leadership": "Dynasty Commander",
    },
    ratings: {
      "Arm Strength": 88,
      "Accuracy": 99,
      "Mobility": 62,
      "Awareness": 99,
      "Clutch Gene": 99,
      "Leadership": 99,
    },
  },
  {
    name: "Peyton Manning",
    team: "Indianapolis Colts",
    rarity: "legend",
    archetype: "Field General",
    teamColors: {
      primary: "from-blue-600/30 to-white/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Timing Velocity",
      "Accuracy": "Route Anticipation",
      "Mobility": "Statue Pocket",
      "Awareness": "Audible Genius",
      "Clutch Gene": "Game Control",
      "Leadership": "Offensive Architect",
    },
    ratings: {
      "Arm Strength": 86,
      "Accuracy": 98,
      "Mobility": 60,
      "Awareness": 99,
      "Clutch Gene": 96,
      "Leadership": 98,
    },
  },
  {
    name: "Joe Montana",
    team: "San Francisco 49ers",
    rarity: "legend",
    archetype: "Clutch Icon",
    teamColors: {
      primary: "from-rose-700/30 to-amber-400/20",
      chip: "text-rose-100",
      glow: "border-rose-400/20 bg-rose-500/10",
      button: "hover:border-rose-300/30",
    },
    traits: {
      "Arm Strength": "Smooth Velocity",
      "Accuracy": "Touch Passing",
      "Mobility": "Pocket Glide",
      "Awareness": "Cool Processing",
      "Clutch Gene": "Super Bowl Ice",
      "Leadership": "Dynasty Poise",
    },
    ratings: {
      "Arm Strength": 84,
      "Accuracy": 97,
      "Mobility": 78,
      "Awareness": 97,
      "Clutch Gene": 99,
      "Leadership": 97,
    },
  },
  {
    name: "Dan Marino",
    team: "Miami Dolphins",
    rarity: "legend",
    archetype: "Pure Passer",
    teamColors: {
      primary: "from-cyan-500/30 to-orange-400/20",
      chip: "text-cyan-100",
      glow: "border-cyan-400/20 bg-cyan-500/10",
      button: "hover:border-cyan-300/30",
    },
    traits: {
      "Arm Strength": "Lightning Release",
      "Accuracy": "Laser Throws",
      "Mobility": "Quick Set Feet",
      "Awareness": "Pocket Vision",
      "Clutch Gene": "Fourth Quarter Fire",
      "Leadership": "Franchise Legend",
    },
    ratings: {
      "Arm Strength": 97,
      "Accuracy": 96,
      "Mobility": 60,
      "Awareness": 94,
      "Clutch Gene": 91,
      "Leadership": 92,
    },
  },
  {
    name: "John Elway",
    team: "Denver Broncos",
    rarity: "legend",
    archetype: "Rocket Arm",
    teamColors: {
      primary: "from-orange-600/30 to-blue-400/20",
      chip: "text-orange-100",
      glow: "border-orange-400/20 bg-orange-500/10",
      button: "hover:border-orange-300/30",
    },
    traits: {
      "Arm Strength": "Cannon Arm",
      "Accuracy": "Deep Strike",
      "Mobility": "Scramble Threat",
      "Awareness": "Comeback Instinct",
      "Clutch Gene": "Drive Legend",
      "Leadership": "Super Bowl Captain",
    },
    ratings: {
      "Arm Strength": 98,
      "Accuracy": 89,
      "Mobility": 84,
      "Awareness": 91,
      "Clutch Gene": 95,
      "Leadership": 93,
    },
  },
  {
    name: "Steve Young",
    team: "San Francisco 49ers",
    rarity: "legend",
    archetype: "Dual-Threat Pioneer",
    teamColors: {
      primary: "from-rose-700/30 to-amber-400/20",
      chip: "text-rose-100",
      glow: "border-rose-400/20 bg-rose-500/10",
      button: "hover:border-rose-300/30",
    },
    traits: {
      "Arm Strength": "Lefty Power",
      "Accuracy": "On-the-Run Precision",
      "Mobility": "Elite Scrambler",
      "Awareness": "Creative Instinct",
      "Clutch Gene": "Super Bowl Burst",
      "Leadership": "Champion Drive",
    },
    ratings: {
      "Arm Strength": 91,
      "Accuracy": 95,
      "Mobility": 94,
      "Awareness": 94,
      "Clutch Gene": 94,
      "Leadership": 95,
    },
  },
  {
    name: "Brett Favre",
    team: "Green Bay Packers",
    rarity: "legend",
    archetype: "Gunslinger",
    teamColors: {
      primary: "from-emerald-800/30 to-yellow-400/20",
      chip: "text-emerald-100",
      glow: "border-emerald-400/20 bg-emerald-500/10",
      button: "hover:border-emerald-300/30",
    },
    traits: {
      "Arm Strength": "Rocket Cannon",
      "Accuracy": "Risky Darts",
      "Mobility": "Playmaker Scramble",
      "Awareness": "Backyard Instinct",
      "Clutch Gene": "Iron Man Magic",
      "Leadership": "Locker Room Fire",
    },
    ratings: {
      "Arm Strength": 99,
      "Accuracy": 86,
      "Mobility": 79,
      "Awareness": 87,
      "Clutch Gene": 93,
      "Leadership": 90,
    },
  },
  {
    name: "Michael Vick",
    team: "Atlanta Falcons",
    rarity: "legend",
    archetype: "Electric Runner",
    teamColors: {
      primary: "from-red-600/30 to-black/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Deep Bomb",
      "Accuracy": "Improvised Throws",
      "Mobility": "Game-Breaking Speed",
      "Awareness": "Escape Vision",
      "Clutch Gene": "Momentum Plays",
      "Leadership": "Highlight Energy",
    },
    ratings: {
      "Arm Strength": 95,
      "Accuracy": 81,
      "Mobility": 99,
      "Awareness": 85,
      "Clutch Gene": 89,
      "Leadership": 84,
    },
  },
  {
    name: "Drew Brees",
    team: "New Orleans Saints",
    rarity: "legend",
    archetype: "Precision Surgeon",
    teamColors: {
      primary: "from-yellow-500/30 to-black/20",
      chip: "text-yellow-100",
      glow: "border-yellow-400/20 bg-yellow-500/10",
      button: "hover:border-yellow-300/30",
    },
    traits: {
      "Arm Strength": "Compact Drive",
      "Accuracy": "Historic Precision",
      "Mobility": "Pocket Footwork",
      "Awareness": "Coverage Reading",
      "Clutch Gene": "Fourth Quarter Calm",
      "Leadership": "Locker Room Leader",
    },
    ratings: {
      "Arm Strength": 78,
      "Accuracy": 99,
      "Mobility": 70,
      "Awareness": 97,
      "Clutch Gene": 95,
      "Leadership": 97,
    },
  },
  {
    name: "Warren Moon",
    team: "Houston Oilers",
    rarity: "legend",
    archetype: "Deep Ball Artist",
    teamColors: {
      primary: "from-sky-600/30 to-red-400/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Deep Launch",
      "Accuracy": "Smooth Spiral",
      "Mobility": "Athletic Movement",
      "Awareness": "Progression Mastery",
      "Clutch Gene": "Late Drive Confidence",
      "Leadership": "Trailblazer Presence",
    },
    ratings: {
      "Arm Strength": 94,
      "Accuracy": 91,
      "Mobility": 80,
      "Awareness": 92,
      "Clutch Gene": 89,
      "Leadership": 93,
    },
  },
  {
    name: "Kurt Warner",
    team: "St. Louis Rams",
    rarity: "legend",
    archetype: "Greatest Show on Turf",
    teamColors: {
      primary: "from-blue-600/30 to-yellow-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Quick Trigger",
      "Accuracy": "Timing Throws",
      "Mobility": "Pocket Shuffle",
      "Awareness": "Route Anticipation",
      "Clutch Gene": "Super Bowl Calm",
      "Leadership": "Underdog Champion",
    },
    ratings: {
      "Arm Strength": 87,
      "Accuracy": 94,
      "Mobility": 66,
      "Awareness": 94,
      "Clutch Gene": 91,
      "Leadership": 94,
    },
  },
  {
    name: "Roger Staubach",
    team: "Dallas Cowboys",
    rarity: "legend",
    archetype: "Captain Comeback",
    teamColors: {
      primary: "from-blue-700/30 to-slate-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Clean Velocity",
      "Accuracy": "Clutch Placement",
      "Mobility": "Scramble Escape",
      "Awareness": "Play Extension",
      "Clutch Gene": "Captain Comeback",
      "Leadership": "America's Team Leader",
    },
    ratings: {
      "Arm Strength": 88,
      "Accuracy": 91,
      "Mobility": 89,
      "Awareness": 92,
      "Clutch Gene": 96,
      "Leadership": 95,
    },
  },
  {
    name: "Terry Bradshaw",
    team: "Pittsburgh Steelers",
    rarity: "legend",
    archetype: "Dynasty Champion",
    teamColors: {
      primary: "from-yellow-500/30 to-black/20",
      chip: "text-yellow-100",
      glow: "border-yellow-400/20 bg-yellow-500/10",
      button: "hover:border-yellow-300/30",
    },
    traits: {
      "Arm Strength": "Deep Bomb",
      "Accuracy": "Playoff Precision",
      "Mobility": "Pocket Roll",
      "Awareness": "Big Game Reads",
      "Clutch Gene": "Super Bowl Dominance",
      "Leadership": "Steel Curtain Commander",
    },
    ratings: {
      "Arm Strength": 93,
      "Accuracy": 85,
      "Mobility": 72,
      "Awareness": 87,
      "Clutch Gene": 94,
      "Leadership": 93,
    },
  },
  {
    name: "Randall Cunningham",
    team: "Philadelphia Eagles",
    rarity: "legend",
    archetype: "Athletic Revolution",
    teamColors: {
      primary: "from-emerald-700/30 to-slate-300/20",
      chip: "text-emerald-100",
      glow: "border-emerald-400/20 bg-emerald-500/10",
      button: "hover:border-emerald-300/30",
    },
    traits: {
      "Arm Strength": "Rocket Launch",
      "Accuracy": "Deep Arc",
      "Mobility": "Highlight Scrambler",
      "Awareness": "Playmaker Instinct",
      "Clutch Gene": "Momentum Swing",
      "Leadership": "Electric Energy",
    },
    ratings: {
      "Arm Strength": 94,
      "Accuracy": 84,
      "Mobility": 97,
      "Awareness": 87,
      "Clutch Gene": 88,
      "Leadership": 86,
    },
  },
  {
    name: "Cam Newton",
    team: "Carolina Panthers",
    rarity: "legend",
    archetype: "Power Creator",
    teamColors: {
      primary: "from-sky-500/30 to-slate-300/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Rocket Arm",
      "Accuracy": "Drive Throws",
      "Mobility": "Bulldozer Burst",
      "Awareness": "Red-Zone Instincts",
      "Clutch Gene": "Momentum Shifter",
      "Leadership": "Alpha Presence",
    },
    ratings: {
      "Arm Strength": 96,
      "Accuracy": 82,
      "Mobility": 94,
      "Awareness": 85,
      "Clutch Gene": 90,
      "Leadership": 93,
    },
  },
  {
    name: "Andrew Luck",
    team: "Indianapolis Colts",
    rarity: "elite",
    archetype: "Complete Competitor",
    teamColors: {
      primary: "from-blue-600/30 to-white/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Easy Drive",
      "Accuracy": "Layered Placement",
      "Mobility": "Sneaky Escape Ability",
      "Awareness": "Tough Pocket Feel",
      "Clutch Gene": "Fearless Finisher",
      "Leadership": "Franchise Backbone",
    },
    ratings: {
      "Arm Strength": 91,
      "Accuracy": 90,
      "Mobility": 86,
      "Awareness": 90,
      "Clutch Gene": 92,
      "Leadership": 95,
    },
  },
  {
    name: "Ben Roethlisberger",
    team: "Pittsburgh Steelers",
    rarity: "legend",
    archetype: "Backyard Tank",
    teamColors: {
      primary: "from-yellow-500/30 to-black/20",
      chip: "text-yellow-100",
      glow: "border-yellow-400/20 bg-yellow-500/10",
      button: "hover:border-yellow-300/30",
    },
    traits: {
      "Arm Strength": "Heavy Deep Ball",
      "Accuracy": "Cross-Field Strikes",
      "Mobility": "Sack-Breaking Movement",
      "Awareness": "Play Extension Feel",
      "Clutch Gene": "Fourth-Quarter Toughness",
      "Leadership": "Battle-Tested Edge",
    },
    ratings: {
      "Arm Strength": 94,
      "Accuracy": 88,
      "Mobility": 74,
      "Awareness": 89,
      "Clutch Gene": 92,
      "Leadership": 90,
    },
  },
  {
    name: "Philip Rivers",
    team: "San Diego Chargers",
    rarity: "legend",
    archetype: "Trash-Talking Distributor",
    teamColors: {
      primary: "from-sky-500/30 to-yellow-300/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Whip Release",
      "Accuracy": "Timing Throws",
      "Mobility": "Pocket Reset",
      "Awareness": "Coverage Anticipation",
      "Clutch Gene": "Competitive Fire",
      "Leadership": "Commanding Voice",
    },
    ratings: {
      "Arm Strength": 87,
      "Accuracy": 91,
      "Mobility": 58,
      "Awareness": 93,
      "Clutch Gene": 87,
      "Leadership": 92,
    },
  },
  {
    name: "Matt Ryan",
    team: "Atlanta Falcons",
    rarity: "legend",
    archetype: "Pocket Stabilizer",
    teamColors: {
      primary: "from-red-600/30 to-slate-300/20",
      chip: "text-red-100",
      glow: "border-red-400/20 bg-red-500/10",
      button: "hover:border-red-300/30",
    },
    traits: {
      "Arm Strength": "Structured Deep Ball",
      "Accuracy": "Clean Mechanics",
      "Mobility": "Subtle Slide",
      "Awareness": "Pre-Snap Control",
      "Clutch Gene": "Calm Sequencing",
      "Leadership": "Veteran Command",
    },
    ratings: {
      "Arm Strength": 84,
      "Accuracy": 91,
      "Mobility": 60,
      "Awareness": 92,
      "Clutch Gene": 86,
      "Leadership": 91,
    },
  },
  {
    name: "Tony Romo",
    team: "Dallas Cowboys",
    rarity: "legend",
    archetype: "Creative Distributor",
    teamColors: {
      primary: "from-blue-700/30 to-slate-300/20",
      chip: "text-blue-100",
      glow: "border-blue-400/20 bg-blue-500/10",
      button: "hover:border-blue-300/30",
    },
    traits: {
      "Arm Strength": "Quick Trigger",
      "Accuracy": "Off-Schedule Placement",
      "Mobility": "Pocket Escape Wiggle",
      "Awareness": "Improvised Reads",
      "Clutch Gene": "Volatile Bravery",
      "Leadership": "Huddle Energy",
    },
    ratings: {
      "Arm Strength": 86,
      "Accuracy": 89,
      "Mobility": 83,
      "Awareness": 87,
      "Clutch Gene": 84,
      "Leadership": 86,
    },
  },
  {
    name: "Steve McNair",
    team: "Tennessee Titans",
    rarity: "legend",
    archetype: "Warrior Dual-Threat",
    teamColors: {
      primary: "from-sky-600/30 to-red-400/20",
      chip: "text-sky-100",
      glow: "border-sky-400/20 bg-sky-500/10",
      button: "hover:border-sky-300/30",
    },
    traits: {
      "Arm Strength": "Drive Velocity",
      "Accuracy": "Tough-Window Throws",
      "Mobility": "Power Escape",
      "Awareness": "Pain-Tolerant Composure",
      "Clutch Gene": "Iron Resolve",
      "Leadership": "Warrior Presence",
    },
    ratings: {
      "Arm Strength": 90,
      "Accuracy": 87,
      "Mobility": 88,
      "Awareness": 90,
      "Clutch Gene": 93,
      "Leadership": 94,
    },
  },
  {
    name: "Daunte Culpepper",
    team: "Minnesota Vikings",
    rarity: "legend",
    archetype: "Power Cannon",
    teamColors: {
      primary: "from-purple-600/30 to-yellow-300/20",
      chip: "text-purple-100",
      glow: "border-purple-400/20 bg-purple-500/10",
      button: "hover:border-purple-300/30",
    },
    traits: {
      "Arm Strength": "Missile Launch",
      "Accuracy": "Chunk-Play Placement",
      "Mobility": "Big-Body Running",
      "Awareness": "Attack Mentality",
      "Clutch Gene": "Momentum Pressure",
      "Leadership": "Physical Presence",
    },
    ratings: {
      "Arm Strength": 97,
      "Accuracy": 84,
      "Mobility": 89,
      "Awareness": 82,
      "Clutch Gene": 86,
      "Leadership": 85,
    },
  },
  {
    name: "Donovan McNabb",
    team: "Philadelphia Eagles",
    rarity: "elite",
    archetype: "Strong-Arm Scrambler",
    teamColors: {
      primary: "from-emerald-700/30 to-slate-300/20",
      chip: "text-emerald-100",
      glow: "border-emerald-400/20 bg-emerald-500/10",
      button: "hover:border-emerald-300/30",
    },
    traits: {
      "Arm Strength": "Drive Power",
      "Accuracy": "Move-Throw Placement",
      "Mobility": "Open-Field Escape",
      "Awareness": "Improvised Reads",
      "Clutch Gene": "Big-Play Bounce",
      "Leadership": "Steady Presence",
    },
    ratings: {
      "Arm Strength": 91,
      "Accuracy": 84,
      "Mobility": 90,
      "Awareness": 86,
      "Clutch Gene": 87,
      "Leadership": 89,
    },
  },
  {
    name: "Daniel Jones",
    team: "Indianapolis Colts",
    rarity: "common",
    archetype: "Dual-Threat Operator",
    teamColors: TEAM_COLOR_PRESETS.Colts,

    traits: {
      "Arm Strength": "Live Arm Deep Shots",
      "Accuracy": "Rhythm Thrower",
      "Mobility": "Long Stride Scrambler",
      "Awareness": "Pocket Escape",
      "Clutch Gene": "Drive Extender",
      "Leadership": "Quiet Competitor",
  },

  ratings: {
    "Arm Strength": 87,
    "Accuracy": 85,
    "Mobility": 90,
    "Awareness": 84,
    "Clutch Gene": 83,
    "Leadership": 86,
  }
}
];

const PLAYER_META = [
  { id: 1, label: "Player 1", accent: "from-cyan-400/30 to-blue-500/20", ring: "ring-cyan-300/40" },
  { id: 2, label: "Player 2", accent: "from-amber-400/30 to-orange-500/20", ring: "ring-amber-300/40" },
];

function deepClonePool(pool) {
  return pool.map((qb) => ({
    ...qb,
    teamColors: { ...qb.teamColors },
    traits: { ...qb.traits },
  }));
}

function normalizeTraits(attributes, traits = {}) {
  const normalized = {};
  attributes.forEach((attribute) => {
    normalized[attribute] = traits[attribute] || attribute;
  });
  return normalized;
}
function normalizeRatings(attributes, ratings = {}) {
  const normalized = {};
  attributes.forEach((attribute) => {
    normalized[attribute] =
      typeof ratings[attribute] === "number" ? ratings[attribute] : 80;
  });
  return normalized;
}

function sanitizePool(pool, attributes) {
  return pool.map((qb, index) => ({
    name: qb.name?.trim() || `QB ${index + 1}`,
    team: qb.team?.trim() || "Custom Team",
    archetype: qb.archetype?.trim() || "Custom Archetype",
    legend: Boolean(qb?.legend),
    rarity: qb?.rarity || null,
    teamColors: qb.teamColors || {
      primary: "from-slate-500/30 to-cyan-500/20",
      chip: "text-slate-100",
      glow: "border-slate-300/20 bg-slate-400/10",
      button: "hover:border-slate-300/30",
    },
    traits: normalizeTraits(attributes, qb.traits || {}),
    ratings: normalizeRatings(attributes, qb.ratings || {}),
  }));
}

function getRandomQB(pool, excludeNames = []) {
  const available = pool.filter((qb) => !excludeNames.includes(qb.name));

  if (!available.length) {
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const weightedPool = available.map((qb) => ({
    qb,
    weight: QB_RARITY_WEIGHTS[qb.rarity] || 1,
  }));

  const totalWeight = weightedPool.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const entry of weightedPool) {
    roll -= entry.weight;
    if (roll <= 0) {
      return entry.qb;
    }
  }

  return weightedPool[weightedPool.length - 1].qb;
}

function createInitialGame(playerNames, attributes, qbPool) {
  return {
    currentTurn: 1,
    round: 1,
    revealedQB: null,
    recentQBs: [],
    finished: false,
    history: [],
    players: PLAYER_META.map((meta, idx) => ({
      ...meta,
      displayName: playerNames[idx]?.trim() || meta.label,
      picks: Array(attributes.length).fill(null),
    })),
  };
}

function BuildSlot({ pick, attribute }) {
  return (
    <div
       key={attribute}
      className={`rounded-2xl border p-4 ${
        pick?.colors
          ? `bg-gradient-to-br ${pick.colors.primary}`
          : "bg-white/[0.03]"
      } ${
        QB_RARITY_STYLES[pick?.rarity]?.glow || ""
      } ${
        QB_RARITY_STYLES[pick?.rarity]?.border || "border-white/10"
      }`}
    >
      {pick ? (
        <>
          {/* Attribute (bold at top) */}
          <div className="text-sm font-bold uppercase tracking-[0.18em] text-white">
            {attribute}
          </div>

          {/* QB Name (same size but NOT bold) */}
          <div className={`mt-1 text-sm ${pick?.colors?.chip || "text-white"}`}>
            {pick.qb}
          </div>

          {/* Trait / Archetype */}
          <div className="mt-1 text-xs text-slate-300">
            {pick.label}
          </div>
        </>
      ) : (
        <>
          <div className="text-sm font-bold uppercase tracking-[0.18em] text-white">
            {attribute}
          </div>

          <div className="mt-3 rounded-xl border border-dashed border-white/10 bg-black/10 px-3 py-5 text-sm text-slate-500">
            Waiting for pick
          </div>
        </>
      )}
    </div>
  );
}

function PlayerBuild({ player, active, attributes }) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-slate-950/50 p-5 shadow-2xl backdrop-blur-md transition ${
        active ? "ring-2 ring-offset-0" : ""
      } ${active ? player.ring : ""}`}
    >
      <div className={`rounded-2xl bg-gradient-to-br ${player.accent} p-[1px]`}>
        <div className="rounded-2xl bg-slate-950/90 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-[0.26em] text-slate-400">{player.label}</div>
              <h3 className="mt-2 text-2xl font-black text-white">{player.displayName || player.label}</h3>
            </div>
            {active ? (
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                On the clock
              </div>
            ) : (
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Waiting
              </div>
            )}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {attributes.map((attribute, i) => (
              <BuildSlot key={attribute} pick={player.picks[i]} attribute={attribute} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingPage({ onStart, playerNames, onNameChange, onOpenAdmin, attributes }) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.15),transparent_26%)]" />
      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-cyan-200">
            <Shield className="h-4 w-4" /> Draft Duel
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Position Battle
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A player is revealed, then the user chooses whichever open attribute they want from that QB. Both players build the same blueprint, then you decide who built the better player!
          </p>

          <div className="mt-8 grid max-w-2xl gap-4 md:grid-cols-2">
            {[0, 1].map((idx) => (
              <div key={idx} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-xl backdrop-blur-sm">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Player {idx + 1} Name</div>
                <input
                  value={playerNames[idx]}
                  onChange={(e) => onNameChange(idx, e.target.value)}
                  placeholder={`Enter Player ${idx + 1} name`}
                  className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={onStart}
              className="group inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-slate-950 transition hover:scale-[1.02]"
            >
              Play Now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-slate-200 hover:bg-white/10"
            >
              <Settings2 className="h-4 w-4" /> Customize Pool & Attributes
            </button>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-slate-300">
              <Users className="h-4 w-4" /> 2 Players • {attributes.length} Shared Attributes • Manual Debate Winner
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <Zap className="h-5 w-5" />,
                title: "Fast turns",
                text: "One reveal, one pick, instant pass to the next player.",
              },
              {
                icon: <Trophy className="h-5 w-5" />,
                title: "No auto scoring",
                text: "The game never decides who wins. Players and audience do.",
              },
              {
                icon: <Star className="h-5 w-5" />,
                title: "Fully editable",
                text: "Use the built-in admin panel to change players and attributes without touching code.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur-sm">
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-cyan-200">{item.icon}</div>
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-5 shadow-2xl backdrop-blur-md">
          <div className="rounded-[1.75rem] bg-gradient-to-br from-cyan-500/10 via-slate-900 to-amber-500/10 p-5">
            <div className="grid gap-4">
              <div className="rounded-3xl border border-purple-400/20 bg-purple-500/10 p-5">
                <div className="text-[11px] uppercase tracking-[0.26em] text-purple-100/70">Live Example</div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-3xl font-black text-white">Lamar Jackson</div>
                    <div className="mt-1 text-sm text-purple-50/80">Baltimore Ravens • Dynamic Runner</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-5 text-center">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-slate-400">Current Turn</div>
                    <div className="mt-2 text-lg font-bold text-white">Player 1</div>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Mobility", "Game-Breaking Burst"].map((trait) => (
                    <div key={trait} className="rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3 text-sm font-semibold text-white">
                      {trait}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {["Player 1 Build", "Player 2 Build"].map((title, idx) => (
                  <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-sm font-bold text-white">{title}</div>
                    <div className="mt-3 space-y-2">
                      {[
                        idx === 0 ? "Arm Strength — Josh Allen" : "Leadership — Jalen Hurts",
                        idx === 0 ? "Accuracy — Joe Burrow" : "Awareness — Brock Purdy",
                        "Waiting for pick",
                      ].map((slot, i) => (
                        <div key={i} className="rounded-2xl border border-white/10 bg-slate-950/35 px-3 py-3 text-sm text-slate-300">
                          {slot}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function GameplayScreen({
  game,
  onPick,
  onReroll,
  onUndo,
  onReset,
  onBackToLanding,
  onOpenAdmin,
  attributes,
}) {
  const { currentTurn, players, revealedQB, round, recentQBs, finished } = game;

  const activePlayer = players[currentTurn - 1];
  const totalSelections = players.reduce((sum, player) => sum + player.picks.filter(Boolean).length, 0);
  const progress = Math.round((totalSelections / (attributes.length * 2)) * 100);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-200">
              <CheckCircle2 className="h-4 w-4" /> Live Draft Session
            </div>
            <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">QB Draft Duel</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
              A quarterback is revealed, then the active player chooses whichever open attribute they want from that QB. Both players build the same customizable blueprint.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200">
              Turn {Math.min(round, attributes.length * 2)} / {attributes.length * 2}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200">
              Turn: {activePlayer.displayName || activePlayer.label}
            </div>
            <button onClick={onOpenAdmin} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10">
              Admin Panel
            </button>
            <button onClick={onBackToLanding} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10">
              Landing Page
            </button>
            <button onClick={onReset} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950 hover:scale-[1.02]">
              <RotateCcw className="h-4 w-4" /> New Draft
            </button>
          </div>
        </header>

        <div className="mb-6 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-4 text-[11px] uppercase tracking-[0.22em] text-slate-400">Attribute Progress</div>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6" style={{ gridTemplateColumns: `repeat(${Math.min(attributes.length, 6)}, minmax(0, 1fr))` }}>
            {attributes.map((attr, idx) => {
              const p1Done = Boolean(players[0].picks[idx]);
              const p2Done = Boolean(players[1].picks[idx]);
              const bothDone = p1Done && p2Done;
              const oneDone = p1Done || p2Done;
              return (
                <div
                  key={attr}
                  className={`rounded-2xl border px-3 py-3 text-center transition ${
                    bothDone
                      ? "border-emerald-400/20 bg-emerald-500/10"
                      : oneDone
                      ? "border-cyan-400/20 bg-cyan-500/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className={`text-xs font-semibold uppercase tracking-[0.18em] ${bothDone ? "text-emerald-200" : oneDone ? "text-cyan-200" : "text-slate-400"}`}>
                    {attr}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    {bothDone ? "Completed" : oneDone ? "In Progress" : "Open"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-6 overflow-hidden rounded-full border border-white/10 bg-white/5">
          <div className="h-2 rounded-full bg-white" style={{ width: `${progress}%` }} />
        </div>

        {finished && (
          <div className="mb-6 rounded-[2rem] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/12 via-cyan-500/10 to-amber-500/12 p-6 shadow-2xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-200">
                  <Trophy className="h-4 w-4" /> Draft Complete
                </div>
                <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Both custom quarterbacks are complete.</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Every attribute slot has been filled. Now compare both custom quarterbacks side by side and decide whose build is better.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {players.map((player) => (
                  <div key={player.id} className="rounded-3xl border border-white/10 bg-slate-950/45 px-5 py-4">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Completed Build</div>
                    <div className="mt-2 text-xl font-black text-white">{player.displayName || player.label}</div>
                    <div className="mt-3 text-sm text-slate-300">{player.picks.filter(Boolean).length} / {attributes.length} attributes filled</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.15fr_0.95fr]">
          <PlayerBuild player={players[0]} active={!finished && currentTurn === 1} attributes={attributes} />

          <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-3 shadow-2xl backdrop-blur-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-slate-400">Draft Board</div>
                <h2 className="mt-2 text-3xl font-black text-white">Quarterback </h2>
                <div className="mt-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Pick any open attribute
                </div>
              </div>
              {!finished && (
                <div className="flex gap-3">

                  <button
                    onClick={onReroll}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Reroll
                  </button>

                  <button
                    onClick={onUndo}
                    disabled={!game.history.length}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40"
                  >
                    Undo Last Pick
                  </button>

                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
  {!revealedQB ? (
    <motion.div
      key={(revealedQB?.name || "qb-cover") + round}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={`mt-4 rounded-[1.5rem] border ${revealedQB?.teamColors?.glow || "border-white/10"} bg-gradient-to-br ${revealedQB?.teamColors?.primary || "from-slate-800/80 to-slate-950/90"} p-4 ${
        QB_RARITY_STYLES[revealedQB?.rarity]?.glow || ""
      }`}
    >
      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-white/10 bg-black/20 text-center">
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-slate-400">
          Player Reveal Locked
        </div>
        <div className="mt-3 max-w-md text-sm leading-6 text-slate-300">
          Start a fresh reveal by clicking <span className="font-bold text-white">Reroll</span>.
          Once revealed, the active player can draft any open attribute from that player.
        </div>
      </div>
    </motion.div>
  ) : (
    <motion.div
      key={revealedQB.name}
      initial={{ rotateY: 180, scale: 0.96 }}
      animate={{ rotateY: 0, scale: 1 }}
      exit={{ rotateY: -180, scale: 0.96, opacity: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden mt-4 rounded-[1.5rem] border bg-gradient-to-br ${revealedQB.teamColors.primary} p-4 ${
        QB_RARITY_STYLES[revealedQB.rarity]?.glow || ""
      } ${
        QB_RARITY_STYLES[revealedQB.rarity]?.border || "border-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className={`text-[11px] uppercase tracking-[0.24em] ${revealedQB.teamColors.chip}/70`}>
            Now Revealed
          </div>
          <div className="mt-2 text-4xl font-black text-white">{revealedQB.name}</div>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-200">
            {revealedQB.team}

            {revealedQB.rarity && (
              <span
                className={`rounded-full border px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider ${
                  QB_RARITY_STYLES[revealedQB.rarity]?.badge
                }`}
              >
                {revealedQB.rarity}
              </span>
            )}

            {revealedQB.legend && (
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/20 px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                ★ Legend
              </span>
            )}
          </div>
          <div className={`mt-2 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${revealedQB.teamColors.chip}`}>
            {revealedQB.archetype}
          </div>
        </div>
        <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] border border-white/10 bg-slate-950/50 text-3xl font-black text-white">
          QB
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {attributes.map((attribute, idx) => {
          const usedByActivePlayer = Boolean(activePlayer.picks[idx]);
          const label = revealedQB.traits[attribute] || attribute;
          return (
            <button
              key={attribute}
              disabled={finished || usedByActivePlayer}
              onClick={() => onPick(attribute)}
              className={`rounded-2xl border px-3 py-4 text-left transition min-h-[120px] ${
                usedByActivePlayer
                  ? "cursor-not-allowed border-white/10 bg-white/[0.03] text-slate-500"
                  : `border-white/10 bg-black/15 ${revealedQB.teamColors.button} hover:bg-white/[0.09]`
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{attribute}</div>
                  <div className="mt-1 text-xs text-slate-200">{label}</div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-slate-300">
                    {usedByActivePlayer
                      ? `${activePlayer.displayName || activePlayer.label} already filled`
                      : `Add to ${activePlayer.displayName || activePlayer.label}`}
                  </div>

                  <div className="rounded-full border border-white/10 bg-slate-950/50 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-white">
                    {usedByActivePlayer ? "Filled" : "Draft"}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  )}
</AnimatePresence>

            <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Game Rules</div>
              <div className="mt-2 text-sm leading-6 text-slate-300">
                A player is shown first. The active player can choose any open attribute from that person. Players alternate turns until every shared slot is filled for both builds.
              </div>
            </div>
          </div>

          <PlayerBuild player={players[1]} active={!finished && currentTurn === 2} attributes={attributes} />
        </div>


      </div>
    </div>
  );
}

function AdminPanel({
  isOpen,
  onClose,
  attributes,
  setAttributes,
  qbPool,
  setQbPool,
  onApply,
  onResetDefaults,
}) {
  const [draftAttributes, setDraftAttributes] = useState(attributes);
  const [draftPool, setDraftPool] = useState(deepClonePool(qbPool));

  React.useEffect(() => {
    if (isOpen) {
      setDraftAttributes(attributes);
      setDraftPool(deepClonePool(qbPool));
    }
  }, [isOpen, attributes, qbPool]);

  if (!isOpen) return null;

  const updateAttribute = (index, value) => {
    const cleaned = value.trim() || `Attribute ${index + 1}`;
    const next = [...draftAttributes];
    const previous = next[index];
    next[index] = cleaned;
    setDraftAttributes(next);
    setDraftPool((prev) =>
      prev.map((qb) => {
        const nextTraits = { ...qb.traits };
        const existing = nextTraits[previous] ?? previous;
        delete nextTraits[previous];
        nextTraits[cleaned] = existing;
        return { ...qb, traits: normalizeTraits(next, nextTraits) };
      })
    );
  };

  const addAttribute = () => {
    const value = `New Attribute ${draftAttributes.length + 1}`;
    const next = [...draftAttributes, value];
    setDraftAttributes(next);
    setDraftPool((prev) => prev.map((qb) => ({ ...qb, traits: normalizeTraits(next, qb.traits) })));
  };

  const removeAttribute = (index) => {
    if (draftAttributes.length <= 1) return;
    const removed = draftAttributes[index];
    const next = draftAttributes.filter((_, i) => i !== index);
    setDraftAttributes(next);
    setDraftPool((prev) =>
      prev.map((qb) => {
        const nextTraits = { ...qb.traits };
        delete nextTraits[removed];
        return { ...qb, traits: normalizeTraits(next, nextTraits) };
      })
    );
  };

  const updateQb = (index, field, value) => {
    setDraftPool((prev) => prev.map((qb, i) => (i === index ? { ...qb, [field]: value } : qb)));
  };

  const updateQbTrait = (index, attribute, value) => {
    setDraftPool((prev) =>
      prev.map((qb, i) =>
        i === index ? { ...qb, traits: { ...qb.traits, [attribute]: value } } : qb
      )
    );
  };

  const addQb = () => {
  setDraftPool((prev) => [
    ...prev,
    {
      name: `New QB ${prev.length + 1}`,
      team: "Custom Team",
      archetype: "Custom Archetype",
      teamColors: {
        primary: "from-slate-500/30 to-cyan-500/20",
        chip: "text-slate-100",
        glow: "border-slate-300/20 bg-slate-400/10",
        button: "hover:border-slate-300/30",
      },
      traits: normalizeTraits(draftAttributes, {}),
      ratings: normalizeRatings(draftAttributes, {}),
    },
  ]);
};
  const removeQb = (index) => {
    if (draftPool.length <= 1) return;
    setDraftPool((prev) => prev.filter((_, i) => i !== index));
  };

  const applyChanges = () => {
    const nextAttributes = draftAttributes.map((attr, idx) => attr.trim() || `Attribute ${idx + 1}`);
    const nextPool = sanitizePool(draftPool, nextAttributes);
    setAttributes(nextAttributes);
    setQbPool(nextPool);
    onApply(nextAttributes, nextPool);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm">
      <div className="mx-auto mt-4 max-h-[94vh] w-[min(96vw,1280px)] overflow-y-auto rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-2xl">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Admin Panel</div>
            <h2 className="mt-2 text-3xl font-black text-white">Customize attributes and QB pool</h2>
            <p className="mt-2 text-sm text-slate-400">Edit the live setup without touching code. Apply changes to instantly rebuild the draft format.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={onResetDefaults} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10">
              Reset Defaults
            </button>
            <button onClick={onClose} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10">
              <X className="mr-2 inline h-4 w-4" /> Close
            </button>
            <button onClick={applyChanges} className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950">
              Apply Changes
            </button>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[0.85fr_1.4fr_0.85fr]">
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Shared Draft Attributes</div>
                <div className="mt-2 text-lg font-bold text-white">Edit the blueprint</div>
              </div>
              <button onClick={addAttribute} className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950">
                <Plus className="mr-2 inline h-4 w-4" /> Add
              </button>
            </div>
            <div className="space-y-3">
              {draftAttributes.map((attr, index) => (
                <div key={`${attr}-${index}`} className="flex gap-3">
                  <input
                    value={attr}
                    onChange={(e) => updateAttribute(index, e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none"
                  />
                  <button onClick={() => removeAttribute(index)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Quarterback Pool</div>
                <div className="mt-2 text-lg font-bold text-white">Edit players without touching code</div>
              </div>
              <button onClick={addQb} className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950">
                <Plus className="mr-2 inline h-4 w-4" /> Add QB
              </button>
            </div>
            <div className="space-y-4">
              {draftPool.map((qb, index) => (
                <div key={`${qb.name}-${index}`} className="rounded-3xl border border-white/10 bg-slate-950/35 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="text-sm font-bold text-white">QB #{index + 1}</div>
                    <button onClick={() => removeQb(index)} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-200 hover:bg-white/10">
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <input value={qb.name} onChange={(e) => updateQb(index, "name", e.target.value)} placeholder="QB Name" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none" />
                    <input value={qb.team} onChange={(e) => updateQb(index, "team", e.target.value)} placeholder="Team" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none" />
                    <input value={qb.archetype} onChange={(e) => updateQb(index, "archetype", e.target.value)} placeholder="Archetype" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none" />
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {draftAttributes.map((attribute) => (
                      <div key={attribute}>
                        <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-slate-400">{attribute}</div>
                        <input
                          value={qb.traits[attribute] || ""}
                          onChange={(e) => updateQbTrait(index, attribute, e.target.value)}
                          placeholder={`Trait label for ${attribute}`}
                          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none"
                        />
                      </div>
                    ))}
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
function ResultsScreen({ game, attributes, onPlayAgain, onBackToLanding }) {
  const { players } = game;
  const leftPlayer = players[0];
  const rightPlayer = players[1];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.85),rgba(2,6,23,1)),linear-gradient(180deg,#0f172a_0%,#020617_100%)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="text-center">
          <div className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-200">
            Position Battle
          </div>

          <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            Final Player Cards
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
            Both builds are complete. Compare the final players side by side and see which build came out stronger.
          </p>
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1fr_auto_1fr] xl:items-start">
          <div className={`rounded-[2rem] bg-gradient-to-br ${leftPlayer.accent} p-[1px] shadow-2xl`}>
            <div className="rounded-[2rem] bg-slate-950/95 p-5">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      Player 1 Build
                    </div>
                    <h2 className="mt-2 text-3xl font-black text-white">
                      {leftPlayer.displayName || leftPlayer.label}
                    </h2>
                    <div className="mt-3 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-200">
                      Custom Athlete Card
                    </div>
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.25rem] border border-white/10 bg-black/20 text-2xl font-black text-white">
                    P1
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {attributes.map((attribute, i) => {
                    const pick = leftPlayer.picks[i];

                    return (
                      <div
                        key={attribute}
                        className={`rounded-2xl border p-4 ${
                          pick?.colors
                            ? `bg-gradient-to-br ${pick.colors.primary}`
                            : "bg-white/[0.03]"
                        } ${
                          QB_RARITY_STYLES[pick?.rarity]?.glow || ""
                        } ${
                          QB_RARITY_STYLES[pick?.rarity]?.border || "border-white/10"
                        }`}
                      >
                        <div className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                          {attribute}
                        </div>

                        {pick?.rarity && pick.rarity !== "common" && (
                          <div className="mt-2">
                            <span
                              className={`rounded-full border px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider ${
                                QB_RARITY_STYLES[pick.rarity]?.badge
                              }`}
                            >
                              {pick.rarity}
                            </span>
                          </div>
                        )}

                        <div className={`mt-2 text-2xl font-bold ${pick?.colors?.chip || "text-white"}`}>
                          {pick?.qb || "Not selected"}
                        </div>

                        <div className="mt-1 text-base text-slate-200">
                          {pick?.label || "—"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center xl:pt-24">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl font-black text-white shadow-2xl">
              VS
            </div>
          </div>

          <div className={`rounded-[2rem] bg-gradient-to-br ${rightPlayer.accent} p-[1px] shadow-2xl`}>
            <div className="rounded-[2rem] bg-slate-950/95 p-5">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      Player 2 Build
                    </div>
                    <h2 className="mt-2 text-3xl font-black text-white">
                      {rightPlayer.displayName || rightPlayer.label}
                    </h2>
                    <div className="mt-3 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-200">
                      Custom Athlete Card
                    </div>
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.25rem] border border-white/10 bg-black/20 text-2xl font-black text-white">
                    P2
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {attributes.map((attribute, i) => {
                    const pick = rightPlayer.picks[i];

                    return (
                      <div
                        key={attribute}
                        className={`rounded-2xl border p-4 ${
                          pick?.colors
                            ? `bg-gradient-to-br ${pick.colors.primary}`
                            : "bg-white/[0.03]"
                        } ${
                          QB_RARITY_STYLES[pick?.rarity]?.glow || ""
                        } ${
                          QB_RARITY_STYLES[pick?.rarity]?.border || "border-white/10"
                        }`}
                      >
                        <div className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                          {attribute}
                        </div>
                        
                        {pick?.rarity && pick.rarity !== "common" && (
                          <div className="mt-2">
                            <span
                              className={`rounded-full border px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider ${
                                QB_RARITY_STYLES[pick.rarity]?.badge
                              }`}
                            >
                              {pick.rarity}
                            </span>
                          </div>
                        )}

                        <div className={`mt-2 text-2xl font-bold ${pick?.colors?.chip || "text-white"}`}>
                          {pick?.qb || "Not selected"}
                        </div>

                        <div className="mt-1 text-base text-slate-200">
                          {pick?.label || "—"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onPlayAgain}
            className="rounded-2xl bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.15em] text-slate-950 hover:scale-[1.02]"
          >
            New Draft
          </button>

          <button
            onClick={onBackToLanding}
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-200 hover:bg-white/10"
          >
            Landing Page
          </button>
        </div>
      </div>
    </div>
  );
}
export default function NflQbDraftGamePrototype() {
  const [screen, setScreen] = useState("landing");
  const [playerNames, setPlayerNames] = useState(["", ""]);
  const [attributes, setAttributes] = useState(INITIAL_ATTRIBUTES);
  const [qbPool, setQbPool] = useState(() => sanitizePool(deepClonePool(INITIAL_QB_POOL), INITIAL_ATTRIBUTES));
  const [adminOpen, setAdminOpen] = useState(false);
  const [game, setGame] = useState(() => createInitialGame(["", ""], INITIAL_ATTRIBUTES, sanitizePool(deepClonePool(INITIAL_QB_POOL), INITIAL_ATTRIBUTES)));
useEffect(() => {
  if (game.finished) {
    setScreen("results");
  }
}, [game.finished]);
  const totalPicks = useMemo(() => game.players.reduce((sum, p) => sum + p.picks.filter(Boolean).length, 0), [game.players]);

  const handleNameChange = (index, value) => {
    setPlayerNames((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const rebuildGame = (nextAttributes = attributes, nextPool = qbPool) => {
    setGame(createInitialGame(playerNames, nextAttributes, nextPool));
    if (screen !== "game") return;
    setScreen("game");
  };

  const startGame = () => {
    setGame(createInitialGame(playerNames, attributes, qbPool));
    setScreen("game");
  };

  const resetGame = () => {
    setGame(createInitialGame(playerNames, attributes, qbPool));
    setScreen("game");
  };

  const resetDefaults = () => {
    const nextAttributes = [...INITIAL_ATTRIBUTES];
    const nextPool = sanitizePool(deepClonePool(INITIAL_QB_POOL), nextAttributes);
    setAttributes(nextAttributes);
    setQbPool(nextPool);
    setGame(createInitialGame(playerNames, nextAttributes, nextPool));
  };

  const backToLanding = () => setScreen("landing");

  const rerollQB = () => {
  setGame((prev) => {
    if (prev.finished) return prev;

    const excludeNames = prev.revealedQB ? [prev.revealedQB.name] : [];
    const nextQB = getRandomQB(qbPool, excludeNames);

    return {
      ...prev,
      revealedQB: nextQB,
      recentQBs: [nextQB, ...prev.recentQBs].slice(0, 6),
    };
  });
};

const pickTrait = (attribute) => {
  setGame((prev) => {
    if (prev.finished || !prev.revealedQB) return prev;

    const activeIndex = prev.currentTurn - 1;
    const slotIndex = attributes.indexOf(attribute);

    if (slotIndex === -1) return prev;
    if (prev.players[activeIndex].picks[slotIndex]) return prev;

    const players = prev.players.map((player) => ({
      ...player,
      picks: [...player.picks],
    }));

    const historyEntry = {
      playerIndex: activeIndex,
      slotIndex,
      previousTurn: prev.currentTurn,
      previousRound: prev.round,
      previousRevealedQB: prev.revealedQB,
      previousRecentQBs: [...prev.recentQBs],
    };

    players[activeIndex].picks[slotIndex] = {
      attribute,
      label: prev.revealedQB.traits[attribute] || attribute,
      qb: prev.revealedQB.name,
      team: prev.revealedQB.team,
      colors: prev.revealedQB.teamColors,
      rating: prev.revealedQB.ratings?.[attribute] || 80,
      rarity: prev.revealedQB.rarity || "common",
    };

    const nextTurn = prev.currentTurn === 1 ? 2 : 1;
    const finished = players.every((player) => player.picks.every(Boolean));

    return {
      ...prev,
      players,
      currentTurn: finished ? prev.currentTurn : nextTurn,
      round: prev.currentTurn === 2 ? prev.round + 1 : prev.round,
      finished,
      history: [...prev.history, historyEntry],
    };
  });
};

const undoLastPick = () => {
  setGame((prev) => {
    if (!prev.history.length) return prev;

    const lastMove = prev.history[prev.history.length - 1];

    const players = prev.players.map((player) => ({
      ...player,
      picks: [...player.picks],
    }));

    players[lastMove.playerIndex].picks[lastMove.slotIndex] = null;

    return {
      ...prev,
      players,
      currentTurn: lastMove.previousTurn,
      round: lastMove.previousRound,
      revealedQB: lastMove.previousRevealedQB,
      recentQBs: lastMove.previousRecentQBs,
      finished: false,
      history: prev.history.slice(0, -1),
    };
  });
};

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.8),rgba(2,6,23,1)),linear-gradient(180deg,#0f172a_0%,#020617_100%)] text-white">
      {screen === "landing" ? (
  <LandingPage
    onStart={startGame}
    playerNames={playerNames}
    onNameChange={handleNameChange}
    onOpenAdmin={() => setAdminOpen(true)}
    attributes={attributes}
  />
) : screen === "game" ? (
  <GameplayScreen
    game={game}
    onPick={pickTrait}
    onReroll={rerollQB}
    onUndo={undoLastPick}
    onReset={resetGame}
    onBackToLanding={backToLanding}
    onOpenAdmin={() => setAdminOpen(true)}
    attributes={attributes}
  />
) : (
  <ResultsScreen
    game={game}
    attributes={attributes}
    onPlayAgain={resetGame}
    onBackToLanding={backToLanding}
  />
)}

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        attributes={attributes}
        setAttributes={setAttributes}
        qbPool={qbPool}
        setQbPool={setQbPool}
        onApply={rebuildGame}
        onResetDefaults={resetDefaults}
      />

      <div className="fixed bottom-4 left-1/2 z-20 w-[min(92vw,980px)] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col gap-2 text-xs text-slate-300 md:flex-row md:items-center md:justify-between">
          <div className="uppercase tracking-[0.2em] text-slate-400">Prototype status</div>
          <div className="flex flex-wrap items-center gap-3">
            <span>{screen === "landing" ? "Landing page active" : "Gameplay active"}</span>
            <span>•</span>
            <span>{totalPicks} / {attributes.length * 2} picks made</span>
            <span>•</span>
            <span>{qbPool.length} QBs in pool</span>
            <span>•</span>
            <span>{attributes.length} shared attributes</span>
            <span>•</span>
            <span>No winner calculation included</span>
          </div>
        </div>
      </div>
    </div>
  );
}
