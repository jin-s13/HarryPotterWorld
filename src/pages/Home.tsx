import { Link } from 'react-router-dom';
import { GraduationCap, Wand2, Moon, Sparkles, Book, ScrollText, User } from 'lucide-react';
import { houses } from '@/constants/houses';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#1a0829] text-white relative overflow-hidden">
      {/* 魔法粒子背景 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2A0845] via-[#1a0829] to-[#0f0517]"></div>
      
      {/* 漂浮蜡烛效果 */}
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=floating%20candles%20magic%20particles%20transparent%20background&image_size=landscape_16_9')] opacity-30 animate-particles"></div>
      
      {/* 霍格沃茨城堡背景 */}
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=hogwarts%20castle%20silhouette%20night%20sky%20stars%20magic&image_size=landscape_16_9')] bg-bottom bg-no-repeat bg-cover opacity-20"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full filter blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4A1075] rounded-full filter blur-[120px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        {/* 标题区域 */}
        <div className="text-center mb-16 animate-magic-appear">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Sparkles className="text-[#D4AF37] animate-sparkle" size={32} />
            <h1 className="font-display text-6xl md:text-8xl font-bold text-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.6)] tracking-wide">
              霍格沃茨魔法学院
            </h1>
            <Sparkles className="text-[#D4AF37] animate-sparkle" size={32} style={{ animationDelay: '0.5s' }} />
          </div>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto leading-relaxed">
            魔法世界的大门已经为你敞开，选择你的冒险，开启属于你的传奇旅程
          </p>
        </div>

        {/* 游戏卡片区域 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 w-full max-w-6xl">
          {/* 学院帽测试卡片 */}
          <Link 
            to="/quiz" 
            className="group relative bg-gradient-to-br from-[#2A0845]/80 to-[#4A1075]/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#D4AF37]/30 shadow-[0_0_40px_rgba(212,175,55,0.2)] hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-all duration-700 transform hover:-translate-y-4 hover:border-[#D4AF37]/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 bg-gradient-to-br from-[#D4AF37] to-[#E5C158] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.4)] group-hover:scale-110 animate-glow">
                <ScrollText size={48} className="text-[#2A0845]" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-4 text-[#D4AF37] tracking-wide">学院帽测试</h2>
              <p className="text-gray-300 mb-6 text-base leading-relaxed">
                回答一系列魔法问题，让古老的分院帽探寻你内心的特质，为你选择最适合的霍格沃茨学院
              </p>
              <div className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#2A0845] px-8 py-3 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-300 group-hover:scale-105">
                开启分院仪式
              </div>
            </div>
          </Link>

          {/* 魔杖测试卡片 */}
          <Link 
            to="/wand" 
            className="group relative bg-gradient-to-br from-[#2c1810]/80 to-[#3d2316]/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#8B4513]/30 shadow-[0_0_40px_rgba(139,69,19,0.2)] hover:shadow-[0_0_60px_rgba(139,69,19,0.4)] transition-all duration-700 transform hover:-translate-y-4 hover:border-[#8B4513]/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B4513]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(139,69,19,0.4)] group-hover:scale-110 animate-glow" style={{ animationDelay: '0.25s' }}>
                <Wand2 size={48} className="text-[#fff8e1]" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-4 text-[#D2B48C] tracking-wide">魔杖测试</h2>
              <p className="text-gray-300 mb-6 text-base leading-relaxed">
                回答关于你性格和魔法偏好的问题，找到最适合你的专属魔杖，开启你的魔法之旅
              </p>
              <div className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(139,69,19,0.5)] transition-all duration-300 group-hover:scale-105">
                选择魔杖
              </div>
            </div>
          </Link>

          {/* 呼神守卫卡片 */}
          <Link 
            to="/patronus" 
            className="group relative bg-gradient-to-br from-[#0E1A40]/80 to-[#1A3A80]/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#C0C0C0]/30 shadow-[0_0_40px_rgba(192,192,192,0.2)] hover:shadow-[0_0_60px_rgba(192,192,192,0.4)] transition-all duration-700 transform hover:-translate-y-4 hover:border-[#C0C0C0]/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#C0C0C0]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 bg-gradient-to-br from-[#C0C0C0] to-[#E8E8E8] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(192,192,192,0.4)] group-hover:scale-110 animate-glow" style={{ animationDelay: '0.5s' }}>
                <Moon size={48} className="text-[#0E1A40]" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-4 text-[#C0C0C0] tracking-wide">呼神守卫</h2>
              <p className="text-gray-300 mb-6 text-base leading-relaxed">
                唤醒你内心最美好的回忆，召唤专属于你的守护神，驱散摄魂怪带来的黑暗与恐惧
              </p>
              <div className="bg-gradient-to-r from-[#C0C0C0] to-[#E8E8E8] text-[#0E1A40] px-8 py-3 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(192,192,192,0.5)] transition-all duration-300 group-hover:scale-105">
                召唤守护神
              </div>
            </div>
          </Link>
        </div>

        {/* 功能入口卡片组 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mb-16">
          {/* 咒语大全入口 */}
          <Link 
            to="/spells" 
            className="group relative bg-gradient-to-br from-[#1a2a6c]/80 to-[#2A0845]/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#9b59b6]/30 shadow-[0_0_40px_rgba(155,89,182,0.2)] hover:shadow-[0_0_60px_rgba(155,89,182,0.4)] transition-all duration-700 transform hover:-translate-y-2 hover:border-[#9b59b6]/80"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#9b59b6] to-[#8e44ad] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(155,89,182,0.4)] group-hover:scale-110 animate-glow">
                <Book size={40} className="text-white" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-4 text-[#f1c40f] tracking-wide">魔法咒语大全</h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                探索霍格沃茨的魔法咒语，从基础的荧光闪烁到强大的不可饶恕咒
              </p>
              <div className="bg-gradient-to-r from-[#9b59b6] to-[#8e44ad] text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(155,89,182,0.5)] transition-all duration-300 group-hover:scale-105 w-full">
                查看咒语
              </div>
            </div>
          </Link>

          {/* 巫师名片入口 */}
          <Link 
            to="/wizard-card" 
            className="group relative bg-gradient-to-br from-[#2c3e50]/80 to-[#34495e]/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#f39c12]/30 shadow-[0_0_40px_rgba(243,156,18,0.2)] hover:shadow-[0_0_60px_rgba(243,156,18,0.4)] transition-all duration-700 transform hover:-translate-y-2 hover:border-[#f39c12]/80"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#f39c12] to-[#e67e22] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-all duration-500 shadow-[0_0_30px_rgba(243,156,18,0.4)] group-hover:scale-110 animate-glow">
                <User size={40} className="text-white" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-4 text-[#f39c12] tracking-wide">巫师名片生成器</h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                创建专属于你的巫师名片，展示你的学院、魔杖和守护神信息
              </p>
              <div className="bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(243,156,18,0.5)] transition-all duration-300 group-hover:scale-105 w-full">
                创建名片
              </div>
            </div>
          </Link>
        </div>

        {/* 学院展示区域 */}
        <div className="w-full max-w-5xl animate-magic-appear" style={{ animationDelay: '0.5s' }}>
          <h3 className="font-display text-3xl font-bold text-center mb-12 text-[#D4AF37] tracking-wide flex items-center justify-center gap-3">
            <Sparkles size={24} className="animate-sparkle" />
            四大魔法学院
            <Sparkles size={24} className="animate-sparkle" style={{ animationDelay: '0.5s' }} />
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {houses.map((house, index) => (
              <Link 
                key={house.id}
                to={`/house/${house.id}`}
                className={`bg-gradient-to-br ${house.gradient} rounded-2xl p-8 text-center border-2 border-white/10 hover:border-white/30 transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] animate-float cursor-pointer`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-24 h-24 mx-auto mb-6 filter drop-shadow-lg flex items-center justify-center">
                  <img 
                    src={house.badge} 
                    alt={`${house.name}徽章`} 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <h4 className="font-display text-2xl font-bold mb-4">{house.name}</h4>
                <div className="text-sm text-gray-200 opacity-90 space-y-1">
                  {house.traits.slice(0, 3).map((trait, i) => (
                    <div key={i} className="px-3 py-1 bg-white/10 rounded-full inline-block mx-1 mb-2">
                      {trait}
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center text-gray-400 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Sparkles size={16} className="animate-sparkle" />
            魔法世界期待你的冒险
            <Sparkles size={16} className="animate-sparkle" style={{ animationDelay: '0.5s' }} />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
