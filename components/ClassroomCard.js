"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';

const ClassroomCard = ({ room, powerData, onTogglePower }) => {
  const [isToggling, setIsToggling] = useState(false);

  const data = powerData?.find(p => p.id === room.id) || {
    power: 0,
    isOnline: false,
    error: "데이터 없음"
  };

  const isActive = data.power > 1;
  const powerLevel = Math.min(Math.max((data.power / 100) * 100, 0), 100);

  const handleTogglePower = async () => {
    setIsToggling(true);
    try {
      await onTogglePower(room.id, !isActive);
    } catch (error) {
      console.error("전원 제어 실패:", error);
    } finally {
      setIsToggling(false);
    }
  };

  const getCardStatusClass = () => {
    if (!data.isOnline) return "offline";
    if (isActive) return "active";
    return "inactive";
  };

  const getPowerLevelColor = () => {
    if (data.power < 10) return "#6B7280"; // gray
    if (data.power < 50) return "#10B981"; // green
    if (data.power < 100) return "#F59E0B"; // yellow
    return "#EF4444"; // red
  };

  return (
    <Card className={`classroom-card ${getCardStatusClass()}`}>
      <CardContent className="classroom-card-content">
        {/* 헤더 */}
        <div className="card-header">
          <div className="room-info">
            <h3 className="room-name">{room.name}</h3>
            <span className="room-type">{room.type}</span>
          </div>
          <div className={`status-indicator ${data.isOnline ? 'online' : 'offline'}`}>
            <div className="status-dot"></div>
          </div>
        </div>

        {/* 전력 정보 */}
        <div className="power-info">
          {data.error ? (
            <div className="error-display">
              <span className="error-icon">⚠️</span>
              <span className="error-text">{data.error}</span>
            </div>
          ) : (
            <>
              <div className="power-display">
                <span className="power-value">{data.power.toFixed(1)}</span>
                <span className="power-unit">W</span>
              </div>
              
              {/* 전력 레벨 바 */}
              <div className="power-level-bar">
                <div 
                  className="power-level-fill"
                  style={{ 
                    width: `${powerLevel}%`,
                    backgroundColor: getPowerLevelColor()
                  }}
                ></div>
              </div>
              
              <div className="power-status">
                <span className={`status-text ${isActive ? 'active' : 'inactive'}`}>
                  {isActive ? "사용 중" : "대기 중"}
                </span>
              </div>
            </>
          )}
        </div>

        {/* 제어 버튼 */}
        {data.isOnline && !data.error && (
          <div className="control-section">
            <button
              onClick={handleTogglePower}
              disabled={isToggling}
              className={`power-toggle-btn ${isActive ? 'active' : 'inactive'}`}
            >
              {isToggling ? (
                <span className="loading-spinner">⟳</span>
              ) : (
                <span>{isActive ? '🔌 끄기' : '⚡ 켜기'}</span>
              )}
            </button>
          </div>
        )}
      </CardContent>
      
      <style jsx>{`
        .classroom-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: 2px solid transparent;
          transition: all 0.3s ease;
          height: 100%;
          min-height: 180px;
        }

        .classroom-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px -3px rgba(0, 0, 0, 0.1);
        }

        .classroom-card.active {
          border-color: #10B981;
          background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
        }

        .classroom-card.inactive {
          border-color: #E5E7EB;
        }

        .classroom-card.offline {
          border-color: #EF4444;
          background: linear-gradient(135deg, #ffffff 0%, #fef2f2 100%);
        }

        .classroom-card-content {
          padding: 16px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }

        .room-info {
          flex: 1;
        }

        .room-name {
          font-size: 18px;
          font-weight: 600;
          color: #1F2937;
          margin: 0 0 4px 0;
        }

        .room-type {
          font-size: 12px;
          color: #6B7280;
          background: #F3F4F6;
          padding: 2px 8px;
          border-radius: 4px;
        }

        .status-indicator {
          display: flex;
          align-items: center;
        }

        .status-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #EF4444;
        }

        .status-indicator.online .status-dot {
          background: #10B981;
        }

        .power-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .error-display {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #EF4444;
          font-size: 14px;
        }

        .power-display {
          display: flex;
          align-items: baseline;
          justify-content: center;
          margin-bottom: 12px;
        }

        .power-value {
          font-size: 32px;
          font-weight: 700;
          color: #1F2937;
        }

        .power-unit {
          font-size: 16px;
          color: #6B7280;
          margin-left: 4px;
        }

        .power-level-bar {
          width: 100%;
          height: 6px;
          background: #E5E7EB;
          border-radius: 3px;
          margin-bottom: 8px;
          overflow: hidden;
        }

        .power-level-fill {
          height: 100%;
          border-radius: 3px;
          transition: all 0.3s ease;
        }

        .power-status {
          text-align: center;
        }

        .status-text {
          font-size: 14px;
          font-weight: 500;
        }

        .status-text.active {
          color: #059669;
        }

        .status-text.inactive {
          color: #6B7280;
        }

        .control-section {
          margin-top: 16px;
        }

        .power-toggle-btn {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
        }

        .power-toggle-btn.active {
          background: #FEF3C7;
          color: #D97706;
        }

        .power-toggle-btn.inactive {
          background: #F0F9FF;
          color: #0369A1;
        }

        .power-toggle-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .power-toggle-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .loading-spinner {
          display: inline-block;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Card>
  );
};

export default ClassroomCard;