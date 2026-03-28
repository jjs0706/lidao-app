import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SandboxSession, SandboxElement, SandboxAction, getSandboxSessions, addSandboxSession, updateSandboxSession, generateId } from '../sandbox/types';
import { elements, elementCategories, ElementDefinition } from '../sandbox/elements';

const CATEGORY_ICONS: Record<string, string> = {
  mythology: '🐉',
  religion: '⛪',
  nature: '🌳',
  custom: '🎃',
  shape: '🔴',
  number: '🔢',
  people: '👨',
  creature: '🐕',
  building: '🏠',
  treasure: '⭐'
};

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

const SandboxPage: React.FC = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId?: string }>();
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const [session, setSession] = useState<SandboxSession | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedElement, setSelectedElement] = useState<SandboxElement | null>(null);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [canvasScale, setCanvasScale] = useState(1);
  const [canvasOffset, setCanvasOffset] = useState({ x: 0, y: 0 });
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  const canvasSize = { width: 600, height: 600 };
  
  useEffect(() => {
    if (sessionId) {
      const sessions = getSandboxSessions();
      const existingSession = sessions.find(s => s.id === sessionId);
      if (existingSession) {
        setSession(existingSession);
        return;
      }
    }
    
    const newSession: SandboxSession = {
      id: sessionId || generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      actions: [],
      elements: []
    };
    setSession(newSession);
  }, [sessionId]);
  
  useEffect(() => {
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [autoSaveTimer]);
  
  const triggerAutoSave = useCallback(() => {
    setHasUnsavedChanges(true);
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    const timer = setTimeout(() => {
      handleSave(true);
    }, 30000);
    setAutoSaveTimer(timer);
  }, [autoSaveTimer, session]);
  
  const addAction = useCallback((actionType: SandboxAction['actionType'], element: SandboxElement) => {
    if (!session) return;
    
    const newAction: SandboxAction = {
      id: generateId(),
      sessionId: session.id,
      timestamp: new Date().toISOString(),
      actionType,
      elementId: element.id,
      elementName: element.name,
      elementCategory: element.category,
      positionX: element.x,
      positionY: element.y,
      rotation: element.rotation,
      scale: element.scale,
      zIndex: element.zIndex
    };
    
    setSession(prev => prev ? {
      ...prev,
      actions: [...prev.actions, newAction],
      updatedAt: new Date().toISOString()
    } : null);
    
    triggerAutoSave();
  }, [session, triggerAutoSave]);
  
  const handleCategoryClick = (categoryId: string) => {
    if (expandedCategory === categoryId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryId);
    }
  };
  
  const handleElementClick = (elementDef: ElementDefinition) => {
    if (!session || !canvasRef.current) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const centerX = canvasSize.width / 2;
    const centerY = canvasSize.height / 2;
    
    const newElement: SandboxElement = {
      id: generateId(),
      name: elementDef.name,
      category: elementDef.category,
      x: centerX + (Math.random() - 0.5) * 100,
      y: centerY + (Math.random() - 0.5) * 100,
      rotation: 0,
      scale: 1,
      zIndex: session.elements.length + 1
    };
    
    setSession(prev => prev ? {
      ...prev,
      elements: [...prev.elements, newElement],
      updatedAt: new Date().toISOString()
    } : null);
    
    addAction('add', newElement);
    setSelectedElement(newElement);
    setExpandedCategory(null);
  };
  
  const handleCanvasElementMouseDown = (e: React.MouseEvent | React.TouchEvent, element: SandboxElement) => {
    e.stopPropagation();
    e.preventDefault();
    
    setSelectedElement(element);
    setIsDragging(true);
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    setDragStart({
      x: clientX - element.x * canvasScale,
      y: clientY - element.y * canvasScale
    });
  };
  
  const handleCanvasMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !selectedElement || !session || !canvasRef.current) return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (clientX - rect.left) / canvasScale;
    const y = (clientY - rect.top) / canvasScale;
    
    const clampedX = Math.max(0, Math.min(canvasSize.width, x));
    const clampedY = Math.max(0, Math.min(canvasSize.height, y));
    
    const updatedElements = session.elements.map(el => {
      if (el.id === selectedElement.id) {
        return { ...el, x: clampedX, y: clampedY };
      }
      return el;
    });
    
    setSession(prev => prev ? { ...prev, elements: updatedElements } : null);
  };
  
  const handleCanvasMouseUp = () => {
    if (isDragging && selectedElement) {
      addAction('move', selectedElement);
    }
    setIsDragging(false);
  };
  
  const handleLongPress = (e: React.MouseEvent | React.TouchEvent, element: SandboxElement) => {
    e.preventDefault();
    e.stopPropagation();
    
    const clientX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
    const clientY = 'clientY' in e ? e.clientY : e.touches[0].clientY;
    
    setSelectedElement(element);
    setContextMenuPos({ x: clientX, y: clientY });
    setShowContextMenu(true);
  };
  
  const handleRotate = (direction: number) => {
    if (!selectedElement || !session) return;
    
    const newRotation = (selectedElement.rotation + direction + 360) % 360;
    const updatedElements = session.elements.map(el => {
      if (el.id === selectedElement.id) {
        return { ...el, rotation: newRotation };
      }
      return el;
    });
    
    const updatedElement = { ...selectedElement, rotation: newRotation };
    setSession(prev => prev ? { ...prev, elements: updatedElements } : null);
    setSelectedElement(updatedElement);
    addAction('rotate', updatedElement);
    setShowContextMenu(false);
  };
  
  const handleScale = (delta: number) => {
    if (!selectedElement || !session) return;
    
    const newScale = Math.max(0.5, Math.min(2, selectedElement.scale + delta));
    const updatedElements = session.elements.map(el => {
      if (el.id === selectedElement.id) {
        return { ...el, scale: newScale };
      }
      return el;
    });
    
    const updatedElement = { ...selectedElement, scale: newScale };
    setSession(prev => prev ? { ...prev, elements: updatedElements } : null);
    setSelectedElement(updatedElement);
    addAction('scale', updatedElement);
    setShowContextMenu(false);
  };
  
  const handleDeleteElement = () => {
    if (!selectedElement || !session) return;
    
    addAction('delete', selectedElement);
    
    const updatedElements = session.elements.filter(el => el.id !== selectedElement.id);
    setSession(prev => prev ? { ...prev, elements: updatedElements } : null);
    setSelectedElement(null);
    setShowContextMenu(false);
  };
  
  const handleBringToFront = () => {
    if (!selectedElement || !session) return;
    
    const maxZ = Math.max(...session.elements.map(el => el.zIndex), 0);
    const updatedElements = session.elements.map(el => {
      if (el.id === selectedElement.id) {
        return { ...el, zIndex: maxZ + 1 };
      }
      return el;
    });
    
    const updatedElement = { ...selectedElement, zIndex: maxZ + 1 };
    setSession(prev => prev ? { ...prev, elements: updatedElements } : null);
    setSelectedElement(updatedElement);
    setShowContextMenu(false);
  };
  
  const handleSave = (silent: boolean = false) => {
    if (!session) return;
    
    const sessions = getSandboxSessions();
    const existingIndex = sessions.findIndex(s => s.id === session.id);
    
    if (existingIndex >= 0) {
      sessions[existingIndex] = session;
    } else {
      sessions.unshift(session);
    }
    
    localStorage.setItem('lidao_sandbox_sessions', JSON.stringify(sessions));
    setHasUnsavedChanges(false);
    
    if (!silent) {
      alert('保存成功！');
    }
  };
  
  const handleClear = () => {
    if (!session) return;
    if (confirm('确定要清空画布吗？')) {
      setSession(prev => prev ? {
        ...prev,
        elements: [],
        actions: [],
        updatedAt: new Date().toISOString()
      } : null);
      setSelectedElement(null);
    }
  };
  
  const handleExport = () => {
    if (!session) return;
    const data = JSON.stringify(session, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sandbox-${session.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowMoreMenu(false);
  };
  
  const handleBack = () => {
    if (hasUnsavedChanges) {
      if (confirm('有未保存的更改，是否保存？')) {
        handleSave(false);
      }
    }
    navigate('/stories');
  };
  
  if (!session) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>加载中...</div>;
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      background: '#faf8f5',
      overflow: 'hidden'
    }}>
      {/* 顶部栏 */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.75rem 1rem',
        background: 'white',
        borderBottom: '1px solid #eee',
        flexShrink: 0
      }}>
        <button
          onClick={handleBack}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            color: '#666'
          }}
        >
          ← 返回
        </button>
        
        <h2 style={{ fontSize: '16px', margin: 0, fontWeight: 600 }}>
          沙盘故事
          {hasUnsavedChanges && <span style={{ color: '#ff9800', marginLeft: '0.5rem' }}>●</span>}
        </h2>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '18px',
              cursor: 'pointer',
              padding: '0.25rem 0.5rem'
            }}
          >
            ⋯
          </button>
          <button
            onClick={() => handleSave(false)}
            style={{
              background: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '0.4rem 0.8rem',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            保存
          </button>
        </div>
        
        {showMoreMenu && (
          <div style={{
            position: 'absolute',
            top: '50px',
            right: '1rem',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
            overflow: 'hidden',
            zIndex: 100
          }}>
            <button
              onClick={handleClear}
              style={{
                display: 'block',
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              🗑️ 清空画布
            </button>
            <button
              onClick={handleExport}
              style={{
                display: 'block',
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              📤 导出数据
            </button>
          </div>
        )}
      </div>
      
      {/* 画布区域 */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          padding: '1rem'
        }}
        onClick={() => {
          setSelectedElement(null);
          setShowContextMenu(false);
          setShowMoreMenu(false);
        }}
      >
        <div
          ref={canvasRef}
          style={{
            width: canvasSize.width,
            height: canvasSize.height,
            background: 'linear-gradient(135deg, #f5f1e6 0%, #e8dcc8 100%)',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            position: 'relative',
            transform: `scale(${canvasScale})`,
            transformOrigin: 'center',
            touchAction: 'none'
          }}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
          onTouchMove={handleCanvasMouseMove}
          onTouchEnd={handleCanvasMouseUp}
        >
          {/* 沙子纹理 */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
            borderRadius: '12px',
            pointerEvents: 'none'
          }} />
          
          {/* 绘制元素 */}
          {session.elements.map(element => {
            const elementDef = elements.find(el => el.name === element.name);
            const isSelected = selectedElement?.id === element.id;
            
            return (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: element.x - 20,
                  top: element.y - 20,
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: `${24 * element.scale}px`,
                  cursor: isDragging ? 'grabbing' : 'grab',
                  transform: `rotate(${element.rotation}deg)`,
                  zIndex: element.zIndex,
                  transition: isDragging ? 'none' : 'transform 0.1s',
                  userSelect: 'none',
                  WebkitUserSelect: 'none'
                }}
                onMouseDown={(e) => handleCanvasElementMouseDown(e, element)}
                onTouchStart={(e) => handleCanvasElementMouseDown(e, element)}
                onContextMenu={(e) => handleLongPress(e, element)}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '8px',
                  background: isSelected ? 'rgba(107, 144, 199, 0.15)' : 'transparent',
                  border: isSelected ? '2px solid var(--primary-color)' : '2px solid transparent'
                }}>
                  {elementDef?.icon || '📦'}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* 缩放控制 */}
        <div style={{
          position: 'absolute',
          right: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <button
            onClick={() => setCanvasScale(Math.min(1.5, canvasScale + 0.1))}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid #ddd',
              background: 'white',
              fontSize: '18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            +
          </button>
          <div style={{
            textAlign: 'center',
            fontSize: '11px',
            color: '#999'
          }}>
            {Math.round(canvasScale * 100)}%
          </div>
          <button
            onClick={() => setCanvasScale(Math.max(0.5, canvasScale - 0.1))}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid #ddd',
              background: 'white',
              fontSize: '18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            −
          </button>
        </div>
      </div>
      
      {/* 底部工具栏 */}
      <div style={{
        background: 'white',
        borderTop: '1px solid #eee',
        flexShrink: 0
      }}>
        {/* 一级分类 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          padding: '0.5rem 0.25rem'
        }}>
          {elementCategories.slice(0, 6).map(category => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.5rem',
                background: expandedCategory === category.id ? 'rgba(107, 144, 199, 0.1)' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                minWidth: '48px'
              }}
            >
              <span style={{ fontSize: '20px' }}>{CATEGORY_ICONS[category.id]}</span>
              <span style={{ fontSize: '11px', color: '#666' }}>{CATEGORY_NAMES[category.id]}</span>
            </button>
          ))}
          <button
            onClick={() => setExpandedCategory(expandedCategory ? null : 'more')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.5rem',
              background: expandedCategory === 'more' ? 'rgba(107, 144, 199, 0.1)' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              minWidth: '48px'
            }}
          >
            <span style={{ fontSize: '20px' }}>📋</span>
            <span style={{ fontSize: '11px', color: '#666' }}>更多</span>
          </button>
        </div>
        
        {/* 二级元素面板 */}
        {expandedCategory && (
          <div style={{
            background: '#f9f9f9',
            borderTop: '1px solid #eee',
            padding: '0.75rem',
            maxHeight: '140px',
            overflowY: 'auto'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              {(expandedCategory === 'more' ? elementCategories.slice(6) : [elementCategories.find(c => c.id === expandedCategory)!])
                .filter(Boolean)
                .flatMap(category => 
                  elements
                    .filter(el => el.category === category.id)
                    .map(element => (
                      <button
                        key={element.id}
                        onClick={() => handleElementClick(element)}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.5rem',
                          background: 'white',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          minWidth: '60px',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--primary-color)';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = '#ddd';
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <span style={{ fontSize: '20px' }}>{element.icon}</span>
                        <span style={{ fontSize: '10px', color: '#666', maxWidth: '50px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {element.name}
                        </span>
                      </button>
                    ))
                )}
            </div>
          </div>
        )}
      </div>
      
      {/* 长按菜单 */}
      {showContextMenu && selectedElement && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 998
            }}
            onClick={() => setShowContextMenu(false)}
          />
          <div style={{
            position: 'fixed',
            left: contextMenuPos.x,
            top: contextMenuPos.y,
            transform: 'translate(-50%, -50%)',
            background: 'white',
            borderRadius: '50%',
            padding: '0.5rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            <button
              onClick={() => handleRotate(-15)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#f0f0f0',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="逆时针旋转"
            >
              ↺
            </button>
            <button
              onClick={() => handleRotate(15)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#f0f0f0',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="顺时针旋转"
            >
              ↻
            </button>
            <button
              onClick={() => handleScale(0.1)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#f0f0f0',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="放大"
            >
              🔍+
            </button>
            <button
              onClick={() => handleScale(-0.1)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#f0f0f0',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="缩小"
            >
              🔍−
            </button>
            <button
              onClick={handleBringToFront}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#e3f2fd',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="置于顶层"
            >
              ⬆️
            </button>
            <button
              onClick={handleDeleteElement}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#ffebee',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="删除"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SandboxPage;
