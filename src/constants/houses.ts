import { House } from '@/types';

export const houses: House[] = [
  {
    id: 'gryffindor',
    name: '格兰芬多',
    color: '#7F0909',
    gradient: 'from-red-900 to-red-700',
    description: '格兰芬多学院代表着勇气、胆识、气魄和骑士精神。学院的标志是狮子，代表元素是火。',
    traits: ['勇敢', '活力', '骑士精神', '胆识', '气魄', '大无畏'],
    famousAlumni: ['哈利·波特', '赫敏·格兰杰', '罗恩·韦斯莱', '阿不思·邓布利多', '小天狼星·布莱克'],
    emblem: '🦁',
    badge: '/assets/gryffindor-crest.avif'
  },
  {
    id: 'slytherin',
    name: '斯莱特林',
    color: '#1A472A',
    gradient: 'from-green-900 to-green-700',
    description: '斯莱特林学院代表着雄心、智慧、 cunning 和领导才能。学院的标志是蛇，代表元素是水。',
    traits: ['雄心勃勃', '足智多谋', '意志坚定', '精明', '重视荣誉', '领导力'],
    famousAlumni: ['西弗勒斯·斯内普', '汤姆·里德尔', '德拉科·马尔福', '萨拉查·斯莱特林', '贝拉特里克斯·莱斯特兰奇'],
    emblem: '🐍',
    badge: '/assets/slytherin-crest.avif'
  },
  {
    id: 'hufflepuff',
    name: '赫奇帕奇',
    color: '#FFDB00',
    gradient: 'from-yellow-600 to-yellow-400',
    description: '赫奇帕奇学院代表着正直、忠诚、诚实、不怕艰辛。学院的标志是獾，代表元素是土。',
    traits: ['正直', '忠诚', '诚实', '坚韧不拔', '友善', '公正'],
    famousAlumni: ['纽特·斯卡曼德', '塞德里克·迪戈里', '胖修士', '尼法朵拉·唐克斯', '波莫娜·斯普劳特'],
    emblem: '🦡',
    badge: '/assets/hufflepuff-crest.avif'
  },
  {
    id: 'ravenclaw',
    name: '拉文克劳',
    color: '#0E1A40',
    gradient: 'from-blue-900 to-blue-700',
    description: '拉文克劳学院代表着智慧、学识、聪明和创造力。学院的标志是鹰，代表元素是空气。',
    traits: ['智慧', '学识', '创造力', '好奇心', '聪颖', '特立独行'],
    famousAlumni: ['卢娜·洛夫古德', '秋·张', '米勒娃·麦格', '盖勒特·格林德沃', '罗伊纳·拉文克劳'],
    emblem: '🦅',
    badge: '/assets/ravenclaw-crest.avif'
  }
];
