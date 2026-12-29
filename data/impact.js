/* MindBridge — impact figures that cannot be counted from the map data.
   Fill in real numbers as they are recorded. null = not reported yet: the page then says so
   and shows the target only. Never enter an estimate.
   sample: true means the numbers below are PLACEHOLDERS: the page then labels every one of them
   "示例数据 / Sample data". Replace them with real counts and set sample to false. */
window.MB_IMPACT = {
  updated: "2026-12",
  sample: true,
  measures: {
    mapsPrinted: null,      // hand-drawn maps printed
    mapsDistributed: 120,   // maps actually handed out or picked up (plan target: 500+)
    pickupPoints: 4,        // shops / community centres that stock the map
    shopVisits: null,       // shop visits by the project team for the survey
    tipsReceived: null,     // suggestions and corrections received through the form
    volunteers: 15          // people who have helped check or build the map
  },
  log: [
    { date: "2025-12", zh: "一则北京义工团体招募自闭症儿童陪伴志愿者的帖子，成为 MindBridge 的起点。", en: "A Beijing volunteer group's call for people to accompany autistic children becomes the starting point for MindBridge." },
    { date: "2026-10", zh: "MindBridge 双语网站上线。", en: "The bilingual MindBridge website goes live." },
    { date: "2026-12", zh: "星光地图上线：公益门店、包容就业与教育支持三类地点，每个地点都附公开来源。", en: "The Starlight Map goes live with shops, inclusive employment and education support, every place citing a public source." },
    { date: "2026-12", zh: "新增地点详情页、可打印的福建手绘地图和线索提交表单。", en: "Place pages, a printable hand-drawn Fujian map and a tip form are added." }
  ]
};
