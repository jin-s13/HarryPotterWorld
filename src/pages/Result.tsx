import { useNavigate } from 'react-router-dom';
import { RefreshCw, Share2, Sparkles, Award } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { houses } from '@/constants/houses';

const Result = () => {
  const navigate = useNavigate();
  const { userResult, resetQuiz } = useAppStore();

  if (!userResult) {
    navigate('/');
    return null;
  }

  const house = houses.find(h => h.id === userResult.houseId)!;

  const handleRestart = () => {
    resetQuiz();
    navigate('/');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `我是${house.name}的巫师！`,
        text: `我在霍格沃茨分院测试中被分到了${house.name}！${house.traits.join('、')}就是我的代名词。`,
        url: window.location.href,
      });
    } else {
      alert('分享功能暂不支持，请手动复制链接分享哦！');
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${house.gradient} text-white relative overflow-hidden`}>
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent to-black/40"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20glowing%20particles%20golden%20light&image_size=landscape_16_9')] opacity-30 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-white rounded-full filter blur-[120px] opacity-20 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-4xl animate-magic-appear">
          <button
            onClick={() => navigate('/')}
            className="text-white/80 hover:text-white transition-colors mb-8 text-lg font-medium flex items-center gap-2"
          >
            ← 返回首页
          </button>

          {/* 结果卡片 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 md:p-12 border-2 border-white/20 shadow-[0_0_80px_rgba(255,255,255,0.2)]">
            <div className="text-center mb-12">
              <div className="inline-block p-6 rounded-full bg-white/10 mb-8 animate-float">
                <div className="w-36 h-36 drop-shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center justify-center">
                  <img 
                    src={house.badge} 
                    alt={`${house.name}徽章`} 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="text-[#D4AF37] animate-sparkle" size={28} />
                <h1 className="font-display text-5xl md:text-6xl font-bold tracking-wide">{house.name}</h1>
                <Sparkles className="text-[#D4AF37] animate-sparkle" size={28} style={{ animationDelay: '0.5s' }} />
              </div>
              
              <p className="text-2xl text-white/90 font-medium">恭喜你加入{house.name}学院！</p>
            </div>

            <div className="space-y-10">
              {/* 学院介绍 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="font-display text-2xl font-bold mb-4 border-b border-white/20 pb-3 flex items-center gap-2">
                  <Award size={24} />
                  学院介绍
                </h3>
                <p className="text-lg leading-relaxed text-white/90">{house.description}</p>
              </div>

              {/* 学院特质 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="font-display text-2xl font-bold mb-4 border-b border-white/20 pb-3">学院特质</h3>
                <div className="flex flex-wrap gap-3">
                  {house.traits.map((trait, index) => (
                    <span
                      key={index}
                      className="px-5 py-2.5 bg-white/15 rounded-full text-base font-medium backdrop-blur-sm border border-white/10"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* 知名校友 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="font-display text-2xl font-bold mb-4 border-b border-white/20 pb-3">知名校友</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {house.famousAlumni.map((alumni, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 bg-white/10 rounded-lg text-center font-medium backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300"
                    >
                      {alumni}
                    </div>
                  ))}
                </div>
              </div>

              {/* 得分详情 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="font-display text-2xl font-bold mb-6 border-b border-white/20 pb-3">你的学院倾向</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.entries(userResult.scores).map(([houseId, score]) => {
                    const scoreHouse = houses.find(h => h.id === houseId as any)!;
                    const maxScore = Math.max(...Object.values(userResult.scores));
                    const isMax = score === maxScore;
                    
                    return (
                      <div key={houseId} className={`text-center p-4 rounded-xl transition-all duration-500 ${isMax ? 'bg-white/20 scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]' : 'bg-white/5'}`}>
                        <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                          <img 
                            src={scoreHouse.badge} 
                            alt={`${scoreHouse.name}徽章`} 
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <div className="font-bold text-2xl mb-2">{score}</div>
                        <div className="text-sm opacity-90">{scoreHouse.name}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex flex-col sm:flex-row gap-5 mt-12">
              <button
                onClick={handleRestart}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-5 bg-white/15 hover:bg-white/25 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20"
              >
                <RefreshCw size={20} />
                重新测试
              </button>
              <button
                onClick={handleShare}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-5 bg-white text-[#2A0845] hover:bg-gray-100 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                <Share2 size={20} />
                分享结果
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
