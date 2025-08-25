// 교실 및 층별 구성 데이터
export const FLOORS = {
  1: {
    name: "1층 - 공용실",
    color: "#3B82F6", // blue
    rooms: [
      { id: "640aca5c-0e92-4436-a9be-a9678dbc05f0", name: "공용 1실", type: "공용실" },
      { id: "d37048c6-a90f-40e8-b77f-2eb4dfeb40da", name: "공용 2실", type: "공용실" },
      { id: "e80697d4-27e8-45da-8bf7-cdfd921fc89f", name: "공용 3실", type: "공용실" },
      { id: "bc21b7e2-eaa6-4005-8e8c-d9c065b3dff6", name: "공용 4실", type: "공용실" },
      { id: "75a6bcdc-aebc-43ad-a2d3-10d3b6f20199", name: "공용 5실", type: "공용실" },
      { id: "7f656fa3-8f3e-483d-9968-8587a0dc2fbf", name: "창의융합실", type: "특별실" },
    ]
  },
  2: {
    name: "2층 - 1학년 (1-5반)",
    color: "#10B981", // emerald
    rooms: [
      { id: "ee547e4c-e4a7-4284-9167-658d1c31a2d4", name: "1학년 1반", type: "교실", grade: 1, class: 1 },
      { id: "afbfd1c0-3234-4555-a99f-57d7129da8fc", name: "1학년 2반", type: "교실", grade: 1, class: 2 },
      { id: "fb310b57-73d0-4eb3-8d82-2fdceeddf8d8", name: "1학년 3반", type: "교실", grade: 1, class: 3 },
      { id: "8139cfbf-2b54-4d92-bd93-c2cb1ca77171", name: "1학년 4반", type: "교실", grade: 1, class: 4 },
      { id: "e78f4937-f22e-4ae1-9279-8f71149a355f", name: "1학년 5반", type: "교실", grade: 1, class: 5 },
    ]
  },
  3: {
    name: "3층 - 1학년 (6-9반)",
    color: "#8B5CF6", // violet
    rooms: [
      { id: "a81d5c97-114a-44cc-91a1-046134ce5949", name: "1학년 6반", type: "교실", grade: 1, class: 6 },
      { id: "e9dcc1a8-500a-4090-873e-137ab936b9b8", name: "1학년 7반", type: "교실", grade: 1, class: 7 },
      { id: "3c64a667-a7dc-45dd-9fbf-bb372031d5f1", name: "1학년 8반", type: "교실", grade: 1, class: 8 },
      { id: "46136525-9a54-41b1-8329-73164d5ba20a", name: "1학년 9반", type: "교실", grade: 1, class: 9 },
    ]
  }
};

// SmartThings API 설정
export const API_CONFIG = {
  baseUrl: "https://api.smartthings.com/v1/devices",
  token: "da74a833-3c3f-4be4-ad10-bc0ea406dc79", // 실제 운영 시 환경변수로 관리
  refreshInterval: 30000, // 30초마다 갱신
};

// 전체 교실 목록 (기존 호환성 유지)
export const ALL_CLASSROOMS = Object.values(FLOORS).flatMap(floor => floor.rooms);