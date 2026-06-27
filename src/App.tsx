/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameLevel, StudentStats } from './types';
import { UnitSelector } from './components/UnitSelector';
import { MatchCanvas } from './components/MatchCanvas';
import { WordLibrary } from './components/WordLibrary';
import { CharacterGuide } from './components/CharacterGuide';
import { sounds } from './components/SoundEngine';
import { Trophy, BookOpen, Star, Sparkles, Volume2, Gamepad2, Award } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'pep_grade3_magic_game_stats_v1';

const initialStats: StudentStats = {
  completedLevels: [],
  stars: {},
  totalScore: 0,
  unlockedCharacters: ['zoom'],
  currentAvatar: 'zoom'
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'levels' | 'library'>('levels');
  const [selectedLevel, setSelectedLevel] = useState<GameLevel | null>(null);
  const [stats, setStats] = useState<StudentStats>(initialStats);
  const [speakerSpeech, setSpeakerSpeech] = useState<string>('你好啊，小朋友！我是 Zoom。今天想挑战哪一个神奇的英语单元呢？');
  const [speakerMood, setSpeakerMood] = useState<'happy' | 'excited' | 'thinking' | 'cheering' | 'idle'>('happy');

  // Load stats from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setStats(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not load stats from localStorage", e);
    }
  }, []);

  // Save stats to LocalStorage
  const saveStats = (newStats: StudentStats) => {
    setStats(newStats);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newStats));
    } catch (e) {
      console.warn("Could not save stats to localStorage", e);
    }
  };

  const handleLevelComplete = (levelId: string, stars: number, scoreGained: number) => {
    const isAlreadyCompleted = stats.completedLevels.includes(levelId);
    const prevStars = stats.stars[levelId] || 0;

    const updatedCompleted = isAlreadyCompleted 
      ? stats.completedLevels 
      : [...stats.completedLevels, levelId];
    
    const updatedStars = {
      ...stats.stars,
      [levelId]: Math.max(prevStars, stars)
    };

    // Calculate total score based on incremental stars/scores
    const starDifference = Math.max(0, stars - prevStars);
    const addedScore = (starDifference * 100) + (isAlreadyCompleted ? 0 : scoreGained);

    const updatedStats: StudentStats = {
      ...stats,
      completedLevels: updatedCompleted,
      stars: updatedStars,
      totalScore: stats.totalScore + addedScore
    };

    saveStats(updatedStats);
  };

  const selectLevelHandler = (level: GameLevel) => {
    setSelectedLevel(level);
    setSpeakerSpeech(`太棒了！我们现在开始玩【${level.levelTitle}】。加油，连对所有单词！`);
    setSpeakerMood('excited');
  };

  const handleTabChange = (tab: 'levels' | 'library') => {
    sounds.playClick();
    setActiveTab(tab);
    if (tab === 'levels') {
      setSelectedLevel(null);
      setSpeakerSpeech('欢迎来到魔法连线世界！今天我们要征服哪一个单元呢？');
      setSpeakerMood('happy');
    } else {
      setSpeakerSpeech('这里是魔法单词本。点击每一张卡片，都可以听到正确英语的发音和拼读，快来当个小小配音家吧！');
      setSpeakerMood('thinking');
    }
  };

  // Fun helper to reset all local progress
  const handleResetAllProgress = () => {
    if (window.confirm('确定要清除你辛苦赢得的所有金牌和星星，重新开始魔法国度之旅吗？')) {
      sounds.playClick();
      saveStats(initialStats);
      setSelectedLevel(null);
      setSpeakerSpeech('魔法盒已经重置！一切从零开始，让我们携手再创辉煌！🐻');
      setSpeakerMood('happy');
    }
  };

  return (
    <div className="min-h-screen bg-amber-50/20 text-stone-800 font-sans pb-12 flex flex-col selection:bg-amber-200">
      
      {/* Decorative top rainbow ribbon */}
      <div className="h-2 w-full bg-gradient-to-r from-red-400 via-amber-400 to-emerald-400"></div>

      {/* Primary Toolbar/Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-4 border-stone-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Panel */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-amber-400 to-orange-400 text-white rounded-2xl shadow-md flex items-center justify-center">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-black text-amber-900 flex items-center gap-1 leading-none font-sans">
                PEP 三下英语连线游戏 🎯
              </h1>
              <span className="text-[10px] font-extrabold tracking-widest text-orange-500 uppercase">
                卡通图标配对单词 • 快乐学习
              </span>
            </div>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex items-center gap-2 bg-stone-100 p-1.5 rounded-full border border-stone-200">
            <button
              onClick={() => handleTabChange('levels')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-black text-sm transition-all duration-150 ${
                activeTab === 'levels'
                  ? 'bg-amber-400 text-white shadow-md'
                  : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'
              }`}
            >
              <Gamepad2 className="w-4 h-4" /> 关卡匹配
            </button>
            <button
              onClick={() => handleTabChange('library')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-black text-sm transition-all duration-150 ${
                activeTab === 'library'
                  ? 'bg-amber-400 text-white shadow-md'
                  : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'
              }`}
            >
              <BookOpen className="w-4 h-4" /> 魔法单词本
            </button>
          </div>

          {/* User Score/Settings Quick Link */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-2xl">
              <Trophy className="w-4 h-4 text-amber-600 fill-amber-300" />
              <span className="text-xs font-black text-amber-800 font-mono">
                {stats.totalScore} 分
              </span>
              <span className="text-stone-300">|</span>
              <Star className="w-4 h-4 text-amber-500 fill-amber-300" />
              <span className="text-xs font-black text-stone-600 font-mono">
                {(Object.values(stats.stars) as number[]).reduce((a, b) => a + b, 0)} 颗星
              </span>
            </div>

            <button
              onClick={handleResetAllProgress}
              className="text-[10px] font-bold text-stone-400 hover:text-red-500 transition-colors"
              title="重置学习数据"
            >
              重置数据 ⚙️
            </button>
          </div>

        </div>
      </header>

      {/* Main Body View Content wrapper */}
      <main className="max-w-6xl mx-auto px-4 mt-6 flex-1 w-full flex flex-col gap-6">
        <AnimatePresence mode="wait">
          {selectedLevel ? (
            // --- ACTIVE PLAYING GAME SCREEN ---
            <motion.div
              key="match-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MatchCanvas
                level={selectedLevel}
                onBack={() => {
                  sounds.playClick();
                  setSelectedLevel(null);
                  setSpeakerSpeech('欢迎回来！准备好解锁下一个奇妙关卡了吗？');
                  setSpeakerMood('happy');
                }}
                onLevelComplete={handleLevelComplete}
              />
            </motion.div>
          ) : activeTab === 'levels' ? (
            // --- UNIT/LEVEL SELECTION VIEW ---
            <motion.div
              key="unit-selector"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <UnitSelector
                stats={stats}
                onSelectLevel={selectLevelHandler}
              />

              {/* Welcoming companion guide on level home screen */}
              <CharacterGuide
                speaker="zip"
                text={speakerSpeech}
                mood={speakerMood}
              />
            </motion.div>
          ) : (
            // --- WORD DICTIONARY LIBRARY SCREEN ---
            <motion.div
              key="word-library"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <WordLibrary />

              {/* Character speech bubble */}
              <CharacterGuide
                speaker="zip"
                text={speakerSpeech}
                mood={speakerMood}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loving Footer credit */}
      <footer className="max-w-6xl mx-auto px-4 mt-12 text-center text-stone-400 text-xs border-t border-stone-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          人教版 PEP 小学英语三年级下册课本辅助游戏软件
        </div>
        <div>
          由 Zoom 🐻 与 Zip 🐿️ 倾情陪伴制作
        </div>
      </footer>
    </div>
  );
}
