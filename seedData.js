const categoryDetails = {
  Power: {
    diagramKey:"power_main", metrics:"PP_VDD_MAIN: 3.8–4.2 V; battery input diode reference 0.30–0.55 V; standby current typically below 80 mA.",
    analysis:"Trace the battery-to-PMIC path and compare resistance to ground with a known-good board. A low reading can indicate a shorted rail; a normal reading with no boot points toward enable, clock, or sequence faults.",
    solution:["Disconnect the battery and inspect the connector, shield edges, and board for liquid or impact damage.","Measure resistance to ground on PP_VDD_MAIN and the affected secondary rails; compare in Diode Mode with a known-good reference.","Use a current-limited bench supply at the battery input and note the idle draw and thermal hotspot without exceeding the board's normal input range.","Follow the schematic from battery connector through the protection element to PMIC output; verify enable, clock, and power-good signals.","Isolate a shorted branch by lifting its series component, replace the confirmed failed component, then retest boot and standby current."]
  },
  Charging: {
    diagramKey:"charging_usb", metrics:"VBUS: 4.75–5.25 V at connector; USB-C PD varies by negotiation; PP_BATT typically 3.6–4.4 V; check connector pins in Diode Mode.",
    analysis:"A charging symptom can originate at the port, protection/filter network, charge controller, battery sense line, or software handshake. Confirm VBUS reaches the board before replacing an IC.",
    solution:["Inspect the port under magnification for debris, bent contacts, corrosion, and cracked solder joints.","Verify charger and cable with a known-good set; measure VBUS at the connector and after its protection/filter components.","Check CC/ID, SCL/SDA and battery thermistor/sense lines for open circuits or abnormal Diode Mode readings.","Compare input current and charge-state behavior with a known-good battery; inspect the charge controller for abnormal heating.","Repair the confirmed port, filter, connector joint, or failed component; verify wired data, negotiated charging, and thermal stability."]
  },
  Display: {
    diagramKey:"display_touch", metrics:"Display supply rails vary by model; verify panel power and ELVDD/ELVSS against the exact schematic; check connector-side Diode Mode symmetry.",
    analysis:"Image and touch failures commonly involve flex/connector damage, display power rails, backlight circuitry, or panel data paths. Separate a known-good display test from board-level measurements.",
    solution:["Inspect and clean the display connector; check for bent pins, missing pads, liquid residue, and damage from prior work.","Test with a verified compatible display assembly and record whether image, backlight, and touch fail independently.","Measure model-specific display rails and, where applicable, backlight and ELVDD/ELVSS outputs against the schematic.","Check connector filters and series components for open lines; compare relevant diode readings with a known-good board.","Replace only the confirmed damaged component or connector, then verify image, brightness, touch coverage, and sleep/wake behavior."]
  },
  Baseband: {
    diagramKey:"baseband_rf", metrics:"Baseband and RF rails are model-specific; verify PP_*_BASEBAND supply sequence, clock, and antenna path; do not infer a fault from one resistance reading.",
    analysis:"No Service or missing modem identity can be caused by software, antenna/coax faults, baseband power/clock, interconnect damage, or storage/baseband pairing issues. Preserve device data and confirm software state first.",
    solution:["Confirm the reported modem firmware/IMEI state and rule out carrier, SIM, and software configuration issues.","Inspect antenna contacts, coax cables, RF shields, and board-to-board interconnects for damage or corrosion.","Check model-specific baseband supply rails, clock presence, reset, and enable signals using the schematic and appropriate instruments.","Compare connector-side Diode Mode readings on the suspect RF/baseband paths with a known-good board.","Repair the verified interconnect, filter, or power fault; after reassembly verify modem identity, registration, call, and data."]
  },
  FaceID_Sensor: {
    diagramKey:"panic_sensor", metrics:"Sensor rails and I2C lines are model-specific; check supply stability, I2C pull-ups, and connector diode references before replacing paired components.",
    analysis:"Face ID or proximity/ambient sensor faults often follow flex damage, liquid intrusion, connector work, or an interrupted sensor bus. Some components are security-paired; avoid indiscriminate replacement.",
    solution:["Inspect the original sensor flexes and board connector under magnification; check for torn flex, corrosion, and displaced components.","Test with a known-good non-paired part only where the model supports it; preserve original paired components.","Measure sensor supply rails, I2C pull-ups, and continuity from connector to the first filter/series resistor.","Compare Diode Mode readings against a known-good board and inspect for shorts caused by conductive debris or liquid damage.","Repair the confirmed flex, connector, or discrete bus fault; retest Face ID/proximity while maintaining original paired hardware."]
  },
  Panic: {
    diagramKey:"panic_sensor", metrics:"Correlate panic string with model-specific sensor, AOP, SEP, SMC and watchdog rails; check current draw and connector-side diode readings.",
    analysis:"A panic log is a clue, not a component-level diagnosis. Repeated sensor bus timeouts and watchdog resets can result from a failed peripheral, flex, connector, power rail, or board interconnect.",
    solution:["Save the complete panic-full log and note frequency, trigger conditions, recent repairs, and the exact device model.","Identify the panicString, sensor token, and backtrace context; compare repeated logs rather than relying on one keyword.","Inspect the implicated sensor flex, connector, and local board area for damage; test with a known-good compatible peripheral where appropriate.","Verify its supply, reset, clock, and I2C/SPI lines against the exact schematic; compare Diode Mode to a reference board.","Repair the confirmed path and run repeated sleep/wake, camera/sensor, and restart tests; collect a fresh log to confirm the panic has stopped."]
  },
  Audio_Camera: {
    diagramKey:"audio_cam", metrics:"Audio/camera rails and I2C/SPI paths vary by model; check connector diode symmetry, supply ripple, and module operation with known-good parts.",
    analysis:"Audio or camera symptoms may be caused by the module, flex, connector, codec/ISP supply, bus filters, or shared power domains. Establish which function fails before board-level rework.",
    solution:["Confirm the failing feature, app/OS behavior, and whether the fault affects one or multiple audio/camera functions.","Inspect module flexes, connectors, shields, and nearby components for impact or liquid damage; test a known-good compatible module.","Verify relevant module supply rails and I2C/SPI control lines; check filters and series resistors for opens or shorts.","Compare Diode Mode readings on affected lines to a reference board and check for rail collapse during module activation.","Repair the confirmed module, connector, filter, or power issue; verify all camera modes, microphones, speakers, and recording."]
  }
};

const catalog = [
  ["Power","iPhone","iPhone 12 no power after drop","iPhone 12","No boot after impact; board draws a brief pulse then returns to zero."],
  ["Power","Samsung","Galaxy S21 intermittent restart under load","Galaxy S21","Restarts during camera use; battery voltage is stable."],
  ["Power","Android (OPPO/Xiaomi)","Xiaomi Redmi Note 10 dead with low input resistance","Redmi Note 10","Bench supply current rises immediately and a local area warms."],
  ["Power","iPhone","iPhone 13 Pro boot loop after liquid exposure","iPhone 13 Pro","Repeating Apple logo after liquid exposure; standby current is elevated."],
  ["Power","Samsung","Galaxy A52 no standby current after connector repair","Galaxy A52","No boot and no standby draw after a prior battery connector replacement."],
  ["Charging","iPhone","iPhone 11 charges only at cable angle","iPhone 11","Charging connects intermittently when the Lightning cable is moved."],
  ["Charging","Samsung","Galaxy S22 USB-C port has VBUS but no charge","Galaxy S22","5 V reaches the port; charging icon does not appear."],
  ["Charging","Android (OPPO/Xiaomi)","OPPO Reno 6 slow charging and port heat","OPPO Reno 6","Input current remains low and the USB port warms during use."],
  ["Charging","iPhone","iPhone 14 Pro wireless charging not detected","iPhone 14 Pro","Wired charging works; wireless coil is not detected."],
  ["Charging","Samsung","Galaxy A13 no fast charge after port replacement","Galaxy A13","Basic charge works but USB-C PD negotiation does not."],
  ["Display","iPhone","iPhone 12 black screen with phone still booting","iPhone 12","Phone vibrates and connects to a computer but display stays black."],
  ["Display","Samsung","Galaxy S20 OLED flicker after frame repair","Galaxy S20","Display flickers at low brightness after a frame replacement."],
  ["Display","Android (OPPO/Xiaomi)","Xiaomi Mi 11 touch dead on lower edge","Mi 11","Image is clear but a horizontal touch region is unresponsive."],
  ["Display","iPhone","iPhone 8 backlight absent after screen replacement","iPhone 8","Image is faintly visible under a flashlight; backlight is absent."],
  ["Display","Samsung","Galaxy Note 20 green line with normal touch","Galaxy Note 20","A persistent vertical green line appears while touch remains functional."],
  ["Baseband","iPhone","iPhone 12 no service after board separation repair","iPhone 12","Modem firmware is missing and cellular service is unavailable."],
  ["Baseband","Samsung","Galaxy S21 baseband unknown after liquid damage","Galaxy S21","Baseband identity is unavailable after corrosion near the RF shield."],
  ["Baseband","Android (OPPO/Xiaomi)","OPPO A74 intermittent SIM detection","OPPO A74","SIM status changes when the frame flex is pressed."],
  ["Baseband","iPhone","iPhone 11 weak signal after housing swap","iPhone 11","Cellular signal is weak while Wi-Fi and Bluetooth function normally."],
  ["Baseband","Samsung","Galaxy A52 no mobile data with stable calls","Galaxy A52","Voice calls work but mobile data drops intermittently."],
  ["FaceID_Sensor","iPhone","iPhone 13 Face ID unavailable after earpiece flex damage","iPhone 13","Face ID stopped working after the upper flex was torn during service."],
  ["FaceID_Sensor","Samsung","Galaxy S22 proximity sensor remains active during calls","Galaxy S22","Screen does not turn off reliably during a phone call."],
  ["FaceID_Sensor","Android (OPPO/Xiaomi)","Xiaomi 11T proximity sensor fails calibration","Xiaomi 11T","Display wakes against the cheek and proximity calibration fails."],
  ["FaceID_Sensor","iPhone","iPhone XR ambient light sensor causes dim display","iPhone XR","Auto-brightness remains low after display replacement."],
  ["FaceID_Sensor","Samsung","Galaxy S21 front sensor bus timeout","Galaxy S21","Front sensor functions fail together after a connector impact."],
  ["Panic","iPhone","iPhone 13 panic-full reports mic1 sensor timeout","iPhone 13","Repeated restart log includes mic1 and a sensor communication timeout."],
  ["Panic","iPhone","iPhone 12 panic log reports missing sensor prs0","iPhone 12","Unexpected restart repeats with prs0 missing from the sensor array."],
  ["Panic","iPhone","iPhone 11 watchdog reset with AOP timeout","iPhone 11","Panic log contains AOP timeout and watchdog termination."],
  ["Panic","iPhone","iPhone 14 panic-full references tg0B thermal sensor","iPhone 14","Repeated panic identifies tg0B during thermal monitoring."],
  ["Panic","iPhone","iPhone SE 2020 panic log shows SMC communication fault","iPhone SE (2nd gen)","Restart logs repeat an SMC communication or power-state fault."],
  ["Audio_Camera","iPhone","iPhone 12 rear camera not detected after drop","iPhone 12","Rear camera view is black while the front camera remains operational."],
  ["Audio_Camera","Samsung","Galaxy S21 microphone muffled after liquid ingress","Galaxy S21","Voice recording is faint and affected by corrosion near the lower mic."],
  ["Audio_Camera","Android (OPPO/Xiaomi)","Redmi Note 11 ultrawide camera fails to initialize","Redmi Note 11","Main camera works but ultrawide reports a camera error."],
  ["Audio_Camera","iPhone","iPhone 8 no audio during calls with working speaker","iPhone 8","Loudspeaker playback works but call recording has no microphone input."],
  ["Audio_Camera","Samsung","Galaxy A53 front camera intermittent after screen repair","Galaxy A53","Front camera disconnects when the display assembly is flexed."]
];

export const seedCases = catalog.map(([category, brand, title, model, symptom], index) => {
  const detail = categoryDetails[category];
  return {
    id:`seed-${String(index + 1).padStart(2, "0")}`,
    title, brand, category, models:[model], metrics:detail.metrics, diagramKey:detail.diagramKey,
    symptoms:[symptom, `Inspect ${category === "Power" ? "battery and PMIC sequence" : category === "Charging" ? "VBUS and connector path" : category === "Display" ? "panel connector and display rails" : category === "Baseband" ? "RF path and modem state" : category === "FaceID_Sensor" ? "sensor flex and I2C bus" : category === "Panic" ? "panicString and implicated sensor" : "module flex and local bus"} before replacing board components.`],
    analysis:`${detail.analysis} Case-specific clue: ${symptom}`,
    solution:[...detail.solution],
    imageData:null,
    createdAt:"2025-01-01T00:00:00.000Z",
    updatedAt:"2025-01-01T00:00:00.000Z"
  };
});

export const panicRules = [
  {id:"prs0",tokens:["prs0"],title:{vi:"Cảm biến áp suất / cụm cảm biến liên quan",en:"Pressure / related sensor assembly"},cause:{vi:"prs0 không phản hồi có thể do flex/cụm cảm biến, đầu nối, đường cấp nguồn hoặc bus I2C.",en:"An unresponsive prs0 can be caused by its flex/sensor assembly, connector, supply rail, or I2C bus."},steps:{vi:["Kiểm tra flex và đầu nối cảm biến; thử cụm tương thích đã biết tốt.","Đo rail cấp nguồn và đường I2C theo sơ đồ; so sánh Diode Mode."],en:["Inspect the sensor flex and connector; test a known-good compatible assembly.","Measure its supply and I2C lines against the schematic; compare Diode Mode readings."]}},
  {id:"tg0B",tokens:["tg0B"],title:{vi:"Cảm biến nhiệt TG0B",en:"TG0B thermal sensor"},cause:{vi:"Lỗi đọc nhiệt độ hoặc giao tiếp TG0B có thể gây panic; token đơn lẻ chưa xác định linh kiện hỏng.",en:"A TG0B read or communication fault can trigger a panic; the token alone does not identify a failed component."},steps:{vi:["Đối chiếu log đầy đủ và điều kiện nhiệt độ; kiểm tra pin/đầu nối liên quan.","Kiểm tra đường bus và rail cảm biến, tìm ăn mòn hoặc đứt mạch."],en:["Correlate the full log with temperature conditions; inspect related pins and connectors.","Check the sensor bus and supply for corrosion or opens."]}},
  {id:"mic1",tokens:["mic1"],title:{vi:"Microphone 1 / đường âm thanh",en:"Microphone 1 / audio path"},cause:{vi:"mic1 timeout thường hướng tới microphone/flex hoặc đường giao tiếp, không mặc định là codec.",en:"A mic1 timeout often points to the microphone/flex or communication path, not automatically the codec."},steps:{vi:["Thử ghi âm ở từng microphone và kiểm tra flex/đầu nối tương ứng.","Kiểm tra nguồn và bus I2C/SPI trên đúng model; so sánh đường tín hiệu."],en:["Test each microphone independently and inspect its flex and connector.","Check supply and I2C/SPI on the exact model; compare signal paths."]}},
  {id:"AOP",tokens:["AOP"],title:{vi:"Always-On Processor (AOP)",en:"Always-On Processor (AOP)"},cause:{vi:"AOP timeout có thể liên quan cảm biến luôn bật, bus, nguồn hoặc watchdog.",en:"An AOP timeout may involve an always-on sensor, bus, power rail, or watchdog."},steps:{vi:["Ghi nhận sensor list và backtrace; kiểm tra flex cảm biến sau sửa chữa gần đây.","Đo rail, reset và I2C/SPI theo sơ đồ; loại trừ ngoại vi chập."],en:["Review the sensor list and backtrace; inspect sensor flexes after recent repairs.","Measure rails, reset, and I2C/SPI per schematic; rule out a shorted peripheral."]}},
  {id:"SEP",tokens:["SEP"],title:{vi:"Secure Enclave Processor (SEP)",en:"Secure Enclave Processor (SEP)"},cause:{vi:"SEP trong log có thể phản ánh lỗi xác thực/giao tiếp hoặc nguồn; cần phân biệt panic phần mềm và board.",en:"SEP in a log can reflect authentication/communication or power issues; distinguish software panics from board faults."},steps:{vi:["Lưu log đầy đủ và xác nhận phiên bản iOS, thời điểm bắt đầu; thử khởi động/phục hồi theo quy trình dữ liệu an toàn.","Kiểm tra rail và đường giao tiếp liên quan trên schematic; không thay IC ghép cặp tùy tiện."],en:["Keep the full log and note iOS version/onset; follow data-safe boot or recovery checks.","Check related rails and communication paths; do not swap paired ICs indiscriminately."]}},
  {id:"SMC",tokens:["SMC"],title:{vi:"System Management Controller / mạch quản lý nguồn",en:"System Management Controller / power management"},cause:{vi:"SMC thường đi cùng trạng thái quản lý nguồn hoặc cảm biến; cần kiểm tra trình tự nguồn và đầu nối.",en:"SMC commonly relates to power-management state or sensors; inspect the power sequence and connectors."},steps:{vi:["Đo dòng chờ và kiểm tra dấu hiệu reset/watchdog lặp lại.","Kiểm tra rail nguồn, tín hiệu enable và bus cảm biến theo đúng model."],en:["Measure standby current and check for repeated reset/watchdog behavior.","Verify power rails, enable signals, and sensor buses for the exact model."]}},
  {id:"ANS2",tokens:["ANS2"],title:{vi:"NAND / lưu trữ ANS2",en:"NAND / ANS2 storage"},cause:{vi:"ANS2 có thể liên quan lỗi lưu trữ, nguồn NAND hoặc giao tiếp; sao lưu dữ liệu nếu thiết bị còn truy cập được.",en:"ANS2 may involve storage, NAND power, or communication; back up data if the device remains accessible."},steps:{vi:["Kiểm tra dung lượng/khởi động và lưu log; sao lưu trước thao tác có rủi ro dữ liệu.","Kiểm tra rail NAND và đường giao tiếp, mối hàn/interposer nếu model và lịch sử sửa chữa phù hợp."],en:["Check storage and boot behavior; retain logs and back up data before risky work.","Check NAND rails and interconnects; consider joints/interposer only when model and repair history support it."]}},
  {id:"WDOG",tokens:["WDOG","watchdog"],title:{vi:"Watchdog reset / treo tiến trình",en:"Watchdog reset / stalled process"},cause:{vi:"WDOG mô tả cơ chế reset, không chỉ ra một IC cụ thể. Tìm tiến trình hoặc sensor timeout xảy ra trước đó.",en:"WDOG describes the reset mechanism, not a specific IC. Look for the process or sensor timeout preceding it."},steps:{vi:["Đọc panicString, backtrace và sensor array; so sánh nhiều log theo thời gian.","Kiểm tra rail, clock và bus của nhóm phần cứng có lỗi trước watchdog."],en:["Read panicString, backtrace, and sensor array; compare multiple logs over time.","Check rails, clocks, and buses for hardware implicated before the watchdog."]}}
];

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

export const seedWarranties = [
  {id:"sample-warranty-1",imei:"DEMO-IPHONE-001",model:"iPhone 13 Pro",customer:"Sample customer A",repairDate:daysAgo(5),service:"Charging port and VBUS filter diagnosis",period:90,notes:"Sample record — fictional data only."},
  {id:"sample-warranty-2",imei:"DEMO-SAMSUNG-002",model:"Galaxy S22",customer:"Sample customer B",repairDate:daysAgo(27),service:"USB-C connector replacement",period:30,notes:"Sample record — fictional data only."},
  {id:"sample-warranty-3",imei:"DEMO-XIAOMI-003",model:"Redmi Note 11",customer:"Sample customer C",repairDate:daysAgo(12),service:"Camera module and connector service",period:180,notes:"Sample record — fictional data only."},
  {id:"sample-warranty-4",imei:"DEMO-IPHONE-004",model:"iPhone 11",customer:"Sample customer D",repairDate:daysAgo(210),service:"Audio line diagnosis",period:180,notes:"Sample record — fictional data only."},
  {id:"sample-warranty-5",imei:"DEMO-OPPO-005",model:"OPPO Reno 6",customer:"Sample customer E",repairDate:daysAgo(2),service:"Charging-path inspection",period:7,notes:"Sample record — fictional data only."}
];
