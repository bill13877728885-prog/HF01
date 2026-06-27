/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { GAME_LEVELS } from '../data/vocabulary';
import { GameLevel, StudentStats } from '../types';
import { Trophy, Star, Play, Sparkles, BookOpen } from 'lucide-react';
import { sounds } from './SoundEngine';

interface UnitSelectorProps {
  stats: StudentStats;
  onSelectLevel: (level: GameLevel) => void;
}

export const UnitSelector: React.FC<UnitSelectorProps> = ({ stats, onSelectLevel }) => {
  // Let's group the levels by unitId (1 to 6) so they are tidy and beautifully presented
  const unitGroups = [
    {
      id: 1,
      title: 'Unit 1: Welcome back to school!',
      subtitle: '欢迎回到学校！🏫',
      description: '学习关于国家和学校称呼的英文单词。',
      color: 'bg-emerald-500 hover:bg-emerald-600 border-emerald-600',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: '🏫',
      levels: GAME_LEVELS.filter(l => l.unitId === 1)
    },
    {
      id: 2,
      title: 'Unit 2: My family',
      subtitle: '我的快乐温馨家庭 👨‍👩‍👦',
      description: '学会向他人介绍自己的爸爸、妈妈、兄弟姐妹！',
      color: 'bg-pink-500 hover:bg-pink-600 border-pink-600',
      badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
      icon: '🏠',
      levels: GAME_LEVELS.filter(l => l.unitId === 2)
    },
    {
      id: 3,
      title: 'Unit 3: At the zoo',
      subtitle: '疯狂奇妙动物园 🦒',
      description: '大象、长颈鹿、胖、瘦、高、矮，超多有趣的形容词配对！',
      color: 'bg-amber-500 hover:bg-amber-600 border-amber-600',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: '🦁',
      levels: GAME_LEVELS.filter(l => l.unitId === 3)
    },
    {
      id: 4,
      title: 'Unit 4: Where is my car?',
      subtitle: '我的玩具小车在哪里？ 🚗',
      description: '寻找课桌、椅子、小汽车、小船以及方位词！',
      color: 'bg-sky-500 hover:bg-sky-600 border-sky-600',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
      icon: '🛹',
      levels: GAME_LEVELS.filter(l => l.unitId === 4)
    },
    {
      id: 5,
      title: 'Unit 5: Do you like pears?',
      subtitle: '你喜欢吃香甜的梨吗？ 🍐',
      description: '苹果、香蕉、大西瓜，学会各种美味水果的英语！',
      color: 'bg-lime-500 hover:bg-lime-600 border-lime-600',
      badgeColor: 'bg-lime-100 text-lime-800 border-lime-200',
      icon: '🍉',
      levels: GAME_LEVELS.filter(l => l.unitId === 5)
    },
    {
      id: 6,
      title: 'Unit 6: How many?',
      subtitle: '数一数，有多少？ 🎈',
      description: '挑战 11 到 20 的英文数字大派对！',
      color: 'bg-indigo-500 hover:bg-indigo-600 border-indigo-600',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      icon: '🎯',
      levels: GAME_LEVELS.filter(l => l.unitId === 6)
    }
  ];

  return (
    <div className="w-full space-y-8">
      {/* Welcome & Dashboard Panel */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 p-6 md:p-8 rounded-3xl text-white shadow-xl relative overflow-hidden border-4 border-white">
        {/* Playful background blobs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-8 -left-8 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="bg-white/20 text-white font-black text-xs px-3 py-1 rounded-full uppercase tracking-widest border border-white/20 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 小学三年级下册人教版 PEP 英语
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold font-sans tracking-tight">
              卡通英语连线魔法书 ✨
            </h1>
            <p className="text-sm md:text-base text-white/90 max-w-xl font-medium">
              小朋友们好！我是 Zoom Bear。快来选择一个单元，绘制五彩斑斓的魔法线，匹配卡通图案和正确的英文单词，赢取满星皇冠吧！
            </p>
          </div>

          {/* User Score Card */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25 flex items-center gap-4 text-white flex-shrink-0 min-w-48 shadow-lg">
            <div className="p-3 bg-amber-300 rounded-2xl shadow-inner">
              <Trophy className="w-8 h-8 text-amber-700 fill-amber-400" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-black tracking-widest text-white/80">魔法王国的成就</div>
              <div className="text-2xl font-black font-mono">{stats.totalScore} 分</div>
              <div className="text-xs font-bold text-white/90 mt-0.5 flex items-center gap-1">
                ⭐ 已获 {(Object.values(stats.stars) as number[]).reduce((a, b) => a + b, 0)} 颗星星
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Units */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {unitGroups.map((group) => {
          return (
            <motion.div
              key={group.id}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl border-4 border-stone-100 shadow-md p-5 flex flex-col justify-between"
            >
              {/* Unit Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${group.badgeColor}`}>
                    Unit {group.id}
                  </span>
                  <div className="text-3xl select-none">{group.icon}</div>
                </div>

                <h3 className="text-lg md:text-xl font-extrabold text-stone-800 font-sans tracking-tight leading-snug">
                  {group.subtitle}
                </h3>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Levels contained in Unit */}
              <div className="space-y-3 mt-6">
                {group.levels.map((level) => {
                  const starsCount = stats.stars[level.id] || 0;
                  const isCompleted = stats.completedLevels.includes(level.id);

                  return (
                    <div
                      key={level.id}
                      className="p-3 bg-stone-50 rounded-2xl hover:bg-amber-50/50 border-2 border-stone-100/60 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        {/* Play Icon Badge */}
                        <div className="w-10 h-10 rounded-xl bg-amber-100/70 border border-amber-200/50 flex items-center justify-center text-amber-600 flex-shrink-0">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs md:text-sm font-extrabold text-stone-700">
                            {level.levelTitle}
                          </h4>
                          {/* Star representations */}
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {[1, 2, 3].map((sIndex) => (
                              <Star
                                key={sIndex}
                                className={`w-3.5 h-3.5 ${
                                  sIndex <= starsCount
                                    ? 'text-amber-400 fill-amber-300'
                                    : 'text-stone-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          sounds.playClick();
                          onSelectLevel(level);
                        }}
                        className={`px-4 py-1.5 rounded-full font-black text-xs md:text-sm flex items-center gap-1 shadow-sm transition-all duration-150 ${
                          isCompleted
                            ? 'bg-amber-400 text-white hover:bg-amber-500'
                            : 'bg-emerald-500 text-white hover:bg-emerald-600'
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        {isCompleted ? '再玩一次' : '出发匹配'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
