const schoolsRaw = [
  { id: "sch_li", name: "理工大学", wx: 0.6, wy: 0.8 },
  { id: "sch_shi", name: "师范大学", wx: 2.8, wy: 0.9 },
  { id: "sch_cai", name: "财经大学", wx: 4.6, wy: 3.1 },
  { id: "sch_yi", name: "医学院", wx: 1.8, wy: 4.0 }
];

const restaurantsRaw = [
  { id: "st_01", name: "阿婆砂锅饭", school: "理工大学", cuisine: "粤式", avg: 23, score: 4.6, scene: ["solo", "late"], tags: ["出餐快", "晚自习友好", "学生折扣"], desc: "夜间营业到 23:30，适合自习后快速补能。", wx: 0.95, wy: 1.08 },
  { id: "st_02", name: "辣椒计划冒菜", school: "理工大学", cuisine: "川湘", avg: 34, score: 4.5, scene: ["group", "late"], tags: ["可自选配菜", "团购常驻", "重口味"], desc: "宿舍聚餐高频选手，性价比高。", wx: 1.22, wy: 0.62 },
  { id: "st_03", name: "电科烤盘饭", school: "理工大学", cuisine: "快餐", avg: 26, score: 4.4, scene: ["solo", "group"], tags: ["排队快", "加饭免费", "午间爆满"], desc: "工科男生常驻，分量友好。", wx: 0.72, wy: 1.38 },
  { id: "st_04", name: "理工牛肉面", school: "理工大学", cuisine: "粉面", avg: 20, score: 4.3, scene: ["solo", "late"], tags: ["夜宵", "汤底浓", "预算低"], desc: "夜里 1 点也能吃到热面。", wx: 0.38, wy: 1.34 },
  { id: "st_05", name: "西门奶茶站", school: "理工大学", cuisine: "奶茶", avg: 17, score: 4.4, scene: ["solo", "date"], tags: ["新品快", "打卡", "下课高峰"], desc: "高峰时段排队快但翻台快。", wx: 1.42, wy: 0.92 },
  { id: "st_06", name: "青禾轻食碗", school: "师范大学", cuisine: "轻食", avg: 29, score: 4.4, scene: ["solo", "date"], tags: ["低脂", "拍照好看", "安静"], desc: "备考期和健身党常去。", wx: 3.06, wy: 1.28 },
  { id: "st_07", name: "九号烤肉局", school: "师范大学", cuisine: "韩式", avg: 69, score: 4.7, scene: ["group", "date"], tags: ["聚会氛围", "套餐划算", "可预约"], desc: "社团团建和生日局热门。", wx: 3.34, wy: 0.94 },
  { id: "st_08", name: "桂花糖水铺", school: "师范大学", cuisine: "甜品", avg: 16, score: 4.5, scene: ["date", "solo"], tags: ["甜品", "打卡", "下午茶"], desc: "师大情侣约会常选。", wx: 2.58, wy: 1.26 },
  { id: "st_09", name: "白墙西餐馆", school: "师范大学", cuisine: "西式", avg: 62, score: 4.6, scene: ["date", "group"], tags: ["环境好", "氛围感", "预约优先"], desc: "节日用餐体验稳定。", wx: 2.86, wy: 0.44 },
  { id: "st_10", name: "图书馆咖啡吧", school: "师范大学", cuisine: "咖啡", avg: 31, score: 4.5, scene: ["solo", "date"], tags: ["安静", "插座多", "轻办公"], desc: "适合边复习边补能。", wx: 2.18, wy: 0.92 },
  { id: "st_11", name: "老街牛杂粉", school: "财经大学", cuisine: "粉面", avg: 18, score: 4.3, scene: ["solo", "late"], tags: ["便宜", "分量足", "深夜营业"], desc: "月底吃土期高频选项。", wx: 4.22, wy: 3.48 },
  { id: "st_12", name: "云里云南菜", school: "财经大学", cuisine: "云贵", avg: 52, score: 4.6, scene: ["group", "date"], tags: ["特色风味", "环境好", "适合聚会"], desc: "菌菇锅口碑稳定。", wx: 4.84, wy: 2.84 },
  { id: "st_13", name: "财大铁板烧", school: "财经大学", cuisine: "日式", avg: 46, score: 4.4, scene: ["group", "solo"], tags: ["性价比", "加料", "晚间热闹"], desc: "社团活动后常聚。", wx: 4.98, wy: 3.24 },
  { id: "st_14", name: "江边烧烤场", school: "财经大学", cuisine: "烧烤", avg: 57, score: 4.5, scene: ["group", "late"], tags: ["夜宵", "露天", "朋友局"], desc: "周末排队久但回头率高。", wx: 4.72, wy: 3.62 },
  { id: "st_15", name: "港式茶餐厅", school: "财经大学", cuisine: "粤式", avg: 44, score: 4.4, scene: ["group", "date"], tags: ["出品稳", "奶茶好喝", "就餐快"], desc: "中午翻台快，适合赶课。", wx: 4.22, wy: 2.72 },
  { id: "st_16", name: "回声居酒屋", school: "医学院", cuisine: "日式", avg: 78, score: 4.8, scene: ["date", "group"], tags: ["氛围灯光", "招牌烧鸟", "周末热门"], desc: "约会偏好高，建议提前订位。", wx: 2.08, wy: 4.34 },
  { id: "st_17", name: "深巷饺子馆", school: "医学院", cuisine: "北方", avg: 24, score: 4.5, scene: ["solo", "group"], tags: ["手工现包", "暖胃", "高峰略排队"], desc: "考试周高频回血餐厅。", wx: 1.46, wy: 4.24 },
  { id: "st_18", name: "药膳瓦罐汤", school: "医学院", cuisine: "汤煲", avg: 28, score: 4.6, scene: ["solo", "group"], tags: ["温补", "清淡", "学习党"], desc: "医学生熬夜后偏爱。", wx: 1.62, wy: 3.64 },
  { id: "st_19", name: "深夜炒粉车", school: "医学院", cuisine: "快餐", avg: 19, score: 4.2, scene: ["late", "solo"], tags: ["夜宵", "便宜", "路边档"], desc: "凌晨两点还亮灯。", wx: 1.98, wy: 4.56 },
  { id: "st_20", name: "医学院鸡汤粉", school: "医学院", cuisine: "粉面", avg: 22, score: 4.3, scene: ["solo", "late"], tags: ["热汤", "出餐快", "值班党"], desc: "值班结束后来一碗最舒服。", wx: 2.42, wy: 3.86 },
  { id: "st_21", name: "中轴奶茶公社", school: "师范大学", cuisine: "奶茶", avg: 19, score: 4.4, scene: ["solo", "date"], tags: ["联名款", "中转站", "排队短"], desc: "四校中间交通节点热门店。", wx: 2.62, wy: 2.14 },
  { id: "st_22", name: "城芯面食铺", school: "理工大学", cuisine: "粉面", avg: 26, score: 4.4, scene: ["solo", "group"], tags: ["中轴", "手工面", "性价比"], desc: "位于学校中间区，午餐高峰热门。", wx: 2.02, wy: 2.26 },
  { id: "st_23", name: "联校烧烤站", school: "财经大学", cuisine: "烧烤", avg: 49, score: 4.5, scene: ["group", "late"], tags: ["中间区", "夜宵", "聚会"], desc: "校际球赛后常聚于此。", wx: 3.48, wy: 2.58 },
  { id: "st_24", name: "中央饭团屋", school: "医学院", cuisine: "日式", avg: 28, score: 4.3, scene: ["solo", "date"], tags: ["便携", "通勤", "早午餐"], desc: "校际巴士站旁，通勤党高频。", wx: 3.02, wy: 1.82 }
];

const roadNodesRaw = [
  { id: "n1", wx: 0.4, wy: 0.6 },
  { id: "n2", wx: 1.4, wy: 0.6 },
  { id: "n3", wx: 2.4, wy: 0.6 },
  { id: "n4", wx: 3.4, wy: 0.6 },
  { id: "n5", wx: 4.4, wy: 0.6 },
  { id: "n6", wx: 5.0, wy: 0.6 },
  { id: "n7", wx: 5.0, wy: 1.8 },
  { id: "n8", wx: 5.0, wy: 3.0 },
  { id: "n9", wx: 5.0, wy: 4.2 },
  { id: "n10", wx: 4.0, wy: 4.2 },
  { id: "n11", wx: 3.0, wy: 4.2 },
  { id: "n12", wx: 2.0, wy: 4.2 },
  { id: "n13", wx: 1.0, wy: 4.2 },
  { id: "n14", wx: 0.5, wy: 4.2 },
  { id: "n15", wx: 0.5, wy: 3.0 },
  { id: "n16", wx: 0.5, wy: 1.8 },
  { id: "n17", wx: 1.8, wy: 1.8 },
  { id: "n18", wx: 3.0, wy: 1.8 },
  { id: "n19", wx: 4.2, wy: 1.8 },
  { id: "n20", wx: 1.8, wy: 3.0 },
  { id: "n21", wx: 3.0, wy: 3.0 },
  { id: "n22", wx: 4.2, wy: 3.0 },
  { id: "n23", wx: 2.4, wy: 2.4 },
  { id: "n24", wx: 3.8, wy: 2.4 }
];

const baseRoadEdges = [
  ["n1", "n2"], ["n2", "n3"], ["n3", "n4"], ["n4", "n5"], ["n5", "n6"],
  ["n6", "n7"], ["n7", "n8"], ["n8", "n9"],
  ["n9", "n10"], ["n10", "n11"], ["n11", "n12"], ["n12", "n13"], ["n13", "n14"],
  ["n14", "n15"], ["n15", "n16"], ["n16", "n1"],
  ["n17", "n18"], ["n18", "n19"], ["n20", "n21"], ["n21", "n22"],
  ["n12", "n20"], ["n5", "n19"], ["n8", "n22"], ["n2", "n17"],
  ["n18", "n23"], ["n23", "n24"], ["n24", "n19"],
  ["n20", "n23"]
];

const roadCorridors = [
  ["n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9"],
  ["n9", "n10", "n11", "n12", "n13", "n14", "n15", "n16", "n1"],
  ["n2", "n17", "n18", "n19", "n5"],
  ["n12", "n20", "n21", "n22", "n8"],
  ["n18", "n23", "n24", "n19"],
  ["n20", "n23"]
];

const cuisineIcons = {
  奶茶: "🥤",
  粉面: "🍜",
  烧烤: "🍢",
  咖啡: "☕",
  日式: "🍣",
  粤式: "🥘",
  川湘: "🌶️",
  快餐: "🍱",
  韩式: "🍗",
  轻食: "🥗",
  甜品: "🍰",
  西式: "🍔",
  云贵: "🍲",
  北方: "🥟",
  汤煲: "🍲"
};

const schoolVariantById = {
  sch_li: "school-li",
  sch_shi: "school-shi",
  sch_cai: "school-cai",
  sch_yi: "school-yi"
};

const schoolIconById = {
  sch_li: "🏛️",
  sch_shi: "📚",
  sch_cai: "💹",
  sch_yi: "🏥"
};

const schoolAccessNodeIdsById = {
  sch_li: ["n16", "n1", "n2"],
  sch_shi: ["n3", "n4", "n17"],
  sch_cai: ["n22", "n8", "n7"],
  sch_yi: ["n12", "n13", "n20"]
};

const travelModes = {
  walk: { label: "步行", speed: 4.8 },
  bike: { label: "骑行（自行车）", speed: 15 },
  ebike: { label: "骑行（电动车）", speed: 24 },
  drive: { label: "驾车", speed: 32 }
};

const schoolFilter = document.getElementById("schoolFilter");
const storeFilter = document.getElementById("storeFilter");
const cuisineFilter = document.getElementById("cuisineFilter");
const budgetFilter = document.getElementById("budgetFilter");
const sceneFilter = document.getElementById("sceneFilter");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const travelMode = document.getElementById("travelMode");
const routeInfo = document.getElementById("routeInfo");
const mapCanvas = document.getElementById("mapCanvas");
const mapViewport = document.getElementById("mapViewport");
const danmuLayer = document.getElementById("danmuLayer");
const zoomRange = document.getElementById("zoomRange");
const zoomLabel = document.getElementById("zoomLabel");
const zoomHint = document.getElementById("zoomHint");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const mapSearchInput = document.getElementById("mapSearchInput");
const authBtn = document.getElementById("authBtn");
const logoutBtn = document.getElementById("logoutBtn");
const authModal = document.getElementById("authModal");
const authCloseBtn = document.getElementById("authCloseBtn");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authSkipBtn = document.getElementById("authSkipBtn");
const authNickInput = document.getElementById("authNickInput");
const authSchoolInput = document.getElementById("authSchoolInput");
const authSchoolPickerBtn = document.getElementById("authSchoolPickerBtn");
const schoolPickerModal = document.getElementById("schoolPickerModal");
const schoolPickerCloseBtn = document.getElementById("schoolPickerCloseBtn");
const schoolPickerList = document.getElementById("schoolPickerList");
const recommendBtn = document.getElementById("recommendBtn");
const recommendDeck = document.getElementById("recommendDeck");
const deckCard = document.getElementById("deckCard");
const deckSkipBtn = document.getElementById("deckSkipBtn");
const deckKeepBtn = document.getElementById("deckKeepBtn");
const closeDeckBtn = document.getElementById("closeDeckBtn");
const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const commentInput = document.getElementById("commentInput");
const sendCommentBtn = document.getElementById("sendCommentBtn");
const feedbackStat = document.getElementById("feedbackStat");
const quickComments = document.querySelectorAll(".quick-comment");
const restaurantList = document.getElementById("restaurantList");
const resultCount = document.getElementById("resultCount");
const statBox = document.getElementById("statBox");
const MAP_BASE_WIDTH = 700;
const MAP_BASE_HEIGHT = 400;

const dishImages = restaurantsRaw.map((_, index) =>
  index === 0
    ? "./img/生成店铺招牌菜图片.png"
    : `./img/${encodeURIComponent(`生成店铺招牌菜图片 (${index}).png`)}`
);

let activeRoute = null;
let routeSchoolId = null;
let routeStoreId = null;
let mapZoom = Number(zoomRange.value) / 100;
const feedbackByStore = {};
let pinchState = null;
let filteredCache = [];
const activePointers = new Map();
let renderedStoresCache = [];
let searchTerm = "";
let searchHighlightStoreId = null;
let deckQueue = [];
let deckIndex = 0;
let deckSwipe = null;
let lastRouteKey = null;
let userProfile = null;

const LOGIN_STORAGE_KEY = "foodmap_user_profile";

const bounds = { minX: 0.0, maxX: 5.2, minY: 0.2, maxY: 4.8, pad: 8 };

function toPercent(wx, wy) {
  const x = bounds.pad + ((wx - bounds.minX) / (bounds.maxX - bounds.minX)) * (100 - bounds.pad * 2);
  const y = bounds.pad + ((wy - bounds.minY) / (bounds.maxY - bounds.minY)) * (100 - bounds.pad * 2);
  return { x, y };
}

function withScreenPoint(item) {
  const p = toPercent(item.wx, item.wy);
  return { ...item, x: p.x, y: p.y };
}

const universities = schoolsRaw.map(withScreenPoint);
const restaurants = restaurantsRaw.map((r, index) => ({
  ...withScreenPoint(r),
  image: dishImages[index] || ""
}));

// Latest user-confirmed remapping based on the current visual mapping.
const imageById = Object.fromEntries(restaurants.map((r) => [r.id, r.image]));
const st03 = restaurants.find((r) => r.id === "st_03");
const st04 = restaurants.find((r) => r.id === "st_04");
const st06 = restaurants.find((r) => r.id === "st_06");
const st14 = restaurants.find((r) => r.id === "st_14");
const st15 = restaurants.find((r) => r.id === "st_15");
if (st03 && st04 && st06 && st14 && st15) {
  st03.image = imageById.st_04;
  st04.image = imageById.st_06;
  st06.image = imageById.st_03;
  st15.image = imageById.st_14;
  st14.image = imageById.st_15;
}
const roadNodes = roadNodesRaw.map(withScreenPoint);

const locationMap = {};
[...universities, ...restaurants, ...roadNodes].forEach((p) => {
  locationMap[p.id] = { x: p.x, y: p.y, wx: p.wx, wy: p.wy };
});

function distanceById(a, b) {
  const p1 = locationMap[a];
  const p2 = locationMap[b];
  const dx = p1.wx - p2.wx;
  const dy = p1.wy - p2.wy;
  return Math.sqrt(dx * dx + dy * dy);
}

function nearestRoadNodeId(entityId) {
  let nearest = roadNodes[0].id;
  let min = Number.POSITIVE_INFINITY;
  roadNodes.forEach((n) => {
    const d = distanceById(entityId, n.id);
    if (d < min) {
      min = d;
      nearest = n.id;
    }
  });
  return nearest;
}

function nearestRoadNodeIds(entityId, count = 1) {
  return [...roadNodes]
    .sort((a, b) => distanceById(entityId, a.id) - distanceById(entityId, b.id))
    .slice(0, count)
    .map((n) => n.id);
}

function getSchoolAccessNodeIds(schoolId) {
  const preset = schoolAccessNodeIdsById[schoolId];
  if (preset && preset.length) return preset;
  return nearestRoadNodeIds(schoolId, 2);
}

function buildGraph(extraEdges) {
  const graph = {};
  const allEdges = [...baseRoadEdges, ...extraEdges];
  allEdges.forEach(([from, to]) => {
    const weight = distanceById(from, to);
    if (!graph[from]) graph[from] = [];
    if (!graph[to]) graph[to] = [];
    graph[from].push({ to, weight });
    graph[to].push({ to: from, weight });
  });
  return graph;
}

function shortestPath(graph, start, end) {
  const dist = {};
  const prev = {};
  const nodes = new Set(Object.keys(graph));

  nodes.forEach((n) => {
    dist[n] = Number.POSITIVE_INFINITY;
    prev[n] = null;
  });
  dist[start] = 0;

  while (nodes.size > 0) {
    let current = null;
    nodes.forEach((n) => {
      if (current === null || dist[n] < dist[current]) current = n;
    });

    if (current === null || dist[current] === Number.POSITIVE_INFINITY) break;
    nodes.delete(current);
    if (current === end) break;

    (graph[current] || []).forEach((edge) => {
      const alt = dist[current] + edge.weight;
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = current;
      }
    });
  }

  if (dist[end] === Number.POSITIVE_INFINITY) return null;
  const path = [];
  let walk = end;
  while (walk) {
    path.unshift(walk);
    walk = prev[walk];
  }
  return { path, distance: dist[end] };
}

function routeSchoolToStore(schoolId, storeId) {
  const school = universities.find((u) => u.id === schoolId);
  const store = restaurants.find((r) => r.id === storeId);
  if (!school || !store) return null;

  const schoolAccess = getSchoolAccessNodeIds(school.id);
  const extraEdges = [
    ...schoolAccess.map((nodeId) => [school.id, nodeId]),
    [store.id, nearestRoadNodeId(store.id)]
  ];
  return shortestPath(buildGraph(extraEdges), school.id, store.id);
}

function initSelects() {
  const schoolOptions = ["all", ...new Set(restaurants.map((r) => r.school))];
  const cuisineOptions = ["all", ...new Set(restaurants.map((r) => r.cuisine))];

  schoolFilter.innerHTML = schoolOptions.map((s) => `<option value="${s}">${s === "all" ? "不限" : s}</option>`).join("");
  cuisineFilter.innerHTML = cuisineOptions.map((c) => `<option value="${c}">${c === "all" ? "不限" : c}</option>`).join("");
  storeFilter.innerHTML = [
    '<option value="all">不限</option>',
    ...restaurants.map((r) => `<option value="${r.id}">${r.name}（${r.school}）</option>`)
  ].join("");
}

function curvedEdgePath(a, b) {
  const p1 = locationMap[a];
  const p2 = locationMap[b];
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.max(Math.sqrt(dx * dx + dy * dy), 0.001);
  const nx = -dy / len;
  const ny = dx / len;
  const offset = Math.min(0.45, len * 0.05);
  return `M ${p1.x} ${p1.y} Q ${mx + nx * offset} ${my + ny * offset} ${p2.x} ${p2.y}`;
}

function curvedLeftConnectorPath(a, b) {
  const p1 = locationMap[a];
  const p2 = locationMap[b];
  const c1x = p1.x + (p2.x - p1.x) * 0.62;
  const c1y = p1.y + (p2.y - p1.y) * 0.12;
  const c2x = p2.x + 2.5;
  const c2y = p2.y - 0.2;
  return `M ${p1.x} ${p1.y} C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
}

function buildSmoothSplinePath(pointIds, tension = 0.13) {
  const points = pointIds.map((id) => locationMap[id]).filter(Boolean);
  if (points.length < 2) return "";
  if (points.length === 2) return curvedEdgePath(pointIds[0], pointIds[1]);

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;

    const c1x = p1.x + (p2.x - p0.x) * tension;
    const c1y = p1.y + (p2.y - p0.y) * tension;
    const c2x = p2.x - (p3.x - p1.x) * tension;
    const c2y = p2.y - (p3.y - p1.y) * tension;

    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

function polylinePathFromIds(pointIds) {
  const points = pointIds.map((id) => locationMap[id]).filter(Boolean);
  if (!points.length) return "";
  return points.map((p, index) => `${index === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

function renderRoadLayer(route) {
  const basePaths = roadCorridors
    .map((chain) => {
      const isMiddleConnector = chain.length === 2 && chain[0] === "n20" && chain[1] === "n23";
      const d = isMiddleConnector ? curvedLeftConnectorPath(chain[0], chain[1]) : buildSmoothSplinePath(chain, 0.14);
      return `<path class="road-base" d="${d}"></path>`;
    })
    .join("");

  const linkPaths = restaurants
    .map((store) => {
      const nearId = nearestRoadNodeId(store.id);
      return `<path class="road-link" d="${curvedEdgePath(store.id, nearId)}"></path>`;
    })
    .join("");

  const schoolLinkPaths = universities
    .map((school) => {
      const nearIds = getSchoolAccessNodeIds(school.id).slice(0, 2);
      return nearIds
        .map((nearId) => `<path class="road-link" d="${curvedEdgePath(school.id, nearId)}"></path>`)
        .join("");
    })
    .join("");

  const routePath = route && route.path.length > 1
    ? `<path class="road-route" d="${polylinePathFromIds(route.path)}"></path>`
    : "";

  return `<svg class="road-layer" viewBox="0 0 100 100" preserveAspectRatio="none">${basePaths}${linkPaths}${schoolLinkPaths}${routePath}</svg>`;
}

function getStoreReviewDanmu(store) {
  const phrasePool = [
    "同学说：排队不久，味道很稳",
    "同学说：性价比高，月底友好",
    "同学说：份量挺足，适合下课冲",
    "同学说：这家回头率很高",
    "同学说：环境不错，适合小聚"
  ];
  const tag = store.tags && store.tags.length ? store.tags[Math.floor(Math.random() * store.tags.length)] : "学生推荐";
  const phrase = phrasePool[Math.floor(Math.random() * phrasePool.length)];
  return `${store.name} · ${tag} | ${phrase}`;
}

function getFiltered(ignoreSchool = false, ignoreSearch = false) {
  const school = schoolFilter.value;
  const cuisine = cuisineFilter.value;
  const budget = budgetFilter.value;
  const scene = sceneFilter.value;
  const keyword = ignoreSearch ? "" : searchTerm.trim().toLowerCase();

  return restaurants.filter((r) => {
    const bySchool = ignoreSchool || school === "all" || r.school === school;
    const byCuisine = cuisine === "all" || r.cuisine === cuisine;
    const byBudget = budget === "all" || r.avg <= Number(budget);
    const byScene = scene === "all" || r.scene.includes(scene);
    const searchText = [r.name, r.school, r.cuisine, r.desc, ...(r.tags || [])].join(" ").toLowerCase();
    const bySearch = !keyword || searchText.includes(keyword);
    return bySchool && byCuisine && byBudget && byScene && bySearch;
  });
}

function getDeckSource() {
  const source = getFiltered(true, true);
  const fallback = source.length ? source : restaurants;
  return [...fallback].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.avg - b.avg;
  });
}

function renderDeckCard() {
  if (!deckQueue.length) {
    deckCard.innerHTML = "<h3>暂无推荐</h3><p>当前筛选条件过严，放宽预算或场景再试试。</p>";
    return;
  }

  const store = deckQueue[deckIndex % deckQueue.length];
  const distanceText = routeSchoolId ? `距起点约 ${distanceById(routeSchoolId, store.id).toFixed(2)} km` : "先选学校可显示实时可达距离";
  deckCard.innerHTML = `
    <h3>${store.name}</h3>
    <p>${store.school} · ${store.cuisine} · 评分 ${store.score} · 人均 ${store.avg} 元</p>
    <div class="deck-image-frame"><img class="deck-image" src="${store.image}" alt="${store.name} 招牌菜" loading="lazy" decoding="async" /></div>
    <p>${store.desc}</p>
    <p>${distanceText}</p>
    <div class="deck-tags">${store.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
  `;
}

function closeRecommendDeck() {
  recommendDeck.classList.add("hidden");
}

function openRecommendDeck() {
  deckQueue = getDeckSource();
  deckIndex = 0;
  recommendDeck.classList.remove("hidden");
  renderDeckCard();
}

function advanceDeck(direction) {
  if (!deckQueue.length) return;
  deckCard.classList.remove("swipe-left", "swipe-right");
  deckCard.classList.add(direction === "left" ? "swipe-left" : "swipe-right");
  setTimeout(() => {
    deckCard.classList.remove("swipe-left", "swipe-right");
    deckCard.style.transform = "";
    deckCard.style.opacity = "";
    deckIndex = (deckIndex + 1) % deckQueue.length;
    renderDeckCard();
  }, 180);
}

function keepCurrentDeckStore() {
  if (!deckQueue.length) return;
  const store = deckQueue[deckIndex % deckQueue.length];
  routeStoreId = store.id;
  storeFilter.value = store.id;
  updateRoute();
  applyFilters();
  refreshFeedbackStat();
  spawnDanmu(`闪卡命中：${store.name}`);
  advanceDeck("right");
}

function bindDeckSwipe() {
  deckCard.addEventListener("pointerdown", (evt) => {
    deckSwipe = { pointerId: evt.pointerId, startX: evt.clientX, deltaX: 0 };
    deckCard.setPointerCapture(evt.pointerId);
  });

  deckCard.addEventListener("pointermove", (evt) => {
    if (!deckSwipe || deckSwipe.pointerId !== evt.pointerId) return;
    deckSwipe.deltaX = evt.clientX - deckSwipe.startX;
    const rotate = Math.max(-12, Math.min(12, deckSwipe.deltaX / 14));
    deckCard.style.transform = `translateX(${deckSwipe.deltaX}px) rotate(${rotate}deg)`;
    deckCard.style.opacity = String(Math.max(0.5, 1 - Math.abs(deckSwipe.deltaX) / 250));
  });

  const onPointerFinish = (evt) => {
    if (!deckSwipe || deckSwipe.pointerId !== evt.pointerId) return;
    const moved = deckSwipe.deltaX;
    deckCard.releasePointerCapture(evt.pointerId);
    deckSwipe = null;

    if (moved <= -70) {
      advanceDeck("left");
      return;
    }
    if (moved >= 70) {
      keepCurrentDeckStore();
      return;
    }

    deckCard.style.transform = "";
    deckCard.style.opacity = "";
  };

  deckCard.addEventListener("pointerup", onPointerFinish);
  deckCard.addEventListener("pointercancel", onPointerFinish);
}

function renderMap(filteredRestaurants, route) {
  const filteredSet = new Set(filteredRestaurants.map((r) => r.id));
  const distanceSchoolId =
    routeSchoolId || (schoolFilter.value !== "all" ? (universities.find((u) => u.name === schoolFilter.value) || {}).id : null);

  const schoolNodes = universities
    .map((u) => {
      const active = routeSchoolId === u.id;
      const variant = schoolVariantById[u.id] || "";
      const icon = schoolIconById[u.id] || "🏫";
      return `<button class="map-node map-node--school ${variant} ${active ? "active route-focus" : ""}" data-kind="school" data-id="${u.id}" style="left:${u.x}%;top:${u.y}%"><span class="school-icon">${icon}</span><span>${u.name}</span></button>`;
    })
    .join("");

  const storeNodes = restaurants
    .map((r) => {
      const active = routeStoreId === r.id;
      const focus = route && route.path[route.path.length - 1] === r.id;
      const searchHit = searchHighlightStoreId === r.id;
      const searchFocusMode = Boolean(searchHighlightStoreId);
      const schoolFar =
        distanceSchoolId && distanceById(distanceSchoolId, r.id) > 3 ? "muted" : "";
      const filteredMuted = !distanceSchoolId && !filteredSet.has(r.id) ? "muted" : "";
      const muted = searchFocusMode ? (searchHit ? "" : "muted") : (schoolFar ? "muted" : filteredMuted);
      const icon = cuisineIcons[r.cuisine] || "🍽️";
      const showName = mapZoom >= 1.2 || searchHit;
      return `<button class="map-node map-node--store ${active ? "active" : ""} ${focus ? "route-focus" : ""} ${searchHit ? "search-hit" : ""} ${muted}" data-kind="store" data-id="${r.id}" title="${r.name} · ${r.cuisine}" style="left:${r.x}%;top:${r.y}%"><span class="store-icon">${icon}</span>${showName ? `<span class="store-name">${r.name}</span>` : ""}</button>`;
    })
    .join("");

  const stageW = Math.round(MAP_BASE_WIDTH * mapZoom);
  const stageH = Math.round(MAP_BASE_HEIGHT * mapZoom);
  mapCanvas.style.width = `${Math.max(mapViewport.clientWidth, stageW)}px`;
  mapCanvas.style.height = `${Math.max(mapViewport.clientHeight, stageH)}px`;
  mapCanvas.innerHTML = `<div class="map-stage" style="width:${stageW}px;height:${stageH}px;"><div class="map-lake" aria-hidden="true"><span class="map-lake__label">中心湖公园</span></div>${renderRoadLayer(route)}${schoolNodes}${storeNodes}</div>`;

  mapCanvas.querySelectorAll('.map-node[data-kind="school"]').forEach((node) => {
    node.addEventListener("click", () => {
      routeSchoolId = node.dataset.id;
      const school = universities.find((u) => u.id === routeSchoolId);
      schoolFilter.value = school ? school.name : "all";
      routeStoreId = null;
      storeFilter.value = "all";
      updateRoute();
      applyFilters();
    });
  });

  mapCanvas.querySelectorAll('.map-node[data-kind="store"]').forEach((node) => {
    node.addEventListener("click", () => {
      routeStoreId = node.dataset.id;
      storeFilter.value = routeStoreId;
      updateRoute();
      applyFilters();
      refreshFeedbackStat();
      requestAnimationFrame(scrollToSelectedDetail);
      const store = restaurants.find((r) => r.id === routeStoreId);
      if (store) {
        spawnDanmu(getStoreReviewDanmu(store));
      }
    });
  });
}

function updateRouteInfo() {
  if (!activeRoute || !routeStoreId || !routeSchoolId) {
    routeInfo.textContent = "先选学校，再选餐厅，才会展示路线。";
    return;
  }

  const mode = travelModes[travelMode.value] || travelModes.walk;
  const start = universities.find((u) => u.id === routeSchoolId);
  const target = restaurants.find((r) => r.id === routeStoreId);
  const minutes = Math.max(2, Math.round((activeRoute.distance / mode.speed) * 60));
  routeInfo.textContent = `起点: ${start.name} | 终点: ${target.name} | 距离: ${activeRoute.distance.toFixed(2)} km | ${mode.label}: 约 ${minutes} 分钟`;
}

function buildStudentComments(item) {
  const comments = [
    `王同学：${item.tags[0] || "味道在线"}，我这周已经来两次了。`,
    `张同学：${item.tags[1] || "出餐快"}，赶课前吃很稳。`,
    `李同学：人均 ${item.avg} 元，${item.score} 分确实靠谱。`,
    `赵同学：${item.tags[2] || "性价比高"}，下课 10 分钟内能吃上。`,
    `陈同学：最近社团聚餐就选它，基本不会踩雷。`
  ];
  return comments;
}

function buildRecommendedDishes(item) {
  const byCuisine = {
    粤式: ["豉汁蒸排骨", "叉烧滑蛋饭", "老火例汤"],
    川湘: ["麻辣牛肉片", "藤椒土豆片", "酸梅冰粉"],
    快餐: ["黑椒鸡排饭", "香菇肉末饭", "双拼时蔬"],
    粉面: ["招牌牛腩粉", "酸辣拌面", "溏心蛋"],
    奶茶: ["茉莉奶绿", "杨枝甘露", "厚乳珍珠"],
    轻食: ["鸡胸能量碗", "藜麦牛油果", "希腊酸奶杯"],
    韩式: ["芝士部队锅", "韩式烤肉拌饭", "海苔饭团"],
    甜品: ["桂花酒酿圆子", "芒果绵绵冰", "红豆双皮奶"],
    西式: ["黑松露意面", "香煎鸡扒", "凯撒沙拉"],
    咖啡: ["榛果拿铁", "海盐美式", "提拉米苏"],
    云贵: ["菌菇汽锅鸡", "薄荷牛肉", "玫瑰乳扇"],
    日式: ["炙烤三文鱼饭", "照烧鸡腿串", "味增汤"],
    烧烤: ["孜然羊肉串", "蒜香鸡翅", "烤茄子"],
    北方: ["韭菜猪肉饺", "酸汤水饺", "凉拌木耳"],
    汤煲: ["药膳鸡汤", "虫草花排骨", "米饭小碗"]
  };
  return byCuisine[item.cuisine] || ["招牌拼盘", "今日推荐", "人气小食"];
}

function buildScoreStars(score) {
  const rounded = Math.max(1, Math.min(5, Math.round(Number(score) || 0)));
  return `${"★".repeat(rounded)}${"☆".repeat(5 - rounded)}`;
}

function buildRadarMetrics(item) {
  const taste = Math.min(5, Math.max(1, Number(item.score || 4)));
  const priceValue = 5 - Math.min(4, Math.max(0, ((item.avg || 30) - 16) / 16));
  const queueTag = (item.tags || []).join(" ");
  const queue = /排队|爆满/.test(queueTag) ? 2.7 : /出餐快|就餐快/.test(queueTag) ? 4.3 : 3.5;
  const speed = /出餐快|下课高峰|夜宵/.test(queueTag) ? 4.2 : 3.4;
  const vibe = /环境|氛围|打卡/.test(queueTag) ? 4.4 : 3.6;
  const portion = /分量|加饭/.test(queueTag) ? 4.5 : 3.5;
  return [
    { label: "口味", value: taste },
    { label: "价格", value: priceValue },
    { label: "排队", value: queue },
    { label: "出餐", value: speed },
    { label: "氛围", value: vibe },
    { label: "分量", value: portion }
  ];
}

function renderRadarSvg(metrics) {
  const cx = 110;
  const cy = 110;
  const maxR = 74;
  const levelCount = 4;
  const count = metrics.length;

  const toPoint = (index, ratio, radiusScale = 1) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
    const r = maxR * ratio * radiusScale;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r
    };
  };

  const rings = Array.from({ length: levelCount }, (_, i) => {
    const ratio = (i + 1) / levelCount;
    const points = metrics.map((_, idx) => {
      const p = toPoint(idx, ratio);
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    });
    return `<polygon class="radar-ring" points="${points.join(" ")}"></polygon>`;
  }).join("");

  const axes = metrics
    .map((_, idx) => {
      const p = toPoint(idx, 1);
      return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${p.x.toFixed(2)}" y2="${p.y.toFixed(2)}"></line>`;
    })
    .join("");

  const shapePoints = metrics.map((m, idx) => {
    const p = toPoint(idx, Math.max(0.18, Math.min(1, m.value / 5)));
    return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
  });

  const labels = metrics
    .map((m, idx) => {
      const p = toPoint(idx, 1, 1.16);
      return `<text class="radar-label" x="${p.x.toFixed(2)}" y="${p.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle">${m.label}</text>`;
    })
    .join("");

  return `
    <svg class="radar-svg" viewBox="0 0 220 220" role="img" aria-label="餐厅综合评分雷达图">
      ${rings}
      ${axes}
      <polygon class="radar-shape" points="${shapePoints.join(" ")}"></polygon>
      ${labels}
    </svg>
  `;
}

function renderCards(data) {
  const template = document.getElementById("cardTemplate");
  restaurantList.innerHTML = "";

  const displayData = routeStoreId
    ? (() => {
      const selected = restaurants.find((r) => r.id === routeStoreId);
      return selected ? [selected] : data;
    })()
    : data;

  if (!displayData.length) {
    restaurantList.innerHTML = "<p>没有匹配结果，换个筛选试试。</p>";
    resultCount.textContent = "0 家";
    statBox.textContent = "当前没有命中餐厅，建议放宽预算或场景条件。";
    return;
  }

  displayData.forEach((item) => {
    const node = template.content.firstElementChild.cloneNode(true);
    let detailRow = null;
    if (routeStoreId && displayData.length === 1) {
      node.classList.add("card--selected");
      if (item.image) {
        const detailBg = document.createElement("div");
        detailBg.className = "card__detail-bg";
        detailBg.style.backgroundImage = `url("${item.image}")`;
        node.prepend(detailBg);
      }
    }
    node.querySelector(".card__name").textContent = item.name;
    node.querySelector(".card__score").innerHTML = `<span class="score-stars">${buildScoreStars(item.score)}</span><span class="score-value">${item.score.toFixed(1)}</span>`;
    node.querySelector(".card__meta").textContent = `${item.school} · ${item.cuisine} · 人均 ${item.avg} 元`;
    node.querySelector(".card__desc").textContent = item.desc;

    if (routeStoreId && displayData.length === 1) {
      detailRow = document.createElement("div");
      detailRow.className = "card__detail-row";

      const mainCol = document.createElement("div");
      mainCol.className = "card__detail-main";

      const sideCol = document.createElement("div");
      sideCol.className = "card__detail-side";

      const radarFloat = document.createElement("div");
      radarFloat.className = "card__radar-floating";
      radarFloat.innerHTML = renderRadarSvg(buildRadarMetrics(item));

      const dishesPanel = document.createElement("div");
      dishesPanel.className = "card__recommended-dishes";
      dishesPanel.innerHTML = `<h4>同学推荐菜</h4><div class="dish-chips">${buildRecommendedDishes(item).map((dish) => `<span class="dish-chip">${dish}</span>`).join("")}</div>`;

      const factsPanel = document.createElement("div");
      factsPanel.className = "card__detail-facts";
      factsPanel.innerHTML = `
        <span>人均价格：${item.avg} 元</span>
        <span>口味评分：${item.score} / 5</span>
      `;

      const frame = document.createElement("div");
      frame.className = "card__image-frame";
      if (item.image) {
        const img = document.createElement("img");
        img.className = "card__image";
        img.src = item.image;
        img.alt = `${item.name} 招牌菜`;
        img.loading = "lazy";
        img.decoding = "async";
        frame.appendChild(img);
      } else {
        frame.textContent = "暂无店图";
      }

      const commentsPanel = document.createElement("div");
      commentsPanel.className = "card__student-comments";
      const briefComments = buildStudentComments(item).slice(0, 2);
      commentsPanel.innerHTML = `<h4>同学私藏碎碎念</h4>${briefComments.map((line) => `<p>${line}</p>`).join("")}`;

      mainCol.appendChild(radarFloat);
      mainCol.appendChild(dishesPanel);
      mainCol.appendChild(factsPanel);

      sideCol.appendChild(frame);
      sideCol.appendChild(commentsPanel);

      detailRow.appendChild(mainCol);
      detailRow.appendChild(sideCol);
    }

    const tags = node.querySelector(".card__tags");
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tags.appendChild(span);
    });

    if (detailRow) {
      node.appendChild(detailRow);
    }

    node.addEventListener("click", () => {
      routeStoreId = item.id;
      storeFilter.value = item.id;
      updateRoute();
      applyFilters();
      refreshFeedbackStat();
      spawnDanmu(getStoreReviewDanmu(item));
    });

    restaurantList.appendChild(node);
  });

  const avgPrice = Math.round(displayData.reduce((sum, x) => sum + x.avg, 0) / displayData.length);
  const best = displayData.reduce((a, b) => (a.score > b.score ? a : b));
  resultCount.textContent = routeStoreId ? "1 家（已选）" : `${displayData.length} 家`;
  statBox.textContent = routeStoreId
    ? `当前展示已选餐厅「${displayData[0].name}」，人均 ${displayData[0].avg} 元。`
    : `当前推荐人均约 ${avgPrice} 元，口碑最佳是「${best.name}」。`;
}

function updateRoute() {
  if (!routeSchoolId || !routeStoreId) {
    activeRoute = null;
    lastRouteKey = null;
    return;
  }
  activeRoute = routeSchoolToStore(routeSchoolId, routeStoreId);
  const routeKey = `${routeSchoolId}__${routeStoreId}`;
  if (activeRoute && lastRouteKey !== routeKey) {
    const walkMinutes = Math.max(2, Math.round((activeRoute.distance / travelModes.walk.speed) * 60));
    travelMode.value = walkMinutes > 30 ? "bike" : "walk";
    lastRouteKey = routeKey;
  }
}

function getReachabilityHint(data) {
  if (!routeSchoolId || !data.length) return null;
  const nearby = data.filter((r) => distanceById(routeSchoolId, r.id) <= 3);
  if (nearby.length > 0) return null;

  const closest = data.reduce((a, b) =>
    distanceById(routeSchoolId, a.id) < distanceById(routeSchoolId, b.id) ? a : b
  );
  const km = distanceById(routeSchoolId, closest.id);
  const bikeMin = Math.max(3, Math.round((km / travelModes.bike.speed) * 60));
  const driveMin = Math.max(2, Math.round((km / travelModes.drive.speed) * 60));
  return `附近 3km 内暂无符合条件餐厅，最近的是「${closest.name}」，约 ${km.toFixed(2)} km，可骑行约 ${bikeMin} 分钟，驾车约 ${driveMin} 分钟。`;
}

function applyFilters() {
  const filteredScoped = getFiltered(false);
  const filteredGlobal = getFiltered(true);

  const nearbyScoped = routeSchoolId
    ? filteredScoped.filter((r) => distanceById(routeSchoolId, r.id) <= 3)
    : filteredScoped;

  let filtered = nearbyScoped;
  let fallbackUsed = false;

  if (routeSchoolId && nearbyScoped.length === 0) {
    const nearbyGlobal = filteredGlobal.filter((r) => distanceById(routeSchoolId, r.id) <= 3);
    filtered = nearbyGlobal.length ? nearbyGlobal : filteredGlobal;
    fallbackUsed = true;
  }

  filteredCache = filteredGlobal;
  renderedStoresCache = filtered;
  updateRoute();
  renderCards(filtered);
  renderMap(filtered, activeRoute);
  updateRouteInfo();
  refreshFeedbackStat();

  const hint = getReachabilityHint(filteredGlobal);
  if (hint) {
    statBox.textContent = hint;
  } else if (fallbackUsed && routeSchoolId && filteredGlobal.length > 0) {
    const closest = filteredGlobal.reduce((a, b) =>
      distanceById(routeSchoolId, a.id) < distanceById(routeSchoolId, b.id) ? a : b
    );
    const km = distanceById(routeSchoolId, closest.id);
    const bikeMin = Math.max(3, Math.round((km / travelModes.bike.speed) * 60));
    const driveMin = Math.max(2, Math.round((km / travelModes.drive.speed) * 60));
    statBox.textContent = `附近暂无符合条件餐厅，最近的是「${closest.name}」，约 ${km.toFixed(2)} km，可骑行约 ${bikeMin} 分钟，驾车约 ${driveMin} 分钟。`;
  }
}

function findSearchMatch(term) {
  const keyword = (term || "").trim().toLowerCase();
  if (!keyword) return null;
  return restaurants.find((r) => {
    const searchText = [r.name, r.school, r.cuisine, r.desc, ...(r.tags || [])].join(" ").toLowerCase();
    return searchText.includes(keyword);
  }) || null;
}

function centerViewportOnStore(storeId) {
  const store = restaurants.find((r) => r.id === storeId);
  if (!store) return;
  const stageW = Math.round(MAP_BASE_WIDTH * mapZoom);
  const stageH = Math.round(MAP_BASE_HEIGHT * mapZoom);
  const targetX = (store.x / 100) * stageW;
  const targetY = (store.y / 100) * stageH;
  const maxScrollLeft = Math.max(0, mapCanvas.clientWidth - mapViewport.clientWidth);
  const maxScrollTop = Math.max(0, mapCanvas.clientHeight - mapViewport.clientHeight);
  mapViewport.scrollTo({
    left: Math.max(0, Math.min(maxScrollLeft, targetX - mapViewport.clientWidth / 2)),
    top: Math.max(0, Math.min(maxScrollTop, targetY - mapViewport.clientHeight / 2)),
    behavior: "smooth"
  });
}

function scrollToSelectedDetail() {
  const selectedCard = restaurantList.querySelector(".card--selected");
  if (!selectedCard) return;
  selectedCard.scrollIntoView({
    behavior: "smooth",
    block: "start",
    inline: "nearest"
  });
}

function setZoom(nextZoom) {
  const prevZoom = mapZoom;
  const oldW = Math.max(mapViewport.clientWidth, Math.round(MAP_BASE_WIDTH * prevZoom));
  const oldH = Math.max(mapViewport.clientHeight, Math.round(MAP_BASE_HEIGHT * prevZoom));
  const viewW = mapViewport.clientWidth;
  const viewH = mapViewport.clientHeight;
  const centerRatioX = oldW ? (mapViewport.scrollLeft + viewW / 2) / oldW : 0.5;
  const centerRatioY = oldH ? (mapViewport.scrollTop + viewH / 2) / oldH : 0.5;

  mapZoom = Math.max(1, Math.min(2.2, nextZoom));
  zoomRange.value = String(Math.round(mapZoom * 100));
  zoomLabel.textContent = `${Math.round(mapZoom * 100)}%`;
  zoomHint.textContent = "放大到 120% 可显示店名";
  renderMap(renderedStoresCache.length ? renderedStoresCache : restaurants, activeRoute);

  const newW = Math.max(mapViewport.clientWidth, Math.round(MAP_BASE_WIDTH * mapZoom));
  const newH = Math.max(mapViewport.clientHeight, Math.round(MAP_BASE_HEIGHT * mapZoom));
  requestAnimationFrame(() => {
    mapViewport.scrollLeft = Math.max(0, Math.min(newW - viewW, newW * centerRatioX - viewW / 2));
    mapViewport.scrollTop = Math.max(0, Math.min(newH - viewH, newH * centerRatioY - viewH / 2));
  });
}

function getTouchDistance(evt) {
  if (evt.touches.length < 2) return 0;
  const t1 = evt.touches[0];
  const t2 = evt.touches[1];
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

function getActiveStoreIdForFeedback() {
  if (routeStoreId) return routeStoreId;
  if (storeFilter.value && storeFilter.value !== "all") return storeFilter.value;
  if (filteredCache.length === 1) return filteredCache[0].id;
  return null;
}

function ensureFeedbackStore(storeId) {
  if (!feedbackByStore[storeId]) {
    feedbackByStore[storeId] = { like: 0, dislike: 0 };
  }
  return feedbackByStore[storeId];
}

function spawnDanmu(text) {
  if (!text) return;
  const item = document.createElement("span");
  item.className = "danmu-item";
  item.textContent = text;
  item.style.top = `${2 + Math.random() * 14}%`;
  item.style.animationDuration = `${8 + Math.random() * 4}s`;
  danmuLayer.appendChild(item);
  item.addEventListener("animationend", () => item.remove());
}

function refreshAuthUI() {
  if (userProfile) {
    authBtn.textContent = `${userProfile.nick} 已登录`;
    logoutBtn.classList.remove("hidden");
  } else {
    authBtn.textContent = "登录 / 注册";
    logoutBtn.classList.add("hidden");
  }
}

function openAuthModal(prefill = "") {
  authModal.classList.remove("hidden");
  authNickInput.value = userProfile ? userProfile.nick : "";
  authSchoolInput.value = prefill || (userProfile ? userProfile.school : "");
  authSchoolPickerBtn.textContent = authSchoolInput.value || "请选择学校";
  requestAnimationFrame(() => authNickInput.focus());
}

function closeAuthModal() {
  authModal.classList.add("hidden");
}

function openSchoolPicker() {
  schoolPickerList.innerHTML = universities
    .map((u) => {
      const selected = authSchoolInput.value === u.name ? "active" : "";
      return `<button class="school-picker-item ${selected}" type="button" data-school="${u.name}">${u.name}</button>`;
    })
    .join("");

  schoolPickerList.querySelectorAll(".school-picker-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const schoolName = btn.dataset.school || "";
      authSchoolInput.value = schoolName;
      authSchoolPickerBtn.textContent = schoolName || "请选择学校";
      schoolPickerModal.classList.add("hidden");
    });
  });

  schoolPickerModal.classList.remove("hidden");
}

function saveLogin() {
  const nick = authNickInput.value.trim();
  const school = authSchoolInput.value.trim();
  if (!nick) {
    routeInfo.textContent = "请先填写昵称后再登录。";
    return;
  }
  userProfile = { nick, school };
  localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(userProfile));
  refreshAuthUI();
  closeAuthModal();
  spawnDanmu(`欢迎回来，${nick}`);
}

function ensureLoginForComment() {
  if (userProfile) return true;
  openAuthModal(schoolFilter.value !== "all" ? schoolFilter.value : "");
  routeInfo.textContent = "请先登录后再发表评论。";
  return false;
}

function refreshFeedbackStat() {
  const storeId = getActiveStoreIdForFeedback();
  if (!storeId) {
    feedbackStat.textContent = "先选一家店再点赞/点踩";
    return;
  }
  const store = restaurants.find((r) => r.id === storeId);
  const data = ensureFeedbackStore(storeId);
  feedbackStat.textContent = `${store.name}: 赞 ${data.like} · 踩 ${data.dislike}`;
}

[schoolFilter, cuisineFilter, budgetFilter, sceneFilter].forEach((el) => {
  el.addEventListener("change", () => {
    if (el === schoolFilter) {
      const selectedSchool = universities.find((u) => u.name === schoolFilter.value);
      routeSchoolId = selectedSchool ? selectedSchool.id : null;
      routeStoreId = null;
      storeFilter.value = "all";
    }
    applyFilters();
  });
});

storeFilter.addEventListener("change", () => {
  routeStoreId = storeFilter.value === "all" ? null : storeFilter.value;
  updateRoute();
  applyFilters();
  refreshFeedbackStat();
});

travelMode.addEventListener("change", updateRouteInfo);
zoomRange.addEventListener("input", () => setZoom(Number(zoomRange.value) / 100));
zoomInBtn.addEventListener("click", () => setZoom(mapZoom + 0.1));
zoomOutBtn.addEventListener("click", () => setZoom(mapZoom - 0.1));

mapSearchInput.addEventListener("input", () => {
  searchTerm = mapSearchInput.value || "";
  if (!searchTerm.trim()) {
    searchHighlightStoreId = null;
  }
  applyFilters();
});

mapSearchInput.addEventListener("keydown", (evt) => {
  if (evt.key !== "Enter") return;
  evt.preventDefault();
  searchTerm = mapSearchInput.value || "";
  const matched = findSearchMatch(searchTerm);
  searchHighlightStoreId = matched ? matched.id : null;
  if (matched) {
    routeStoreId = matched.id;
    storeFilter.value = matched.id;
  }
  applyFilters();
  if (matched) {
    requestAnimationFrame(() => centerViewportOnStore(matched.id));
  }
});

recommendBtn.addEventListener("click", openRecommendDeck);
clearFiltersBtn.addEventListener("click", () => {
  schoolFilter.value = "all";
  storeFilter.value = "all";
  cuisineFilter.value = "all";
  budgetFilter.value = "all";
  sceneFilter.value = "all";
  mapSearchInput.value = "";
  searchTerm = "";
  searchHighlightStoreId = null;
  routeSchoolId = null;
  routeStoreId = null;
  activeRoute = null;
  lastRouteKey = null;
  applyFilters();
});
deckSkipBtn.addEventListener("click", () => advanceDeck("left"));
deckKeepBtn.addEventListener("click", keepCurrentDeckStore);
closeDeckBtn.addEventListener("click", closeRecommendDeck);
recommendDeck.querySelector(".recommend-deck__mask").addEventListener("click", closeRecommendDeck);

mapViewport.addEventListener(
  "touchstart",
  (evt) => {
    if (evt.touches.length === 2) {
      pinchState = { distance: getTouchDistance(evt), zoom: mapZoom };
    }
  },
  { passive: false }
);

mapViewport.addEventListener(
  "touchmove",
  (evt) => {
    if (!pinchState || evt.touches.length !== 2) return;
    evt.preventDefault();
    const now = getTouchDistance(evt);
    if (!now || !pinchState.distance) return;
    const ratio = now / pinchState.distance;
    setZoom(pinchState.zoom * ratio);
  },
  { passive: false }
);

mapViewport.addEventListener(
  "touchend",
  () => {
    if (!pinchState) return;
    pinchState = null;
  },
  { passive: false }
);

mapViewport.addEventListener("pointerdown", (evt) => {
  activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });
  if (activePointers.size === 2) {
    const pts = Array.from(activePointers.values());
    const dx = pts[0].x - pts[1].x;
    const dy = pts[0].y - pts[1].y;
    pinchState = { distance: Math.sqrt(dx * dx + dy * dy), zoom: mapZoom };
  }
});

mapViewport.addEventListener("pointermove", (evt) => {
  if (!activePointers.has(evt.pointerId)) return;
  activePointers.set(evt.pointerId, { x: evt.clientX, y: evt.clientY });
  if (!pinchState || activePointers.size !== 2) return;
  const pts = Array.from(activePointers.values());
  const dx = pts[0].x - pts[1].x;
  const dy = pts[0].y - pts[1].y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (!dist || !pinchState.distance) return;
  setZoom(pinchState.zoom * (dist / pinchState.distance));
});

function clearPointer(pointerId) {
  activePointers.delete(pointerId);
  if (activePointers.size < 2) {
    pinchState = null;
  }
}

mapViewport.addEventListener("pointerup", (evt) => clearPointer(evt.pointerId));
mapViewport.addEventListener("pointercancel", (evt) => clearPointer(evt.pointerId));

mapViewport.addEventListener(
  "wheel",
  (evt) => {
    if (!evt.ctrlKey) return;
    evt.preventDefault();
    const delta = evt.deltaY > 0 ? -0.07 : 0.07;
    setZoom(mapZoom + delta);
  },
  { passive: false }
);

likeBtn.addEventListener("click", () => {
  const storeId = getActiveStoreIdForFeedback();
  if (!storeId) return;
  const data = ensureFeedbackStore(storeId);
  data.like += 1;
  const store = restaurants.find((r) => r.id === storeId);
  refreshFeedbackStat();
  spawnDanmu(`👍 ${store.name}: 这家值得冲`);
});

dislikeBtn.addEventListener("click", () => {
  const storeId = getActiveStoreIdForFeedback();
  if (!storeId) return;
  const data = ensureFeedbackStore(storeId);
  data.dislike += 1;
  const store = restaurants.find((r) => r.id === storeId);
  refreshFeedbackStat();
  spawnDanmu(`👎 ${store.name}: 一般般，下次换一家`);
});

sendCommentBtn.addEventListener("click", () => {
  if (!ensureLoginForComment()) return;
  const text = commentInput.value.trim();
  if (!text) return;
  const storeId = getActiveStoreIdForFeedback();
  const store = storeId ? restaurants.find((r) => r.id === storeId) : null;
  spawnDanmu(store ? `${store.name}: ${text}` : text);
  commentInput.value = "";
});

commentInput.addEventListener("keydown", (evt) => {
  if (evt.key === "Enter") {
    evt.preventDefault();
    sendCommentBtn.click();
  }
});

authBtn.addEventListener("click", () => openAuthModal());
logoutBtn.addEventListener("click", () => {
  userProfile = null;
  localStorage.removeItem(LOGIN_STORAGE_KEY);
  refreshAuthUI();
  spawnDanmu("已退出登录");
});
authCloseBtn.addEventListener("click", closeAuthModal);
authSkipBtn.addEventListener("click", closeAuthModal);
authSubmitBtn.addEventListener("click", saveLogin);
authModal.querySelector(".auth-modal__mask").addEventListener("click", closeAuthModal);
authSchoolPickerBtn.addEventListener("click", openSchoolPicker);
schoolPickerCloseBtn.addEventListener("click", () => schoolPickerModal.classList.add("hidden"));
schoolPickerModal.querySelector(".auth-modal__mask").addEventListener("click", () => schoolPickerModal.classList.add("hidden"));
authNickInput.addEventListener("keydown", (evt) => {
  if (evt.key === "Enter") {
    evt.preventDefault();
    saveLogin();
  }
});

quickComments.forEach((btn) => {
  btn.addEventListener("click", () => {
    commentInput.value = btn.dataset.msg || "";
    commentInput.focus();
  });
});

initSelects();
bindDeckSwipe();
const cachedProfile = localStorage.getItem(LOGIN_STORAGE_KEY);
if (cachedProfile) {
  try {
    const parsed = JSON.parse(cachedProfile);
    if (parsed && parsed.nick) {
      userProfile = { nick: String(parsed.nick), school: parsed.school ? String(parsed.school) : "" };
    }
  } catch (error) {
    const legacySchool = cachedProfile.trim();
    if (legacySchool) {
      userProfile = { nick: legacySchool, school: legacySchool };
      localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(userProfile));
    }
  }
}
refreshAuthUI();
refreshFeedbackStat();
zoomHint.textContent = "放大到 120% 可显示店名";
requestAnimationFrame(() => {
  const midW = MAP_BASE_WIDTH * mapZoom;
  const midH = MAP_BASE_HEIGHT * mapZoom;
  mapViewport.scrollLeft = Math.max(0, midW / 2 - mapViewport.clientWidth / 2);
  mapViewport.scrollTop = Math.max(0, midH / 2 - mapViewport.clientHeight / 2);
});
applyFilters();
