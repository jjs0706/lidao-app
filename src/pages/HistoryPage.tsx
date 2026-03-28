import React, { useState, useEffect } from 'react';
import { Record, getRecords, deleteRecord } from '../types';

// 获取情绪对应的表情
const getEmotionEmoji = (emotion: number): string => {
  if (emotion >= 8) return '😊';
  if (emotion >= 6) return '🙂';
  if (emotion >= 4) return '😐';
  if (emotion >= 2) return '😔';
  return '😢';
};

// 生成日历数据
const generateCalendarDays = () => {
  const days = [];
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  
  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    days.push({
      date: currentDate,
      isCurrentMonth: currentDate.getMonth() === month,
      isToday: currentDate.toDateString() === today.toDateString()
    });
  }
  
  return days;
};

const HistoryPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [calendarDays] = useState(generateCalendarDays());
  const [records, setRecords] = useState<Record[]>([]);
  
  useEffect(() => {
    loadRecords();
  }, []);
  
  const loadRecords = () => {
    setRecords(getRecords());
  };
  
  // 过滤选中日期的记录
  const filteredRecords = records.filter(record => record.date === selectedDate);
  
  // 处理日期选择
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date.toISOString().split('T')[0]);
  };
  
  // 处理删除记录
  const handleDeleteRecord = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      deleteRecord(id);
      loadRecords();
    }
  };
  
  return (
    <div className="history-page">
      <h2 style={{ marginBottom: '2rem', fontSize: '20px', textAlign: 'center' }}>历史记录</h2>
      
      {/* 日历视图 */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '16px' }}>2026年3月</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '14px' }}>←</button>
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '14px' }}>→</button>
          </div>
        </div>
        
        {/* 星期标题 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '0.5rem' }}>
          {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
            <div key={index} style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
              {day}
            </div>
          ))}
        </div>
        
        {/* 日历天数 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.25rem' }}>
          {calendarDays.map((day, index) => {
            const dateStr = day.date.toISOString().split('T')[0];
            const hasRecords = records.some(record => record.date === dateStr);
            const recordCount = records.filter(record => record.date === dateStr).length;
            
            return (
              <div
                key={index}
                onClick={() => handleDateSelect(day.date)}
                style={{
                  height: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  backgroundColor: selectedDate === dateStr ? 'var(--primary-color)' : day.isToday ? 'var(--light-gray)' : 'transparent',
                  color: selectedDate === dateStr ? 'white' : day.isCurrentMonth ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}
              >
                <span style={{ fontSize: '14px' }}>{day.date.getDate()}</span>
                {hasRecords && (
                  <span style={{ fontSize: '10px', marginTop: '2px', opacity: selectedDate === dateStr ? 1 : 0.7 }}>
                    {recordCount}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* 当日记录列表 */}
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>
          {selectedDate} 的记录 ({filteredRecords.length}条)
        </h3>
        
        {filteredRecords.length > 0 ? (
          <div>
            {filteredRecords.map((record) => (
              <div key={record.id} className="history-item">
                <div className="history-emotion">
                  {getEmotionEmoji(record.emotion)}
                </div>
                <div className="history-content">
                  <div className="history-time">{record.time}</div>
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
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '12px' }}>编辑</button>
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '12px' }}
                    onClick={() => handleDeleteRecord(record.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            该日期暂无记录
          </div>
        )}
      </div>
      
      {/* 补记按钮 */}
      <button className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
        补记记录
      </button>
    </div>
  );
};

export default HistoryPage;