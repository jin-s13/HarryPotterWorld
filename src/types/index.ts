export interface Option {
  id: number;
  text: string;
  scores: {
    gryffindor: number;
    slytherin: number;
    hufflepuff: number;
    ravenclaw: number;
  };
}

export interface Question {
  id: number;
  content: string;
  options: Option[];
}

export interface House {
  id: 'gryffindor' | 'slytherin' | 'hufflepuff' | 'ravenclaw';
  name: string;
  color: string;
  gradient: string;
  description: string;
  traits: string[];
  famousAlumni: string[];
  emblem: string;
  badge: string;
}

export interface UserResult {
  id: string;
  createdAt: number;
  houseId: string;
  scores: {
    gryffindor: number;
    slytherin: number;
    hufflepuff: number;
    ravenclaw: number;
  };
}

export interface Patronus {
  id: string;
  createdAt: number;
  keywords: string;
  name: string;
  imageUrl: string;
  description: string;
  userId?: string;
}

export interface WandOption {
  id: number;
  text: string;
  woodWeights: Record<string, number>;
  coreWeights: Record<string, number>;
  lengthWeight: number;
  flexibilityWeight: number;
}

export interface WandQuestion {
  id: number;
  content: string;
  options: WandOption[];
}

export interface Wand {
  id: string;
  createdAt: number;
  wood: {
    id: string;
    name: string;
    description: string;
  };
  core: {
    id: string;
    name: string;
    description: string;
  };
  length: number;
  flexibility: string;
  description: string;
  suitableMagic: string[];
  imageUrl: string;
}

export interface AppState {
  currentQuestionIndex: number;
  answers: Option[];
  userResult: UserResult | null;
  patronus: Patronus | null;
  isGenerating: boolean;
  wandCurrentQuestionIndex: number;
  wandAnswers: WandOption[];
  wandResult: Wand | null;
}
