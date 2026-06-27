/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { VocabularyItem } from '../types';
import { Illustration } from './Illustration';
import { sounds } from './SoundEngine';
import { Volume2, Search, BookOpen, Star, RefreshCw } from 'lucide-react';

export const WordLibrary: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<number>(0); // 0 means all units
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const handleSpeak = (word: string) => {
    sounds.speak(word);
  };

  const handleCardClick = (item: VocabularyItem) => {
    handleSpeak(item.word);
    setActiveCardId(item.id === activeCardId ? null : item.id);
  };

  const filteredVocabulary = ALL_VOCABULARY.filter((item) => {
    const matchesUnit = selectedUnit === 0 || item.unit === selectedUnit;
    const matchesSearch =
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translation.includes(searchQuery);
    return matchesUnit && matchesSearch;
  });

  const units = [
    { id: 0, label: '全部单词' },
    { id: 1, label: 'Unit 1: Back to School' },
    { id: 2, label: 'Unit 2: My Family' },
    { id: 3, label: 'Unit 3: At the Zoo' },
    { id: 4, label: 'Unit 4: Where is my car?' },
    { id: 5, label: 'Unit 5: Do you like pears?' },
    { id: 6, label: 'Unit 6: How many?' },
  ];

  return (
    <div className="w-full bg-amber-50/40 p-4 md:p-6 rounded-3xl border-4 border-amber-200/60 shadow-inner">
      <div className="max-w-6xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-400 rounded-2xl text-white shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-amber-900 font-sans">我的 PEP 魔法单词本 📕</h2>
              <p className="text-xs md:text-sm text-amber-700/80 mt-0.5">
                三年级下册课本全词汇，点击卡片可以听到纯正的发音哦！
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              placeholder="搜索单词或中文..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-2 bg-white rounded-full border-3 border-amber-300 focus:outline-none focus:border-amber-500 font-sans text-stone-700 font-medium placeholder-stone-400 shadow-sm"
            />
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-stone-400" />
          </div>
        </div>

        {/* Unit Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-amber-300 scrollbar-track-transparent">
          {units.map((unit) => (
            <button
              key={unit.id}
              onClick={() => {
                sounds.playClick();
                setSelectedUnit(unit.id);
              }}
              className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 shadow-sm ${
                selectedUnit === unit.id
                  ? 'bg-amber-400 text-white scale-105 border-b-4 border-amber-600'
                  : 'bg-white text-stone-600 border-2 border-stone-100 hover:bg-amber-100/50'
              }`}
            >
              {unit.label}
            </button>
          ))}
        </div>

        {/* Word Grid */}
        {filteredVocabulary.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredVocabulary.map((item, index) => {
                const isActive = activeCardId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: Math.min(index * 0.03, 0.5) }}
                    onClick={() => handleCardClick(item)}
                    className="cursor-pointer relative group"
                  >
                    <motion.div
                      whileHover={{ y: -6, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className={`h-48 rounded-2xl border-4 p-3 bg-white flex flex-col items-center justify-between text-center transition-all shadow-md overflow-hidden ${
                        isActive
                          ? 'border-amber-400 bg-amber-50 shadow-lg scale-105 ring-4 ring-amber-200'
                          : 'border-slate-100 hover:border-amber-200 hover:shadow-lg'
                      }`}
                      style={{ borderTopColor: item.color }}
                    >
                      {/* Top Ribbon Unit Identifier */}
                      <span className="absolute top-1 left-2 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-stone-100 text-stone-500">
                        U{item.unit}
                      </span>

                      {/* Sparkle icon when active */}
                      {isActive && (
                        <div className="absolute top-1.5 right-2 text-amber-500 animate-spin-slow">
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </div>
                      )}

                      {/* Custom Illustration or Number Bubble */}
                      <div className="w-16 h-16 flex items-center justify-center mt-2">
                        {item.illustrationType === 'number' ? (
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black text-white shadow-inner select-none font-sans"
                            style={{
                              backgroundColor: item.color,
                              boxShadow: `0 4px 0 ${item.color}dd, inset 0 2px 4px rgba(255,255,255,0.4)`
                            }}
                          >
                            {item.illustrationKey}
                          </div>
                        ) : (
                          <Illustration name={item.illustrationKey} className="w-14 h-14" color={item.color} />
                        )}
                      </div>

                      {/* Word Meta */}
                      <div className="w-full select-none">
                        <div className="font-extrabold text-stone-800 text-base tracking-wide flex items-center justify-center gap-1">
                          {item.word}
                          <Volume2 className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-500 transition-colors" />
                        </div>
                        {item.phonetic && (
                          <div className="text-[10px] text-stone-400 font-mono tracking-tight font-medium">
                            {item.phonetic}
                          </div>
                        )}
                        <div className="text-xs md:text-sm font-bold text-amber-700/95 mt-1 border-t border-dashed border-stone-100 pt-1">
                          {item.translation}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-stone-200 mt-4">
            <div className="text-4xl">🧐</div>
            <h3 className="text-lg font-bold text-stone-700 mt-2">没有找到这个单词</h3>
            <p className="text-sm text-stone-400">试试搜索别的吧，比如 "China" 或 "西瓜"</p>
          </div>
        )}
      </div>
    </div>
  );
};
