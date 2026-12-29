/* MindBridge — site settings. Edit the values here; no other file needs to change.

   siteUrl       Public address of the site. Used for QR codes on the printable map.
   tiandituKey   Browser key from https://console.tianditu.gov.cn (free). When set, the maps use
                 the 天地图 basemap, which loads reliably in mainland China. Empty = OpenStreetMap.
   formEndpoint  A URL that accepts a JSON POST (e.g. a Formspree form address). When set, the
                 "suggest a place" form sends submissions there.
   formUrl       Alternatively, the address of an external form (腾讯问卷, 金数据, Google Forms).
                 When set (and formEndpoint is empty), the form page offers it as the way to submit.
   With both empty, the form prepares the text for the visitor to copy; nothing is sent or stored. */
window.MB_CONFIG = {
  siteUrl: "https://mindbridge-75av.onrender.com",
  tiandituKey: "",
  formEndpoint: "https://mindbridge-tips.onrender.com/tips",
  formUrl: ""
};
