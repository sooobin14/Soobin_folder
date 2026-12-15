/* 여행코스추천서비스 - 여행 코스 추천 로직과 화면 제어
 * data.js 의 REGIONS, PLACES 를 사용합니다.
 */

const MAX_STOPS = 5;          // 한 코스의 최대 장소 수
const WALK_KMH = 12;          // 이동 속도 가정 (도보·대중교통 혼합 평균)
const STORAGE_KEY = "today-courses";

/* ---------- 상태 ---------- */
const state = {
  region: "서울",
  start: regionCenter("서울"),
  startLabel: "기본: 서울 중심부",
  minutes: 0,
  budget: 0,
  title: "",
  pool: [],     // 조건에 맞는 후보 장소
  course: [],   // 현재 추천 코스
};

/* ---------- 유틸 ---------- */
const $ = id => document.getElementById(id);

const esc = s => String(s).replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));
const won = n => n.toLocaleString("ko-KR") + "원";
const fmtMin = m => (m >= 60 ? Math.floor(m / 60) + "시간 " : "") + (m % 60) + "분";
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

function regionCenter(name) {
  return { ...REGIONS.find(r => r.name === name).center };
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2000);
}

// 두 지점 사이의 직선 거리(km)
function haversineKm(a, b) {
  const R = 6371, rad = d => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

// 이동 시간(분) = 거리 / 속도 + 여유 5분
const legMin = (from, to) => Math.round(haversineKm(from, to) / WALK_KMH * 60) + 5;

// 코스 전체 계산: 구간별 이동 시간, 총 소요 시간, 이동 합계, 총 비용
function summarize(course, start) {
  let cur = start, total = 0, travel = 0, cost = 0;
  const legs = course.map(p => {
    const tm = legMin(cur, p);
    travel += tm;
    total += tm + p.stay;
    cost += p.cost;
    cur = p;
    return tm;
  });
  return { legs, total, travel, cost };
}

/* ---------- 추천 로직 ---------- */
// 가까운 장소부터 고르되, 남은 시간과 예산 안에 드는 장소만 담는다.
// 점수에 무작위 값을 더해 재추천할 때 결과가 달라지게 한다.
function buildCourse(pool, start, minutes, budget) {
  const course = [];
  let cur = start, time = 0, cost = 0;

  while (course.length < MAX_STOPS) {
    let best = null, bestScore = Infinity;

    for (const p of pool) {
      if (course.includes(p)) continue;
      const tm = legMin(cur, p);
      if (time + tm + p.stay > minutes) continue;
      if (cost + p.cost > budget) continue;

      const score = tm + Math.random() * 8;
      if (score < bestScore) { bestScore = score; best = p; }
    }
    if (!best) break;

    time += legMin(cur, best) + best.stay;
    cost += best.cost;
    course.push(best);
    cur = best;
  }
  return course;
}

// 같은 조건을 지키는 다른 장소로 바꾼다 (가까운 순으로 시도)
function swapPlace(i) {
  const prev = i === 0 ? state.start : state.course[i - 1];
  const used = state.course.map(p => p.id);
  const candidates = state.pool
    .filter(p => !used.includes(p.id))
    .sort((a, b) => legMin(prev, a) - legMin(prev, b));

  for (const cand of candidates) {
    const trial = [...state.course];
    trial[i] = cand;
    const s = summarize(trial, state.start);
    if (s.total <= state.minutes && s.cost <= state.budget) {
      state.course = trial;
      renderAll();
      toast(`${cand.name}(으)로 바꿨어요`);
      return;
    }
  }
  toast("조건에 맞는 다른 장소가 없어요. 예산이나 시간을 조정해 보세요");
}

function removePlace(i) {
  state.course.splice(i, 1);
  renderAll();
}

/* ---------- 출발 위치 · 지역 ---------- */
$("region").addEventListener("change", e => {
  state.region = e.target.value;
  state.start = regionCenter(state.region);
  state.startLabel = "기본: " + state.region + " 중심부";
  $("startLabel").textContent = state.startLabel;
});

$("geoBtn").addEventListener("click", () => {
  if (!navigator.geolocation) return toast("이 브라우저는 위치 기능을 지원하지 않아요");

  navigator.geolocation.getCurrentPosition(
    pos => {
      const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      // 선택한 지역에서 30km 넘게 떨어져 있으면 지역 중심부를 쓴다
      if (haversineKm(p, regionCenter(state.region)) > 30) {
        state.start = regionCenter(state.region);
        state.startLabel = "기본: " + state.region + " 중심부";
        toast(state.region + " 밖이라 중심부를 기준으로 추천해요");
      } else {
        state.start = p;
        state.startLabel = "현재 위치 사용 중";
      }
      $("startLabel").textContent = state.startLabel;
    },
    () => toast("위치 권한이 거부되었어요. 기본 위치로 추천합니다"),
    { timeout: 8000 }
  );
});

/* ---------- 추천받기 ---------- */
function showFormError(msg) {
  const e = $("formError");
  e.textContent = msg;
  e.classList.remove("hidden");
}

$("recommendBtn").addEventListener("click", () => {
  $("formError").classList.add("hidden");

  const st = $("startTime").value, et = $("endTime").value;
  const budget = Number($("budget").value);
  const prefs = [...document.querySelectorAll("#prefs input:checked")].map(i => i.value);

  if (!st || !et) return showFormError("여행 시작·종료 시간을 입력해 주세요.");
  const minutes = toMin(et) - toMin(st);
  if (minutes <= 0) return showFormError("종료 시간이 시작 시간보다 늦어야 해요.");
  if (!(budget >= 0)) return showFormError("예산은 0원 이상으로 입력해 주세요.");
  if (prefs.length === 0) return showFormError("여행 취향을 하나 이상 선택해 주세요.");

  state.region = $("region").value;
  state.minutes = minutes;
  state.budget = budget;
  state.title = `${state.region} ${st}~${et} 코스`;
  state.pool = PLACES.filter(p => p.region === state.region && p.cats.some(c => prefs.includes(c)));

  runRecommend();
  $("resultCard").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("reBtn").addEventListener("click", () => runRecommend());

function runRecommend() {
  state.course = buildCourse(state.pool, state.start, state.minutes, state.budget);
  $("resultCard").classList.remove("hidden");
  $("resultTitle").textContent = "2. 추천 코스 · " + state.title;
  $("shareBox").classList.add("hidden");
  renderAll();
}

/* ---------- 렌더링 ---------- */
function renderAll() {
  renderNotice();
  renderResult();
  drawMap();
}

// FR-013: 장소가 부족할 때 조정 방법을 안내한다
function renderNotice() {
  const box = $("noticeBox");
  if (state.course.length >= 2) { box.innerHTML = ""; return; }
  box.innerHTML = `
    <div class="notice error">
      조건에 맞는 장소가 부족해요. 아래를 조정해 보세요.<br>
      · 검색 범위: 다른 지역을 선택해 보세요<br>
      · 예산: 예산을 조금 늘려 보세요<br>
      · 여행 시간: 종료 시간을 조금 늦춰 보세요<br>
      · 취향: 다른 취향을 더 선택해 보세요
    </div>`;
}

function renderResult() {
  const hasCourse = state.course.length > 0;
  const { legs, total, travel, cost } = summarize(state.course, state.start);

  $("summary").classList.toggle("hidden", !hasCourse);
  $("sumTime").textContent = fmtMin(total);
  $("sumTravel").textContent = fmtMin(travel);
  $("sumCost").textContent = won(cost);

  if (!hasCourse) {
    $("places").innerHTML = `<div class="empty">추천할 코스가 없어요. 조건을 조정해 다시 시도해 주세요.</div>`;
  } else {
    $("places").innerHTML = state.course.map((p, i) => `
      <div class="leg">${i === 0 ? "출발 위치에서" : "이전 장소에서"} 이동 약 ${fmtMin(legs[i])}</div>
      <div class="place">
        <h3>${i + 1}. ${esc(p.name)}<span class="tag">${esc(p.type)}</span></h3>
        <div class="meta">
          체류 ${fmtMin(p.stay)} · 예상 비용 ${won(p.cost)}<br>
          운영 시간: ${esc(p.hours)}<br>
          추천 이유: ${esc(p.reason)}
        </div>
        <div class="actions">
          <button type="button" class="ghost" onclick="swapPlace(${i})">다른 장소로 바꾸기</button>
          <button type="button" class="danger" onclick="removePlace(${i})">삭제</button>
        </div>
      </div>`).join("");
  }

  $("saveBtn").disabled = state.course.length < 2;
  $("shareBtn").disabled = state.course.length < 2;
}

/* 좌표를 이어 그린 약도. 외부 지도 타일에 기대지 않으므로 어디서든 동작한다. */
function drawMap() {
  const box = $("map");
  if (state.course.length === 0) { box.innerHTML = ""; return; }

  const pts = [{ name: "출발", lat: state.start.lat, lng: state.start.lng }, ...state.course];
  const W = 600, H = 340, pad = 50;

  const lats = pts.map(p => p.lat), lngs = pts.map(p => p.lng);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const spanLat = Math.max(maxLat - minLat, 0.01);
  const spanLng = Math.max(maxLng - minLng, 0.01);

  // 가로세로 비율을 유지하면서 가운데에 맞춘다
  const scale = Math.min((W - pad * 2) / spanLng, (H - pad * 2) / spanLat);
  const offX = ((W - pad * 2) - spanLng * scale) / 2;
  const offY = ((H - pad * 2) - spanLat * scale) / 2;

  const coords = pts.map(p => ({
    x: pad + offX + (p.lng - minLng) * scale,
    y: H - pad - offY - (p.lat - minLat) * scale,
  }));

  const line = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const dots = coords.map((c, i) => `
    <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="16" fill="${i === 0 ? "#14b8a6" : "#ff6b4a"}"/>
    <text x="${c.x.toFixed(1)}" y="${(c.y + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${i === 0 ? "S" : i}</text>
    <text x="${c.x.toFixed(1)}" y="${(c.y - 24).toFixed(1)}" text-anchor="middle" font-size="13" fill="#1d1f2b">${esc(pts[i].name)}</text>`).join("");

  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="추천 코스 약도" style="display:block">
      <rect width="${W}" height="${H}" fill="#fffaf5"/>
      <polyline points="${line}" fill="none" stroke="#ff6b4a" stroke-width="4"
                stroke-dasharray="8 8" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>
    <div class="meta" style="text-align:center;margin:6px 0 12px">
      좌표를 이어 그린 약도입니다. 실제 거리와 방향은 지도 앱에서 확인하세요.
    </div>`;
}

/* ---------- 저장 ---------- */
function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function writeSaved(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    toast("브라우저 저장 공간을 사용할 수 없어요");
    return false;
  }
}

$("saveBtn").addEventListener("click", () => {
  if (state.course.length < 2) return toast("장소가 2곳 이상 있어야 저장할 수 있어요");

  const { total, cost } = summarize(state.course, state.start);
  const list = loadSaved();
  list.unshift({
    id: Date.now(),
    title: state.title,
    total,
    cost,
    savedAt: new Date().toLocaleString("ko-KR"),
    places: state.course.map(p => p.id),
  });

  if (writeSaved(list)) {
    renderSaved();
    toast("코스를 저장했어요");
  }
});

function renderSaved() {
  const list = loadSaved();
  $("savedList").innerHTML = list.length === 0
    ? `<div class="empty">아직 저장한 코스가 없어요.</div>`
    : list.map(item => `
      <div class="saved-item">
        <div>
          <b>${esc(item.title)}</b><br>
          <small>${fmtMin(item.total)} · ${won(item.cost)} · ${esc(item.savedAt)}</small>
        </div>
        <div class="row">
          <button type="button" class="ghost" onclick="openSaved(${item.id})">보기</button>
          <button type="button" class="danger" onclick="deleteSaved(${item.id})">삭제</button>
        </div>
      </div>`).join("");
}

function openSaved(id) {
  const item = loadSaved().find(x => x.id === id);
  if (!item) return;

  state.title = item.title;
  state.course = item.places.map(pid => PLACES.find(p => p.id === pid)).filter(Boolean);
  $("resultCard").classList.remove("hidden");
  $("resultTitle").textContent = "저장한 코스 · " + item.title;
  $("shareBox").classList.add("hidden");
  renderAll();
  $("resultCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteSaved(id) {
  writeSaved(loadSaved().filter(x => x.id !== id));
  renderSaved();
  toast("저장한 코스를 삭제했어요");
}

/* ---------- 공유 ---------- */
// 클립보드 복사가 막힌 환경에서는 텍스트 상자에 내용을 띄워 직접 복사하게 한다
$("shareBtn").addEventListener("click", async () => {
  if (state.course.length < 2) return toast("장소가 2곳 이상 있어야 공유할 수 있어요");

  const { total, cost } = summarize(state.course, state.start);
  const text = `[여행코스추천서비스] ${state.title}\n` +
    state.course.map((p, i) => `${i + 1}. ${p.name} (체류 ${fmtMin(p.stay)})`).join("\n") +
    `\n총 예상 ${fmtMin(total)} · ${won(cost)}`;

  try {
    await navigator.clipboard.writeText(text);
    toast("코스 내용을 복사했어요");
  } catch {
    const box = $("shareBox");
    box.value = text;
    box.classList.remove("hidden");
    box.select();
    toast("자동 복사가 막혔어요. 아래 내용을 직접 복사해 주세요");
  }
});

/* ---------- 초기화 ---------- */
renderSaved();
