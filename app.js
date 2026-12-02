(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const PALETTES = [
    { name: "Tươi sáng", bg: "#fffdf7", ink: "#703d47", accent: "#c4965b", leaf: "#74846b" },
    { name: "Thanh lịch", bg: "#fcf7f1", ink: "#5e4d44", accent: "#b98570", leaf: "#7f8874" },
    { name: "Phúc lộc", bg: "#fbf8eb", ink: "#665332", accent: "#b9954c", leaf: "#738065" },
    { name: "Dịu dàng", bg: "#fff8f8", ink: "#744b5e", accent: "#bf8997", leaf: "#838c77" }
  ];
  const SOLEMN_PALETTES = [
    { name: "Trang nghiêm", bg: "#f7f6f1", ink: "#454744", accent: "#9b978c", leaf: "#73776e" },
    { name: "Thành kính", bg: "#f2f1ec", ink: "#4b4c49", accent: "#8e9089", leaf: "#737b73" },
    { name: "Kính trọng", bg: "#f9f7f2", ink: "#5a534a", accent: "#a99c86", leaf: "#777b70" },
    { name: "Tưởng niệm", bg: "#f3f2ed", ink: "#474946", accent: "#969890", leaf: "#6d756e" }
  ];
  const ADDITIONAL_FONTS = [
    "Noto Sans", "Roboto", "Open Sans", "Source Sans 3", "Nunito", "Raleway", "Poppins",
    "Inter", "Manrope", "DM Sans", "Quicksand", "Comfortaa", "Cabin", "Fira Sans",
    "Fira Sans Condensed", "Noto Serif", "Merriweather", "Cormorant Garamond", "Bodoni Moda",
    "Abril Fatface", "Prata", "Cinzel", "Libre Baskerville", "Crimson Text", "EB Garamond",
    "Spectral", "Roboto Slab", "Urbanist", "Sora", "Mulish"
  ].map(name => ({ name, family: name, role: "Tiếng Việt" }));
  const FONTS = [
    { name: "Be Vietnam Pro", family: "Be Vietnam Pro", role: "Rõ ràng" },
    { name: "Lora", family: "Lora", role: "Thanh lịch" },
    { name: "Playfair Display", family: "Playfair Display", role: "Cổ điển" },
    { name: "Dancing Script", family: "Dancing Script", role: "Bay bổng" },
    { name: "Great Vibes", family: "Great Vibes", role: "Mềm mại" },
    { name: "Montserrat", family: "Montserrat", role: "Hiện đại" },
    { name: "Oswald", family: "Oswald", role: "Nổi bật" },
    { name: "Charm", family: "Charm", role: "Duyên dáng" },
    ...ADDITIONAL_FONTS
  ];
  const FRAME_SHAPES = [
    { id: "rectangle", name: "Chữ nhật", contentId: "general" },
    { id: "rounded", name: "Chữ nhật bo góc", contentId: "general" },
    { id: "oval", name: "Oval ngang", contentId: "general" },
    { id: "circle", name: "Khung tròn", contentId: "general" },
    { id: "hexagon", name: "Lục giác", contentId: "general" },
    { id: "octagon", name: "Bát giác", contentId: "general" },
    { id: "diamond", name: "Hình thoi", contentId: "general" },
    { id: "petal", name: "Oval cánh hoa", contentId: "general" },
    { id: "wave", name: "Oval lượn sóng", contentId: "general" },
    { id: "scroll", name: "Oval uốn góc", contentId: "general" },
    { id: "arch", name: "Vòm cung", contentId: "congratulations" },
    { id: "scallop", name: "Viền vỏ sò", contentId: "birthday" },
    { id: "cloud", name: "Đám mây", contentId: "birthday" },
    { id: "ticket", name: "Khung vé", contentId: "birthday" },
    { id: "ribbon", name: "Dải lụa", contentId: "opening" },
    { id: "plaque", name: "Bảng huy hiệu", contentId: "opening" },
    { id: "shield", name: "Khiên", contentId: "memorial" },
    { id: "star", name: "Ngôi sao", contentId: "birthday" },
    { id: "heart", name: "Trái tim", contentId: "wedding" },
    { id: "blossom", name: "Đóa hoa", contentId: "wedding" },
    { id: "crown", name: "Vương miện", contentId: "congratulations" },
    { id: "fan", name: "Quạt xòe", contentId: "memorial" },
    { id: "bevel", name: "Đa giác vát cạnh", contentId: "opening" },
    { id: "wavy-rect", name: "Chữ nhật uốn sóng", contentId: "opening" },
    { id: "pointed-oval", name: "Oval nhọn hai đầu", contentId: "memorial" },
    { id: "art-deco", name: "Hình học đối xứng", contentId: "congratulations" },
    { id: "rope", name: "Dây viền xoắn", contentId: "memorial" },
    { id: "lace", name: "Viền ren", contentId: "wedding" },
    { id: "clover", name: "Tứ diệp", contentId: "wedding" },
    { id: "corners", name: "Khung góc mở", contentId: "congratulations" }
  ];
  const FRAME_CONTENTS = [
    { id: "general", name: "Dùng cho mọi dịp" },
    { id: "congratulations", name: "Chúc mừng" },
    { id: "opening", name: "Khai trương" },
    { id: "wedding", name: "Thành hôn" },
    { id: "birthday", name: "Sinh nhật" },
    { id: "memorial", name: "Kính viếng / phân ưu" }
  ];
  const FRAME_COLOR_FAMILIES = [
    { id: "soft", name: "Màu pastel" },
    { id: "dark", name: "Tông tối tương phản" },
    { id: "bright", name: "Tông sáng tương phản" }
  ];
  const CLASSIC_FRAME_SHAPES = FRAME_SHAPES.slice(0, 10);
  const ADDITIONAL_FRAME_SHAPES = FRAME_SHAPES.slice(10);
  const CLASSIC_FRAME_PALETTES = [
    { id: "cream-gold", name: "Vàng kem", bg: "#fffdf7", accent: "#b88a45", leaf: "#687b59", ink: "#654c30", familyId: "soft" },
    { id: "soft-rose", name: "Hồng phấn", bg: "#fff8f8", accent: "#c27f92", leaf: "#78866e", ink: "#704a56", familyId: "soft" },
    { id: "wine", name: "Đỏ rượu vang", bg: "#fbf6f4", accent: "#945c62", leaf: "#75816e", ink: "#5d3d42", familyId: "soft" },
    { id: "sand", name: "Vàng cát", bg: "#fffdf8", accent: "#b79b70", leaf: "#8b806c", ink: "#665a48", familyId: "soft" },
    { id: "jade", name: "Xanh ngọc", bg: "#f5faf7", accent: "#528a77", leaf: "#62826f", ink: "#405f53", familyId: "soft" },
    { id: "sky", name: "Xanh trời", bg: "#f5f8fc", accent: "#6183a8", leaf: "#71869b", ink: "#47596d", familyId: "soft" },
    { id: "lavender", name: "Tím hoa cà", bg: "#faf7fc", accent: "#8d739e", leaf: "#71816c", ink: "#5a4d64", familyId: "soft" },
    { id: "peach", name: "Đào nhạt", bg: "#fff8f4", accent: "#d18b78", leaf: "#819071", ink: "#6a4c45", familyId: "soft" },
    { id: "copper", name: "Nâu đồng", bg: "#faf7f1", accent: "#98734f", leaf: "#746f5d", ink: "#5b4b3b", familyId: "soft" },
    { id: "silver", name: "Xám bạc", bg: "#f6f6f4", accent: "#777b80", leaf: "#85877e", ink: "#44474b", familyId: "soft" }
  ].map(palette => ({ ...palette, bgId: palette.id, borderId: palette.id }));
  const FRAME_BACKGROUNDS = [
    { id: "bg-black", name: "Đen than", hex: "#17191D", ink: "#FFF9E8", familyId: "dark" },
    { id: "bg-navy", name: "Xanh navy", hex: "#10243B", ink: "#F3F8FF", familyId: "dark" },
    { id: "bg-forest", name: "Xanh rừng", hex: "#12382E", ink: "#F3FFE8", familyId: "dark" },
    { id: "bg-burgundy", name: "Đỏ mận đậm", hex: "#451D2D", ink: "#FFF2EC", familyId: "dark" },
    { id: "bg-plum", name: "Tím mực", hex: "#291A3D", ink: "#F9F0FF", familyId: "dark" },
    { id: "bg-white", name: "Trắng sáng", hex: "#FFFFFF", ink: "#242424", familyId: "bright" },
    { id: "bg-ivory", name: "Vàng ngà", hex: "#FFF2C7", ink: "#3B2E10", familyId: "bright" },
    { id: "bg-ice", name: "Xanh băng", hex: "#E4F4FF", ink: "#173B5A", familyId: "bright" },
    { id: "bg-peach", name: "Cam đào", hex: "#FFE3CC", ink: "#4A281D", familyId: "bright" },
    { id: "bg-silver", name: "Bạc sáng", hex: "#E7EAEE", ink: "#1D232B", familyId: "bright" }
  ];
  const FRAME_BORDER_COLORS = [
    { id: "border-gold", name: "Vàng kim", hex: "#F5C542", leaf: "#B5CC91", familyId: "light" },
    { id: "border-ice", name: "Xanh băng sáng", hex: "#9BD8FF", leaf: "#73A7C6", familyId: "light" },
    { id: "border-mint", name: "Xanh bạc hà", hex: "#9EE4C2", leaf: "#64A17D", familyId: "light" },
    { id: "border-rose", name: "Hồng ánh kim", hex: "#F3B1A5", leaf: "#CB8E74", familyId: "light" },
    { id: "border-silver", name: "Bạc sáng", hex: "#D6DCE5", leaf: "#8E9AAF", familyId: "light" },
    { id: "border-red", name: "Đỏ son", hex: "#B51F32", leaf: "#267044", familyId: "dark" },
    { id: "border-navy", name: "Xanh navy đậm", hex: "#173F74", leaf: "#366845", familyId: "dark" },
    { id: "border-cobalt", name: "Xanh cobalt", hex: "#005BBA", leaf: "#2876B9", familyId: "dark" },
    { id: "border-emerald", name: "Xanh lục đậm", hex: "#176B46", leaf: "#54865C", familyId: "dark" },
    { id: "border-charcoal", name: "Đen than", hex: "#222831", leaf: "#444E5A", familyId: "dark" }
  ];
  const FRAME_PRESETS = [
    ...CLASSIC_FRAME_SHAPES.flatMap((shape, shapeIndex) =>
      CLASSIC_FRAME_PALETTES.map((palette, paletteIndex) => ({
        id: `builtin-${shape.id}-${palette.id}`,
        name: `${shape.name} · ${palette.name}`,
        shapeId: shape.id,
        contentId: shape.contentId,
        style: (shapeIndex * 3 + paletteIndex) % 12,
        palette: { ...palette, id: palette.id, name: palette.name },
        builtin: true
      }))
    ),
    ...ADDITIONAL_FRAME_SHAPES.flatMap((shape, shapeIndex) =>
      FRAME_BACKGROUNDS.map((background, paletteIndex) => {
        const borderGroup = background.familyId === "dark" ? "light" : "dark";
        const borders = FRAME_BORDER_COLORS.filter(border => border.familyId === borderGroup);
        const border = borders[(shapeIndex + paletteIndex) % borders.length];
        const palette = {
          id: `${background.id}-${border.id}`,
          name: `${background.name} · ${border.name}`,
          bg: background.hex,
          accent: border.hex,
          leaf: border.leaf,
          ink: background.ink,
          bgId: background.id,
          borderId: border.id,
          familyId: background.familyId
        };
        return {
          id: `builtin-${shape.id}-${palette.id}`,
          name: `${shape.name} · nền ${background.name} · viền ${border.name}`,
          shapeId: shape.id,
          contentId: shape.contentId,
          style: (shapeIndex * 7 + paletteIndex) % 20,
          palette,
          builtin: true
        };
      })
    )
  ];
  const DB_NAME = "quysonfl-studio";
  const DB_STORE = "assets";
  const PROJECT_KEY = "quysonfl:project-v2";
  const FRAME_PRESET_KEY = "quysonfl:frame-presets-v1";
  const ADMIN_CREDENTIAL_KEY = "quysonfl:admin-gate-v1";
  const uploadedSvgDocuments = new WeakMap();

  const state = {
    width: 35, height: 15,
    main: "KHAI TRƯƠNG HỒNG PHÁT",
    subtitle: "Kính chúc Quý khách làm ăn phát đạt",
    occasion: "",
    variants: [],
    active: 0,
    textTarget: "main",
    logoVisible: true,
    exportLogo: true,
    logoAsset: null,
    frameAsset: null,
    templateAsset: null,
    templateVisible: true,
    uploadedBannerId: null,
    frames: [],
    templates: [],
    contributions: [],
    cdrFiles: [],
    fonts: [],
    logos: [],
    fontMain: "Playfair Display",
    fontSub: "Be Vietnam Pro",
    customFrameForAI: null,
    history: [],
    historyIndex: -1
  };
  let dbPromise;
  let toastTimer;
  let saveTimer;
  let frameLibrarySignature = "";
  let textDrag = null;
  let customPaperInitialized = false;
  let managedFramePresets = null;
  let adminUnlocked = false;
  let adminSetupMode = false;

  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const clamp = (value, min, max, fallback) => {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
  };
  function toast(message, error = false) {
    const box = $("#toast");
    box.textContent = message;
    box.classList.toggle("error", error);
    box.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("show"), 3200);
  }
  function getManagedFramePresets() {
    if (managedFramePresets) return managedFramePresets;
    try {
      const saved = localStorage.getItem(FRAME_PRESET_KEY);
      if (saved) {
        const presets = JSON.parse(saved);
        if (Array.isArray(presets) && presets.every(item => item && item.id && item.shapeId && item.palette)) {
          managedFramePresets = presets;
          return managedFramePresets;
        }
        console.error("Danh sách mẫu đã lưu không đúng định dạng; dùng lại thư viện mặc định.");
      }
    } catch (error) {
      console.error("Không thể đọc danh sách mẫu đã chỉnh sửa:", error);
    }
    managedFramePresets = JSON.parse(JSON.stringify(FRAME_PRESETS));
    return managedFramePresets;
  }
  function saveManagedFramePresets() {
    try {
      localStorage.setItem(FRAME_PRESET_KEY, JSON.stringify(getManagedFramePresets()));
      return true;
    } catch (error) {
      console.error("Không thể lưu danh sách mẫu:", error);
      toast("Không thể lưu mẫu trên trình duyệt này.", true);
      return false;
    }
  }
  function setFocusEditing(enabled) {
    const workbench = $("#workbench");
    const preview = $("#selectedPreview");
    $("#designStage").style.removeProperty("--focus-preview-zoom");
    if (!enabled) preview.classList.remove("is-fullscreen-fallback");
    workbench.classList.toggle("is-focus-editing", enabled);
    document.body.classList.toggle("is-focus-editing", enabled);
    $("#focusActionBar").hidden = !enabled;
    updateFullscreenButton();
    if (enabled) {
      updateHistoryButtons();
      return;
    }
    if (document.fullscreenElement === preview) {
      document.exitFullscreen().catch(error => {
        console.error("Không thể thoát chế độ toàn màn hình:", error);
        toast("Không thể thoát chế độ toàn màn hình. Hãy nhấn Esc để quay lại.", true);
      });
    }
  }
  function setAiStatus(message, type = "") {
    const node = $("#aiStatus");
    node.textContent = message;
    node.className = `ai-status ${type}`.trim();
  }
  function openDatabase() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("Trình duyệt này không hỗ trợ thư viện lưu cục bộ."));
        return;
      }
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(DB_STORE)) {
          request.result.createObjectStore(DB_STORE, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Không thể mở thư viện trên trình duyệt."));
    });
    return dbPromise;
  }
  async function getAssets() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const request = db.transaction(DB_STORE, "readonly").objectStore(DB_STORE).getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Không thể đọc thư viện."));
    });
  }
  async function putAsset(asset) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const request = db.transaction(DB_STORE, "readwrite").objectStore(DB_STORE).put(asset);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error || new Error("Không thể lưu tệp vào thư viện."));
    });
  }
  async function removeAsset(id) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const request = db.transaction(DB_STORE, "readwrite").objectStore(DB_STORE).delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error || new Error("Không thể xóa tệp khỏi thư viện."));
    });
  }
  function sanitizeSvg(source) {
    const documentSvg = new DOMParser().parseFromString(source, "image/svg+xml");
    const root = documentSvg.documentElement;
    if (documentSvg.querySelector("parsererror") || root.localName !== "svg") {
      throw new Error("Mã SVG chưa đúng định dạng. Hãy kiểm tra lại thẻ <svg>.");
    }
    const tags = new Set(["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon"]);
    const attributes = new Set([
      "xmlns", "viewBox", "width", "height", "x", "y", "x1", "x2", "y1", "y2",
      "cx", "cy", "r", "rx", "ry", "d", "points", "fill", "fill-opacity", "stroke",
      "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-opacity",
      "opacity", "transform"
    ]);
    function clean(node) {
      Array.from(node.children).forEach(child => {
        if (!tags.has(child.localName)) {
          child.remove();
          return;
        }
        Array.from(child.attributes).forEach(attribute => {
          if (!attributes.has(attribute.name) || /url\s*\(|javascript:|https?:|data:/i.test(attribute.value)) {
            child.removeAttribute(attribute.name);
          }
        });
        clean(child);
      });
      Array.from(node.attributes).forEach(attribute => {
        if (!attributes.has(attribute.name) || /url\s*\(|javascript:|https?:|data:/i.test(attribute.value)) {
          node.removeAttribute(attribute.name);
        }
      });
    }
    clean(root);
    if (!root.getAttribute("viewBox")) root.setAttribute("viewBox", "0 0 1000 430");
    return new XMLSerializer().serializeToString(root);
  }
  function svgData(svg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  function simplifyOutline(points, tolerance) {
    if (points.length <= 4) return points;
    const distanceToLine = (point, start, end) => {
      const dx = end.x - start.x, dy = end.y - start.y;
      if (!dx && !dy) return Math.hypot(point.x - start.x, point.y - start.y);
      return Math.abs(dy * point.x - dx * point.y + end.x * start.y - end.y * start.x) / Math.hypot(dx, dy);
    };
    const simplifyOpen = line => {
      if (line.length <= 2) return line;
      const keep = new Uint8Array(line.length);
      keep[0] = 1;
      keep[line.length - 1] = 1;
      const stack = [[0, line.length - 1]];
      while (stack.length) {
        const [start, end] = stack.pop();
        let farthest = -1, maxDistance = tolerance;
        for (let index = start + 1; index < end; index++) {
          const distance = distanceToLine(line[index], line[start], line[end]);
          if (distance > maxDistance) {
            maxDistance = distance;
            farthest = index;
          }
        }
        if (farthest >= 0) {
          keep[farthest] = 1;
          stack.push([start, farthest], [farthest, end]);
        }
      }
      return line.filter((point, index) => keep[index]);
    };
    let farthest = 1, maxDistance = 0;
    for (let index = 1; index < points.length; index++) {
      const distance = Math.hypot(points[index].x - points[0].x, points[index].y - points[0].y);
      if (distance > maxDistance) {
        maxDistance = distance;
        farthest = index;
      }
    }
    const first = simplifyOpen(points.slice(0, farthest + 1));
    const second = simplifyOpen(points.slice(farthest).concat(points[0]));
    return first.slice(0, -1).concat(second.slice(0, -1));
  }
  function traceComponentOutline(labels, label, width, height) {
    const edges = [];
    const outgoing = new Map();
    const addEdge = (x1, y1, x2, y2, direction) => {
      const from = y1 * (width + 1) + x1;
      const edge = { from, to: y2 * (width + 1) + x2, x: x1, y: y1, direction, used: false };
      edges.push(edge);
      if (!outgoing.has(from)) outgoing.set(from, []);
      outgoing.get(from).push(edge);
    };
    for (let index = 0; index < labels.length; index++) {
      if (labels[index] !== label) continue;
      const x = index % width, y = Math.floor(index / width);
      if (y === 0 || labels[index - width] !== label) addEdge(x, y, x + 1, y, 0);
      if (x + 1 === width || labels[index + 1] !== label) addEdge(x + 1, y, x + 1, y + 1, 1);
      if (y + 1 === height || labels[index + width] !== label) addEdge(x + 1, y + 1, x, y + 1, 2);
      if (x === 0 || labels[index - 1] !== label) addEdge(x, y + 1, x, y, 3);
    }
    const turnPriority = [1, 0, 3, 2];
    const loops = [];
    for (const start of edges) {
      if (start.used) continue;
      const points = [];
      let edge = start;
      for (let steps = 0; steps <= edges.length; steps++) {
        if (edge.used) break;
        edge.used = true;
        points.push({ x: edge.x, y: edge.y });
        if (edge.to === start.from) break;
        const candidates = (outgoing.get(edge.to) || []).filter(candidate => !candidate.used);
        if (!candidates.length) break;
        candidates.sort((a, b) =>
          turnPriority.indexOf((a.direction - edge.direction + 4) % 4) -
          turnPriority.indexOf((b.direction - edge.direction + 4) % 4)
        );
        edge = candidates[0];
      }
      if (points.length < 3 || edge.to !== start.from) continue;
      let area = 0;
      for (let index = 0; index < points.length; index++) {
        const next = points[(index + 1) % points.length];
        area += points[index].x * next.y - next.x * points[index].y;
      }
      let simplified = simplifyOutline(points, 1.2);
      if (simplified.length > 360) simplified = simplifyOutline(points, 2.4);
      if (simplified.length > 360) simplified = simplifyOutline(points, 4);
      loops.push({
        area: Math.abs(area),
        points: simplified.map(point => ({ x: point.x / width, y: point.y / height }))
      });
    }
    loops.sort((a, b) => b.area - a.area);
    return {
      outline: loops.length ? loops[0].points : [],
      contours: loops.filter(loop => loop.area >= 4).map(loop => loop.points)
    };
  }
  function detectSubjectOutline(data) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        try {
          const imageWidth = image.naturalWidth || image.width;
          const imageHeight = image.naturalHeight || image.height;
          const scale = Math.min(1, 640 / Math.max(imageWidth, imageHeight));
          const width = Math.max(1, Math.round(imageWidth * scale));
          const height = Math.max(1, Math.round(imageHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d", { willReadFrequently: true });
          if (!context) throw new Error("Trình duyệt không thể phân tích ảnh.");
          context.drawImage(image, 0, 0, width, height);
          const pixels = context.getImageData(0, 0, width, height).data;
          const sampleCorner = (centerX, centerY) => {
            let red = 0, green = 0, blue = 0, alpha = 0, count = 0;
            for (let y = Math.max(0, centerY - 2); y <= Math.min(height - 1, centerY + 2); y++) {
              for (let x = Math.max(0, centerX - 2); x <= Math.min(width - 1, centerX + 2); x++) {
                const index = (y * width + x) * 4;
                red += pixels[index]; green += pixels[index + 1]; blue += pixels[index + 2]; alpha += pixels[index + 3];
                count++;
              }
            }
            return { red: red / count, green: green / count, blue: blue / count, alpha: alpha / count };
          };
          const insetX = Math.min(width - 1, Math.round(width * .07));
          const insetY = Math.min(height - 1, Math.round(height * .07));
          const corners = [
            sampleCorner(insetX, insetY), sampleCorner(width - 1 - insetX, insetY),
            sampleCorner(insetX, height - 1 - insetY), sampleCorner(width - 1 - insetX, height - 1 - insetY)
          ];
          const transparentBackground = corners.filter(color => color.alpha < 80).length >= 2;
          const backgroundColors = corners.filter(color => color.alpha > 220);
          const mask = new Uint8Array(width * height);
          for (let index = 0; index < mask.length; index++) {
            const pixelIndex = index * 4;
            if (pixels[pixelIndex + 3] < 28) continue;
            if (transparentBackground || backgroundColors.length === 0) {
              mask[index] = 1;
              continue;
            }
            const red = pixels[pixelIndex], green = pixels[pixelIndex + 1], blue = pixels[pixelIndex + 2];
            const differsFromBackground = backgroundColors.every(color => {
              const distance = Math.sqrt((red - color.red) ** 2 + (green - color.green) ** 2 + (blue - color.blue) ** 2);
              return distance > 36;
            });
            if (differsFromBackground) mask[index] = 1;
          }

          const labels = new Uint32Array(mask.length);
          const queue = new Int32Array(mask.length);
          const components = [];
          let nextLabel = 0;
          for (let start = 0; start < mask.length; start++) {
            if (!mask[start] || labels[start]) continue;
            const label = ++nextLabel;
            let head = 0, tail = 0, minX = width, minY = height, maxX = -1, maxY = -1, area = 0;
            let boundaryPixels = 0, edgeBoundaryPixels = 0;
            queue[tail++] = start;
            labels[start] = label;
            while (head < tail) {
              const index = queue[head++];
              const x = index % width;
              const y = Math.floor(index / width);
              minX = Math.min(minX, x); minY = Math.min(minY, y);
              maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
              area++;
              const isBoundary = x === 0 || !mask[index - 1] || x + 1 === width || !mask[index + 1] ||
                y === 0 || !mask[index - width] || y + 1 === height || !mask[index + width];
              if (isBoundary) {
                boundaryPixels++;
                if (x <= width * .025 || x >= width * .975 || y <= height * .025 || y >= height * .975) {
                  edgeBoundaryPixels++;
                }
              }
              const neighbors = [x > 0 ? index - 1 : -1, x + 1 < width ? index + 1 : -1, y > 0 ? index - width : -1, y + 1 < height ? index + width : -1];
              for (const neighbor of neighbors) {
                if (neighbor < 0 || !mask[neighbor] || labels[neighbor]) continue;
                labels[neighbor] = label;
                queue[tail++] = neighbor;
              }
            }
            const boundsWidth = maxX - minX + 1;
            const boundsHeight = maxY - minY + 1;
            const nearImageEdge = minX <= width * .12 || minY <= height * .12 ||
              maxX >= width * .88 || maxY >= height * .88;
            const spansImage = boundsWidth >= width * .72 && boundsHeight >= height * .72;
            const edgeContact = boundaryPixels ? edgeBoundaryPixels / boundaryPixels : 0;
            const rectangularCanvasFrame = spansImage && nearImageEdge && edgeContact > .65;
            const boxCoverage = boundsWidth * boundsHeight / mask.length;
            const subjectScore = Math.sqrt(area) * boxCoverage;
            components.push({
              label, area, rectangularCanvasFrame, subjectScore, boxCoverage,
              boundsWidth, boundsHeight
            });
          }

          const subject = components
            .filter(component => component.area >= Math.max(12, mask.length * .00008) &&
              !component.rectangularCanvasFrame)
            .sort((a, b) => b.subjectScore - a.subjectScore)[0];
          if (!subject) {
            resolve(null);
            return;
          }
          const tracedSubject = traceComponentOutline(labels, subject.label, width, height);
          if (tracedSubject.outline.length < 3) {
            resolve(null);
            return;
          }
          const broadComponents = components
            .filter(component => component.area >= Math.max(12, mask.length * .00008) &&
              !component.rectangularCanvasFrame && component.boxCoverage >= .25 &&
              component.boundsWidth >= width * .55 && component.boundsHeight >= height * .55)
            .sort((a, b) => b.boxCoverage - a.boxCoverage);
          const widestCoverage = broadComponents.length ? broadComponents[0].boxCoverage : 0;
          const frameCandidates = broadComponents.filter(component =>
            component.boxCoverage >= Math.max(.25, widestCoverage * .55)
          );
          const strokeContours = (frameCandidates.length ? frameCandidates : [subject])
            .map(component => traceComponentOutline(labels, component.label, width, height).contours)
            .filter(contours => contours.length);
          resolve({
            version: 2,
            width: imageWidth,
            height: imageHeight,
            outline: tracedSubject.outline,
            strokeContours
          });
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = () => reject(new Error("Không thể đọc ảnh để nhận diện chủ thể."));
      image.src = data;
    });
  }
  function builtInVariants(solemn = false) {
    const palettes = solemn ? SOLEMN_PALETTES : PALETTES;
    const mainFonts = solemn
      ? ["Lora", "Playfair Display", "Be Vietnam Pro", "Lora"]
      : ["Playfair Display", "Lora", "Oswald", "Charm"];
    const subFonts = ["Be Vietnam Pro", "Dancing Script", "Montserrat", "Great Vibes"];
    return palettes.map((palette, index) => ({
      name: palette.name,
      palette: { ...palette },
      frameStyle: index,
      frameShape: FRAME_SHAPES[index].id,
      framePalette: null,
      frameAssetId: state.frameAsset ? state.frameAsset.id : null,
      templateAssetId: state.templateAsset ? state.templateAsset.id : null,
      fontMain: mainFonts[index],
      fontSub: subFonts[index],
      sizeMain: solemn ? [42, 40, 40, 39][index] : [46, 43, 45, 44][index],
      sizeSub: solemn ? [22, 21, 20, 20][index] : [23, 24, 21, 23][index],
      colorMain: palette.ink,
      colorSub: palette.leaf,
      backgroundColor: "#FFFFFF",
      frameStrokeWidth: .7,
      posMain: 48 + (index % 2 ? -2 : 2),
      posSub: 64 + (index % 2 ? 2 : -1),
      alignMain: "middle",
      alignSub: "middle",
      boldMain: false,
      italicMain: false,
      boldSub: false,
      italicSub: false,
      outlineMain: false,
      outlineSub: false,
      outlineColorMain: "#FFFFFF",
      outlineColorSub: "#FFFFFF",
      outlineWidthMain: .7,
      outlineWidthSub: .7
    }));
  }
  function isSolemnText() {
    return /(kính viếng|phân ưu|chia buồn|viếng|tang lễ|thành kính)/i.test(`${state.main} ${state.subtitle} ${state.occasion}`);
  }
  function textOutlineAttributes(variant, isMain, designWidthCm) {
    const suffix = isMain ? "Main" : "Sub";
    const strokeWidth = clamp(variant[`outlineWidth${suffix}`], 0, 3, .7) * 100 / designWidthCm;
    const color = /^#[\da-f]{6}$/i.test(variant[`outlineColor${suffix}`] || "")
      ? variant[`outlineColor${suffix}`]
      : "#FFFFFF";
    return variant[`outline${suffix}`] && strokeWidth > 0
      ? `stroke="${color}" stroke-width="${strokeWidth}" paint-order="stroke fill" stroke-linejoin="round" stroke-linecap="round"`
      : `stroke="none"`;
  }
  function frameArtwork(style, palette, height, shapeId, strokeWidthMm, designWidthCm = 35, options = {}) {
    const width = 1000;
    const minDimension = Math.min(width, height);
    const inset = Math.max(2, minDimension * .075);
    const inner = inset + Math.max(1, minDimension * .035);
    const shape = shapeId || FRAME_SHAPES[(style || 0) % FRAME_SHAPES.length].id;
    function organicOval(padding, lobes, amplitude) {
      const rx = width / 2 - padding;
      const ry = height / 2 - padding;
      const points = [];
      for (let index = 0; index < lobes * 8; index += 1) {
        const angle = index * Math.PI * 2 / (lobes * 8);
        const scale = 1 + amplitude * Math.cos(lobes * angle);
        points.push(`${width / 2 + Math.cos(angle) * rx * scale},${height / 2 + Math.sin(angle) * ry * scale}`);
      }
      return `M${points.join("L")}Z`;
    }
    function shapeMarkup(id, padding, color, strokeWidth, opacity, filled = false) {
      const safePadding = Math.max(0, Math.min(padding, Math.min(width, height) / 2 - .5));
      const x = safePadding;
      const y = safePadding;
      const w = width - safePadding * 2;
      const h = height - safePadding * 2;
      const right = x + w;
      const bottom = y + h;
      const common = filled
        ? `fill="${color}" stroke="none"`
        : `fill="none" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}"`;
      const polygonPath = points => `M${points.map(([px, py]) => `${x + w * px} ${y + h * py}`).join("L")}Z`;
      function wavyRectangle(lobes, amplitude) {
        const points = [];
        const steps = lobes * 4;
        for (let index = 0; index <= steps; index += 1) {
          const progress = index / steps;
          points.push(`${x + w * progress},${y - amplitude * Math.sin(Math.PI * lobes * progress) ** 2}`);
        }
        for (let index = 1; index <= steps; index += 1) {
          const progress = index / steps;
          points.push(`${right + amplitude * Math.sin(Math.PI * lobes * progress) ** 2},${y + h * progress}`);
        }
        for (let index = 1; index <= steps; index += 1) {
          const progress = index / steps;
          points.push(`${right - w * progress},${bottom + amplitude * Math.sin(Math.PI * lobes * progress) ** 2}`);
        }
        for (let index = 1; index < steps; index += 1) {
          const progress = index / steps;
          points.push(`${x - amplitude * Math.sin(Math.PI * lobes * progress) ** 2},${bottom - h * progress}`);
        }
        return `M${points.join("L")}Z`;
      }
      if (id === "rounded") return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(h * .2, w / 2)}" ${common}/>`;
      if (id === "oval") return `<ellipse cx="${width / 2}" cy="${height / 2}" rx="${w / 2}" ry="${h / 2}" ${common}/>`;
      if (id === "circle") {
        const radius = Math.min(w, h) / 2;
        return `<circle cx="${width / 2}" cy="${height / 2}" r="${radius}" ${common}/>`;
      }
      if (id === "hexagon") {
        const cut = Math.min(w * .14, h * .3);
        return `<path d="M${x + cut} ${y}H${right - cut}L${right} ${y + h / 2}L${right - cut} ${bottom}H${x + cut}L${x} ${y + h / 2}Z" ${common}/>`;
      }
      if (id === "octagon") {
        const cutX = Math.min(w * .12, h * .28);
        const cutY = h * .28;
        return `<path d="M${x + cutX} ${y}H${right - cutX}L${right} ${y + cutY}V${bottom - cutY}L${right - cutX} ${bottom}H${x + cutX}L${x} ${bottom - cutY}V${y + cutY}Z" ${common}/>`;
      }
      if (id === "diamond") {
        return `<path d="M${width / 2} ${y}L${right} ${height / 2}L${width / 2} ${bottom}L${x} ${height / 2}Z" ${common}/>`;
      }
      if (id === "petal") return `<path d="${organicOval(padding, 8, .075)}" ${common}/>`;
      if (id === "wave") return `<path d="${organicOval(padding, 16, .035)}" ${common}/>`;
      if (id === "scroll") return `<path d="${organicOval(padding, 4, .055)}" ${common}/>`;
      if (id === "arch") {
        const archHeight = h * .42;
        return `<path d="M${x} ${bottom}V${y + archHeight}C${x} ${y + archHeight * .42} ${width / 2 - w * .28} ${y} ${width / 2} ${y}C${width / 2 + w * .28} ${y} ${right} ${y + archHeight * .42} ${right} ${y + archHeight}V${bottom}Z" ${common}/>`;
      }
      if (id === "scallop" || id === "lace") {
        const amp = Math.min(h * (id === "lace" ? .09 : .055), 24);
        return `<path d="${wavyRectangle(id === "lace" ? 14 : 9, amp)}" ${common}/>`;
      }
      if (id === "cloud") return `<path d="${organicOval(padding, 12, .13)}" ${common}/>`;
      if (id === "ticket") {
        const notch = Math.min(h * .18, w * .08);
        return `<path d="M${x} ${y}H${right}V${height / 2 - notch}Q${right - notch} ${height / 2} ${right} ${height / 2 + notch}V${bottom}H${x}V${height / 2 + notch}Q${x + notch} ${height / 2} ${x} ${height / 2 - notch}Z" ${common}/>`;
      }
      if (id === "ribbon") {
        return `<path d="M${x + w * .12} ${y}H${right - w * .12}L${right} ${y + h * .23}L${right - w * .12} ${height / 2}L${right} ${y + h * .77}L${right - w * .12} ${bottom}H${x + w * .12}L${x} ${y + h * .77}L${x + w * .12} ${height / 2}L${x} ${y + h * .23}Z" ${common}/>`;
      }
      if (id === "plaque") {
        return `<path d="M${x + w * .12} ${y}H${right - w * .12}Q${right} ${y} ${right} ${y + h * .18}V${bottom - h * .18}Q${right} ${bottom} ${right - w * .12} ${bottom}H${x + w * .12}Q${x} ${bottom} ${x} ${bottom - h * .18}V${y + h * .18}Q${x} ${y} ${x + w * .12} ${y}Z" ${common}/>`;
      }
      if (id === "shield") {
        return `<path d="M${x} ${y + h * .12}L${width / 2} ${y}L${right} ${y + h * .12}V${y + h * .52}Q${right} ${y + h * .78} ${width / 2} ${bottom}Q${x} ${y + h * .78} ${x} ${y + h * .52}Z" ${common}/>`;
      }
      if (id === "star") {
        const points = [];
        for (let index = 0; index < 20; index += 1) {
          const angle = -Math.PI / 2 + index * Math.PI / 10;
          const radius = index % 2 ? .39 : .5;
          points.push([.5 + Math.cos(angle) * radius, .5 + Math.sin(angle) * radius]);
        }
        return `<path d="${polygonPath(points)}" ${common}/>`;
      }
      if (id === "heart") {
        return `<path d="M${width / 2} ${bottom}C${width * .34} ${height * .73} ${x} ${height * .48} ${x} ${y + h * .3}C${x} ${y - h * .08} ${width * .28} ${y - h * .1} ${width / 2} ${y + h * .22}C${width * .72} ${y - h * .1} ${right} ${y - h * .08} ${right} ${y + h * .3}C${right} ${height * .48} ${width * .66} ${height * .73} ${width / 2} ${bottom}Z" ${common}/>`;
      }
      if (id === "blossom") return `<path d="${organicOval(padding, 10, .12)}" ${common}/>`;
      if (id === "crown") {
        return `<path d="M${x} ${y + h * .22}L${x + w * .2} ${y + h * .42}L${x + w * .3} ${y}L${width / 2} ${y + h * .38}L${x + w * .7} ${y}L${x + w * .8} ${y + h * .42}L${right} ${y + h * .22}L${right - w * .08} ${bottom}H${x + w * .08}Z" ${common}/>`;
      }
      if (id === "fan") {
        return `<path d="M${x} ${bottom}Q${x + w * .12} ${y + h * .12} ${width / 2} ${y}Q${right - w * .12} ${y + h * .12} ${right} ${bottom}Q${width / 2} ${y + h * .72} ${x} ${bottom}Z" ${common}/>`;
      }
      if (id === "bevel") {
        return `<path d="M${x + w * .18} ${y}H${right - w * .18}L${right} ${y + h * .25}V${bottom - h * .25}L${right - w * .18} ${bottom}H${x + w * .18}L${x} ${bottom - h * .25}V${y + h * .25}Z" ${common}/>`;
      }
      if (id === "wavy-rect") return `<path d="${wavyRectangle(5, Math.min(h * .045, 18))}" ${common}/>`;
      if (id === "pointed-oval") {
        return `<path d="M${x} ${height / 2}Q${x + w * .12} ${y + h * .05} ${x + w * .32} ${y}H${right - w * .32}Q${right - w * .12} ${y + h * .05} ${right} ${height / 2}Q${right - w * .12} ${bottom - h * .05} ${right - w * .32} ${bottom}H${x + w * .32}Q${x + w * .12} ${bottom - h * .05} ${x} ${height / 2}Z" ${common}/>`;
      }
      if (id === "art-deco") {
        return `<path d="M${x} ${bottom}V${y + h * .2}H${x + w * .14}V${y}H${right - w * .14}V${y + h * .2}H${right}V${bottom}H${right - w * .14}V${bottom - h * .2}H${x + w * .14}V${bottom}Z" ${common}/>`;
      }
      if (id === "rope") return `<ellipse cx="${width / 2}" cy="${height / 2}" rx="${w / 2}" ry="${h / 2}" stroke-dasharray="15 5" stroke-linecap="round" ${common}/>`;
      if (id === "clover") return `<path d="${organicOval(padding, 4, .2)}" ${common}/>`;
      if (id === "corners") {
        const len = Math.min(w * .14, h * .42);
        return `<path d="M${x} ${y + len}V${y}H${x + len}M${right - len} ${y}H${right}V${y + len}M${right} ${bottom - len}V${bottom}H${right - len}M${x + len} ${bottom}H${x}V${bottom - len}" ${common}/>`;
      }
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${common}/>`;
    }
    if (options.clipOnly) {
      const clipShape = shape === "corners" ? "rectangle" : shape;
      const clipPadding = Number.isFinite(options.padding) ? options.padding : inner;
      return `<clipPath id="FrameInteriorClip">${shapeMarkup(clipShape, clipPadding, "#000000", 0, 1, true)}</clipPath>`;
    }
    const stroke = clamp(strokeWidthMm, 0, 3, .7);
    if (stroke === 0) return "";
    const weight = stroke * 100 / clamp(designWidthCm, 1, 1000, 35);
    const weightScale = weight / 2.1;
    const outer = shapeMarkup(shape, inset, palette.accent, weight, 1);
    const innerLine = shapeMarkup(shape, inner, palette.leaf, Math.max(.4, weight * .48), .72);
    return `${outer}${innerLine}`;
  }
  function logoSvg(x, y, color, size, customData) {
    if (customData) {
      return `<image x="${x - size * 2.4}" y="${y - size}" width="${size * 4.8}" height="${size * 2}" href="${esc(customData)}" xlink:href="${esc(customData)}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"><path d="M0 9C-11 3-9-9 0-15 9-9 11 3 0 9Z"/><path d="M0 8V-7m0 11q-5-6-10-6m10 1q5-6 10-6"/><circle cy="-9" r="1.7" fill="${color}" stroke="none"/></g><text x="${x}" y="${y + size * .82}" text-anchor="middle" font-family="Lora,serif" font-size="${size * .58}" font-weight="600" letter-spacing="1" fill="${color}">QUÝ SƠN FLOWER</text>`;
  }
  function renderSvg(variant, exportOptions = {}) {
    const uploadedBanner = variant.uploadedBannerId
      ? state.templates.find(asset => asset.id === variant.uploadedBannerId)
      : null;
    if (uploadedBanner) return renderUploadedBannerSvg(uploadedBanner, variant, Boolean(exportOptions.preview));
    const width = state.width;
    const heightCm = state.height;
    const viewHeight = 1000 * heightCm / width;
    const scale = viewHeight / 430;
    const palette = variant.palette || PALETTES[0];
    const main = esc(state.main || "");
    const subtitle = esc(state.subtitle || "");
    const fontMain = exportOptions.preview ? variant.fontMain : variant.fontMain;
    const fontSub = exportOptions.preview ? variant.fontSub : variant.fontSub;
    const sizeMain = (variant.sizeMain || 44) * scale;
    const sizeSub = (variant.sizeSub || 23) * scale;
    const mainYPercent = Number.isFinite(variant.posMainY) ? variant.posMainY : (variant.posMain || 48);
    const subYPercent = Number.isFinite(variant.posSubY) ? variant.posSubY : (variant.posSub || 64);
    const mainY = viewHeight * mainYPercent / 100;
    const subY = viewHeight * subYPercent / 100;
    const mainAnchor = variant.alignMain === "start" ? "start" : variant.alignMain === "end" ? "end" : "middle";
    const subAnchor = variant.alignSub === "start" ? "start" : variant.alignSub === "end" ? "end" : "middle";
    const mainWeight = variant.boldMain ? 700 : 600;
    const subWeight = variant.boldSub ? 700 : 400;
    const mainStyle = variant.italicMain ? "italic" : "normal";
    const subStyle = variant.italicSub ? "italic" : "normal";
    const frameAsset = state.frames.find(asset => asset.id === variant.frameAssetId) || state.frameAsset;
    const baseFramePalette = variant.framePalette || palette;
    const frameColor = /^#[\da-f]{6}$/i.test(variant.frameColor || "") ? variant.frameColor : null;
    const framePalette = frameColor
      ? { ...baseFramePalette, accent: frameColor, leaf: frameColor }
      : baseFramePalette;
    const backgroundColor = /^#[\da-f]{6}$/i.test(variant.backgroundColor || "") ? variant.backgroundColor : "#FFFFFF";
    const frameShape = frameAsset && frameAsset.shapeId
      ? frameAsset.shapeId
      : variant.frameShape || FRAME_SHAPES[(variant.frameStyle || 0) % FRAME_SHAPES.length].id;
    const backgroundClip = frameArtwork(
      variant.frameStyle || 0,
      framePalette,
      viewHeight,
      frameShape,
      variant.frameStrokeWidth,
      width,
      { clipOnly: true }
    );
    const backgroundLayer = `<defs>${backgroundClip}</defs><rect width="1000" height="${viewHeight}" fill="#FFFFFF"/><rect id="Mau_Nen" width="1000" height="${viewHeight}" fill="${backgroundColor}" clip-path="url(#FrameInteriorClip)"/>`;
    const frameLayer = variant.frameSvg
      ? `<image x="0" y="0" width="1000" height="${viewHeight}" href="${esc(svgData(variant.frameSvg))}" xlink:href="${esc(svgData(variant.frameSvg))}" preserveAspectRatio="none"/>`
      : frameAsset
        ? `<image x="0" y="0" width="1000" height="${viewHeight}" href="${esc(frameAsset.data)}" xlink:href="${esc(frameAsset.data)}" preserveAspectRatio="none"/>`
        : frameArtwork(
          variant.frameStyle || 0,
          framePalette,
          viewHeight,
          frameShape,
          variant.frameStrokeWidth,
          width
        );
    const templateAsset = state.templates.find(asset => asset.id === variant.templateAssetId) || state.templateAsset;
    const templateLayer = templateAsset && state.templateVisible
      ? `<image x="0" y="0" width="1000" height="${viewHeight}" href="${esc(templateAsset.data)}" xlink:href="${esc(templateAsset.data)}" preserveAspectRatio="none"/>`
      : "";
    const logoOn = state.logoVisible && (exportOptions.preview || state.exportLogo);
    const logoLayer = logoOn
      ? `<g id="Logo_QuySonFlower">${logoSvg(500, viewHeight * .82, palette.leaf, 28 * scale, state.logoAsset && state.logoAsset.data)}</g>`
      : "";
    const label = exportOptions.preview ? "" : `<title>Quý Sơn Flower — ${main}</title><desc>Banner in kích thước ${width} × ${heightCm} cm</desc>`;
    const rootWidth = exportOptions.preview ? "100%" : `${width}cm`;
    const rootHeight = exportOptions.preview ? "100%" : `${heightCm}cm`;
    const subtitleLayer = subtitle
      ? `<text data-text-target="subtitle" x="${variant.posSub ? variant.posSub * 10 : 500}" y="${subY}" text-anchor="${subAnchor}" dominant-baseline="middle" font-family="${esc(fontSub)}" font-size="${sizeSub}" font-weight="${subWeight}" font-style="${subStyle}" ${textOutlineAttributes(variant, false, width)} fill="${variant.colorSub || palette.leaf}">${subtitle}</text>`
      : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="${rootWidth}" height="${rootHeight}" viewBox="0 0 1000 ${viewHeight}" preserveAspectRatio="none" role="img">${label}${backgroundLayer}<g id="Mau_Nen">${templateLayer}</g><g id="Khung_Vien">${frameLayer}</g>${logoLayer}<g id="Noi_Dung_Chinh"><text data-text-target="main" x="${variant.posMain ? variant.posMain * 10 : 480}" y="${mainY}" text-anchor="${mainAnchor}" dominant-baseline="middle" font-family="${esc(fontMain)}" font-size="${sizeMain}" font-weight="${mainWeight}" font-style="${mainStyle}" letter-spacing="${scale * 1.2}" ${textOutlineAttributes(variant, true, width)} fill="${variant.colorMain || palette.ink}">${main}</text></g><g id="Noi_Dung_Phu">${subtitleLayer}</g><g id="Duong_Cat_Le" display="none"><rect x="3" y="3" width="994" height="${viewHeight - 6}" fill="none" stroke="#777" stroke-width="1" stroke-dasharray="4 7"/></g><metadata>Quý Sơn Flower | ${width} x ${heightCm} cm</metadata></svg>`;
  }
  function uploadedBannerVariant(asset, baseVariant) {
    return {
      ...baseVariant,
      name: `Banner tải lên · ${asset.name}`,
      uploadedBannerId: asset.id,
      frameAssetId: null,
      frameSvg: null,
      templateAssetId: null
    };
  }
  async function prepareUploadedBanner(asset) {
    if (!asset.subject || asset.subject.version !== 2) {
      asset.subject = await detectSubjectOutline(asset.data) || {
        version: 2,
        outline: [],
        strokeContours: []
      };
      await putAsset(asset);
    }
  }
  function uploadedBannerMarkup(asset, viewHeight) {
    if (!asset.svg) {
      return `<image x="0" y="0" width="1000" height="${viewHeight}" href="${esc(asset.data)}" xlink:href="${esc(asset.data)}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    let cached = uploadedSvgDocuments.get(asset);
    if (!cached) {
      const documentSvg = new DOMParser().parseFromString(asset.svg, "image/svg+xml");
      const root = documentSvg.documentElement;
      const viewBox = (root.getAttribute("viewBox") || "0 0 1000 430").trim().split(/[\s,]+/).map(Number);
      const [viewX, viewY, viewWidth, viewHeight] = viewBox;
      const isFullCanvas = rect => {
        const x = Number(rect.getAttribute("x") || 0);
        const y = Number(rect.getAttribute("y") || 0);
        const width = Number(rect.getAttribute("width"));
        const height = Number(rect.getAttribute("height"));
        return Number.isFinite(viewWidth) && Number.isFinite(viewHeight) &&
          Math.abs(x - viewX) < .01 && Math.abs(y - viewY) < .01 &&
          Math.abs(width - viewWidth) < .01 && Math.abs(height - viewHeight) < .01 &&
          rect.getAttribute("fill") !== "none";
      };
      cached = {
        documentSvg,
        backgroundRect: Array.from(root.querySelectorAll("rect")).find(isFullCanvas) || null
      };
      uploadedSvgDocuments.set(asset, cached);
    }
    const root = cached.documentSvg.documentElement;
    const viewBox = (root.getAttribute("viewBox") || "0 0 1000 430").trim().split(/[\s,]+/).map(Number);
    const [viewX, viewY, sourceWidth, sourceHeight] = viewBox;
    if (![viewX, viewY, sourceWidth, sourceHeight].every(Number.isFinite) || sourceWidth <= 0 || sourceHeight <= 0) {
      return `<image x="0" y="0" width="1000" height="${viewHeight}" href="${esc(asset.data)}" xlink:href="${esc(asset.data)}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    if (cached.backgroundRect) cached.backgroundRect.setAttribute("fill", "none");
    const scale = Math.min(1000 / sourceWidth, viewHeight / sourceHeight);
    const offsetX = (1000 - sourceWidth * scale) / 2 - viewX * scale;
    const offsetY = (viewHeight - sourceHeight * scale) / 2 - viewY * scale;
    const contents = Array.from(root.children)
      .map(child => new XMLSerializer().serializeToString(child))
      .join("");
    return `<g transform="translate(${offsetX} ${offsetY}) scale(${scale})">${contents}</g>`;
  }
  async function selectUploadedBanner(asset) {
    await prepareUploadedBanner(asset);
    state.uploadedBannerId = asset.id;
    state.templateAsset = null;
    state.templateVisible = true;
    state.variants.slice(0, 3).forEach(variant => { variant.templateAssetId = null; });
    state.variants[3] = uploadedBannerVariant(asset, state.variants[3] || builtInVariants()[3]);
    state.active = 3;
    state.textTarget = "main";
  }
  function renderUploadedBannerSvg(asset, variant, preview = false) {
    const viewHeight = 1000 * state.height / state.width;
    const width = preview ? "100%" : `${state.width}cm`;
    const height = preview ? "100%" : `${state.height}cm`;
    const scale = viewHeight / 430;
    const palette = variant.palette || PALETTES[0];
    const backgroundColor = /^#[\da-f]{6}$/i.test(variant.backgroundColor || "") ? variant.backgroundColor : "#FFFFFF";
    const frameColor = /^#[\da-f]{6}$/i.test(variant.frameColor || "") ? variant.frameColor : palette.accent;
    const strokeWidthMm = clamp(variant.frameStrokeWidth, 0, 3, .7);
    const strokeWidth = strokeWidthMm * 100 / clamp(state.width, 1, 1000, 35);
    const subject = asset.subject;
    const hasSubject = Boolean(subject && subject.width && subject.height);
    const imageScale = hasSubject
      ? Math.min(1000 / subject.width, viewHeight / subject.height)
      : 1;
    const imageOffsetX = hasSubject ? (1000 - subject.width * imageScale) / 2 : 0;
    const imageOffsetY = hasSubject ? (viewHeight - subject.height * imageScale) / 2 : 0;
    const hasOutline = Boolean(hasSubject && Array.isArray(subject.outline) && subject.outline.length >= 3);
    const outlinePoints = hasOutline
      ? subject.outline.map(point =>
        `${imageOffsetX + point.x * subject.width * imageScale},${imageOffsetY + point.y * subject.height * imageScale}`
      ).join(" ")
      : "";
    const shapeClip = hasOutline
      ? `<clipPath id="FrameInteriorClip"><polygon points="${outlinePoints}"/></clipPath>`
      : frameArtwork(0, palette, viewHeight, "rectangle", strokeWidthMm, state.width, { clipOnly: true });
    const outsideMask = hasOutline
      ? `<mask id="FrameOutsideMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="${viewHeight}"><rect width="1000" height="${viewHeight}" fill="white"/><polygon points="${outlinePoints}" fill="black"/></mask>`
      : "";
    const backgroundLayer = `<defs>${shapeClip}${outsideMask}</defs><rect id="Nen_Ngoai" width="1000" height="${viewHeight}" fill="#FFFFFF"/><rect id="Mau_Nen" width="1000" height="${viewHeight}" fill="${backgroundColor}" clip-path="url(#FrameInteriorClip)"/>`;
    const main = esc(state.main || "");
    const subtitle = esc(state.subtitle || "");
    const mainX = Number.isFinite(variant.posMain) ? variant.posMain * 10 : 500;
    const subX = Number.isFinite(variant.posSub) ? variant.posSub * 10 : 500;
    const mainY = viewHeight * (Number.isFinite(variant.posMainY) ? variant.posMainY : (variant.posMain || 48)) / 100;
    const subY = viewHeight * (Number.isFinite(variant.posSubY) ? variant.posSubY : (variant.posSub || 64)) / 100;
    const mainAnchor = variant.alignMain === "start" ? "start" : variant.alignMain === "end" ? "end" : "middle";
    const subAnchor = variant.alignSub === "start" ? "start" : variant.alignSub === "end" ? "end" : "middle";
    const mainWeight = variant.boldMain ? 700 : 600;
    const subWeight = variant.boldSub ? 700 : 400;
    const mainStyle = variant.italicMain ? "italic" : "normal";
    const subStyle = variant.italicSub ? "italic" : "normal";
    const mainLayer = main
      ? `<g id="Noi_Dung_Chinh"><text data-text-target="main" x="${mainX}" y="${mainY}" text-anchor="${mainAnchor}" dominant-baseline="middle" font-family="${esc(variant.fontMain || "Playfair Display")}" font-size="${(variant.sizeMain || 44) * scale}" font-weight="${mainWeight}" font-style="${mainStyle}" letter-spacing="${scale * 1.2}" ${textOutlineAttributes(variant, true, state.width)} fill="${variant.colorMain || palette.ink}">${main}</text></g>`
      : "";
    const subtitleLayer = subtitle
      ? `<g id="Noi_Dung_Phu"><text data-text-target="subtitle" x="${subX}" y="${subY}" text-anchor="${subAnchor}" dominant-baseline="middle" font-family="${esc(variant.fontSub || "Be Vietnam Pro")}" font-size="${(variant.sizeSub || 23) * scale}" font-weight="${subWeight}" font-style="${subStyle}" ${textOutlineAttributes(variant, false, state.width)} fill="${variant.colorSub || palette.leaf}">${subtitle}</text></g>`
      : "";
    const label = preview ? "" : `<title>${esc(asset.name)}</title><desc>Banner tải lên, kích thước ${state.width} × ${state.height} cm</desc>`;
    const uploadedArtwork = state.templateVisible
      ? uploadedBannerMarkup(asset, viewHeight)
      : "";
    const outsideWhiteLayer = hasOutline
      ? `<rect id="Nen_Trang_BenNgoai" width="1000" height="${viewHeight}" fill="#FFFFFF" mask="url(#FrameOutsideMask)"/>`
      : "";
    const frameLayer = strokeWidthMm > 0 && subject && Array.isArray(subject.strokeContours)
      ? subject.strokeContours.map(contours => {
        const path = contours.map(points => {
          const mapped = points.map(point =>
            `${imageOffsetX + point.x * subject.width * imageScale},${imageOffsetY + point.y * subject.height * imageScale}`
          );
          return `M${mapped.join("L")}Z`;
        }).join("");
        return path
          ? `<path d="${path}" fill="${frameColor}" fill-rule="evenodd" stroke="${frameColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      }).join("")
      : "";
    const logoOn = state.logoVisible && (preview || state.exportLogo);
    const logoLayer = logoOn
      ? `<g id="Logo_QuySonFlower">${logoSvg(500, viewHeight * .82, palette.leaf, 28 * scale, state.logoAsset && state.logoAsset.data)}</g>`
      : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="${width}" height="${height}" viewBox="0 0 1000 ${viewHeight}" preserveAspectRatio="xMidYMid meet" role="img">${label}${backgroundLayer}<g id="Banner_Tai_Len">${uploadedArtwork}</g>${outsideWhiteLayer}<g id="Khung_Vien">${frameLayer}</g>${logoLayer}${mainLayer}${subtitleLayer}<metadata>Quý Sơn Flower | ${state.width} x ${state.height} cm</metadata></svg>`;
  }
  function currentVariant() {
    return state.variants[state.active] || state.variants[0] || builtInVariants()[0];
  }
  function snapshot() {
    return {
      width: state.width, height: state.height, main: state.main, subtitle: state.subtitle, occasion: state.occasion,
      variants: state.variants, active: state.active, textTarget: state.textTarget, logoVisible: state.logoVisible,
      exportLogo: state.exportLogo, templateVisible: state.templateVisible,
      uploadedBannerId: state.uploadedBannerId,
      frameId: state.frameAsset ? state.frameAsset.id : null,
      templateId: state.templateAsset ? state.templateAsset.id : null,
      logoId: state.logoAsset ? state.logoAsset.id : null
    };
  }
  function saveState() {
    $("#saveStatus").innerHTML = "<i></i> Đã lưu";
    try {
      localStorage.setItem(PROJECT_KEY, JSON.stringify(snapshot()));
    } catch (error) {
      $("#saveStatus").textContent = "Không lưu được";
      console.error("Không thể lưu bản thiết kế:", error);
    }
  }
  function scheduleSave() {
    $("#saveStatus").innerHTML = "<i></i> Đang lưu";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveState, 250);
  }
  function rememberHistory() {
    const entry = JSON.stringify(snapshot());
    if (state.history[state.historyIndex] === entry) return;
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(entry);
    if (state.history.length > 40) state.history.shift();
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
  }
  function updateHistoryButtons() {
    const canUndo = state.historyIndex > 0;
    const canRedo = state.historyIndex < state.history.length - 1;
    $("#undoButton").disabled = !canUndo;
    $("#redoButton").disabled = !canRedo;
    $("#focusUndoButton").disabled = !canUndo;
    $("#focusRedoButton").disabled = !canRedo;
  }
  function restoreHistory(entry) {
    const data = JSON.parse(entry);
    Object.assign(state, data);
    state.uploadedBannerId = data.uploadedBannerId || null;
    state.frameAsset = state.frames.find(item => item.id === data.frameId) || null;
    state.templateAsset = state.templates.find(item => item.id === data.templateId) || null;
    state.logoAsset = state.logos.find(item => item.id === data.logoId) || null;
    $("#widthInput").value = state.width;
    $("#heightInput").value = state.height;
    $("#mainTextInput").value = state.main;
    $("#subTextInput").value = state.subtitle;
    $("#logoToggle").checked = state.logoVisible;
    $("#exportLogoToggle").checked = state.exportLogo;
    $("#templateToggle").checked = state.templateVisible;
    updateControls();
    renderAll();
  }
  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex--;
    restoreHistory(state.history[state.historyIndex]);
    saveState();
    updateHistoryButtons();
  }
  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex++;
    restoreHistory(state.history[state.historyIndex]);
    saveState();
    updateHistoryButtons();
  }
  function updateControls() {
    const variant = currentVariant();
    $(".inspector").classList.toggle("is-uploaded-banner", Boolean(variant.uploadedBannerId));
    $("#activeVariantName").textContent = `Mẫu ${String(state.active + 1).padStart(2, "0")} · ${variant.name}`;
    $("#textTarget").value = state.textTarget;
    const isMain = state.textTarget === "main";
    $("#fontTargetLabel").textContent = isMain ? "cho nội dung chính" : "cho lời chúc / người gửi";
    $("#propertyTextInput").value = isMain ? state.main : state.subtitle;
    $("#fontSizeInput").value = isMain ? variant.sizeMain : variant.sizeSub;
    $("#textColorInput").value = isMain ? variant.colorMain : variant.colorSub;
    $("#colorValue").textContent = ($("#textColorInput").value || "#743F48").toUpperCase();
    const backgroundColor = /^#[\da-f]{6}$/i.test(variant.backgroundColor || "") ? variant.backgroundColor : "#FFFFFF";
    const palette = variant.framePalette || variant.palette || PALETTES[0];
    const frameColor = /^#[\da-f]{6}$/i.test(variant.frameColor || "") ? variant.frameColor : palette.accent;
    const frameStrokeWidth = Number.isFinite(variant.frameStrokeWidth) ? variant.frameStrokeWidth : .7;
    $("#backgroundColorInput").value = backgroundColor;
    $("#backgroundColorValue").textContent = backgroundColor;
    $("#frameColorInput").value = frameColor;
    $("#frameColorValue").textContent = frameColor;
    $("#frameStrokeInput").value = frameStrokeWidth;
    $("#frameStrokeValue").textContent = `${frameStrokeWidth === 0 ? "0" : frameStrokeWidth.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm`;
    const customFrame = !variant.uploadedBannerId && Boolean(variant.frameSvg || state.frames.find(asset => asset.id === variant.frameAssetId) || state.frameAsset);
    $("#frameColorInput").disabled = customFrame;
    $("#frameStrokeInput").disabled = customFrame;
    const uploadedBanner = variant.uploadedBannerId
      ? state.templates.find(asset => asset.id === variant.uploadedBannerId)
      : null;
    const subjectRecognized = Boolean(
      uploadedBanner && uploadedBanner.subject && Array.isArray(uploadedBanner.subject.outline) &&
      uploadedBanner.subject.outline.length >= 3 &&
      Array.isArray(uploadedBanner.subject.strokeContours) && uploadedBanner.subject.strokeContours.length
    );
    $("#frameControlNote").textContent = variant.uploadedBannerId
      ? subjectRecognized
        ? uploadedBanner.svg
          ? "Màu nền chỉ phủ vùng bên trong đường bao đã nhận diện; độ dày áp dụng lên nét khung gốc."
          : "Đã nhận diện nét khung gốc. Ảnh PNG/JPG có nền đặc không thể đổi màu nền đã dính vào ảnh."
        : "Chưa nhận diện được nét khung gốc. Hãy dùng ảnh rõ nét, có độ tương phản tốt."
      : customFrame
        ? "Khung tải lên giữ nguyên màu và độ dày gốc."
        : "Màu nền chỉ phủ phía trong khung; vùng ngoài luôn giữ màu trắng.";
    $("#positionInput").value = isMain ? variant.posMain : variant.posSub;
    const verticalPosition = isMain
      ? (Number.isFinite(variant.posMainY) ? variant.posMainY : (variant.posMain || 48))
      : (Number.isFinite(variant.posSubY) ? variant.posSubY : (variant.posSub || 64));
    $("#positionVerticalInput").value = verticalPosition;
    $("#positionHorizontalValue").textContent = `${$("#positionInput").value}%`;
    $("#positionVerticalValue").textContent = `${Math.round(verticalPosition)}%`;
    const bold = Boolean(isMain ? variant.boldMain : variant.boldSub);
    const italic = Boolean(isMain ? variant.italicMain : variant.italicSub);
    $("#boldTextButton").classList.toggle("active", bold);
    $("#boldTextButton").setAttribute("aria-pressed", String(bold));
    $("#italicTextButton").classList.toggle("active", italic);
    $("#italicTextButton").setAttribute("aria-pressed", String(italic));
    const outlineSuffix = isMain ? "Main" : "Sub";
    $("#textOutlineToggle").checked = Boolean(variant[`outline${outlineSuffix}`]);
    $("#textOutlineColorInput").value = variant[`outlineColor${outlineSuffix}`] || "#FFFFFF";
    $("#textOutlineColorValue").textContent = $("#textOutlineColorInput").value.toUpperCase();
    const outlineWidth = clamp(variant[`outlineWidth${outlineSuffix}`], 0, 3, .7);
    $("#textOutlineWidthInput").value = outlineWidth;
    $("#textOutlineWidthValue").textContent = `${outlineWidth.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm`;
    $$("[data-align]").forEach(button => button.classList.toggle("active", button.dataset.align === (isMain ? variant.alignMain : variant.alignSub)));
    $("#canvasDimensions").textContent = `${state.width} × ${state.height} cm`;
    $("#exportSizeLabel").textContent = `${state.width} × ${state.height} cm`;
  }
  function renderStage() {
    const stage = $("#designStage");
    stage.style.setProperty("--banner-ratio", String(state.width / state.height));
    stage.innerHTML = renderSvg(currentVariant(), { preview: true });
  }
  function updateFullscreenButton() {
    const preview = $("#selectedPreview");
    const isFullscreen = document.fullscreenElement === preview || preview.classList.contains("is-fullscreen-fallback");
    const button = $("#fullscreenPreviewButton");
    button.innerHTML = isFullscreen ? "⛶ <span>Thu nhỏ</span>" : "⛶ <span>Toàn màn hình</span>";
    button.setAttribute("aria-label", isFullscreen ? "Thu nhỏ bản xem trước" : "Phóng to mẫu đang chọn toàn màn hình");
    const focusButton = $("#focusFullscreenButton");
    focusButton.innerHTML = isFullscreen ? "⛶ <span>Thu nhỏ</span>" : "⛶ <span>Phóng to</span>";
    focusButton.setAttribute("aria-label", isFullscreen ? "Thu nhỏ mẫu" : "Phóng to mẫu toàn màn hình");
    document.body.classList.toggle("has-preview-fullscreen", isFullscreen);
  }
  async function togglePreviewFullscreen() {
    const preview = $("#selectedPreview");
    if (preview.classList.contains("is-fullscreen-fallback")) {
      preview.classList.remove("is-fullscreen-fallback");
      updateFullscreenButton();
      return;
    }
    try {
      if (document.fullscreenElement === preview) {
        await document.exitFullscreen();
      } else if (preview.requestFullscreen) {
        await preview.requestFullscreen();
      } else {
        preview.classList.add("is-fullscreen-fallback");
      }
      updateFullscreenButton();
    } catch (error) {
      preview.classList.add("is-fullscreen-fallback");
      updateFullscreenButton();
      toast("Trình duyệt không cấp quyền toàn màn hình; đã mở chế độ phóng to trong cửa sổ.", true);
    }
  }
  function setTextCase(mode) {
    const key = state.textTarget === "main" ? "main" : "subtitle";
    let value = state[key] || "";
    if (mode === "upper") value = value.toLocaleUpperCase("vi-VN");
    else if (mode === "lower") value = value.toLocaleLowerCase("vi-VN");
    else value = value.toLocaleLowerCase("vi-VN").replace(/(^|\s)(\S)/gu, (_, separator, letter) =>
      `${separator}${letter.toLocaleUpperCase("vi-VN")}`
    );
    state[key] = value;
    $("#mainTextInput").value = state.main;
    $("#subTextInput").value = state.subtitle;
    $("#propertyTextInput").value = value;
    renderAll();
    rememberHistory();
    scheduleSave();
  }
  function toggleTextStyle(style) {
    const variant = currentVariant();
    const key = `${style}${state.textTarget === "main" ? "Main" : "Sub"}`;
    variant[key] = !variant[key];
    renderAll();
    rememberHistory();
    scheduleSave();
  }
  function renderPreviews() {
    const grid = $("#previewGrid");
    $("#pageTitle").textContent = "Tạo banner thật nhanh";
    $(".page-intro").textContent = "Nhập lời chúc, chọn kích thước — quysonfl chuẩn bị sẵn bốn mẫu cho bạn.";
    $("#previewTitle").textContent = "Chọn mẫu bạn thích";
    const hasUploadedBanner = Boolean(state.uploadedBannerId && state.templates.some(asset => asset.id === state.uploadedBannerId));
    grid.innerHTML = state.variants.map((variant, index) => `
      <article class="preview-card ${index === state.active ? "active" : ""} ${variant.uploadedBannerId ? "uploaded-banner-card" : ""}" data-index="${index}" tabindex="0" aria-label="Mẫu ${index + 1}: ${esc(variant.name)}">
        <span class="preview-badge">ĐANG CHỌN</span>
        <div class="preview-art">${renderSvg(variant, { preview: true })}</div>
        <div class="preview-meta">
          <div><span class="preview-name">Mẫu ${String(index + 1).padStart(2, "0")} · ${esc(variant.name)}</span><span class="preview-number">${state.width} × ${state.height} cm</span></div>
          <div class="preview-actions"><button class="preview-select" data-select-variant="${index}">${index === state.active ? "Đang sửa" : "Chọn mẫu"}</button><button class="preview-export" data-export-variant="${index}" title="Tải mẫu này">Tải file ↓</button></div>
        </div>
      </article>`).join("");
    $$(".preview-card", grid).forEach(card => {
      card.addEventListener("click", event => {
        const exportButton = event.target.closest("[data-export-variant]");
        if (exportButton) return;
        const index = Number(card.dataset.index);
        if (index !== state.active) setActive(index);
      });
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setActive(Number(card.dataset.index));
        }
      });
    });
    $$("[data-export-variant]", grid).forEach(button => button.addEventListener("click", event => {
      event.stopPropagation();
      exportDesign("svg", Number(button.dataset.exportVariant));
    }));
    if (!grid.dataset.focusModeBound) {
      grid.addEventListener("dblclick", event => {
        const card = event.target.closest(".preview-card");
        if (!card || event.target.closest("button")) return;
        setActive(Number(card.dataset.index));
        setFocusEditing(true);
      });
      grid.dataset.focusModeBound = "true";
    }
    $("#variantLabel").textContent = hasUploadedBanner
      ? "Ba mẫu tự tạo và một banner tải lên; chọn banner thứ tư để thêm chữ, chỉnh màu nền và viền."
      : isSolemnText()
        ? "Tông màu trang trọng đã được tự động chọn theo lời chúc."
        : "Bốn cách phối màu và khung viền, sẵn sàng để in.";
    $("#activeVariantName").textContent = `Mẫu ${String(state.active + 1).padStart(2, "0")} · ${currentVariant().name}`;
    $("#focusModeLabel").textContent = `${currentVariant().name} · ${state.width} × ${state.height} cm`;
    $("#canvasDimensions").textContent = `${state.width} × ${state.height} cm`;
  }
  function renderFonts() {
    const options = [...FONTS, ...state.fonts];
    const selected = state.textTarget === "main" ? currentVariant().fontMain : currentVariant().fontSub;
    const fontOptions = $("#fontOptions");
    const previousScrollLeft = fontOptions.scrollLeft;
    if (!fontOptions.dataset.wheelBound) {
      fontOptions.addEventListener("wheel", event => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        const nextScrollLeft = Math.max(0, Math.min(
          fontOptions.scrollWidth - fontOptions.clientWidth,
          fontOptions.scrollLeft + event.deltaY
        ));
        if (nextScrollLeft !== fontOptions.scrollLeft) {
          event.preventDefault();
          fontOptions.scrollLeft = nextScrollLeft;
        }
      }, { passive: false });
      fontOptions.dataset.wheelBound = "true";
    }
    fontOptions.innerHTML = options.map(font => `
      <button class="font-choice ${font.family === selected ? "active" : ""}" data-font="${esc(font.family)}" aria-label="Chọn font ${esc(font.name)}" style="font-family:'${esc(font.family)}',sans-serif">
        <span class="font-preview-sample" aria-hidden="true">Aa Việt</span>
        <span class="font-choice-name">${esc(font.name)}</span>
        ${font.id ? `<span class="remove-font" data-delete-font="${esc(font.id)}" title="Xóa font" aria-label="Xóa font ${esc(font.name)}">×</span>` : ""}
      </button>`).join("");
    fontOptions.scrollLeft = previousScrollLeft;
    const activeFont = fontOptions.querySelector(".font-choice.active");
    if (activeFont) {
      const optionsBounds = fontOptions.getBoundingClientRect();
      const activeBounds = activeFont.getBoundingClientRect();
      if (activeBounds.left < optionsBounds.left) fontOptions.scrollLeft += activeBounds.left - optionsBounds.left;
      else if (activeBounds.right > optionsBounds.right) fontOptions.scrollLeft += activeBounds.right - optionsBounds.right;
    }
    $$(".font-choice").forEach(button => button.addEventListener("click", event => {
      const remove = event.target.closest("[data-delete-font]");
      if (remove) {
        event.stopPropagation();
        deleteFont(remove.dataset.deleteFont);
        return;
      }
      const variant = currentVariant();
      if (state.textTarget === "main") variant.fontMain = button.dataset.font;
      else variant.fontSub = button.dataset.font;
      rememberHistory();
      renderAll();
      scheduleSave();
    }));
    $("#customFontList").innerHTML = state.fonts.length
      ? state.fonts.map(font => `<button class="saved-font" data-use-font="${esc(font.family)}" style="font-family:'${esc(font.family)}',sans-serif">${esc(font.name)}<span class="remove-asset" data-delete-font="${esc(font.id)}" title="Xóa font">×</span></button>`).join("")
      : `<div class="empty-library">Font riêng đã tải sẽ hiện ở đây.</div>`;
    $$(".saved-font").forEach(button => {
      button.addEventListener("click", event => {
        const remove = event.target.closest("[data-delete-font]");
        if (remove) { event.stopPropagation(); deleteFont(remove.dataset.deleteFont); return; }
        const variant = currentVariant();
        if (state.textTarget === "main") variant.fontMain = button.dataset.useFont;
        else variant.fontSub = button.dataset.useFont;
        rememberHistory(); renderAll(); scheduleSave();
      });
    });
  }
  function renderAssetLibrary() {
    const searchTerm = $("#frameSearchInput").value.trim().toLocaleLowerCase("vi-VN");
    const shapeFilter = $("#frameShapeFilter").value || "all";
    const contentFilter = $("#frameContentFilter").value || "all";
    const familyFilter = $("#frameColorFamilyFilter").value || "all";
    const backgroundFilter = $("#frameBgFilter").value || "all";
    const borderFilter = $("#frameBorderFilter").value || "all";
    if (!$("#frameShapeFilter").dataset.ready) {
      $("#frameShapeFilter").innerHTML = `<option value="all">Tất cả hình dáng</option>${FRAME_SHAPES.map(shape => `<option value="${shape.id}">${shape.name}</option>`).join("")}`;
      $("#frameContentFilter").innerHTML = `<option value="all">Tất cả nội dung</option>${FRAME_CONTENTS.map(content => `<option value="${content.id}">${content.name}</option>`).join("")}`;
      $("#frameColorFamilyFilter").innerHTML = `<option value="all">Tất cả nhóm màu</option>${FRAME_COLOR_FAMILIES.map(family => `<option value="${family.id}">${family.name}</option>`).join("")}`;
      const backgrounds = [
        ...CLASSIC_FRAME_PALETTES.map(palette => ({ id: palette.bgId, name: palette.name, hex: palette.bg })),
        ...FRAME_BACKGROUNDS
      ];
      const borders = [
        ...CLASSIC_FRAME_PALETTES.map(palette => ({ id: palette.borderId, name: palette.name, hex: palette.accent })),
        ...FRAME_BORDER_COLORS.map(color => ({ id: color.id, name: color.name, hex: color.hex }))
      ];
      $("#frameBgFilter").innerHTML = `<option value="all">Tất cả tông nền</option>${backgrounds.map(color => `<option value="${color.id}">${color.name} · ${color.hex}</option>`).join("")}`;
      $("#frameBorderFilter").innerHTML = `<option value="all">Tất cả màu viền</option>${borders.map(color => `<option value="${color.id}">${color.name} · ${color.hex}</option>`).join("")}`;
      $("#frameShapeFilter").dataset.ready = "true";
    }
    const matchesSearch = asset => {
      if (!searchTerm) return true;
      const shape = FRAME_SHAPES.find(item => item.id === asset.shapeId);
      const content = FRAME_CONTENTS.find(item => item.id === asset.contentId);
      const searchableText = [
        asset.name,
        asset.palette && asset.palette.name,
        asset.palette && asset.palette.bg,
        asset.palette && asset.palette.accent,
        shape && shape.name,
        content && content.name
      ].filter(Boolean).join(" ").toLocaleLowerCase("vi-VN");
      return searchableText.includes(searchTerm);
    };
    const presets = getManagedFramePresets();
    const builtIns = presets.filter(asset =>
      matchesSearch(asset) &&
      (shapeFilter === "all" || asset.shapeId === shapeFilter) &&
      (contentFilter === "all" || asset.contentId === contentFilter) &&
      (familyFilter === "all" || asset.palette.familyId === familyFilter) &&
      (backgroundFilter === "all" || asset.palette.bgId === backgroundFilter) &&
      (borderFilter === "all" || asset.palette.borderId === borderFilter)
    );
    const allFrames = [...builtIns, ...state.frames.filter(matchesSearch)];
    const total = presets.length + state.frames.length;
    const filtering = Boolean(searchTerm) || shapeFilter !== "all" || contentFilter !== "all" || familyFilter !== "all" || backgroundFilter !== "all" || borderFilter !== "all";
    $("#frameCount").textContent = filtering ? `${allFrames.length} / ${total} khung` : `${total} khung`;
    const variant = currentVariant();
    const activeShape = variant.frameShape || FRAME_SHAPES[(variant.frameStyle || 0) % FRAME_SHAPES.length].id;
    const activePalette = variant.framePalette && variant.framePalette.id;
    const signature = JSON.stringify([
      searchTerm, shapeFilter, contentFilter, familyFilter, backgroundFilter, borderFilter, state.active,
      presets,
      state.frameAsset && state.frameAsset.id, state.frames.map(asset => asset.id),
      variant.frameAssetId, Boolean(variant.frameSvg), activeShape, activePalette, variant.frameStyle
    ]);
    if (signature !== frameLibrarySignature) {
      $("#frameLibrary").innerHTML = allFrames.map(asset => {
        const image = asset.data
          ? `<img src="${esc(asset.data)}" alt="">`
          : `<svg viewBox="0 0 1000 430"><rect width="1000" height="430" fill="#FFFFFF"/>${frameArtwork(asset.style, asset.palette, 430, asset.shapeId)}</svg>`;
        const active = asset.builtin
          ? !variant.frameAssetId && !variant.frameSvg && activeShape === asset.shapeId && activePalette === asset.palette.id
          : (state.frameAsset && state.frameAsset.id === asset.id) || variant.frameAssetId === asset.id;
        const colorPair = asset.builtin
          ? `<span class="asset-color-pair"><span><i style="background:${asset.palette.bg}"></i>Tông gợi ý</span><span><i style="background:${asset.palette.accent}"></i>Viền</span></span>`
          : "";
        return `<button class="asset-card ${active ? "active" : ""}" data-frame="${esc(asset.id)}" aria-pressed="${active}" title="${esc(asset.name)}"><span class="asset-preview">${image}</span><span class="asset-name">${esc(asset.name)}</span>${colorPair}${asset.builtin ? "" : `<span class="remove-asset" data-remove-frame="${esc(asset.id)}" title="Xóa khung">×</span>`}</button>`;
      }).join("") || `<div class="empty-library">Không tìm thấy mẫu phù hợp. Hãy nới bộ lọc để xem thêm khung.</div>`;
      $$(".asset-card", $("#frameLibrary")).forEach(button => button.addEventListener("click", event => {
        const remove = event.target.closest("[data-remove-frame]");
        if (remove) { event.stopPropagation(); deleteFrame(remove.dataset.removeFrame); return; }
        const asset = allFrames.find(item => item.id === button.dataset.frame);
        const variant = currentVariant();
        state.frameAsset = asset.builtin ? null : asset;
        variant.frameAssetId = state.frameAsset ? state.frameAsset.id : null;
        variant.frameSvg = null;
        variant.framePalette = asset.builtin ? { ...asset.palette } : null;
        if (asset.builtin) {
          variant.frameStyle = asset.style;
          variant.frameShape = asset.shapeId;
          variant.frameContentId = asset.contentId;
          variant.palette = { ...variant.palette, ...asset.palette };
          variant.colorMain = asset.palette.familyId === "dark" ? "#3E403C" : asset.palette.ink;
          variant.colorSub = asset.palette.familyId === "dark" ? "#697268" : asset.palette.leaf;
        }
        rememberHistory(); renderAll(); scheduleSave();
        toast(`Đã áp dụng ${asset.name}.`);
      }));
      frameLibrarySignature = signature;
    }
    $("#templateCount").textContent = `${state.templates.length} mẫu`;
    $("#templateLibrary").innerHTML = state.templates.length ? state.templates.map(asset => `
      <button class="asset-card ${state.uploadedBannerId === asset.id ? "active" : ""}" data-template="${esc(asset.id)}">
        <span class="asset-preview"><img src="${esc(asset.data)}" alt=""></span><span class="asset-name">${esc(asset.name)}</span>
        <span class="remove-asset" data-remove-template="${esc(asset.id)}" title="Xóa mẫu">×</span>
      </button>`).join("") : `<div class="empty-library">Mẫu của tiệm sẽ xuất hiện ở đây.</div>`;
    $$(".asset-card", $("#templateLibrary")).forEach(button => button.addEventListener("click", async event => {
      const remove = event.target.closest("[data-remove-template]");
      if (remove) { event.stopPropagation(); deleteTemplate(remove.dataset.removeTemplate); return; }
      const asset = state.templates.find(item => item.id === button.dataset.template);
      if (!asset) return;
      try {
        await selectUploadedBanner(asset);
        rememberHistory(); renderAll(); scheduleSave();
        toast(`Đã đưa ${asset.name} vào mẫu xem trước thứ tư.`);
      } catch (error) {
        toast(`Không thể nhận diện chủ thể trong mẫu: ${error.message}`, true);
      }
    }));
    $("#cdrCount").textContent = `${state.cdrFiles.length} tệp`;
    $("#cdrLibrary").innerHTML = state.cdrFiles.length ? state.cdrFiles.map(asset => `
      <div class="cdr-file">
        <span class="cdr-file-icon">CDR</span>
        <span class="cdr-file-name" title="${esc(asset.name)}"><b>${esc(asset.name)}</b><small>${formatFileSize(asset.size)} · Tệp gốc</small></span>
        <button type="button" class="cdr-download" data-download-cdr="${esc(asset.id)}">Tải xuống</button>
        <button type="button" class="cdr-remove" data-remove-cdr="${esc(asset.id)}" aria-label="Xóa ${esc(asset.name)}" title="Xóa tệp">×</button>
      </div>`).join("") : `<div class="empty-library">Tệp CDR đã tải lên sẽ xuất hiện ở đây.</div>`;
    $$("[data-download-cdr]", $("#cdrLibrary")).forEach(button => button.addEventListener("click", () => {
      downloadCdr(button.dataset.downloadCdr);
    }));
    $$("[data-remove-cdr]", $("#cdrLibrary")).forEach(button => button.addEventListener("click", () => {
      deleteCdr(button.dataset.removeCdr);
    }));
  }
  function renderAll() {
    renderPreviews();
    renderStage();
    updateControls();
    renderFonts();
    renderAssetLibrary();
    $("#logoToggle").checked = state.logoVisible;
    $("#exportLogoToggle").checked = state.exportLogo;
    $("#templateToggle").checked = state.templateVisible;
  }
  function setActive(index) {
    state.active = clamp(index, 0, state.variants.length - 1, 0);
    state.textTarget = "main";
    rememberHistory();
    renderAll();
    scheduleSave();
  }
  function createVariants(showToast = true) {
    state.main = $("#mainTextInput").value.trim();
    state.subtitle = $("#subTextInput").value.trim();
    state.width = clamp($("#widthInput").value, 5, 300, 35);
    state.height = clamp($("#heightInput").value, 5, 300, 15);
    $("#widthInput").value = state.width;
    $("#heightInput").value = state.height;
    const solemn = isSolemnText();
    const previousUploadedVariant = state.variants[3];
    state.variants = builtInVariants(solemn);
    const uploadedBanner = state.templates.find(asset => asset.id === state.uploadedBannerId);
    if (uploadedBanner) {
      const baseVariant = previousUploadedVariant && previousUploadedVariant.uploadedBannerId === uploadedBanner.id
        ? previousUploadedVariant
        : state.variants[3];
      state.variants[3] = uploadedBannerVariant(uploadedBanner, baseVariant);
    }
    state.active = 0;
    state.textTarget = "main";
    rememberHistory();
    renderAll();
    scheduleSave();
    if (showToast) toast(uploadedBanner
      ? "Đã tạo 3 mẫu mới; banner tải lên vẫn ở ô thứ tư."
      : solemn ? "Đã tạo 4 mẫu với tông trang trọng." : "Đã tạo 4 mẫu banner.");
  }
  function updateDimensions() {
    state.width = clamp($("#widthInput").value, 5, 300, state.width);
    state.height = clamp($("#heightInput").value, 5, 300, state.height);
    $("#widthInput").value = state.width;
    $("#heightInput").value = state.height;
    createVariants();
  }
  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  async function uploadCdrFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".cdr")) throw new Error("Hãy chọn tệp có đuôi .cdr.");
    const maxBytes = 50 * 1024 * 1024;
    if (file.size > maxBytes) throw new Error("Tệp CDR quá lớn. Giới hạn là 50 MB.");
    const asset = {
      id: `cdr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      kind: "cdr",
      size: file.size,
      mimeType: file.type || "application/octet-stream",
      blob: file.slice(0, file.size, file.type || "application/octet-stream")
    };
    try {
      await putAsset(asset);
    } catch (error) {
      if (error.name === "QuotaExceededError") throw new Error("Bộ nhớ trình duyệt không đủ để lưu tệp này. Hãy giải phóng dung lượng rồi thử lại.");
      throw error;
    }
    state.cdrFiles.push(asset);
    renderAssetLibrary();
    toast(`Đã lưu tệp CDR gốc “${file.name}” trên trình duyệt.`);
  }
  function downloadCdr(id) {
    const asset = state.cdrFiles.find(item => item.id === id);
    if (!asset || !(asset.blob instanceof Blob)) {
      toast("Không tìm thấy dữ liệu CDR gốc. Hãy tải tệp lên lại.", true);
      return;
    }
    triggerDownload(asset.blob, asset.name);
    toast(`Đã tải xuống ${asset.name}.`);
  }
  async function deleteCdr(id) {
    await removeAsset(id);
    state.cdrFiles = state.cdrFiles.filter(item => item.id !== id);
    renderAssetLibrary();
    toast("Đã xóa tệp CDR khỏi thư viện trên trình duyệt.");
  }
  async function saveFile(blob, filename, mimeType) {
    if ("showSaveFilePicker" in window && window.isSecureContext) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: filename,
          startIn: "desktop",
          types: [{
            description: mimeType === "image/svg+xml" ? "Tệp SVG" : "Ảnh PNG",
            accept: { [mimeType]: [mimeType === "image/svg+xml" ? ".svg" : ".png"] }
          }]
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        toast(`Đã lưu ${filename}.`);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
        console.warn("Không thể chọn thư mục lưu:", error);
      }
    }
    triggerDownload(blob, filename);
    toast(`Đã tải ${filename} về máy.`);
  }
  function filenameFor(index, extension) {
    const clean = state.main.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "banner";
    return `quysonfl-${clean}-mau-${String(index + 1).padStart(2, "0")}.${extension}`;
  }
  function svgBlob(index = state.active) {
    const markup = renderSvg(state.variants[index] || currentVariant());
    return new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${markup}`], { type: "image/svg+xml;charset=utf-8" });
  }
  function selectedPrintPaper() {
    const paperChoice = $("#printPaperSelect").value;
    if (paperChoice === "custom") {
      return {
        name: "khổ tùy chọn",
        width: Number($("#customPaperWidth").value),
        height: Number($("#customPaperHeight").value)
      };
    }
    return {
      "roll-21x90": { name: "cuộn giấy", width: 21, height: 90 },
      a4: { name: "khổ A4", width: 21, height: 29.7 },
      a3: { name: "khổ A3", width: 29.7, height: 42 }
    }[paperChoice] || null;
  }
  function initializeCustomPaperSize() {
    $("#customPaperWidth").value = state.width;
    $("#customPaperHeight").value = state.height;
    customPaperInitialized = true;
  }
  function printPaperError() {
    const paper = selectedPrintPaper();
    if (!paper || !Number.isFinite(paper.width) || !Number.isFinite(paper.height)
      || paper.width <= 0 || paper.height <= 0 || paper.width > 1000 || paper.height > 1000) {
      return "Nhập chiều rộng và chiều dài giấy hợp lệ, từ 0,1 đến 1.000 cm.";
    }
    const tolerance = 0.000001;
    const fits = (width, height) =>
      width <= paper.width + tolerance && height <= paper.height + tolerance;
    if (fits(state.width, state.height) || fits(state.height, state.width)) return "";
    const formatCm = value => value.toLocaleString("vi-VN", { maximumFractionDigits: 2 });
    return `Mẫu ${formatCm(state.width)} × ${formatCm(state.height)} cm không vừa ${paper.name} ${formatCm(paper.width)} × ${formatCm(paper.height)} cm, kể cả khi xoay bố cục. Hãy chọn khổ giấy lớn hơn.`;
  }
  function updatePrintPaperControls() {
    const isCustom = $("#printPaperSelect").value === "custom";
    const paper = selectedPrintPaper();
    $("#customPaperSize").hidden = !isCustom;
    const error = printPaperError();
    const status = $("#printPaperStatus");
    const formatCm = value => Number(value).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
    if (error) {
      status.textContent = error;
    } else {
      const tolerance = 0.000001;
      const needsRotation = state.width > paper.width + tolerance || state.height > paper.height + tolerance;
      status.textContent = needsRotation
        ? `Mẫu vừa nếu xoay bố cục 90° khi in. File vẫn giữ nguyên ${formatCm(state.width)} × ${formatCm(state.height)} cm; in ở tỉ lệ 100%.`
        : `Mẫu vừa khổ giấy. File vẫn giữ nguyên ${formatCm(state.width)} × ${formatCm(state.height)} cm; in ở tỉ lệ 100%.`;
    }
    status.classList.toggle("error", Boolean(error));
    $$(".export-option").forEach(button => { button.disabled = Boolean(error); });
    return error;
  }
  async function exportDesign(type, index = state.active) {
    const paperError = printPaperError();
    if (paperError) {
      toast(paperError, true);
      return;
    }
    if (type === "svg") {
      await saveFile(svgBlob(index), filenameFor(index, "svg"), "image/svg+xml");
      return;
    }
    const pixelsWide = Math.round(state.width / 2.54 * 300);
    const pixelsHigh = Math.round(state.height / 2.54 * 300);
    if (pixelsWide > 32767 || pixelsHigh > 32767 || pixelsWide * pixelsHigh > 260000000) {
      toast("PNG quá lớn cho trình duyệt. Hãy tải SVG để in đúng kích thước.", true);
      return;
    }
    const svgUrl = URL.createObjectURL(svgBlob(index));
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
      const context = canvas.getContext("2d");
      if (!context) { URL.revokeObjectURL(svgUrl); toast("Không thể tạo ảnh PNG.", true); return; }
      context.drawImage(image, 0, 0, pixelsWide, pixelsHigh);
      canvas.toBlob(async blob => {
        URL.revokeObjectURL(svgUrl);
        if (!blob) { toast("Không thể kết xuất ảnh PNG.", true); return; }
        try {
          const dpiBlob = await withPngDpi(blob, 300);
          await saveFile(dpiBlob, filenameFor(index, "png"), "image/png");
        } catch (error) { toast(`Lỗi tạo PNG: ${error.message}`, true); }
      }, "image/png");
    };
    image.onerror = () => { URL.revokeObjectURL(svgUrl); toast("Không thể dựng ảnh. Hãy thử tải SVG.", true); };
    image.src = svgUrl;
  }
  async function withPngDpi(blob, dpi) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    if (bytes.length < 33 || String.fromCharCode(...bytes.slice(12, 16)) !== "IHDR") return blob;
    const density = Math.round(dpi / 0.0254);
    const data = new Uint8Array(9);
    for (let i = 0; i < 4; i++) {
      data[i] = density >>> (24 - i * 8) & 255;
      data[i + 4] = data[i];
    }
    data[8] = 1;
    const type = new TextEncoder().encode("pHYs");
    const crcSource = new Uint8Array(13);
    crcSource.set(type);
    crcSource.set(data, 4);
    let crc = 0xffffffff;
    for (const byte of crcSource) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
    crc = (crc ^ 0xffffffff) >>> 0;
    const chunk = new Uint8Array(21);
    chunk.set([0, 0, 0, 9], 0);
    chunk.set(type, 4);
    chunk.set(data, 8);
    chunk[17] = crc >>> 24;
    chunk[18] = crc >>> 16 & 255;
    chunk[19] = crc >>> 8 & 255;
    chunk[20] = crc & 255;
    const output = new Uint8Array(bytes.length + chunk.length);
    output.set(bytes.slice(0, 33));
    output.set(chunk, 33);
    output.set(bytes.slice(33), 54);
    return new Blob([output], { type: "image/png" });
  }
  async function uploadImageAsset(file, kind) {
    if (!file) return;
    const maxBytes = kind === "font" ? 12 * 1024 * 1024 : 8 * 1024 * 1024;
    if (file.size > maxBytes) throw new Error(`Tệp quá lớn. Giới hạn là ${Math.round(maxBytes / 1024 / 1024)} MB.`);
    const filename = file.name.toLowerCase();
    let data;
    let svg = null;
    if (file.type === "image/svg+xml" || filename.endsWith(".svg")) {
      svg = sanitizeSvg(await file.text());
      data = svgData(svg);
    } else {
      const validImage = ["image/png", "image/jpeg"].includes(file.type) || /\.(png|jpe?g)$/.test(filename);
      if (!validImage) throw new Error("Vui lòng chọn tệp SVG, PNG hoặc JPG.");
      data = await readAsDataUrl(file);
    }
    const asset = { id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name: file.name, kind, data, svg };
    if (kind === "template") {
      asset.subject = await detectSubjectOutline(data) || {
        version: 2,
        outline: [],
        strokeContours: []
      };
    }
    await putAsset(asset);
    if (kind === "frame") {
      state.frames.push(asset);
      state.frameAsset = asset;
      currentVariant().frameAssetId = asset.id;
    } else if (kind === "template") {
      state.templates.push(asset);
      await selectUploadedBanner(asset);
    } else if (kind === "logo") {
      state.logos.push(asset);
      state.logoAsset = asset;
    }
    rememberHistory();
    renderAll();
    scheduleSave();
    toast(kind === "template"
      ? `Đã đưa “${file.name}” vào ô xem trước thứ tư.`
      : `Đã thêm ${kind === "frame" ? "khung" : "logo"} “${file.name}”.`);
  }
  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Không thể đọc tệp đã chọn."));
      reader.readAsDataURL(file);
    });
  }
  async function saveSvgFrame() {
    const source = $("#svgCodeInput").value.trim();
    if (!source) { toast("Dán mã SVG khung viền vào ô trước.", true); return; }
    const svg = sanitizeSvg(source);
    const asset = {
      id: `frame-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: `Khung SVG ${state.frames.length + 1}`,
      kind: "frame",
      data: svgData(svg),
      svg
    };
    await putAsset(asset);
    state.frames.push(asset);
    state.frameAsset = asset;
    currentVariant().frameAssetId = asset.id;
    $("#svgCodeInput").value = "";
    rememberHistory();
    renderAll();
    scheduleSave();
    toast("Đã lưu và áp dụng khung SVG.");
  }
  async function deleteFrame(id) {
    await removeAsset(id);
    state.frames = state.frames.filter(item => item.id !== id);
    if (state.frameAsset && state.frameAsset.id === id) state.frameAsset = null;
    state.variants.forEach(variant => { if (variant.frameAssetId === id) variant.frameAssetId = null; });
    rememberHistory(); renderAll(); scheduleSave(); toast("Đã xóa khung khỏi thư viện.");
  }
  async function deleteTemplate(id) {
    await removeAsset(id);
    state.templates = state.templates.filter(item => item.id !== id);
    if (state.uploadedBannerId === id) {
      state.uploadedBannerId = null;
      state.variants[3] = builtInVariants(isSolemnText())[3];
      if (state.active === 3) state.active = 0;
    }
    if (state.templateAsset && state.templateAsset.id === id) state.templateAsset = null;
    state.variants.forEach(variant => { if (variant.templateAssetId === id) variant.templateAssetId = null; });
    rememberHistory(); renderAll(); scheduleSave(); toast("Đã xóa mẫu nền khỏi thư viện.");
  }
  function populatePresetManager() {
    $("#adminFrameCategory").innerHTML = FRAME_CONTENTS.map(item => `<option value="${item.id}">${item.name}</option>`).join("");
    $("#contributionCategory").innerHTML = `<option value="general">Dùng cho mọi dịp</option>${FRAME_CONTENTS.filter(item => item.id !== "general").map(item => `<option value="${item.id}">${item.name}</option>`).join("")}`;
    $("#adminFrameShape").innerHTML = FRAME_SHAPES.map(item => `<option value="${item.id}">${item.name}</option>`).join("");
    renderAdminFrameManager();
  }
  function renderAdminFrameManager() {
    const presets = getManagedFramePresets();
    const select = $("#adminFrameSelect");
    const selectedId = select.value;
    select.innerHTML = `<option value="">Tạo mẫu mới…</option>${presets.map(item => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join("")}`;
    if (presets.some(item => item.id === selectedId)) select.value = selectedId;
    const preset = presets.find(item => item.id === select.value);
    if (preset) {
      $("#adminFrameName").value = preset.name;
      $("#adminFrameCategory").value = preset.contentId || "general";
      $("#adminFrameShape").value = preset.shapeId;
      $("#adminFrameBg").value = preset.palette.bg;
      $("#adminFrameBorder").value = preset.palette.accent;
      $("#adminFrameInk").value = preset.palette.ink || "#654c30";
    } else {
      $("#adminFrameName").value = "";
      $("#adminFrameCategory").value = "general";
      $("#adminFrameShape").value = "rectangle";
      $("#adminFrameBg").value = "#fffdf7";
      $("#adminFrameBorder").value = "#b88a45";
      $("#adminFrameInk").value = "#654c30";
    }
    const pending = state.contributions || [];
    $("#pendingContributionList").innerHTML = pending.length
      ? `<h4>Mẫu đóng góp đang chờ · ${pending.length}</h4>${pending.map(item => `
        <article class="pending-contribution">
          <img src="${esc(item.data)}" alt="">
          <div><b>${esc(item.name)}</b><small>${esc(item.categoryName || "Chưa phân loại")} · ${esc(item.description || "Không có mô tả")}</small></div>
          <div class="pending-contribution-actions">
            <button type="button" class="button button-secondary" data-approve-contribution="${esc(item.id)}">Duyệt</button>
            <button type="button" class="button button-danger" data-reject-contribution="${esc(item.id)}">Từ chối</button>
          </div>
        </article>`).join("")}`
      : `<p class="frame-library-hint">Chưa có mẫu đóng góp đang chờ duyệt trên trình duyệt này.</p>`;
    $$("[data-approve-contribution]", $("#pendingContributionList")).forEach(button =>
      button.addEventListener("click", () => approveContribution(button.dataset.approveContribution)));
    $$("[data-reject-contribution]", $("#pendingContributionList")).forEach(button =>
      button.addEventListener("click", () => rejectContribution(button.dataset.rejectContribution)));
    updateContributionNotice();
  }
  function updateContributionNotice() {
    const count = (state.contributions || []).length;
    $("#contributionNotice").hidden = count === 0;
    $("#contributionNoticeText").textContent = count
      ? `Có ${count} mẫu đóng góp đang chờ duyệt trên trình duyệt này.`
      : "";
  }
  function openAdminGate() {
    const hasCredential = Boolean(localStorage.getItem(ADMIN_CREDENTIAL_KEY));
    adminSetupMode = !hasCredential;
    $("#adminGateTitle").textContent = adminSetupMode ? "Tạo mật khẩu quản trị" : "Nhập mật khẩu quản trị";
    $("#adminGateDescription").textContent = adminSetupMode
      ? "Tạo mật khẩu riêng cho giao diện quản trị. Mật khẩu chỉ lưu dưới dạng mã băm trên thiết bị này; đây không phải bảo mật máy chủ."
      : "Mật khẩu chỉ khóa giao diện trên trình duyệt này, không bảo vệ dữ liệu khỏi người biết dùng công cụ lập trình.";
    $("#adminConfirmRow").hidden = !adminSetupMode;
    $("#adminPasswordInput").value = "";
    $("#adminPasswordConfirm").value = "";
    $("#adminGateStatus").textContent = "";
    $("#adminGateModal").hidden = false;
    $("#adminPasswordInput").focus();
  }
  async function hashAdminPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) throw new Error("Trình duyệt không hỗ trợ mã hóa mật khẩu an toàn trên kết nối này. Hãy dùng localhost hoặc HTTPS.");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt,
      iterations: 150000,
      hash: "SHA-256"
    }, key, 256);
    return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
  }
  async function unlockAdmin(password) {
    if (adminSetupMode) {
      const confirmation = $("#adminPasswordConfirm").value;
      if (password.length < 6) throw new Error("Mật khẩu cần có ít nhất 6 ký tự.");
      if (password !== confirmation) throw new Error("Hai lần nhập mật khẩu chưa khớp.");
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const hash = await hashAdminPassword(password, salt);
      localStorage.setItem(ADMIN_CREDENTIAL_KEY, JSON.stringify({
        salt: Array.from(salt, byte => byte.toString(16).padStart(2, "0")).join(""),
        hash
      }));
    } else {
      let credential;
      try { credential = JSON.parse(localStorage.getItem(ADMIN_CREDENTIAL_KEY) || "null"); }
      catch (error) { throw new Error("Thông tin mật khẩu lưu trên trình duyệt bị lỗi. Hãy xóa dữ liệu trang web để thiết lập lại."); }
      if (!credential || !/^[\da-f]{32}$/i.test(credential.salt || "") || !/^[\da-f]{64}$/i.test(credential.hash || "")) {
        throw new Error("Thông tin mật khẩu không hợp lệ. Hãy xóa dữ liệu trang web để thiết lập lại.");
      }
      const salt = new Uint8Array(credential.salt.match(/.{2}/g).map(value => parseInt(value, 16)));
      if (await hashAdminPassword(password, salt) !== credential.hash) throw new Error("Mật khẩu không chính xác.");
    }
    adminUnlocked = true;
    $("#adminGateModal").hidden = true;
    $("#frameAdminPanel").hidden = false;
    $("#manageFramePresetsButton").textContent = "Đóng quản lý mẫu";
    renderAdminFrameManager();
  }
  function saveManagedPreset() {
    const presets = getManagedFramePresets();
    const id = $("#adminFrameSelect").value;
    const current = presets.find(item => item.id === id);
    const shapeId = $("#adminFrameShape").value;
    const shape = FRAME_SHAPES.find(item => item.id === shapeId);
    if (!shape) throw new Error("Hãy chọn kiểu khung hợp lệ.");
    const name = $("#adminFrameName").value.trim();
    if (!name) throw new Error("Hãy nhập tên mẫu.");
    const palette = {
      ...(current ? current.palette : CLASSIC_FRAME_PALETTES[0]),
      id: current && current.palette.id || `local-${Date.now()}`,
      name: current && current.palette.name || "Màu tùy chỉnh",
      bg: $("#adminFrameBg").value,
      accent: $("#adminFrameBorder").value,
      leaf: current && current.palette.leaf || "#74846b",
      ink: $("#adminFrameInk").value,
      familyId: current && current.palette.familyId || "soft",
      bgId: current && current.palette.bgId || "local",
      borderId: current && current.palette.borderId || "local"
    };
    const updated = {
      id: current ? current.id : `custom-preset-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      shapeId,
      contentId: $("#adminFrameCategory").value,
      style: current ? current.style : Math.floor(Math.random() * 20),
      palette,
      builtin: true
    };
    if (current) presets[presets.indexOf(current)] = updated;
    else presets.unshift(updated);
    managedFramePresets = presets;
    if (!saveManagedFramePresets()) return;
    frameLibrarySignature = "";
    populatePresetManager();
    $("#adminFrameSelect").value = updated.id;
    renderAdminFrameManager();
    renderAssetLibrary();
    toast(current ? "Đã lưu thay đổi mẫu." : "Đã tạo mẫu mới.");
  }
  function deleteManagedPreset() {
    const presets = getManagedFramePresets();
    const id = $("#adminFrameSelect").value;
    const preset = presets.find(item => item.id === id);
    if (!preset) return;
    if (!window.confirm(`Xóa mẫu “${preset.name}” khỏi thư viện trên trình duyệt này?`)) return;
    managedFramePresets = presets.filter(item => item.id !== id);
    if (!saveManagedFramePresets()) return;
    frameLibrarySignature = "";
    populatePresetManager();
    renderAssetLibrary();
    toast("Đã xóa mẫu khỏi thư viện trên trình duyệt.");
  }
  async function createContribution(event) {
    event.preventDefault();
    const file = $("#contributionFile").files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) throw new Error("Tệp mẫu cần nhỏ hơn 8 MB.");
    const filename = file.name.toLowerCase();
    const isSvg = file.type === "image/svg+xml" || filename.endsWith(".svg");
    const isRaster = ["image/png", "image/jpeg"].includes(file.type) || /\.(png|jpe?g)$/.test(filename);
    if (!isSvg && !isRaster) throw new Error("Tệp đóng góp cần là SVG, PNG hoặc JPG.");
    const svg = isSvg ? sanitizeSvg(await file.text()) : null;
    const data = svg ? svgData(svg) : await readAsDataUrl(file);
    const category = FRAME_CONTENTS.find(item => item.id === $("#contributionCategory").value);
    const item = {
      id: `contribution-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: $("#contributionName").value.trim(),
      kind: "contribution",
      data,
      svg,
      categoryId: category ? category.id : "general",
      categoryName: category ? category.name : "Dùng cho mọi dịp",
      description: $("#contributionDescription").value.trim(),
      createdAt: new Date().toISOString()
    };
    await putAsset(item);
    state.contributions.push(item);
    renderAdminFrameManager();
    $("#contributionStatus").textContent = "Đã lưu mẫu đóng góp trên trình duyệt này. Để báo admin, mở email và gửi thư; mẫu không đồng bộ giữa người dùng.";
    const subject = encodeURIComponent(`Mẫu đóng góp mới: ${item.name}`);
    const body = encodeURIComponent("Chào đại ca! có thích khách vừa đóng góp mẫu mới. đại ca vui lòng vào web xác nhận.\n\nTên mẫu: " + item.name + "\n\nWeb đang chạy ở chế độ tĩnh nên mẫu không tự đồng bộ hoặc đính kèm. Vui lòng đính kèm tệp mẫu gốc vào email này.");
    const mailLink = $("#contributionMailLink");
    mailLink.href = `mailto:sonpro200@gmail.com?subject=${subject}&body=${body}`;
    mailLink.hidden = false;
    event.target.reset();
    toast("Đã lưu mẫu đóng góp trên trình duyệt này.");
  }
  async function approveContribution(id) {
    const item = state.contributions.find(asset => asset.id === id);
    if (!item) return;
    const frame = {
      ...item,
      kind: "frame",
      contentId: item.categoryId || "general",
      shapeId: "rectangle",
      builtin: false
    };
    await putAsset(frame);
    state.contributions = state.contributions.filter(asset => asset.id !== id);
    state.frames.push(frame);
    frameLibrarySignature = "";
    renderAdminFrameManager();
    renderAssetLibrary();
    toast("Đã duyệt mẫu và thêm vào khung viền của trình duyệt này.");
  }
  async function rejectContribution(id) {
    const item = state.contributions.find(asset => asset.id === id);
    if (!item) return;
    await removeAsset(id);
    state.contributions = state.contributions.filter(asset => asset.id !== id);
    renderAdminFrameManager();
    toast("Đã từ chối và xóa mẫu đóng góp khỏi trình duyệt.");
  }
  async function uploadFont(file) {
    if (!file) return;
    const extension = file.name.split(".").pop().toLowerCase();
    if (!["ttf", "otf", "woff", "woff2"].includes(extension)) throw new Error("Font cần có định dạng TTF, OTF, WOFF hoặc WOFF2.");
    if (file.size > 12 * 1024 * 1024) throw new Error("Tệp font cần nhỏ hơn 12 MB.");
    const data = await readAsDataUrl(file);
    const name = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 40);
    const font = new FontFace(name, `url("${data}")`);
    await font.load();
    document.fonts.add(font);
    const asset = { id: `font-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, family: name, data, kind: "font" };
    await putAsset(asset);
    state.fonts.push(asset);
    renderFonts();
    toast(`Đã nạp font “${name}”.`);
  }
  async function deleteFont(id) {
    const fontAsset = state.fonts.find(item => item.id === id);
    await removeAsset(id);
    state.fonts = state.fonts.filter(item => item.id !== id);
    if (fontAsset) {
      const loaded = document.fonts.get(fontAsset.family);
      if (loaded) document.fonts.delete(loaded);
      state.variants.forEach(variant => {
        if (variant.fontMain === fontAsset.family) variant.fontMain = "Playfair Display";
        if (variant.fontSub === fontAsset.family) variant.fontSub = "Be Vietnam Pro";
      });
    }
    rememberHistory(); renderAll(); scheduleSave(); toast("Đã xóa font khỏi thư viện.");
  }
  function parseModelJson(text) {
    const cleaned = text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
    return JSON.parse(cleaned);
  }
  async function requestGeminiJson(prompt, maxOutputTokens = 1800) {
    const key = $("#apiKeyInput").value.trim();
    if (!key) throw new Error("Hãy nhập khóa API Gemini trước khi dùng công cụ AI.");
    if ($("#rememberKey").checked) localStorage.setItem("quysonfl:gemini-key", key);
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: .35, maxOutputTokens }
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error && result.error.message ? result.error.message : `Lỗi ${response.status} từ Gemini.`);
    const text = result.candidates && result.candidates[0] && result.candidates[0].content.parts.map(part => part.text || "").join("");
    if (!text) throw new Error("Gemini không trả về kết quả.");
    return parseModelJson(text);
  }
  function applyFramePreset(asset) {
    const variant = currentVariant();
    state.frameAsset = asset.builtin ? null : asset;
    variant.frameAssetId = state.frameAsset ? state.frameAsset.id : null;
    variant.frameSvg = null;
    variant.framePalette = asset.builtin ? { ...asset.palette } : null;
    if (asset.builtin) {
      variant.frameStyle = asset.style;
      variant.frameShape = asset.shapeId;
      variant.frameContentId = asset.contentId;
      variant.palette = { ...variant.palette, ...asset.palette };
      variant.colorMain = asset.palette.familyId === "dark" ? "#3E403C" : asset.palette.ink;
      variant.colorSub = asset.palette.familyId === "dark" ? "#697268" : asset.palette.leaf;
    }
    rememberHistory();
    renderAll();
    scheduleSave();
  }
  async function searchWithGemini() {
    const description = $("#aiSearchDescription").value.trim();
    if (!description) throw new Error("Hãy mô tả mẫu cần tìm.");
    const candidates = [
      ...getManagedFramePresets(),
      ...state.frames
    ].map(item => ({
      id: item.id,
      name: item.name,
      shape: (FRAME_SHAPES.find(shape => shape.id === item.shapeId) || {}).name || "Khung tải lên",
      category: (FRAME_CONTENTS.find(content => content.id === item.contentId) || {}).name || "Khung tải lên",
      colors: item.palette ? `${item.palette.bg || ""} ${item.palette.accent || ""} ${item.palette.name || ""}` : "",
      description: item.description || ""
    }));
    const prompt = `Tìm mẫu phù hợp nhất với yêu cầu trong danh sách mẫu cục bộ. Chỉ trả JSON {"id":"mã mẫu hoặc null","confidence":0.0,"reason":"lý do ngắn tiếng Việt"}. Không được tạo mã mới. Nếu không khớp rõ ràng, trả id null và confidence dưới 0.85. Yêu cầu: ${description}\nDanh sách ứng viên: ${JSON.stringify(candidates)}`;
    const button = $("#aiSearchButton");
    button.disabled = true;
    button.textContent = "Đang tìm trong thư viện…";
    $("#aiSearchStatus").textContent = "Đang đối chiếu mô tả với mẫu có sẵn…";
    try {
      const proposal = await requestGeminiJson(prompt, 1200);
      const chosen = candidates.find(item => item.id === proposal.id);
      if (!chosen || !Number.isFinite(Number(proposal.confidence)) || Number(proposal.confidence) < .85) {
        $("#aiSearchStatus").textContent = "Không tìm thấy mẫu khớp đủ rõ; chưa tự áp dụng mẫu nào.";
        return;
      }
      const asset = [...getManagedFramePresets(), ...state.frames].find(item => item.id === chosen.id);
      if (!asset) throw new Error("Mẫu được đề xuất không còn trong thư viện.");
      applyFramePreset(asset);
      $("#aiSearchStatus").textContent = `Đã áp dụng “${asset.name}”. ${String(proposal.reason || "").slice(0, 180)}`;
    } finally {
      button.disabled = false;
      button.textContent = "⌕ Tìm mẫu phù hợp";
    }
  }
  async function drawWithGemini() {
    const description = $("#aiDrawDescription").value.trim();
    if (!description) throw new Error("Hãy mô tả khung viền muốn vẽ.");
    const prompt = `Tạo một khung viền vector SVG gọn, cân đối, chỉ có đường nét trang trí và không có chữ. Banner ${state.width} x ${state.height} cm, viewBox="0 0 1000 430". Bám theo mô tả: ${description}. Trả JSON duy nhất {"name":"tên ngắn tiếng Việt","frameSvg":"<svg ...>...</svg>","colors":{"accent":"#rrggbb","leaf":"#rrggbb"},"advice":"lưu ý ngắn"}. SVG chỉ dùng svg, g, path, rect, circle, ellipse, line, polyline, polygon; không script, ảnh, chữ, liên kết, style hay filter. Ưu tiên khung đối xứng, rõ nét, không hoa văn rối.`;
    const button = $("#aiDrawButton");
    button.disabled = true;
    button.textContent = "Đang vẽ vector…";
    $("#aiDrawStatus").textContent = "Đang yêu cầu Gemini vẽ khung SVG…";
    try {
      const proposal = await requestGeminiJson(prompt, 2500);
      if (typeof proposal.frameSvg !== "string" || !proposal.frameSvg.trim()) throw new Error("Gemini không trả về SVG khung.");
      const svg = sanitizeSvg(proposal.frameSvg);
      const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
      if (!parsed.documentElement.querySelector("path,rect,circle,ellipse,line,polyline,polygon")) {
        throw new Error("SVG không có họa tiết vector hợp lệ.");
      }
      const variant = currentVariant();
      variant.frameSvg = svg;
      variant.frameAssetId = null;
      variant.frameShape = "rectangle";
      variant.name = String(proposal.name || "Khung vector AI").slice(0, 48);
      variant.frameColor = /^#[\da-f]{6}$/i.test(proposal.colors && proposal.colors.accent || "")
        ? proposal.colors.accent
        : variant.frameColor;
      state.frameAsset = null;
      state.customFrameForAI = svg;
      rememberHistory();
      renderAll();
      scheduleSave();
      $("#aiDrawStatus").textContent = `Đã tạo “${variant.name}”. ${String(proposal.advice || "")} Hãy kiểm tra kỹ trước khi in.`;
    } finally {
      button.disabled = false;
      button.textContent = "✦ Vẽ khung vector";
    }
  }
  async function createWithGemini() {
    const key = $("#apiKeyInput").value.trim();
    if (!key) {
      createVariants();
      setAiStatus("Chưa nhập khóa API, nên đã tạo 4 gợi ý sẵn có. Bạn vẫn có thể chọn font và khung riêng.", "success");
      return;
    }
    if ($("#rememberKey").checked) localStorage.setItem("quysonfl:gemini-key", key);
    else localStorage.removeItem("quysonfl:gemini-key");
    const occasion = $("#occasionInput").value.trim() || state.occasion;
    const prompt = `Thiết kế banner cắm hoa Quý Sơn Flower. Kích thước ${state.width}cm dài x ${state.height}cm rộng. Dịp: ${occasion || "chúc mừng"}. Nội dung chính: ${state.main}. Lời chúc phụ: ${state.subtitle}. Trả về duy nhất JSON theo mẫu {"name":"tên phong cách tiếng Việt","colors":{"bg":"#rrggbb","ink":"#rrggbb","accent":"#rrggbb","leaf":"#rrggbb"},"mainFont":"tên font trong Be Vietnam Pro, Lora, Playfair Display, Dancing Script, Great Vibes, Montserrat, Oswald, Charm","subFont":"tên font trong danh sách","frameSvg":"SVG viewBox 0 0 1000 430 chỉ có khung trang trí bằng path, rect, circle, line, ellipse, polygon, polyline, g; không chữ, ảnh, script hay liên kết","advice":"một câu gợi ý bằng tiếng Việt"}. Dùng màu tương phản tốt; nếu có kính viếng, phân ưu, chia buồn thì trang trọng, tiết chế.`;
    const button = $("#aiGenerateButton");
    button.disabled = true;
    button.textContent = "Đang hỏi Gemini…";
    setAiStatus("Đang gửi yêu cầu đến mô hình Gemini…");
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(key)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: .8, maxOutputTokens: 1700 }
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error && result.error.message ? result.error.message : `Lỗi ${response.status} từ Gemini.`);
      const text = result.candidates && result.candidates[0] && result.candidates[0].content.parts.map(part => part.text || "").join("");
      if (!text) throw new Error("Gemini không trả về đề xuất.");
      const proposal = parseModelJson(text);
      const isColor = value => /^#[0-9a-f]{6}$/i.test(value || "");
      const defaultPalette = PALETTES[0];
      const colors = proposal.colors || {};
      const palette = {
        name: String(proposal.name || "Gợi ý từ Gemini").slice(0, 32),
        bg: isColor(colors.bg) ? colors.bg : defaultPalette.bg,
        ink: isColor(colors.ink) ? colors.ink : defaultPalette.ink,
        accent: isColor(colors.accent) ? colors.accent : defaultPalette.accent,
        leaf: isColor(colors.leaf) ? colors.leaf : defaultPalette.leaf
      };
      const availableFonts = new Set([...FONTS, ...state.fonts].map(font => font.family));
      const frameSvg = proposal.frameSvg ? sanitizeSvg(proposal.frameSvg) : "";
      const previousUploadedVariant = state.variants[3];
      state.variants = builtInVariants(isSolemnText());
      const uploadedBanner = state.templates.find(asset => asset.id === state.uploadedBannerId);
      if (uploadedBanner) {
        const baseVariant = previousUploadedVariant && previousUploadedVariant.uploadedBannerId === uploadedBanner.id
          ? previousUploadedVariant
          : state.variants[3];
        state.variants[3] = uploadedBannerVariant(uploadedBanner, baseVariant);
      }
      state.variants[0] = {
        ...state.variants[0],
        name: palette.name,
        palette,
        fontMain: availableFonts.has(proposal.mainFont) ? proposal.mainFont : "Playfair Display",
        fontSub: availableFonts.has(proposal.subFont) ? proposal.subFont : "Be Vietnam Pro",
        frameAssetId: null,
        frameSvg,
        sizeMain: clamp(proposal.mainSize, 20, 90, 45),
        sizeSub: clamp(proposal.subSize, 12, 48, 23)
      };
      state.customFrameForAI = frameSvg || null;
      state.active = 0;
      state.occasion = occasion;
      rememberHistory(); renderAll(); scheduleSave();
      setAiStatus(`Gemini gợi ý “${palette.name}”. ${proposal.advice || ""}`, "success");
      toast("Đã áp dụng gợi ý từ Gemini.");
    } catch (error) {
      setAiStatus(`Chưa tạo được mẫu từ Gemini: ${error.message} Bạn vẫn có thể dùng bốn mẫu có sẵn.`, "error");
      toast("AI chưa tạo được mẫu. Các công cụ thiết kế khác vẫn hoạt động.", true);
    } finally {
      button.disabled = false;
      button.textContent = "✦ Gợi ý thiết kế";
    }
  }
  async function saveAiFrame() {
    if (!state.customFrameForAI) {
      toast("Hãy nhờ AI tạo một khung viền trước.", true);
      return;
    }
    const asset = {
      id: `frame-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: `Khung AI · ${currentVariant().name}`,
      kind: "frame",
      svg: state.customFrameForAI,
      data: svgData(state.customFrameForAI)
    };
    await putAsset(asset);
    state.frames.push(asset);
    state.frameAsset = asset;
    currentVariant().frameSvg = null;
    currentVariant().frameAssetId = asset.id;
    rememberHistory(); renderAll(); scheduleSave();
    toast("Đã lưu khung AI vào thư viện.");
  }
  async function loadAssets() {
    try {
      const assets = await getAssets();
      state.frames = assets.filter(item => item.kind === "frame");
      state.templates = assets.filter(item => item.kind === "template");
      state.contributions = assets.filter(item => item.kind === "contribution");
      state.cdrFiles = assets.filter(item => item.kind === "cdr");
      state.fonts = assets.filter(item => item.kind === "font");
      state.logos = assets.filter(item => item.kind === "logo");
      for (const fontAsset of state.fonts) {
        try {
          const font = new FontFace(fontAsset.family, `url("${fontAsset.data}")`);
          await font.load();
          document.fonts.add(font);
        } catch (error) {
          console.warn(`Không thể nạp font ${fontAsset.name}:`, error);
        }
      }
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(PROJECT_KEY) || "null"); }
      catch (error) { console.warn("Bản thiết kế đã lưu không đọc được:", error); }
      if (saved) {
        Object.assign(state, saved);
        state.uploadedBannerId = saved.uploadedBannerId || null;
        state.frameAsset = state.frames.find(item => item.id === saved.frameId) || null;
        state.templateAsset = state.templates.find(item => item.id === saved.templateId) || null;
        state.logoAsset = state.logos.find(item => item.id === saved.logoId) || null;
        state.variants = Array.isArray(saved.variants) && saved.variants.length === 4 ? saved.variants : builtInVariants();
        const uploadedBanner = state.templates.find(asset => asset.id === state.uploadedBannerId);
        if (!uploadedBanner) {
          state.uploadedBannerId = null;
          if (state.variants[3].uploadedBannerId || (state.variants[3].name && state.variants[3].name.includes("Banner tải lên"))) {
            state.variants[3] = builtInVariants(isSolemnText())[3];
            if (state.active === 3) state.active = 0;
          }
        } else {
          state.variants.slice(0, 3).forEach(variant => { variant.templateAssetId = null; });
          state.templateAsset = null;
          await prepareUploadedBanner(uploadedBanner);
          if (state.variants[3].uploadedBannerId !== uploadedBanner.id) {
            state.variants[3] = uploadedBannerVariant(uploadedBanner, state.variants[3]);
            if (saved.uploadedBannerMode) state.active = 3;
          }
        }
        state.variants.forEach(variant => {
          const framePalette = variant.framePalette;
          if (!framePalette || framePalette.familyId !== "dark") return;
          if (!variant.colorMain || variant.colorMain.toLowerCase() === framePalette.ink.toLowerCase()) {
            variant.colorMain = "#3E403C";
          }
          if (!variant.colorSub || variant.colorSub.toLowerCase() === framePalette.leaf.toLowerCase()) {
            variant.colorSub = "#697268";
          }
        });
        $("#mainTextInput").value = state.main;
        $("#subTextInput").value = state.subtitle;
        $("#widthInput").value = state.width;
        $("#heightInput").value = state.height;
        $("#logoToggle").checked = state.logoVisible;
        $("#exportLogoToggle").checked = state.exportLogo;
        $("#templateToggle").checked = state.templateVisible;
      }
      const rememberedKey = localStorage.getItem("quysonfl:gemini-key");
      if (rememberedKey) {
        $("#apiKeyInput").value = rememberedKey;
        $("#rememberKey").checked = true;
      }
      renderAdminFrameManager();
      renderAll();
      rememberHistory();
      saveState();
    } catch (error) {
      console.error("Không thể khôi phục thư viện:", error);
      toast(error.message, true);
    }
  }
  function bindEvents() {
    populatePresetManager();
    $("#generateButton").addEventListener("click", () => createVariants());
    $("#refreshButton").addEventListener("click", () => createVariants());
    $("#frameSearchInput").addEventListener("input", renderAssetLibrary);
    $("#frameShapeFilter").addEventListener("change", renderAssetLibrary);
    ["#frameContentFilter", "#frameColorFamilyFilter", "#frameBgFilter", "#frameBorderFilter"]
      .forEach(selector => $(selector).addEventListener("change", renderAssetLibrary));
    [$("#mainTextInput"), $("#subTextInput"), $("#widthInput"), $("#heightInput")].forEach(input => {
      input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          createVariants();
        }
      });
    });
    $("#widthInput").addEventListener("change", updateDimensions);
    $("#heightInput").addEventListener("change", updateDimensions);
    $$(".preset-control button").forEach(button => button.addEventListener("click", () => {
      const [width, height] = button.dataset.size.split(",").map(Number);
      $("#widthInput").value = width;
      $("#heightInput").value = height;
      $$(".preset-control button").forEach(item => item.classList.toggle("active", item === button));
      updateDimensions();
    }));
    $("#textTarget").addEventListener("change", event => {
      state.textTarget = event.target.value;
      updateControls();
      renderFonts();
    });
    $("#boldTextButton").addEventListener("click", () => toggleTextStyle("bold"));
    $("#italicTextButton").addEventListener("click", () => toggleTextStyle("italic"));
    $$("[data-text-case]").forEach(button => button.addEventListener("click", () => setTextCase(button.dataset.textCase)));
    $("#fullscreenPreviewButton").addEventListener("click", togglePreviewFullscreen);
    $("#focusFullscreenButton").addEventListener("click", togglePreviewFullscreen);
    $("#exitFocusModeButton").addEventListener("click", () => setFocusEditing(false));
    $("#focusUndoButton").addEventListener("click", undo);
    $("#focusRedoButton").addEventListener("click", redo);
    $("#focusExportButton").addEventListener("click", () => exportDesign("svg", state.active));
    document.addEventListener("fullscreenchange", updateFullscreenButton);
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const preview = $("#selectedPreview");
      if (preview.classList.contains("is-fullscreen-fallback")) {
        preview.classList.remove("is-fullscreen-fallback");
        updateFullscreenButton();
        return;
      }
      if (!document.fullscreenElement && $("#workbench").classList.contains("is-focus-editing")) setFocusEditing(false);
    });
    $("#propertyTextInput").addEventListener("input", event => {
      const start = event.target.selectionStart;
      const end = event.target.selectionEnd;
      if (state.textTarget === "main") {
        state.main = event.target.value;
        $("#mainTextInput").value = state.main;
      } else {
        state.subtitle = event.target.value;
        $("#subTextInput").value = state.subtitle;
      }
      renderAll();
      $("#propertyTextInput").setSelectionRange(start, end);
      scheduleSave();
    });
    $("#propertyTextInput").addEventListener("change", rememberHistory);
    $("#fontSizeInput").addEventListener("input", event => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.sizeMain = clamp(event.target.value, 8, 180, 44);
      else variant.sizeSub = clamp(event.target.value, 8, 180, 23);
      renderPreviews();
      renderStage();
      scheduleSave();
    });
    $("#fontSizeInput").addEventListener("change", () => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.sizeMain = clamp($("#fontSizeInput").value, 8, 180, 44);
      else variant.sizeSub = clamp($("#fontSizeInput").value, 8, 180, 23);
      updateControls();
      rememberHistory();
      renderPreviews();
      renderStage();
      scheduleSave();
    });
    $("#sizeDownButton").addEventListener("click", () => changeFontSize(-2));
    $("#sizeUpButton").addEventListener("click", () => changeFontSize(2));
    $("#textColorInput").addEventListener("input", event => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.colorMain = event.target.value;
      else variant.colorSub = event.target.value;
      $("#colorValue").textContent = event.target.value.toUpperCase();
      renderAll();
      scheduleSave();
    });
    $("#textColorInput").addEventListener("change", rememberHistory);
    $("#textOutlineToggle").addEventListener("change", event => {
      const suffix = state.textTarget === "main" ? "Main" : "Sub";
      currentVariant()[`outline${suffix}`] = event.target.checked;
      rememberHistory(); renderAll(); scheduleSave();
    });
    $("#textOutlineColorInput").addEventListener("input", event => {
      const suffix = state.textTarget === "main" ? "Main" : "Sub";
      currentVariant()[`outlineColor${suffix}`] = event.target.value;
      $("#textOutlineColorValue").textContent = event.target.value.toUpperCase();
      renderAll(); scheduleSave();
    });
    $("#textOutlineColorInput").addEventListener("change", rememberHistory);
    $("#textOutlineWidthInput").addEventListener("input", event => {
      const suffix = state.textTarget === "main" ? "Main" : "Sub";
      const width = clamp(event.target.value, 0, 3, .7);
      currentVariant()[`outlineWidth${suffix}`] = width;
      $("#textOutlineWidthValue").textContent = `${width.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm`;
      renderAll(); scheduleSave();
    });
    $("#textOutlineWidthInput").addEventListener("change", rememberHistory);
    $("#backgroundColorInput").addEventListener("input", event => {
      currentVariant().backgroundColor = event.target.value;
      $("#backgroundColorValue").textContent = event.target.value.toUpperCase();
      renderAll();
      scheduleSave();
    });
    $("#backgroundColorInput").addEventListener("change", rememberHistory);
    $("#frameColorInput").addEventListener("input", event => {
      currentVariant().frameColor = event.target.value;
      $("#frameColorValue").textContent = event.target.value.toUpperCase();
      renderAll();
      scheduleSave();
    });
    $("#frameColorInput").addEventListener("change", rememberHistory);
    $("#frameStrokeInput").addEventListener("input", event => {
      const strokeWidth = Number(event.target.value);
      currentVariant().frameStrokeWidth = strokeWidth;
      $("#frameStrokeValue").textContent = `${strokeWidth === 0 ? "0" : strokeWidth.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm`;
      renderAll();
      scheduleSave();
    });
    $("#frameStrokeInput").addEventListener("change", rememberHistory);
    $("#positionInput").addEventListener("input", event => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.posMain = Number(event.target.value);
      else variant.posSub = Number(event.target.value);
      $("#positionHorizontalValue").textContent = `${event.target.value}%`;
      renderAll();
      scheduleSave();
    });
    $("#positionInput").addEventListener("change", rememberHistory);
    $("#positionVerticalInput").addEventListener("input", event => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.posMainY = Number(event.target.value);
      else variant.posSubY = Number(event.target.value);
      $("#positionVerticalValue").textContent = `${event.target.value}%`;
      renderAll();
      scheduleSave();
    });
    $("#positionVerticalInput").addEventListener("change", rememberHistory);
    const designStage = $("#designStage");
    designStage.addEventListener("dblclick", event => {
      if (!designStage.querySelector("svg")) return;
      event.preventDefault();
      setFocusEditing(!$("#workbench").classList.contains("is-focus-editing"));
    });
    designStage.addEventListener("wheel", event => {
      if (!$("#workbench").classList.contains("is-focus-editing") || !designStage.querySelector("svg")) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      const currentZoom = Number(designStage.style.getPropertyValue("--focus-preview-zoom")) || 1;
      const nextZoom = clamp(currentZoom * Math.exp(-event.deltaY * 0.001), 0.5, 3, 1);
      designStage.style.setProperty("--focus-preview-zoom", String(nextZoom));
    }, { passive: false });
    designStage.addEventListener("pointerdown", event => {
      if (event.button !== 0 || !event.target.closest("text[data-text-target]")) return;
      const text = event.target.closest("text[data-text-target]");
      state.textTarget = text.dataset.textTarget;
      rememberHistory();
      updateControls();
      renderFonts();
      textDrag = { pointerId: event.pointerId, moved: false };
      designStage.classList.add("is-dragging");
      event.preventDefault();
    });
    document.addEventListener("pointermove", event => {
      if (!textDrag || event.pointerId !== textDrag.pointerId) return;
      const svg = designStage.querySelector("svg");
      if (!svg) return;
      const bounds = svg.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = clamp((event.clientX - bounds.left) / bounds.width * 100, 5, 95, 50);
      const y = clamp((event.clientY - bounds.top) / bounds.height * 100, 8, 92, 50);
      const variant = currentVariant();
      if (state.textTarget === "main") {
        variant.posMain = x;
        variant.posMainY = y;
      } else {
        variant.posSub = x;
        variant.posSubY = y;
      }
      textDrag.moved = true;
      renderAll();
      scheduleSave();
    });
    const finishTextDrag = event => {
      if (!textDrag || (event && event.pointerId !== textDrag.pointerId)) return;
      const moved = textDrag.moved;
      textDrag = null;
      designStage.classList.remove("is-dragging");
      if (moved) rememberHistory();
    };
    document.addEventListener("pointerup", finishTextDrag);
    document.addEventListener("pointercancel", finishTextDrag);
    $$("[data-align]").forEach(button => button.addEventListener("click", () => {
      const variant = currentVariant();
      if (state.textTarget === "main") variant.alignMain = button.dataset.align;
      else variant.alignSub = button.dataset.align;
      rememberHistory(); renderAll(); scheduleSave();
    }));
    $("#logoToggle").addEventListener("change", event => {
      state.logoVisible = event.target.checked;
      rememberHistory(); renderAll(); scheduleSave();
    });
    $("#exportLogoToggle").addEventListener("change", event => {
      state.exportLogo = event.target.checked;
      rememberHistory(); renderAll(); scheduleSave();
    });
    $("#templateToggle").addEventListener("change", event => {
      state.templateVisible = event.target.checked;
      rememberHistory(); renderAll(); scheduleSave();
    });
    $("#frameUpload").addEventListener("change", async event => {
      try { await uploadImageAsset(event.target.files[0], "frame"); }
      catch (error) { toast(error.message, true); }
      event.target.value = "";
    });
    $("#templateUpload").addEventListener("change", async event => {
      try { await uploadImageAsset(event.target.files[0], "template"); }
      catch (error) { toast(error.message, true); }
      event.target.value = "";
    });
    $("#cdrUpload").addEventListener("change", async event => {
      try { await uploadCdrFile(event.target.files[0]); }
      catch (error) { toast(error.message, true); }
      event.target.value = "";
    });
    $("#cdrConvertedTemplateButton").addEventListener("click", () => $("#templateUpload").click());
    $("#fontUpload").addEventListener("change", async event => {
      try { await uploadFont(event.target.files[0]); }
      catch (error) { toast(error.message, true); }
      event.target.value = "";
    });
    $("#logoUpload").addEventListener("change", async event => {
      try { await uploadImageAsset(event.target.files[0], "logo"); }
      catch (error) { toast(error.message, true); }
      event.target.value = "";
    });
    $("#saveSvgButton").addEventListener("click", async () => {
      try { await saveSvgFrame(); }
      catch (error) { toast(error.message, true); }
    });
    $("#saveAiFrameButton").addEventListener("click", async () => {
      try { await saveAiFrame(); }
      catch (error) { toast(error.message, true); }
    });
    $("#aiSearchButton").addEventListener("click", async () => {
      try { await searchWithGemini(); }
      catch (error) {
        $("#aiSearchStatus").textContent = `Không tìm được mẫu: ${error.message}`;
        toast(error.message, true);
      }
    });
    $("#aiDrawButton").addEventListener("click", async () => {
      try { await drawWithGemini(); }
      catch (error) {
        $("#aiDrawStatus").textContent = `Chưa vẽ được khung: ${error.message}`;
        toast(error.message, true);
      }
    });
    $("#aiGenerateButton").addEventListener("click", createWithGemini);
    $("#manageFramePresetsButton").addEventListener("click", () => {
      if (adminUnlocked) {
        const panel = $("#frameAdminPanel");
        panel.hidden = !panel.hidden;
        $("#manageFramePresetsButton").textContent = panel.hidden ? "Quản lý mẫu có sẵn" : "Đóng quản lý mẫu";
        return;
      }
      openAdminGate();
    });
    $("#lockAdminButton").addEventListener("click", () => {
      adminUnlocked = false;
      $("#frameAdminPanel").hidden = true;
      $("#manageFramePresetsButton").textContent = "Quản lý mẫu có sẵn";
      toast("Đã khóa quản lý mẫu.");
    });
    $("#adminFrameSelect").addEventListener("change", renderAdminFrameManager);
    $("#newFramePresetButton").addEventListener("click", () => {
      $("#adminFrameSelect").value = "";
      renderAdminFrameManager();
    });
    $("#saveFramePresetButton").addEventListener("click", () => {
      try { saveManagedPreset(); }
      catch (error) { toast(error.message, true); }
    });
    $("#deleteFramePresetButton").addEventListener("click", deleteManagedPreset);
    $("#adminGateForm").addEventListener("submit", async event => {
      event.preventDefault();
      const button = $("#adminGateSubmit");
      button.disabled = true;
      try {
        await unlockAdmin($("#adminPasswordInput").value);
      } catch (error) {
        $("#adminGateStatus").textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });
    $("#closeAdminGate").addEventListener("click", () => { $("#adminGateModal").hidden = true; });
    $("#adminGateModal").addEventListener("click", event => {
      if (event.target === $("#adminGateModal")) $("#adminGateModal").hidden = true;
    });
    $("#contributionForm").addEventListener("submit", async event => {
      try { await createContribution(event); }
      catch (error) {
        $("#contributionStatus").textContent = `Không thể lưu mẫu: ${error.message}`;
        toast(error.message, true);
      }
    });
    $("#rememberKey").addEventListener("change", event => {
      if (event.target.checked && $("#apiKeyInput").value.trim()) {
        localStorage.setItem("quysonfl:gemini-key", $("#apiKeyInput").value.trim());
      } else if (!event.target.checked) {
        localStorage.removeItem("quysonfl:gemini-key");
      }
    });
    $("#apiKeyInput").addEventListener("change", () => {
      if ($("#rememberKey").checked) localStorage.setItem("quysonfl:gemini-key", $("#apiKeyInput").value.trim());
    });
    $("#removeLogoButton").addEventListener("click", async () => {
      if (!state.logoAsset) return;
      await removeAsset(state.logoAsset.id);
      state.logos = state.logos.filter(item => item.id !== state.logoAsset.id);
      state.logoAsset = null;
      renderAll(); rememberHistory(); scheduleSave(); toast("Đã khôi phục logo Quý Sơn Flower.");
    });
    $("#undoButton").addEventListener("click", undo);
    $("#redoButton").addEventListener("click", redo);
    $("#toggleInspectorButton").addEventListener("click", event => {
      const wide = $(".workbench").classList.toggle("is-wide");
      event.currentTarget.textContent = wide ? "Mở bảng sửa" : "Thu gọn bảng sửa";
    });
    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        event.shiftKey ? redo() : undo();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
      }
      if (event.key === "Escape") $("#exportModal").hidden = true;
    });
    $("#quickSvgButton").addEventListener("click", () => exportDesign("svg", state.active));
    $("#exportButton").addEventListener("click", () => {
      if ($("#printPaperSelect").value === "custom" && !customPaperInitialized) initializeCustomPaperSize();
      $("#exportModal").hidden = false;
      updatePrintPaperControls();
    });
    $("#closeExportModal").addEventListener("click", () => { $("#exportModal").hidden = true; });
    $("#exportModal").addEventListener("click", event => {
      if (event.target === $("#exportModal")) $("#exportModal").hidden = true;
    });
    $("#printPaperSelect").addEventListener("change", () => {
      if ($("#printPaperSelect").value === "custom" && !customPaperInitialized) initializeCustomPaperSize();
      updatePrintPaperControls();
    });
    ["#customPaperWidth", "#customPaperHeight"].forEach(selector => {
      $(selector).addEventListener("input", updatePrintPaperControls);
    });
    $$(".export-option").forEach(button => button.addEventListener("click", async () => {
      if (updatePrintPaperControls()) return;
      $("#exportModal").hidden = true;
      try { await exportDesign(button.dataset.export); }
      catch (error) { toast(`Không thể tải file: ${error.message}`, true); }
    }));
  }
  function changeFontSize(amount) {
    const input = $("#fontSizeInput");
    input.value = clamp(Number(input.value) + amount, 8, 180, 44);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function init() {
    state.variants = builtInVariants();
    bindEvents();
    renderAll();
    rememberHistory();
    loadAssets();
    document.fonts.ready.then(renderAll);
  }
  init();
})();
