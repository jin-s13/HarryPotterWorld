import { WandQuestion } from '@/types';

// 魔杖木材类型
export const wandWoods = [
  {
    id: 'holly',
    name: '冬青木',
    description: '冬青木是一种罕见的魔杖木材，通常被认为具有保护的力量，特别适合那些需要克服愤怒和冲动情绪的巫师。冬青木魔杖经常选择那些从事危险和追求精神目标的主人。',
    color: '#228B22'
  },
  {
    id: 'oak',
    name: '橡木',
    description: '橡木魔杖的持有者通常是勇敢、坚强和忠诚的巫师。有一句古老的谚语说："橡木魔杖的主人永远不会被欺骗"。这种魔杖在需要力量和勇气的魔法中表现尤为出色。',
    color: '#8B4513'
  },
  {
    id: 'yew',
    name: '紫杉',
    description: '紫衫木魔杖非常罕见，它的持有者往往具有非同寻常的命运。紫杉象征着死亡和重生，这种魔杖在黑魔法和防御魔法中都同样强大。',
    color: '#2F4F4F'
  },
  {
    id: 'vine',
    name: '葡萄藤木',
    description: '葡萄藤木魔杖属于那些有远大志向、不墨守陈规、经常能够看到事物表象之下内涵的巫师。它们总是在寻找高于常人的目标，并且会在遇到合适的配对时产生强烈的反应。',
    color: '#8B0000'
  },
  {
    id: 'fir',
    name: '冷杉木',
    description: '冷杉木魔杖最适合那些目标明确、意志坚定的主人。它们是“存活者”的魔杖，会在主人经历致命危险后变得更加强大。',
    color: '#006400'
  },
  {
    id: 'birch',
    name: '桦木',
    description: '桦木魔杖象征着新的开始和纯洁的心灵。它们特别适合年轻的巫师，能够帮助主人发掘自身的潜力和天赋。',
    color: '#F5F5DC'
  },
  {
    id: 'willow',
    name: '柳木',
    description: '柳木魔杖有治愈的能力，并且非常适合那些内心缺乏安全感的巫师。它们的主人通常具有巨大的潜能，只是需要有人帮助他们发现。',
    color: '#90EE90'
  },
  {
    id: 'ash',
    name: '白蜡木',
    description: '白蜡木魔杖的主人通常是勇敢、忠诚并且坚定不移的。它们一旦认定了主人就不会轻易改变，并且在防御魔法中表现出色。',
    color: '#D2B48C'
  }
];

// 魔杖杖芯类型
export const wandCores = [
  {
    id: 'phoenix',
    name: '凤凰羽毛',
    description: '凤凰羽毛是最稀有的杖芯材料，能够施展最多样化的魔法，尽管它们学习的速度比龙心弦和独角兽毛要慢。它们最有主见，有时甚至会按照自己的意愿行事。',
    color: '#FFD700'
  },
  {
    id: 'dragon',
    name: '龙心弦',
    description: '龙心弦通常能够产生最强大的魔法，并且学习速度比其他类型的杖芯快。如果它们的主人能够证明自己的价值，它们会非常忠诚。龙心弦魔杖最容易转向黑魔法。',
    color: '#DC143C'
  },
  {
    id: 'unicorn',
    name: '独角兽毛',
    description: '独角兽毛通常能够产生最稳定的魔法，最少受到波动和阻塞的影响。以独角兽毛为芯的魔杖通常最难以转向黑魔法，它们非常忠诚，会一直跟从第一任主人。',
    color: '#F0F8FF'
  },
  {
    id: 'veela',
    name: '媚娃头发',
    description: '媚娃头发制成的魔杖非常强大，但也有些喜怒无常。它们特别擅长施展迷幻魔法和变形术，适合具有艺术天赋和魅力的巫师。',
    color: '#FFB6C1'
  }
];

// 柔韧性类型
export const flexibilities = [
  '非常坚硬',
  '坚硬',
  '比较坚硬',
  '适中的柔韧度',
  '柔韧',
  '非常柔韧',
  '极其柔韧'
];

// 魔杖测试问题
export const wandQuestions: WandQuestion[] = [
  {
    id: 1,
    content: '你在面对困难时通常会？',
    options: [
      {
        id: 1,
        text: '勇敢直面挑战，绝不退缩',
        woodWeights: { holly: 3, oak: 2, yew: 1 },
        coreWeights: { phoenix: 3, dragon: 2, unicorn: 1 },
        lengthWeight: 1.5,
        flexibilityWeight: 2
      },
      {
        id: 2,
        text: '冷静分析，寻找最智慧的解决方案',
        woodWeights: { vine: 3, fir: 2, birch: 1 },
        coreWeights: { dragon: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 1
      },
      {
        id: 3,
        text: '坚持自己的原则，按照信念行动',
        woodWeights: { ash: 3, oak: 2, willow: 1 },
        coreWeights: { unicorn: 3, phoenix: 2, veela: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 0
      },
      {
        id: 4,
        text: '寻求朋友的帮助，共同克服困难',
        woodWeights: { willow: 3, birch: 2, ash: 1 },
        coreWeights: { unicorn: 3, veela: 2, dragon: 1 },
        lengthWeight: -0.5,
        flexibilityWeight: 3
      }
    ]
  },
  {
    id: 2,
    content: '你最看重魔法的哪方面能力？',
    options: [
      {
        id: 1,
        text: '强大的攻击力，能够保护自己和朋友',
        woodWeights: { oak: 3, yew: 2, holly: 1 },
        coreWeights: { dragon: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 2.0,
        flexibilityWeight: 0
      },
      {
        id: 2,
        text: '神秘的未知性，能够探索魔法世界的奥秘',
        woodWeights: { yew: 3, vine: 2, fir: 1 },
        coreWeights: { phoenix: 3, veela: 2, dragon: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 2
      },
      {
        id: 3,
        text: '治愈的能力，能够帮助受伤的人',
        woodWeights: { willow: 3, birch: 2, ash: 1 },
        coreWeights: { unicorn: 3, phoenix: 2, veela: 1 },
        lengthWeight: 0,
        flexibilityWeight: 1
      },
      {
        id: 4,
        text: '变形的能力，能够改变事物的形态',
        woodWeights: { vine: 3, birch: 2, willow: 1 },
        coreWeights: { veela: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 3
      }
    ]
  },
  {
    id: 3,
    content: '在朋友眼中，你是一个怎样的人？',
    options: [
      {
        id: 1,
        text: '勇敢的领导者，总是冲在最前面',
        woodWeights: { oak: 3, holly: 2, ash: 1 },
        coreWeights: { dragon: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 1.5,
        flexibilityWeight: 1
      },
      {
        id: 2,
        text: '聪明的智者，总能找到最好的办法',
        woodWeights: { fir: 3, vine: 2, yew: 1 },
        coreWeights: { phoenix: 3, dragon: 2, veela: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 2
      },
      {
        id: 3,
        text: '忠诚的伙伴，永远值得信赖',
        woodWeights: { ash: 3, willow: 2, birch: 1 },
        coreWeights: { unicorn: 3, phoenix: 2, dragon: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 0
      },
      {
        id: 4,
        text: '自由的艺术家，充满创造力和想象力',
        woodWeights: { birch: 3, vine: 2, willow: 1 },
        coreWeights: { veela: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 0,
        flexibilityWeight: 3
      }
    ]
  },
  {
    id: 4,
    content: '如果你要学习一种魔法，你会选择？',
    options: [
      {
        id: 1,
        text: '战斗魔法，能够在危险中保护自己',
        woodWeights: { yew: 3, holly: 2, oak: 1 },
        coreWeights: { dragon: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 2.0,
        flexibilityWeight: 0
      },
      {
        id: 2,
        text: '预言魔法，能够看到未来的可能性',
        woodWeights: { vine: 3, yew: 2, fir: 1 },
        coreWeights: { phoenix: 3, veela: 2, unicorn: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 3
      },
      {
        id: 3,
        text: '草药魔法，能够种植和利用神奇植物',
        woodWeights: { willow: 3, ash: 2, birch: 1 },
        coreWeights: { unicorn: 3, dragon: 2, phoenix: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 1
      },
      {
        id: 4,
        text: '幻术魔法，能够创造美丽的幻象',
        woodWeights: { birch: 3, vine: 2, willow: 1 },
        coreWeights: { veela: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 0,
        flexibilityWeight: 2
      }
    ]
  },
  {
    id: 5,
    content: '你认为成为一个伟大的巫师最重要的品质是？',
    options: [
      {
        id: 1,
        text: '勇气',
        woodWeights: { holly: 3, oak: 2, ash: 1 },
        coreWeights: { phoenix: 3, dragon: 2, unicorn: 1 },
        lengthWeight: 1.5,
        flexibilityWeight: 1
      },
      {
        id: 2,
        text: '智慧',
        woodWeights: { fir: 3, vine: 2, yew: 1 },
        coreWeights: { phoenix: 3, veela: 2, dragon: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 2
      },
      {
        id: 3,
        text: '忠诚',
        woodWeights: { ash: 3, willow: 2, oak: 1 },
        coreWeights: { unicorn: 3, phoenix: 2, dragon: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 0
      },
      {
        id: 4,
        text: '善良',
        woodWeights: { willow: 3, birch: 2, ash: 1 },
        coreWeights: { unicorn: 3, veela: 2, phoenix: 1 },
        lengthWeight: 0,
        flexibilityWeight: 3
      }
    ]
  },
  {
    id: 6,
    content: '你更喜欢在什么环境下施展魔法？',
    options: [
      {
        id: 1,
        text: '激烈的战斗中，感受魔法的力量',
        woodWeights: { oak: 3, yew: 2, holly: 1 },
        coreWeights: { dragon: 3, phoenix: 2, unicorn: 1 },
        lengthWeight: 2.0,
        flexibilityWeight: 0
      },
      {
        id: 2,
        text: '安静的图书馆里，研究古老的魔法',
        woodWeights: { fir: 3, vine: 2, yew: 1 },
        coreWeights: { phoenix: 3, unicorn: 2, dragon: 1 },
        lengthWeight: 0.5,
        flexibilityWeight: 1
      },
      {
        id: 3,
        text: '温暖的家中，为朋友制造惊喜',
        woodWeights: { willow: 3, birch: 2, ash: 1 },
        coreWeights: { unicorn: 3, veela: 2, phoenix: 1 },
        lengthWeight: 1.0,
        flexibilityWeight: 2
      },
      {
        id: 4,
        text: '美丽的大自然中，感受魔法与自然的联系',
        woodWeights: { birch: 3, willow: 2, vine: 1 },
        coreWeights: { veela: 3, unicorn: 2, phoenix: 1 },
        lengthWeight: 0,
        flexibilityWeight: 3
      }
    ]
  }
];
