import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { questions } from '@/constants/questions';

const Quiz = () => {
  const navigate = useNavigate();
  const { 
    currentQuestionIndex, 
    answers, 
    selectAnswer, 
    goToNextQuestion, 
    goToPreviousQuestion,
    calculateResult
  } = useAppStore();

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    if (isLastQuestion) {
      calculateResult();
      navigate('/result');
    } else {
      goToNextQuestion();
    }
  };

  return (
    <div className="min-h-screen bg-[#1a0829] text-white relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2A0845] via-[#1a0829] to-[#0f0517]"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=parchment%20texture%20old%20paper%20magic%20background&image_size=landscape_16_9')] opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20floating%20particles%20transparent&image_size=landscape_16_9')] opacity-20 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#D4AF37] rounded-full filter blur-[100px] opacity-15 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#4A1075] rounded-full filter blur-[100px] opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-4xl animate-magic-appear">
          {/* 顶部导航和进度 */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg font-medium"
              >
                <ChevronLeft size={20} />
                返回首页
              </button>
              <div className="font-display text-2xl font-bold text-[#D4AF37] tracking-wide flex items-center gap-2">
                <Sparkles size={20} className="animate-sparkle" />
                分院仪式 {currentQuestionIndex + 1} / {questions.length}
              </div>
            </div>
            
            {/* 进度条 */}
            <div className="w-full bg-gray-700/30 rounded-full h-5 overflow-hidden border-2 border-[#D4AF37]/20 backdrop-blur-sm">
              <div 
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158] transition-all duration-700 ease-out shadow-[0_0_20px_rgba(212,175,55,0.5)]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* 问题卡片 */}
          <div className="bg-gradient-to-br from-[#3A1055]/80 to-[#2A0845]/80 backdrop-blur-md rounded-3xl p-10 md:p-12 border-2 border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.2)] mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center text-[#D4AF37] leading-relaxed tracking-wide">
              {currentQuestion.content}
            </h2>

            <div className="space-y-5">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => selectAnswer(option)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-400 text-lg font-medium ${
                    selectedAnswer?.id === option.id
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#2A0845] border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.4)] transform scale-105'
                      : 'bg-white/5 border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] transform hover:scale-102'
                  }`}
                >
                  <p className="leading-relaxed">{option.text}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 导航按钮 */}
          <div className="flex justify-between items-center">
            <button
              onClick={goToPreviousQuestion}
              disabled={isFirstQuestion}
              className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                isFirstQuestion
                  ? 'opacity-40 cursor-not-allowed bg-gray-700/30'
                  : 'bg-white/10 border-2 border-white/20 hover:bg-white/20 hover:border-white/40'
              }`}
            >
              <ChevronLeft size={20} />
              上一题
            </button>

            <button
              onClick={handleNext}
              disabled={!selectedAnswer}
              className={`flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                !selectedAnswer
                  ? 'opacity-40 cursor-not-allowed bg-gray-700/30'
                  : 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#2A0845] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:scale-105'
              }`}
            >
              {isLastQuestion ? '查看分院结果' : '下一题'}
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
