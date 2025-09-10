if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}

const STORE_KEY = "eh-config-v1";
const defaults = {
    primary: "911",
    police: "",
    fire: "",
    ambulance: "",
    coast: "",
    disaster: "",
    electric:"",
    confirm: true
};

const $ = (s) => document.querySelector(s);
let cfg = loadCfg()
let testMode = false;
let lastLocUrl = "";


function loadCfg() {
    try{
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    } catch {
        return { ...defaults };
    }      
}
function saveCfg(next) {
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
}

function setNetBadge() {
    const el = $("#netStatus");
    if (!el) return;
    if (navigator.online) { el.textContent = "Online"; el.className = "net ok"; }
    else { el.textContent = "Offline"; el.className = "net off"; }
}
window.addEventListener("online", setNetBadge);
window.addEventListener("offline", setNetBadge);

function sanitizeNum(n) { return (n || "").replace(/[^Id+]/g, ""); }
function fallback(n) {return sanitizeNum(n || cfg.primary || defaults.primary)}
function dial (n) {
    const num = sanitizeNum (n);
    if (!num) { alert("no number set"); return ;}
    if (cfg.confirm && ! confirm ('Call ${num}')) return;
    if (testMode) { alert('[Test Mode] Would call: ${num}'); return; }
    window.location.href = 'tel:${num}';
}
function sms(body, to = "") {
  const b = encodeURIComponent(body || "");
  const scheme = to ? 'sms:${to}' : "sms:";
  if (testMode) { alert('[Test Mode] Would open SMS:\n\n${decodeURIComponent(b)}'); return; }
  window.location.href = '${sheme}?body= ${b}';
}    
function mapslink (lat, lng) { return 'https:// maps.google.com/?q=${lat},${lng}'; }

document.AddEventListener("DOMContentLoaded", () => {
    setNetBadge();

   const testBtn = $("testMode");
   if (testBtn) {
    testBtn.addEventListener("click", () => {
        testMode = !testMode;
        testBtn.setAttribute("aria-pressed", String(testMode));
        testBtn.textContent = 'Test Mode: ${testMode ? "ON" : "OFF"}';
    });
   }

   const btnCallPrimary = $("#btnCallPrimary");
   if (btnCallPrimary) {
     btnCallPrimary.textContent = 'Call ${cfg.primary || defaults.primary}';
     btnCallPrimary.addEventListener("click", () => dial(cfg.primary));
   }
   const bindDial = (id, num) => { const el = $(id); if (el) el.addEventListener("click", () => dial(fallback(num))); };
   bindDial("#btnPolice", cfg.police);
   bindDial("btnFire", cfg.fire);
   bindDial("#btnAmbulance", cfg.ambulance);
   bindDial("btnCoastGuard", cfg.coast);
   bindDial("#btnDisaster", cfg.disaster);
   bindDial("#btnElectric", cfg.electric);

   const nPrimary = $("#nPrimary"), nPolice = $("#nPolice"), nFire = $("#nFire"),
         nAmb = $("#nAmbulance"), nCoast = $("#nCoast"), nDis = $("#nDisaster"),
         nElec = $("#nElectric"), confirmDial = $("#confirmDial");

    if (nPrimary) {
    nPrimary.value = cfg.primary;
    nPolice.value = cfg.police;
    nFire.value = cfg.fire;
    nAmb.value =cfg.ambulance;
    nCoast.value = cfg.coast;
    nDis.value = cfg.disaster;
    nElec.value = cfg.electric;
    confirmDial.checked = !!cfg.confirm;
    
    $("btnSave") .addEventListener("click", () => {
        cfg.primary = sanitizeNum(nPrimary.value) || defaults.primary;
        cfg.police = sanitizeNum(nPolice.value);
        cfg.fire = sanitizeNum(nFire.value);
        cfg.ambulance = sanitizeNum(nAmb.value);
        cfg.coast = sanitizeNum(nCoast.value);
        cfg.disaster = sanitizeNum(nDis.value);
        cfg.electric = sanitizeNum(nElec.value);
        cfg.confirm = !!confirmDial.checked;
        saveCfg(cfg);
        if (btnCallPrimary) btnCallPrimary.textContent = 'Call ${cfg.primary}';
        alert("Settings saved.");
    });

    $("#btnReset").addEventListener("click", () => {
        if (!confirm("Reset settings to defaults?")) return;
        cfg = { ...defaults };
        saveCfg(cfg);
        nPrimary.value = cfg.primary;
        nPolice.value = "";
        nFire.value = "";
        nAmb.value = "";
        nCoast.value = "";
        nDis.value = "";
        nElec.value = "";
        confirmDial.checked = !!cfg.confirm;
        if (btnCallPrimary) btnCallPrimary.textContent = 'Call ${cfg.primary}';
        alert("Settings reset.");
    });
} 
    const locOut = $("#locOutput");
    const locStatus = $("#locStatus"); 
    const btnLoc = $("#btnLocLink");
    const btnCopy = $("#btnCopyLoc");
    const btnSms = $("#btnSmsBlank");

    if (btnSms) btnSms.addEventListener("click", () => sms("I need assistance."));

    if (btnLoc) {
        btnLoc.AddEventListener("click", () => {
            if (!("geolocation" in navigator)) {
                locStatus.textContent = "Geolocation not supported on this device.";
                return;
            }
            locStatus.textContent = "Getting your location...";
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    lastLocUrl = mapslink(latitude, longitude);
                    locOut.value = lastLocUrl;
                    if (btnCopy) btnCopy.disabled = false;
                    locStatus.textContent = "Location ready.";
                },
                (err) => {
                    const msg =
                    err.code === 1 ? "Permission denied. Enable location in settings."
                    : err.code === 2 ? "Location unavailable. Try near a window."
                    : "Location request timed out. Try again.";
                    locStatus.textContent = msg;
                },
                {enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
            );
        });
    }

    if (btnCopy) {
        btnCopy.addEventListener("click", async () => {
            if (!lastLocUrl) return;
            try{
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(lastLocUrl);
                } else {
                    const ta = document.createElement("textarea");
                    ta.value = lastLocUrl;
                    ta.style.position = "fixed";
                    ta.style.left = "-9999px";
                    document.body.appendChild(ta);
                }
                btnCopy.textContent = "Copied!";
                setTimeout(() => (btnCopy.textContent = "Copy Location"), 1200);
            } catch{
                alert("Copy failed. Long-press the field to copy.");
            }
        });
    }
});