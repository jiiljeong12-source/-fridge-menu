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


// =====================================================
// 2. 재료 추가 · 삭제
// =====================================================
function addIngredient(name) {
  const clean = name.trim();                 // 앞뒤 공백 제거
  if (clean === "") return;                  // 빈칸이면 무시
  if (myIngredients.includes(clean)) return; // 중복이면 무시
  myIngredients.push(clean);
}

function addFromInput() {
  input.value.split(",").forEach(addIngredient); // "계란, 김치"처럼 여러 개 입력
  input.value = "";
  input.focus();
  renderIngredients();
}

function removeIngredient(name) {
  myIngredients = myIngredients.filter((item) => item !== name);
  renderIngredients();
}

// 내 재료 태그 + 빠른 추가 버튼을 화면에 다시 그리기
function renderIngredients() {
  ingredientUl.innerHTML = "";
  if (myIngredients.length === 0) {
    ingredientUl.innerHTML = `<li class="empty">아직 넣은 재료가 없어요.</li>`;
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

  quickList.innerHTML = quickIngredients.map((name) => {
    const added = myIngredients.includes(name) ? "added" : "";
    return `<button class="quick-btn ${added}" data-name="${name}">${added ? "✓" : "+"} ${name}</button>`;
  }).join("");
}


// =====================================================
// 3. 추천 로직: 내 재료와 메뉴 재료를 비교
// =====================================================
function recommend(have) {
  const results = recipes.map((recipe) => {
    const owned   = recipe.ingredients.filter((item) => have.includes(item));
    const missing = recipe.ingredients.filter((item) => !have.includes(item));
    const rate    = Math.round((owned.length / recipe.ingredients.length) * 100);
    return { name: recipe.name, rate, missing };
  });

  return results
    .filter((r) => r.rate > 0) // 하나도 안 겹치는 메뉴는 제외
    .sort((a, b) => b.rate - a.rate || a.missing.length - b.missing.length);
}


// =====================================================
// 4. 추천 결과 화면에 그리기
// =====================================================
function showResults() {
  resultList.innerHTML = "";

  if (myIngredients.length === 0) {
    resultMsg.textContent = "재료를 먼저 하나 이상 넣어 주세요.";
    return;
  }

  let results = recommend(myIngredients);
  if (onlyReady.checked) results = results.filter((r) => r.rate === 100);

  if (results.length === 0) {
    resultMsg.textContent = onlyReady.checked
      ? "지금 재료로 바로 만들 수 있는 메뉴가 없어요. 체크를 풀고 다시 볼까요?"
      : "추천할 메뉴가 없어요. 다른 재료를 넣어 보세요.";
    return;
  }

  resultMsg.textContent = `총 ${results.length}개의 메뉴를 찾았어요.`;

  resultList.innerHTML = results.map((r) => `
    <article class="menu-card ${r.rate === 100 ? "ready" : ""}">
      <h3>${r.name}</h3>
      <div class="rate-bar"><div class="rate-fill" style="width:${r.rate}%"></div></div>
      <span class="rate-text">재료 일치 ${r.rate}%</span>
      ${r.missing.length === 0
        ? `<p class="ok">바로 만들 수 있어요!</p>`
        : `<p class="missing">부족: ${r.missing.join(", ")}</p>`}
    </article>`).join("");
}


// =====================================================
// 5. 이벤트 연결
// =====================================================
addBtn.addEventListener("click", addFromInput);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addFromInput();
});

quickList.addEventListener("click", (e) => {
  const btn = e.target.closest(".quick-btn");
  if (!btn) return;
  const name = btn.dataset.name;
  if (myIngredients.includes(name)) removeIngredient(name);
  else { addIngredient(name); renderIngredients(); }
});

resetBtn.addEventListener("click", () => {
  myIngredients = [];
  renderIngredients();
  resultList.innerHTML = "";
  resultMsg.textContent = "";
});

recommendBtn.addEventListener("click", showResults);
onlyReady.addEventListener("change", showResults);


// =====================================================
// 6. 처음 화면 그리기
// =====================================================
totalCount.textContent = recipes.length;
renderIngredients();
