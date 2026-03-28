import React, { useState } from 'react';

const SettingsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<boolean>(true);
  const [cloudSync, setCloudSync] = useState<boolean>(false);
  const [appLock, setAppLock] = useState<boolean>(true);
  
  return (
    <div className="settings-page">
      <h2 style={{ marginBottom: '2rem', fontSize: '20px', textAlign: 'center' }}>设置</h2>
      
      {/* 通用设置 */}
      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '16px' }}>通用设置</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span>通知提醒</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={notifications} 
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span className="slider round"></span>
          </label>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span>深色模式</span>
          <label className="switch">
            <input type="checkbox" />
            <span className="slider round"></span>
          </label>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>语言</span>
          <select style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
            <option>简体中文</option>
            <option>English</option>
          </select>
        </div>
      </div>
      
      {/* 隐私设置 */}
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '16px' }}>隐私设置</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span>应用锁</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={appLock} 
              onChange={(e) => setAppLock(e.target.checked)}
            />
            <span className="slider round"></span>
          </label>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span>云同步</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={cloudSync} 
              onChange={(e) => setCloudSync(e.target.checked)}
            />
            <span className="slider round"></span>
          </label>
        </div>
        
        {cloudSync && (
          <div style={{ marginLeft: '1rem', marginTop: '0.5rem', fontSize: '14px', color: 'var(--text-secondary)' }}>
            <p>云存储选择：</p>
            <select style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border-color)', marginTop: '0.5rem' }}>
              <option>iCloud</option>
              <option>Google Drive</option>
              <option>自托管服务器</option>
            </select>
          </div>
        )}
      </div>
      
      {/* 数据管理 */}
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '16px' }}>数据管理</h3>
        
        <button className="btn btn-secondary" style={{ width: '100%', marginBottom: '1rem' }}>
          导出数据
        </button>
        
        <button className="btn btn-secondary" style={{ width: '100%', marginBottom: '1rem' }}>
          导入数据
        </button>
        
        <button className="btn btn-secondary" style={{ width: '100%' }}>
          清除所有数据
        </button>
      </div>
      
      {/* 关于 */}
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '16px' }}>关于</h3>
        
        <div style={{ marginBottom: '1rem', fontSize: '14px' }}>
          <p>版本：1.0.0</p>
          <p>开发者：离岛团队</p>
          <p>联系邮箱：support@lidao.app</p>
        </div>
        
        <button className="btn btn-secondary" style={{ width: '100%' }}>
          检查更新
        </button>
      </div>
      
      {/* 心理支持资源 */}
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>心理支持资源</h3>
        
        <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
          <p>如果你需要帮助，可以联系以下专业机构：</p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
            <li>心理咨询热线：400-161-9995</li>
            <li>危机干预热线：400-161-9995</li>
            <li>青少年心理咨询：12355</li>
          </ul>
        </div>
      </div>
      

    </div>
  );
};

export default SettingsPage;