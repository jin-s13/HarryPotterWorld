import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Wand2, RefreshCw, User, Book, Sparkles } from 'lucide-react';
import { houses } from '@/constants/houses';
import { wandWoods, wandCores } from '@/constants/wands';

const patronusTypes = [
  '牡鹿', '凤凰', '白鹿', '水獭', '狐狸', '猫头鹰', '灰狼', '独角兽',
  '猫', '狗', '马', '兔子', '松鼠', '海豚', '老鹰', '狼'
];

const WizardCard = () => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    house: 'gryffindor',
    wandWood: 'holly',
    wandCore: 'phoenix',
    wandLength: '11.5',
    patronus: '牡鹿'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRandomize = () => {
    const randomHouse = houses[Math.floor(Math.random() * houses.length)].id;
    const randomWood = wandWoods[Math.floor(Math.random() * wandWoods.length)].id;
    const randomCore = wandCores[Math.floor(Math.random() * wandCores.length)].id;
    const randomLength = (9 + Math.random() * 5).toFixed(1);
    const randomPatronus = patronusTypes[Math.floor(Math.random() * patronusTypes.length)];
    
    setFormData({
      name: `巫师${Math.floor(Math.random() * 1000)}`,
      house: randomHouse,
      wandWood: randomWood,
      wandCore: randomCore,
      wandLength: randomLength,
      patronus: randomPatronus
    });
  };

  const handleDownload = () => {
    if (!cardRef.current) return;
    
    alert('下载功能开发中，您可以截图保存您的巫师名片！');
  };

  const selectedHouse = houses.find(h => h.id === formData.house)!;
  const selectedWood = wandWoods.find(w => w.id === formData.wandWood)!;
  const selectedCore = wandCores.find(c => c.id === formData.wandCore)!;

  return (
    <div className="min-h-screen bg-[#1a0f29] text-white relative overflow-hidden py-12">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2A0845] via-[#1a0f29] to-[#0f0517]"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=old%20parchment%20texture%20magic%20background&image_size=landscape_16_9')] opacity-10"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20golden%20particles%20floating&image_size=landscape_16_9')] opacity-20 animate-particles"></div>
      
      <div className="relative z-10 container mx-auto px-4">
        {/* 返回按钮 */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg font-medium mb-8"
        >
          <ChevronLeft size={20} />
          返回首页
        </button>

        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#D4AF37] tracking-wide mb-4">
            巫师名片生成器
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            创建专属于你的巫师名片，展示你的学院、魔杖和守护神信息
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* 表单区域 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h2 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] flex items-center gap-2">
              <User size={24} />
              填写你的魔法信息
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-[#D4AF37]">巫师姓名</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="输入你的巫师姓名"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-[#D4AF37]">所属学院</label>
                <select
                  name="house"
                  value={formData.house}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                >
                  {houses.map(house => (
                    <option key={house.id} value={house.id} className="bg-[#1a0f29]">
                      {house.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#D4AF37]">魔杖木材</label>
                  <select
                    name="wandWood"
                    value={formData.wandWood}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                  >
                    {wandWoods.map(wood => (
                      <option key={wood.id} value={wood.id} className="bg-[#1a0f29]">
                        {wood.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#D4AF37]">杖芯</label>
                  <select
                    name="wandCore"
                    value={formData.wandCore}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                  >
                    {wandCores.map(core => (
                      <option key={core.id} value={core.id} className="bg-[#1a0f29]">
                        {core.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#D4AF37]">魔杖长度（英寸）</label>
                  <input
                    type="number"
                    name="wandLength"
                    value={formData.wandLength}
                    onChange={handleInputChange}
                    min="9"
                    max="14"
                    step="0.1"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#D4AF37]">守护神</label>
                  <select
                    name="patronus"
                    value={formData.patronus}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                  >
                    {patronusTypes.map(patronus => (
                      <option key={patronus} value={patronus} className="bg-[#1a0f29]">
                        {patronus}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleRandomize}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-lg font-medium transition-all"
                >
                  <RefreshCw size={18} />
                  随机生成
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#2A0845] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] rounded-lg font-medium transition-all"
                >
                  <Download size={18} />
                  下载名片
                </button>
              </div>
            </div>
          </div>

          {/* 名片预览区域 */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6 text-[#D4AF37] flex items-center gap-2">
              <Book size={24} />
              名片预览
            </h2>

            <div 
              ref={cardRef}
              className="bg-gradient-to-br from-[#2A0845] to-[#1a0f29] rounded-2xl p-8 border-2 border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.2)] relative overflow-hidden"
            >
              {/* 背景装饰 */}
              <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20pattern%20subtle%20golden%20texture&image_size=landscape_16_9')] opacity-5"></div>
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4AF37] rounded-full filter blur-[80px] opacity-10"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#4A1075] rounded-full filter blur-[80px] opacity-10"></div>

              <div className="relative z-10">
                {/* 头部 */}
                <div className="text-center mb-8 border-b border-[#D4AF37]/20 pb-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center border-2 border-[#D4AF37]/30">
                    <Wand2 size={48} className="text-[#D4AF37]" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#D4AF37] mb-2">
                    巫师护照
                  </h3>
                  <p className="text-gray-400 text-sm">霍格沃茨魔法学校</p>
                </div>

                {/* 巫师信息 */}
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-[#D4AF37]/20 to-[#E5C158]/20 flex items-center justify-center border border-[#D4AF37]/30 flex-shrink-0">
                      <img 
                        src={selectedHouse.badge} 
                        alt={`${selectedHouse.name}徽章`} 
                        className="w-20 h-20 object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-400 text-sm mb-1">姓名</p>
                      <p className="text-2xl font-bold text-white mb-3">
                        {formData.name || '未填写姓名'}
                      </p>
                      <p className="text-[#D4AF37] font-medium">
                        {selectedHouse.name}学院
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <p className="text-gray-400 text-xs mb-2">魔杖木材</p>
                      <p className="font-medium">{selectedWood.name}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <p className="text-gray-400 text-xs mb-2">杖芯</p>
                      <p className="font-medium">{selectedCore.name}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <p className="text-gray-400 text-xs mb-2">魔杖长度</p>
                      <p className="font-medium">{formData.wandLength} 英寸</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <p className="text-gray-400 text-xs mb-2">守护神</p>
                      <p className="font-medium">{formData.patronus}</p>
                    </div>
                  </div>
                </div>

                {/* 底部印章 */}
                <div className="mt-8 text-center pt-6 border-t border-[#D4AF37]/20">
                  <div className="inline-block p-4 rounded-full border-2 border-[#D4AF37]/30 bg-[#D4AF37]/5">
                    <Sparkles className="text-[#D4AF37]" size={32} />
                  </div>
                  <p className="mt-4 text-[#D4AF37] font-medium text-sm">
                    魔法部认证 · 巫师身份凭证
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-gray-400 text-sm mt-4">
              名片设计参考Wizarding World官方护照样式
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WizardCard;
