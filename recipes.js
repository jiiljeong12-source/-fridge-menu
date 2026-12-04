// =====================================================
// 메뉴 데이터 (1차: 메뉴 이름 + 필요한 재료)
// 소금·간장·설탕·식용유 같은 기본 양념은 집에 있다고 보고 뺐어요.
// 메뉴를 추가할 때는 { name: "", ingredients: [] }, 형식 그대로 한 줄씩 붙이면 돼요.
// =====================================================
const recipes = [
  // ---------------- 밥류 ----------------
  { name: "김치볶음밥", ingredients: ["밥", "김치"] },
  { name: "계란밥", ingredients: ["밥", "계란"] },
  { name: "마요덮밥 (참치·스팸)", ingredients: ["밥", "마요네즈", "참치"] },
  { name: "제육덮밥", ingredients: ["밥", "돼지고기", "고추장"] },
  { name: "오므라이스", ingredients: ["밥", "계란"] },
  { name: "카레라이스", ingredients: ["밥", "카레가루", "감자"] },
  { name: "간장계란볶음밥", ingredients: ["밥", "계란"] },
  { name: "주먹밥", ingredients: ["밥", "김"] },
  { name: "비빔밥", ingredients: ["밥", "고추장"] },

  // ---------------- 면류 ----------------
  { name: "간장 국수", ingredients: ["소면"] },
  { name: "잔치국수", ingredients: ["소면"] },
  { name: "들기름 막국수", ingredients: ["메밀면", "들기름"] },
  { name: "간장 볶음우동", ingredients: ["우동면"] },
  { name: "비빔국수", ingredients: ["소면", "고추장"] },
  { name: "크림 파스타", ingredients: ["파스타면", "우유"] },
  { name: "토마토 파스타", ingredients: ["파스타면", "토마토소스"] },
  { name: "로제 파스타", ingredients: ["파스타면", "토마토소스", "우유"] },
  { name: "알리오올리오", ingredients: ["파스타면", "마늘"] },

  // ---------------- 국·찌개 ----------------
  { name: "김치찌개", ingredients: ["김치"] },
  { name: "된장찌개", ingredients: ["된장"] },
  { name: "계란국", ingredients: ["계란"] },
  { name: "어묵탕", ingredients: ["어묵"] },
  { name: "부대찌개", ingredients: ["햄", "김치"] },
  { name: "콩나물국", ingredients: ["콩나물"] },
  { name: "순두부찌개", ingredients: ["순두부"] },

  // ---------------- 반찬·안주 ----------------
  { name: "계란말이", ingredients: ["계란"] },
  { name: "계란찜", ingredients: ["계란"] },
  { name: "두부부침", ingredients: ["두부"] },
  { name: "감자볶음", ingredients: ["감자"] },
  { name: "소시지 야채볶음", ingredients: ["소시지"] },
  { name: "간장 불고기", ingredients: ["소고기"] },
  { name: "어묵볶음", ingredients: ["어묵"] },

  // ---------------- 간단식·분식 ----------------
  { name: "김치전", ingredients: ["김치", "부침가루"] },
  { name: "토스트", ingredients: ["식빵", "계란"] },
  { name: "프렌치토스트", ingredients: ["식빵", "계란"] },
  { name: "떡볶이", ingredients: ["떡", "고추장"] },
  { name: "치즈감자전", ingredients: ["감자"] },
  { name: "참치 샌드위치", ingredients: ["식빵", "참치", "마요네즈"] },
  { name: "에그마요 샌드위치", ingredients: ["식빵", "계란", "마요네즈"] },

  // ---------------- 다이어트 ----------------
  { name: "닭가슴살 샐러드", ingredients: ["닭가슴살", "양상추"] },
  { name: "닭가슴살 볶음밥", ingredients: ["밥", "닭가슴살"] },
  { name: "닭가슴살 스테이크", ingredients: ["닭가슴살"] },
  { name: "닭가슴살 또띠아 랩", ingredients: ["또띠아", "닭가슴살"] },
  { name: "닭가슴살 김치볶음", ingredients: ["닭가슴살", "김치"] },
  { name: "두부 스크램블", ingredients: ["두부"] },
  { name: "그릭요거트 볼", ingredients: ["그릭요거트"] },
];
