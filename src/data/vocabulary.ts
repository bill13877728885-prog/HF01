/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VocabularyItem, GameLevel } from '../types';

export const ALL_VOCABULARY: VocabularyItem[] = [
  // --- UNIT 1: Welcome back to school! ---
  {
    id: 'u1_china',
    word: 'China',
    translation: '中国',
    phonetic: '/ˈtʃaɪnə/',
    unit: 1,
    category: 'countries',
    illustrationType: 'svg',
    illustrationKey: 'china',
    color: '#FF4D4D' // Red
  },
  {
    id: 'u1_canada',
    word: 'Canada',
    translation: '加拿大',
    phonetic: '/ˈkænədə/',
    unit: 1,
    category: 'countries',
    illustrationType: 'svg',
    illustrationKey: 'canada',
    color: '#FF6B81' // Maple pink/red
  },
  {
    id: 'u1_usa',
    word: 'USA',
    translation: '美国',
    phonetic: '/ˌjuːesˈeɪ/',
    unit: 1,
    category: 'countries',
    illustrationType: 'svg',
    illustrationKey: 'usa',
    color: '#3867D6' // Deep blue
  },
  {
    id: 'u1_uk',
    word: 'UK',
    translation: '英国',
    phonetic: '/ˌjuːˈkeɪ/',
    unit: 1,
    category: 'countries',
    illustrationType: 'svg',
    illustrationKey: 'uk',
    color: '#4B7BEC' // Royal blue
  },
  {
    id: 'u1_teacher',
    word: 'teacher',
    translation: '教师',
    phonetic: '/ˈtiːtʃə(r)/',
    unit: 1,
    category: 'school',
    illustrationType: 'svg',
    illustrationKey: 'teacher',
    color: '#10AC84' // Mint green
  },
  {
    id: 'u1_student',
    word: 'student',
    translation: '学生',
    phonetic: '/ˈstjuːdnt/',
    unit: 1,
    category: 'school',
    illustrationType: 'svg',
    illustrationKey: 'student',
    color: '#FF9F43' // Soft orange
  },
  {
    id: 'u1_boy',
    word: 'boy',
    translation: '男孩',
    phonetic: '/bɔɪ/',
    unit: 1,
    category: 'school',
    illustrationType: 'svg',
    illustrationKey: 'boy',
    color: '#0ABDE3' // Sky blue
  },
  {
    id: 'u1_girl',
    word: 'girl',
    translation: '女孩',
    phonetic: '/ɡɜːl/',
    unit: 1,
    category: 'school',
    illustrationType: 'svg',
    illustrationKey: 'girl',
    color: '#EE5253' // Coral pink
  },

  // --- UNIT 2: My family ---
  {
    id: 'u2_father',
    word: 'father',
    translation: '父亲 (爸爸)',
    phonetic: '/ˈfɑːðə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'father',
    color: '#54A0FF' // Soft cyan
  },
  {
    id: 'u2_mother',
    word: 'mother',
    translation: '母亲 (妈妈)',
    phonetic: '/ˈmʌðə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'mother',
    color: '#FF6B81' // Rose pink
  },
  {
    id: 'u2_brother',
    word: 'brother',
    translation: '兄弟',
    phonetic: '/ˈbrʌðə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'brother',
    color: '#48DBFB' // Ice blue
  },
  {
    id: 'u2_sister',
    word: 'sister',
    translation: '姐妹',
    phonetic: '/ˈsɪstə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'sister',
    color: '#FF9FF3' // Tulip purple
  },
  {
    id: 'u2_grandfather',
    word: 'grandfather',
    translation: '祖父 (爷爷/外公)',
    phonetic: '/ˈɡrænfɑːðə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'grandfather',
    color: '#A55EEA' // Lavender
  },
  {
    id: 'u2_grandmother',
    word: 'grandmother',
    translation: '祖母 (奶奶/外婆)',
    phonetic: '/ˈɡrænmʌðə(r)/',
    unit: 2,
    category: 'family',
    illustrationType: 'svg',
    illustrationKey: 'grandmother',
    color: '#FD9644' // Light orange
  },

  // --- UNIT 3: At the zoo ---
  {
    id: 'u3_tall',
    word: 'tall',
    translation: '高的',
    phonetic: '/tɔːl/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'tall',
    color: '#ECCC68' // Gold
  },
  {
    id: 'u3_short',
    word: 'short',
    translation: '矮的/短的',
    phonetic: '/ʃɔːt/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'short',
    color: '#FFA502' // Orange-yellow
  },
  {
    id: 'u3_fat',
    word: 'fat',
    translation: '胖的',
    phonetic: '/fæt/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'fat',
    color: '#FF6B81' // Peach
  },
  {
    id: 'u3_thin',
    word: 'thin',
    translation: '瘦的',
    phonetic: '/θɪn/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'thin',
    color: '#2ED573' // Green leaf
  },
  {
    id: 'u3_big',
    word: 'big',
    translation: '大的',
    phonetic: '/bɪɡ/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'big',
    color: '#1E90FF' // Ocean blue
  },
  {
    id: 'u3_small',
    word: 'small',
    translation: '小的',
    phonetic: '/smɔːl/',
    unit: 3,
    category: 'adjectives',
    illustrationType: 'svg',
    illustrationKey: 'small',
    color: '#70A1FF' // Slate blue
  },
  {
    id: 'u3_elephant',
    word: 'elephant',
    translation: '大象',
    phonetic: '/ˈelɪfənt/',
    unit: 3,
    category: 'animals',
    illustrationType: 'svg',
    illustrationKey: 'elephant',
    color: '#A4B0BE' // Gray
  },
  {
    id: 'u3_giraffe',
    word: 'giraffe',
    translation: '长颈鹿',
    phonetic: '/dʒəˈrɑːf/',
    unit: 3,
    category: 'animals',
    illustrationType: 'svg',
    illustrationKey: 'giraffe',
    color: '#ECCC68' // Yellow/orange
  },

  // --- UNIT 4: Where is my car? ---
  {
    id: 'u4_desk',
    word: 'desk',
    translation: '书桌',
    phonetic: '/desk/',
    unit: 4,
    category: 'classroom',
    illustrationType: 'svg',
    illustrationKey: 'desk',
    color: '#A29BFE' // Light purple
  },
  {
    id: 'u4_chair',
    word: 'chair',
    translation: '椅子',
    phonetic: '/tʃeə(r)/',
    unit: 4,
    category: 'classroom',
    illustrationType: 'svg',
    illustrationKey: 'chair',
    color: '#FFEAA7' // Sand yellow
  },
  {
    id: 'u4_cap',
    word: 'cap',
    translation: '帽子',
    phonetic: '/kæp/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'cap',
    color: '#81ECEC' // Turquoise
  },
  {
    id: 'u4_ball',
    word: 'ball',
    translation: '球',
    phonetic: '/bɔːl/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'ball',
    color: '#D63031' // Red ball
  },
  {
    id: 'u4_car',
    word: 'car',
    translation: '小汽车',
    phonetic: '/kɑː(r)/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'car',
    color: '#00CEC9' // Teal
  },
  {
    id: 'u4_boat',
    word: 'boat',
    translation: '小船',
    phonetic: '/bəʊt/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'boat',
    color: '#E17055' // Clay orange
  },
  {
    id: 'u4_map',
    word: 'map',
    translation: '地图',
    phonetic: '/mæp/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'map',
    color: '#0984E3' // Sky blue
  },
  {
    id: 'u4_box',
    word: 'box',
    translation: '盒/箱',
    phonetic: '/bɒks/',
    unit: 4,
    category: 'toys_clothing',
    illustrationType: 'svg',
    illustrationKey: 'box',
    color: '#FDCB6E' // Kraft paper yellow
  },

  // --- UNIT 5: Do you like pears? ---
  {
    id: 'u5_apple',
    word: 'apple',
    translation: '苹果',
    phonetic: '/ˈæpl/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'apple',
    color: '#FF7675' // Soft Red
  },
  {
    id: 'u5_pear',
    word: 'pear',
    translation: '梨',
    phonetic: '/peə(r)/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'pear',
    color: '#BADC58' // Pear green/yellow
  },
  {
    id: 'u5_orange',
    word: 'orange',
    translation: '橙子',
    phonetic: '/ˈɒrɪndʒ/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'orange',
    color: '#FF9F43' // Bright Orange
  },
  {
    id: 'u5_banana',
    word: 'banana',
    translation: '香蕉',
    phonetic: '/bəˈnɑːnə/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'banana',
    color: '#F1C40F' // Banana yellow
  },
  {
    id: 'u5_watermelon',
    word: 'watermelon',
    translation: '西瓜',
    phonetic: '/ˈwɔːtəmelən/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'watermelon',
    color: '#2ECC71' // Rind green
  },
  {
    id: 'u5_strawberry',
    word: 'strawberry',
    translation: '草莓',
    phonetic: '/ˈstrɔːbəri/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'strawberry',
    color: '#E84118' // Strawberry red
  },
  {
    id: 'u5_grape',
    word: 'grape',
    translation: '葡萄',
    phonetic: '/ɡreɪp/',
    unit: 5,
    category: 'fruit',
    illustrationType: 'svg',
    illustrationKey: 'grape',
    color: '#9C88FF' // Purple grape
  },

  // --- UNIT 6: How many? ---
  {
    id: 'u6_eleven',
    word: 'eleven',
    translation: '十一',
    phonetic: '/ɪˈlevn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '11',
    color: '#74B9FF' // Sky blue
  },
  {
    id: 'u6_twelve',
    word: 'twelve',
    translation: '十二',
    phonetic: '/twelv/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '12',
    color: '#A29BFE' // Lilac purple
  },
  {
    id: 'u6_thirteen',
    word: 'thirteen',
    translation: '十三',
    phonetic: '/ˌθɜːˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '13',
    color: '#FFEAA7' // Soft cream yellow
  },
  {
    id: 'u6_fourteen',
    word: 'fourteen',
    translation: '十四',
    phonetic: '/ˌfɔːˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '14',
    color: '#FAB1A0' // Peach cream
  },
  {
    id: 'u6_fifteen',
    word: 'fifteen',
    translation: '十五',
    phonetic: '/ˌfɪfˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '15',
    color: '#81ECEC' // Robin egg blue
  },
  {
    id: 'u6_sixteen',
    word: 'sixteen',
    translation: '十六',
    phonetic: '/ˌsɪksˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '16',
    color: '#55EFC4' // Pastel mint
  },
  {
    id: 'u6_seventeen',
    word: 'seventeen',
    translation: '十七',
    phonetic: '/ˌsevnˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '17',
    color: '#FF7675' // Coral pink
  },
  {
    id: 'u6_eighteen',
    word: 'eighteen',
    translation: '十八',
    phonetic: '/ˌeɪˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '18',
    color: '#FD79A8' // Warm rose
  },
  {
    id: 'u6_nineteen',
    word: 'nineteen',
    translation: '十九',
    phonetic: '/ˌnaɪnˈtiːn/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '19',
    color: '#00CEC9' // Sea teal
  },
  {
    id: 'u6_twenty',
    word: 'twenty',
    translation: '二十',
    phonetic: '/ˈtwenti/',
    unit: 6,
    category: 'numbers',
    illustrationType: 'number',
    illustrationKey: '20',
    color: '#6C5CE7' // Intense violet
  }
];

export const GAME_LEVELS: GameLevel[] = [
  // --- UNIT 1 ---
  {
    id: 'u1_l1',
    unitId: 1,
    unitTitle: 'Unit 1: Welcome back to school!',
    levelTitle: '第一关：国旗连连看 🗺️',
    description: '帮助你的新朋友 Amy、Mike 找到他们国家的英文名字吧！',
    items: [
      ALL_VOCABULARY[0], // China
      ALL_VOCABULARY[1], // Canada
      ALL_VOCABULARY[2], // USA
      ALL_VOCABULARY[3]  // UK
    ]
  },
  {
    id: 'u1_l2',
    unitId: 1,
    unitTitle: 'Unit 1: Welcome back to school!',
    levelTitle: '第二关：学校大家庭 🎒',
    description: '认识老师和学生，男同学和女同学！',
    items: [
      ALL_VOCABULARY[4], // teacher
      ALL_VOCABULARY[5], // student
      ALL_VOCABULARY[6], // boy
      ALL_VOCABULARY[7]  // girl
    ]
  },

  // --- UNIT 2 ---
  {
    id: 'u2_l1',
    unitId: 2,
    unitTitle: 'Unit 2: My family',
    levelTitle: '第一关：快乐一家人 👨‍👩‍👦',
    description: '连线爸爸、妈妈和可爱的兄弟姐妹！',
    items: [
      ALL_VOCABULARY[8],  // father
      ALL_VOCABULARY[9],  // mother
      ALL_VOCABULARY[10], // brother
      ALL_VOCABULARY[11]  // sister
    ]
  },
  {
    id: 'u2_l2',
    unitId: 2,
    unitTitle: 'Unit 2: My family',
    levelTitle: '第二关：温馨大家庭 🏡',
    description: '爷爷奶奶、外公外婆，大家一起帮助彼此！',
    items: [
      ALL_VOCABULARY[12], // grandfather
      ALL_VOCABULARY[13], // grandmother
      ALL_VOCABULARY[8],  // father
      ALL_VOCABULARY[9]   // mother
    ]
  },

  // --- UNIT 3 ---
  {
    id: 'u3_l1',
    unitId: 3,
    unitTitle: 'Unit 3: At the zoo',
    levelTitle: '第一关：奇妙反义词 🦛',
    description: '胖胖的小猴子和瘦瘦的，长长的大象和矮矮的，快来配对！',
    items: [
      ALL_VOCABULARY[14], // tall
      ALL_VOCABULARY[15], // short
      ALL_VOCABULARY[16], // fat
      ALL_VOCABULARY[17]  // thin
    ]
  },
  {
    id: 'u3_l2',
    unitId: 3,
    unitTitle: 'Unit 3: At the zoo',
    levelTitle: '第二关：疯狂动物园 🦒',
    description: '大象鼻子长长的，长颈鹿个子高高的，还有什么呢？',
    items: [
      ALL_VOCABULARY[20], // elephant
      ALL_VOCABULARY[21], // giraffe
      ALL_VOCABULARY[18], // big
      ALL_VOCABULARY[19]  // small
    ]
  },

  // --- UNIT 4 ---
  {
    id: 'u4_l1',
    unitId: 4,
    unitTitle: 'Unit 4: Where is my car?',
    levelTitle: '第一关：课桌上的秘密 🪑',
    description: '尺子在哪儿？铅笔在哪儿？连连看我们的书桌和帽子吧！',
    items: [
      ALL_VOCABULARY[22], // desk
      ALL_VOCABULARY[23], // chair
      ALL_VOCABULARY[24], // cap
      ALL_VOCABULARY[25]  // ball
    ]
  },
  {
    id: 'u4_l2',
    unitId: 4,
    unitTitle: 'Unit 4: Where is my car?',
    levelTitle: '第二关：玩具总动员 🚗',
    description: '小船和地图，我的小车在书包里吗？',
    items: [
      ALL_VOCABULARY[26], // car
      ALL_VOCABULARY[27], // boat
      ALL_VOCABULARY[28], // map
      ALL_VOCABULARY[29]  // box
    ]
  },

  // --- UNIT 5 ---
  {
    id: 'u5_l1',
    unitId: 5,
    unitTitle: 'Unit 5: Do you like pears?',
    levelTitle: '第一关：水果大丰收 🍎',
    description: '香甜的苹果、金黄的香蕉，你喜欢吃什么水果？',
    items: [
      ALL_VOCABULARY[30], // apple
      ALL_VOCABULARY[31], // pear
      ALL_VOCABULARY[32], // orange
      ALL_VOCABULARY[33]  // banana
    ]
  },
  {
    id: 'u5_l2',
    unitId: 5,
    unitTitle: 'Unit 5: Do you like pears?',
    levelTitle: '第二关：夏日水果派对 🍉',
    description: '大西瓜、甜草莓和紫葡萄，真是太美味啦！',
    items: [
      ALL_VOCABULARY[34], // watermelon
      ALL_VOCABULARY[35], // strawberry
      ALL_VOCABULARY[36], // grape
      ALL_VOCABULARY[30]  // apple
    ]
  },

  // --- UNIT 6 ---
  {
    id: 'u6_l1',
    unitId: 6,
    unitTitle: 'Unit 6: How many?',
    levelTitle: '第一关：数字气球 11-15 🎈',
    description: '数一数，空中飞着多少个气球？一起来连线英文数字！',
    items: [
      ALL_VOCABULARY[37], // eleven
      ALL_VOCABULARY[38], // twelve
      ALL_VOCABULARY[39], // thirteen
      ALL_VOCABULARY[40], // fourteen
      ALL_VOCABULARY[41]  // fifteen
    ]
  },
  {
    id: 'u6_l2',
    unitId: 6,
    unitTitle: 'Unit 6: How many?',
    levelTitle: '第二关：超级赛车队 16-20 🏎️',
    description: '碰碰车大集合！数一数赛车身上的超级数字！',
    items: [
      ALL_VOCABULARY[42], // sixteen
      ALL_VOCABULARY[43], // seventeen
      ALL_VOCABULARY[44], // eighteen
      ALL_VOCABULARY[45], // nineteen
      ALL_VOCABULARY[46]  // twenty
    ]
  }
];
