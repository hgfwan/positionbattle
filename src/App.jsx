import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Shield,
  Zap,
  RotateCcw,
  ArrowRight,
  Users,
  Star,
  CheckCircle2,
  Settings2,
  Plus,
  Trash2,
  X,
  Dumbbell,
  Target,
  Move,
  Brain,
  Flame,
  UsersRound,
} from "lucide-react";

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
    primary: "bg-red-500/50",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Falcons: {
    primary: "bg-red-500/50",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Ravens: {
    primary: "bg-purple-600/50",
    chip: "text-purple-100",
    glow: "border-purple-400/20 bg-purple-500/10",
    button: "hover:border-purple-300/30",
  },
  Bills: {
    primary: "bg-blue-600/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Panthers: {
    primary: "bg-sky-600/50",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Bears: {
    primary: "bg-orange-600/50",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Bengals: {
    primary: "bg-orange-600/50",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Browns: {
    primary: "bg-orange-600/50",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Cowboys: {
    primary: "bg-blue-600/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Broncos: {
    primary: "bg-orange-500/50",
    chip: "text-orange-100",
    glow: "border-orange-400/20 bg-orange-500/10",
    button: "hover:border-orange-300/30",
  },
  Lions: {
    primary: "bg-blue-500/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Packers: {
    primary: "bg-emerald-800/50",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Texans: {
    primary: "bg-blue-800/35",
    chip: "text-blue-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Colts: {
    primary: "bg-blue-600/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Jaguars: {
    primary: "bg-teal-600/50",
    chip: "text-teal-100",
    glow: "border-teal-400/20 bg-teal-500/10",
    button: "hover:border-teal-300/30",
  },
  Chiefs: {
    primary: "bg-red-600/50",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Raiders: {
    primary: "bg-slate-500/60",
    chip: "text-slate-100",
    glow: "border-slate-400/20 bg-slate-500/10",
    button: "hover:border-slate-300/30",
  },
  Chargers: {
    primary: "bg-sky-500/50",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Rams: {
    primary: "bg-blue-600/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Dolphins: {
    primary: "bg-cyan-500/50",
    chip: "text-cyan-100",
    glow: "border-cyan-400/20 bg-cyan-500/10",
    button: "hover:border-cyan-300/30",
  },
  Vikings: {
    primary: "bg-purple-600/50",
    chip: "text-purple-100",
    glow: "border-purple-400/20 bg-purple-500/10",
    button: "hover:border-purple-300/30",
  },
  Patriots: {
    primary: "bg-blue-700/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Saints: {
    primary: "bg-yellow-500/45",
    chip: "text-yellow-100",
    glow: "border-yellow-400/20 bg-yellow-500/10",
    button: "hover:border-yellow-300/30",
  },
  Giants: {
    primary: "bg-blue-700/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Jets: {
    primary: "bg-emerald-700/50",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Eagles: {
    primary: "bg-emerald-500/50",
    chip: "text-emerald-100",
    glow: "border-emerald-400/20 bg-emerald-500/10",
    button: "hover:border-emerald-300/30",
  },
  Steelers: {
    primary: "bg-yellow-700/50",
    chip: "text-yellow-100",
    glow: "border-yellow-400/20 bg-yellow-500/10",
    button: "hover:border-yellow-300/30",
  },
  Seahawks: {
    primary: "bg-blue-800/50",
    chip: "text-blue-100",
    glow: "border-blue-400/20 bg-blue-500/10",
    button: "hover:border-blue-300/30",
  },
  Buccaneers: {
    primary: "bg-red-700/50",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Titans: {
    primary: "bg-sky-600/50",
    chip: "text-sky-100",
    glow: "border-sky-400/20 bg-sky-500/10",
    button: "hover:border-sky-300/30",
  },
  Commanders: {
    primary: "bg-red-600/50",
    chip: "text-red-100",
    glow: "border-red-400/20 bg-red-500/10",
    button: "hover:border-red-300/30",
  },
  Niners: {
    primary: "bg-red-700/50",
    chip: "text-yellow-100",
    glow: "border-yellow-400/20 bg-yellow-500/10",
    button: "hover:border-yellow-300/30",
  },
};
const ATTRIBUTE_ICONS = {
  "Arm Strength": Dumbbell,
  Accuracy: Target,
  Mobility: Move,
  Awareness: Brain,
  "Clutch Gene": Flame,
  Leadership: UsersRound,
};
const QB_RARITY_WEIGHTS = {
  common: 40,
  rare: 35,
  elite: 20,
  legend: 5,
};
const QB_RARITY_STYLES = {
  common: {
    badge: "bg-slate-400/20 text-slate-200 border-slate-300/30",
    glow: "",
    border: "border-3 border-white/10",
    smoke: "",
  },

  rare: {
    badge: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    glow: "rarity-pulse",
    border: "border-3 border-blue-300 ring-2 ring-blue-400/40",
    smoke: "bg-blue-200/5",
  },

  elite: {
    badge: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    glow: "elite-pulse",
    border: "border-3 border-purple-300 ring-2 ring-purple-400/50",
    smoke: "bg-purple-200/5",
  },

  legend: {
    badge: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
    glow: "legend-pulse",
    border: "border-3 border-yellow-200 ring-2 ring-yellow-300/70",
    smoke: "bg-yellow-200/5",
  },
};

const FINAL_ARCHETYPE_BUCKETS = {
  power: {
    label: "Power",
    attributes: ["Arm Strength"],
    names: [
      "Gunslinger",
      "Cannon Arm",
      "Rocket Passer",
      "Vertical Bomber",
      "Power Thrower",
      "Deep Ball Artist",
      "Explosive Thrower",
      "Big-Play Bomber",
      "Arm Talent Star",
      "Sideline Sniper",
    ],
  },

  precision: {
    label: "Precision",
    attributes: ["Accuracy"],
    names: [
      "Precision Passer",
      "Pocket Surgeon",
      "Timing Thrower",
      "Ball Placement Artist",
      "Surgical Distributor",
      "Touch Specialist",
      "Sharp Shooter",
      "Rhythm Passer",
      "Accuracy Technician",
      "Elite Placer",
    ],
  },

  mobility: {
    label: "Mobility",
    attributes: ["Mobility"],
    names: [
      "Dual-Threat",
      "Escape Artist",
      "Dynamic Runner",
      "Improviser",
      "Open-Field Creator",
      "Scramble Specialist",
      "Pocket Escapist",
      "Freelance Creator",
      "RPO Weapon",
      "Mobile Magician",
    ],
  },

  iq: {
    label: "IQ",
    attributes: ["Awareness"],
    names: [
      "Field General",
      "Coverage Decoder",
      "Pocket Processor",
      "Chessmaster",
      "High-IQ Operator",
      "Defensive Reader",
      "Pre-Snap Savant",
      "Tactical Commander",
      "Read Specialist",
      "Film Room General",
    ],
  },

  clutch: {
    label: "Clutch",
    attributes: ["Clutch Gene"],
    names: [
      "Ice Veins",
      "Clutch Killer",
      "Prime-Time Closer",
      "Late-Game Assassin",
      "Big-Game Hunter",
      "Pressure King",
      "Money Drive Specialist",
      "Fourth-Quarter Star",
      "Crunch-Time Creator",
      "Comeback Killer",
    ],
  },

  leadership: {
    label: "Leadership",
    attributes: ["Leadership"],
    names: [
      "Franchise Leader",
      "Commander",
      "Captain",
      "Locker Room Alpha",
      "Tone Setter",
      "Culture Builder",
      "Command Presence",
      "Rally Leader",
      "Huddle Leader",
      "Team Builder",
    ],
  },
};

const FINAL_ARCHETYPE_COMBOS = {
  "power|iq": [
    "Tactical Gunslinger",
    "Field General Bomber",
    "Pocket Cannon",
    "Strategic Gunslinger",
    "Coverage Reader Bomber",
    "Vertical Commander",
    "Processor Passer",
    "High-IQ Cannon",
    "Chessmaster Thrower",
    "Defensive Decoder Gunslinger",
  ],

  "power|clutch": [
    "Clutch Gunslinger",
    "Ice Veins Bomber",
    "Big-Game Cannon",
    "Pressure-Proof Thrower",
    "Crunch-Time Gunslinger",
    "Prime-Time Passer",
    "Late-Game Rocket",
    "Vertical Assassin",
    "Deep Ball Closer",
    "Power Throw Closer",
  ],

  "power|leadership": [
    "Franchise Gunslinger",
    "Captain Cannon",
    "Commanding Bomber",
    "Locker Room Gunslinger",
    "Leadership Thrower",
    "Tone Setter Bomber",
    "Huddle Commander",
    "Culture Cannon",
    "Strong-Arm Captain",
    "Alpha Gunslinger",
  ],

  "precision|iq": [
    "Pocket Surgeon",
    "Precision Field General",
    "Surgical Commander",
    "Accuracy Maestro",
    "Timing Technician",
    "Read-and-React Specialist",
    "Precision Processor",
    "Ball Placement General",
    "Pocket Maestro",
    "Tactical Distributor",
  ],

  "precision|clutch": [
    "Clutch Precision Passer",
    "Ice Cold Technician",
    "Late-Game Surgeon",
    "Money Throw Artist",
    "Prime-Time Precision",
    "Surgical Closer",
    "Accuracy Assassin",
    "Fourth-Quarter Artist",
    "Sharp Shooter Closer",
    "Pressure-Proof Technician",
  ],

  "precision|leadership": [
    "Franchise Distributor",
    "Captain Technician",
    "Commanding Precision Passer",
    "Leadership Surgeon",
    "Alpha Distributor",
    "Tone Setter Technician",
    "Huddle Maestro",
    "Culture Passer",
    "Team-First Precision QB",
    "Field Commander Passer",
  ],

  "mobility|iq": [
    "Dual-Threat Field General",
    "Smart Scrambler",
    "Tactical Escape Artist",
    "Mobile Field General",
    "RPO Commander",
    "Pocket Escape Savant",
    "Dynamic Processor",
    "Improviser General",
    "Open-Field Reader",
    "Read-and-Run Specialist",
  ],

  "mobility|clutch": [
    "Clutch Playmaker",
    "Comeback Creator",
    "Late-Game Escape Artist",
    "Prime-Time Improviser",
    "Fourth-Quarter Runner",
    "Chaos Closer",
    "Pressure-Proof Creator",
    "Ice Veins Playmaker",
    "Big-Game Improviser",
    "Crunch-Time Weapon",
  ],

  "mobility|leadership": [
    "Dual-Threat Captain",
    "Alpha Playmaker",
    "Commanding Creator",
    "Franchise Improviser",
    "Leadership Runner",
    "Tone Setter Playmaker",
    "Huddle Escape Artist",
    "Culture Creator",
    "Dynamic Team Leader",
    "Open-Field Commander",
  ],

  "iq|clutch": [
    "Ice Veins General",
    "Clutch Commander",
    "Big-Game Field General",
    "Pressure-Proof Processor",
    "Late-Game Strategist",
    "Prime-Time General",
    "Crunch-Time Chessmaster",
    "Comeback Commander",
    "Defensive Decoder Closer",
    "Money Drive General",
  ],

  "iq|leadership": [
    "Franchise Commander",
    "Field Captain",
    "Command Presence QB",
    "Locker Room General",
    "Culture Commander",
    "Alpha Field General",
    "Team Builder QB",
    "Tactical Captain",
    "Huddle General",
    "Complete Commander",
  ],

  "clutch|leadership": [
    "Captain Closer",
    "Franchise Assassin",
    "Alpha Clutch Leader",
    "Prime-Time Captain",
    "Commanding Closer",
    "Locker Room Assassin",
    "Culture Closer",
    "Rally Leader QB",
    "Big-Game Commander",
    "Late-Game Captain",
  ],
};
function normalizeBucketKey(a, b) {
  return [a, b].sort().join("|");
}

function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function pickDeterministic(list, seed) {
  if (!list || !list.length) return "";
  return list[hashString(seed) % list.length];
}

function scoreFinalBuildBuckets(player, attributes) {
  const scores = {
    power: 0,
    precision: 0,
    mobility: 0,
    iq: 0,
    clutch: 0,
    leadership: 0,
  };

  attributes.forEach((attribute, index) => {
    const pick = player.picks[index];
    if (!pick) return;

    const rarityBoost =
      pick.rarity === "legend"
        ? 3
        : pick.rarity === "elite"
        ? 2
        : pick.rarity === "rare"
        ? 1
        : 0;

    const baseScore = 10 + rarityBoost + Math.round((pick.rating || 80) / 20);

    if (attribute === "Arm Strength") scores.power += baseScore;
    if (attribute === "Accuracy") scores.precision += baseScore;
    if (attribute === "Mobility") scores.mobility += baseScore;
    if (attribute === "Awareness") scores.iq += baseScore;
    if (attribute === "Clutch Gene") scores.clutch += baseScore;
    if (attribute === "Leadership") scores.leadership += baseScore;
  });

  return scores;
}

function generateFinalBuildArchetype(player, attributes) {
  const scores = scoreFinalBuildBuckets(player, attributes);

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  const [primaryKey, primaryScore] = ranked[0];
  const [secondaryKey, secondaryScore] = ranked[1];

  const seedBase = player.picks
    .filter(Boolean)
    .map(
      (pick) =>
        `${pick.qb}-${pick.attribute}-${pick.label}-${pick.rarity || "common"}`
    )
    .join("|");

  if (!primaryKey) return "Custom Athlete";

  if (!secondaryKey || primaryScore === 0) {
    return pickDeterministic(
      FINAL_ARCHETYPE_BUCKETS[primaryKey]?.names || ["Custom Athlete"],
      `${seedBase}|${primaryKey}`
    );
  }

  const comboKey = normalizeBucketKey(primaryKey, secondaryKey);
  const comboList = FINAL_ARCHETYPE_COMBOS[comboKey];

  if (comboList && comboList.length) {
    return pickDeterministic(comboList, `${seedBase}|${comboKey}`);
  }

  const primaryName = pickDeterministic(
    FINAL_ARCHETYPE_BUCKETS[primaryKey]?.names || ["Custom"],
    `${seedBase}|${primaryKey}|primary`
  );

  const secondaryName = pickDeterministic(
    FINAL_ARCHETYPE_BUCKETS[secondaryKey]?.names || ["Athlete"],
    `${seedBase}|${secondaryKey}|secondary`
  );

  return `${primaryName} ${secondaryName}`;
}

const INITIAL_QB_POOL = [
  {
    name: "Patrick Mahomes",
    team: "Kansas City Chiefs",
    rarity: "elite",
    archetype: "Off-Script Genius",
    teamColors: TEAM_COLOR_PRESETS.Chiefs,
    traits: {
      "Arm Strength": "Impossible Angles",
      Accuracy: "Off-Platform Precision",
      Mobility: "Escape Artist",
      Awareness: "Chaos Processing",
      "Clutch Gene": "Big-Game Magic",
      Leadership: "Dynasty Command",
    },
    ratings: {
      "Arm Strength": 98,
      Accuracy: 96,
      Mobility: 92,
      Awareness: 97,
      "Clutch Gene": 99,
      Leadership: 97,
    },
  },
  {
    name: "Josh Allen",
    team: "Buffalo Bills",
    rarity: "elite",
    archetype: "Power Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Bills,
    traits: {
      "Arm Strength": "Missile Arm",
      Accuracy: "Cross-Field Lasers",
      Mobility: "Power Runner",
      Awareness: "Aggressive Vision",
      "Clutch Gene": "Hero Ball",
      Leadership: "Alpha Energy",
    },
    ratings: {
      "Arm Strength": 99,
      Accuracy: 89,
      Mobility: 93,
      Awareness: 89,
      "Clutch Gene": 92,
      Leadership: 94,
    },
  },
  {
    name: "Otto Graham",
    team: "Cleveland Browns",
    rarity: "legend",
    archetype: "Championship Commander",
    teamColors: TEAM_COLOR_PRESETS.Browns,
    traits: {
      "Arm Strength": "Classic Deep Ball",
      Accuracy: "Field Precision",
      Mobility: "Pocket Runner",
      Awareness: "Strategic Genius",
      "Clutch Gene": "Title Game Hero",
      Leadership: "Dynasty Builder",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 95,
      Mobility: 85,
      Awareness: 97,
      "Clutch Gene": 98,
      Leadership: 98,
    },
  },
  {
    name: "Lamar Jackson",
    team: "Baltimore Ravens",
    rarity: "elite",
    archetype: "Human Joystick",
    teamColors: TEAM_COLOR_PRESETS.Ravens,
    traits: {
      "Arm Strength": "Live Arm",
      Accuracy: "Move-Throw Precision",
      Mobility: "Untouchable Speed",
      Awareness: "Scramble Vision",
      "Clutch Gene": "Momentum Breaker",
      Leadership: "Team Spark",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 89,
      Mobility: 99,
      Awareness: 92,
      "Clutch Gene": 94,
      Leadership: 93,
    },
  },
  {
    name: "Joe Burrow",
    team: "Cincinnati Bengals",
    rarity: "elite",
    archetype: "Ice-Cold Assassin",
    teamColors: TEAM_COLOR_PRESETS.Bengals,
    traits: {
      "Arm Strength": "Drive Throws",
      Accuracy: "Elite Placement",
      Mobility: "Pocket Slides",
      Awareness: "Coverage Killer",
      "Clutch Gene": "Ice Veins",
      Leadership: "Calm Commander",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 97,
      Mobility: 81,
      Awareness: 96,
      "Clutch Gene": 98,
      Leadership: 95,
    },
  },
  {
    name: "Justin Herbert",
    team: "Los Angeles Chargers",
    rarity: "rare",
    archetype: "Prototype Cannon",
    teamColors: TEAM_COLOR_PRESETS.Chargers,
    traits: {
      "Arm Strength": "Laser Cannon",
      Accuracy: "Drive Placement",
      Mobility: "Athletic Pocket Movement",
      Awareness: "Field Vision",
      "Clutch Gene": "Late Drive Fire",
      Leadership: "Franchise Pillar",
    },
    ratings: {
      "Arm Strength": 99,
      Accuracy: 93,
      Mobility: 86,
      Awareness: 92,
      "Clutch Gene": 89,
      Leadership: 91,
    },
  },
  {
    name: "Fran Tarkenton",
    team: "Minnesota Vikings",
    rarity: "legend",
    archetype: "Scrambling Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Vikings,
    traits: {
      "Arm Strength": "Improvised Deep Ball",
      Accuracy: "Moving Throws",
      Mobility: "Escape Artist",
      Awareness: "Field Vision",
      "Clutch Gene": "Game Saver",
      Leadership: "Team Captain",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 92,
      Mobility: 94,
      Awareness: 93,
      "Clutch Gene": 94,
      Leadership: 94,
    },
  },
  {
    name: "Jalen Hurts",
    team: "Philadelphia Eagles",
    rarity: "rare",
    archetype: "Power Dual-Threat",
    teamColors: TEAM_COLOR_PRESETS.Eagles,
    traits: {
      "Arm Strength": "Drive Ball",
      Accuracy: "Red-Zone Placement",
      Mobility: "Power Runner",
      Awareness: "RPO Vision",
      "Clutch Gene": "Big-Moment Calm",
      Leadership: "Locker Room Alpha",
    },
    ratings: {
      "Arm Strength": 89,
      Accuracy: 91,
      Mobility: 94,
      Awareness: 91,
      "Clutch Gene": 94,
      Leadership: 96,
    },
  },
  {
    name: "C.J. Stroud",
    team: "Houston Texans",
    rarity: "common",
    archetype: "Precision Thrower",
    teamColors: TEAM_COLOR_PRESETS.Texans,
    traits: {
      "Arm Strength": "Easy RPMs",
      Accuracy: "Layered Placement",
      Mobility: "Smooth Escape",
      Awareness: "Advanced Anticipation",
      "Clutch Gene": "Quiet Nerves",
      Leadership: "Franchise Calm",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 94,
      Mobility: 84,
      Awareness: 93,
      "Clutch Gene": 90,
      Leadership: 91,
    },
  },
  {
    name: "Brock Purdy",
    team: "San Francisco 49ers",
    rarity: "common",
    archetype: "System Surgeon",
    teamColors: TEAM_COLOR_PRESETS.Niners,
    traits: {
      "Arm Strength": "Quick Trigger",
      Accuracy: "Timing Precision",
      Mobility: "Pocket Movement",
      Awareness: "Fast Processing",
      "Clutch Gene": "Late Drive Calm",
      Leadership: "Team Confidence",
    },
    ratings: {
      "Arm Strength": 84,
      Accuracy: 93,
      Mobility: 78,
      Awareness: 95,
      "Clutch Gene": 90,
      Leadership: 91,
    },
  },
  {
    name: "Tua Tagovailoa",
    team: "Atlanta Falcons",
    rarity: "common",
    archetype: "Rhythm Distributor",
    teamColors: TEAM_COLOR_PRESETS.Falcons,
    traits: {
      "Arm Strength": "Quick Release",
      Accuracy: "Timing Precision",
      Mobility: "Pocket Drift",
      Awareness: "Anticipation Master",
      "Clutch Gene": "Quick Strike Drives",
      Leadership: "Offensive Conductor",
    },
    ratings: {
      "Arm Strength": 84,
      Accuracy: 95,
      Mobility: 79,
      Awareness: 94,
      "Clutch Gene": 88,
      Leadership: 90,
    },
  },
  {
    name: "Matthew Stafford",
    team: "Los Angeles Rams",
    rarity: "rare",
    archetype: "Veteran Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Rams,
    traits: {
      "Arm Strength": "Sidearm Rocket",
      Accuracy: "Tight Window Darts",
      Mobility: "Pocket Slide",
      Awareness: "Defensive Recognition",
      "Clutch Gene": "Super Bowl Grit",
      Leadership: "Veteran Presence",
    },
    ratings: {
      "Arm Strength": 95,
      Accuracy: 92,
      Mobility: 70,
      Awareness: 93,
      "Clutch Gene": 94,
      Leadership: 92,
    },
  },
  {
    name: "Jordan Love",
    team: "Green Bay Packers",
    rarity: "common",
    archetype: "Emerging Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Packers,
    traits: {
      "Arm Strength": "Effortless Velocity",
      Accuracy: "Confident Placement",
      Mobility: "Creative Escapes",
      Awareness: "Aggressive Vision",
      "Clutch Gene": "Fearless Trigger",
      Leadership: "New Era Energy",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 88,
      Mobility: 86,
      Awareness: 86,
      "Clutch Gene": 87,
      Leadership: 89,
    },
  },
  {
    name: "Kyler Murray",
    team: "Arizona Cardinals",
    rarity: "common",
    archetype: "Electric Scrambler",
    teamColors: TEAM_COLOR_PRESETS.Cardinals,
    traits: {
      "Arm Strength": "Quick Launch",
      Accuracy: "Deep Arc Touch",
      Mobility: "Joystick Movement",
      Awareness: "Sudden Escape Vision",
      "Clutch Gene": "Backyard Magic",
      Leadership: "Franchise Spark",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 87,
      Mobility: 96,
      Awareness: 86,
      "Clutch Gene": 85,
      Leadership: 86,
    },
  },
  {
    name: "Trevor Lawrence",
    team: "Jacksonville Jaguars",
    rarity: "common",
    archetype: "Prototype Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Jaguars,
    traits: {
      "Arm Strength": "Smooth Velocity",
      Accuracy: "Deep Ball Touch",
      Mobility: "Stride Escapes",
      Awareness: "Progression Reads",
      "Clutch Gene": "Comeback Calm",
      Leadership: "Franchise Leader",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 90,
      Mobility: 86,
      Awareness: 88,
      "Clutch Gene": 87,
      Leadership: 90,
    },
  },
  {
    name: "Dak Prescott",
    team: "Dallas Cowboys",
    rarity: "common",
    archetype: "Command Distributor",
    teamColors: TEAM_COLOR_PRESETS.Cowboys,
    traits: {
      "Arm Strength": "Drive Throws",
      Accuracy: "Timing Routes",
      Mobility: "Pocket Escapes",
      Awareness: "Defensive Reads",
      "Clutch Gene": "Late Drive Calm",
      Leadership: "Locker Room Anchor",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 91,
      Mobility: 84,
      Awareness: 91,
      "Clutch Gene": 87,
      Leadership: 92,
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
      Accuracy: "Impossible Angles",
      Mobility: "Pocket Glide",
      Awareness: "Defensive Mastery",
      "Clutch Gene": "Ice Veins",
      Leadership: "Veteran Authority",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 98,
      Mobility: 79,
      Awareness: 97,
      "Clutch Gene": 96,
      Leadership: 94,
    },
  },
  {
    name: "Aaron Rodgers",
    team: "Green Bay Packers",
    rarity: "legend",
    archetype: "Playmaking Sniper",
    teamColors: TEAM_COLOR_PRESETS.Packers,
    traits: {
      "Arm Strength": "Laser Release",
      Accuracy: "Impossible Angles",
      Mobility: "Pocket Escape",
      Awareness: "Defensive Chessmaster",
      "Clutch Gene": "Hail Mary Magic",
      Leadership: "Calm Commander",
    },
    ratings: {
      "Arm Strength": 96,
      Accuracy: 98,
      Mobility: 88,
      Awareness: 96,
      "Clutch Gene": 97,
      Leadership: 94,
    },
  },
  {
    name: "Jared Goff",
    team: "Detroit Lions",
    rarity: "common",
    archetype: "System Distributor",
    teamColors: TEAM_COLOR_PRESETS.Lions,
    traits: {
      "Arm Strength": "Clean Drive",
      Accuracy: "In-Structure Precision",
      Mobility: "Pocket Settle",
      Awareness: "Play-Action Reads",
      "Clutch Gene": "Measured Calm",
      Leadership: "Calm Control",
    },
    ratings: {
      "Arm Strength": 84,
      Accuracy: 92,
      Mobility: 66,
      Awareness: 91,
      "Clutch Gene": 88,
      Leadership: 90,
    },
  },
  {
    name: "Baker Mayfield",
    team: "Tampa Bay Buccaneers",
    rarity: "common",
    archetype: "Fiery Competitor",
    teamColors: TEAM_COLOR_PRESETS.Buccaneers,
    traits: {
      "Arm Strength": "Fastball Energy",
      Accuracy: "Rhythm Strikes",
      Mobility: "Chaos Escapes",
      Awareness: "Risky Confidence",
      "Clutch Gene": "Underdog Edge",
      Leadership: "Emotional Lift",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 87,
      Mobility: 80,
      Awareness: 85,
      "Clutch Gene": 89,
      Leadership: 90,
    },
  },
  {
    name: "Bryce Young",
    team: "Carolina Panthers",
    rarity: "common",
    archetype: "Creative Processor",
    teamColors: TEAM_COLOR_PRESETS.Panthers,
    traits: {
      "Arm Strength": "Quick Release",
      Accuracy: "Anticipation Throws",
      Mobility: "Pocket Escape",
      Awareness: "Elite Processing",
      "Clutch Gene": "Calm Creator",
      Leadership: "Field Commander",
    },
    ratings: {
      "Arm Strength": 82,
      Accuracy: 91,
      Mobility: 86,
      Awareness: 93,
      "Clutch Gene": 88,
      Leadership: 90,
    },
  },
  {
    name: "Caleb Williams",
    team: "Chicago Bears",
    rarity: "rare",
    archetype: "Creative Talent",
    teamColors: TEAM_COLOR_PRESETS.Bears,
    traits: {
      "Arm Strength": "Elastic Arm Talent",
      Accuracy: "Improvised Placement",
      Mobility: "Backyard Escape",
      Awareness: "Creative Processing",
      "Clutch Gene": "Big-Play Confidence",
      Leadership: "Franchise Spark",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 88,
      Mobility: 92,
      Awareness: 86,
      "Clutch Gene": 87,
      Leadership: 88,
    },
  },
  {
    name: "Jayden Daniels",
    team: "Washington Commanders",
    rarity: "rare",
    archetype: "Explosive Talent",
    teamColors: TEAM_COLOR_PRESETS.Commanders,
    traits: {
      "Arm Strength": "Deep Strike",
      Accuracy: "Move Throw Precision",
      Mobility: "Elite Speed",
      Awareness: "Fast Processing",
      "Clutch Gene": "Game Breaker",
      Leadership: "Young Leader",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 89,
      Mobility: 97,
      Awareness: 88,
      "Clutch Gene": 90,
      Leadership: 88,
    },
  },
  {
    name: "Bo Nix",
    team: "Denver Broncos",
    rarity: "rare",
    archetype: "Quick Distributor",
    teamColors: TEAM_COLOR_PRESETS.Broncos,
    traits: {
      "Arm Strength": "Quick Release",
      Accuracy: "Timing Throws",
      Mobility: "Scramble Burst",
      Awareness: "Fast Reads",
      "Clutch Gene": "Playmaker Edge",
      Leadership: "Young Commander",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 90,
      Mobility: 86,
      Awareness: 87,
      "Clutch Gene": 85,
      Leadership: 86,
    },
  },
  {
    name: "Drake Maye",
    team: "New England Patriots",
    rarity: "rare",
    archetype: "Franchise Cannon",
    teamColors: TEAM_COLOR_PRESETS.Patriots,
    traits: {
      "Arm Strength": "Elite Cannon",
      Accuracy: "Vertical Placement",
      Mobility: "Athletic Escape",
      Awareness: "Young Field Vision",
      "Clutch Gene": "Aggressive Drive",
      Leadership: "Franchise Leader",
    },
    ratings: {
      "Arm Strength": 97,
      Accuracy: 90,
      Mobility: 90,
      Awareness: 89,
      "Clutch Gene": 91,
      Leadership: 92,
    },
  },
  {
    name: "Michael Penix Jr.",
    team: "Atlanta Falcons",
    rarity: "common",
    archetype: "Lefty Deep Thrower",
    teamColors: TEAM_COLOR_PRESETS.Falcons,
    traits: {
      "Arm Strength": "Deep Launcher",
      Accuracy: "Vertical Darts",
      Mobility: "Pocket Movement",
      Awareness: "Coverage Anticipation",
      "Clutch Gene": "Fearless Throws",
      Leadership: "Team Belief",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 90,
      Mobility: 75,
      Awareness: 88,
      "Clutch Gene": 89,
      Leadership: 88,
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
      Accuracy: "Heat-Check Throws",
      Mobility: "Pocket Escapes",
      Awareness: "Aggressive Reads",
      "Clutch Gene": "Momentum Drives",
      Leadership: "Competitive Fire",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 83,
      Mobility: 82,
      Awareness: 84,
      "Clutch Gene": 86,
      Leadership: 85,
    },
  },
  {
    name: "Tom Brady",
    team: "New England Patriots",
    rarity: "legend",
    archetype: "The GOAT",
    teamColors: TEAM_COLOR_PRESETS.Patriots,
    traits: {
      "Arm Strength": "Clutch Deep Ball",
      Accuracy: "Surgical Precision",
      Mobility: "Pocket Slide",
      Awareness: "Defensive Mastermind",
      "Clutch Gene": "28-3 Comebacks",
      Leadership: "Dynasty Commander",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 99,
      Mobility: 62,
      Awareness: 99,
      "Clutch Gene": 99,
      Leadership: 99,
    },
  },
  {
    name: "Tom Brady",
    team: "Tampa Bay Buccaneers",
    rarity: "legend",
    archetype: "Veteran Champion",
    teamColors: TEAM_COLOR_PRESETS.Buccaneers,
    traits: {
      "Arm Strength": "Deep Play Action",
      Accuracy: "Surgical Throws",
      Mobility: "Pocket Slide",
      Awareness: "Defensive Mastermind",
      "Clutch Gene": "Playoff Killer",
      Leadership: "Seven Ring Leader",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 97,
      Mobility: 70,
      Awareness: 99,
      "Clutch Gene": 99,
      Leadership: 99,
    },
  },
  {
    name: "Michael Vick",
    team: "Philadelphia Eagles",
    rarity: "elite",
    archetype: "Electric Dual Threat",
    teamColors: TEAM_COLOR_PRESETS.Eagles,
    traits: {
      "Arm Strength": "Lefty Rocket",
      Accuracy: "Deep Strike",
      Mobility: "Lightning Scrambler",
      Awareness: "Play Extender",
      "Clutch Gene": "Highlight Creator",
      Leadership: "Comeback Leader",
    },
    ratings: {
      "Arm Strength": 95,
      Accuracy: 90,
      Mobility: 99,
      Awareness: 89,
      "Clutch Gene": 92,
      Leadership: 90,
    },
  },
  {
    name: "Peyton Manning",
    team: "Indianapolis Colts",
    rarity: "legend",
    archetype: "Field General",
    teamColors: TEAM_COLOR_PRESETS.Colts,
    traits: {
      "Arm Strength": "Timing Velocity",
      Accuracy: "Route Anticipation",
      Mobility: "Statue Pocket",
      Awareness: "Audible Genius",
      "Clutch Gene": "Game Control",
      Leadership: "Offensive Architect",
    },
    ratings: {
      "Arm Strength": 86,
      Accuracy: 98,
      Mobility: 60,
      Awareness: 99,
      "Clutch Gene": 96,
      Leadership: 98,
    },
  },
  {
    name: "Peyton Manning",
    team: "Denver Broncos",
    rarity: "legend",
    archetype: "Offensive Conductor",
    teamColors: TEAM_COLOR_PRESETS.Broncos,
    traits: {
      "Arm Strength": "No Huddle Cannon",
      Accuracy: "Record Breaker",
      Mobility: "Pocket Slide",
      Awareness: "Playbook Mastermind",
      "Clutch Gene": "Playoff Adjuster",
      Leadership: "Hall of Fame Commander",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 98,
      Mobility: 64,
      Awareness: 99,
      "Clutch Gene": 95,
      Leadership: 98,
    },
  },
  {
    name: "Joe Montana",
    team: "San Francisco 49ers",
    rarity: "legend",
    archetype: "Clutch Icon",
    teamColors: TEAM_COLOR_PRESETS.Niners,
    traits: {
      "Arm Strength": "Smooth Velocity",
      Accuracy: "Touch Passing",
      Mobility: "Pocket Glide",
      Awareness: "Cool Processing",
      "Clutch Gene": "Super Bowl Ice",
      Leadership: "Dynasty Poise",
    },
    ratings: {
      "Arm Strength": 84,
      Accuracy: 97,
      Mobility: 78,
      Awareness: 97,
      "Clutch Gene": 99,
      Leadership: 97,
    },
  },
  {
    name: "Russell Wilson",
    team: "Seattle Seahawks",
    rarity: "elite",
    archetype: "Scramble Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Seahawks,
    traits: {
      "Arm Strength": "Moon Ball",
      Accuracy: "Deep Touch",
      Mobility: "Escape Artist",
      Awareness: "Play Extender",
      "Clutch Gene": "Fourth Quarter Magic",
      Leadership: "Locker Room Captain",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 94,
      Mobility: 95,
      Awareness: 93,
      "Clutch Gene": 94,
      Leadership: 95,
    },
  },
  {
    name: "Carson Palmer",
    team: "Arizona Cardinals",
    rarity: "elite",
    archetype: "Vertical Distributor",
    teamColors: TEAM_COLOR_PRESETS.Cardinals,
    traits: {
      "Arm Strength": "Deep Cannon",
      Accuracy: "Sideline Precision",
      Mobility: "Pocket Shift",
      Awareness: "Coverage Reader",
      "Clutch Gene": "Momentum Throws",
      Leadership: "Veteran Voice",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 89,
      Mobility: 68,
      Awareness: 90,
      "Clutch Gene": 88,
      Leadership: 90,
    },
  },

  {
    name: "Carson Wentz",
    team: "Philadelphia Eagles",
    rarity: "elite",
    archetype: "Playmaking QB",
    teamColors: TEAM_COLOR_PRESETS.Eagles,
    traits: {
      "Arm Strength": "Laser Throws",
      Accuracy: "Red Zone Precision",
      Mobility: "Scramble Creator",
      Awareness: "Pocket Vision",
      "Clutch Gene": "Big Play Maker",
      Leadership: "Team Leader",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 88,
      Mobility: 87,
      Awareness: 88,
      "Clutch Gene": 90,
      Leadership: 90,
    },
  },

  {
    name: "Joe Flacco",
    team: "Baltimore Ravens",
    rarity: "elite",
    archetype: "Playoff Cannon",
    teamColors: TEAM_COLOR_PRESETS.Ravens,
    traits: {
      "Arm Strength": "Deep Bomb",
      Accuracy: "Playoff Precision",
      Mobility: "Pocket Step",
      Awareness: "Defense Reader",
      "Clutch Gene": "January Joe",
      Leadership: "Calm Commander",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 88,
      Mobility: 66,
      Awareness: 90,
      "Clutch Gene": 95,
      Leadership: 92,
    },
  },

  {
    name: "Drew Bledsoe",
    team: "New England Patriots",
    rarity: "rare",
    archetype: "Pocket Cannon",
    teamColors: TEAM_COLOR_PRESETS.Patriots,
    traits: {
      "Arm Strength": "Deep Cannon",
      Accuracy: "Vertical Timing",
      Mobility: "Pocket Anchor",
      Awareness: "Coverage Scan",
      "Clutch Gene": "Momentum Thrower",
      Leadership: "Veteran Presence",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 86,
      Mobility: 60,
      Awareness: 86,
      "Clutch Gene": 85,
      Leadership: 88,
    },
  },

  {
    name: "Rich Gannon",
    team: "Oakland Raiders",
    rarity: "elite",
    archetype: "West Coast Operator",
    teamColors: TEAM_COLOR_PRESETS.Raiders,
    traits: {
      "Arm Strength": "Quick Trigger",
      Accuracy: "Short Game Master",
      Mobility: "Pocket Escape",
      Awareness: "Defensive Decoder",
      "Clutch Gene": "Drive Finisher",
      Leadership: "Offense Leader",
    },
    ratings: {
      "Arm Strength": 85,
      Accuracy: 92,
      Mobility: 80,
      Awareness: 94,
      "Clutch Gene": 90,
      Leadership: 93,
    },
  },

  {
    name: "Boomer Esiason",
    team: "Cincinnati Bengals",
    rarity: "elite",
    archetype: "Pocket Distributor",
    teamColors: TEAM_COLOR_PRESETS.Bengals,
    traits: {
      "Arm Strength": "Deep Arc",
      Accuracy: "Sideline Throws",
      Mobility: "Pocket Slide",
      Awareness: "Defense Reader",
      "Clutch Gene": "Comeback Throws",
      Leadership: "Veteran Voice",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 88,
      Mobility: 70,
      Awareness: 87,
      "Clutch Gene": 88,
      Leadership: 90,
    },
  },

  {
    name: "Joe Theismann",
    team: "Washington Redskins",
    rarity: "elite",
    archetype: "Field General",
    teamColors: TEAM_COLOR_PRESETS.Commanders,
    traits: {
      "Arm Strength": "Timing Throws",
      Accuracy: "Short Precision",
      Mobility: "Pocket Escape",
      Awareness: "Coverage Master",
      "Clutch Gene": "Big Game Driver",
      Leadership: "Super Bowl Captain",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 90,
      Mobility: 82,
      Awareness: 91,
      "Clutch Gene": 90,
      Leadership: 92,
    },
  },

  {
    name: "Phil Simms",
    team: "New York Giants",
    rarity: "elite",
    archetype: "Precision Passer",
    teamColors: TEAM_COLOR_PRESETS.Giants,
    traits: {
      "Arm Strength": "Deep Timing",
      Accuracy: "Super Bowl Precision",
      Mobility: "Pocket Movement",
      Awareness: "Defense Reader",
      "Clutch Gene": "Championship Drive",
      Leadership: "Locker Room Captain",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 92,
      Mobility: 70,
      Awareness: 91,
      "Clutch Gene": 92,
      Leadership: 92,
    },
  },

  {
    name: "Ken Anderson",
    team: "Cincinnati Bengals",
    rarity: "legend",
    archetype: "Precision Distributor",
    teamColors: TEAM_COLOR_PRESETS.Bengals,
    traits: {
      "Arm Strength": "Deep Timing",
      Accuracy: "West Coast Precision",
      Mobility: "Pocket Escape",
      Awareness: "Coverage Genius",
      "Clutch Gene": "Drive Finisher",
      Leadership: "Team Captain",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 95,
      Mobility: 80,
      Awareness: 96,
      "Clutch Gene": 92,
      Leadership: 94,
    },
  },

  {
    name: "Bobby Layne",
    team: "Detroit Lions",
    rarity: "legend",
    archetype: "Old School Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Lions,
    traits: {
      "Arm Strength": "Vintage Cannon",
      Accuracy: "Sideline Throws",
      Mobility: "Pocket Roll",
      Awareness: "Playmaker Vision",
      "Clutch Gene": "Fourth Quarter Hero",
      Leadership: "Dynasty Leader",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 90,
      Mobility: 80,
      Awareness: 91,
      "Clutch Gene": 95,
      Leadership: 96,
    },
  },

  {
    name: "Bob Griese",
    team: "Miami Dolphins",
    rarity: "legend",
    archetype: "Game Manager",
    teamColors: TEAM_COLOR_PRESETS.Dolphins,
    traits: {
      "Arm Strength": "Efficient Throws",
      Accuracy: "Short Precision",
      Mobility: "Pocket Movement",
      Awareness: "Game Manager IQ",
      "Clutch Gene": "Perfect Season Leader",
      Leadership: "Calm Commander",
    },
    ratings: {
      "Arm Strength": 85,
      Accuracy: 92,
      Mobility: 70,
      Awareness: 94,
      "Clutch Gene": 92,
      Leadership: 95,
    },
  },

  {
    name: "Joe Namath",
    team: "New York Jets",
    rarity: "legend",
    archetype: "Broadway Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Jets,
    traits: {
      "Arm Strength": "Deep Broadway Bomb",
      Accuracy: "Vertical Timing",
      Mobility: "Pocket Roll",
      Awareness: "Defensive Reader",
      "Clutch Gene": "Super Bowl Guarantee",
      Leadership: "Showtime Leader",
    },
    ratings: {
      "Arm Strength": 95,
      Accuracy: 88,
      Mobility: 75,
      Awareness: 90,
      "Clutch Gene": 96,
      Leadership: 95,
    },
  },

  {
    name: "Eli Manning",
    team: "New York Giants",
    rarity: "legend",
    archetype: "Clutch Technician",
    teamColors: TEAM_COLOR_PRESETS.Giants,
    traits: {
      "Arm Strength": "Deep Playoff Throws",
      Accuracy: "Sideline Precision",
      Mobility: "Pocket Escape",
      Awareness: "Coverage Reader",
      "Clutch Gene": "Patriot Slayer",
      Leadership: "Calm Captain",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 89,
      Mobility: 72,
      Awareness: 90,
      "Clutch Gene": 98,
      Leadership: 94,
    },
  },

  {
    name: "Jim Kelly",
    team: "Buffalo Bills",
    rarity: "legend",
    archetype: "No Huddle Commander",
    teamColors: TEAM_COLOR_PRESETS.Bills,
    traits: {
      "Arm Strength": "Drive Thrower",
      Accuracy: "Timing Master",
      Mobility: "Pocket Shuffle",
      Awareness: "Defense Commander",
      "Clutch Gene": "Comeback Leader",
      Leadership: "Huddle General",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 92,
      Mobility: 74,
      Awareness: 93,
      "Clutch Gene": 90,
      Leadership: 95,
    },
  },

  {
    name: "Troy Aikman",
    team: "Dallas Cowboys",
    rarity: "legend",
    archetype: "Championship Distributor",
    teamColors: TEAM_COLOR_PRESETS.Cowboys,
    traits: {
      "Arm Strength": "Deep Timing",
      Accuracy: "Play Action Precision",
      Mobility: "Pocket Shift",
      Awareness: "Defense Reader",
      "Clutch Gene": "Super Bowl Performer",
      Leadership: "Dynasty Captain",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 94,
      Mobility: 70,
      Awareness: 93,
      "Clutch Gene": 95,
      Leadership: 96,
    },
  },
  {
    name: "John Elway",
    team: "Denver Broncos",
    rarity: "legend",
    archetype: "Power Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Broncos,
    traits: {
      "Arm Strength": "Rocket Launcher",
      Accuracy: "Sideline Laser",
      Mobility: "Scramble Hero",
      Awareness: "Drive Commander",
      "Clutch Gene": "Comeback King",
      Leadership: "Hall of Fame Captain",
    },
    ratings: {
      "Arm Strength": 99,
      Accuracy: 92,
      Mobility: 88,
      Awareness: 95,
      "Clutch Gene": 97,
      Leadership: 96,
    },
  },
  {
    name: "Dan Marino",
    team: "Miami Dolphins",
    rarity: "legend",
    archetype: "Pure Passer",
    teamColors: TEAM_COLOR_PRESETS.Dolphins,
    traits: {
      "Arm Strength": "Lightning Release",
      Accuracy: "Laser Throws",
      Mobility: "Quick Set Feet",
      Awareness: "Pocket Vision",
      "Clutch Gene": "Fourth Quarter Fire",
      Leadership: "Franchise Legend",
    },
    ratings: {
      "Arm Strength": 97,
      Accuracy: 96,
      Mobility: 60,
      Awareness: 94,
      "Clutch Gene": 91,
      Leadership: 92,
    },
  },
  {
    name: "John Elway",
    team: "Denver Broncos",
    rarity: "legend",
    archetype: "Rocket Arm",
    teamColors: TEAM_COLOR_PRESETS.Broncos,
    traits: {
      "Arm Strength": "Cannon Arm",
      Accuracy: "Deep Strike",
      Mobility: "Scramble Threat",
      Awareness: "Comeback Instinct",
      "Clutch Gene": "Drive Legend",
      Leadership: "Super Bowl Captain",
    },
    ratings: {
      "Arm Strength": 98,
      Accuracy: 89,
      Mobility: 84,
      Awareness: 91,
      "Clutch Gene": 95,
      Leadership: 93,
    },
  },
  {
    name: "Steve Young",
    team: "San Francisco 49ers",
    rarity: "legend",
    archetype: "Dual-Threat Pioneer",
    teamColors: TEAM_COLOR_PRESETS.Niners,
    traits: {
      "Arm Strength": "Lefty Power",
      Accuracy: "On-the-Run Precision",
      Mobility: "Elite Scrambler",
      Awareness: "Creative Instinct",
      "Clutch Gene": "Super Bowl Burst",
      Leadership: "Champion Drive",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 95,
      Mobility: 94,
      Awareness: 94,
      "Clutch Gene": 94,
      Leadership: 95,
    },
  },
  {
    name: "Brett Favre",
    team: "Green Bay Packers",
    rarity: "legend",
    archetype: "Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Packers,
    traits: {
      "Arm Strength": "Rocket Cannon",
      Accuracy: "Risky Darts",
      Mobility: "Playmaker Scramble",
      Awareness: "Backyard Instinct",
      "Clutch Gene": "Iron Man Magic",
      Leadership: "Locker Room Fire",
    },
    ratings: {
      "Arm Strength": 99,
      Accuracy: 86,
      Mobility: 79,
      Awareness: 87,
      "Clutch Gene": 93,
      Leadership: 90,
    },
  },
  {
    name: "Brett Favre",
    team: "Minnesota Vikings",
    rarity: "elite",
    archetype: "Veteran Gunslinger",
    teamColors: TEAM_COLOR_PRESETS.Vikings,
    traits: {
      "Arm Strength": "Veteran Cannon",
      Accuracy: "Deep Sideline Throws",
      Mobility: "Pocket Escape",
      Awareness: "Coverage Experience",
      "Clutch Gene": "Late Game Hero",
      Leadership: "Veteran Leader",
    },
    ratings: {
      "Arm Strength": 95,
      Accuracy: 90,
      Mobility: 75,
      Awareness: 90,
      "Clutch Gene": 92,
      Leadership: 93,
    },
  },
  {
    name: "Michael Vick",
    team: "Atlanta Falcons",
    rarity: "legend",
    archetype: "Electric Runner",
    teamColors: TEAM_COLOR_PRESETS.Falcons,
    traits: {
      "Arm Strength": "Deep Bomb",
      Accuracy: "Improvised Throws",
      Mobility: "Game-Breaking Speed",
      Awareness: "Escape Vision",
      "Clutch Gene": "Momentum Plays",
      Leadership: "Highlight Energy",
    },
    ratings: {
      "Arm Strength": 95,
      Accuracy: 81,
      Mobility: 99,
      Awareness: 85,
      "Clutch Gene": 89,
      Leadership: 84,
    },
  },
  {
    name: "Drew Brees",
    team: "New Orleans Saints",
    rarity: "legend",
    archetype: "Precision Surgeon",
    teamColors: TEAM_COLOR_PRESETS.Saints,
    traits: {
      "Arm Strength": "Compact Drive",
      Accuracy: "Historic Precision",
      Mobility: "Pocket Footwork",
      Awareness: "Coverage Reading",
      "Clutch Gene": "Fourth Quarter Calm",
      Leadership: "Locker Room Leader",
    },
    ratings: {
      "Arm Strength": 78,
      Accuracy: 99,
      Mobility: 70,
      Awareness: 97,
      "Clutch Gene": 95,
      Leadership: 97,
    },
  },
  {
    name: "Warren Moon",
    team: "Houston Oilers",
    rarity: "legend",
    archetype: "Deep Ball Artist",
    teamColors: TEAM_COLOR_PRESETS.Titans,
    traits: {
      "Arm Strength": "Deep Launch",
      Accuracy: "Smooth Spiral",
      Mobility: "Athletic Movement",
      Awareness: "Progression Mastery",
      "Clutch Gene": "Late Drive Confidence",
      Leadership: "Trailblazer Presence",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 91,
      Mobility: 80,
      Awareness: 92,
      "Clutch Gene": 89,
      Leadership: 93,
    },
  },
  {
    name: "Kurt Warner",
    team: "St. Louis Rams",
    rarity: "legend",
    archetype: "Greatest Show on Turf",
    teamColors: TEAM_COLOR_PRESETS.Rams,
    traits: {
      "Arm Strength": "Quick Trigger",
      Accuracy: "Timing Throws",
      Mobility: "Pocket Shuffle",
      Awareness: "Route Anticipation",
      "Clutch Gene": "Super Bowl Calm",
      Leadership: "Underdog Champion",
    },
    ratings: {
      "Arm Strength": 87,
      Accuracy: 94,
      Mobility: 66,
      Awareness: 94,
      "Clutch Gene": 91,
      Leadership: 94,
    },
  },
  {
    name: "Roger Staubach",
    team: "Dallas Cowboys",
    rarity: "legend",
    archetype: "Captain Comeback",
    teamColors: TEAM_COLOR_PRESETS.Cowboys,
    traits: {
      "Arm Strength": "Clean Velocity",
      Accuracy: "Clutch Placement",
      Mobility: "Scramble Escape",
      Awareness: "Play Extension",
      "Clutch Gene": "Captain Comeback",
      Leadership: "America's Team Leader",
    },
    ratings: {
      "Arm Strength": 88,
      Accuracy: 91,
      Mobility: 89,
      Awareness: 92,
      "Clutch Gene": 96,
      Leadership: 95,
    },
  },
  {
    name: "Terry Bradshaw",
    team: "Pittsburgh Steelers",
    rarity: "legend",
    archetype: "Dynasty Champion",
    teamColors: TEAM_COLOR_PRESETS.Steelers,
    traits: {
      "Arm Strength": "Deep Bomb",
      Accuracy: "Playoff Precision",
      Mobility: "Pocket Roll",
      Awareness: "Big Game Reads",
      "Clutch Gene": "Super Bowl Dominance",
      Leadership: "Steel Curtain Commander",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 85,
      Mobility: 72,
      Awareness: 87,
      "Clutch Gene": 94,
      Leadership: 93,
    },
  },
  {
    name: "Randall Cunningham",
    team: "Philadelphia Eagles",
    rarity: "legend",
    archetype: "Athletic Revolution",
    teamColors: TEAM_COLOR_PRESETS.Eagles,
    traits: {
      "Arm Strength": "Rocket Launch",
      Accuracy: "Deep Arc",
      Mobility: "Highlight Scrambler",
      Awareness: "Playmaker Instinct",
      "Clutch Gene": "Momentum Swing",
      Leadership: "Electric Energy",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 84,
      Mobility: 97,
      Awareness: 87,
      "Clutch Gene": 88,
      Leadership: 86,
    },
  },
  {
    name: "Tyler Shough",
    team: "New Orleans Saints",
    rarity: "common",
    archetype: "Vertical Cannon",
    teamColors: TEAM_COLOR_PRESETS.Saints,
    traits: {
      "Arm Strength": "Deep Cannon",
      Accuracy: "Intermediate Darts",
      Mobility: "Pocket Roll",
      Awareness: "Coverage Scan",
      "Clutch Gene": "Momentum Throws",
      Leadership: "Young Captain",
    },
    ratings: {
      "Arm Strength": 93,
      Accuracy: 86,
      Mobility: 80,
      Awareness: 83,
      "Clutch Gene": 82,
      Leadership: 84,
    },
  },
  {
    name: "Cam Ward",
    team: "Tennessee Titans",
    rarity: "common",
    archetype: "Dynamic Playmaker",
    teamColors: TEAM_COLOR_PRESETS.Titans,
    traits: {
      "Arm Strength": "Improvised Cannon",
      Accuracy: "Off Platform Darts",
      Mobility: "Escape Creator",
      Awareness: "Play Designer",
      "Clutch Gene": "Big Play Spark",
      Leadership: "Offense Energizer",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 90,
      Mobility: 94,
      Awareness: 90,
      "Clutch Gene": 91,
      Leadership: 90,
    },
  },
  {
    name: "Jaxson Dart",
    team: "New York Giants",
    rarity: "common",
    archetype: "Aggressive Thrower",
    teamColors: TEAM_COLOR_PRESETS.Giants,
    traits: {
      "Arm Strength": "Deep Strike",
      Accuracy: "Timing Throws",
      Mobility: "Scramble Threat",
      Awareness: "Coverage Reader",
      "Clutch Gene": "Momentum Seeker",
      Leadership: "Young Leader",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 87,
      Mobility: 88,
      Awareness: 85,
      "Clutch Gene": 86,
      Leadership: 86,
    },
  },
  {
    name: "Shedeur Sanders",
    team: "Cleveland Browns",
    rarity: "common",
    archetype: "Pocket Technician",
    teamColors: TEAM_COLOR_PRESETS.Browns,
    traits: {
      "Arm Strength": "Deep Touch",
      Accuracy: "Precision Placement",
      Mobility: "Pocket Escape",
      Awareness: "Coverage Vision",
      "Clutch Gene": "Late Drive Throws",
      Leadership: "Confident Leader",
    },
    ratings: {
      "Arm Strength": 92,
      Accuracy: 93,
      Mobility: 88,
      Awareness: 91,
      "Clutch Gene": 90,
      Leadership: 92,
    },
  },
  {
    name: "Cam Newton",
    team: "Carolina Panthers",
    rarity: "legend",
    archetype: "Power Creator",
    teamColors: TEAM_COLOR_PRESETS.Panthers,
    traits: {
      "Arm Strength": "Rocket Arm",
      Accuracy: "Drive Throws",
      Mobility: "Bulldozer Burst",
      Awareness: "Red-Zone Instincts",
      "Clutch Gene": "Momentum Shifter",
      Leadership: "Alpha Presence",
    },
    ratings: {
      "Arm Strength": 96,
      Accuracy: 82,
      Mobility: 94,
      Awareness: 85,
      "Clutch Gene": 90,
      Leadership: 93,
    },
  },
  {
    name: "Andrew Luck",
    team: "Indianapolis Colts",
    rarity: "elite",
    archetype: "Complete Competitor",
    teamColors: TEAM_COLOR_PRESETS.Colts,
    traits: {
      "Arm Strength": "Easy Drive",
      Accuracy: "Layered Placement",
      Mobility: "Sneaky Escape Ability",
      Awareness: "Tough Pocket Feel",
      "Clutch Gene": "Fearless Finisher",
      Leadership: "Franchise Backbone",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 90,
      Mobility: 86,
      Awareness: 90,
      "Clutch Gene": 92,
      Leadership: 95,
    },
  },
  {
    name: "Ben Roethlisberger",
    team: "Pittsburgh Steelers",
    rarity: "legend",
    archetype: "Backyard Tank",
    teamColors: TEAM_COLOR_PRESETS.Steelers,
    traits: {
      "Arm Strength": "Heavy Deep Ball",
      Accuracy: "Cross-Field Strikes",
      Mobility: "Sack-Breaking Movement",
      Awareness: "Play Extension Feel",
      "Clutch Gene": "Fourth-Quarter Toughness",
      Leadership: "Battle-Tested Edge",
    },
    ratings: {
      "Arm Strength": 94,
      Accuracy: 88,
      Mobility: 74,
      Awareness: 89,
      "Clutch Gene": 92,
      Leadership: 90,
    },
  },
  {
    name: "Philip Rivers",
    team: "San Diego Chargers",
    rarity: "legend",
    archetype: "Trash-Talking Distributor",
    teamColors: TEAM_COLOR_PRESETS.Chargers,
    traits: {
      "Arm Strength": "Whip Release",
      Accuracy: "Timing Throws",
      Mobility: "Pocket Reset",
      Awareness: "Coverage Anticipation",
      "Clutch Gene": "Competitive Fire",
      Leadership: "Commanding Voice",
    },
    ratings: {
      "Arm Strength": 87,
      Accuracy: 91,
      Mobility: 58,
      Awareness: 93,
      "Clutch Gene": 87,
      Leadership: 92,
    },
  },
  {
    name: "Matt Ryan",
    team: "Atlanta Falcons",
    rarity: "legend",
    archetype: "Pocket Stabilizer",
    teamColors: TEAM_COLOR_PRESETS.Falcons,
    traits: {
      "Arm Strength": "Structured Deep Ball",
      Accuracy: "Clean Mechanics",
      Mobility: "Subtle Slide",
      Awareness: "Pre-Snap Control",
      "Clutch Gene": "Calm Sequencing",
      Leadership: "Veteran Command",
    },
    ratings: {
      "Arm Strength": 84,
      Accuracy: 91,
      Mobility: 60,
      Awareness: 92,
      "Clutch Gene": 86,
      Leadership: 91,
    },
  },
  {
    name: "Tony Romo",
    team: "Dallas Cowboys",
    rarity: "elite",
    archetype: "Creative Distributor",
    teamColors: TEAM_COLOR_PRESETS.Cowboys,
    traits: {
      "Arm Strength": "Quick Trigger",
      Accuracy: "Off-Schedule Placement",
      Mobility: "Pocket Escape Wiggle",
      Awareness: "Improvised Reads",
      "Clutch Gene": "Volatile Bravery",
      Leadership: "Huddle Energy",
    },
    ratings: {
      "Arm Strength": 86,
      Accuracy: 89,
      Mobility: 83,
      Awareness: 87,
      "Clutch Gene": 84,
      Leadership: 86,
    },
  },
  {
    name: "Steve McNair",
    team: "Tennessee Titans",
    rarity: "legend",
    archetype: "Warrior Dual-Threat",
    teamColors: TEAM_COLOR_PRESETS.Titans,
    traits: {
      "Arm Strength": "Drive Velocity",
      Accuracy: "Tough-Window Throws",
      Mobility: "Power Escape",
      Awareness: "Pain-Tolerant Composure",
      "Clutch Gene": "Iron Resolve",
      Leadership: "Warrior Presence",
    },
    ratings: {
      "Arm Strength": 90,
      Accuracy: 87,
      Mobility: 88,
      Awareness: 90,
      "Clutch Gene": 93,
      Leadership: 94,
    },
  },
  {
    name: "Daunte Culpepper",
    team: "Minnesota Vikings",
    rarity: "legend",
    archetype: "Power Cannon",
    teamColors: TEAM_COLOR_PRESETS.Vikings,
    traits: {
      "Arm Strength": "Missile Launch",
      Accuracy: "Chunk-Play Placement",
      Mobility: "Big-Body Running",
      Awareness: "Attack Mentality",
      "Clutch Gene": "Momentum Pressure",
      Leadership: "Physical Presence",
    },
    ratings: {
      "Arm Strength": 97,
      Accuracy: 84,
      Mobility: 89,
      Awareness: 82,
      "Clutch Gene": 86,
      Leadership: 85,
    },
  },
  {
    name: "Donovan McNabb",
    team: "Philadelphia Eagles",
    rarity: "elite",
    archetype: "Strong-Arm Scrambler",
    teamColors: TEAM_COLOR_PRESETS.Eagles,
    traits: {
      "Arm Strength": "Drive Power",
      Accuracy: "Move-Throw Placement",
      Mobility: "Open-Field Escape",
      Awareness: "Improvised Reads",
      "Clutch Gene": "Big-Play Bounce",
      Leadership: "Steady Presence",
    },
    ratings: {
      "Arm Strength": 91,
      Accuracy: 84,
      Mobility: 90,
      Awareness: 86,
      "Clutch Gene": 87,
      Leadership: 89,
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
      Accuracy: "Rhythm Thrower",
      Mobility: "Long Stride Scrambler",
      Awareness: "Pocket Escape",
      "Clutch Gene": "Drive Extender",
      Leadership: "Quiet Competitor",
    },

    ratings: {
      "Arm Strength": 87,
      Accuracy: 85,
      Mobility: 90,
      Awareness: 84,
      "Clutch Gene": 83,
      Leadership: 86,
    },
  },
];

const PLAYER_META = [
  {
    id: 1,
    label: "Player 1",
    accent: "from-cyan-400/30 to-blue-500/20",
    ring: "ring-cyan-300/40",
  },
  {
    id: 2,
    label: "Player 2",
    accent: "from-amber-400/30 to-orange-500/20",
    ring: "ring-amber-300/40",
  },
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

  const totalWeight = weightedPool.reduce(
    (sum, entry) => sum + entry.weight,
    0
  );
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
      } ${QB_RARITY_STYLES[pick?.rarity]?.glow || ""} ${
        QB_RARITY_STYLES[pick?.rarity]?.border || "border-white/10"
      }`}
    >
      {pick ? (
        <>
          {/* Attribute (bold at top) */}
          <div className="text-sm font-bold text-white">{attribute}</div>

          {/* QB Name (same size but NOT bold) */}
          <div className={`mt-1 text-sm ${pick?.colors?.chip || "text-white"}`}>
            {pick.qb}
          </div>

          {/* Trait / Archetype */}
          <div className="mt-1 text-xs text-slate-300">{pick.label}</div>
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

function PlayerBuild({
  player,
  playerIndex,
  active,
  attributes,
  onNameChange,
}) {
  const rarityOverlay =
    player.rarity === "legend"
      ? "opacity-45"
      : player.rarity === "elite"
      ? "opacity-35"
      : player.rarity === "rare"
      ? "opacity-25"
      : "opacity-15";
  const rarityClass =
    player.rarity === "legend"
      ? "rarity-glow rarity-legend"
      : player.rarity === "elite"
      ? "rarity-glow rarity-elite"
      : player.rarity === "rare"
      ? "rarity-glow rarity-rare"
      : "";
  return (
    <div
      className={`min-h-[620px] rounded-3xl border border-white/10 bg-slate-950/50 p-5 shadow-2xl backdrop-blur-md transition ${
        active ? "ring-2 ring-offset-0" : ""
      } ${active ? player.ring : ""}`}
    >
      <div
        className={`rounded-2xl bg-gradient-to-br ${player.accent} p-[1px] ${rarityClass}`}
      >
        <div className="relative overflow-hidden rounded-2xl bg-slate-950/90 p-4">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${player.accent} ${
              player.rarity === "legend"
                ? "opacity-45"
                : player.rarity === "elite"
                ? "opacity-35"
                : player.rarity === "rare"
                ? "opacity-25"
                : "opacity-15"
            }`}
          />

          <div className="relative z-10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.26em] text-slate-400">
                  {player.label}
                </div>
                <input
                  value={player.displayName || ""}
                  onChange={(e) => onNameChange(playerIndex, e.target.value)}
                  placeholder={player.label}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2 text-2xl font-black text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
                />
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
                <BuildSlot
                  key={attribute}
                  pick={player.picks[i]}
                  attribute={attribute}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingPage({
  onStart,
  playerNames,
  onNameChange,
  onOpenAdmin,
  attributes,
}) {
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
            A player is revealed, then the user chooses whichever open attribute
            they want from that player. Both users build the same blueprint,
            then you decide who built the better player!
          </p>

          <div className="mt-8 grid max-w-2xl gap-4 md:grid-cols-2">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-xl backdrop-blur-sm"
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Player {idx + 1} Name
                </div>
                <input
                  value={playerNames[idx]}
                  onChange={(e) => onNameChange(idx, e.target.value)}
                  placeholder={`Enter Player ${idx + 1} name`}
                  className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <button
              onClick={onStart}
              className="group inline-flex items-center gap-3 rounded-2xl bg-white px-66 py-4 text-lg font-black uppercase tracking-[0.16em] text-slate-950 whitespace-nowrap shadow-[0_10px_40px_rgba(255,255,255,0.25)] transition-all duration-200 hover:scale-[1.05] hover:shadow-[0_0_60px_rgba(255,255,255,0.6)]"
            >
              Play Now{" "}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </button>
          </div>
          <div className="mt-8"></div>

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
                title: "Huge Player Pool",
                text: "Build your athlete using the rising stars of today, or legends from the past!",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur-sm"
              >
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-cyan-200">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <div className="text-[11px] uppercase tracking-[0.26em] text-cyan-200/80">
            How To Play
          </div>

          <h2 className="mt-3 text-2xl font-black text-white">
            Build your player through a live draft
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-300">
            Two players take turns drafting traits from revealed athletes. Each
            pick fills one shared attribute slot until both builds are complete.
          </p>

          <div className="mt-5 space-y-3">
            {[
              {
                step: "1",
                title: "Reveal a player",
                text: "Click Reroll to reveal a new athlete.",
              },
              {
                step: "2",
                title: "Draft one attribute",
                text: "Choose any open attribute from that player.",
              },
              {
                step: "3",
                title: "Alternate turns",
                text: "Users go back and forth filling their build.",
              },
              {
                step: "4",
                title: "Compare builds",
                text: "Debate which custom player is better.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/35 p-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-200">
                  {item.step}
                </div>

                <div>
                  <div className="text-sm font-bold text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-400">{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function GameplayScreen({
  game,
  qbPool,
  onPick,
  onReroll,
  onRollSpecific,
  onUndo,
  onReset,
  onBackToLanding,
  onOpenAdmin,
  onNameChange,
  attributes,
}) {
  const { currentTurn, players, revealedQB, round, recentQBs, finished } = game;
  const [qbSearch, setQbSearch] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const handleSearchKeyDown = (e) => {
    if (!qbSearch.trim() || filteredQBs.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < filteredQBs.length - 1 ? prev + 1 : 0
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredQBs.length - 1
      );
    }

    if (e.key === "Enter") {
      e.preventDefault();

      const selectedQB = filteredQBs[highlightedIndex];
      if (!selectedQB) return;

      onRollSpecific(selectedQB);
      setQbSearch("");
      setHighlightedIndex(-1);
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setQbSearch("");
      setHighlightedIndex(-1);
    }
  };

  const filteredQBs = useMemo(() => {
    const search = qbSearch.toLowerCase().trim();
    if (!search) return [];

    return qbPool
      .filter((qb) => qb.name.toLowerCase().includes(search))
      .slice(0, 8);
  }, [qbSearch, qbPool]);

  const activePlayer = players[currentTurn - 1];
  const totalSelections = players.reduce(
    (sum, player) => sum + player.picks.filter(Boolean).length,
    0
  );
  const progress = Math.round(
    (totalSelections / (attributes.length * 2)) * 100
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="mb-8 grid grid-cols-3 items-center">
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-200">
              <CheckCircle2 className="h-4 w-4" />
              Live Draft Session
            </div>
          </div>

          <h1 className="text-center text-5xl font-black tracking-wide text-white">
            QB Battle
          </h1>

          <div className="flex justify-end gap-3">
            <button
              onClick={onBackToLanding}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
            >
              Home
            </button>

            <button
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950 hover:scale-[1.02]"
            >
              <RotateCcw className="h-4 w-4" />
              New Draft
            </button>
          </div>
        </header>
        <div className="mb-6 text-center"></div>

        {finished && (
          <div className="mb-6 rounded-[2rem] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/12 via-cyan-500/10 to-amber-500/12 p-6 shadow-2xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-200">
                  <Trophy className="h-4 w-4" /> Draft Complete
                </div>
                <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                  Both custom quarterbacks are complete.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Every attribute slot has been filled. Now compare both custom
                  quarterbacks side by side and decide whose build is better.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {players.map((player) => (
                  <div
                    key={player.id}
                    className="rounded-3xl border border-white/10 bg-slate-950/45 px-5 py-4"
                  >
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      Completed Build
                    </div>
                    <div className="mt-2 text-xl font-black text-white">
                      {player.displayName || player.label}
                    </div>
                    <div className="mt-3 text-sm text-slate-300">
                      {player.picks.filter(Boolean).length} /{" "}
                      {attributes.length} attributes filled
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.15fr_0.95fr]">
          <PlayerBuild
            player={players[0]}
            playerIndex={0}
            active={!finished && currentTurn === 1}
            attributes={attributes}
            onNameChange={onNameChange}
          />

          <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-3 shadow-2xl backdrop-blur-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
                  Draft Board
                </div>
                <h2 className="mt-2 text-3xl font-black text-white">
                  Quarterback{" "}
                </h2>
                <div className="mt-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Pick any open attribute
                </div>
              </div>
              {!finished && (
                <div className="flex flex-col items-start gap-2">
                  <div className="flex gap-3">
                    <button
                      onClick={onReroll}
                      className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-bold text-emerald-200 shadow-[0_0_18px_rgba(16,185,129,0.55)] hover:bg-emerald-500/25"
                    >
                      Reroll
                    </button>

                    <button
                      onClick={onUndo}
                      disabled={!game.history.length}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40"
                    >
                      Undo Last Pick
                    </button>
                  </div>

                  <div className="relative w-full max-w-xs">
                    <input
                      type="text"
                      value={qbSearch}
                      onChange={(e) => setQbSearch(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder="Search player name..."
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/40 focus:outline-none"
                    />

                    {qbSearch.trim() && (
                      <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl">
                        {filteredQBs.length > 0 ? (
                          filteredQBs.map((qb, index) => (
                            <button
                              key={`${qb.name}-${qb.team}`}
                              onClick={() => {
                                onRollSpecific(qb);
                                setQbSearch("");
                                setHighlightedIndex(-1);
                              }}
                              className={`flex w-full items-center justify-between border-b border-white/5 px-4 py-3 text-left text-sm last:border-b-0 ${
                                index === highlightedIndex
                                  ? "bg-cyan-500/20 text-white"
                                  : "text-slate-200 hover:bg-white/5"
                              }`}
                            >
                              <span className="font-medium">{qb.name}</span>
                              <span className="text-xs text-slate-400">
                                {qb.team}
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-sm text-slate-400">
                            No matching QB found
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {!revealedQB ? (
                <motion.div
                  key="qb-cover"
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-800/80 to-slate-950/90 p-4"
                >
                  <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-white/10 bg-black/20 text-center">
                    <div className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-slate-400">
                      Player Reveal Locked
                    </div>
                    <div className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                      Start a fresh reveal by clicking{" "}
                      <span className="font-bold text-white">Reroll</span>. Once
                      revealed, the active player can draft any open attribute
                      from that player.
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={revealedQB.name}
                  initial={{ rotateY: 180, scale: 0.96 }}
                  animate={{ rotateY: 0, scale: 1 }}
                  exit={{ rotateY: -180, scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                  className={`relative overflow-hidden mt-4 rounded-[1.5rem] border bg-gradient-to-br ${
                    revealedQB.teamColors.primary
                  } p-4 ${QB_RARITY_STYLES[revealedQB.rarity]?.glow || ""} ${
                    QB_RARITY_STYLES[revealedQB.rarity]?.border ||
                    "border-white/10"
                  }`}
                >
                  {revealedQB.rarity !== "common" && (
                    <>
                      <motion.div
                        className={`pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full blur-[140px] ${
                          QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                        }`}
                        animate={{
                          x: [0, 60, -40, 0],
                          y: [0, -40, 30, 0],
                          scale: [1, 1.2, 0.9, 1],
                          rotate: [0, 8, -6, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />

                      <motion.div
                        className={`pointer-events-none absolute right-[-100px] top-20 h-96 w-96 rounded-full blur-[150px] ${
                          QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                        }`}
                        animate={{
                          x: [0, -70, 50, 0],
                          y: [0, 35, -30, 0],
                          scale: [1, 0.85, 1.25, 1],
                          rotate: [0, -10, 6, 0],
                        }}
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />

                      <motion.div
                        className={`pointer-events-none absolute bottom-[-90px] left-1/3 h-80 w-80 rounded-full blur-[130px] ${
                          QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                        }`}
                        animate={{
                          x: [0, 40, -55, 0],
                          y: [0, -35, 30, 0],
                          scale: [1, 1.18, 0.92, 1],
                          rotate: [0, 12, -8, 0],
                        }}
                        transition={{
                          duration: 6.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />

                      <motion.div
                        className={`pointer-events-none absolute top-1/2 left-10 h-72 w-72 rounded-full blur-[120px] ${
                          QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                        }`}
                        animate={{
                          x: [0, -45, 65, 0],
                          y: [0, 28, -30, 0],
                          scale: [1, 1.1, 0.9, 1],
                          rotate: [0, -9, 7, 0],
                        }}
                        transition={{
                          duration: 7.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </>
                  )}
                  <div className="pointer-events-none absolute inset-0">
                    {revealedQB.legend && (
                      <motion.div
                        className="absolute inset-0 z-0"
                        initial={{ opacity: 0.9, scale: 0.6 }}
                        animate={{ opacity: 0, scale: 1.8 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(250,204,21,0.55)_0%,rgba(250,204,21,0.18)_35%,transparent_70%)]" />
                      </motion.div>
                    )}

                    {revealedQB.rarity !== "common" && (
                      <>
                        <motion.div
                          className={`absolute -left-32 top-0 h-80 w-80 rounded-full blur-[140px] ${
                            QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                          }`}
                          animate={{
                            x: [0, 60, -40, 0],
                            y: [0, -40, 30, 0],
                            scale: [1, 1.2, 0.9, 1],
                            rotate: [0, 8, -6, 0],
                          }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        <motion.div
                          className={`absolute right-[-100px] top-20 h-96 w-96 rounded-full blur-[150px] ${
                            QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                          }`}
                          animate={{
                            x: [0, -70, 50, 0],
                            y: [0, 35, -30, 0],
                            scale: [1, 0.85, 1.25, 1],
                            rotate: [0, -10, 6, 0],
                          }}
                          transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        <motion.div
                          className={`absolute bottom-[-90px] left-1/3 h-80 w-80 rounded-full blur-[130px] ${
                            QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                          }`}
                          animate={{
                            x: [0, 40, -55, 0],
                            y: [0, -35, 30, 0],
                            scale: [1, 1.18, 0.92, 1],
                            rotate: [0, 12, -8, 0],
                          }}
                          transition={{
                            duration: 6.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        <motion.div
                          className={`absolute top-1/2 left-10 h-72 w-72 rounded-full blur-[120px] ${
                            QB_RARITY_STYLES[revealedQB.rarity]?.smoke
                          }`}
                          animate={{
                            x: [0, -45, 65, 0],
                            y: [0, 28, -30, 0],
                            scale: [1, 1.1, 0.9, 1],
                            rotate: [0, -9, 7, 0],
                          }}
                          transition={{
                            duration: 7.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      </>
                    )}
                  </div>
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div>
                      <div
                        className={`text-[11px] uppercase tracking-[0.24em] ${revealedQB.teamColors.chip}/70`}
                      >
                        Now Revealed
                      </div>
                      <div className="mt-2 text-4xl font-black text-white">
                        {revealedQB.name}
                      </div>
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
                      <div
                        className={`mt-2 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${revealedQB.teamColors.chip}`}
                      >
                        {revealedQB.archetype}
                      </div>
                    </div>
                    <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] border border-white/10 bg-slate-950/50 text-3xl font-black text-white">
                      QB
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 grid gap-3 sm:grid-cols-2">
                    {attributes.map((attribute, idx) => {
                      const usedByActivePlayer = Boolean(
                        activePlayer.picks[idx]
                      );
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
                              <div className="flex items-center gap-2 text-sm font-bold text-white">
                                {(() => {
                                  const Icon = ATTRIBUTE_ICONS[attribute];
                                  return Icon ? (
                                    <Icon className="h-4 w-4 text-white/80" />
                                  ) : null;
                                })()}
                                <span>{attribute}</span>
                              </div>
                              <div className="mt-1 text-xs text-slate-200">
                                {label}
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <div className="text-[10px] uppercase tracking-[0.16em] text-slate-300">
                                {usedByActivePlayer
                                  ? `${
                                      activePlayer.displayName ||
                                      activePlayer.label
                                    } already filled`
                                  : `Add to ${
                                      activePlayer.displayName ||
                                      activePlayer.label
                                    }`}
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
          </div>

          <PlayerBuild
            player={players[1]}
            playerIndex={1}
            active={!finished && currentTurn === 2}
            attributes={attributes}
            onNameChange={onNameChange}
          />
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
    setDraftPool((prev) =>
      prev.map((qb) => ({ ...qb, traits: normalizeTraits(next, qb.traits) }))
    );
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
    setDraftPool((prev) =>
      prev.map((qb, i) => (i === index ? { ...qb, [field]: value } : qb))
    );
  };

  const updateQbTrait = (index, attribute, value) => {
    setDraftPool((prev) =>
      prev.map((qb, i) =>
        i === index
          ? { ...qb, traits: { ...qb.traits, [attribute]: value } }
          : qb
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
    const nextAttributes = draftAttributes.map(
      (attr, idx) => attr.trim() || `Attribute ${idx + 1}`
    );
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
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Admin Panel
            </div>
            <h2 className="mt-2 text-3xl font-black text-white">
              Customize attributes and QB pool
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Edit the live setup without touching code. Apply changes to
              instantly rebuild the draft format.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onResetDefaults}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
            >
              Reset Defaults
            </button>
            <button
              onClick={onClose}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
            >
              <X className="mr-2 inline h-4 w-4" /> Close
            </button>
            <button
              onClick={applyChanges}
              className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950"
            >
              Apply Changes
            </button>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[0.85fr_1.4fr_0.85fr]">
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Shared Draft Attributes
                </div>
                <div className="mt-2 text-lg font-bold text-white">
                  Edit the blueprint
                </div>
              </div>
              <button
                onClick={addAttribute}
                className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950"
              >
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
                  <button
                    onClick={() => removeAttribute(index)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Quarterback Pool
                </div>
                <div className="mt-2 text-lg font-bold text-white">
                  Edit players without touching code
                </div>
              </div>
              <button
                onClick={addQb}
                className="rounded-2xl bg-white px-4 py-3 text-sm font-black uppercase tracking-[0.15em] text-slate-950"
              >
                <Plus className="mr-2 inline h-4 w-4" /> Add QB
              </button>
            </div>
            <div className="space-y-4">
              {draftPool.map((qb, index) => (
                <div
                  key={`${qb.name}-${index}`}
                  className="rounded-3xl border border-white/10 bg-slate-950/35 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="text-sm font-bold text-white">
                      QB #{index + 1}
                    </div>
                    <button
                      onClick={() => removeQb(index)}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-200 hover:bg-white/10"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <input
                      value={qb.name}
                      onChange={(e) => updateQb(index, "name", e.target.value)}
                      placeholder="QB Name"
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none"
                    />
                    <input
                      value={qb.team}
                      onChange={(e) => updateQb(index, "team", e.target.value)}
                      placeholder="Team"
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none"
                    />
                    <input
                      value={qb.archetype}
                      onChange={(e) =>
                        updateQb(index, "archetype", e.target.value)
                      }
                      placeholder="Archetype"
                      className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-white outline-none"
                    />
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {draftAttributes.map((attribute) => (
                      <div key={attribute}>
                        <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-slate-400">
                          {attribute}
                        </div>
                        <input
                          value={qb.traits[attribute] || ""}
                          onChange={(e) =>
                            updateQbTrait(index, attribute, e.target.value)
                          }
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
  const leftFinalArchetype = generateFinalBuildArchetype(
    leftPlayer,
    attributes
  );
  const rightFinalArchetype = generateFinalBuildArchetype(
    rightPlayer,
    attributes
  );

  const ResultCard = ({
    player,
    label,
    accent = "from-cyan-400/40 to-blue-500/30",
    finalArchetype,
  }) => (
    <div className="flex justify-center">
      <div
        className={`w-full max-w-[640px] rounded-[2rem] bg-gradient-to-br ${accent} p-[3px] shadow-[0_25px_80px_rgba(0,0,0,0.55)]`}
      >
        <div className="rounded-[1.9rem] bg-slate-900 p-3">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-b from-slate-800 via-slate-900 to-black p-4">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.10),transparent_30%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_30%,transparent_70%,rgba(255,255,255,0.04))]" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    {label}
                  </div>
                  <h2 className="mt-2 min-h-[72px] text-3xl font-black leading-tight text-white">
                    {player.displayName || player.label}
                  </h2>
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                  Final Card
                </div>
              </div>
              <div className="mt-6 mb-5 flex w-full justify-center">
                <div className="flex w-full max-w-[460px] flex-col items-center gap-3">
                  <div className="h-[2px] w-40 bg-white/25" />

                  <div className="w-full text-center text-lg font-black uppercase leading-tight tracking-[0.18em] text-white">
                    {finalArchetype}
                  </div>

                  <div className="h-[2px] w-40 bg-white/25" />
                </div>
              </div>

              <div className="mt-4 rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Build Profile
                </div>

                <div className="mt-3 grid min-h-[440px] grid-cols-2 gap-3">
                  {attributes.map((attribute, i) => {
                    const pick = player.picks[i];

                    return (
                      <div
                        key={attribute}
                        className={`rounded-[1rem] border p-3 ${
                          pick?.colors
                            ? `bg-gradient-to-br ${pick.colors.primary}`
                            : "bg-white/[0.03]"
                        } ${QB_RARITY_STYLES[pick?.rarity]?.glow || ""} ${
                          QB_RARITY_STYLES[pick?.rarity]?.border ||
                          "border-white/10"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                              {(() => {
                                const Icon = ATTRIBUTE_ICONS[attribute];
                                return Icon ? (
                                  <Icon className="h-7 w-7 shrink-0" />
                                ) : null;
                              })()}
                              <span>{attribute}</span>
                            </div>

                            <div
                              className={`mt-2 text-xl font-black leading-tight ${
                                pick?.colors?.chip || "text-white"
                              }`}
                            >
                              {pick?.qb || "Not selected"}
                            </div>

                            <div className="mt-1 text-base leading-6 text-slate-200">
                              {pick?.label || "—"}
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            {pick?.rarity && pick.rarity !== "common" && (
                              <span
                                className={`rounded-full border px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider ${
                                  QB_RARITY_STYLES[pick.rarity]?.badge
                                }`}
                              >
                                {pick.rarity}
                              </span>
                            )}

                            {pick?.legend && (
                              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/20 px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                                ★ Legend
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.92),rgba(2,6,23,1)),linear-gradient(180deg,#0f172a_0%,#020617_100%)] text-white">
      <div className="mx-auto max-w-[1500px] px-6 py-10">
        <div className="text-center">
          <div className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-200">
            Position Battle
          </div>

          <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Final Card Showdown
          </h1>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <ResultCard
            player={leftPlayer}
            label="Player 1 Card"
            accent="from-cyan-400/40 to-blue-500/30"
            finalArchetype={leftFinalArchetype}
          />

          <div className="flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl font-black text-white shadow-2xl">
              VS
            </div>
          </div>

          <ResultCard
            player={rightPlayer}
            label="Player 2 Card"
            accent="from-amber-400/35 to-yellow-500/25"
            finalArchetype={rightFinalArchetype}
          />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onPlayAgain}
            className="rounded-2xl bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.15em] text-slate-950 transition hover:scale-[1.02]"
          >
            New Draft
          </button>

          <button
            onClick={onBackToLanding}
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
          >
            Home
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
  const [qbPool, setQbPool] = useState(() =>
    sanitizePool(deepClonePool(INITIAL_QB_POOL), INITIAL_ATTRIBUTES)
  );
  const [adminOpen, setAdminOpen] = useState(false);
  const [game, setGame] = useState(() =>
    createInitialGame(
      ["", ""],
      INITIAL_ATTRIBUTES,
      sanitizePool(deepClonePool(INITIAL_QB_POOL), INITIAL_ATTRIBUTES)
    )
  );
  useEffect(() => {
    if (game.finished) {
      setScreen("results");
    }
  }, [game.finished]);
  useEffect(() => {
    setGame((prev) => ({
      ...prev,
      players: prev.players.map((player, index) => ({
        ...player,
        displayName: playerNames[index]?.trim() || player.label,
      })),
    }));
  }, [playerNames]);
  const totalPicks = useMemo(
    () =>
      game.players.reduce((sum, p) => sum + p.picks.filter(Boolean).length, 0),
    [game.players]
  );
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
    const nextPool = sanitizePool(
      deepClonePool(INITIAL_QB_POOL),
      nextAttributes
    );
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
  const rollSpecificQB = (selectedQB) => {
    if (!selectedQB) return;

    setGame((prev) => {
      if (prev.finished) return prev;

      return {
        ...prev,
        revealedQB: selectedQB,
        recentQBs: [selectedQB, ...prev.recentQBs].slice(0, 6),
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
          qbPool={qbPool}
          onPick={pickTrait}
          onReroll={rerollQB}
          onRollSpecific={rollSpecificQB}
          onUndo={undoLastPick}
          onReset={resetGame}
          onBackToLanding={backToLanding}
          onOpenAdmin={() => setAdminOpen(true)}
          onNameChange={handleNameChange}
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
          <div className="uppercase tracking-[0.2em] text-slate-400">
            Prototype status
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {screen === "landing" ? "Landing page active" : "Gameplay active"}
            </span>
            <span>•</span>
            <span>
              {totalPicks} / {attributes.length * 2} picks made
            </span>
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
