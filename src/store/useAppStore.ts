import { create } from 'zustand';
import { AppState, Option, UserResult, Patronus, WandOption, Wand } from '@/types';
import { questions } from '@/constants/questions';
import { wandQuestions, wandWoods, wandCores, flexibilities } from '@/constants/wands';

interface AppActions {
  selectAnswer: (option: Option) => void;
  goToNextQuestion: () => void;
  goToPreviousQuestion: () => void;
  calculateResult: () => void;
  resetQuiz: () => void;
  generatePatronus: (keywords: string) => Promise<void>;
  resetPatronus: () => void;
  selectWandAnswer: (option: WandOption) => void;
  goToNextWandQuestion: () => void;
  goToPreviousWandQuestion: () => void;
  calculateWandResult: () => void;
  resetWandQuiz: () => void;
}

const initialState: AppState = {
  currentQuestionIndex: 0,
  answers: [],
  userResult: null,
  patronus: null,
  isGenerating: false,
  wandCurrentQuestionIndex: 0,
  wandAnswers: [],
  wandResult: null
};

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  ...initialState,

  selectAnswer: (option: Option) => {
    const { currentQuestionIndex, answers } = get();
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = option;
    set({ answers: newAnswers });
  },

  goToNextQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    }
  },

  goToPreviousQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 });
    }
  },

  calculateResult: () => {
    const { answers } = get();
    
    const totalScores = answers.reduce(
      (acc, answer) => {
        acc.gryffindor += answer.scores.gryffindor;
        acc.slytherin += answer.scores.slytherin;
        acc.hufflepuff += answer.scores.hufflepuff;
        acc.ravenclaw += answer.scores.ravenclaw;
        return acc;
      },
      { gryffindor: 0, slytherin: 0, hufflepuff: 0, ravenclaw: 0 }
    );

    const maxScore = Math.max(
      totalScores.gryffindor,
      totalScores.slytherin,
      totalScores.hufflepuff,
      totalScores.ravenclaw
    );

    let houseId = 'gryffindor';
    if (totalScores.slytherin === maxScore) houseId = 'slytherin';
    else if (totalScores.hufflepuff === maxScore) houseId = 'hufflepuff';
    else if (totalScores.ravenclaw === maxScore) houseId = 'ravenclaw';

    const userResult: UserResult = {
      id: Date.now().toString(),
      createdAt: Date.now(),
      houseId,
      scores: totalScores
    };

    set({ userResult });
  },

  resetQuiz: () => {
    set({
      currentQuestionIndex: 0,
      answers: [],
      userResult: null
    });
  },

  generatePatronus: async (keywords: string) => {
    set({ isGenerating: true });
    
    try {
      const patronusTypes = [
        { name: '牡鹿', description: '你的守护神是牡鹿，象征着高贵、勇敢和纯洁的心灵。它代表你内心深处的勇气和保护欲，能够驱散一切黑暗力量。' },
        { name: '凤凰', description: '你的守护神是凤凰，象征着重生、希望和不朽的生命力。它代表你拥有强大的韧性，无论遇到什么困难都能浴火重生。' },
        { name: '白鹿', description: '你的守护神是白鹿，象征着纯洁、智慧和灵性。它代表你内心纯净，拥有敏锐的直觉和超越世俗的智慧。' },
        { name: '水獭', description: '你的守护神是水獭，象征着快乐、好奇和创造力。它代表你拥有乐观的心态，能够在黑暗中找到快乐和希望。' },
        { name: '狐狸', description: '你的守护神是狐狸，象征着聪明、机敏和适应力。它代表你足智多谋，能够灵活应对各种挑战。' },
        { name: '猫头鹰', description: '你的守护神是猫头鹰，象征着智慧、远见和神秘。它代表你拥有深刻的洞察力，能够看清事物的本质。' },
        { name: '灰狼', description: '你的守护神是灰狼，象征着忠诚、团队精神和勇气。它代表你重视友情，愿意为了保护所爱之人而战。' },
        { name: '独角兽', description: '你的守护神是独角兽，象征着纯洁、高贵和魔法力量。它代表你内心善良，拥有强大的治愈能力。' }
      ];

      const randomPatronus = patronusTypes[Math.floor(Math.random() * patronusTypes.length)];
      
      const encodedPrompt = encodeURIComponent(`${randomPatronus.name} patronus charm, harry potter style, glowing silver ethereal animal, magical, ${keywords}, dark background, high detail`);
      const imageUrl = `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square_hd`;

      const patronus: Patronus = {
        id: Date.now().toString(),
        createdAt: Date.now(),
        keywords,
        name: randomPatronus.name,
        imageUrl,
        description: randomPatronus.description
      };

      set({ patronus, isGenerating: false });
    } catch (error) {
      console.error('Failed to generate patronus:', error);
      set({ isGenerating: false });
      throw error;
    }
  },

  resetPatronus: () => {
    set({ patronus: null });
  },

  selectWandAnswer: (option: WandOption) => {
    const { wandCurrentQuestionIndex, wandAnswers } = get();
    const newAnswers = [...wandAnswers];
    newAnswers[wandCurrentQuestionIndex] = option;
    set({ wandAnswers: newAnswers });
  },

  goToNextWandQuestion: () => {
    const { wandCurrentQuestionIndex } = get();
    if (wandCurrentQuestionIndex < wandQuestions.length - 1) {
      set({ wandCurrentQuestionIndex: wandCurrentQuestionIndex + 1 });
    }
  },

  goToPreviousWandQuestion: () => {
    const { wandCurrentQuestionIndex } = get();
    if (wandCurrentQuestionIndex > 0) {
      set({ wandCurrentQuestionIndex: wandCurrentQuestionIndex - 1 });
    }
  },

  calculateWandResult: () => {
    const { wandAnswers } = get();
    
    // 计算木材权重
    const woodScores: Record<string, number> = {};
    wandWoods.forEach(wood => {
      woodScores[wood.id] = 0;
    });

    // 计算杖芯权重
    const coreScores: Record<string, number> = {};
    wandCores.forEach(core => {
      coreScores[core.id] = 0;
    });

    // 计算长度和柔韧性
    let totalLengthWeight = 0;
    let totalFlexibilityWeight = 0;

    wandAnswers.forEach(answer => {
      // 累加木材权重
      Object.entries(answer.woodWeights).forEach(([woodId, score]) => {
        woodScores[woodId] += score as number;
      });

      // 累加杖芯权重
      Object.entries(answer.coreWeights).forEach(([coreId, score]) => {
        coreScores[coreId] += score as number;
      });

      // 累加长度和柔韧性权重
      totalLengthWeight += answer.lengthWeight;
      totalFlexibilityWeight += answer.flexibilityWeight;
    });

    // 找到得分最高的木材
    let selectedWoodId = wandWoods[0].id;
    let maxWoodScore = -1;
    Object.entries(woodScores).forEach(([woodId, score]) => {
      if (score > maxWoodScore) {
        maxWoodScore = score;
        selectedWoodId = woodId;
      }
    });

    // 找到得分最高的杖芯
    let selectedCoreId = wandCores[0].id;
    let maxCoreScore = -1;
    Object.entries(coreScores).forEach(([coreId, score]) => {
      if (score > maxCoreScore) {
        maxCoreScore = score;
        selectedCoreId = coreId;
      }
    });

    // 计算魔杖长度（9-14英寸）
    const baseLength = 11.5;
    const length = Math.round((baseLength + totalLengthWeight / wandAnswers.length) * 10) / 10;

    // 计算柔韧性
    const flexibilityIndex = Math.max(0, Math.min(flexibilities.length - 1, 
      Math.round(totalFlexibilityWeight / wandAnswers.length)));
    const flexibility = flexibilities[flexibilityIndex];

    // 获取选中的木材和杖芯信息
    const wood = wandWoods.find(w => w.id === selectedWoodId)!;
    const core = wandCores.find(c => c.id === selectedCoreId)!;

    // 生成魔杖描述
    const description = `你的魔杖由${wood.name}制成，杖芯是${core.name}，长度为${length}英寸，${flexibility}。${wood.description} ${core.description}`;

    // 适合的魔法类型
    const suitableMagic = [
      core.id === 'phoenix' ? '高阶防御魔法' : core.id === 'dragon' ? '攻击魔法' : core.id === 'unicorn' ? '治愈魔法' : '变形魔法',
      wood.id === 'holly' || wood.id === 'oak' ? '战斗魔法' : wood.id === 'willow' || wood.id === 'birch' ? '治愈魔法' : '古代魔法',
      '守护神咒',
      '悬浮咒'
    ];

    // 生成魔杖图片
    const encodedPrompt = encodeURIComponent(`magic wand made of ${wood.name} with ${core.name} core, harry potter style, detailed, magical, glowing, dark background, high detail`);
    const imageUrl = `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square_hd`;

    const wandResult: Wand = {
      id: Date.now().toString(),
      createdAt: Date.now(),
      wood,
      core,
      length,
      flexibility,
      description,
      suitableMagic,
      imageUrl
    };

    set({ wandResult });
  },

  resetWandQuiz: () => {
    set({
      wandCurrentQuestionIndex: 0,
      wandAnswers: [],
      wandResult: null
    });
  }
}));
