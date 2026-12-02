import { panicRules } from "./seedData.js";
import { getLanguage, t } from "./i18n.js";

const hardwareTokens = ["prs0","tg0B","mic1","AOP","SEP","SMC","ANS2","WDOG","PMU","Baseband","NVMe"];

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

function localized(value, language) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[language] ?? value.en ?? value.vi ?? "";
  }
  return value;
}

export function extractHardwareTokens(logText) {
  const text = toText(logText);
  const normalized = text.toLowerCase();
  return hardwareTokens.filter((token) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${token.toLowerCase()}([^a-z0-9]|$)`, "i");
    return pattern.test(normalized);
  });
}

export function analyzePanicLog(logText) {
  const text = toText(logText);
  const tokens = extractHardwareTokens(text);
  const lower = text.toLowerCase();
  const matchedRules = toArray(panicRules).filter((rule) => toArray(rule?.tokens).some((rawToken) => {
    const token = toText(rawToken);
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped.toLowerCase()}([^a-z0-9]|$)`, "i").test(lower);
  }));
  const panicString = text.match(/panicString["']?\s*[:=]\s*["']?([^"\r\n]+)/i)?.[1]?.trim();
  const language = getLanguage();
  return {
    tokens,
    panicString:panicString || "",
    rules:matchedRules.map((rule) => ({
      id:rule.id,
      title:toText(localized(rule.title, language)),
      cause:toText(localized(rule.cause, language)),
      steps:toArray(localized(rule.steps, language)).map((step) => toText(step)).filter(Boolean)
    })),
    rawLength:text.length,
    message:matchedRules.length ? "" : t("panicNoMatch")
  };
}
