import React from 'react';
import { Link } from 'react-router-dom';
import { getSandboxSessions } from '../sandbox/types';
import { getRecords } from '../types';

const ProfilePage: React.FC = () => {
  const records = getRecords();
  const sessions = getSandboxSessions();
  
  const totalRecords = records.length;
  const totalStories = sessions.length;
  
  const avgMood = records.length > 0
    ? (records.reduce((sum, r) => sum + r.mood, 0) / records.length).toFixed(1)
    : '-';
  
  const menuItems = [
    { icon: '📋', label: '历史记录', path: '/history', desc: '查看所有情绪记录' },
    { icon: '⚙️', label: '设置', path: '/settings', desc: '应用偏好设置' },
    { icon: '🔒', label: '隐私', path: '/settings', desc: '数据隐私管理' },
    { icon: '❓', label: '帮助', path: '/settings', desc: '使用指南与帮助' },
    { icon: 'ℹ️', label: '关于', path: '/settings', desc: '关于离岛' },
  ];

  return (
    <div className="page">
      <div style={{
        textAlign: 'center',
        padding: '2rem 1rem',
        background: 'linear-gradient(135deg, var(--primary-color) 0%, #8ba4c7 100%)',
        borderRadius: '16px',
        marginBottom: '1.5rem',
        color: 'white'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px'
        }}>
          🏝️
        </div>
        <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '20px' }}>离岛</h2>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>你的私人情绪岛屿</p>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.75rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          background: 'var(--card-color)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
            {totalRecords}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>情绪记录</div>
        </div>
        <div style={{
          background: 'var(--card-color)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
            {totalStories}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>沙盘故事</div>
        </div>
        <div style={{
          background: 'var(--card-color)',
          padding: '1rem',
          borderRadius: '12px',
          textAlign: 'center',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary-color)' }}>
            {avgMood}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>平均心情</div>
        </div>
      </div>
      
      <div style={{
        background: 'var(--card-color)',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid var(--border-color)'
      }}>
        {menuItems.map((item, index) => (
          <Link
            key={item.label}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              textDecoration: 'none',
              color: 'inherit',
              borderBottom: index < menuItems.length - 1 ? '1px solid var(--border-color)' : 'none'
            }}
          >
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500 }}>{item.label}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {item.desc}
              </div>
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>›</span>
          </Link>
        ))}
      </div>
      
      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: 'var(--light-gray)',
        borderRadius: '12px',
        textAlign: 'center'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
          数据安全存储在本地设备
        </p>
        <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-tertiary)' }}>
          离岛 v1.0.0 · 私人情绪记录工具
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
