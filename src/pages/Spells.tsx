import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, Book, Sparkles, Shield, Zap, Heart, Star } from 'lucide-react';

// 咒语数据
const spells = [
  {
    id: 1,
    name: 'Expelliarmus',
    chineseName: '除你武器',
    type: 'duel',
    description: '决斗中最常用的咒语，可以使对手的武器飞出，如果施法足够强大，甚至可以将对手击飞。',
    effect: '解除对手武装',
    difficulty: '简单',
    color: '#FF6B6B',
    icon: <Zap size={24} />
  },
  {
    id: 2,
    name: 'Wingardium Leviosa',
    chineseName: '羽加迪姆勒维奥萨',
    type: 'charm',
    description: '使物体漂浮起来的咒语，是一年级新生必须掌握的基础咒语。挥动魔杖时要记得是"一挥一抖"。',
    effect: '使物体漂浮',
    difficulty: '简单',
    color: '#4ECDC4',
    icon: <Star size={24} />
  },
  {
    id: 3,
    name: 'Expecto Patronum',
    chineseName: '呼神护卫',
    type: 'defense',
    description: '召唤出守护神的强大防御咒语，需要集中精神想着最快乐的回忆，可以驱赶摄魂怪。',
    effect: '召唤守护神',
    difficulty: '极难',
    color: '#95E1D3',
    icon: <Shield size={24} />
  },
  {
    id: 4,
    name: 'Avada Kedavra',
    chineseName: '阿瓦达索命',
    type: 'dark',
    description: '三大不可饶恕咒之一，能够瞬间杀死对手，没有任何破解方法，只会留下一道绿色的闪光。',
    effect: ' instant death',
    difficulty: '极难',
    color: '#45B7D1',
    icon: <Zap size={24} />
  },
  {
    id: 5,
    name: 'Lumos',
    chineseName: '荧光闪烁',
    type: 'utility',
    description: '使魔杖顶端发出光亮，像手电筒一样照亮周围的环境，是非常实用的日常咒语。',
    effect: '魔杖发光',
    difficulty: '简单',
    color: '#FFEAA7',
    icon: <Sparkles size={24} />
  },
  {
    id: 6,
    name: 'Obliviate',
    chineseName: '一忘皆空',
    type: 'charm',
    description: '可以修改他人的记忆，魔法部的傲罗经常用这个咒语来消除麻瓜看到魔法的记忆。',
    effect: '消除记忆',
    difficulty: '中等',
    color: '#DDA0DD',
    icon: <Book size={24} />
  },
  {
    id: 7,
    name: 'Protego',
    chineseName: '盔甲护身',
    type: 'defense',
    description: '创造出一个隐形的盾牌，能够偏转对手的咒语，是非常重要的防御咒语。',
    effect: '魔法护盾',
    difficulty: '中等',
    color: '#98D8C8',
    icon: <Shield size={24} />
  },
  {
    id: 8,
    name: 'Crucio',
    chineseName: '钻心剜骨',
    type: 'dark',
    description: '三大不可饶恕咒之一，能够给对手造成难以忍受的剧痛，长期使用会造成永久性的伤害。',
    effect: '造成剧痛',
    difficulty: '极难',
    color: '#F7DC6F',
    icon: <Zap size={24} />
  },
  {
    id: 9,
    name: 'Imperio',
    chineseName: '魂魄出窍',
    type: 'dark',
    description: '三大不可饶恕咒之一，能够完全控制他人的意志，让对方按照你的意愿行事。',
    effect: '控制他人',
    difficulty: '极难',
    color: '#BB8FCE',
    icon: <Star size={24} />
  },
  {
    id: 10,
    name: 'Alohomora',
    chineseName: '阿拉霍洞开',
    type: 'utility',
    description: '可以打开上锁的门和窗户，小偷巫师最爱的咒语，霍格沃茨的很多门对这个咒语免疫。',
    effect: '打开门锁',
    difficulty: '简单',
    color: '#85C1E9',
    icon: <Book size={24} />
  },
  {
    id: 11,
    name: 'Riddikulus',
    chineseName: '滑稽滑稽',
    type: 'defense',
    description: '用来对付博格特的咒语，需要你用想象力把可怕的博格特变成可笑的样子。',
    effect: '击退博格特',
    difficulty: '中等',
    color: '#F8C471',
    icon: <Sparkles size={24} />
  },
  {
    id: 12,
    name: 'Episkey',
    chineseName: '愈合如初',
    type: 'healing',
    description: '治愈轻伤的咒语，可以很快地治愈骨折、割伤等不太严重的伤害。',
    effect: '治愈轻伤',
    difficulty: '中等',
    color: '#82E0AA',
    icon: <Heart size={24} />
  }
];

// 咒语分类
const categories = [
  { id: 'all', name: '全部咒语', icon: <Book size={18} /> },
  { id: 'defense', name: '防御咒', icon: <Shield size={18} /> },
  { id: 'charm', name: '普通魔咒', icon: <Sparkles size={18} /> },
  { id: 'duel', name: '决斗咒', icon: <Zap size={18} /> },
  { id: 'dark', name: '黑魔法', icon: <Star size={18} /> },
  { id: 'utility', name: '实用咒', icon: <Book size={18} /> },
  { id: 'healing', name: '治愈咒', icon: <Heart size={18} /> }
];

const Spells = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSpells = spells.filter(spell => {
    const matchesSearch = spell.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         spell.chineseName.includes(searchTerm) ||
                         spell.description.includes(searchTerm);
    const matchesCategory = selectedCategory === 'all' || spell.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#1a0f29] text-white relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2A0845] via-[#1a0f29] to-[#0f0517]"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=ancient%20spell%20book%20pages%20magic%20parchment%20texture&image_size=landscape_16_9')] opacity-10"></div>
      <div className="absolute inset-0 bg-[url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=magic%20sparkles%20floating%20golden%20particles&image_size=landscape_16_9')] opacity-20 animate-particles"></div>
      
      {/* 光晕效果 */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#D4AF37] rounded-full filter blur-[100px] opacity-15 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#4A1075] rounded-full filter blur-[100px] opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* 顶部导航 */}
        <div className="mb-8">
          <Link to="/" className="flex items-center gap-2 text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg font-medium mb-6">
            <ChevronLeft size={20} />
            返回首页
          </Link>
          
          <div className="text-center mb-12">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#D4AF37] tracking-wide mb-4">
              魔法咒语大全
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              探索霍格沃茨学生必备的魔法咒语，从基础的荧光闪烁到强大的呼神护卫，掌握魔法世界的力量
            </p>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="max-w-4xl mx-auto mb-10 space-y-6">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#D4AF37]" size={20} />
            <input
              type="text"
              placeholder="搜索咒语名称或描述..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-[#D4AF37]/30 rounded-xl text-lg placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] focus:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 backdrop-blur-sm"
            />
          </div>

          {/* 分类标签 */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#D4AF37] text-[#2A0845] shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                    : 'bg-white/5 border border-white/20 hover:bg-white/10 hover:border-[#D4AF37]/50'
                }`}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* 咒语列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredSpells.map((spell) => (
            <div
              key={spell.id}
              className="bg-gradient-to-br from-[#2A0845]/70 to-[#1a0f29]/70 backdrop-blur-md rounded-2xl p-6 border-2 border-white/10 hover:border-[#D4AF37]/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start gap-4 mb-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${spell.color}20`, borderColor: spell.color }}
                >
                  <div style={{ color: spell.color }}>
                    {spell.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    {spell.name}
                  </h3>
                  <p className="text-[#D4AF37] font-medium text-sm">
                    {spell.chineseName}
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: `${spell.color}20`, color: spell.color }}>
                  {spell.difficulty}
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {spell.description}
              </p>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">效果：</span>
                  <span className="text-white">{spell.effect}</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-white/10 text-xs">
                  {categories.find(c => c.id === spell.type)?.name}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSpells.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">没有找到符合条件的咒语，请尝试其他搜索词。</p>
          </div>
        )}

        {/* 底部提示 */}
        <div className="text-center mt-16 text-gray-400 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Sparkles size={16} className="animate-sparkle" />
            咒语的威力取决于施法者的意志力和 concentration
            <Sparkles size={16} className="animate-sparkle" style={{ animationDelay: '0.5s' }} />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Spells;
