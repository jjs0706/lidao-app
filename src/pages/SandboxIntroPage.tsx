import React from 'react';
import { useNavigate } from 'react-router-dom';

const SandboxIntroPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="sandbox-intro-page" style={{ padding: '1rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>
        🏖️ 沙盘模拟
      </h1>

      {/* 心理学介绍 */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          什么是心理沙盘？
        </h2>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          沙盘游戏（Sandplay Therapy）是一种非语言性的心理治疗方法，由瑞士心理学家多拉·卡尔夫（Dora Kalff）创立。
          它源于荣格心理学理论，通过让来访者在沙盘中自由摆放微缩模型，来表达内心世界、探索潜意识、促进自我疗愈。
        </p>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          沙盘提供了一个安全的空间，让你无需用语言描述复杂的情感和经历，而是通过具象化的方式呈现内心的风景。
          每一个摆放的元素、每一个位置的选择，都承载着独特的心理意义。
        </p>
      </div>

      {/* 沙盘模具分类 */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          沙盘模具分类
        </h2>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          我们的沙盘模具库包含200+个模型，涵盖十大类别：
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {[
            { icon: '🏛️', name: '神话传说', desc: '神话人物、传说生物、古老符号' },
            { icon: '🕯️', name: '文化宗教', desc: '宗教建筑、仪式用品、文化符号' },
            { icon: '🌍', name: '自然物质', desc: '山川河流、日月星辰、矿物宝石' },
            { icon: '🎭', name: '风俗行为', desc: '日常活动、社交场景、仪式行为' },
            { icon: '🎨', name: '颜色形状', desc: '几何图形、色彩元素、抽象符号' },
            { icon: '🔢', name: '数字方位', desc: '数字符号、方向指示、空间标记' },
            { icon: '👥', name: '人物人体', desc: '各类人物、身体部位、表情姿态' },
            { icon: '🌿', name: '植物动物', desc: '花草树木、飞禽走兽、海洋生物' },
            { icon: '🏠', name: '建筑设施', desc: '房屋建筑、交通工具、基础设施' },
            { icon: '💎', name: '珍宝器物', desc: '珠宝首饰、魔法道具、珍贵物品' }
          ].map((category, index) => (
            <div key={index} style={{ 
              padding: '1rem', 
              backgroundColor: 'var(--light-gray)', 
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '0.5rem' }}>{category.icon}</div>
              <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{category.name}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{category.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 童心的重要性 */}
      <div className="card" style={{ marginBottom: '2rem', backgroundColor: 'rgba(107, 144, 199, 0.1)' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '1rem', color: 'var(--primary-color)' }}>
          💫 最重要的设置：一颗童心
        </h2>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          沙盘游戏最重要的一项设置是看不见的，那就是一颗<strong>"童心"</strong>。
        </p>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          这里讲的童心不仅仅是我们日常生活中常提到的喜欢新鲜事物、爱玩这样的童心，
          更重要的是能够<strong>不受约束</strong>，<strong>不过多考虑</strong>，
          可以<strong>自发地进行游戏</strong>的心态。
        </p>
        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          当你进入沙盘世界时，请放下评判和分析，让直觉引导你的双手。
          没有对错，没有应该与不应该，只有此时此刻内心真实的呈现。
        </p>
      </div>

      {/* 使用指南 */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          如何使用沙盘？
        </h2>
        <ol style={{ lineHeight: '2', color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>
          <li>找一个安静的时刻，让自己放松下来</li>
          <li>深呼吸几次，感受当下的情绪状态</li>
          <li>浏览元素库，选择那些吸引你的元素</li>
          <li>跟随直觉，将元素摆放在沙盘中</li>
          <li>不需要解释为什么，只需要跟随内心的感觉</li>
          <li>完成后，可以花点时间观察你的创作</li>
          <li>保存沙盘，记录当下的感受</li>
        </ol>
      </div>

      {/* 开始按钮 */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button 
          className="btn btn-primary" 
          style={{ 
            padding: '1rem 2rem', 
            fontSize: '18px',
            marginBottom: '1rem',
            width: '100%'
          }}
          onClick={() => navigate('/sandbox')}
        >
          🏖️ 开始沙盘游戏
        </button>
        <button 
          className="btn btn-secondary" 
          style={{ width: '100%' }}
          onClick={() => navigate('/sandbox-history')}
        >
          📚 查看历史沙盘
        </button>
      </div>
    </div>
  );
};

export default SandboxIntroPage;