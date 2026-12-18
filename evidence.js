// Añade únicamente URLs autorizadas con permisos restringidos.
// Un enlace de Drive no otorga permisos por sí mismo. No publiques enlaces de video sin autorización.
const evidenceLinks = { E1: "", E2: "", E3: "", E4: "", E5: "", E6: "" };
const videoLinks = { E5: "", E6: "" };
function allowed(value) { try { return new URL(value).protocol === "https:"; } catch { return false; } }
for (const a of document.querySelectorAll("[data-evidence]")) {
 const id=a.dataset.evidence, url=evidenceLinks[id];
 if(allowed(url)){ a.href=url; a.hidden=false; document.querySelector('[data-note="'+id+'"]').hidden=true; }
}
for (const a of document.querySelectorAll("[data-video]")) {
 const url=videoLinks[a.dataset.video]; if(allowed(url)){a.href=url;a.hidden=false;}
}
