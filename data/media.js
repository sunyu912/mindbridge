/* MindBridge — videos for places on the Starlight Map. Key = place id (data/map-places.js).
   accounts: the place's or its operator's OWN accounts, each named by a public source. p = channels | gzh | douyin | xhs |
             bilibili | kuaishou | youtube | instagram | facebook. No url (视频号, 公众号) = the page offers "copy name, search in the app".
   videos:   public video reports that play without login. mp4 / yt / bv = plays in the on-site player (only where the outlet
             serves the file to other sites); otherwise the card opens the original page. cover = assets/cover-<name>.jpg.
             Checked 2026-12. Never list personal accounts of staff or families. */
window.MB_MEDIA = {
  "fuzhou-xingdian-xinyuan": { videos: [
    { url: "http://fj.news.cn/20250402/2ce480248a404ecdae265537bb143209/c.html", mp4: "https://vodpub6.v.news.cn/yqfbzx-original/20250402/202504022ce480248a404ecdae265537bb143209_XxjnzxC007002_20250402_CBVFN0A001.mp4", title: "“星点心愿”：让“星星的孩子”成为一束光", outlet: "新华网", date: "2025-04" }] },
  "xiamen-xingkong-coffee-jimei": { videos: [
    { url: "https://www.xmtv.cn/xmtv/2024-03-27/1b50d40f3d0465a6.html", title: "厦门首家“星空咖啡”投入运营：店员均是孤独症青年", outlet: "厦门广电", date: "2024-03" },
    { url: "https://www.xmtv.cn/xmtv/2025-03-28/8f5002dcef89d105.html", title: "“星空咖啡”品牌，如何行稳致远？", outlet: "厦门电视台", date: "2025-03" }] },
  "xiamen-xingkong-coffee-siming": { videos: [
    { url: "https://www.xmtv.cn/xmtv/2025-03-28/8f5002dcef89d105.html", title: "“星空咖啡”品牌，如何行稳致远？", outlet: "厦门电视台", date: "2025-03" }] },
  "xiamen-xingkong-coffee-xiangan": { videos: [
    { url: "https://www.xmtv.cn/xmtv/2025-03-28/8f5002dcef89d105.html", title: "“星空咖啡”品牌，如何行稳致远？", outlet: "厦门电视台", date: "2025-03" }] },
  "xiamen-xingyunxing-yuxiu-donglu": { cover: "kiosk", videos: [
    { url: "https://www.xmtv.cn/xmtv/2024-04-08/cf3666aa573cdf1e.html", title: "开在地铁站里的爱心小店：来自“星星”的他们为您服务", outlet: "厦门广电", date: "2024-04" },
    { url: "https://www.xmtv.cn/xmtv/2025-04-02/52784091e2fe223a.html", title: "当“星星的孩子”走向职场", outlet: "厦门广电", date: "2025-04" }] },
  "xiamen-xingyunxing-houpu": { cover: "kiosk", videos: [
    { url: "https://www.xmtv.cn/xmtv/2025-03-18/45ebdda776c874ea.html", title: "两家地铁爱心小店今日开业：点亮更多“幸运星”", outlet: "厦门广电", date: "2025-03" },
    { url: "https://www.xmtv.cn/xmtv/2025-04-02/52784091e2fe223a.html", title: "当“星星的孩子”走向职场", outlet: "厦门广电", date: "2025-04" }] },
  "xiamen-xingyunxing-lianhua-lukou": { cover: "kiosk", videos: [
    { url: "https://www.xmtv.cn/xmtv/2025-03-18/45ebdda776c874ea.html", title: "两家地铁爱心小店今日开业：点亮更多“幸运星”", outlet: "厦门广电", date: "2025-03" }] },
  "ningde-ningai-space": { cover: "space", videos: [
    { url: "https://www.ndwww.cn/xw/ndxw/2026/0206/320785.shtml", mp4: "https://oss.ndhcw.cn/media/20260205/01ee01421fb28c9ba63b32be3ef566ea72.mp4", poster: "https://oss.ndhcw.cn/media/20260205/01ee01421fb28c9ba63b32be3ef566ea72.webp", title: "“情暖山海·福聚宁德”网络公益主题活动启幕", outlet: "宁德网", date: "2026-02" }] },
  "shanghai-ai-coffee": { videos: [
    { url: "https://tv.cctv.com/2018/12/31/VIDEE5fAjHzCKmIUSEFzfMf2181231.shtml", title: "《心理访谈》爱咖啡", outlet: "CCTV-12", date: "2018-12" },
    { url: "https://m.thepaper.cn/newsDetail_forward_2118233", mp4: "https://cloudvideo.thepaper.cn/video/fea69bf83211463a97e708e3e5f3f28b/sd/052e3ab1-bed8-4b54-b22a-c453b926650b-3a325573-1413-d859-8328-5c04c7b99711.mp4", title: "自闭症患者料理的“孤独咖啡馆”走红上海", outlet: "澎湃新闻", date: "2018-05" }] },
  "shanghai-queyi-qiangqiang": { cover: "space", accounts: [
    { p: "channels", name: "君爱公益" }, { p: "douyin", name: "君爱公益" }, { p: "gzh", name: "君爱公益" }] },
  "shenzhen-xihaner-carwash": { cover: "carwash", videos: [
    { url: "https://www.news.cn/politics/20260214/dc10126a936540c5ae84fcd5aa05637a/c.html", mp4: "https://vodpub6.v.news.cn/yqfbzx-original/20260214/202602145a88f10658e746628d1f7f0deb4b2e77_4e34bef16af446c9a1b1978452644dc8.mp4", poster: "https://vodpub6.v.news.cn/yqfbzx-original/20260214/image/a952d854-0cbe-41ce-a854-7debcc7b00cc.jpg", title: "10年洗了10多万台车，这群“喜憨儿”收获自信和尊严", outlet: "新华社", date: "2026-02" },
    { url: "https://www.douyin.com/video/7071162978711686413", dy: "7071162978711686413", title: "四年前催泪全网的他们，如今怎么样了", outlet: "抖音 · 二更", date: "2022-03" },
    { url: "https://www.douyin.com/video/7301594597837327657", dy: "7301594597837327657", title: "16位喜憨儿当洗车工，被央视点名表扬", outlet: "抖音 · 贵州省残联", date: "2023-11" },
    { url: "https://tv.cctv.cn/2024/07/02/VIDE9HirQZiOZlvOW4hZmQY1240702.shtml", title: "《24小时》遇见你：“喜憨儿”洗车行", outlet: "CCTV", date: "2024-07" }] },
  "guangzhou-xiafeng-xinghe": { videos: [
    { url: "https://www.gzwxb.gov.cn/context/contextId/216063", mp4: "https://cms.gzwxb.gov.cn/netcom/ueditor-file///video/20260518/1779093003155024643.mp4", title: "广州这家咖啡馆，为“星青年”打造社会融入场景", outlet: "广州日报", date: "2026-05" }] },
  "nanjing-amity-bakery": { cover: "bakery", accounts: [{ p: "bilibili", name: "爱德基金会", url: "https://space.bilibili.com/581637455" }], videos: [
    { url: "https://m.jstv.com/svideo/2026/7/29/1532124117810622464.html", title: "南京新街口地铁站新开了家不一般的面包店", outlet: "荔枝新闻", date: "2026-07" },
    { url: "https://www.bilibili.com/video/BV1oBMD6ZEyr/", bv: "BV1oBMD6ZEyr", title: "爱德面包坊开进新街口地铁站", outlet: "爱德基金会", date: "2026-08" }] },
  "hongkong-ibakery-kennedy-town": { cover: "bakery", accounts: [{ p: "youtube", name: "iBakery", url: "https://www.youtube.com/@ibakeryhk" }], videos: [
    { url: "https://www.youtube.com/watch?v=MnTHmN-jSyI", yt: "MnTHmN-jSyI", title: "iBakery 愛心烘焙之道", outlet: "iMoney 智富雜誌", date: "2016-08" },
    { url: "https://www.youtube.com/watch?v=N7CYmxd9Thc", yt: "N7CYmxd9Thc", title: "Pearl Report: A New Life", outlet: "TVB Pearl", date: "2016-05" }] },
  "hongkong-hongchi-pinehill": { cover: "bakery", accounts: [
    { p: "youtube", name: "匡智社會企業部", url: "https://www.youtube.com/channel/UC7VsK8V9q-Jx8uIObmP-HOA" },
    { p: "instagram", name: "hca_hongchi", url: "https://www.instagram.com/hca_hongchi/" },
    { p: "facebook", name: "匡智會", url: "https://www.facebook.com/HongChiAssociation/" }], videos: [
    { url: "https://www.youtube.com/watch?v=3r69cwGONyI", yt: "3r69cwGONyI", title: "Yahoo有心人：hc:Bakery", outlet: "Yahoo Hong Kong", date: "2020-02" }] }
};
