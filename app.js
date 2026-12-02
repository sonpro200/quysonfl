import { applyTranslations, getLanguage, setLanguage, t } from "./i18n.js";
import { renderDiagram } from "./diagram.js";
import { analyzePanicLog } from "./panicAnalyzer.js";
import { RepairStorage, compressImageFile, loadAiConfig, saveAiConfig } from "./storage.js";
import { researchRepairCase } from "./aiService.js";

const noop = () => {};
let missingElement;
const missingElements = new Proxy({}, {get:() => missingElement});
missingElement = new Proxy({
  value:"",textContent:"",innerHTML:"",hidden:true,checked:false,open:false,title:"",dataset:{},files:[],
  elements:missingElements,
  classList:{toggle:noop,add:noop,remove:noop},
  closest:() => null,matches:() => false,reportValidity:() => true,
  showModal:noop,close:noop,append:noop,focus:noop,select:noop,click:noop,
  setCustomValidity:noop,reset:noop
},{get:(target,key) => Object.prototype.hasOwnProperty.call(target,key) ? target[key] : noop,set:() => true});
const $ = (selector, root = document) => root && typeof root.querySelector === "function" ? root.querySelector(selector) || missingElement : missingElement;
const $$ = (selector, root = document) => root && typeof root.querySelectorAll === "function" ? Array.from(root.querySelectorAll(selector)) : [];
const storage = new RepairStorage();
let cases = [];
let warranties = [];
let aiConfig = loadAiConfig();
let theme = localStorage.getItem("w_repair_theme_v1") === "light" ? "light" : "dark";
let autoSearchTimer = null;
const researchedQueries = new Set();
const categoryNames = {
  Power:{vi:"Nguồn",en:"Power"},Charging:{vi:"Sạc",en:"Charging"},Display:{vi:"Màn hình",en:"Display"},
  Baseband:{vi:"Baseband",en:"Baseband"},FaceID_Sensor:{vi:"Face ID / Cảm biến",en:"Face ID / Sensor"},
  Panic:{vi:"Panic",en:"Panic"},Audio_Camera:{vi:"Âm thanh / Camera",en:"Audio / Camera"}
};
const brandNames = {
  "iPhone":"iPhone","Samsung":"Samsung","Android (OPPO/Xiaomi)":"Android (OPPO/Xiaomi)"
};

function toArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (value === null || value === undefined) return [];
  if (typeof value === "string") return value.split(/[\r\n,;|]+/).map((item) => item.trim()).filter(Boolean);
  if (typeof value === "object" && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)) {
    return Object.values(value).filter(Boolean);
  }
  const text = String(value).trim();
  return text ? [text] : [];
}

function toText(value, separator = ", ") {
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

function escapeHtml(value) {
  return toText(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function showToast(message, type = "info", title = "") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  if (title) {
    const heading = document.createElement("strong");
    heading.textContent = title;
    toast.append(heading);
  }
  const content = document.createElement("span");
  content.textContent = message;
  toast.append(content);
  $("#toastRegion").append(toast);
  window.setTimeout(() => toast.remove(), type === "error" ? 9000 : 5200);
}

function applyTheme() {
  document.body.classList.toggle("light", theme === "light");
  const button = $("#themeToggle");
  button.innerHTML = `${theme === "light" ? "☾" : "☼"} <span>${escapeHtml(t("theme"))}: ${escapeHtml(theme === "light" ? t("themeLight") : t("themeDark"))}</span>`;
  button.title = t("toggleTheme");
}

function categoryLabel(category) {
  return categoryNames[category]?.[getLanguage()] || category;
}

function updateStats() {
  const caseList = toArray(cases).filter((item) => item && typeof item === "object");
  const warrantyList = toArray(warranties).filter((item) => item && typeof item === "object");
  $("#caseCount").textContent = String(caseList.length);
  $("#brandCount").textContent = String(new Set(caseList.map((item) => toText(item.brand)).filter(Boolean)).size);
  $("#warrantyCount").textContent = String(warrantyList.filter((item) => warrantyState(item).state !== "expired").length);
  $("#providerLabel").textContent = aiConfig.provider === "openai" ? "OpenAI" : "Gemini";
  $("#dbStatus").textContent = `• ${storage.mode}`;
}

function searchableText(item) {
  return [item.title,item.brand,item.category,...toArray(item.models),...toArray(item.symptoms),item.analysis,toText(item.solution," "),item.metrics].map((value) => toText(value)).join(" ").toLowerCase();
}

function matchesSearch(item, query) {
  const terms = toText(query).toLowerCase().trim().split(/\s+/).filter(Boolean);
  const corpus = searchableText(item);
  return terms.every((term) => corpus.includes(term));
}

function renderFilters() {
  const brandFilter = $("#brandFilter");
  const categoryFilter = $("#categoryFilter");
  const currentBrand = brandFilter.value;
  const currentCategory = categoryFilter.value;
  const usableCases = toArray(cases).filter((item) => item && typeof item === "object");
  brandFilter.innerHTML = `<option value="">${escapeHtml(t("allBrands"))}</option>` + [...new Set(usableCases.map((item) => toText(item.brand)).filter(Boolean))].sort().map((brand) => `<option value="${escapeHtml(brand)}">${escapeHtml(brandNames[brand] || brand)}</option>`).join("");
  categoryFilter.innerHTML = `<option value="">${escapeHtml(t("allCategories"))}</option>` + [...new Set(usableCases.map((item) => toText(item.category)).filter(Boolean))].sort().map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(categoryLabel(category))}</option>`).join("");
  brandFilter.value = currentBrand;
  categoryFilter.value = currentCategory;
}

function renderCases() {
  const query = $("#globalSearchInput").value.trim();
  const brand = $("#brandFilter").value;
  const category = $("#categoryFilter").value;
  const filtered = toArray(cases).filter((item) => item && typeof item === "object" && (!brand || toText(item.brand) === brand) && (!category || toText(item.category) === category) && (!query || matchesSearch(item,query)));
  $("#resultsSummary").textContent = t("caseCountLabel", {count:filtered.length});
  $("#caseGrid").innerHTML = filtered.map((item) => {
    const image = typeof item.imageData === "string" && item.imageData.startsWith("data:image/") ?
      `<img src="${escapeHtml(item.imageData)}" alt="${escapeHtml(t("caseImage"))}" style="width:100%;height:100%;object-fit:cover">` :
      renderDiagram(item.diagramKey, item.metrics, true);
    return `<article class="case-card" tabindex="0" role="button" aria-label="${escapeHtml(t("caseOpen"))}: ${escapeHtml(item.title)}" data-case-id="${escapeHtml(item.id)}">
      <div class="case-diagram">${image}</div><div class="case-body">
      <div class="case-tags"><span class="pill accent">${escapeHtml(brandNames[item.brand] || item.brand)}</span><span class="pill">${escapeHtml(categoryLabel(item.category))}</span></div>
      <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(toText(item.symptoms," "))}</p>
      <div class="case-metric">${escapeHtml(item.metrics)}</div></div></article>`;
  }).join("");
  $("#emptyCases").hidden = filtered.length !== 0;
  $("#caseGrid").hidden = filtered.length === 0;
  updateStats();
}

function listMarkup(items, ordered = false) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${toArray(items).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function openCaseDetail(caseId) {
  const item = cases.find((entry) => entry.id === caseId);
  if (!item) return;
  $("#detailTitle").textContent = item.title;
  const diagramMarkup = typeof item.imageData === "string" && item.imageData.startsWith("data:image/") ?
    `<img src="${escapeHtml(item.imageData)}" alt="${escapeHtml(t("caseImage"))}" style="width:100%;height:100%;max-height:300px;object-fit:contain">` :
    renderDiagram(item.diagramKey, item.metrics, false);
  $("#detailContent").innerHTML = `<div class="case-detail-layout">
    <div><div class="detail-diagram">${diagramMarkup}</div><label class="button button-quiet file-label" style="margin-top:9px;width:max-content" for="caseImageUpload">↑ ${escapeHtml(t("caseImage"))}</label><input id="caseImageUpload" type="file" accept="image/*" hidden data-case-id="${escapeHtml(item.id)}">
      <div class="detail-section"><h3>${escapeHtml(t("referenceMetrics"))}</h3><div class="detail-metrics">${escapeHtml(item.metrics)}</div><h3>${escapeHtml(t("models"))}</h3><p>${escapeHtml(toText(item.models))}</p></div></div>
    <div class="detail-section"><div class="case-tags"><span class="pill accent">${escapeHtml(brandNames[item.brand] || item.brand)}</span><span class="pill">${escapeHtml(categoryLabel(item.category))}</span></div>
      <h3>${escapeHtml(t("symptoms"))}</h3>${listMarkup(item.symptoms)}
      <h3>${escapeHtml(t("analysis"))}</h3><p>${escapeHtml(item.analysis)}</p>
      <h3>${escapeHtml(t("solution"))}</h3>${listMarkup(item.solution, true)}
    </div></div>`;
  $("#caseDetailModal").showModal();
}

function warrantyState(record) {
  const start = new Date(`${toText(record.repairDate)}T00:00:00`);
  const end = new Date(start);
  const period = Number(record.period);
  end.setDate(end.getDate() + (Number.isFinite(period) ? period : 0));
  const today = new Date();
  today.setHours(0,0,0,0);
  const remaining = Math.ceil((end.getTime() - today.getTime()) / 86400000);
  if (!Number.isFinite(remaining)) return {state:"expired",remaining:0,end};
  if (remaining < 0) return {state:"expired",remaining,end};
  if (remaining <= 7) return {state:"expiring",remaining,end};
  return {state:"active",remaining,end};
}

function warrantyStatusLabel(state) {
  if (state === "expiring") return t("statusExpiring");
  if (state === "expired") return t("statusExpired");
  return t("statusActive");
}

function renderWarranties() {
  const filter = $("#warrantyFilter").value;
  const records = toArray(warranties).filter((record) => record && typeof record === "object" && (filter === "ALL" || warrantyState(record).state === filter)).sort((a,b) => toText(b.repairDate).localeCompare(toText(a.repairDate)));
  if (!records.length) {
    $("#warrantyList").innerHTML = `<div class="no-records">${escapeHtml(t("noWarranties"))}</div>`;
  } else {
    $("#warrantyList").innerHTML = records.map((record) => {
      const {state,remaining,end} = warrantyState(record);
      const dateLabel = end.toLocaleDateString(getLanguage() === "vi" ? "vi-VN" : "en-US");
      const remainingLabel = state === "expired" ? t("expiredFor", {count:Math.abs(remaining)}) : t("daysLeft", {count:remaining});
      return `<article class="warranty-item" data-warranty-id="${escapeHtml(record.id)}">
        <div class="warranty-item-head"><div><h4>${escapeHtml(record.model)} · ${escapeHtml(record.imei)}</h4><p>${escapeHtml(record.service)}</p></div><span class="status-pill status-${state}">${escapeHtml(warrantyStatusLabel(state))}</span></div>
        <p>${escapeHtml(record.customer || "—")} · ${escapeHtml(record.repairDate)} · ${escapeHtml(remainingLabel)}</p>
        <p>${escapeHtml(t("warrantyDate"))}: ${escapeHtml(dateLabel)} · ${escapeHtml(record.period)} ${escapeHtml(t("days"))}</p>
        <div class="warranty-tools"><button type="button" data-action="receipt" data-id="${escapeHtml(record.id)}">${escapeHtml(t("copyReceipt"))}</button><button type="button" data-action="delete-warranty" data-id="${escapeHtml(record.id)}">${escapeHtml(t("delete"))}</button></div>
      </article>`;
    }).join("");
  }
  updateStats();
}

function renderAll() {
  renderFilters();
  renderCases();
  renderWarranties();
}

function populateAiSettings() {
  $("#aiProvider").value = aiConfig.provider;
  $("#aiModel").value = aiConfig.model;
  $("#aiKey").value = aiConfig.apiKey;
  $("#autoSearchOnMiss").checked = aiConfig.autoSearchOnMiss;
  $("#autoSave").checked = aiConfig.autoSave;
  $("#autoUpdateExisting").checked = aiConfig.autoUpdateExisting;
}

function openAiSettings() {
  populateAiSettings();
  $("#aiSettingsModal").showModal();
}

function switchTab(name) {
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === name));
  $$(".tab-panel").forEach((panel) => {
    const active = panel.id === `panel-${name}`;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
}

function closeOpenDialogs() {
  $$("dialog[open]").forEach((dialog) => dialog.close());
}

function findMatchingCase(aiCase, query) {
  const normalize = (text) => toText(text).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const aiTitle = normalize(aiCase.title);
  const queryNorm = normalize(query);
  const tokens = (text) => new Set(normalize(text).split(/\s+/).filter((word) => word.length > 2));
  const aiTokens = tokens(`${toText(aiCase.title)} ${toText(query)}`);
  let best = null;
  let bestScore = 0;
  for (const item of toArray(cases).filter((entry) => entry && typeof entry === "object")) {
    const title = normalize(item.title);
    if (title === aiTitle || (title.length > 8 && (title.includes(aiTitle) || aiTitle.includes(title)))) return item;
    const existingTokens = tokens(item.title);
    let shared = 0;
    for (const token of aiTokens) if (existingTokens.has(token)) shared += 1;
    const score = shared / Math.max(1, Math.min(aiTokens.size, existingTokens.size));
    if (score > bestScore) { best = item; bestScore = score; }
    if (queryNorm && normalize(item.title).includes(queryNorm)) return item;
  }
  return bestScore >= 0.62 ? best : null;
}

function mergeAiResearch(aiCase, query) {
  const match = aiConfig.autoUpdateExisting ? findMatchingCase(aiCase, query) : null;
  const now = new Date().toISOString();
  let selected;
  if (match) {
    const oldModels = toArray(match.models).map((value) => toText(value)).filter(Boolean);
    const newModels = toArray(aiCase.models).map((value) => toText(value)).filter(Boolean);
    match.models = [...new Set([...oldModels, ...newModels])];
    const analysisText = toText(aiCase.analysis);
    const analysisNote = analysisText ? `[AI Update] ${analysisText}` : "";
    const existingAnalysis = toText(match.analysis);
    if (analysisNote && !existingAnalysis.includes(analysisNote)) match.analysis = [existingAnalysis,analysisNote].filter(Boolean).join("\n\n");
    const solutionNotes = toArray(aiCase.solution).map((step) => `[AI Update] ${toText(step)}`).filter((step) => step !== "[AI Update] ");
    const existingSolution = toArray(match.solution).map((step) => toText(step)).filter(Boolean);
    match.solution = [...existingSolution, ...solutionNotes.filter((step) => !existingSolution.includes(step))];
    const oldSymptoms = toArray(match.symptoms).map((value) => toText(value)).filter(Boolean);
    const newSymptoms = toArray(aiCase.symptoms).map((value) => toText(value)).filter(Boolean);
    match.symptoms = [...new Set([...oldSymptoms, ...newSymptoms])];
    const metrics = toText(aiCase.metrics);
    if (metrics) match.metrics = [toText(match.metrics),`[AI Update] ${metrics}`].filter(Boolean).join("\n\n");
    match.updatedAt = now;
    selected = match;
  } else {
    selected = {...aiCase,id:`ai-${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,createdAt:now,updatedAt:now};
    cases.unshift(selected);
  }
  return {selected,updated:Boolean(match)};
}

async function runResearch(query, {sourceLog = "", manual = false, auto = false} = {}) {
  const researchQuery = toText(query);
  if (!aiConfig.apiKey) { showToast(t("noApiKey"),"error"); return; }
  if (!researchQuery.trim()) { showToast(t("noQuery"),"error"); return; }
  if (auto && researchQuery.trim().length < 8) return;
  if (auto && researchedQueries.has(researchQuery)) return;
  if (auto) researchedQueries.add(researchQuery);
  showToast(`${t("researching")} ${aiConfig.provider === "openai" ? "OpenAI" : "Gemini"} · ${aiConfig.model}`,"info",t("aiResearchTitle"));
  try {
    const aiCase = await researchRepairCase(aiConfig,researchQuery,toText(sourceLog),getLanguage());
    if (!aiConfig.autoSave) {
      showToast(t("researchNotSaved"),"info");
      return;
    }
    const {selected,updated} = mergeAiResearch(aiCase,query);
    await storage.saveCases(cases);
    renderAll();
    showToast(updated ? t("researchUpdated") : t("researchSaved"),"success");
    openCaseDetail(selected.id);
  } catch (error) {
    showToast(error.message || t("researchError"),"error",t("toastError"));
  }
}

function checkAutoSearch(triggerNow = false) {
  window.clearTimeout(autoSearchTimer);
  const rawQuery = $("#globalSearchInput").value;
  const query = rawQuery.trim();
  renderCases();
  if (!aiConfig.autoSearchOnMiss || !aiConfig.apiKey || query.length < 8) return;
  const hasMatches = cases.some((item) => matchesSearch(item,query));
  if (hasMatches || researchedQueries.has(rawQuery)) return;
  const run = () => {
    if ($("#globalSearchInput").value !== rawQuery) return;
    const stillMiss = !cases.some((item) => matchesSearch(item,query));
    if (stillMiss) runResearch(rawQuery,{auto:true});
  };
  if (triggerNow) run();
  else autoSearchTimer = window.setTimeout(run,1200);
}

function setDuplicateAlert() {
  const value = toText($("#warrantyForm").elements.imei.value).trim().toLowerCase();
  const duplicate = toArray(warranties).some((record) => record && toText(record.imei).trim().toLowerCase() === value);
  const banner = $("#duplicateAlert");
  banner.hidden = !value || !duplicate;
  banner.textContent = duplicate ? t("duplicateImei") : "";
  $("#warrantyForm").elements.imei.setCustomValidity(duplicate ? t("duplicateImei") : "");
}

async function saveWarranty(event) {
  event.preventDefault();
  setDuplicateAlert();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const record = {
    id:`warranty-${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
    imei:String(data.get("imei")).trim(),model:String(data.get("model")).trim(),customer:String(data.get("customer")).trim(),
    repairDate:String(data.get("repairDate")),service:String(data.get("service")).trim(),period:Number(data.get("period")),
    notes:String(data.get("notes")).trim(),createdAt:new Date().toISOString()
  };
  warranties.unshift(record);
  try {
    await storage.saveWarranties(warranties);
    form.reset();
    form.elements.repairDate.value = new Date().toISOString().slice(0,10);
    form.elements.period.value = "30";
    $("#duplicateAlert").hidden = true;
    renderWarranties();
    showToast(t("warrantySaved"),"success");
  } catch (error) {
    warranties = await storage.getWarranties();
    showToast(error.message,"error",t("toastError"));
  }
}

async function handleWarrantyAction(button) {
  const record = warranties.find((item) => item.id === button.dataset.id);
  if (!record) return;
  if (button.dataset.action === "delete-warranty") {
    if (!window.confirm(t("confirmDelete"))) return;
    warranties = warranties.filter((item) => item.id !== record.id);
    try { await storage.saveWarranties(warranties); renderWarranties(); showToast(t("warrantyDeleted"),"success"); }
    catch (error) { showToast(error.message,"error",t("toastError")); }
  } else if (button.dataset.action === "receipt") {
    const {end} = warrantyState(record);
    const receipt = `BoardLab — ${t("warrantyTitle")}\n${t("imeiSerial")}: ${record.imei}\n${t("deviceModel")}: ${record.model}\n${t("customerPhone")}: ${record.customer || "—"}\n${t("repairDate")}: ${record.repairDate}\n${t("repairService")}: ${record.service}\n${t("warrantyPeriod")}: ${record.period} ${t("days")}\n${t("warrantyDate")}: ${end.toISOString().slice(0,10)}\n${t("technicianNotes")}: ${record.notes || "—"}`;
    try { await navigator.clipboard.writeText(receipt); showToast(t("copied"),"success"); }
    catch (error) { showToast(`${t("copyReceipt")}: ${error.message}`,"error",t("toastError")); }
  }
}

function renderPanicResults(result) {
  const tokens = toArray(result?.tokens);
  const rules = toArray(result?.rules).filter((rule) => rule && typeof rule === "object");
  const tokenMarkup = tokens.length ? `<div class="token-list">${tokens.map((token) => `<span class="pill">${escapeHtml(token)}</span>`).join("")}</div>` : `<p class="muted">${escapeHtml(t("panicNoMatch"))}</p>`;
  const rulesMarkup = rules.length ? rules.map((rule) => `<article class="rule-result"><h4>${escapeHtml(rule.title)}</h4><p><strong>${escapeHtml(t("likelyCause"))}:</strong> ${escapeHtml(rule.cause)}</p><strong>${escapeHtml(t("repairSteps"))}</strong>${listMarkup(rule.steps,true)}</article>`).join("") : `<article class="rule-result"><p>${escapeHtml(toText(result?.message) || t("panicNoMatch"))}</p></article>`;
  const panicString = toText(result?.panicString);
  $("#panicResults").innerHTML = `<strong>${escapeHtml(t("panicTokens"))}</strong>${tokenMarkup}${panicString ? `<p><strong>panicString:</strong> ${escapeHtml(panicString)}</p>` : ""}${rulesMarkup}`;
}

async function init() {
  applyTranslations();
  $("#languageSelect").value = getLanguage();
  applyTheme();
  const mode = await storage.init();
  $("#dbStatus").textContent = `• ${mode}`;
  cases = await storage.getCases();
  warranties = await storage.getWarranties();
  renderAll();
  $("#warrantyForm").elements.repairDate.value = new Date().toISOString().slice(0,10);

  $("#languageSelect").addEventListener("change", (event) => {
    setLanguage(event.target.value);
    applyTranslations();
    applyTheme();
    renderAll();
    if ($("#caseDetailModal").open) {
      const id = $("#detailContent input[type=file]")?.dataset.caseId;
      if (id) openCaseDetail(id);
    }
  });
  $("#themeToggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("w_repair_theme_v1",theme);
    applyTheme();
  });
  $("#openAiSettings").addEventListener("click",openAiSettings);
  $("#aiProvider").addEventListener("change", (event) => {
    const oldDefault = aiConfig.provider === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash";
    if ($("#aiModel").value.trim() === oldDefault) $("#aiModel").value = event.target.value === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash";
  });
  $("#aiSettingsForm").addEventListener("submit",(event) => {
    event.preventDefault();
    aiConfig = saveAiConfig({
      provider:$("#aiProvider").value,model:$("#aiModel").value,apiKey:$("#aiKey").value,
      autoSearchOnMiss:$("#autoSearchOnMiss").checked,autoSave:$("#autoSave").checked,
      autoUpdateExisting:$("#autoUpdateExisting").checked
    });
    $("#aiSettingsModal").close();
    updateStats();
    showToast(t("saveSettings"),"success");
  });
  $$(".close-modal").forEach((button) => button.addEventListener("click",() => button.closest("dialog").close()));
  $$(".tab").forEach((button) => button.addEventListener("click",() => switchTab(button.dataset.tab)));
  $("#globalSearchInput").addEventListener("input",() => checkAutoSearch(false));
  $("#globalSearchInput").addEventListener("keydown",(event) => {
    if (event.key === "Enter") { event.preventDefault(); checkAutoSearch(true); }
  });
  $("#brandFilter").addEventListener("change",renderCases);
  $("#categoryFilter").addEventListener("change",renderCases);
  $("#caseGrid").addEventListener("click",(event) => {
    const card = event.target.closest("[data-case-id]");
    if (card) openCaseDetail(card.dataset.caseId);
  });
  $("#caseGrid").addEventListener("keydown",(event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-case-id]")) {
      event.preventDefault();
      openCaseDetail(event.target.dataset.caseId);
    }
  });
  $("#detailContent").addEventListener("change",async (event) => {
    if (event.target.id !== "caseImageUpload" || !event.target.files?.[0]) return;
    const caseId = event.target.dataset.caseId;
    try {
      const imageData = await compressImageFile(event.target.files[0]);
      const item = cases.find((entry) => entry.id === caseId);
      if (!item) return;
      item.imageData = imageData;
      item.updatedAt = new Date().toISOString();
      await storage.saveCases(cases);
      renderCases();
      openCaseDetail(caseId);
    } catch (error) { showToast(`${t("invalidImage")} ${error.message}`,"error",t("toastError")); }
  });
  $("#manualResearchButton").addEventListener("click",() => {
    const query = $("#globalSearchInput").value.trim();
    if (!query) { $("#globalSearchInput").focus(); showToast(t("noQuery"),"error"); return; }
    runResearch(query,{manual:true});
  });
  $("#emptyResearchButton").addEventListener("click",() => runResearch($("#globalSearchInput").value.trim(),{manual:true}));
  $("#analyzePanicButton").addEventListener("click",() => {
    const log = $("#panicInput").value;
    if (!log.trim()) { showToast(t("panicEmpty"),"error"); return; }
    renderPanicResults(analyzePanicLog(log));
  });
  $("#panicFile").addEventListener("change",async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try { $("#panicInput").value = await file.text(); renderPanicResults(analyzePanicLog($("#panicInput").value)); }
    catch (error) { showToast(error.message,"error",t("toastError")); }
  });
  $("#panicResearchButton").addEventListener("click",() => {
    const log = $("#panicInput").value.trim();
    if (!log) { showToast(t("panicEmpty"),"error"); return; }
    const analysis = analyzePanicLog(log);
    const context = analysis.tokens.length ? analysis.tokens.join(", ") : "panic-full log";
    const query = `${t("panicAiPrompt")} Hardware clues: ${context}.`;
    runResearch(query,{sourceLog:log.slice(0,30000),manual:true});
  });
  $("#warrantyForm").addEventListener("submit",saveWarranty);
  $("#warrantyForm").elements.imei.addEventListener("input",setDuplicateAlert);
  $("#warrantyFilter").addEventListener("change",renderWarranties);
  $("#warrantyList").addEventListener("click",(event) => {
    const button = event.target.closest("button[data-action]");
    if (button) handleWarrantyAction(button);
  });
  $$(".period-chips button").forEach((button) => button.addEventListener("click",() => {
    $("#warrantyForm").elements.period.value = button.dataset.period;
  }));
  $("#exportButton").addEventListener("click",async () => {
    try {
      const data = await storage.exportData();
      const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `boardlab-backup-${new Date().toISOString().slice(0,10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      showToast(t("exportDone"),"success");
    } catch (error) { showToast(error.message,"error",t("toastError")); }
  });
  $("#importButton").addEventListener("click",() => $("#importFile").click());
  $("#importFile").addEventListener("change",async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await storage.importData(JSON.parse(await file.text()));
      cases = await storage.getCases();
      warranties = await storage.getWarranties();
      aiConfig = loadAiConfig();
      populateAiSettings();
      renderAll();
      showToast(t("importDone"),"success");
    } catch (error) { showToast(`${t("importInvalid")} ${error.message}`,"error",t("toastError")); }
    finally { event.target.value = ""; }
  });
  $("#resetButton").addEventListener("click",async () => {
    if (!window.confirm(t("confirmReset"))) return;
    try {
      await storage.resetSamples();
      cases = await storage.getCases();
      warranties = await storage.getWarranties();
      researchedQueries.clear();
      renderAll();
      showToast(t("samplesReset"),"success");
    } catch (error) { showToast(error.message,"error",t("toastError")); }
  });
  document.addEventListener("keydown",(event) => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT","TEXTAREA","SELECT"].includes(target.tagName));
    if ((event.key === "/" && !typing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      $("#globalSearchInput").focus();
      $("#globalSearchInput").select();
    }
    if (event.key === "Escape") closeOpenDialogs();
  });
}

init().catch((error) => {
  console.error("BoardLab startup failed",error);
  showToast(`${t("loading")} ${error.message}`,"error",t("toastError"));
});
