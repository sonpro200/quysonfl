import { seedCases, seedWarranties } from "./seedData.js";

const DB_NAME = "RepairWorkbenchDB_v1";
const DB_VERSION = 1;
const CASES_KEY = "w_repair_cases_v1";
const WARRANTIES_KEY = "w_repair_warranties_v1";
const AI_CONFIG_KEY = "w_repair_ai_config_v1";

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

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeCase(record, index) {
  const value = record && typeof record === "object" && !Array.isArray(record) ? record : {};
  return {
    ...value,
    id:toText(value.id) || `imported-case-${index + 1}`,
    title:toText(value.title) || "Untitled repair case",
    brand:toText(value.brand) || "iPhone",
    category:toText(value.category) || "Power",
    models:toArray(value.models).map((item) => toText(item)).filter(Boolean),
    metrics:toText(value.metrics),
    diagramKey:toText(value.diagramKey) || "power_main",
    symptoms:toArray(value.symptoms).map((item) => toText(item)).filter(Boolean),
    analysis:toText(value.analysis),
    solution:toArray(value.solution).map((item) => toText(item)).filter(Boolean),
    imageData:typeof value.imageData === "string" && value.imageData.startsWith("data:image/") ? value.imageData : null
  };
}

function normalizeWarranty(record, index) {
  const value = record && typeof record === "object" && !Array.isArray(record) ? record : {};
  const period = Number(value.period);
  return {
    ...value,
    id:toText(value.id) || `imported-warranty-${index + 1}`,
    imei:toText(value.imei),
    model:toText(value.model),
    customer:toText(value.customer),
    repairDate:toText(value.repairDate),
    service:toText(value.service),
    period:Number.isFinite(period) && period > 0 ? period : 30,
    notes:toText(value.notes)
  };
}

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : clone(fallback);
  } catch (error) {
    console.error(`Unable to read ${key} from localStorage`, error);
    return clone(fallback);
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    throw new Error(`Local browser storage failed: ${error.message}`);
  }
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is unavailable"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("cases")) db.createObjectStore("cases", {keyPath:"id"});
      if (!db.objectStoreNames.contains("warranties")) db.createObjectStore("warranties", {keyPath:"id"});
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Unable to open IndexedDB"));
  });
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB request failed"));
  });
}

export class RepairStorage {
  constructor() {
    this.db = null;
    this.mode = "localStorage";
  }

  async init() {
    try {
      this.db = await openDatabase();
      this.mode = "IndexedDB";
      const existingCases = await this.#getAll("cases");
      const existingWarranties = await this.#getAll("warranties");
      if (!existingCases.length) await this.saveCases(readLocal(CASES_KEY, seedCases));
      else writeLocal(CASES_KEY, existingCases);
      if (!existingWarranties.length) await this.saveWarranties(readLocal(WARRANTIES_KEY, seedWarranties));
      else writeLocal(WARRANTIES_KEY, existingWarranties);
    } catch (error) {
      this.mode = "localStorage";
      this.db = null;
      console.warn("Using localStorage repair-data fallback", error);
      if (!localStorage.getItem(CASES_KEY)) writeLocal(CASES_KEY, seedCases);
      if (!localStorage.getItem(WARRANTIES_KEY)) writeLocal(WARRANTIES_KEY, seedWarranties);
    }
    return this.mode;
  }

  async #getAll(storeName) {
    const transaction = this.db.transaction(storeName, "readonly");
    return requestResult(transaction.objectStore(storeName).getAll());
  }

  async #replaceStore(storeName, records) {
    const transaction = this.db.transaction(storeName, "readwrite");
    const store = transaction.objectStore(storeName);
    store.clear();
    records.forEach((record) => store.put(record));
    await new Promise((resolve, reject) => {
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("IndexedDB write failed"));
      transaction.onabort = () => reject(transaction.error || new Error("IndexedDB write aborted"));
    });
  }

  async getCases() {
    if (!this.db) return toArray(readLocal(CASES_KEY, seedCases)).map(normalizeCase);
    try { return toArray(await this.#getAll("cases")).map(normalizeCase); }
    catch (error) { console.error("Could not read cases from IndexedDB", error); return toArray(readLocal(CASES_KEY, seedCases)).map(normalizeCase); }
  }

  async getWarranties() {
    if (!this.db) return toArray(readLocal(WARRANTIES_KEY, seedWarranties)).map(normalizeWarranty);
    try { return toArray(await this.#getAll("warranties")).map(normalizeWarranty); }
    catch (error) { console.error("Could not read warranties from IndexedDB", error); return toArray(readLocal(WARRANTIES_KEY, seedWarranties)).map(normalizeWarranty); }
  }

  async saveCases(records) {
    const safeRecords = toArray(records).map(normalizeCase).map(clone);
    writeLocal(CASES_KEY, safeRecords);
    if (this.db) {
      try { await this.#replaceStore("cases", safeRecords); }
      catch (error) { this.mode = "localStorage"; this.db = null; console.error("IndexedDB case write failed; mirrored local copy retained", error); }
    }
  }

  async saveWarranties(records) {
    const safeRecords = toArray(records).map(normalizeWarranty).map(clone);
    writeLocal(WARRANTIES_KEY, safeRecords);
    if (this.db) {
      try { await this.#replaceStore("warranties", safeRecords); }
      catch (error) { this.mode = "localStorage"; this.db = null; console.error("IndexedDB warranty write failed; mirrored local copy retained", error); }
    }
  }

  async resetSamples() {
    await this.saveCases(seedCases);
    await this.saveWarranties(seedWarranties);
  }

  async exportData() {
    const [cases, warranties] = await Promise.all([this.getCases(), this.getWarranties()]);
    let aiConfig = {};
    try { aiConfig = JSON.parse(localStorage.getItem(AI_CONFIG_KEY) || "{}"); }
    catch (error) { console.warn("AI configuration could not be exported", error); }
    return {format:"BoardLabRepairWorkbench",version:1,exportedAt:new Date().toISOString(),cases,warranties,aiConfig};
  }

  async importData(data) {
    if (!data || data.format !== "BoardLabRepairWorkbench" || data.version !== 1 || !Array.isArray(data.cases) || !Array.isArray(data.warranties)) {
      throw new Error("Unsupported BoardLab JSON format");
    }
    const cases = data.cases.filter((item) => item && typeof item.id === "string" && typeof item.title === "string");
    const warranties = data.warranties.filter((item) => item && typeof item.id === "string" && typeof item.imei === "string");
    if (cases.length !== data.cases.length || warranties.length !== data.warranties.length) throw new Error("Import contains invalid records");
    await this.saveCases(cases);
    await this.saveWarranties(warranties);
    if (data.aiConfig && typeof data.aiConfig === "object") writeLocal(AI_CONFIG_KEY, normalizeAiConfig(data.aiConfig));
  }
}

export function normalizeAiConfig(value = {}) {
  const provider = value.provider === "openai" ? "openai" : "gemini";
  return {
    provider,
    model:typeof value.model === "string" && value.model.trim() ? value.model.trim() : provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini",
    apiKey:typeof value.apiKey === "string" ? value.apiKey : "",
    autoSearchOnMiss:value.autoSearchOnMiss !== false,
    autoSave:value.autoSave !== false,
    autoUpdateExisting:value.autoUpdateExisting !== false
  };
}

export function loadAiConfig() {
  try { return normalizeAiConfig(JSON.parse(localStorage.getItem(AI_CONFIG_KEY) || "{}")); }
  catch (error) { console.error("Could not parse AI configuration", error); return normalizeAiConfig(); }
}

export function saveAiConfig(config) {
  const normalized = normalizeAiConfig(config);
  writeLocal(AI_CONFIG_KEY, normalized);
  return normalized;
}

export async function compressImageFile(file, maxDimension = 1400, quality = 0.78) {
  if (!(file instanceof Blob) || !file.type.startsWith("image/")) throw new Error("Select a valid image file");
  const image = await new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(objectUrl); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error("Image could not be decoded")); };
    img.src = objectUrl;
  });
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas image compression is unavailable");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const outputType = file.type === "image/png" ? "image/webp" : "image/jpeg";
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Image compression failed")), outputType, quality);
  });
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Compressed image could not be read"));
    reader.readAsDataURL(blob);
  });
}
