import { Question } from '@/types';

export const questions: Question[] = [
  {
    id: 1,
    content: '如果你可以拥有任何一种能力，你会选择？',
    options: [
      {
        id: 1,
        text: '超人的力量，能够保护我所爱的人',
        scores: { gryffindor: 3, slytherin: 2, hufflepuff: 1, ravenclaw: 0 }
      },
      {
        id: 2,
        text: '无尽的智慧，能够解开宇宙的所有奥秘',
        scores: { gryffindor: 0, slytherin: 1, hufflepuff: 2, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '无上的权力，能够统治和领导他人',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '永恒的生命，能够体验世间所有的美好',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  },
  {
    id: 2,
    content: '在朋友遇到危险时，你会？',
    options: [
      {
        id: 1,
        text: '毫不犹豫地冲上去保护他们，哪怕自己受伤',
        scores: { gryffindor: 3, slytherin: 0, hufflepuff: 2, ravenclaw: 1 }
      },
      {
        id: 2,
        text: '冷静分析局势，找到最安全的解决方案',
        scores: { gryffindor: 1, slytherin: 2, hufflepuff: 0, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '评估风险，如果对自己有利就出手相助',
        scores: { gryffindor: 0, slytherin: 3, hufflepuff: 1, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '始终陪伴在他们身边，无论结果如何都共同面对',
        scores: { gryffindor: 2, slytherin: 1, hufflepuff: 3, ravenclaw: 0 }
      }
    ]
  },
  {
    id: 3,
    content: '你最看重一个人的什么品质？',
    options: [
      {
        id: 1,
        text: '勇气和担当',
        scores: { gryffindor: 3, slytherin: 1, hufflepuff: 2, ravenclaw: 0 }
      },
      {
        id: 2,
        text: '智慧和创造力',
        scores: { gryffindor: 0, slytherin: 2, hufflepuff: 1, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '抱负和决心',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '忠诚和善良',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  },
  {
    id: 4,
    content: '面对挑战时，你通常会？',
    options: [
      {
        id: 1,
        text: '主动迎接挑战，相信自己能够战胜困难',
        scores: { gryffindor: 3, slytherin: 2, hufflepuff: 1, ravenclaw: 0 }
      },
      {
        id: 2,
        text: '仔细研究问题，找到最巧妙的解决方法',
        scores: { gryffindor: 0, slytherin: 1, hufflepuff: 2, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '制定周密计划，确保自己能获得最大利益',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '脚踏实地，一步一个脚印地完成任务',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  },
  {
    id: 5,
    content: '你最喜欢的颜色是？',
    options: [
      {
        id: 1,
        text: '热情似火的红色',
        scores: { gryffindor: 3, slytherin: 0, hufflepuff: 1, ravenclaw: 2 }
      },
      {
        id: 2,
        text: '深邃神秘的绿色',
        scores: { gryffindor: 0, slytherin: 3, hufflepuff: 2, ravenclaw: 1 }
      },
      {
        id: 3,
        text: '温暖明亮的黄色',
        scores: { gryffindor: 1, slytherin: 2, hufflepuff: 3, ravenclaw: 0 }
      },
      {
        id: 4,
        text: '智慧深邃的蓝色',
        scores: { gryffindor: 2, slytherin: 1, hufflepuff: 0, ravenclaw: 3 }
      }
    ]
  },
  {
    id: 6,
    content: '在群体中，你更愿意成为？',
    options: [
      {
        id: 1,
        text: '冲锋陷阵的勇者',
        scores: { gryffindor: 3, slytherin: 1, hufflepuff: 2, ravenclaw: 0 }
      },
      {
        id: 2,
        text: '出谋划策的智者',
        scores: { gryffindor: 0, slytherin: 2, hufflepuff: 1, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '发号施令的领导者',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '默默支持的实干家',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  },
  {
    id: 7,
    content: '如果进入禁林，你最想找到什么？',
    options: [
      {
        id: 1,
        text: '传说中的魔法生物，想要一探究竟',
        scores: { gryffindor: 3, slytherin: 1, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 2,
        text: '失传已久的魔法古籍',
        scores: { gryffindor: 0, slytherin: 2, hufflepuff: 1, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '能够增强魔力的珍贵宝物',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '能够治愈一切伤痛的神奇草药',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  },
  {
    id: 8,
    content: '你最希望自己拥有什么头衔？',
    options: [
      {
        id: 1,
        text: '伟大的勇士',
        scores: { gryffindor: 3, slytherin: 1, hufflepuff: 2, ravenclaw: 0 }
      },
      {
        id: 2,
        text: '博学的智者',
        scores: { gryffindor: 0, slytherin: 2, hufflepuff: 1, ravenclaw: 3 }
      },
      {
        id: 3,
        text: '强大的统治者',
        scores: { gryffindor: 1, slytherin: 3, hufflepuff: 0, ravenclaw: 2 }
      },
      {
        id: 4,
        text: '值得信赖的朋友',
        scores: { gryffindor: 2, slytherin: 0, hufflepuff: 3, ravenclaw: 1 }
      }
    ]
  }
];
