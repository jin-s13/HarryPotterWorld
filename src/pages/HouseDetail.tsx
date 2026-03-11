import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Book, Trophy, Star } from 'lucide-react';
import { houses } from '@/constants/houses';

const HouseDetail = () => {
  const { houseId } = useParams<{ houseId: string }>();
  const navigate = useNavigate();
  const house = houses.find(h => h.id === houseId);

  if (!house) {
    navigate('/');
    return null;
  }

  // 学院代表动物
  const animalNames: Record<string, string> = {
    gryffindor: '狮子',
    slytherin: '蛇',
    hufflepuff: '獾',
    ravenclaw: '鹰'
  };

  // 学院代表元素
  const elements: Record<string, string> = {
    gryffindor: '火',
    slytherin: '水',
    hufflepuff: '土',
    ravenclaw: '空气'
  };

  // 学院创始人
  const founders: Record<string, string> = {
    gryffindor: '戈德里克·格兰芬多',
    slytherin: '萨拉查·斯莱特林',
    hufflepuff: '赫尔加·赫奇帕奇',
    ravenclaw: '罗伊纳·拉文克劳'
  };

  // 学院公共休息室位置
  const commonRooms: Record<string, string> = {
    gryffindor: '格兰芬多塔七楼，入口处挂着胖夫人的肖像',
    slytherin: '地牢，位于黑湖下方，有绿色灯光和石刻装饰',
    hufflepuff: '城堡厨房旁边，入口在一排酒桶后面',
    ravenclaw: '拉文克劳塔，位于城堡西侧，需要回答谜语才能进入'
  };

  // 学院幽灵
  const ghosts: Record<string, string> = {
    gryffindor: '差点没头的尼克',
    slytherin: '血腥男爵',
    hufflepuff: '胖修士',
    ravenclaw: '格雷女士（海莲娜·拉文克劳）'
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${house.gradient} text-white relative overflow-hidden`}>
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent to-black/40"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20glowing%20particles%20golden%20light&image_size=landscape_16_9')] opacity-20 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-white rounded-full filter blur-[120px] opacity-15 animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* 返回按钮 */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-lg font-medium mb-8"
        >
          <ChevronLeft size={20} />
          返回首页
        </button>

        <div className="max-w-4xl mx-auto">
          {/* 头部信息 */}
          <div className="text-center mb-12">
            <div className="inline-block p-8 rounded-full bg-white/10 mb-8 animate-float">
              <div className="w-48 h-48 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                <img 
                  src={house.badge} 
                  alt={`${house.name}徽章`} 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="text-[#D4AF37] animate-sparkle" size={32} />
              <h1 className="font-display text-5xl md:text-6xl font-bold tracking-wide">
                {house.name}学院
              </h1>
              <Star className="text-[#D4AF37] animate-sparkle" size={32} style={{ animationDelay: '0.5s' }} />
            </div>
            
            <p className="text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
              {house.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* 基础信息卡片 */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <h3 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3 flex items-center gap-2">
                <Book size={24} />
                基础信息
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/70">代表动物</span>
                  <span className="font-medium">{animalNames[house.id]}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">代表元素</span>
                  <span className="font-medium">{elements[house.id]}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">创始人</span>
                  <span className="font-medium">{founders[house.id]}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">学院幽灵</span>
                  <span className="font-medium">{ghosts[house.id]}</span>
                </div>
              </div>
            </div>

            {/* 公共休息室卡片 */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <h3 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3 flex items-center gap-2">
                <Users size={24} />
                公共休息室
              </h3>
              <p className="text-white/90 leading-relaxed">
                {commonRooms[house.id]}
              </p>
            </div>
          </div>

          {/* 学院特质卡片 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 mb-10">
            <h3 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3 flex items-center gap-2">
              <Star size={24} />
              学院特质
            </h3>
            <div className="flex flex-wrap gap-3">
              {house.traits.map((trait, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-white/15 rounded-full text-base font-medium backdrop-blur-sm border border-white/10"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* 知名校友卡片 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 mb-10">
            <h3 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] border-b border-[#D4AF37]/20 pb-3 flex items-center gap-2">
              <Trophy size={24} />
              知名校友
            </h3>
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

          {/* 底部提示 */}
          <div className="text-center text-white/70 text-sm">
            <p className="flex items-center justify-center gap-2">
              <Star size={16} className="animate-sparkle" />
              {house.name}学院欢迎每一位拥有对应特质的巫师
              <Star size={16} className="animate-sparkle" style={{ animationDelay: '0.5s' }} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HouseDetail;
