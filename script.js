// =====================================================
// 0. 기본 설정
// =====================================================
// 자주 남는 재료 (빠른 추가 버튼용)
const quickIngredients = ["밥", "계란", "김치", "라면", "파", "양파", "두부", "참치",
                          "스팸", "치즈", "감자", "떡", "어묵", "식빵", "고추장", "마요네즈"];

let myIngredients = []; // 내가 가진 재료 목록


// =====================================================
// 1. HTML 요소 가져오기
// =====================================================
const totalCount   = document.getElementById("total-count");
const input        = document.getElementById("ingredient-input");
const addBtn       = document.getElementById("add-btn");
const quickList    = document.getElementById("quick-list");
const ingredientUl = document.getElementById("ingredient-list");
const resetBtn     = document.getElementById("reset-btn");
const recommendBtn = document.getElementById("recommend-btn");
const onlyReady    = document.getElementById("only-ready");
const resultMsg    = document.getElementById("result-msg");
const resultList   = document.getElementById("result-list");
