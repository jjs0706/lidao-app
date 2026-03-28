import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SandboxSession, getSandboxSessions, deleteSandboxSession } from '../sandbox/types';

const SandboxHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<SandboxSession[]>([]);
  
  useEffect(() => {
    loadSessions();
  }, []);
  
  const loadSessions = () => {
    setSessions(getSandboxSessions());
  };
  
  const handleDeleteSession = (id: string) => {
    if (confirm('确定要删除这个沙盘会话吗？')) {
      deleteSandboxSession(id);
      loadSessions();
    }
  };
  
  const handleViewSession = (session: SandboxSession) => {
    // 这里可以实现查看会话的功能
    alert(`查看沙盘会话: ${new Date(session.createdAt).toLocaleString()}`);
  };
  
  return (
    <div className="sandbox-history-page">
      <h2 style={{ marginBottom: '2rem', fontSize: '20px', textAlign: 'center' }}>沙盘历史</h2>
      
      {sessions.length > 0 ? (
        <div>
          {sessions.map(session => (
            <div key={session.id} className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '16px', marginBottom: '0.5rem' }}>
                    {new Date(session.createdAt).toLocaleString()}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    元素数量: {session.elements.length} | 操作次数: {session.actions.length}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '12px' }}
                    onClick={() => handleViewSession(session)}
                  >
                    查看
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '12px' }}
                    onClick={() => handleDeleteSession(session.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {session.elements.slice(0, 5).map(element => (
                  <span key={element.id} className="tag">
                    {element.name}
                  </span>
                ))}
                {session.elements.length > 5 && (
                  <span className="tag">+{session.elements.length - 5} 更多</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>还没有沙盘记录</p>
          <button 
            className="btn btn-primary" 
            style={{ marginTop: '1rem' }}
            onClick={() => navigate('/sandbox')}
          >
            创建第一个沙盘
          </button>
        </div>
      )}
      
      <button 
        className="btn btn-primary" 
        style={{ width: '100%', marginTop: '2rem' }}
        onClick={() => navigate('/sandbox')}
      >
        新建沙盘
      </button>
    </div>
  );
};

export default SandboxHistoryPage;