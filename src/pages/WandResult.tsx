import { useNavigate } from 'react-router-dom';
import { RefreshCw, Share2, Sparkles, Wand2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const WandResult = () => {
  const navigate = useNavigate();
  const { wandResult, resetWandQuiz } = useAppStore();

  if (!wandResult) {
    navigate('/wand');
    return null;
  }

  const handleRestart = () => {
    resetWandQuiz();
    navigate('/wand');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `我的专属魔杖是${wandResult.wood.name}${wandResult.core.name}魔杖！`,
        text: `我的魔杖由${wandResult.wood.name}制成，杖芯是${wandResult.core.name}，长度${wandResult.length}英寸，${wandResult.flexibility}。这是最适合我的魔杖！`,
        url: window.location.href,
      });
    } else {
      alert('分享功能暂不支持，请手动复制链接分享哦！');
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = wandResult.imageUrl;
    link.download = `我的专属魔杖-${wandResult.wood.name}-${wandResult.core.name}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] text-white relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3d2316]/50 via-transparent to-[#1a0f0a]"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20glowing%20particles%20golden%20light&image_size=landscape_16_9')] opacity-30 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4AF37] rounded-full filter blur-[120px] opacity-20 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-4xl animate-magic-appear">
          <button
            onClick={() => navigate('/')}
            className="text-white/80 hover:text-white transition-colors mb-8 text-lg font-medium flex items-center gap-2"
          >
            ← 返回首页
          </button>

          {/* 结果卡片 */}
          <div className="bg-gradient-to-br from-[#3d2316]/80 to-[#2c1810]/80 backdrop-blur-xl rounded-3xl p-10 md:p-12 border-2 border-[#D4AF37]/30 shadow-[0_0_80px_rgba(212,175,55,0.2)]">
            <div className="text-center mb-12">
              <div className="inline-block p-6 rounded-full bg-[#D4AF37]/10 mb-8 animate-float">
                <Wand2 size={80} className="text-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]" />
              </div>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="text-[#D4AF37] animate-sparkle" size={28} />
                <h1 className="font-display text-4xl md:text-5xl font-bold text-[#D4AF37] tracking-wide">
                  你的专属魔杖
                </h1>
                <Sparkles className="text-[#D4AF37] animate-sparkle" size={28} style={{ animationDelay: '0.5s' }} />
              </div>
              
              <p className="text-xl text-white/90 font-medium">✨ 魔杖选择了你！✨</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
              {/* 魔杖图片 */}
              <div className="aspect-square rounded-2xl overflow-hidden border-4 border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.2)] bg-black/20">
                <img
                  src={wandResult.imageUrl}
                  alt={`${wandResult.wood.name}魔杖`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 属性信息 */}
              <div className="space-y-6">
                {/* 木材信息 */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="font-display text-xl font-bold mb-3 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-2">
                    木材：{wandResult.wood.name}
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    {wandResult.wood.description}
                  </p>
                </div>

                {/* 杖芯信息 */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="font-display text-xl font-bold mb-3 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-2">
                    杖芯：{wandResult.core.name}
                  </h3>
                  <p className="text-white/80 leading-relaxed text-sm">
                    {wandResult.core.description}
                  </p>
                </div>

                {/* 基础属性 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 text-center">
                    <h4 className="text-sm text-[#D4AF37]/80 mb-2">长度</h4>
                    <p className="font-bold text-2xl">{wandResult.length} 英寸</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 text-center">
                    <h4 className="text-sm text-[#D4AF37]/80 mb-2">柔韧性</h4>
                    <p className="font-bold text-lg">{wandResult.flexibility}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 详细描述 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-10">
              <h3 className="font-display text-xl font-bold mb-4 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3">
                魔杖介绍
              </h3>
              <p className="text-white/90 leading-relaxed">
                {wandResult.description}
              </p>
            </div>

            {/* 适合的魔法 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-10">
              <h3 className="font-display text-xl font-bold mb-4 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3">
                擅长的魔法
              </h3>
              <div className="flex flex-wrap gap-3">
                {wandResult.suitableMagic.map((magic, index) => (
                  <span
                    key={index}
                    className="px-5 py-2.5 bg-[#D4AF37]/20 rounded-full text-base font-medium backdrop-blur-sm border border-[#D4AF37]/30"
                  >
                    {magic}
                  </span>
                ))}
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <button
                onClick={handleRestart}
                className="flex items-center justify-center gap-2 px-8 py-5 bg-white/15 hover:bg-white/25 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20"
              >
                <RefreshCw size={20} />
                重新测试
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 px-8 py-5 bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#2A0845] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] rounded-full font-bold text-lg transition-all duration-300"
              >
                <Wand2 size={20} />
                保存图片
              </button>
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-8 py-5 bg-white text-[#2A0845] hover:bg-gray-100 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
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

export default WandResult;
