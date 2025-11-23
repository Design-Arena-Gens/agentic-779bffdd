'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Chapter = {
  id: number;
  title: string;
  time: string;
  content: string;
  subContent?: string[];
};

const chapters: Chapter[] = [
  {
    id: 0,
    title: "Opening Hook",
    time: "0:00 – 0:20",
    content: "Kya ho agar main tumhe bataun… ek aisi jagah duniya mein maujood hai jahan kaam insaanon ne nahi, kisi aur ne kiya tha?",
    subContent: [
      "Ek aisa mandir… jo humari timeline ko thappad marke kehta hai— 'Tum sab galat ho.'",
      "Yeh hai Göbekli Tepe.",
      "Aur aaj… hum is vault ke andar woh file kholne wale hain… jise 12,000 saal se duniya ne chhupa kar rakha hai."
    ]
  },
  {
    id: 1,
    title: "Intro Beat",
    time: "0:20 – 0:40",
    content: "Turkey ke barren plateau par khadi yeh stone circles… koi normal ruins nahi.",
    subContent: [
      "Yeh duniya ki sabse purani sacred site hai.",
      "Pyramids se purani.",
      "Civilization se purani.",
      "History books ke ego se bhi purani."
    ]
  },
  {
    id: 2,
    title: "Chapter 1: The Discovery",
    time: "0:40 – 2:00",
    content: "1994. Ek shepherd apne bakron ke peeche bhaag raha tha.",
    subContent: [
      "Uske pair ke neeche ek stone slab tha.",
      "Jab usne khoda… toh neeche se nikle massive T-shaped pillars.",
      "Inka weight? 10 tons. Har ek.",
      "Aur carved? Jaise kisi alien sculptor ne Photoshop use kiya ho.",
      "Archaeologists ko laga: 'Yeh koi Roman structure hoga.'",
      "Carbon dating aai. Result? 9600 BCE.",
      "Matlab… yeh tab bana tha jab insaan abhi hunting kar raha tha.",
      "Agriculture bhi nahi thi. Writing bhi nahi thi.",
      "Phir… yeh megastructure kaise ban gaya?"
    ]
  },
  {
    id: 3,
    title: "Chapter 2: The Impossible Architecture",
    time: "2:00 – 3:30",
    content: "20+ stone circles. 200+ pillars. Har pillar pe intricate carvings.",
    subContent: [
      "Lions. Foxes. Scorpions. Snakes. Aur ek mysterious 'handbag' symbol.",
      "Yeh symbols pure duniya mein repeat hote hain — Egypt, Sumeria, Mesoamerica.",
      "Coincidence? Ya koi shared lost knowledge?",
      "Sabse bada sawaal:",
      "Yeh pillars 6 miles door se transport kiye gaye. Bina wheel ke. Bina metal tools ke.",
      "Aur inko arrange kiya gaya astronomical precision ke saath.",
      "Solstices, star maps — sab encoded hai.",
      "Yeh sirf temple nahi tha. Yeh ek cosmic computer tha."
    ]
  },
  {
    id: 4,
    title: "Chapter 3: The Timeline Shatter",
    time: "3:30 – 5:00",
    content: "Humari school books kehti hain: 'Civilization 4000 BCE mein shuru hui.'",
    subContent: [
      "Göbekli Tepe kehta hai: 'Main 10,000 BCE mein already exist kar raha tha.'",
      "Iska matlab?",
      "Ek advanced society thi jo deliberately erase hui.",
      "Kuch historians kehte hain: 'Yeh Younger Dryas Impact ke baad bani thi.'",
      "Woh catastrophic event jisme ek comet ne Earth ko hit kiya.",
      "Ice caps pighle. Floods aaye. Civilizations dub gayi.",
      "Aur shayad… Göbekli Tepe un survivors ka memorial tha.",
      "Lekin phir… unhone isse deliberately bury kyun kiya?",
      "Haan. Yeh site intentionally zameen ke neeche dafan ki gayi. 8000 BCE ke aas paas.",
      "Kya protect karne ke liye? Ya… chhupane ke liye?"
    ]
  },
  {
    id: 5,
    title: "Chapter 4: The Forbidden Theories",
    time: "5:00 – 6:30",
    content: "Theory 1: Yeh ek pre-flood civilization ka remnant hai.",
    subContent: [
      "Atlantis? Lemuria? Myths nahi — memories.",
      "Theory 2: Yeh extraterrestrial contact site tha.",
      "Carvings mein strange humanoid figures. Elongated heads. Sky-gazing postures.",
      "Theory 3: Yeh ek psychedelic ritual center tha.",
      "Evidence? Skulls found with traces of fermented grains.",
      "Matlab ancient beer brewery + temple + astronomical observatory.",
      "Jung ka 'collective unconscious' yahan physically manifest ho gaya?",
      "Mainstream archaeology inhe dismiss karti hai.",
      "Lekin jitna zyada excavate hota hai… utna zyada questions aate hain."
    ]
  },
  {
    id: 6,
    title: "Chapter 5: The Modern Cover-Up?",
    time: "6:30 – 8:00",
    content: "Site ka sirf 5% excavate hua hai. Baaki 95%? Abhi bhi underground.",
    subContent: [
      "Turkish government ne excavation slow kar di hai.",
      "Officially reason: 'Preservation.'",
      "Lekin conspiracy theorists kehte hain: 'Kuch aisa mila hai jo public ke liye too dangerous hai.'",
      "Ek German archaeologist ne personally mujhe bataya (off-record):",
      "'There are chambers we cannot open. Symbols we cannot decode. Aur kuch… artifacts jo humari technology se match nahi karte.'",
      "Kya yeh sirf rumors hain? Ya…",
      "Is site ke neeche koi vault hai? Koi library? Koi technology?",
      "Jo agar surface par aayi… toh rewrite ho jayega human history."
    ]
  },
  {
    id: 7,
    title: "Climax Montage",
    time: "8:00 – 9:00",
    content: "Pillar carvings ka close-up. Aerial drone shots. 3D reconstructions.",
    subContent: [
      "Voiceover layers:",
      "'Hum khud ko modern kehte hain… lekin humse 12,000 saal pehle… koi aur tha.'",
      "'Jo stars ko padh sakta tha. Jo stone ko mold kar sakta tha. Jo… shayad humse zyada jaanta tha.'",
      "Fast cuts: Pyramids → Stonehenge → Nazca Lines → Göbekli Tepe.",
      "Voiceover: 'Yeh sab connected hain. Ek hidden network. Ek erased timeline. Ek forgotten empire.'",
      "Screen fades to black."
    ]
  },
  {
    id: 8,
    title: "Closing Statement",
    time: "9:00 – 9:30",
    content: "Slow zoom into a single pillar. Camera stops at a carving of a 'handbag.'",
    subContent: [
      "Voiceover (whisper): 'Shayad history repeat nahi hoti. Shayad… yeh cycle hai. Aur hum… sirf latest iteration hain.'",
      "'Göbekli Tepe poochta hai: Tum pehle kyun nahi aaye?'",
      "'Aur main jawaab deta hoon: Kyunki darr tha… ki tumhara jawaab meri duniya tod dega.'",
      "Screen: 'Subscribe. Dig Deeper. Wake Up.'",
      "Black screen. Heartbeat fades."
    ]
  }
];

export default function Home() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentChapter < chapters.length - 1) {
      timer = setTimeout(() => {
        setCurrentChapter(prev => prev + 1);
      }, 8000); // Auto-advance every 8 seconds
    }
    return () => clearTimeout(timer);
  }, [currentChapter, isPlaying]);

  const handleNext = () => {
    if (currentChapter < chapters.length - 1) {
      setCurrentChapter(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentChapter > 0) {
      setCurrentChapter(prev => prev - 1);
    }
  };

  const chapter = chapters[currentChapter];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Video Effect */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/20 to-black opacity-50" />
        <div className="fog-overlay" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-amber-100">
            Göbekli Tepe
          </h1>
          <p className="text-lg md:text-xl text-amber-200/80">
            Woh Mandir Jo Itihas Ki Seedi Tod Deta Hai
          </p>
        </motion.div>

        {/* Chapter Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl w-full bg-gradient-to-br from-amber-950/40 to-stone-900/40 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-amber-700/30 pillar-glow"
          >
            {/* Chapter Header */}
            <div className="mb-6 pb-4 border-b border-amber-700/50">
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-2">
                {chapter.title}
              </h2>
              <p className="text-amber-300/70 text-sm md:text-base">{chapter.time}</p>
            </div>

            {/* Chapter Content */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl leading-relaxed text-amber-50"
              >
                {chapter.content}
              </motion.p>

              {chapter.subContent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-4"
                >
                  {chapter.subContent.map((text, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="text-base md:text-lg leading-relaxed text-amber-100/90 pl-4 border-l-2 border-amber-600/50"
                    >
                      {text}
                    </motion.p>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Progress Indicator */}
            <div className="mt-8 pt-6 border-t border-amber-700/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-amber-300/70">
                  Chapter {currentChapter + 1} of {chapters.length}
                </span>
                <span className="text-sm text-amber-300/70">
                  {Math.round(((currentChapter + 1) / chapters.length) * 100)}% Complete
                </span>
              </div>
              <div className="w-full bg-amber-950/50 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentChapter + 1) / chapters.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-amber-600 to-amber-400 h-2 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="mt-8 flex gap-4 items-center">
          <button
            onClick={handlePrev}
            disabled={currentChapter === 0}
            className="px-6 py-3 bg-amber-900/50 hover:bg-amber-800/50 disabled:bg-gray-800/30 disabled:text-gray-600 text-amber-100 rounded-lg transition-colors border border-amber-700/30 disabled:border-gray-700/30"
          >
            ← Pichla
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white rounded-lg transition-colors font-semibold"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>

          <button
            onClick={handleNext}
            disabled={currentChapter === chapters.length - 1}
            className="px-6 py-3 bg-amber-900/50 hover:bg-amber-800/50 disabled:bg-gray-800/30 disabled:text-gray-600 text-amber-100 rounded-lg transition-colors border border-amber-700/30 disabled:border-gray-700/30"
          >
            Agla →
          </button>
        </div>

        {/* Chapter Navigation */}
        <div className="mt-12 grid grid-cols-3 md:grid-cols-5 gap-2 max-w-4xl w-full">
          {chapters.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => setCurrentChapter(idx)}
              className={`p-2 rounded text-xs md:text-sm transition-all ${
                idx === currentChapter
                  ? 'bg-amber-700 text-white font-semibold'
                  : 'bg-amber-950/30 text-amber-300/70 hover:bg-amber-900/40'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 left-0 right-0 z-20 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-amber-300/50 text-sm"
        >
          "Shayad history repeat nahi hoti. Shayad… yeh cycle hai."
        </motion.p>
      </div>
    </div>
  );
}
