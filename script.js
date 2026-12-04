// =====================================================
// 0. 기본 설정
// =====================================================
const categories = [
  { key: "all",    label: "전체",       emoji: "🍽️" },
  { key: "rice",   label: "밥류",       emoji: "🍚" },
  { key: "noodle", label: "면류",       emoji: "🍜" },
  { key: "soup",   label: "국·찌개",    emoji: "🍲" },
  { key: "side",   label: "반찬·안주",  emoji: "🥢" },
  { key: "snack",  label: "간단식·분식", emoji: "🍞" },
  { key: "diet",   label: "다이어트",    emoji: "🥗" },
];

// 사람마다 다르게 부르는 재료 이름을 하나로 통일
const aliases = {
  "달걀": "계란", "대파": "파", "쪽파": "파", "소세지": "소시지",
  "스파게티": "파스타면", "스파게티면": "파스타면", "파스타": "파스타면",
  "국수": "소면", "국수면": "소면", "슬라이스치즈": "치즈", "체다치즈": "치즈",
  "마요": "마요네즈", "카레": "카레가루", "떡볶이떡": "떡", "햇반": "밥", "공깃밥": "밥",
  "다진마늘": "마늘", "깐마늘": "마늘", "참치캔": "참치", "우동": "우동면",
  "메밀국수": "메밀면", "돼지": "돼지고기", "소": "소고기", "닭가슴": "닭가슴살", "닭가슴살스테이크": "닭가슴살",
  "그릭요거트볼": "그릭요거트", "요거트": "플레인요거트", "토르티야": "또띠아",
  "상추": "양상추", "샐러드": "어린잎채소", "샐러드채소": "어린잎채소", "견과": "견과류", "토마토스파게티소스": "토마토소스", "파스타소스": "토마토소스",
};

// 레시피의 재료 하나를 여러 재료가 대신할 수 있는 경우 (예: 햄 = 스팸 또는 소시지)
const substitutes = {
  "햄": ["스팸", "소시지"],
  "라면사리": ["라면"],
  "고기": ["돼지고기", "소고기", "닭고기", "닭가슴살", "베이컨"],
  "과일": ["바나나", "사과", "딸기", "블루베리", "귤", "키위", "포도", "복숭아", "배", "망고"],
};

// 냉장고 화면의 빠른 추가 버튼
const quickIngredients = ["밥", "계란", "김치", "파", "양파", "두부", "참치", "스팸", "치즈",
                          "감자", "떡", "어묵", "식빵", "고추장", "마요네즈", "소면", "파스타면",
                          "닭가슴살", "돼지고기", "과일"];

let myIngredients = [];


// =====================================================
// 1. HTML 요소 가져오기
// =====================================================
const menuCount     = document.getElementById("menu-count");

const input         = document.getElementById("ingredient-input");
const addBtn        = document.getElementById("add-btn");
const quickList     = document.getElementById("quick-list");
const ingredientUl  = document.getElementById("ingredient-list");
const resetBtn      = document.getElementById("reset-btn");
const fridgeResults = document.getElementById("fridge-results");



// =====================================================
// 2. 작은 도우미 함수들
// =====================================================
function getCategory(key) {
  return categories.find((c) => c.key === key);
}

// 재료 이름 표시용: ["참치", "스팸"] → "참치 또는 스팸"
function label(item) {
  return Array.isArray(item) ? item.join(" 또는 ") : item;
}

// 메뉴 카드 하나의 HTML 만들기 (extra: 카드 아래에 붙일 배지)
function menuCardHTML(recipe, extra = "") {
  const cat = getCategory(recipe.category);
  const optText = recipe.optional.length ? ` <em>+ 선택 ${recipe.optional.length}</em>` : "";
  return `
    <article class="menu-card" data-name="${recipe.name}">
      <div class="card-top">
        <span class="card-emoji">${cat.emoji}</span>
      </div>
      <h3>${recipe.name}</h3>
      <p class="card-ing">${recipe.required.map(label).join(" · ")}${optText}</p>
      ${extra}
    </article>`;
}


// =====================================================
// 3. 냉장고 재료로 찾기
// =====================================================
function normalize(name) {
  const clean = name.trim().replace(/\s+/g, ""); // 공백 제거
  return aliases[clean] || clean;
}

// 내가 이 재료를 가지고 있나? (대체 재료까지 확인)
function hasIngredient(item) {
  if (Array.isArray(item)) return item.some(hasIngredient); // 둘 중 하나만 있어도 OK
  if (myIngredients.includes(item)) return true;
  const subs = substitutes[item];
  return subs ? subs.some((s) => myIngredients.includes(s)) : false;
}

// 실제로 어떤 재료로 채웠는지 (예: 햄 → 스팸). 없으면 null
function usedName(item) {
  if (Array.isArray(item)) {
    const found = item.find(hasIngredient);
    return found ? usedName(found) : null;
  }
  if (myIngredients.includes(item)) return item;
  const subs = substitutes[item] || [];
  return subs.find((s) => myIngredients.includes(s)) || null;
}

// 레시피 하나를 내 재료와 비교
function analyze(recipe) {
  return {
    missingRequired: recipe.required.filter((item) => !hasIngredient(item)),
    ownedOptional:   recipe.optional.filter((item) => hasIngredient(item)),
  };
}

function addIngredient(name) {
  const item = normalize(name);
  if (item === "" || myIngredients.includes(item)) return; // 빈칸·중복 무시
  myIngredients.push(item);
}

function addFromInput() {
  input.value.split(",").forEach(addIngredient);
  input.value = "";
  input.focus();
  updateFridge();
}

function removeIngredient(name) {
  myIngredients = myIngredients.filter((item) => item !== name);
  updateFridge();
}

function renderMyIngredients() {
  ingredientUl.innerHTML = "";
  if (myIngredients.length === 0) {
    ingredientUl.innerHTML = `<li class="empty">아직 넣은 재료가 없어요.</li>`;
    return;
  }
  myIngredients.forEach((name) => {
    const li = document.createElement("li");
    li.className = "tag";
    li.textContent = name; // 사용자가 입력한 글자는 textContent로 안전하게

    const del = document.createElement("button");
    del.textContent = "✕";
    del.setAttribute("aria-label", name + " 빼기");
    del.addEventListener("click", () => removeIngredient(name));

    li.appendChild(del);
    ingredientUl.appendChild(li);
  });
}

function renderQuickButtons() {
  quickList.innerHTML = quickIngredients.map((name) => {
    const added = myIngredients.includes(name) ? "added" : "";
    return `<button class="quick-btn ${added}" data-name="${name}">${added ? "✓" : "+"} ${name}</button>`;
  }).join("");
}

function renderFridgeResults() {
  if (myIngredients.length === 0) {
    fridgeResults.innerHTML = `<div class="notice">재료를 넣으면 만들 수 있는 메뉴가 여기에 나타나요.</div>`;
    return;
  }

  const ready = [];  // 필수 재료가 다 있음
  const almost = []; // 필수 재료가 딱 1개 부족

  recipes.forEach((recipe) => {
    const result = analyze(recipe);
    const overlap = recipe.required.length - result.missingRequired.length + result.ownedOptional.length;
    if (result.missingRequired.length === 0) ready.push({ recipe, result });
    else if (result.missingRequired.length === 1 && overlap > 0) almost.push({ recipe, result });
  });

  // 선택 재료를 많이 쓰는 순 → 빨리 만드는 순
  ready.sort((a, b) =>
    b.result.ownedOptional.length - a.result.ownedOptional.length || a.recipe.time - b.recipe.time);
  almost.sort((a, b) => a.recipe.time - b.recipe.time);

  let html = "";

  html += `<div class="result-block">
    <h2>지금 바로 만들 수 있어요 · ${ready.length}개</h2>
    <p>필수 재료가 모두 있는 메뉴예요. 없는 선택 재료는 빼고 만드는 방법으로 알려 드려요.</p>`;
  html += ready.length
    ? `<div class="grid">${ready.map(({ recipe, result }) => {
        const n = result.ownedOptional.length;
        const badge = n > 0
          ? `<span class="badge ok">바로 가능 · ${result.ownedOptional.map(usedName).join(", ")} 활용</span>`
          : `<span class="badge ok">바로 가능 · 기본 버전</span>`;
        return menuCardHTML(recipe, badge);
      }).join("")}</div>`
    : `<div class="notice">아직 바로 만들 수 있는 메뉴가 없어요. 아래 '하나만 더 있으면'을 확인해 보세요.</div>`;
  html += `</div>`;

  if (almost.length) {
    html += `<div class="result-block">
      <h2>하나만 더 있으면 · ${almost.length}개</h2>
      <p>장 볼 때 이것만 사 오면 만들 수 있어요.</p>
      <div class="grid">${almost.map(({ recipe, result }) =>
        menuCardHTML(recipe, `<span class="badge need">${label(result.missingRequired[0])}만 있으면 돼요</span>`)
      ).join("")}</div>
    </div>`;
  }

  fridgeResults.innerHTML = html;
}

// 재료가 바뀔 때마다 화면 전체 갱신
function updateFridge() {
  renderMyIngredients();
  renderQuickButtons();
  renderFridgeResults();
}


// =====================================================
// 4. 이벤트 연결
// =====================================================
addBtn.addEventListener("click", addFromInput);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) addFromInput(); // 한글 입력 중 Enter 중복 방지
});

quickList.addEventListener("click", (e) => {
  const btn = e.target.closest(".quick-btn");
  if (!btn) return;
  const name = btn.dataset.name;
  if (myIngredients.includes(name)) removeIngredient(name);
  else { addIngredient(name); updateFridge(); }
});

resetBtn.addEventListener("click", () => {
  myIngredients = [];
  updateFridge();
});



// =====================================================
// 5. 처음 화면 그리기
// =====================================================
menuCount.textContent = recipes.length;
updateFridge();
