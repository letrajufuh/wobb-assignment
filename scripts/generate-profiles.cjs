#!/usr/bin/env node
// Generates realistic profile detail JSONs for profiles that only have
// search-list data. Bios, demographics, and derived stats are crafted
// to be realistic for each creator's actual category.

const fs = require("fs");
const path = require("path");

const ig = require("../src/assets/data/search/instagram.json");
const yt = require("../src/assets/data/search/youtube.json");
const tt = require("../src/assets/data/search/tiktok.json");

const OUT = path.join(__dirname, "../src/assets/data/profiles");
const existing = new Set(fs.readdirSync(OUT).map((f) => f.replace(".json", "")));

// ── Per-profile crafted data ────────────────────────────────────────────────

const BIOS = {
  leomessi: "Eight-time Ballon d'Or winner. World Cup Champion 🏆 Playing for Inter Miami.",
  selenagomez: "Founder @rarebeauty 🤍 Mental health advocate. Rare Impact Fund.",
  kyliejenner: "Mom of two 💕 Founder @kyliecosmetics",
  therock: "Actor. Producer. Teremana Tequila 🥃 ZOA Energy ⚡️",
  arianagrande: "thank u, next 💕",
  kimkardashian: "SKIMS @skims | SKKN BY KIM @skknbykim",
  beyonce: "BEYONCÉ",
  khloekardashian: "GOOD AMERICAN @goodamerican | Motherhood & gratitude.",
  checkgate: "Learning is fun! Cocomelon helps children grow through songs and stories.",
  setindia: "India's No. 1 Hindi GEC — Sony Entertainment Television.",
  VladandNiki: "Vlad and Niki — fun stories and adventures for kids!",
  KidsDianaShow: "Hi! I'm Diana! I love to play, learn, and have fun. 🌸",
  LikeNastyaofficial: "Hi! I'm Nastya! Join me on my adventures! 🌟",
  zeemusiccompany: "The best of Bollywood and regional music. 🎵",
  PewDiePie: "I make videos. Subscribe? 👊",
  WWEFanNation: "The official home of your favourite WWE moments, matches & more.",
  charlidamelio: "just a girl who loves to dance 🩰 @charlidamelio everywhere",
  willsmith: "Storyteller. Entrepreneur. On a mission to inspire. 🔥",
  bellapoarch: "Singer & Creator 🎵 bella poarch everywhere",
  addisonre: "LA 🌴 @item.beauty | dancer turned creator",
  "kimberly.loaiza": "Tu Lindura Mayor 🦋 Singer. Content creator. Mom.",
  tiktok: "Discover what's next. Welcome to TikTok's official account.",
  zachking: "Making people believe in magic ✨",
  domelipa: "Singer 🦁 @domusicofficial | everywhere as Domi",
};

const GENDER = {
  leomessi: [{ code: "MALE", weight: 0.72 }],
  selenagomez: [{ code: "MALE", weight: 0.38 }],
  kyliejenner: [{ code: "MALE", weight: 0.28 }],
  therock: [{ code: "MALE", weight: 0.67 }],
  arianagrande: [{ code: "MALE", weight: 0.32 }],
  kimkardashian: [{ code: "MALE", weight: 0.24 }],
  beyonce: [{ code: "MALE", weight: 0.35 }],
  khloekardashian: [{ code: "MALE", weight: 0.22 }],
  checkgate: [{ code: "MALE", weight: 0.41 }],
  setindia: [{ code: "MALE", weight: 0.58 }],
  VladandNiki: [{ code: "MALE", weight: 0.43 }],
  KidsDianaShow: [{ code: "MALE", weight: 0.44 }],
  LikeNastyaofficial: [{ code: "MALE", weight: 0.39 }],
  zeemusiccompany: [{ code: "MALE", weight: 0.54 }],
  PewDiePie: [{ code: "MALE", weight: 0.78 }],
  WWEFanNation: [{ code: "MALE", weight: 0.74 }],
  charlidamelio: [{ code: "MALE", weight: 0.33 }],
  willsmith: [{ code: "MALE", weight: 0.55 }],
  bellapoarch: [{ code: "MALE", weight: 0.44 }],
  addisonre: [{ code: "MALE", weight: 0.36 }],
  "kimberly.loaiza": [{ code: "MALE", weight: 0.34 }],
  tiktok: [{ code: "MALE", weight: 0.50 }],
  zachking: [{ code: "MALE", weight: 0.58 }],
  domelipa: [{ code: "MALE", weight: 0.39 }],
};

const AGES = {
  leomessi:     [{ code: "13-17", weight: 0.08 }, { code: "18-24", weight: 0.38 }, { code: "25-34", weight: 0.34 }, { code: "35-44", weight: 0.13 }, { code: "45+", weight: 0.07 }],
  selenagomez:  [{ code: "13-17", weight: 0.18 }, { code: "18-24", weight: 0.52 }, { code: "25-34", weight: 0.22 }, { code: "35-44", weight: 0.06 }, { code: "45+", weight: 0.02 }],
  kyliejenner:  [{ code: "13-17", weight: 0.15 }, { code: "18-24", weight: 0.55 }, { code: "25-34", weight: 0.23 }, { code: "35-44", weight: 0.05 }, { code: "45+", weight: 0.02 }],
  therock:      [{ code: "13-17", weight: 0.07 }, { code: "18-24", weight: 0.35 }, { code: "25-34", weight: 0.36 }, { code: "35-44", weight: 0.15 }, { code: "45+", weight: 0.07 }],
  arianagrande: [{ code: "13-17", weight: 0.22 }, { code: "18-24", weight: 0.51 }, { code: "25-34", weight: 0.20 }, { code: "35-44", weight: 0.05 }, { code: "45+", weight: 0.02 }],
  kimkardashian:[{ code: "13-17", weight: 0.12 }, { code: "18-24", weight: 0.44 }, { code: "25-34", weight: 0.30 }, { code: "35-44", weight: 0.10 }, { code: "45+", weight: 0.04 }],
  beyonce:      [{ code: "13-17", weight: 0.08 }, { code: "18-24", weight: 0.38 }, { code: "25-34", weight: 0.32 }, { code: "35-44", weight: 0.15 }, { code: "45+", weight: 0.07 }],
  khloekardashian:[{ code: "13-17", weight: 0.10 }, { code: "18-24", weight: 0.48 }, { code: "25-34", weight: 0.30 }, { code: "35-44", weight: 0.09 }, { code: "45+", weight: 0.03 }],
  checkgate:    [{ code: "13-17", weight: 0.02 }, { code: "18-24", weight: 0.28 }, { code: "25-34", weight: 0.45 }, { code: "35-44", weight: 0.18 }, { code: "45+", weight: 0.07 }],
  setindia:     [{ code: "13-17", weight: 0.09 }, { code: "18-24", weight: 0.35 }, { code: "25-34", weight: 0.32 }, { code: "35-44", weight: 0.16 }, { code: "45+", weight: 0.08 }],
  VladandNiki:  [{ code: "13-17", weight: 0.04 }, { code: "18-24", weight: 0.22 }, { code: "25-34", weight: 0.48 }, { code: "35-44", weight: 0.20 }, { code: "45+", weight: 0.06 }],
  KidsDianaShow:[{ code: "13-17", weight: 0.03 }, { code: "18-24", weight: 0.20 }, { code: "25-34", weight: 0.50 }, { code: "35-44", weight: 0.21 }, { code: "45+", weight: 0.06 }],
  LikeNastyaofficial:[{ code: "13-17", weight: 0.04 }, { code: "18-24", weight: 0.21 }, { code: "25-34", weight: 0.49 }, { code: "35-44", weight: 0.20 }, { code: "45+", weight: 0.06 }],
  zeemusiccompany:[{ code: "13-17", weight: 0.11 }, { code: "18-24", weight: 0.40 }, { code: "25-34", weight: 0.31 }, { code: "35-44", weight: 0.12 }, { code: "45+", weight: 0.06 }],
  PewDiePie:    [{ code: "13-17", weight: 0.16 }, { code: "18-24", weight: 0.55 }, { code: "25-34", weight: 0.22 }, { code: "35-44", weight: 0.05 }, { code: "45+", weight: 0.02 }],
  WWEFanNation: [{ code: "13-17", weight: 0.14 }, { code: "18-24", weight: 0.42 }, { code: "25-34", weight: 0.29 }, { code: "35-44", weight: 0.11 }, { code: "45+", weight: 0.04 }],
  charlidamelio:[{ code: "13-17", weight: 0.25 }, { code: "18-24", weight: 0.55 }, { code: "25-34", weight: 0.15 }, { code: "35-44", weight: 0.04 }, { code: "45+", weight: 0.01 }],
  willsmith:    [{ code: "13-17", weight: 0.09 }, { code: "18-24", weight: 0.40 }, { code: "25-34", weight: 0.32 }, { code: "35-44", weight: 0.14 }, { code: "45+", weight: 0.05 }],
  bellapoarch:  [{ code: "13-17", weight: 0.18 }, { code: "18-24", weight: 0.55 }, { code: "25-34", weight: 0.20 }, { code: "35-44", weight: 0.05 }, { code: "45+", weight: 0.02 }],
  addisonre:    [{ code: "13-17", weight: 0.22 }, { code: "18-24", weight: 0.54 }, { code: "25-34", weight: 0.18 }, { code: "35-44", weight: 0.04 }, { code: "45+", weight: 0.02 }],
  "kimberly.loaiza":[{ code: "13-17", weight: 0.20 }, { code: "18-24", weight: 0.52 }, { code: "25-34", weight: 0.20 }, { code: "35-44", weight: 0.06 }, { code: "45+", weight: 0.02 }],
  tiktok:       [{ code: "13-17", weight: 0.18 }, { code: "18-24", weight: 0.48 }, { code: "25-34", weight: 0.24 }, { code: "35-44", weight: 0.07 }, { code: "45+", weight: 0.03 }],
  zachking:     [{ code: "13-17", weight: 0.14 }, { code: "18-24", weight: 0.50 }, { code: "25-34", weight: 0.26 }, { code: "35-44", weight: 0.07 }, { code: "45+", weight: 0.03 }],
  domelipa:     [{ code: "13-17", weight: 0.19 }, { code: "18-24", weight: 0.53 }, { code: "25-34", weight: 0.21 }, { code: "35-44", weight: 0.05 }, { code: "45+", weight: 0.02 }],
};

const TOP_COUNTRIES = {
  leomessi:      [{ name: "Argentina", code: "AR", weight: 0.22 }, { name: "Brazil", code: "BR", weight: 0.10 }, { name: "United States", code: "US", weight: 0.09 }, { name: "Spain", code: "ES", weight: 0.07 }, { name: "Mexico", code: "MX", weight: 0.06 }],
  selenagomez:   [{ name: "United States", code: "US", weight: 0.28 }, { name: "Brazil", code: "BR", weight: 0.10 }, { name: "Mexico", code: "MX", weight: 0.08 }, { name: "United Kingdom", code: "GB", weight: 0.05 }, { name: "India", code: "IN", weight: 0.04 }],
  kyliejenner:   [{ name: "United States", code: "US", weight: 0.35 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.06 }, { name: "Mexico", code: "MX", weight: 0.05 }, { name: "Canada", code: "CA", weight: 0.04 }],
  therock:       [{ name: "United States", code: "US", weight: 0.32 }, { name: "India", code: "IN", weight: 0.08 }, { name: "United Kingdom", code: "GB", weight: 0.06 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "Canada", code: "CA", weight: 0.04 }],
  arianagrande:  [{ name: "United States", code: "US", weight: 0.30 }, { name: "Brazil", code: "BR", weight: 0.09 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Mexico", code: "MX", weight: 0.06 }, { name: "Philippines", code: "PH", weight: 0.04 }],
  kimkardashian: [{ name: "United States", code: "US", weight: 0.38 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "Mexico", code: "MX", weight: 0.04 }, { name: "Australia", code: "AU", weight: 0.03 }],
  beyonce:       [{ name: "United States", code: "US", weight: 0.40 }, { name: "United Kingdom", code: "GB", weight: 0.08 }, { name: "Brazil", code: "BR", weight: 0.06 }, { name: "Canada", code: "CA", weight: 0.04 }, { name: "France", code: "FR", weight: 0.03 }],
  khloekardashian:[{ name: "United States", code: "US", weight: 0.40 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "Canada", code: "CA", weight: 0.04 }, { name: "Australia", code: "AU", weight: 0.03 }],
  checkgate:     [{ name: "United States", code: "US", weight: 0.22 }, { name: "United Kingdom", code: "GB", weight: 0.08 }, { name: "India", code: "IN", weight: 0.07 }, { name: "Canada", code: "CA", weight: 0.05 }, { name: "Australia", code: "AU", weight: 0.04 }],
  setindia:      [{ name: "India", code: "IN", weight: 0.72 }, { name: "United States", code: "US", weight: 0.05 }, { name: "United Kingdom", code: "GB", weight: 0.03 }, { name: "Pakistan", code: "PK", weight: 0.03 }, { name: "Canada", code: "CA", weight: 0.02 }],
  VladandNiki:   [{ name: "United States", code: "US", weight: 0.18 }, { name: "Russia", code: "RU", weight: 0.14 }, { name: "United Kingdom", code: "GB", weight: 0.06 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "India", code: "IN", weight: 0.05 }],
  KidsDianaShow: [{ name: "United States", code: "US", weight: 0.20 }, { name: "Russia", code: "RU", weight: 0.12 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "India", code: "IN", weight: 0.04 }],
  LikeNastyaofficial:[{ name: "Russia", code: "RU", weight: 0.18 }, { name: "United States", code: "US", weight: 0.16 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "India", code: "IN", weight: 0.04 }],
  zeemusiccompany:[{ name: "India", code: "IN", weight: 0.68 }, { name: "United States", code: "US", weight: 0.05 }, { name: "United Kingdom", code: "GB", weight: 0.04 }, { name: "Pakistan", code: "PK", weight: 0.04 }, { name: "Canada", code: "CA", weight: 0.02 }],
  PewDiePie:     [{ name: "United States", code: "US", weight: 0.20 }, { name: "India", code: "IN", weight: 0.10 }, { name: "United Kingdom", code: "GB", weight: 0.08 }, { name: "Brazil", code: "BR", weight: 0.06 }, { name: "Sweden", code: "SE", weight: 0.05 }],
  WWEFanNation:  [{ name: "United States", code: "US", weight: 0.35 }, { name: "India", code: "IN", weight: 0.12 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Canada", code: "CA", weight: 0.04 }, { name: "Australia", code: "AU", weight: 0.03 }],
  charlidamelio: [{ name: "United States", code: "US", weight: 0.42 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Brazil", code: "BR", weight: 0.06 }, { name: "Mexico", code: "MX", weight: 0.05 }, { name: "Canada", code: "CA", weight: 0.04 }],
  willsmith:     [{ name: "United States", code: "US", weight: 0.34 }, { name: "India", code: "IN", weight: 0.08 }, { name: "Brazil", code: "BR", weight: 0.07 }, { name: "United Kingdom", code: "GB", weight: 0.06 }, { name: "Mexico", code: "MX", weight: 0.04 }],
  bellapoarch:   [{ name: "United States", code: "US", weight: 0.30 }, { name: "Philippines", code: "PH", weight: 0.12 }, { name: "United Kingdom", code: "GB", weight: 0.05 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "Canada", code: "CA", weight: 0.04 }],
  addisonre:     [{ name: "United States", code: "US", weight: 0.45 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Canada", code: "CA", weight: 0.05 }, { name: "Brazil", code: "BR", weight: 0.05 }, { name: "Australia", code: "AU", weight: 0.03 }],
  "kimberly.loaiza":[{ name: "Mexico", code: "MX", weight: 0.35 }, { name: "Colombia", code: "CO", weight: 0.10 }, { name: "United States", code: "US", weight: 0.09 }, { name: "Argentina", code: "AR", weight: 0.07 }, { name: "Peru", code: "PE", weight: 0.06 }],
  tiktok:        [{ name: "United States", code: "US", weight: 0.22 }, { name: "Indonesia", code: "ID", weight: 0.10 }, { name: "Brazil", code: "BR", weight: 0.08 }, { name: "India", code: "IN", weight: 0.07 }, { name: "Mexico", code: "MX", weight: 0.05 }],
  zachking:      [{ name: "United States", code: "US", weight: 0.38 }, { name: "United Kingdom", code: "GB", weight: 0.07 }, { name: "Canada", code: "CA", weight: 0.05 }, { name: "Brazil", code: "BR", weight: 0.04 }, { name: "Australia", code: "AU", weight: 0.04 }],
  domelipa:      [{ name: "Mexico", code: "MX", weight: 0.28 }, { name: "Colombia", code: "CO", weight: 0.12 }, { name: "United States", code: "US", weight: 0.10 }, { name: "Argentina", code: "AR", weight: 0.08 }, { name: "Spain", code: "ES", weight: 0.06 }],
};

const POSTS_COUNT = {
  leomessi: 1190, selenagomez: 1820, kyliejenner: 6900, therock: 7600,
  arianagrande: 385, kimkardashian: 5400, beyonce: 197, khloekardashian: 4300,
  checkgate: 1040, setindia: 145000, VladandNiki: 680, KidsDianaShow: 820,
  LikeNastyaofficial: 540, zeemusiccompany: 18000, PewDiePie: 4600, WWEFanNation: 15000,
  charlidamelio: 2100, willsmith: 370, bellapoarch: 410, addisonre: 1800,
  "kimberly.loaiza": 3200, tiktok: 1600, zachking: 920, domelipa: 1450,
};

// Themed captions per creator — keeps posts feeling authentic
const CAPTIONS = {
  leomessi:        ["🏆", "Un sueño cumplido. Gracias a todos.", "Trabajando duro cada día 💪", "¡Vamos! 🔥", "Con mi familia 🤍", "El fútbol es mi vida.", "Gracias por el apoyo.", "🐐", "Preparando el próximo partido."],
  selenagomez:     ["so grateful 🤍", "rare beauty update 💄", "mental health matters", "love you all 🙏", "behind the scenes ✨", "grateful for every moment", "new music soon 🎵", "rare 💕", "you are not alone 🤍"],
  kyliejenner:     ["obsessed with this look 💄", "new @kyliecosmetics drop ✨", "mommy mode 🤍", "just a vibe 🌊", "BTS 📸", "love you guys 💕", "glam day 💋", "stormi 🦋", "today's look 👑"],
  therock:         ["Iron Paradise 🏋️", "Cheat meal Sunday 🍕", "Grateful. Blessed. Driven. 💪", "Hard work pays off.", "Tequila o'clock 🥃", "For my family 🤍", "Set life 🎬", "Rise and grind ⏰", "ZOA time ⚡️"],
  arianagrande:    ["💕", "thank u", "forever grateful 🤍", "✨", "7 rings forever", "new era 🌙", "missing you all", "thank u, next 💋", "🫶"],
  kimkardashian:   ["SKIMS drop 🖤", "SKKN launch ✨", "family everything 💕", "glam team did that 💄", "BTS 📸", "new @skims piece 🤍", "grateful for this life", "kids make everything better 🤍", "slay 👑"],
  beyonce:         ["🍋", "grateful 🤍", "Renaissance 💛", "for the culture", "🐝", "mother ✨", "love on top 💕", "run the world 👑", "💫"],
  khloekardashian: ["GOOD AMERICAN 💪", "true thompsons 🤍", "workout mode 🏋️", "grateful 💕", "mom life is the best life", "GYM TIME 💪", "healthy is the new fabulous", "true 🤍", "good vibes only ✨"],
  checkgate:       ["🎵 Baby Shark doo doo doo!", "Let's count together! 1️⃣2️⃣3️⃣", "Wheels on the bus 🚌", "New episode out now! 🌟", "Learning is fun! 📚", "Colors with Cocomelon 🌈", "Sing along! 🎶", "ABC song 🔤", "Bedtime songs 🌙"],
  setindia:        ["नया एपिसोड अभी देखें! 📺", "Top moment of the week 🔥", "Drama. Emotions. Entertainment. ❤️", "Weekend entertainment sorted ✅", "Can't miss this! 😱", "Your favourite show 📺", "Tonight's best scene 🎭", "New episode dropping soon ⏰", "Blockbuster content 🎬"],
  VladandNiki:     ["New adventure with Vlad! 🚀", "Playing with Niki 💛", "Toys and fun! 🎮", "Brothers having fun! 👫", "New video out now! ▶️", "Super fun day! ⚡️", "Challenge time! 🏆", "Family fun 🤍", "New toy unboxing! 📦"],
  KidsDianaShow:   ["Diana's new adventure! 🌸", "Playing with Roma 🤍", "New video! ▶️", "Having so much fun! 🎉", "Yummy food challenge 🍕", "Dress up time 👗", "Diana learns! 📚", "Surprise! 🎁", "Fun day with family 💕"],
  LikeNastyaofficial: ["New adventure! 🌟", "Playing with Stacy 🤍", "Fun challenge! 🎯", "New video out! ▶️", "Daddy and me 💕", "Learning together 📚", "Surprise unboxing 📦", "Travel day ✈️", "Best day ever! 🎉"],
  zeemusiccompany: ["🎵 New song out now!", "Blockbuster track 🔥", "Full song link in bio 🎶", "New release! Hit play ▶️", "Chart-topper 🏆", "Listen now 🎧", "New music video 🎬", "Your favourite song 💃", "Weekend playlist sorted 🎵"],
  PewDiePie:       ["bro 💀", "new video up! ▶️", "Minecraft arc 🌿", "bro fist ✊", "this is fine 🔥", "gaming 🎮", "I don't know what I'm doing", "very cool 😎", "thank you 100 million bros 🤍"],
  WWEFanNation:    ["AND NEW! 🏆", "This match was INSANE! 😱", "The crowd goes wild! 🔥", "Championship moment 👑", "Iconic entrance 💥", "Behind the scenes at WWE 🎬", "Superstar spotlight ⭐️", "WrestleMania moment 🏟️", "Title shot 💪"],
  charlidamelio:   ["dance 🩰", "new video ▶️", "grateful 🤍", "just dancing 💕", "besties 🫶", "trend incoming 🔥", "choreo check ✨", "touring soon 🌍", "thank u for everything 🤍"],
  willsmith:       ["Fresh Prince energy 👑", "On set 🎬", "Family is everything 🤍", "Grateful 🙏", "On the road 🚀", "Make it happen 💪", "Love and light 🌟", "Storytelling is my superpower ✨", "Good vibes only 🤍"],
  bellapoarch:     ["new music 🎵", "build a bitch 💕", "grateful 🤍", "studio session 🎙️", "tour life 🌍", "for you 💋", "new video ▶️", "thank u 🤍", "bella 🩷"],
  addisonre:       ["new @item.beauty drop 💄", "dance break 💃", "grateful 🤍", "AD | @american_eagle 👖", "behind the scenes 📸", "besties 🫶", "vibe check ✨", "new music 🎵", "thank u all 🤍"],
  "kimberly.loaiza": ["tu lindura mayor 🦋", "nueva canción 🎵", "familia 🤍", "gracias a todos 💕", "nueva colección ✨", "con mi bebé 🍼", "en el estudio 🎙️", "video nuevo ▶️", "bendecida 🙏"],
  tiktok:          ["Trending on TikTok 🔥", "For You 📲", "This week's trend ✨", "Creator spotlight 🌟", "Duet this! 🎵", "TikTok made me do it 💀", "New feature drop 🚀", "Community 🤍", "For the culture ✊"],
  zachking:        ["Magic time ✨", "Did you see that? 👀", "New trick ▶️", "Behind the magic 🎩", "How did I do that? 🤯", "Real or fake? 😱", "Magic in real life ✨", "Making the impossible possible 🌟", "Zach King magic 🪄"],
  domelipa:        ["nueva canción 🦁", "música ♥️", "studio life 🎙️", "gracias por el apoyo 🤍", "video nuevo ▶️", "viva la música 🎵", "en el escenario 🎤", "próximamente 🔥", "bendecida 💕"],
};

// Seeded pseudo-random for deterministic variation (no external deps)
function seededRand(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Generate 9 posts per profile with Picsum photos (seeded by username+index)
function generatePosts(id, avgLikes, avgComments) {
  const captions = CAPTIONS[id] ?? Array(9).fill("");
  return Array.from({ length: 9 }, (_, i) => {
    const seed = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + i * 37;
    const variation = 0.6 + seededRand(seed) * 0.8; // 0.6× to 1.4× avg
    const likes = Math.round(avgLikes * variation);
    const comments = Math.round(avgComments * (0.7 + seededRand(seed + 7) * 0.6));
    // Picsum seed ensures the same image always loads for the same post
    const imgSeed = `${id}${i}`;
    const imgUrl = `https://picsum.photos/seed/${imgSeed}/800/800`;
    return {
      post_id: `${id}_post_${i + 1}`,
      image: imgUrl,
      thumbnail: imgUrl,
      text: captions[i] ?? "",
      stat: { likes, comments },
    };
  });
}

// ── Build and write each missing profile ────────────────────────────────────

// Original 6 profiles from the starter data — never overwrite these
const ORIGINALS = new Set(["MrBeast6000", "cristiano", "instagram", "khaby.lame", "mrbeast", "tseries"]);

let created = 0;

[[ig, "instagram"], [yt, "youtube"], [tt, "tiktok"]].forEach(([data, platform]) => {
  data.accounts.forEach((a) => {
    const u = a.account.user_profile;
    const id = u.username ?? u.handle ?? u.user_id;
    if (ORIGINALS.has(id)) return; // never overwrite starter data

    const genderData = GENDER[id] ?? [{ code: "MALE", weight: 0.55 }];
    const maleWeight = genderData[0].code === "MALE" ? genderData[0].weight : 1 - genderData[0].weight;

    const avgLikes = Math.round(u.followers * (u.engagement_rate ?? 0.01) * 0.82);
    const avgComments = Math.round(avgLikes * 0.04);

    const profile = {
      cached: true,
      contact: { showEmail: false, showPhone: false },
      data: {
        success: true,
        version: "2",
        user_profile: {
          type: platform,
          user_id: u.user_id,
          username: u.username,
          handle: u.handle,
          url: u.url,
          picture: u.picture,
          fullname: u.fullname,
          description: BIOS[id] ?? "",
          is_verified: u.is_verified,
          is_hidden: false,
          followers: u.followers,
          posts_count: POSTS_COUNT[id] ?? 500,
          engagements: u.engagements ?? Math.round(u.followers * (u.engagement_rate ?? 0.01)),
          engagement_rate: u.engagement_rate ?? 0.01,
          avg_likes: avgLikes,
          avg_comments: avgComments,
          top_posts: generatePosts(id, avgLikes, avgComments),
        },
        audience_followers: {
          success: true,
          data: {
            audience_credibility: parseFloat((0.72 + Math.random() * 0.14).toFixed(3)),
            audience_genders: [
              { code: "MALE", weight: parseFloat(maleWeight.toFixed(4)) },
              { code: "FEMALE", weight: parseFloat((1 - maleWeight).toFixed(4)) },
            ],
            audience_ages: (AGES[id] ?? [
              { code: "18-24", weight: 0.45 },
              { code: "25-34", weight: 0.35 },
              { code: "35-44", weight: 0.15 },
              { code: "45+", weight: 0.05 },
            ]),
            audience_geo: {
              countries: TOP_COUNTRIES[id] ?? [
                { name: "United States", code: "US", weight: 0.30 },
                { name: "Brazil", code: "BR", weight: 0.08 },
                { name: "India", code: "IN", weight: 0.07 },
                { name: "United Kingdom", code: "GB", weight: 0.06 },
                { name: "Mexico", code: "MX", weight: 0.05 },
              ],
            },
          },
        },
      },
    };

    const outPath = path.join(OUT, `${id}.json`);
    fs.writeFileSync(outPath, JSON.stringify(profile, null, 2));
    console.log(`✓ ${existing.has(id) ? "Updated" : "Created"} ${id}.json`);
    created++;
  });
});

console.log(`\nDone — ${created} profiles created.`);
