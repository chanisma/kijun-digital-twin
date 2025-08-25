"use client";

import React, { useState, useEffect } from 'react';
import { FLOORS, API_CONFIG, ALL_CLASSROOMS } from '../config/classrooms';
import { getAllDevicesStatus, controlDevicePower } from '../services/smartthingsApi';
import ClassroomCard from './ClassroomCard';

const SmartSchoolDashboard = () => {
  const [powerData, setPowerData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState('all');

  // 데이터 페칭 함수
  const fetchAllPowerData = async () => {
    try {
      setError(null);
      const results = await getAllDevicesStatus(ALL_CLASSROOMS);
      setPowerData(results);
      setLastUpdate(new Date());
    } catch (err) {
      console.error("Failed to fetch power data:", err);
      setError("데이터를 가져오는 중 오류가 발생했습니다");
    } finally {
      setIsLoading(false);
    }
  };

  // 전원 제어 함수
  const handleTogglePower = async (deviceId, powerOn) => {
    try {
      const result = await controlDevicePower(deviceId, powerOn);
      
      if (result.success) {
        // 성공 시 해당 디바이스의 상태만 업데이트
        setPowerData(prevData =>
          prevData.map(device =>
            device.id === deviceId
              ? { ...device, ...result.updatedStatus }
              : device
          )
        );
      } else {
        // 실패 시 에러 표시
        console.error("Power control failed:", result.error);
        alert(`전원 제어 실패: ${result.error}`);
      }
    } catch (error) {
      console.error("Power control error:", error);
      alert("전원 제어 중 오류가 발생했습니다");
    }
  };

  // 초기 로드 및 정기 업데이트
  useEffect(() => {
    fetchAllPowerData();
    
    const intervalId = setInterval(fetchAllPowerData, API_CONFIG.refreshInterval);
    
    return () => clearInterval(intervalId);
  }, []);

  // 통계 계산
  const getStatistics = () => {
    const totalRooms = powerData.length;
    const activeRooms = powerData.filter(room => room.power > 1).length;
    const totalPower = powerData.reduce((sum, room) => sum + (room.power || 0), 0);
    const onlineRooms = powerData.filter(room => room.isOnline).length;

    return { totalRooms, activeRooms, totalPower, onlineRooms };
  };

  const stats = getStatistics();

  if (error && powerData.length === 0) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>⚠️ 연결 오류</h2>
          <p>{error}</p>
          <button onClick={fetchAllPowerData} className="retry-btn">
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="smart-school-dashboard">
      {/* 헤더 */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">🏫 스마트 학교 전력 관리</h1>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-label">총 교실</span>
              <span className="stat-value">{stats.totalRooms}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">사용 중</span>
              <span className="stat-value active">{stats.activeRooms}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">총 전력</span>
              <span className="stat-value">{stats.totalPower.toFixed(1)}W</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">온라인</span>
              <span className="stat-value online">{stats.onlineRooms}</span>
            </div>
          </div>
        </div>
        
        {lastUpdate && (
          <div className="update-info">
            최종 업데이트: {lastUpdate.toLocaleTimeString()}
            {isLoading && <span className="loading-indicator">⟳</span>}
          </div>
        )}
      </header>

      {/* 층 필터 */}
      <div className="floor-filter">
        <button
          className={`filter-btn ${selectedFloor === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedFloor('all')}
        >
          전체 보기
        </button>
        {Object.entries(FLOORS).map(([floorNum, floor]) => (
          <button
            key={floorNum}
            className={`filter-btn ${selectedFloor === floorNum ? 'active' : ''}`}
            onClick={() => setSelectedFloor(floorNum)}
            style={{ '--floor-color': floor.color }}
          >
            {floor.name}
          </button>
        ))}
      </div>

      {/* 층별 교실 표시 */}
      <div className="floors-container">
        {Object.entries(FLOORS)
          .filter(([floorNum]) => selectedFloor === 'all' || selectedFloor === floorNum)
          .map(([floorNum, floor]) => (
            <div key={floorNum} className="floor-section">
              <div 
                className="floor-header"
                style={{ '--floor-color': floor.color }}
              >
                <h2 className="floor-title">{floor.name}</h2>
                <div className="floor-stats">
                  {(() => {
                    const floorData = powerData.filter(p => 
                      floor.rooms.some(r => r.id === p.id)
                    );
                    const activeCount = floorData.filter(p => p.power > 1).length;
                    const totalPower = floorData.reduce((sum, p) => sum + (p.power || 0), 0);
                    
                    return (
                      <>
                        <span>{activeCount}/{floor.rooms.length} 사용 중</span>
                        <span>{totalPower.toFixed(1)}W</span>
                      </>
                    );
                  })()}
                </div>
              </div>
              
              <div className="classrooms-grid">
                {floor.rooms.map(room => (
                  <ClassroomCard
                    key={room.id}
                    room={room}
                    powerData={powerData}
                    onTogglePower={handleTogglePower}
                  />
                ))}
              </div>
            </div>
          ))}
      </div>

      <style jsx>{`
        .smart-school-dashboard {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .dashboard-header {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 16px;
        }

        .dashboard-title {
          font-size: 32px;
          font-weight: 700;
          color: #1a202c;
          margin: 0;
        }

        .header-stats {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-label {
          font-size: 12px;
          color: #718096;
          font-weight: 500;
        }

        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
        }

        .stat-value.active {
          color: #38a169;
        }

        .stat-value.online {
          color: #3182ce;
        }

        .update-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #718096;
          font-size: 14px;
          border-top: 1px solid #e2e8f0;
          padding-top: 16px;
        }

        .loading-indicator {
          animation: spin 1s linear infinite;
        }

        .floor-filter {
          display: flex;
          gap: 12px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 12px 24px;
          border: 2px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .filter-btn.active {
          background: var(--floor-color, #3182ce);
          color: white;
          border-color: var(--floor-color, #3182ce);
        }

        .floors-container {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .floor-section {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .floor-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 3px solid var(--floor-color);
        }

        .floor-title {
          font-size: 24px;
          font-weight: 600;
          color: var(--floor-color);
          margin: 0;
        }

        .floor-stats {
          display: flex;
          gap: 16px;
          color: #718096;
          font-weight: 500;
        }

        .classrooms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .error-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        }

        .error-message {
          background: white;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          text-align: center;
          max-width: 400px;
        }

        .error-message h2 {
          color: #e53e3e;
          margin-bottom: 16px;
        }

        .retry-btn {
          margin-top: 16px;
          padding: 12px 24px;
          background: #3182ce;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
        }

        .retry-btn:hover {
          background: #2c5282;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .smart-school-dashboard {
            padding: 16px;
          }

          .dashboard-title {
            font-size: 24px;
          }

          .header-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .header-stats {
            width: 100%;
            justify-content: space-between;
          }

          .floor-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .classrooms-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default SmartSchoolDashboard;