const diagrams = {
  power_main:{title:"Power / PMIC",nodes:[["BAT","Battery"],["PROT","Protection"],["PMIC","PMIC"],["MAIN","VDD_MAIN"],["SYS","System rails"]]},
  charging_usb:{title:"USB / Charging",nodes:[["PORT","USB port"],["VBUS","VBUS"],["CHG","Charge IC"],["BATT","Battery"],["DATA","USB data"]]},
  display_touch:{title:"Display / Touch",nodes:[["PANEL","Display"],["CONN","Connector"],["RAIL","Display rails"],["TOUCH","Touch IC"],["SOC","AP / SoC"]]},
  baseband_rf:{title:"Baseband / RF",nodes:[["ANT","Antenna"],["RF","RF front-end"],["BB","Baseband"],["CLK","Clock + rails"],["SIM","SIM / modem"]]},
  panic_sensor:{title:"Sensor / Panic",nodes:[["FLEX","Sensor flex"],["CONN","Connector"],["BUS","I2C / SPI"],["AOP","AOP / SMC"],["LOG","Panic log"]]},
  audio_cam:{title:"Audio / Camera",nodes:[["MOD","Module"],["CONN","Connector"],["BUS","I2C / SPI"],["PWR","Power rails"],["AP","AP / Codec"]]}
};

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

function escapeXml(value) {
  return toText(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[char]));
}

export function renderDiagram(diagramKey, metrics = "", compact = false) {
  const diagram = diagrams[toText(diagramKey)] || diagrams.power_main;
  const width = 620;
  const height = compact ? 150 : 190;
  const margin = 30;
  const count = diagram.nodes.length;
  const gap = (width - margin * 2) / count;
  const nodeWidth = Math.min(93, gap - 10);
  const y = compact ? 42 : 50;
  const nodes = diagram.nodes.map(([key,label], index) => {
    const x = margin + gap * index + (gap - nodeWidth) / 2;
    return `<g><rect x="${x}" y="${y}" width="${nodeWidth}" height="42" rx="8" fill="#192b3e" stroke="#36506b"/><text x="${x + nodeWidth/2}" y="${y + 17}" text-anchor="middle" fill="#70e0bf" font-size="9" font-weight="700">${escapeXml(key)}</text><text x="${x + nodeWidth/2}" y="${y + 31}" text-anchor="middle" fill="#d3deeb" font-size="8">${escapeXml(label)}</text>${index < count-1 ? `<path d="M${x+nodeWidth+3} ${y+21}h${gap-nodeWidth-8}" stroke="#59748e" stroke-width="1.5"/><path d="M${x+gap-10} ${y+17}l5 4-5 4" fill="none" stroke="#59748e" stroke-width="1.5"/>` : ""}</g>`;
  }).join("");
  const textMetrics = toText(metrics);
  const metricText = textMetrics.length > 96 ? `${textMetrics.slice(0,93)}…` : textMetrics;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(diagram.title)} block diagram"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#122238"/><stop offset="1" stop-color="#0d1727"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#bg)"/><text x="20" y="23" fill="#a9bdd3" font-family="system-ui,sans-serif" font-size="10" font-weight="700">${escapeXml(diagram.title)} · BOARD-LEVEL REFERENCE</text>${nodes}<text x="20" y="${height-17}" fill="#9db0c7" font-family="system-ui,sans-serif" font-size="9">${escapeXml(metricText)}</text></svg>`;
}

export function getDiagramTitle(diagramKey) {
  return (diagrams[toText(diagramKey)] || diagrams.power_main).title;
}
