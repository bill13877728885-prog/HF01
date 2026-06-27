/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameLevel, VocabularyItem, MatchPair } from '../types';
import { Illustration } from './Illustration';
import { sounds } from './SoundEngine';
import { CharacterGuide } from './CharacterGuide';
import { Volume2, RefreshCw, ArrowLeft, Star, Award, Zap, HelpCircle } from 'lucide-react';

interface MatchCanvasProps {
  level: GameLevel;
  onBack: () => void;
  onLevelComplete: (levelId: string, stars: number, score: number) => void;
}

interface AnchorPoint {
  id: string;
  x: number;
  y: number;
}

export const MatchCanvas: React.FC<MatchCanvasProps> = ({ level, onBack, onLevelComplete }) => {
  // Game State
  const [leftItems, setLeftItems] = useState<VocabularyItem[]>([]);
  const [rightItems, setRightItems] = useState<VocabularyItem[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matches, setMatches] = useState<MatchPair[]>([]); // list of locked matches
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  const [guideSpeech, setGuideSpeech] = useState<string>('');
  const [guideMood, setGuideMood] = useState<'happy' | 'excited' | 'thinking' | 'cheering' | 'idle'>('happy');
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<string | null>(null); // item ID to hint

  // Layout coordinate tracking refs
  const containerRef = useRef<HTMLDivElement>(null);
  const leftAnchorsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const rightAnchorsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const [anchorCoords, setAnchorCoords] = useState<{
    left: Record<string, AnchorPoint>;
    right: Record<string, AnchorPoint>;
  }>({ left: {}, right: {} });

  // Shuffles items on start
  useEffect(() => {
    // Shuffle left items (illustrations)
    const shuffledLeft = [...level.items].sort(() => Math.random() - 0.5);
    // Shuffle right items (English words)
    const shuffledRight = [...level.items].sort(() => Math.random() - 0.5);

    setLeftItems(shuffledLeft);
    setRightItems(shuffledRight);
    setMatches([]);
    setMistakeCount(0);
    setSelectedLeft(null);
    setSelectedRight(null);
    setShowCelebration(false);

    // Welcome speech
    setGuideSpeech(`欢迎来到 ${level.levelTitle}！请用你的魔法手指，把左边的图片和右边正确的英文单词连起来吧！`);
    setGuideMood('happy');
  }, [level]);

  // Recalculates anchor points dynamically on resize/scroll/render
  const updateAnchorPositions = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();

    const leftCoords: Record<string, AnchorPoint> = {};
    const rightCoords: Record<string, AnchorPoint> = {};

    (Object.entries(leftAnchorsRef.current) as [string, HTMLDivElement | null][]).forEach(([id, element]) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        leftCoords[id] = {
          id,
          x: rect.left + rect.width / 2 - containerRect.left,
          y: rect.top + rect.height / 2 - containerRect.top
        };
      }
    });

    (Object.entries(rightAnchorsRef.current) as [string, HTMLDivElement | null][]).forEach(([id, element]) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        rightCoords[id] = {
          id,
          x: rect.left + rect.width / 2 - containerRect.left,
          y: rect.top + rect.height / 2 - containerRect.top
        };
      }
    });

    setAnchorCoords({ left: leftCoords, right: rightCoords });
  };

  useEffect(() => {
    // Wait for elements to layout, then update anchor points
    const timer = setTimeout(() => {
      updateAnchorPositions();
    }, 400);

    window.addEventListener('resize', updateAnchorPositions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateAnchorPositions);
    };
  }, [leftItems, rightItems, matches]);

  // Handle line creation when both sides are selected
  useEffect(() => {
    if (selectedLeft && selectedRight) {
      // Check if they match correctly
      const leftItem = level.items.find(i => i.id === selectedLeft);
      const rightItem = level.items.find(i => i.id === selectedRight);

      if (leftItem && rightItem && leftItem.id === rightItem.id) {
        // --- CORRECT MATCH ---
        const newMatch: MatchPair = {
          id: `match_${leftItem.id}`,
          leftId: selectedLeft,
          rightId: selectedRight,
          color: leftItem.color,
          isCorrect: true
        };

        sounds.playMatchSuccess();
        sounds.speak(leftItem.word); // say the word upon correct match
        setMatches(prev => [...prev, newMatch]);

        // Clear selections
        setSelectedLeft(null);
        setSelectedRight(null);

        // Praise speech
        const praises = [
          '太棒啦！你真是个天才！👏',
          '厉害！拼写完全正确哦！✨',
          '哇！Zoom说你今天表现超级棒！🐻',
          '找对啦！我们继续加油！🚀'
        ];
        setGuideSpeech(praises[Math.floor(Math.random() * praises.length)]);
        setGuideMood('cheering');
      } else {
        // --- INCORRECT MATCH ---
        sounds.playMatchFailure();
        setMistakeCount(prev => prev + 1);

        // Temporary mistake shake and reset selection
        const encouragingWords = [
          '哎呀，它们好像不是好朋友哦，再试一次！',
          '没关系，再仔细看看，你可以的！💪',
          '差一点点就对啦，换一个单词试试吧！',
          '别灰心！Zoom相信你下一条一定能连对！🐻'
        ];
        setGuideSpeech(encouragingWords[Math.floor(Math.random() * encouragingWords.length)]);
        setGuideMood('thinking');

        // Shaking / warning selection resets after brief delay
        const timer = setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [selectedLeft, selectedRight, level]);

  // Check level completion
  useEffect(() => {
    if (matches.length === level.items.length && level.items.length > 0 && !showCelebration) {
      sounds.playLevelCompleted();
      setShowCelebration(true);

      // Determine Star Rating
      let starResult = 3;
      if (mistakeCount >= 4) starResult = 1;
      else if (mistakeCount >= 2) starResult = 2;

      setGuideSpeech(`太厉害了！你全连对啦！获得了 ${starResult} 颗星星！✨ 继续加油学习吧！`);
      setGuideMood('excited');

      // Trigger completion callback after celebration
      const scoreGained = starResult * 100 - mistakeCount * 10;
      onLevelComplete(level.id, starResult, Math.max(scoreGained, 50));
    }
  }, [matches, level, mistakeCount, showCelebration]);

  // Handle Left node selection
  const handleSelectLeft = (itemId: string) => {
    // Prevent selecting already matched item
    if (matches.some(m => m.leftId === itemId)) return;

    sounds.playClick();
    setSelectedLeft(itemId);
  };

  // Handle Right node selection
  const handleSelectRight = (item: VocabularyItem) => {
    // Prevent selecting already matched item
    if (matches.some(m => m.rightId === item.id)) return;

    sounds.playClick();
    sounds.speak(item.word); // Speak the word on click
    setSelectedRight(item.id);
  };

  // Sound play helper
  const handlePlayAudio = (e: React.MouseEvent, word: string) => {
    e.stopPropagation();
    sounds.speak(word);
  };

  // Reveal a helpful hint
  const triggerHint = () => {
    // Find first unmatched item
    const unmatchedItem = level.items.find(item => !matches.some(m => m.leftId === item.id));
    if (unmatchedItem) {
      sounds.playClick();
      setShowHint(unmatchedItem.id);
      setGuideSpeech(`悄悄告诉你哦：看，那个闪烁的【${unmatchedItem.translation}】应该连到【${unmatchedItem.word}】上面去。`);
      setGuideMood('thinking');

      setTimeout(() => {
        setShowHint(null);
      }, 3000);
    }
  };

  // Reset Level
  const resetLevel = () => {
    sounds.playClick();
    const shuffledLeft = [...level.items].sort(() => Math.random() - 0.5);
    const shuffledRight = [...level.items].sort(() => Math.random() - 0.5);
    setLeftItems(shuffledLeft);
    setRightItems(shuffledRight);
    setMatches([]);
    setMistakeCount(0);
    setSelectedLeft(null);
    setSelectedRight(null);
    setShowCelebration(false);
    setGuideSpeech('关卡已重置，让我们重新开始挑战吧！🎒');
    setGuideMood('happy');
  };

  // Stars score evaluation helper
  const getCurrentStars = () => {
    if (mistakeCount >= 4) return 1;
    if (mistakeCount >= 2) return 2;
    return 3;
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Navigation & Score Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-5 py-4 rounded-3xl shadow-sm border-4 border-amber-100">
        <button
          onClick={() => {
            sounds.playClick();
            onBack();
          }}
          className="flex items-center gap-2 font-black text-stone-600 hover:text-amber-600 transition-colors py-1 px-4 rounded-full bg-stone-50 border border-stone-100 hover:bg-amber-100/30"
        >
          <ArrowLeft className="w-4 h-4" /> 返回选关
        </button>

        {/* Level Title */}
        <div className="text-center">
          <h2 className="text-lg md:text-xl font-black text-stone-800 font-sans leading-tight">
            {level.unitTitle}
          </h2>
          <span className="text-xs font-bold text-amber-500">{level.levelTitle}</span>
        </div>

        {/* Live Level Stats */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200">
            {[1, 2, 3].map(starIdx => (
              <Star
                key={starIdx}
                className={`w-5 h-5 ${
                  starIdx <= getCurrentStars() ? 'text-amber-400 fill-amber-300' : 'text-stone-200'
                }`}
              />
            ))}
          </div>

          <div className="text-xs font-bold text-stone-500 bg-stone-100 px-3 py-2 rounded-2xl">
            失误次数: <span className="text-red-500 font-extrabold">{mistakeCount}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Matching Board */}
      <div
        ref={containerRef}
        className="relative w-full bg-amber-50/50 rounded-3xl border-4 border-amber-200/50 p-6 md:p-8 overflow-hidden"
      >
        {/* Connection SVGs Canvas (Absolute layered lines behind card items) */}
        <svg className="absolute inset-0 pointer-events-none w-full h-full z-10">
          {/* Established Correct Lines */}
          {matches.map(match => {
            const leftCoord = anchorCoords.left[match.leftId];
            const rightCoord = anchorCoords.right[match.rightId];
            if (!leftCoord || !rightCoord) return null;

            return (
              <g key={match.id}>
                {/* Outer Glow Line */}
                <path
                  d={`M ${leftCoord.x} ${leftCoord.y} C ${(leftCoord.x + rightCoord.x) / 2} ${leftCoord.y}, ${(leftCoord.x + rightCoord.x) / 2} ${rightCoord.y}, ${rightCoord.x} ${rightCoord.y}`}
                  fill="none"
                  stroke={match.color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.3"
                  className="animate-pulse"
                />
                {/* Core Line */}
                <path
                  d={`M ${leftCoord.x} ${leftCoord.y} C ${(leftCoord.x + rightCoord.x) / 2} ${leftCoord.y}, ${(leftCoord.x + rightCoord.x) / 2} ${rightCoord.y}, ${rightCoord.x} ${rightCoord.y}`}
                  fill="none"
                  stroke={match.color}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Tiny success sparkles */}
                <circle cx={leftCoord.x} cy={leftCoord.y} r="5" fill="#FFFFFF" stroke={match.color} strokeWidth="2" />
                <circle cx={rightCoord.x} cy={rightCoord.y} r="5" fill="#FFFFFF" stroke={match.color} strokeWidth="2" />
              </g>
            );
          })}

          {/* Active / Temporary Dragging Line from Left selection to Mouse or towards right */}
          {selectedLeft && (
            <AnimatePresence>
              {(Object.entries(anchorCoords.right) as [string, AnchorPoint][]).map(([rId, rCoord]) => {
                const lCoord = anchorCoords.left[selectedLeft];
                if (!lCoord) return null;

                // If currently matching or selectedRight matches this right node
                if (selectedRight === rId) {
                  return (
                    <motion.path
                      key={`temp_${rId}`}
                      initial={{ strokeDasharray: "5, 5", strokeDashoffset: 10 }}
                      animate={{ strokeDashoffset: 0 }}
                      d={`M ${lCoord.x} ${lCoord.y} C ${(lCoord.x + rCoord.x) / 2} ${lCoord.y}, ${(lCoord.x + rCoord.x) / 2} ${rCoord.y}, ${rCoord.x} ${rCoord.y}`}
                      fill="none"
                      stroke="#10AC84"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  );
                }
                return null;
              })}
            </AnimatePresence>
          )}

          {/* Faint Hint Overlay lines */}
          {showHint && (() => {
            const lCoord = anchorCoords.left[showHint];
            const rCoord = anchorCoords.right[showHint];
            if (lCoord && rCoord) {
              return (
                <path
                  d={`M ${lCoord.x} ${lCoord.y} C ${(lCoord.x + rCoord.x) / 2} ${lCoord.y}, ${(lCoord.x + rCoord.x) / 2} ${rCoord.y}, ${rCoord.x} ${rCoord.y}`}
                  fill="none"
                  stroke="#FFC312"
                  strokeWidth="4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="animate-pulse"
                />
              );
            }
            return null;
          })()}
        </svg>

        {/* Column Layout of Cards */}
        <div className="grid grid-cols-2 gap-12 sm:gap-24 relative z-20">
          {/* --- LEFT COLUMN: Cartoon Illustrations --- */}
          <div className="flex flex-col gap-6">
            <div className="text-center font-black text-stone-500 text-xs tracking-wider uppercase bg-stone-100 rounded-full py-1">
              🎨 连线图片
            </div>

            {leftItems.map(item => {
              const isMatched = matches.some(m => m.leftId === item.id);
              const isSelected = selectedLeft === item.id;
              const isHinted = showHint === item.id;

              return (
                <motion.div
                  key={`left_${item.id}`}
                  whileHover={!isMatched ? { scale: 1.03, x: 4 } : {}}
                  whileTap={!isMatched ? { scale: 0.97 } : {}}
                  onClick={() => handleSelectLeft(item.id)}
                  className={`relative p-3 bg-white rounded-2xl border-4 transition-all duration-150 flex items-center gap-4 cursor-pointer select-none ${
                    isMatched
                      ? 'border-emerald-300 opacity-60 shadow-none'
                      : isSelected
                      ? 'border-amber-400 bg-amber-50/50 shadow-md ring-4 ring-amber-200'
                      : isHinted
                      ? 'border-yellow-400 animate-bounce'
                      : 'border-slate-100 hover:border-amber-200 shadow-sm'
                  }`}
                >
                  {/* Cartoon illustration graphic wrapper */}
                  <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center bg-stone-50 rounded-xl">
                    {item.illustrationType === 'number' ? (
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-black text-white shadow-inner font-sans"
                        style={{
                          backgroundColor: item.color,
                          boxShadow: `0 3px 0 ${item.color}dd, inset 0 2px 4px rgba(255,255,255,0.4)`
                        }}
                      >
                        {item.illustrationKey}
                      </div>
                    ) : (
                      <Illustration name={item.illustrationKey} className="w-12 h-12" color={item.color} />
                    )}
                  </div>

                  {/* Chinese translation text helpful hint for learning */}
                  <div className="flex-1">
                    <span className="text-xs font-black text-stone-400 uppercase tracking-widest block">中文</span>
                    <span className="text-sm md:text-base font-extrabold text-stone-800">{item.translation}</span>
                  </div>

                  {/* Connect Anchor Dot (Right-edge of left column card) */}
                  <div
                    ref={el => { leftAnchorsRef.current[item.id] = el; }}
                    className={`absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-3 flex items-center justify-center transition-all ${
                      isMatched
                        ? 'bg-emerald-500 border-emerald-200'
                        : isSelected
                        ? 'bg-amber-400 border-amber-200 scale-125 animate-ping'
                        : 'bg-white border-stone-200 group-hover:border-amber-400'
                    }`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-stone-300" style={{ backgroundColor: isSelected ? '#F5B041' : isMatched ? '#FFFFFF' : '#CBD5E1' }}></div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* --- RIGHT COLUMN: English Words --- */}
          <div className="flex flex-col gap-6">
            <div className="text-center font-black text-stone-500 text-xs tracking-wider uppercase bg-stone-100 rounded-full py-1">
              📝 连线单词
            </div>

            {rightItems.map(item => {
              const isMatched = matches.some(m => m.rightId === item.id);
              const isSelected = selectedRight === item.id;
              const isHinted = showHint === item.id;

              return (
                <motion.div
                  key={`right_${item.id}`}
                  whileHover={!isMatched ? { scale: 1.03, x: -4 } : {}}
                  whileTap={!isMatched ? { scale: 0.97 } : {}}
                  onClick={() => handleSelectRight(item)}
                  className={`relative p-3 bg-white rounded-2xl border-4 transition-all duration-150 flex items-center justify-between gap-2 cursor-pointer select-none ${
                    isMatched
                      ? 'border-emerald-300 opacity-60 shadow-none'
                      : isSelected
                      ? 'border-amber-400 bg-amber-50/50 shadow-md ring-4 ring-amber-200'
                      : isHinted
                      ? 'border-yellow-400 animate-bounce'
                      : 'border-slate-100 hover:border-amber-200 shadow-sm'
                  }`}
                >
                  {/* Connect Anchor Dot (Left-edge of right column card) */}
                  <div
                    ref={el => { rightAnchorsRef.current[item.id] = el; }}
                    className={`absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-3 flex items-center justify-center transition-all ${
                      isMatched
                        ? 'bg-emerald-500 border-emerald-200'
                        : isSelected
                        ? 'bg-amber-400 border-amber-200 scale-125 animate-ping'
                        : 'bg-white border-stone-200 group-hover:border-amber-400'
                    }`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-stone-300" style={{ backgroundColor: isSelected ? '#F5B041' : isMatched ? '#FFFFFF' : '#CBD5E1' }}></div>
                  </div>

                  {/* English Word Text */}
                  <div className="flex-1 pl-4">
                    <span className="text-lg md:text-xl font-black text-stone-800 tracking-wide">{item.word}</span>
                    {item.phonetic && (
                      <span className="text-[10px] text-stone-400 font-mono block leading-none mt-0.5">{item.phonetic}</span>
                    )}
                  </div>

                  {/* Listen Pronounce Sound Button */}
                  <button
                    onClick={(e) => handlePlayAudio(e, item.word)}
                    className="p-2 bg-stone-50 hover:bg-amber-100 rounded-xl transition-all duration-150 text-stone-400 hover:text-amber-600"
                    title="听发音"
                  >
                    <Volume2 className="w-4.5 h-4.5" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Control Utility bar */}
      <div className="flex items-center justify-between gap-4">
        {/* Help hints and utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={triggerHint}
            disabled={matches.length === level.items.length}
            className="flex items-center gap-1.5 font-bold text-xs bg-amber-400 text-white py-2 px-4 rounded-full shadow-sm hover:bg-amber-500 transition-colors disabled:opacity-50"
          >
            <HelpCircle className="w-4 h-4" /> 召唤魔法提示 🪄
          </button>

          <button
            onClick={resetLevel}
            className="flex items-center gap-1.5 font-bold text-xs bg-stone-100 hover:bg-stone-200 text-stone-600 py-2 px-4 rounded-full shadow-sm transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> 重新开始 🔄
          </button>
        </div>

        <div className="text-xs font-bold text-stone-400 flex items-center gap-1 bg-stone-50 py-2 px-4 rounded-full border border-stone-100">
          <Zap className="w-3.5 h-3.5 text-amber-500" /> 点击左边卡通图片，再点击右边单词即可连线！
        </div>
      </div>

      {/* Guide companion Zoom the Bear speech bubbles */}
      <CharacterGuide
        speaker="zoom"
        text={guideSpeech}
        mood={guideMood}
        className="mt-4"
      />

      {/* Level Completed Splendid Overlays */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white rounded-3xl border-8 border-amber-300 p-8 max-w-md w-full text-center shadow-2xl relative"
            >
              {/* Confetti element */}
              <div className="text-6xl mb-2 animate-bounce">🎉🏆🌟</div>

              <h2 className="text-3xl font-black text-amber-900 font-sans tracking-tight">
                完美连线！
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                你成功通关了「{level.levelTitle}」
              </p>

              {/* Stars animation */}
              <div className="flex items-center justify-center gap-2 my-6">
                {[1, 2, 3].map(starIdx => (
                  <motion.div
                    key={starIdx}
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2 + starIdx * 0.15, type: 'spring' }}
                  >
                    <Star
                      className={`w-12 h-12 ${
                        starIdx <= getCurrentStars()
                          ? 'text-amber-400 fill-amber-300 drop-shadow-md'
                          : 'text-stone-100'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Stats and stars score summary */}
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 mb-6 space-y-1">
                <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                  本关战绩
                </div>
                <div className="text-lg font-black text-stone-800 font-mono">
                  得分 +{Math.max(getCurrentStars() * 100 - mistakeCount * 10, 50)} 分
                </div>
                <div className="text-xs text-stone-400">
                  总失误数: <span className="text-red-500 font-bold">{mistakeCount}</span> 次
                </div>
              </div>

              {/* Bottom control trigger button */}
              <button
                onClick={() => {
                  sounds.playClick();
                  onBack();
                }}
                className="w-full py-3 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 hover:from-amber-500 hover:to-rose-500 text-white font-black rounded-2xl shadow-lg border-b-4 border-amber-600/70 text-lg flex items-center justify-center gap-2 transition-all duration-150"
              >
                <Award className="w-5 h-5 fill-current" /> 回去挑选新关卡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
