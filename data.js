// 샘플 데이터입니다. 좌표·운영 시간·비용은 예시 값이므로 실서비스 전에 장소 API 데이터로 교체하세요.

// 여행 지역과 기본 출발 위치(중심부 좌표)
const REGIONS = [
  { name: "서울", center: { lat: 37.5665, lng: 126.9780 } },
  { name: "부산", center: { lat: 35.1796, lng: 129.0756 } },
  { name: "제주", center: { lat: 33.4996, lng: 126.5312 } },
  { name: "강릉", center: { lat: 37.7519, lng: 128.8761 } },
  { name: "경주", center: { lat: 35.8562, lng: 129.2247 } },
  { name: "전주", center: { lat: 35.8150, lng: 127.1500 } },
  { name: "여수", center: { lat: 34.7604, lng: 127.6622 } },
  { name: "속초", center: { lat: 38.2070, lng: 128.5918 } },
  { name: "통영", center: { lat: 34.8544, lng: 128.4331 } },
  { name: "담양", center: { lat: 35.3211, lng: 126.9883 } }
];

// 장소 필드
// id, region, name, type, cats(취향 분류), lat, lng, stay(체류 분), cost(원), hours(운영 시간), reason(추천 이유)
const PLACES = [
  // 전주
  { id: 1, region: "전주", name: "전주한옥마을", type: "관광지", cats: ["관광지","사진 명소"], lat: 35.8150, lng: 127.1530, stay: 60, cost: 0, hours: "상시 개방 (상점별 상이)", reason: "한옥 골목 산책과 사진 촬영에 좋아요" },
  { id: 2, region: "전주", name: "경기전", type: "문화·전시", cats: ["문화·전시","관광지","사진 명소"], lat: 35.8153, lng: 127.1485, stay: 40, cost: 1000, hours: "09:00~18:00 (샘플)", reason: "조선 태조 어진을 모신 고즈넉한 전통 공간" },
  { id: 3, region: "전주", name: "전동성당", type: "관광지", cats: ["관광지","사진 명소"], lat: 35.8167, lng: 127.1510, stay: 30, cost: 0, hours: "09:00~18:00 (샘플)", reason: "한옥마을 근처의 대표 건축물" },
  { id: 4, region: "전주", name: "오목대", type: "자연", cats: ["자연","사진 명소"], lat: 35.8163, lng: 127.1566, stay: 30, cost: 0, hours: "상시 개방", reason: "한옥마을 전경을 내려다볼 수 있는 언덕" },
  { id: 5, region: "전주", name: "남부시장", type: "맛집", cats: ["맛집","쇼핑"], lat: 35.8036, lng: 127.1480, stay: 60, cost: 15000, hours: "08:00~20:00 (샘플)", reason: "먹거리와 시장 구경을 함께 즐길 수 있어요" },
  { id: 6, region: "전주", name: "샘플 카페 A", type: "카페", cats: ["카페"], lat: 35.8160, lng: 127.1525, stay: 50, cost: 7000, hours: "10:00~22:00 (샘플)", reason: "한옥마을 근처에서 쉬어가기 좋아요" },
  { id: 7, region: "전주", name: "덕진공원", type: "자연", cats: ["자연","사진 명소"], lat: 35.8290, lng: 127.1080, stay: 60, cost: 0, hours: "상시 개방", reason: "연못을 따라 걷기 좋아요" },
  { id: 8, region: "전주", name: "전주국립박물관", type: "문화·전시", cats: ["문화·전시"], lat: 35.8245, lng: 127.1417, stay: 70, cost: 0, hours: "09:00~18:00 (샘플, 휴관일 확인 필요)", reason: "지역 역사와 문화 유물을 한 번에 볼 수 있어요" },
  { id: 9, region: "전주", name: "샘플 쇼핑거리 B", type: "쇼핑", cats: ["쇼핑"], lat: 35.8100, lng: 127.1470, stay: 40, cost: 20000, hours: "10:00~21:00 (샘플)", reason: "기념품을 고르기 좋아요" },

  // 서울
  { id: 101, region: "서울", name: "경복궁", type: "문화·전시", cats: ["문화·전시","관광지","사진 명소"], lat: 37.5796, lng: 126.9770, stay: 90, cost: 3000, hours: "09:00~18:00 (샘플, 화요일 휴궁 확인)", reason: "조선 궁궐의 수문장 교대식을 볼 수 있어요" },
  { id: 102, region: "서울", name: "북촌한옥마을", type: "관광지", cats: ["관광지","사진 명소"], lat: 37.5826, lng: 126.9839, stay: 60, cost: 0, hours: "상시 개방 (주민 생활공간이니 조용히)", reason: "한옥 골목을 걸으며 사진 찍기 좋아요" },
  { id: 103, region: "서울", name: "남산서울타워", type: "관광지", cats: ["관광지","사진 명소"], lat: 37.5512, lng: 126.9882, stay: 60, cost: 16000, hours: "10:00~22:00 (샘플)", reason: "서울 야경을 한눈에 볼 수 있어요" },
  { id: 104, region: "서울", name: "명동", type: "쇼핑", cats: ["쇼핑","맛집"], lat: 37.5636, lng: 126.9869, stay: 60, cost: 20000, hours: "상시 (상점별 상이)", reason: "쇼핑과 길거리 음식을 함께 즐길 수 있어요" },
  { id: 105, region: "서울", name: "성수동 카페거리", type: "카페", cats: ["카페","쇼핑"], lat: 37.5445, lng: 127.0557, stay: 60, cost: 10000, hours: "11:00~21:00 (샘플)", reason: "개성 있는 카페와 편집숍이 모여 있어요" },

  // 부산
  { id: 201, region: "부산", name: "해운대해수욕장", type: "자연", cats: ["자연","사진 명소"], lat: 35.1587, lng: 129.1604, stay: 60, cost: 0, hours: "상시 개방", reason: "백사장과 해변 산책이 좋아요" },
  { id: 202, region: "부산", name: "광안리해수욕장", type: "자연", cats: ["자연","사진 명소"], lat: 35.1532, lng: 129.1186, stay: 60, cost: 0, hours: "상시 개방", reason: "광안대교 야경이 아름다워요" },
  { id: 203, region: "부산", name: "감천문화마을", type: "관광지", cats: ["관광지","사진 명소"], lat: 35.0975, lng: 129.0104, stay: 60, cost: 0, hours: "상시 개방", reason: "계단식 색깔 마을을 구경할 수 있어요" },
  { id: 204, region: "부산", name: "자갈치시장", type: "맛집", cats: ["맛집","쇼핑"], lat: 35.0965, lng: 129.0306, stay: 60, cost: 20000, hours: "08:00~21:00 (샘플)", reason: "신선한 해산물을 맛볼 수 있어요" },
  { id: 205, region: "부산", name: "태종대", type: "자연", cats: ["자연","관광지"], lat: 35.0512, lng: 129.0866, stay: 70, cost: 0, hours: "상시 개방 (샘플)", reason: "절벽과 바다 풍경이 시원해요" },

  // 제주
  { id: 301, region: "제주", name: "성산일출봉", type: "자연", cats: ["자연","관광지","사진 명소"], lat: 33.4580, lng: 126.9425, stay: 90, cost: 5000, hours: "07:00~20:00 (샘플)", reason: "일출 명소로 유명한 화산 분화구예요" },
  { id: 302, region: "제주", name: "협재해수욕장", type: "자연", cats: ["자연","사진 명소"], lat: 33.3943, lng: 126.2396, stay: 60, cost: 0, hours: "상시 개방", reason: "맑은 바다색이 인상적이에요" },
  { id: 303, region: "제주", name: "천지연폭포", type: "자연", cats: ["자연","관광지"], lat: 33.2459, lng: 126.5604, stay: 40, cost: 3000, hours: "09:00~18:00 (샘플)", reason: "시원한 폭포를 가까이서 볼 수 있어요" },
  { id: 304, region: "제주", name: "우도", type: "자연", cats: ["자연","관광지","사진 명소"], lat: 33.5000, lng: 126.9540, stay: 120, cost: 10000, hours: "상시 (배편 시간 확인 필요)", reason: "섬 일주와 해변 풍경을 즐길 수 있어요" },

  // 강릉
  { id: 401, region: "강릉", name: "경포해수욕장", type: "자연", cats: ["자연","사진 명소"], lat: 37.8057, lng: 128.9080, stay: 60, cost: 0, hours: "상시 개방", reason: "동해 일출과 경포호 풍경을 함께 볼 수 있어요" },
  { id: 402, region: "강릉", name: "오죽헌", type: "문화·전시", cats: ["문화·전시","관광지"], lat: 37.7907, lng: 128.8777, stay: 40, cost: 1000, hours: "09:00~18:00 (샘플)", reason: "율곡 이이 선생의 생가가 있어요" },
  { id: 403, region: "강릉", name: "안목해변 커피거리", type: "카페", cats: ["카페","사진 명소"], lat: 37.7717, lng: 128.9477, stay: 60, cost: 10000, hours: "상시 (카페별 상이)", reason: "바닷가 커피거리를 걷기 좋아요" },
  { id: 404, region: "강릉", name: "초당순두부마을", type: "맛집", cats: ["맛집"], lat: 37.7948, lng: 128.9416, stay: 50, cost: 12000, hours: "08:00~20:00 (샘플)", reason: "강릉의 대표 순두부 요리를 맛볼 수 있어요" },

  // 경주
  { id: 501, region: "경주", name: "대릉원", type: "관광지", cats: ["관광지","사진 명소"], lat: 35.8374, lng: 129.2131, stay: 50, cost: 3000, hours: "09:00~18:00 (샘플)", reason: "신라 고분 사이를 걸을 수 있어요" },
  { id: 502, region: "경주", name: "불국사", type: "문화·전시", cats: ["문화·전시","관광지"], lat: 35.7900, lng: 129.3320, stay: 80, cost: 6000, hours: "07:00~17:00 (샘플)", reason: "신라 불교 문화를 대표하는 사찰이에요" },
  { id: 503, region: "경주", name: "첨성대", type: "문화·전시", cats: ["문화·전시","사진 명소"], lat: 35.8352, lng: 129.2190, stay: 30, cost: 0, hours: "상시 개방 (샘플)", reason: "신라 천문 관측 시설로 사진 찍기 좋아요" },
  { id: 504, region: "경주", name: "동궁과 월지", type: "문화·전시", cats: ["문화·전시","사진 명소"], lat: 35.8349, lng: 129.2270, stay: 50, cost: 3000, hours: "09:00~22:00 (샘플)", reason: "야경이 아름다운 연못과 누각이에요" },

  // 여수
  { id: 601, region: "여수", name: "오동도", type: "자연", cats: ["자연","관광지"], lat: 34.7410, lng: 127.7619, stay: 60, cost: 0, hours: "상시 개방 (샘플)", reason: "동백나무 숲을 걸을 수 있는 섬이에요" },
  { id: 602, region: "여수", name: "향일암", type: "관광지", cats: ["관광지","사진 명소"], lat: 34.7430, lng: 127.7567, stay: 40, cost: 0, hours: "상시 개방 (샘플)", reason: "바다 위로 떠오르는 해돋이로 유명해요" },
  { id: 603, region: "여수", name: "여수 밤바다", type: "자연", cats: ["자연","사진 명소"], lat: 34.7547, lng: 127.7452, stay: 40, cost: 0, hours: "상시 개방", reason: "해변 야경과 산책로가 좋아요" },
  { id: 604, region: "여수", name: "여수 향토음식 식당 (샘플)", type: "맛집", cats: ["맛집"], lat: 34.7290, lng: 127.7310, stay: 50, cost: 15000, hours: "10:00~20:00 (샘플)", reason: "여수의 향토 음식을 맛볼 수 있어요" },

  // 속초
  { id: 701, region: "속초", name: "속초해수욕장", type: "자연", cats: ["자연","사진 명소"], lat: 38.2070, lng: 128.5918, stay: 60, cost: 0, hours: "상시 개방", reason: "동해 바다를 가까이서 즐기기 좋아요" },
  { id: 702, region: "속초", name: "속초 중앙시장", type: "맛집", cats: ["맛집","쇼핑"], lat: 38.2065, lng: 128.5910, stay: 60, cost: 15000, hours: "08:00~20:00 (샘플)", reason: "닭강정 등 먹거리가 많아요" },
  { id: 703, region: "속초", name: "설악산 울산바위", type: "자연", cats: ["자연","관광지"], lat: 38.2540, lng: 128.4960, stay: 120, cost: 5000, hours: "06:00~18:00 (샘플, 탐방 제한 확인)", reason: "등산과 단풍 명소로 유명해요" },
  { id: 704, region: "속초", name: "아바이마을", type: "관광지", cats: ["관광지","맛집"], lat: 38.2100, lng: 128.6010, stay: 50, cost: 8000, hours: "상시 개방 (샘플)", reason: "실향민이 모여 살던 마을로 순대국이 유명해요" },

  // 통영
  { id: 801, region: "통영", name: "동피랑 벽화마을", type: "관광지", cats: ["관광지","사진 명소"], lat: 34.8500, lng: 128.4330, stay: 50, cost: 0, hours: "상시 개방", reason: "바닷가 언덕의 벽화 골목을 걸을 수 있어요" },
  { id: 802, region: "통영", name: "통영 중앙시장", type: "맛집", cats: ["맛집","쇼핑"], lat: 34.8540, lng: 128.4330, stay: 50, cost: 15000, hours: "07:00~19:00 (샘플)", reason: "충무김밥 등 남해 먹거리가 많아요" },
  { id: 803, region: "통영", name: "미륵산 케이블카", type: "자연", cats: ["자연","사진 명소"], lat: 34.8360, lng: 128.4310, stay: 60, cost: 15000, hours: "09:00~18:00 (샘플)", reason: "케이블카로 다도해 풍경을 볼 수 있어요" },
  { id: 804, region: "통영", name: "한산도 제승당", type: "문화·전시", cats: ["문화·전시","관광지"], lat: 34.7893, lng: 128.4658, stay: 60, cost: 0, hours: "09:00~18:00 (샘플, 배편 확인 필요)", reason: "이순신 장군의 지휘 흔적이 남은 섬이에요" },

  // 담양
  { id: 901, region: "담양", name: "죽녹원", type: "자연", cats: ["자연","사진 명소"], lat: 35.3247, lng: 126.9877, stay: 60, cost: 4000, hours: "09:00~18:00 (샘플)", reason: "대나무 숲길을 걷기 좋아요" },
  { id: 902, region: "담양", name: "메타세쿼이아길", type: "자연", cats: ["자연","사진 명소"], lat: 35.3319, lng: 126.9864, stay: 40, cost: 0, hours: "상시 개방", reason: "곧게 뻗은 가로수길 산책이 좋아요" },
  { id: 903, region: "담양", name: "소쇄원", type: "문화·전시", cats: ["문화·전시","관광지"], lat: 35.2999, lng: 126.9994, stay: 50, cost: 2000, hours: "09:00~18:00 (샘플)", reason: "조선 시대 전통 정원이에요" },
  { id: 904, region: "담양", name: "담양 떡갈비 식당 (샘플)", type: "맛집", cats: ["맛집"], lat: 35.3212, lng: 126.9896, stay: 60, cost: 20000, hours: "10:00~21:00 (샘플)", reason: "담양의 대표 음식인 떡갈비를 맛볼 수 있어요" }
];
