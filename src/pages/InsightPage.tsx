import React, { useState, useEffect } from 'react';
import { getRecords } from '../types';
import { getSandboxSessions, SandboxSession } from '../sandbox/types';

const CATEGORY_NAMES: Record<string, string> = {
  mythology: '神话',
  religion: '宗教',
  nature: '自然',
  custom: '风俗',
  shape: '形状',
  number: '数字',
  people: '人物',
  creature: '动物',
  building: '建筑',
  treasure: '器物'
};

const CATEGORY_COLORS: Record<string, string> = {
  mythology: '#9c27b0',
  religion: '#673ab7',
  nature: '#4caf50',
  custom: '#ff9800',
  shape: '#2196f3',
  number: '#00bcd4',
  people: '#e91e63',
  creature: '#8bc34a',
  building: '#795548',
  treasure: '#ffc107'
};

const InsightPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('emotion');
  const [records, setRecords] = useState<any[]>([]);
  const [sandboxSessions, setSandboxSessions] = useState<SandboxSession[]>([]);
  
  useEffect(() => {
    setRecords(getRecords());
    setSandboxSessions(getSandboxSessions());
  }, []);
  
  const recentRecords = records.slice(0, 7);
  
  const emotionData = recentRecords.map(r => ({
    date: new Date(r.timestamp).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
    value: r.mood
  }));
  
  const tagMap: Record<string, { total: number; count: number }> = {};
  records.forEach(r => {
    r.tags.forEach((tag: string) => {
      if (!tagMap[tag]) {
        tagMap[tag] = { total: 0, count: 0 };
      }
      tagMap[tag].total += r.mood;
      tagMap[tag].count += 1;
    });
  });
  
  const tagData = Object.entries(tagMap)
    .map(([tag, data]) => ({ tag, avgEmotion: data.total / data.count }))
    .sort((a, b) => b.avgEmotion - a.avgEmotion)
    .slice(0, 5);
  
  const recentSandboxes = sandboxSessions.slice(0, 3);
  
  const getCategoryStats = (session: SandboxSession) => {
    const stats: Record<string, number> = {};
    session.elements.forEach(el => {
      stats[el.category] = (stats[el.category] || 0) + 1;
    });
    return stats;
  };
  
  const getAllCategoryStats = () => {
    const stats: Record<string, number> = {};
    sandboxSessions.forEach(session => {
      session.elements.forEach(el => {
        stats[el.category] = (stats[el.category] || 0) + 1;
      });
    });
    return stats;
  };
  
  const getPositionHeatmap = () => {
    const gridSize = 6;
    const heatmap: number[][] = Array(gridSize).fill(null).map(() => Array(gridSize).fill(0));
    
    sandboxSessions.forEach(session => {
      session.elements.forEach(el => {
        const gridX = Math.min(Math.floor(el.x / 100), gridSize - 1);
        const gridY = Math.min(Math.floor(el.y / 100), gridSize - 1);
        if (gridX >= 0 && gridY >= 0) {
          heatmap[gridY][gridX]++;
        }
      });
    });
    
    return heatmap;
  };

  return (
    <div className="page">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '20px' }}>洞察</h2>
      
      {/* 切换标签 */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.5rem'
      }}>
        <button
          onClick={() => setActiveTab('emotion')}
          style={{
            flex: 1,
            padding: '0.75rem',
            background: activeTab === 'emotion' ? 'var(--primary-color)' : 'var(--light-gray)',
            color: activeTab === 'emotion' ? 'white' : 'var(--text-primary)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          情绪分析
        </button>
        <button
          onClick={() => setActiveTab('sandbox')}
          style={{
            flex: 1,
            padding: '0.75rem',
            background: activeTab === 'sandbox' ? 'var(--primary-color)' : 'var(--light-gray)',
            color: activeTab === 'sandbox' ? 'white' : 'var(--text-primary)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          沙盘分析
        </button>
      </div>
      
      {activeTab === 'emotion' ? (
        <>
          {/* 情绪曲线图 */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>情绪趋势</h3>
            {emotionData.length > 0 ? (
              <div style={{ height: '180px' }}>
                <svg width="100%" height="100%" viewBox="0 0 500 180">
                  <defs>
                    <linearGradient id="emotionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(107, 144, 199, 0.2)" />
                      <stop offset="100%" stopColor="rgba(107, 144, 199, 0)" />
                    </linearGradient>
                  </defs>
                  <g stroke="var(--light-gray)" strokeWidth="1" opacity="0.5">
                    <line x1="50" y1="20" x2="450" y2="20" />
                    <line x1="50" y1="60" x2="450" y2="60" />
                    <line x1="50" y1="100" x2="450" y2="100" />
                    <line x1="50" y1="140" x2="450" y2="140" />
                  </g>
                  {emotionData.length > 1 && (
                    <>
                      <path
                        d={emotionData.map((point, index) => {
                          const x = 50 + (index * (400 / (emotionData.length - 1)));
                          const y = 140 - ((point.value / 10) * 120);
                          return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke="var(--primary-color)"
                        strokeWidth="3"
                      />
                      <path
                        d={`${emotionData.map((point, index) => {
                          const x = 50 + (index * (400 / (emotionData.length - 1)));
                          const y = 140 - ((point.value / 10) * 120);
                          return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                        }).join(' ')} L ${50 + ((emotionData.length - 1) * (400 / (emotionData.length - 1)))} 140 L 50 140 Z`}
                        fill="url(#emotionGradient)"
                      />
                    </>
                  )}
                  {emotionData.map((point, index) => {
                    const x = 50 + (index * (400 / Math.max(emotionData.length - 1, 1)));
                    const y = 140 - ((point.value / 10) * 120);
                    return (
                      <g key={index}>
                        <circle cx={x} cy={y} r="5" fill="var(--primary-color)" />
                        <text x={x} y={y - 10} textAnchor="middle" fontSize="11" fill="var(--text-primary)">
                          {point.value}
                        </text>
                        <text x={x} y={160} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
                          {point.date}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                暂无情绪记录数据
              </div>
            )}
          </div>
          
          {/* 标签分析 */}
          {tagData.length > 0 && (
            <div className="card" style={{ marginTop: '1rem' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>标签分析</h3>
              <div style={{ height: '150px' }}>
                <svg width="100%" height="100%" viewBox="0 0 500 150">
                  {tagData.map((item, index) => {
                    const x = 60 + (index * 80);
                    const barHeight = (item.avgEmotion / 10) * 100;
                    return (
                      <g key={index}>
                        <rect
                          x={x - 25}
                          y={120 - barHeight}
                          width="50"
                          height={barHeight}
                          fill="var(--secondary-color)"
                          rx="4"
                        />
                        <text x={x} y={120 - barHeight - 8} textAnchor="middle" fontSize="11" fill="var(--text-primary)">
                          {item.avgEmotion.toFixed(1)}
                        </text>
                        <text x={x} y={140} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
                          {item.tag.length > 4 ? item.tag.slice(0, 4) + '..' : item.tag}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          )}
          
          {/* 统计摘要 */}
          <div className="card" style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>统计摘要</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {records.length}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>总记录</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {records.length > 0 ? (records.reduce((sum, r) => sum + r.mood, 0) / records.length).toFixed(1) : '-'}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>平均心情</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {records.filter(r => r.mood <= 3).length}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>低落天数</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* 沙盘主题词云 */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>元素主题分布</h3>
            {sandboxSessions.length > 0 ? (
              <>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  {Object.entries(getAllCategoryStats()).map(([category, count]) => (
                    <div
                      key={category}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.5rem 0.75rem',
                        background: `${CATEGORY_COLORS[category]}20`,
                        borderRadius: '16px',
                        fontSize: '13px'
                      }}
                    >
                      <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: CATEGORY_COLORS[category]
                      }} />
                      <span>{CATEGORY_NAMES[category]}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{count}</span>
                    </div>
                  ))}
                </div>
                
                {/* 饼图 */}
                <div style={{ height: '150px', display: 'flex', justifyContent: 'center' }}>
                  <svg width="150" height="150" viewBox="0 0 150 150">
                    {(() => {
                      const stats = getAllCategoryStats();
                      const total = Object.values(stats).reduce((a, b) => a + b, 0);
                      let currentAngle = 0;
                      
                      return Object.entries(stats).map(([category, count]) => {
                        const angle = (count / total) * 360;
                        const startAngle = currentAngle;
                        const endAngle = currentAngle + angle;
                        currentAngle = endAngle;
                        
                        const x1 = 75 + 60 * Math.cos((startAngle - 90) * Math.PI / 180);
                        const y1 = 75 + 60 * Math.sin((startAngle - 90) * Math.PI / 180);
                        const x2 = 75 + 60 * Math.cos((endAngle - 90) * Math.PI / 180);
                        const y2 = 75 + 60 * Math.sin((endAngle - 90) * Math.PI / 180);
                        
                        const largeArc = angle > 180 ? 1 : 0;
                        
                        return (
                          <path
                            key={category}
                            d={`M 75 75 L ${x1} ${y1} A 60 60 0 ${largeArc} 1 ${x2} ${y2} Z`}
                            fill={CATEGORY_COLORS[category]}
                            opacity="0.8"
                          />
                        );
                      });
                    })()}
                  </svg>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                暂无沙盘数据
              </div>
            )}
          </div>
          
          {/* 位置热力图 */}
          {sandboxSessions.length > 0 && (
            <div className="card" style={{ marginTop: '1rem' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>元素位置热力图</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, 1fr)',
                gap: '2px',
                aspectRatio: '1',
                maxWidth: '240px',
                margin: '0 auto'
              }}>
                {getPositionHeatmap().map((row, y) =>
                  row.map((count, x) => {
                    const maxCount = Math.max(...getPositionHeatmap().flat());
                    const intensity = maxCount > 0 ? count / maxCount : 0;
                    return (
                      <div
                        key={`${x}-${y}`}
                        style={{
                          background: `rgba(107, 144, 199, ${0.1 + intensity * 0.8})`,
                          borderRadius: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: intensity > 0.5 ? 'white' : 'var(--text-secondary)'
                        }}
                      >
                        {count > 0 ? count : ''}
                      </div>
                    );
                  })
                )}
              </div>
              <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                颜色越深表示元素放置越密集
              </p>
            </div>
          )}
          
          {/* 最近沙盘 */}
          <div className="card" style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>最近沙盘</h3>
            {recentSandboxes.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {recentSandboxes.map(session => {
                  const stats = getCategoryStats(session);
                  const dominantCategory = Object.entries(stats).sort((a, b) => b[1] - a[1])[0];
                  
                  return (
                    <div
                      key={session.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem',
                        background: 'var(--light-gray)',
                        borderRadius: '8px'
                      }}
                    >
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #f5f1e6 0%, #e8dcc8 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>
                        🏖️
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: 500 }}>
                          {session.elements.length} 个元素
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                          {new Date(session.createdAt).toLocaleDateString('zh-CN')}
                          {dominantCategory && ` · 主要: ${CATEGORY_NAMES[dominantCategory[0]]}`}
                        </div>
                      </div>
                      <div style={{
                        display: 'flex',
                        gap: '0.25rem'
                      }}>
                        {Object.entries(stats).slice(0, 3).map(([cat, count]) => (
                          <span
                            key={cat}
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: CATEGORY_COLORS[cat]
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-secondary)' }}>
                暂无沙盘记录
              </div>
            )}
          </div>
          
          {/* 沙盘统计 */}
          <div className="card" style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>沙盘统计</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {sandboxSessions.length}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>沙盘总数</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {sandboxSessions.reduce((sum, s) => sum + s.elements.length, 0)}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>元素总数</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
                  {sandboxSessions.length > 0 
                    ? Math.round(sandboxSessions.reduce((sum, s) => sum + s.elements.length, 0) / sandboxSessions.length)
                    : 0}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>平均元素</div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default InsightPage;
