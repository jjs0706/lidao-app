import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Record, getRecords } from '../types';

// 获取情绪对应的表情
const getEmotionEmoji = (emotion: number): string => {
  if (emotion >= 8) return '😊';
  if (emotion >= 6) return '🙂';
  if (emotion >= 4) return '😐';
  if (emotion >= 2) return '😔';
  return '😢';
};

// 格式化时间显示
const formatTime = (date: string, time: string): string => {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (date === today) {
    return `今天 ${time}`;
  } else if (date === yesterday) {
    return `昨天 ${time}`;
  } else {
    return `${date} ${time}`;
  }
};

// 获取欢迎语
const getWelcomeMessage = (): string => {
  const hour = new Date().getHours();
  if (hour < 6) return '夜深了，注意休息';
  if (hour < 12) return '早上好，新的一天开始了';
  if (hour < 18) return '下午好，记得放松一下';
  return '晚上好，今天过得怎么样';
};

const HomePage: React.FC = () => {
  const [welcomeMessage, setWelcomeMessage] = useState<string>('');
  const [recentRecords, setRecentRecords] = useState<Record[]>([]);
  const location = useLocation();
  
  useEffect(() => {
    setWelcomeMessage(getWelcomeMessage());
    loadRecords();
  }, [location]);
  
  const loadRecords = () => {
    const records = getRecords();
    setRecentRecords(records.slice(0, 3));
  };
  
  return (
    <div className="home-page">
      <h1 className="welcome">{welcomeMessage}</h1>
      
      <Link to="/record">
        <button className="record-btn">记录此刻</button>
      </Link>
      
      <div className="card">
        <h2 style={{ marginBottom: '1rem', fontSize: '18px' }}>最近记录</h2>
        {recentRecords.length > 0 ? (
          recentRecords.map((record) => (
            <div key={record.id} className="history-item">
              <div className="history-emotion">
                {getEmotionEmoji(record.emotion)}
              </div>
              <div className="history-content">
                <div className="history-time">{formatTime(record.date, record.time)}</div>
                <div className="history-tags">
                  {record.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                {record.note && (
                  <div style={{ marginTop: '0.5rem', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {record.note}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            还没有记录，点击上方按钮开始记录吧！
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;