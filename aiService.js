import { getLanguage, t } from "./i18n.js";

const categories = ["Power","Charging","Display","Baseband","FaceID_Sensor","Panic","Audio_Camera"];
const diagramKeys = ["power_main","charging_usb","display_touch","baseband_rf","panic_sensor","audio_cam"];
const brands = ["iPhone","Samsung","Android (OPPO/Xiaomi)"];

export function toArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (value === null || value === undefined) return [];
  if (typeof value === "string") return value.split(/[\r\n,;|]+/).map((item) => item.trim()).filter(Boolean);
  if (typeof value === "object" && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)) {
    return Object.values(value).filter(Boolean);
  }
  const text = String(value).trim();
  return text ? [text] : [];
}

export function toText(value, separator = ", ") {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return toArray(value).map((item) => toText(item, separator)).filter(Boolean).join(separator);
  if (typeof value === "object") {
    if (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null) {
      return Object.entries(value).map(([key, item]) => `${key}: ${toText(item, separator)}`).filter((item) => !item.endsWith(": ")).join(separator);
    }
    return String(value);
  }
  return String(value);
}

function responseErrorMessage(body, statusText) {
  if (body?.error?.message !== undefined) return toText(body.error.message);
  if (body?.message !== undefined) return toText(body.message);
  return statusText || "The provider returned an error without a message.";
}

function parseJsonContent(content) {
  if (typeof content !== "string") throw new Error(t("invalidResponse"));
  const cleaned = content.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error(t("invalidResponse"));
  try { return JSON.parse(cleaned.slice(start, end + 1)); }
  catch { throw new Error(t("invalidResponse")); }
}

export function buildRepairPrompt(query, lang = "vi", sourceLog = "") {
  const isVi = lang === "vi";
  const topic = toText(query);
  const log = toText(sourceLog);
  const role = isVi
    ? "Bạn là kỹ thuật viên sửa chữa phần cứng điện thoại chuyên sâu (board-level). Hãy trả lời hoàn toàn bằng tiếng Việt tự nhiên, rõ ràng, dễ hiểu cho thợ sửa điện thoại. Giữ nguyên các thuật ngữ kỹ thuật chuẩn như PMIC, NAND, Baseband, AOP, SEP, SMC, Diode Mode, Rail Voltage, I2C, SPI, VBUS, ELVDD/ELVSS."
    : "You are a senior smartphone board-level repair technician. Respond entirely in clear, technical English while keeping standard hardware terms (PMIC, NAND, Baseband, AOP, SEP, SMC, Diode Mode, Rail Voltage, I2C, SPI, VBUS, ELVDD/ELVSS).";
  const schema = {
    title:isVi ? "Tên ca sửa chữa ngắn gọn bằng tiếng Việt" : "Concise case title",
    brand:"iPhone | Samsung | Android (OPPO/Xiaomi)",
    category:"Power | Charging | Display | Baseband | FaceID_Sensor | Panic | Audio_Camera",
    models:[isVi ? "Các dòng máy liên quan" : "Related device models"],
    metrics:[isVi ? "Chỉ số áp, Diode Mode, dòng tiêu thụ tham khảo" : "Reference voltage, Diode Mode, and current measurements"],
    diagramKey:"power_main | charging_usb | display_touch | baseband_rf | panic_sensor | audio_cam",
    symptoms:[isVi ? "Triệu chứng quan sát được" : "Observable symptom"],
    analysis:isVi ? "Phân tích nguyên nhân và đường mạch bằng tiếng Việt" : "Evidence-based cause and circuit analysis",
    solution:isVi
      ? ["Bước 1: Kiểm tra và đo đạc an toàn","Bước 2: Khoanh vùng đường mạch hoặc linh kiện","Bước 3: Kiểm tra lại chức năng và dòng tiêu thụ"]
      : ["Step 1: Perform safe inspection and measurements","Step 2: Isolate the circuit path or component","Step 3: Verify functionality and current draw"]
  };
  const guidance = isVi
    ? "Dùng tiếng Việt tự nhiên cho toàn bộ nội dung mô tả. Chỉ đưa thông số tham khảo có căn cứ; nêu rõ rail voltage phụ thuộc model và schematic. Panic log chỉ là manh mối, không kết luận chắc chắn nếu chưa đo kiểm. Đề xuất trình tự kiểm tra an toàn và bảo toàn dữ liệu."
    : "Write all descriptive content in English. Provide only defensible reference values; state that rail voltage depends on the exact model and schematic. Treat panic logs as clues, not proof; do not claim certainty without measurements. Give safe diagnostic steps and preserve user data.";
  return `${role}\n\n${isVi ? "Trả về duy nhất một đối tượng JSON hợp lệ, không thêm markdown hay văn bản ngoài JSON." : "Return exactly one valid JSON object without markdown or text outside the JSON."}\nSchema: ${JSON.stringify(schema)}\n${guidance}\n\n${isVi ? "Chủ đề cần tra cứu" : "Research topic"}: ${topic}${log ? `\n\n${isVi ? "Panic log liên quan" : "Relevant panic log"}:\n${log}` : ""}`;
}

function normalizeTextList(value, fallback) {
  const items = toArray(value).map((item) => toText(item).replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim()).filter(Boolean).slice(0, 20);
  return items.length ? items : fallback;
}

export function normalizeResearchCase(value, query) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(t("invalidResponse"));
  const brandValue = toText(value.brand).toLowerCase();
  const brand = brandValue.includes("samsung") ? "Samsung" : brandValue.includes("oppo") || brandValue.includes("xiaomi") || brandValue.includes("android") ? "Android (OPPO/Xiaomi)" : brands[0];
  const categoryValue = toText(value.category).toLowerCase().replace(/[\s-]/g, "_");
  const category = categories.find((item) => item.toLowerCase() === categoryValue) || categories.find((item) => categoryValue.includes(item.toLowerCase())) || "Power";
  const diagramValue = toText(value.diagramKey).toLowerCase();
  const diagramKey = diagramKeys.includes(diagramValue) ? diagramValue : ({
    Charging:"charging_usb",Display:"display_touch",Baseband:"baseband_rf",FaceID_Sensor:"panic_sensor",Panic:"panic_sensor",Audio_Camera:"audio_cam"
  }[category] || "power_main");
  const title = toText(value.title).trim().slice(0, 180);
  if (!title) throw new Error(t("invalidResponse"));
  return {
    title,
    brand,
    category,
    models:normalizeTextList(value.models, []),
    metrics:(toText(value.metrics) || "Refer to the exact model schematic; verify with a known-good reference.").trim().slice(0, 1000),
    diagramKey,
    symptoms:normalizeTextList(value.symptoms, [toText(query).slice(0, 240)]),
    analysis:toText(value.analysis).trim().slice(0, 4000),
    solution:normalizeTextList(value.solution, []),
    imageData:null
  };
}

export async function researchRepairCase(config, query, sourceLog = "", lang = getLanguage()) {
  const prompt = buildRepairPrompt(query, lang, sourceLog);
  const headers = {"Content-Type":"application/json"};
  let url;
  let payload;
  if (config.provider === "openai") {
    url = "https://api.openai.com/v1/chat/completions";
    headers.Authorization = `Bearer ${toText(config.apiKey)}`;
    payload = {
      model:toText(config.model) || "gpt-4o-mini",
      messages:[{role:"system",content:"You are a careful smartphone board-level repair research assistant. Return valid JSON only."},{role:"user",content:prompt}],
      response_format:{type:"json_object"},
      temperature:0.2
    };
  } else {
    const model = toText(config.model) || "gemini-2.5-flash";
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(toText(config.apiKey))}`;
    payload = {contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0.2}};
  }
  let response;
  try {
    response = await fetch(url,{method:"POST",headers,body:JSON.stringify(payload)});
  } catch (error) {
    throw new Error(`${t("researchError")}: ${error.message}`);
  }
  const rawBody = await response.text();
  let body;
  try { body = rawBody ? JSON.parse(rawBody) : {}; }
  catch { body = {message:rawBody || response.statusText}; }
  if (!response.ok) {
    throw new Error(`${t("providerError")} — HTTP ${response.status}: ${responseErrorMessage(body,response.statusText)}`);
  }
  let content;
  if (config.provider === "openai") {
    const message = toArray(body.choices)[0]?.message;
    const responseContent = message?.content;
    content = Array.isArray(responseContent) ? toArray(responseContent).map((part) => toText(part?.text ?? part)).filter(Boolean).join("\n") : toText(responseContent);
  } else {
    const parts = toArray(toArray(body.candidates)[0]?.content?.parts);
    content = parts.map((part) => toText(part?.text)).filter(Boolean).join("\n");
  }
  const parsed = parseJsonContent(content);
  return normalizeResearchCase(parsed, query);
}
