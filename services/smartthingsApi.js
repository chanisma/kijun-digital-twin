import axios from 'axios';
import { API_CONFIG } from '../config/classrooms';

// SmartThings API 클라이언트 설정
const apiClient = axios.create({
  baseURL: API_CONFIG.baseUrl,
  headers: {
    'Authorization': `Bearer ${API_CONFIG.token}`,
    'Content-Type': 'application/json'
  }
});

// 디바이스 상태 조회
export const getDeviceStatus = async (deviceId) => {
  try {
    const response = await apiClient.get(`/${deviceId}/status`);
    
    if (response.data?.components?.main?.powerMeter?.power) {
      const powerValue = response.data.components.main.powerMeter.power.value;
      const switchState = response.data.components.main.switch?.switch?.value || 'off';
      
      return {
        id: deviceId,
        power: powerValue,
        isOnline: true,
        switchState: switchState,
        timestamp: new Date().toISOString()
      };
    } else {
      return {
        id: deviceId,
        power: 0,
        isOnline: false,
        error: "데이터 형식 오류"
      };
    }
  } catch (error) {
    console.error(`Device ${deviceId} status fetch error:`, error);
    return {
      id: deviceId,
      power: 0,
      isOnline: false,
      error: error.response ? `API 오류: ${error.response.status}` : "연결 오류"
    };
  }
};

// 여러 디바이스 상태 조회 (병렬 처리)
export const getAllDevicesStatus = async (devices) => {
  try {
    const promises = devices.map(device => 
      getDeviceStatus(device.id).then(status => ({
        ...status,
        name: device.name,
        type: device.type
      }))
    );
    
    return await Promise.all(promises);
  } catch (error) {
    console.error('Failed to fetch all devices status:', error);
    throw error;
  }
};

// 디바이스 전원 제어
export const controlDevicePower = async (deviceId, powerOn) => {
  try {
    const command = powerOn ? 'on' : 'off';
    
    const response = await apiClient.post(`/${deviceId}/commands`, {
      commands: [
        {
          component: "main",
          capability: "switch",
          command: command
        }
      ]
    });

    // 명령 전송 후 잠시 대기 (상태 반영을 위해)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 변경된 상태 확인
    const updatedStatus = await getDeviceStatus(deviceId);
    
    return {
      success: true,
      deviceId: deviceId,
      command: command,
      response: response.data,
      updatedStatus: updatedStatus
    };
  } catch (error) {
    console.error(`Device ${deviceId} power control error:`, error);
    return {
      success: false,
      deviceId: deviceId,
      error: error.response ? 
        `제어 실패: ${error.response.status} - ${error.response.data?.error?.message || 'Unknown error'}` : 
        "연결 오류"
    };
  }
};

// 디바이스 전력 사용량 히스토리 (시뮬레이션 - 실제로는 별도 API나 데이터베이스 필요)
export const getPowerHistory = async (deviceId, hours = 24) => {
  try {
    // 실제 구현 시에는 SmartThings의 history API나 별도 저장소에서 가져와야 함
    // 현재는 시뮬레이션 데이터 반환
    const currentStatus = await getDeviceStatus(deviceId);
    const history = [];
    const now = new Date();
    
    for (let i = hours; i > 0; i--) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000));
      const power = currentStatus.power * (0.8 + Math.random() * 0.4); // ±20% 변동
      
      history.push({
        timestamp: timestamp.toISOString(),
        power: Math.max(0, power)
      });
    }
    
    return {
      deviceId: deviceId,
      history: history,
      currentPower: currentStatus.power
    };
  } catch (error) {
    console.error(`Device ${deviceId} history fetch error:`, error);
    return {
      deviceId: deviceId,
      history: [],
      error: "히스토리 조회 실패"
    };
  }
};

// API 상태 확인
export const checkApiHealth = async () => {
  try {
    // 첫 번째 디바이스로 연결 테스트
    const testResponse = await apiClient.get('/');
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      response: testResponse.status
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: error.message
    };
  }
};