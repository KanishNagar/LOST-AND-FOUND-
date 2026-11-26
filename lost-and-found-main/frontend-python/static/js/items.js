const root=document.getElementById("items"),err=document.getElementById("error");
fetch(window.API_BASE+window.API_PATH).then(r=>{if(!r.ok)throw new Error("API returned "+r.status);return r.json()}).then(payload=>{
 const data=payload.data||payload.items||payload; const list=Array.isArray(data)?data:(data.items||[]);
 if(!list.length){root.innerHTML='<div class="empty">No listings to show yet.</div>';return}
 root.innerHTML=list.map(item=>{const name=item.lostItemName||item.foundItemName||item.name||"Item";const desc=item.description||"No description provided.";const place=item.location||"Location not specified";const img=item.img||"";return `<article class="item-card">${img?`<img src="${img}" alt="">`:`<div class="placeholder">FindIt</div>`}<div class="item-content"><h3>${escapeHtml(name)}</h3><p>${escapeHtml(desc)}</p><small>⌖ ${escapeHtml(place)}</small></div></article>`}).join("")
}).catch(e=>{root.innerHTML='<div class="empty">Listings could not be loaded.</div>';err.textContent="Check that the Node backend is running at "+window.API_BASE+" ("+e.message+")"});
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
