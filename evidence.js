const evidenceLinks = { E1: "https://drive.google.com/file/d/1PK5VwUHtEn61WBLd0ze_DdTqVUrz9Syb/view?usp=drive_link",
                        E2: "https://drive.google.com/file/d/1Gnl7R3S6LWaYYjhu2Fd8FUZyiOP-kBk7/view?usp=drive_link", 
                        E3: "https://drive.google.com/file/d/12S6O3eEINo0f4WTYXNWVLoaVqAhP7iuQ/view?usp=drive_link", 
                        E4: "https://drive.google.com/file/d/19MeUr1takloCP2s1DXRqx5cDB3lsTLqc/view?usp=drive_link",
                        E5: "https://drive.google.com/file/d/1_4nckVToOPsb1FBP4ZWs3MP0a3-GjljS/view?usp=drive_link",
                        E6: "https://www.youtube.com/watch?v=h9Dof0C8RPM " };
function allowed(value) { try { return new URL(value).protocol === "https:"; } catch { return false; } }
for (const a of document.querySelectorAll("[data-evidence]")) {
 const id=a.dataset.evidence, url=evidenceLinks[id];
 if(allowed(url)){ a.href=url; a.hidden=false; document.querySelector('[data-note="'+id+'"]').hidden=true; }
}
for (const a of document.querySelectorAll("[data-video]")) {
 const url=videoLinks[a.dataset.video]; if(allowed(url)){a.href=url;a.hidden=false;}
}
