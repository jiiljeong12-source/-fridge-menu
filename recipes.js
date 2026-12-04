// =====================================================
// 레시피 데이터
// - required : 필수 재료 (없으면 못 만듦)
// - optional : 선택 재료 (있으면 더 맛있고, 없어도 만들 수 있음)
// - seasoning: 기본 양념 (집에 있다고 보고 재료 비교에서는 뺌)
// - required 안의 ["참치", "스팸"]처럼 배열이 있으면 "둘 중 하나만 있으면 됨"이라는 뜻
// 팀원들이 메뉴를 추가할 때는 아래 형식 그대로 한 덩어리씩 붙이면 돼요.
// =====================================================
const recipes = [
  // ---------------- 🍚 밥류 ----------------
  {
    name: "김치볶음밥", category: "rice",
    required: ["밥", "김치"], optional: ["계란", "스팸", "참치", "치즈"],
    seasoning: ["식용유", "설탕", "간장", "참기름"],
  },
  {
    name: "계란밥", category: "rice",
    required: ["밥", "계란"], optional: ["김", "버터"],
    seasoning: ["간장", "참기름"],
  },

  {
    name: "마요덮밥 (참치·스팸)", category: "rice",
    required: ["밥", "마요네즈", ["참치", "스팸"]], optional: ["김치", "양파", "계란", "김"],
    seasoning: ["간장", "설탕", "식용유"],
  },

  {
    name: "제육덮밥", category: "rice",
    required: ["밥", "돼지고기", "고추장"], optional: ["양파", "파", "깻잎"],
    seasoning: ["간장", "설탕", "고춧가루", "다진마늘", "식용유"],
  },
  {
    name: "오므라이스", category: "rice",
    required: ["밥", "계란"], optional: ["양파", "햄", "케첩"],
    seasoning: ["식용유", "소금"],
  },
  {
    name: "카레라이스", category: "rice",
    required: ["밥", "카레가루", "감자"], optional: ["양파", "당근", "고기"],
    seasoning: ["식용유"],
  },
  {
    name: "간장계란볶음밥", category: "rice",
    required: ["밥", "계란"], optional: ["파", "햄"],
    seasoning: ["식용유", "간장", "참기름"],
  },

  {
    name: "주먹밥", category: "rice",
    required: ["밥", "김"], optional: ["참치", "마요네즈", "햄"],
    seasoning: ["소금", "참기름"],
  },
  {
    name: "비빔밥", category: "rice",
    required: ["밥", "고추장"], optional: ["계란", "김치", "나물"],
    seasoning: ["참기름", "설탕"],
  },

  // ---------------- 🍜 면류 ----------------





  {
    name: "간장 국수", category: "noodle",
    required: ["소면"], optional: ["계란", "김", "파"],
    seasoning: ["간장", "참기름", "설탕"],
  },
  {
    name: "잔치국수", category: "noodle",
    required: ["소면"], optional: ["계란", "애호박", "김", "김치"],
    seasoning: ["국간장", "소금", "멸치육수 또는 다시다"],
  },
  {
    name: "들기름 막국수", category: "noodle",
    required: ["메밀면", "들기름"], optional: ["김", "계란"],
    seasoning: ["간장", "설탕", "깨"],
  },
  {
    name: "간장 볶음우동", category: "noodle",
    required: ["우동면"], optional: ["양파", "소시지", "어묵", "파"],
    seasoning: ["간장", "설탕", "굴소스(선택)", "식용유"],
  },
  {
    name: "비빔국수", category: "noodle",
    required: ["소면", "고추장"], optional: ["김치", "오이", "계란"],
    seasoning: ["설탕", "식초", "참기름"],
  },
  {
    name: "크림 파스타", category: "noodle",
    required: ["파스타면", "우유"], optional: ["베이컨", "양파", "치즈"],
    seasoning: ["소금", "후추", "식용유"],
  },
  {
    name: "토마토 파스타", category: "noodle",
    required: ["파스타면", "토마토소스"], optional: ["양파", "소시지", "베이컨", "치즈"],
    seasoning: ["소금", "식용유", "다진마늘"],
  },
  {
    name: "로제 파스타", category: "noodle",
    required: ["파스타면", "토마토소스", "우유"], optional: ["양파", "베이컨", "치즈"],
    seasoning: ["소금", "식용유", "고춧가루(선택)"],
  },
  {
    name: "알리오올리오", category: "noodle",
    required: ["파스타면", "마늘"], optional: ["베이컨", "페퍼론치노"],
    seasoning: ["올리브유", "소금"],
  },

  // ---------------- 🍲 국·찌개 ----------------
  {
    name: "김치찌개", category: "soup",
    required: ["김치"], optional: ["두부", "참치", "스팸", "파"],
    seasoning: ["식용유", "고춧가루"],
  },
  {
    name: "된장찌개", category: "soup",
    required: ["된장"], optional: ["두부", "양파", "애호박", "감자"],
    seasoning: ["고춧가루"],
  },
  {
    name: "계란국", category: "soup",
    required: ["계란"], optional: ["파"],
    seasoning: ["국간장 또는 소금"],
  },
  {
    name: "어묵탕", category: "soup",
    required: ["어묵"], optional: ["무", "파"],
    seasoning: ["국간장", "후추"],
  },
  {
    name: "부대찌개", category: "soup",
    required: ["햄", "김치"], optional: ["라면", "두부", "치즈"],
    seasoning: ["고춧가루", "간장", "다진마늘"],
  },
  {
    name: "콩나물국", category: "soup",
    required: ["콩나물"], optional: ["마늘", "파"],
    seasoning: ["소금 또는 국간장"],
  },
  {
    name: "순두부찌개", category: "soup",
    required: ["순두부"], optional: ["양파", "계란", "파"],
    seasoning: ["고춧가루", "식용유", "간장"],
  },

  // ---------------- 🥢 반찬·안주 ----------------
  {
    name: "계란말이", category: "side",
    required: ["계란"], optional: ["파", "햄", "치즈"],
    seasoning: ["소금", "식용유"],
  },
  {
    name: "계란찜", category: "side",
    required: ["계란"], optional: ["파"],
    seasoning: ["소금"],
  },
  {
    name: "두부부침", category: "side",
    required: ["두부"], optional: ["계란"],
    seasoning: ["소금", "식용유", "간장"],
  },
  {
    name: "감자볶음", category: "side",
    required: ["감자"], optional: ["양파", "햄"],
    seasoning: ["소금", "식용유"],
  },
  {
    name: "소시지 야채볶음", category: "side",
    required: ["소시지"], optional: ["양파", "파프리카", "케첩"],
    seasoning: ["식용유", "설탕", "간장"],
  },

  {
    name: "간장 불고기", category: "side",
    required: [["소고기", "돼지고기"]], optional: ["양파", "파", "버섯"],
    seasoning: ["간장", "설탕", "다진마늘", "참기름"],
  },
  {
    name: "어묵볶음", category: "side",
    required: ["어묵"], optional: ["양파", "파"],
    seasoning: ["간장", "설탕", "식용유"],
  },


  // ---------------- 🍞 간단식·분식 ----------------
  {
    name: "김치전", category: "snack",
    required: ["김치", "부침가루"], optional: ["양파", "참치"],
    seasoning: ["식용유"],
  },  {
    name: "토스트", category: "snack",
    required: ["식빵", "계란"], optional: ["햄", "치즈"],
    seasoning: ["버터 또는 식용유", "설탕", "케첩"],
  },
  {
    name: "프렌치토스트", category: "snack",
    required: ["식빵", "계란"], optional: ["우유"],
    seasoning: ["버터 또는 식용유", "설탕", "소금"],
  },
  {
    name: "떡볶이", category: "snack",
    required: ["떡", "고추장"], optional: ["어묵", "계란", "파", "라면사리"],
    seasoning: ["설탕", "간장", "고춧가루"],
  },
  {
    name: "치즈감자전", category: "snack",
    required: ["감자"], optional: ["치즈"],
    seasoning: ["소금", "식용유"],
  },
  {
    name: "참치 샌드위치", category: "snack",
    required: ["식빵", "참치", "마요네즈"], optional: ["양파", "치즈"],
    seasoning: ["후추", "설탕"],
  },
  {
    name: "에그마요 샌드위치", category: "snack",
    required: ["식빵", "계란", "마요네즈"], optional: ["양파", "햄", "치즈"],
    seasoning: ["설탕", "소금", "후추"],
  },

  // ---------------- 🥗 다이어트 (닭가슴살 포함) ----------------
  {
    name: "닭가슴살 샐러드", category: "diet",
    required: ["닭가슴살", ["양상추", "어린잎채소", "양배추"]], optional: ["방울토마토", "계란", "오이", "옥수수콘"],
    seasoning: ["올리브유", "발사믹 또는 시판 드레싱", "후추"],
  },
  {
    name: "닭가슴살 볶음밥", category: "diet",
    required: ["밥", "닭가슴살"], optional: ["계란", "양파", "파", "파프리카"],
    seasoning: ["식용유", "간장", "후추"],
  },
  {
    name: "닭가슴살 스테이크", category: "diet",
    required: ["닭가슴살"], optional: ["양파", "버섯", "방울토마토"],
    seasoning: ["소금", "후추", "간장", "설탕 또는 올리고당", "식용유"],
  },
  {
    name: "닭가슴살 또띠아 랩", category: "diet",
    required: ["또띠아", "닭가슴살"], optional: ["양상추", "방울토마토", "치즈", "양파"],
    seasoning: ["머스타드 또는 마요네즈"],
  },
  {
    name: "닭가슴살 김치볶음", category: "diet",
    required: ["닭가슴살", "김치"], optional: ["양파", "두부", "파"],
    seasoning: ["식용유", "설탕", "고춧가루"],
  },


  {
    name: "두부 스크램블", category: "diet",
    required: ["두부"], optional: ["계란", "양파", "파프리카", "닭가슴살"],
    seasoning: ["소금", "후추", "식용유"],
  },
  {
    name: "그릭요거트 볼", category: "diet",
    required: [["그릭요거트", "플레인요거트"]], optional: ["과일", "견과류", "그래놀라"],
    seasoning: ["꿀(선택)"],
  },

];
