import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Record, addRecord, generateId } from '../types';

// 预设情境标签
const presetTags = [
  '服药后', '饭后', '与人冲突', '独处', '睡前', '工作中', '学习中', '运动后', '放松', '社交'
];

// 获取情绪对应的表情
const getEmotionEmoji = (emotion: number): string => {
  if (emotion >= 8) return '😊';
  if (emotion >= 6) return '🙂';
  if (emotion >= 4) return '😐';
  if (emotion >= 2) return '😔';
  return '😢';
};

const RecordPage: React.FC = () => {
  const navigate = useNavigate();
  const [emotion, setEmotion] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [note, setNote] = useState<string>('');
  const [isFullRecord, setIsFullRecord] = useState<boolean>(false);
  const [physicalSignals, setPhysicalSignals] = useState<string[]>([]);
  const [crisisLevel, setCrisisLevel] = useState<string>('无');
  
  // 处理情绪值变化
  const handleEmotionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmotion(parseInt(e.target.value));
  };
  
  // 处理标签选择
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else if (selectedTags.length < 3) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // 处理身体信号选择
  const togglePhysicalSignal = (signal: string) => {
    if (physicalSignals.includes(signal)) {
      setPhysicalSignals(physicalSignals.filter(s => s !== signal));
    } else {
      setPhysicalSignals([...physicalSignals, signal]);
    }
  };
  
  // 处理保存
  const handleSave = () => {
    const now = new Date();
    const record: Record = {
      id: generateId(),
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      emotion: emotion,
      tags: selectedTags,
      note: note,
      physicalSignals: isFullRecord ? physicalSignals : undefined,
      crisisLevel: isFullRecord ? crisisLevel : undefined
    };
    
    addRecord(record);
    alert('记录保存成功！');
    
    // 重置表单
    setEmotion(5);
    setSelectedTags([]);
    setNote('');
    setIsFullRecord(false);
    setPhysicalSignals([]);
    setCrisisLevel('无');
    
    // 跳转到首页
    navigate('/');
  };
  
  return (
    <div className="record-page">
      <h2 style={{ marginBottom: '2rem', fontSize: '20px', textAlign: 'center' }}>记录此刻</h2>
      
      {/* 情绪值选择 */}
      <div style={{ textAlign: 'center' }}>
        <div className="emotion-emoji">{getEmotionEmoji(emotion)}</div>
        <p style={{ marginBottom: '1rem', fontSize: '16px' }}>情绪值: {emotion}/10</p>
        <input
          type="range"
          min="1"
          max="10"
          value={emotion}
          onChange={handleEmotionChange}
          style={{
            width: '100%',
            height: '8px',
            borderRadius: '4px',
            background: 'var(--light-gray)',
            outline: 'none',
            WebkitAppearance: 'none'
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <span>很差</span>
          <span>一般</span>
          <span>很好</span>
        </div>
      </div>
      
      {/* 情境标签 */}
      <div style={{ margin: '2rem 0' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>情境标签（最多选择3个）</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {presetTags.map((tag) => (
            <span
              key={tag}
              className={`tag ${selectedTags.includes(tag) ? 'active' : ''}`}
              onClick={() => toggleTag(tag)}
              style={{ cursor: 'pointer' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      {/* 文字输入 */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>发生了什么？</h3>
        <textarea
          className="input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="记录你的感受..."
          rows={4}
        />
      </div>
      
      {/* 完整记录按钮 */}
      <button
        className="btn btn-secondary"
        style={{ width: '100%', marginBottom: '1rem' }}
        onClick={() => setIsFullRecord(!isFullRecord)}
      >
        {isFullRecord ? '收起完整记录' : '完整记录'}
      </button>
      
      {/* 完整记录内容 */}
      {isFullRecord && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>身体信号</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {['头痛', '乏力', '心慌', '手抖', '胃不适', '其他'].map((signal) => (
              <span
                key={signal}
                className={`tag ${physicalSignals.includes(signal) ? 'active' : ''}`}
                onClick={() => togglePhysicalSignal(signal)}
                style={{ cursor: 'pointer' }}
              >
                {signal}
              </span>
            ))}
          </div>
          
          <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>危机信号</h3>
          <div style={{ marginBottom: '1.5rem' }}>
            {['无', '有，一闪而过', '有，反复出现，但能控制', '有，担心自己可能控制不住'].map((level) => (
              <div key={level} style={{ marginBottom: '0.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    name="crisis" 
                    style={{ marginRight: '0.5rem' }}
                    checked={crisisLevel === level}
                    onChange={() => setCrisisLevel(level)}
                  />
                  <span>{level}</span>
                </label>
              </div>
            ))}
          </div>
          
          <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>添加照片</h3>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ width: '80px', height: '80px', border: '2px dashed var(--border-color)', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                <span style={{ color: 'var(--text-secondary)' }}>+</span>
              </div>
            ))}
          </div>
          
          <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>语音备忘录</h3>
          <button className="btn btn-secondary" style={{ width: '100%' }}>
            开始录音
          </button>
        </div>
      )}
      
      {/* 保存按钮 */}
      <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSave}>
        保存记录
      </button>
    </div>
  );
};

export default RecordPage;