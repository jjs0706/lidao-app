import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SandboxSession, getSandboxSessions, deleteSandboxSession } from '../sandbox/types';

const StoryListPage: React.FC = () => {
  const navigate = useNavigate();
  const [stories, setStories] = useState<SandboxSession[]>([]);
  const [showNewStoryModal, setShowNewStoryModal] = useState(false);
  
  useEffect(() => {
    loadStories();
  }, []);
  
  const loadStories = () => {
    const sessions = getSandboxSessions();
    setStories(sessions);
  };
  
  const handleNewStory = () => {
    setShowNewStoryModal(true);
  };
  
  const handleSelectTool = (tool: string) => {
    setShowNewStoryModal(false);
    if (tool === 'sandbox') {
      navigate('/sandbox-edit');
    }
  };
  
  const handleOpenStory = (sessionId: string) => {
    navigate(`/sandbox-edit/${sessionId}`);
  };
  
  const handleDeleteStory = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这个故事吗？')) {
      deleteSandboxSession(sessionId);
      loadStories();
    }
  };
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const getElementCount = (session: SandboxSession) => {
    return session.elements.length;
  };
  
  const getCategoryPreview = (session: SandboxSession) => {
    const categories = new Set(session.elements.map(el => el.category));
    const categoryNames: Record<string, string> = {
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
    return Array.from(categories).slice(0, 3).map(c => categoryNames[c] || c).join(' · ');
  };

  return (
    <div className="page">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <h1 style={{ fontSize: '24px', margin: 0 }}>我的故事</h1>
        <button
          className="btn btn-primary"
          onClick={handleNewStory}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem'
          }}
        >
          <span style={{ fontSize: '18px' }}>+</span>
          <span>新建故事</span>
        </button>
      </div>
      
      {stories.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '1rem' }}>📖</div>
          <p style={{ marginBottom: '1rem' }}>还没有故事</p>
          <p style={{ fontSize: '14px', marginBottom: '1.5rem' }}>
            点击上方"新建故事"开始创作你的心理沙盘故事
          </p>
          <button
            className="btn btn-primary"
            onClick={handleNewStory}
          >
            开始创作
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem'
        }}>
          {stories.map(story => (
            <div
              key={story.id}
              onClick={() => handleOpenStory(story.id)}
              style={{
                background: 'var(--card-color)',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: '1px solid var(--border-color)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                height: '140px',
                background: 'linear-gradient(135deg, #f5f1e6 0%, #e8dcc8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{
                  fontSize: '48px',
                  opacity: 0.8
                }}>
                  🏖️
                </div>
                <div style={{
                  position: 'absolute',
                  top: '0.5rem',
                  right: '0.5rem',
                  background: 'rgba(255,255,255,0.9)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  沙盘
                </div>
                <button
                  onClick={(e) => handleDeleteStory(story.id, e)}
                  style={{
                    position: 'absolute',
                    top: '0.5rem',
                    left: '0.5rem',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  🗑️
                </button>
              </div>
              
              <div style={{ padding: '1rem' }}>
                <h3 style={{
                  fontSize: '16px',
                  margin: '0 0 0.5rem 0',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  沙盘故事 · {formatDate(story.createdAt)}
                </h3>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  marginBottom: '0.5rem'
                }}>
                  <span>{getElementCount(story)} 个元素</span>
                  <span>{story.actions.length} 次操作</span>
                </div>
                
                {story.elements.length > 0 && (
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-secondary)'
                  }}>
                    {getCategoryPreview(story)}
                  </div>
                )}
                
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginTop: '0.5rem'
                }}>
                  最后编辑: {formatDate(story.updatedAt)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {showNewStoryModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowNewStoryModal(false)}
        >
          <div
            style={{
              background: 'var(--card-color)',
              borderRadius: '16px',
              padding: '1.5rem',
              width: '90%',
              maxWidth: '400px'
            }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '18px' }}>选择叙事工具</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                onClick={() => handleSelectTool('sandbox')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  background: 'var(--light-gray)',
                  border: '2px solid var(--border-color)',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '32px' }}>🏖️</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>沙盘模拟</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    通过摆放元素进行心理投射
                  </div>
                </div>
              </button>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                background: 'var(--light-gray)',
                borderRadius: '12px',
                opacity: 0.5,
                cursor: 'not-allowed'
              }}>
                <span style={{ fontSize: '32px' }}>🎨</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>连环画</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    即将推出
                  </div>
                </div>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                background: 'var(--light-gray)',
                borderRadius: '12px',
                opacity: 0.5,
                cursor: 'not-allowed'
              }}>
                <span style={{ fontSize: '32px' }}>🃏</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>卡片排序</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    即将推出
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setShowNewStoryModal(false)}
              style={{
                width: '100%',
                marginTop: '1rem',
                padding: '0.75rem',
                background: 'transparent',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryListPage;
