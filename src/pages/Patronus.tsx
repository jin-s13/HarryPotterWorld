import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wand2, RefreshCw, Download, Share2, Sparkles, Moon, Stars } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const Patronus = () => {
  const navigate = useNavigate();
  const [keywords, setKeywords] = useState('');
  const { patronus, isGenerating, generatePatronus, resetPatronus } = useAppStore();

  const handleGenerate = async () => {
    if (!keywords.trim()) return;
    try {
      await generatePatronus(keywords.trim());
    } catch (error) {
      alert('生成守护神失败，请重试！');
    }
  };

  const handleDownload = () => {
    if (!patronus) return;
    const link = document.createElement('a');
    link.href = patronus.imageUrl;
    link.download = `我的守护神-${patronus.name}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    if (!patronus) return;
    if (navigator.share) {
      navigator.share({
        title: `我的守护神是${patronus.name}！`,
        text: `我召唤出了守护神${patronus.name}！${patronus.description}`,
        url: window.location.href,
      });
    } else {
      alert('分享功能暂不支持，请手动复制链接分享哦！');
    }
  };

  const handleReset = () => {
    resetPatronus();
    setKeywords('');
  };

  return (
    <div className="min-h-screen bg-[#0a0f25] text-white relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a2a6c] via-[#0a0f25] to-[#050714]"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=night%20sky%20stars%20milky%20way%20magic%20background&image_size=landscape_16_9')] bg-cover bg-center opacity-40"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=snow%20particles%20floating%20magic%20transparent&image_size=landscape_16_9')] opacity-30 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#4A90E2] rounded-full filter blur-[100px] opacity-15 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#9b59b6] rounded-full filter blur-[100px] opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-4xl animate-magic-appear">
          <button
            onClick={() => navigate('/')}
            className="text-[#C0C0C0] hover:text-white transition-colors mb-8 text-lg font-medium flex items-center gap-2"
          >
            ← 返回首页
          </button>

          {!patronus ? (
            <div className="bg-gradient-to-br from-[#1A3A80]/70 to-[#0E1A40]/70 backdrop-blur-xl rounded-3xl p-10 md:p-12 border-2 border-[#C0C0C0]/30 shadow-[0_0_60px_rgba(192,192,192,0.2)]">
              <div className="text-center mb-12">
                <div className="w-36 h-36 bg-gradient-to-br from-[#C0C0C0] to-[#E8E8E8] rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse shadow-[0_0_40px_rgba(192,192,192,0.4)]">
                  <Wand2 size={64} className="text-[#0E1A40] animate-wand-wave" />
                </div>
                
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Moon className="text-[#C0C0C0] animate-sparkle" size={32} />
                  <h1 className="font-display text-5xl md:text-6xl font-bold text-[#C0C0C0] tracking-wide">呼神守卫</h1>
                  <Stars className="text-[#C0C0C0] animate-sparkle" size={32} style={{ animationDelay: '0.5s' }} />
                </div>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                  回忆你最快乐的时光，集中注意力，默念咒语"呼神护卫"，召唤专属于你的守护神
                </p>
              </div>

              <div className="space-y-8 max-w-2xl mx-auto">
                <div>
                  <label className="block text-lg font-medium mb-4 text-[#C0C0C0] font-display">
                    请输入关键词（例如：勇敢、猫咪、星空、向日葵）
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="输入代表你最美好回忆的关键词..."
                    className="w-full px-6 py-5 bg-white/5 border-2 border-[#C0C0C0]/30 rounded-xl text-lg placeholder-gray-400 focus:outline-none focus:border-[#C0C0C0] focus:shadow-[0_0_30px_rgba(192,192,192,0.3)] transition-all duration-300 backdrop-blur-sm"
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!keywords.trim() || isGenerating}
                  className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-full font-bold text-lg transition-all duration-500 ${
                    !keywords.trim() || isGenerating
                      ? 'opacity-50 cursor-not-allowed bg-gray-700/50'
                      : 'bg-gradient-to-r from-[#C0C0C0] to-[#E8E8E8] text-[#0E1A40] hover:shadow-[0_0_40px_rgba(192,192,192,0.5)] transform hover:scale-105'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <Sparkles size={20} className="animate-spin" />
                      正在召唤守护神...
                    </>
                  ) : (
                    <>
                      <Wand2 size={20} />
                      呼神护卫！
                    </>
                  )}
                </button>

                <div className="text-center text-gray-400 text-sm mt-8">
                  <p className="flex items-center justify-center gap-2">
                    <Sparkles size={16} className="animate-sparkle" />
                    守护神是你内心最美好回忆的具象化，它会永远守护你
                    <Sparkles size={16} className="animate-sparkle" style={{ animationDelay: '0.5s' }} />
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-[#1A3A80]/70 to-[#0E1A40]/70 backdrop-blur-xl rounded-3xl p-10 md:p-12 border-2 border-[#C0C0C0]/30 shadow-[0_0_80px_rgba(192,192,192,0.3)]">
              <div className="text-center mb-10">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Sparkles className="text-[#C0C0C0] animate-sparkle" size={28} />
                  <h1 className="font-display text-4xl md:text-5xl font-bold text-[#C0C0C0] tracking-wide">
                    你的守护神是 {patronus.name}
                  </h1>
                  <Sparkles className="text-[#C0C0C0] animate-sparkle" size={28} style={{ animationDelay: '0.5s' }} />
                </div>
                <p className="text-xl text-gray-300">✨ 召唤成功！✨</p>
              </div>

              <div className="mb-10 max-w-md mx-auto">
                <div className="aspect-square rounded-2xl overflow-hidden border-4 border-[#C0C0C0] shadow-[0_0_50px_rgba(192,192,192,0.4)] bg-black/20">
                  <img
                    src={patronus.imageUrl}
                    alt={patronus.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-[#C0C0C0]/20 mb-10 max-w-2xl mx-auto">
                <h3 className="font-display text-2xl font-bold mb-4 text-[#C0C0C0] border-b border-[#C0C0C0]/20 pb-3">守护神解读</h3>
                <p className="text-lg leading-relaxed text-gray-200">
                  {patronus.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
                <button
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 rounded-full font-bold transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20"
                >
                  <RefreshCw size={20} />
                  重新召唤
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#C0C0C0] to-[#E8E8E8] text-[#0E1A40] hover:bg-white rounded-full font-bold transition-all duration-300 shadow-[0_0_20px_rgba(192,192,192,0.3)] hover:shadow-[0_0_30px_rgba(192,192,192,0.4)]"
                >
                  <Download size={20} />
                  保存图片
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-[#4A90E2] hover:bg-[#357ABD] rounded-full font-bold transition-all duration-300 shadow-[0_0_20px_rgba(74,144,226,0.3)] hover:shadow-[0_0_30px_rgba(74,144,226,0.4)]"
                >
                  <Share2 size={20} />
                  分享结果
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Patronus;
