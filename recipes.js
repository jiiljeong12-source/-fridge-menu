// =====================================================
// 메뉴 데이터 (1차: 메뉴 이름 + 필요한 재료)
// 소금·간장·설탕·식용유 같은 기본 양념은 집에 있다고 보고 뺐어요.
// 메뉴를 추가할 때는 { name: "", ingredients: [] }, 형식 그대로 한 줄씩 붙이면 돼요.
// =====================================================
const recipes = [
  // ---------------- 밥류 ----------------
  { name: "김치볶음밥",       ingredients: ["밥", "김치", "계란"] },
  { name: "계란밥",           ingredients: ["밥", "계란"] },
  { name: "참치마요덮밥",     ingredients: ["밥", "참치", "마요네즈"] },
  { name: "스팸마요덮밥",     ingredients: ["밥", "스팸", "마요네즈"] },
  { name: "오므라이스",       ingredients: ["밥", "계란", "양파", "케첩"] },
  { name: "카레라이스",       ingredients: ["밥", "카레가루", "감자", "양파"] },
  { name: "간장계란볶음밥",   ingredients: ["밥", "계란", "파"] },
  { name: "김치참치덮밥",     ingredients: ["밥", "김치", "참치"] },
  { name: "주먹밥",           ingredients: ["밥", "김", "참치"] },
  { name: "비빔밥",           ingredients: ["밥", "고추장", "계란"] },

  // ---------------- 면류 ----------------
  { name: "계란 파 라면",     ingredients: ["라면", "계란", "파"] },
  { name: "치즈라면",         ingredients: ["라면", "치즈"] },
  { name: "짜파게티",         ingredients: ["짜장라면"] },
  { name: "짜파구리",         ingredients: ["짜장라면", "얼큰라면"] },
  { name: "비빔면",           ingredients: ["비빔라면"] },
  { name: "간장 국수",        ingredients: ["소면"] },
  { name: "비빔국수",         ingredients: ["소면", "고추장"] },
  { name: "크림 파스타",      ingredients: ["파스타면", "우유", "베이컨"] },
  { name: "알리오올리오",     ingredients: ["파스타면", "마늘"] },

  // ---------------- 국·찌개 ----------------
  { name: "김치찌개",         ingredients: ["김치", "두부", "참치"] },
  { name: "된장찌개",         ingredients: ["된장", "두부", "애호박"] },
  { name: "계란국",           ingredients: ["계란", "파"] },
  { name: "어묵탕",           ingredients: ["어묵", "무"] },
  { name: "부대찌개",         ingredients: ["햄", "김치", "라면"] },
  { name: "콩나물국",         ingredients: ["콩나물", "파"] },
  { name: "순두부찌개",       ingredients: ["순두부", "계란"] },

  // ---------------- 반찬·안주 ----------------
  { name: "계란말이",         ingredients: ["계란", "파"] },
  { name: "계란찜",           ingredients: ["계란"] },
  { name: "두부부침",         ingredients: ["두부", "계란"] },
  { name: "감자볶음",         ingredients: ["감자", "양파"] },
  { name: "소시지 야채볶음",  ingredients: ["소시지", "양파", "케첩"] },
  { name: "스팸구이",         ingredients: ["스팸"] },
  { name: "어묵볶음",         ingredients: ["어묵", "양파"] },
  { name: "김치전",           ingredients: ["김치", "부침가루"] },

  // ---------------- 간단식·분식 ----------------
  { name: "토스트",           ingredients: ["식빵", "계란", "치즈"] },
  { name: "프렌치토스트",     ingredients: ["식빵", "계란", "우유"] },
  { name: "떡볶이",           ingredients: ["떡", "고추장", "어묵"] },
  { name: "라볶이",           ingredients: ["라면", "떡", "고추장"] },
  { name: "치즈 감자전",      ingredients: ["감자", "치즈"] },
  { name: "참치 샌드위치",    ingredients: ["식빵", "참치", "마요네즈"] },
];
