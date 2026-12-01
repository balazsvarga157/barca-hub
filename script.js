// ==========================================
// BARÇA HUB 9.1
// THE BLAUGRANA EXPERIENCE
// ==========================================

const players = [
  {
    name:"Joan García",number:1,position:"Kapus",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/5d0c5826-9ec5-4625-a97b-3b8d0ca98418/01-Joan_Garcia.png?height=790&width=670"
  },
  {
    name:"Wojciech Szczęsny",number:13,position:"Kapus",country:"Lengyelország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/52a7bf3e-6f10-4319-b820-ed0f38e7afa1/25-Szczesny.png?height=790&width=670"
  },
  {
    name:"Dominik Livaković",number:25,position:"Kapus",country:"Horvátország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/08/26/f1059387-7c3e-434a-8854-8f9a8d29b4f7/Livakovic-.png?height=790&width=670"
  },
  {
    name:"João Cancelo",number:2,position:"Védő",country:"Portugália",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/08/19/7d3f20c8-d349-42e6-90a5-d70a6a2f86b7/00-Cancelo.png?height=790&width=670"
  },
  {
    name:"Alejandro Balde",number:3,position:"Védő",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/e6ad1688-d559-4991-a2a0-3c7fbfd1b14f/03-Balde.png?height=790&width=670"
  },
  {
    name:"Pau Cubarsí",number:5,position:"Védő",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/a321161c-87a5-4d8d-b05e-b547e0080e98/02-Cubarsi.png?height=790&width=670"
  },
  {
    name:"Xavi Espart",number:12,position:"Védő",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/08/26/d83f3960-8967-4b02-9f2c-363fc34fd2f7/12-XAVI_ESPART-TRANSP.png?height=790&width=670"
  },
  {
    name:"Andreas Christensen",number:15,position:"Védő",country:"Dánia",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/6e0054f3-5ae7-4b3a-a92c-af81cee28235/15-Christensen.png?height=790&width=670"
  },
  {
    name:"Gerard Martín",number:18,position:"Védő",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/04d96175-c81e-4fd4-9743-34d4532e1a70/18-Martin.png?height=790&width=670"
  },
  {
    name:"Jules Koundé",number:23,position:"Védő",country:"Franciaország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/6e0885df-ddcc-44c7-b55f-a421606004c0/23-Kounde.png?height=790&width=670"
  },
  {
    name:"Eric García",number:24,position:"Védő",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/cf862ceb-2d47-4489-8db6-e65d770443ad/24-Eric_Garcia.png?height=790&width=670"
  },
  {
    name:"Brian Fariñas",number:4,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/09/03/b05e6b1b-fe32-4420-b981-36507d7dfeb0/04-Brian_Farinas.png?height=790&width=670"
  },
  {
    name:"Gavi",number:6,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/816698d5-5eb4-4947-bcdb-a3771ce71398/06-Gavi.png?height=790&width=670"
  },
  {
    name:"Fermín López",number:7,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/2d251fe0-dd9c-45cf-9789-125254d39a65/16-Fermin.png?height=790&width=670"
  },
  {
    name:"Pedri",number:8,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/02b47c57-d919-47b7-8e39-d744c58c68dd/08-Pedri.png?height=790&width=670"
  },
  {
    name:"Rodri",number:16,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/08/18/e8a9d0db-9e45-4f40-8db5-c91530aefc21/00-Rodri.png?height=790&width=670"
  },
  {
    name:"Dani Olmo",number:20,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/d0846fb5-c160-474f-a5ea-b5c404e9c5cd/20-Olmo.png?height=790&width=670"
  },
  {
    name:"Frenkie de Jong",number:21,position:"Középpályás",country:"Hollandia",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/3aefde9a-9253-46c3-a88a-c4cb647a4869/21-De_Jong.png?height=790&width=670"
  },
  {
    name:"Marc Bernal",number:22,position:"Középpályás",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/72069942-2745-42e2-85a5-3e85004443ca/22-Bernal.png?height=790&width=670"
  },
  {
    name:"Gabriel Jesus",number:9,position:"Támadó",country:"Brazília",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/09/03/f8d954d8-3841-490c-9db0-1614995ec68d/09-Gabriel_Jesus.png?height=790&width=670"
  },
  {
    name:"Lamine Yamal",number:10,position:"Támadó",country:"Spanyolország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/d8c055dc-f43e-4125-9789-34c86fb99a1c/10-Lamine.png?height=790&width=670"
  },
  {
    name:"Raphinha",number:11,position:"Támadó",country:"Brazília",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/799c94b4-fa33-4472-bb6b-4b537baf219c/11-Raphinha.png?height=790&width=670"
  },
  {
    name:"Karim Adeyemi",number:14,position:"Támadó",country:"Németország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/24/545eed77-cb8c-48f7-a762-f9d459c45bf5/00-Adeyemi.png?height=790&width=670"
  },
  {
    name:"Anthony Gordon",number:17,position:"Támadó",country:"Anglia",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/8dfb11f8-dbb7-46e8-ab7e-4bb47f44d05e/00-Gordon.png?height=790&width=670"
  },
  {
    name:"Roony Bardghji",number:19,position:"Támadó",country:"Svédország",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/07/21/279612fb-8157-4cc6-8cf9-b2bff451487f/28-Bardghji.png?height=790&width=670"
  },
  {
    name:"Jesse Bisiwu",number:27,position:"Támadó",country:"Belgium",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/08/04/429f1091-2f0e-415f-a74d-bfc33bfce28c/00-Bisiwu.png?height=790&width=670"
  },
  {
    name:"Hamza Abdelkarim",number:29,position:"Támadó",country:"Egyiptom",
    photo:"https://www.fcbarcelona.com/photo-resources/2026/09/03/2ae7b4d7-4a07-4598-ae71-aaa1f7c4f871/29-Hamza.png?height=790&width=670"
  }
];

const $ = id => document.getElementById(id);

function safe(value) {
  return String(value).replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function initials(name) {
  return name.split(" ").map(x=>x[0]).slice(0,2).join("");
}


// ==========================================
// TÉMAVÁLTÁS
// ==========================================

function setTheme(theme) {
  document.documentElement.dataset.theme=theme;
  localStorage.setItem("barcaHub7Theme",theme);

  $("themeIcon").textContent=theme==="light"?"☾":"☀";
  $("themeText").textContent=theme==="light"?"SÖTÉT MÓD":"VILÁGOS MÓD";
}

setTheme(localStorage.getItem("barcaHub7Theme")==="light"?"light":"dark");

$("themeToggle").addEventListener("click",()=>{
  setTheme(
    document.documentElement.dataset.theme==="dark"?"light":"dark"
  );
});


// ==========================================
// JÁTÉKOSKERET
// ==========================================

function renderPlayers() {
  const search=$("playerSearch").value.toLocaleLowerCase("hu");
  const position=$("positionFilter").value;

  const filtered=players.filter(p=>
    p.name.toLocaleLowerCase("hu").includes(search) &&
    (position==="all" || p.position===position)
  );

  $("playerCount").textContent=filtered.length+" JÁTÉKOS";

  $("playerGrid").innerHTML=filtered.map(p=>`
    <article class="player-card" data-name="${safe(p.name)}">
      <div class="player-photo">
        <span class="photo-fallback">${initials(p.name)}</span>
        ${p.photo?`
          <img
            src="${p.photo}"
            alt="${safe(p.name)}"
            loading="lazy"
            onerror="this.remove()"
          >
        `:""}
        <span class="player-number">${p.number}</span>
      </div>
      <div class="player-info">
        <small>${p.position.toUpperCase()} · ${p.country.toUpperCase()}</small>
        <h3>${safe(p.name)}</h3>
        <p>JÁTÉKOSPROFIL MEGTEKINTÉSE ↗</p>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".player-card").forEach(card=>{
    card.addEventListener("click",()=>{
      const player=players.find(p=>p.name===card.dataset.name);
      showPlayer(player);
    });
  });
}

$("playerSearch").addEventListener("input",renderPlayers);
$("positionFilter").addEventListener("change",renderPlayers);


// ==========================================
// JÁTÉKOSPROFIL
// ==========================================

function showPlayer(p) {
  const season = statsData[p.name] || {};
  const career = playerCareer[p.name] || {};
  const statValue = value => value === null || value === undefined ? "—" : value;
  const achievements = career.achievements || ["FC Barcelona első csapat"];

  $("playerModalContent").innerHTML=`
    <div class="profile-topline"><span class="overline">FC BARCELONA · 2026/27</span><span class="profile-shirt">#${p.number}</span></div>
    <div class="profile-main">
      <div class="modal-photo">
        ${p.photo?`<img src="${p.photo}" alt="${safe(p.name)}">`:`<div class="photo-fallback">${initials(p.name)}</div>`}
      </div>
      <div class="profile-heading">
        <span class="profile-position">${safe(p.position)} · ${safe(p.country)}</span>
        <h2>${safe(p.name)}</h2>
        <div class="modal-meta"><span>${p.number}-ES MEZ</span><span>${safe(p.position)}</span><span>${safe(p.country)}</span></div>
        <p>${safe(career.summary || "Az FC Barcelona első csapatának játékosa a 2026/27-es keretben.")}</p>
      </div>
    </div>
    <div class="profile-block">
      <div class="profile-block-heading"><span class="overline">2026/27 · SZEZON</span><h3>SZEZONSTATISZTIKÁK</h3></div>
      <div class="profile-stats-grid">
        <div><strong>${statValue(season.apps)}</strong><small>MÉRKŐZÉS</small></div>
        <div><strong>${statValue(season.minutes)}</strong><small>JÁTÉKPERc</small></div>
        <div><strong>${statValue(season.goals)}</strong><small>GÓL</small></div>
        <div><strong>${statValue(season.assists)}</strong><small>GÓLPASSZ</small></div>
        <div><strong>${statValue(season.starts)}</strong><small>KEZDŐ</small></div>
        <div><strong>${statValue(season.xg)}</strong><small>xG</small></div>
        <div><strong>${statValue(season.yellow)}</strong><small>SÁRGA LAP</small></div>
      </div>
      <p class="profile-data-note">A számok a BARÇA HUB statisztikai táblázatának aktuális adatait tükrözik; a hiányzó értékeket nem becsüljük meg.</p>
    </div>
    <div class="profile-block career-block">
      <div class="profile-block-heading"><span class="overline">JÁTÉKOSPÁLYAFUTÁS</span><h3>KARRIERADATOK</h3></div>
      <div class="career-facts">
        <div><small>SZÜLETÉSI DÁTUM</small><strong>${safe(career.birth || "—")}</strong></div>
        <div><small>SZÜLETÉSI HELY</small><strong>${safe(career.birthplace || "—")}</strong></div>
        <div><small>BARÇA-DEBÜTÁLÁS</small><strong>${safe(career.debut || "—")}</strong></div>
        <div><small>NEVELŐEGYESÜLET / ÚT</small><strong>${safe(career.path || "—")}</strong></div>
      </div>
      <div class="career-achievements"><span>KIEMELT EREDMÉNYEK</span><ul>${achievements.map(item=>`<li>${safe(item)}</li>`).join("")}</ul></div>
    </div>
    <div class="profile-actions">
      <button class="btn primary" id="addToTeam">HOZZÁADÁS A KEZDŐCSAPATBA</button>
      <a href="${career.url || 'https://www.fcbarcelona.com/en/football/first-team/squad'}" target="_blank" rel="noopener" class="profile-official-link">HIVATALOS JÁTÉKOSADATLAP ↗</a>
    </div>
  `;

  $("playerModal").showModal();
  $("addToTeam").addEventListener("click",()=>{
    selectPlayer(p.name);
    $("playerModal").close();
    $("tactics").scrollIntoView({behavior:"smooth"});
  });
}

$("closeModal").addEventListener("click",()=>{
  $("playerModal").close();
});


// ==========================================
// STATISZTIKAI KÖZPONT
// ==========================================

const statsData = {
  "Joan García":        {apps:18,starts:null,minutes:1576,goals:0,assists:0,xg:0.0,yellow:0},
  "Wojciech Szczęsny":  {apps:1,starts:null,minutes:44,goals:0,assists:0,xg:0.0,yellow:0},
  "Dominik Livaković": {apps:1,starts:null,minutes:90,goals:0,assists:0,xg:0.0,yellow:0},
  "João Cancelo":      {apps:16,starts:null,minutes:951,goals:2,assists:3,xg:0.8,yellow:4},
  "Alejandro Balde":   {apps:6,starts:null,minutes:188,goals:0,assists:1,xg:0.1,yellow:2},
  "Pau Cubarsí":       {apps:14,starts:null,minutes:1232,goals:0,assists:2,xg:0.5,yellow:1},
  "Xavi Espart":       {apps:9,starts:null,minutes:724,goals:2,assists:2,xg:0.6,yellow:1},
  "Andreas Christensen":{apps:9,starts:null,minutes:546,goals:0,assists:1,xg:1.0,yellow:0},
  "Gerard Martín":     {apps:17,starts:null,minutes:1301,goals:1,assists:0,xg:0.5,yellow:1},
  "Jules Koundé":      {apps:11,starts:null,minutes:579,goals:1,assists:2,xg:1.0,yellow:0},
  "Eric García":       {apps:12,starts:null,minutes:841,goals:1,assists:0,xg:1.8,yellow:0},
  "Brian Fariñas":     {apps:4,starts:null,minutes:221,goals:0,assists:0,xg:0.0,yellow:0},
  "Gavi":              {apps:12,starts:null,minutes:347,goals:0,assists:0,xg:0.4,yellow:0},
  "Fermín López":      {apps:17,starts:null,minutes:1168,goals:9,assists:7,xg:5.7,yellow:3},
  "Pedri":             {apps:19,starts:17,minutes:1328,goals:1,assists:5,xg:1.2,yellow:1},
  "Rodri":             {apps:15,starts:null,minutes:979,goals:1,assists:1,xg:1.0,yellow:1},
  "Dani Olmo":         {apps:15,starts:null,minutes:640,goals:2,assists:4,xg:2.2,yellow:2},
  "Frenkie de Jong":   {apps:7,starts:null,minutes:382,goals:0,assists:0,xg:0.2,yellow:0},
  "Marc Bernal":       {apps:15,starts:null,minutes:668,goals:0,assists:2,xg:0.9,yellow:2},
  "Gabriel Jesus":     {apps:11,starts:null,minutes:384,goals:5,assists:3,xg:3.2,yellow:0},
  "Lamine Yamal":      {apps:18,starts:null,minutes:1535,goals:14,assists:15,xg:11.0,yellow:3},
  "Raphinha":          {apps:17,starts:null,minutes:1208,goals:22,assists:3,xg:12.5,yellow:2},
  "Karim Adeyemi":     {apps:18,starts:null,minutes:718,goals:5,assists:2,xg:5.6,yellow:2},
  "Anthony Gordon":    {apps:18,starts:null,minutes:1131,goals:5,assists:5,xg:5.2,yellow:1},
  "Roony Bardghji":    {apps:null,starts:null,minutes:null,goals:null,assists:null,xg:null,yellow:null},
  "Jesse Bisiwu":      {apps:null,starts:null,minutes:null,goals:null,assists:null,xg:null,yellow:null},
  "Hamza Abdelkarim":  {apps:2,starts:null,minutes:12,goals:0,assists:0,xg:0.0,yellow:0}
};

const playerCareer = {
  "Pedri": {
    birth:"2002. november 25.", birthplace:"Tegueste, Tenerife, Spanyolország",
    debut:"2020. szeptember 27.", path:"UD Las Palmas → FC Barcelona",
    summary:"A középpályás a játék ritmusának irányításával, labdabiztosságával és vonalakat áttörő passzaival emelkedik ki.",
    achievements:["Golden Boy és Kopa Trophy – 2021","La Liga-győztes a Barcelonával: 2022/23, 2024/25, 2025/26","Európa-bajnok Spanyolországgal: 2024"],
    url:"https://www.fcbarcelona.com/en/football/first-team/players/70486/pedro-gonzalez-pedri"
  },
  "Lamine Yamal": {
    birth:"2007. július 13.", birthplace:"Esplugues de Llobregat, Spanyolország",
    debut:"2023. április – 15 évesen",
    path:"CF La Torreta → La Masia → FC Barcelona",
    summary:"A La Masia neveltje, aki cselezőkészségével, kreativitásával és a jobb szélen mutatott játékával vált meghatározóvá.",
    achievements:["Európa-bajnok Spanyolországgal: 2024","Kopa Trophy – 2024","A Barça 2024/25-ös hazai triplázó csapatának tagja"],
    url:"https://www.fcbarcelona.com/en/football/first-team/players/129404"
  }
};

const stats = players.map(p => ({
  name:p.name,
  ...(statsData[p.name] || {
    apps:null,
    starts:null,
    minutes:null,
    goals:null,
    assists:null,
    xg:null,
    yellow:null
  })
}));

function renderStats() {
  const query=$("statsSearch").value.toLowerCase();
  const sort=$("statsSort").value;

  const filtered=stats
    .filter(p=>p.name.toLowerCase().includes(query))
    .sort((a,b)=>{
      if(a[sort]===null)return 1;
      if(b[sort]===null)return -1;
      return b[sort]-a[sort];
    });

  $("statsBody").innerHTML=filtered.map(p=>`
    <tr>
      <td>${safe(p.name)}</td>
      <td>${p.apps??"—"}</td>
      <td>${p.starts??"—"}</td>
      <td>${p.minutes??"—"}</td>
      <td>${p.goals??"—"}</td>
      <td>${p.assists??"—"}</td>
      <td>${p.xg??"—"}</td>
      <td>${p.yellow??"—"}</td>
    </tr>
  `).join("");
}

$("statsSearch").addEventListener("input",renderStats);
$("statsSort").addEventListener("change",renderStats);


// ==========================================
// KEZDŐCSAPAT 2.0 · TACTICAL LAB
// ==========================================

const formations={
  "4-3-3":[["LW","ST","RW"],["CM","CM","CM"],["LB","CB","CB","RB"],["GK"]],
  "4-2-3-1":[["ST"],["LW","CAM","RW"],["CDM","CDM"],["LB","CB","CB","RB"],["GK"]],
  "4-4-2":[["ST","ST"],["LM","CM","CM","RM"],["LB","CB","CB","RB"],["GK"]],
  "3-4-3":[["LW","ST","RW"],["LM","CM","CM","RM"],["CB","CB","CB"],["GK"]],
  "3-5-2":[["ST","ST"],["LM","CM","CM","CM","RM"],["CB","CB","CB"],["GK"]]
};

let formation="4-3-3";
let lineup={};
let substitutes=[];
let selectedPlayer=null;

function allAssigned(){return [...Object.values(lineup),...substitutes];}
function getPlayer(name){return players.find(p=>p.name===name);}

function selectPlayer(name){
  selectedPlayer=name;
  $("selectionMessage").textContent=name+" kiválasztva · válassz: KEZDŐBE vagy CSEREPADRA.";
  $("putStarter").disabled=false;
  $("putSub").disabled=false;
  renderBench();
  renderSubstitutes();
}

function clearSelection(){
  selectedPlayer=null;
  $("putStarter").disabled=true;
  $("putSub").disabled=true;
}

function removeFromLineup(name){
  const slot=Object.keys(lineup).find(key=>lineup[key]===name);
  if(slot!==undefined)delete lineup[slot];
}

function assignStarter(name,slot){
  const oldSlot=Object.keys(lineup).find(key=>lineup[key]===name);
  const oldSubIndex=substitutes.indexOf(name);
  const occupant=lineup[slot];
  if(oldSlot===slot){clearSelection();renderAll();return;}
  if(oldSlot!==undefined){
    if(occupant)lineup[oldSlot]=occupant;
    else delete lineup[oldSlot];
  }else if(oldSubIndex!==-1){substitutes.splice(oldSubIndex,1);}
  if(occupant && oldSlot===undefined) {
    // The displaced starter returns to the available squad.
  }
  lineup[slot]=name;
  clearSelection();
  $("selectionMessage").textContent=name+" bekerült a kezdőcsapatba.";
  renderAll();
}

function assignSubstitute(name){
  removeFromLineup(name);
  const existing=substitutes.indexOf(name);
  if(existing!==-1){clearSelection();renderAll();return;}
  if(substitutes.length>=9){$("selectionMessage").textContent="A cserepad maximum 9 játékosból állhat.";return;}
  substitutes.push(name);
  clearSelection();
  $("selectionMessage").textContent=name+" felkerült a cserepadra.";
  renderAll();
}

function playerFace(player,extraClass=""){
  return `<span class="tactic-face ${extraClass}"><img src="${player.photo}" alt="${safe(player.name)}" loading="lazy" onerror="this.style.display='none'"><b>${player.number}</b></span>`;
}

function renderPitch(){
  const rows=formations[formation];
  $("formationName").textContent=formation;
  $("pitchSlots").innerHTML=rows.map((row,i)=>`
    <div class="pitch-row">
      ${row.map((role,j)=>{
        const id=i+"-"+j;
        const player=getPlayer(lineup[id]);
        return `<div class="pitch-position ${player?"occupied":"empty"}" data-slot="${id}" tabindex="0" role="button" aria-label="${player?safe(player.name):role}">
          ${player?`${playerFace(player)}<span class="slot-name">${safe(player.name)}</span><span class="slot-role">${role}</span><button class="slot-remove" data-remove="${id}" title="Eltávolítás">×</button>`:`<span class="slot-plus">+</span><span class="slot-role">${role}</span>`}
        </div>`;
      }).join("")}
    </div>`).join("");

  document.querySelectorAll(".pitch-position").forEach(slot=>{
    slot.addEventListener("click",e=>{
      const remove=e.target.closest("[data-remove]");
      if(remove){delete lineup[remove.dataset.remove];clearSelection();renderAll();return;}
      const id=slot.dataset.slot;
      if(selectedPlayer)assignStarter(selectedPlayer,id);
      else if(lineup[id])selectPlayer(lineup[id]);
      else $("selectionMessage").textContent="Először válassz ki egy játékost a keretből!";
    });
    slot.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();slot.click();}
    });
    slot.addEventListener("dragover",e=>{e.preventDefault();slot.classList.add("drag-over");});
    slot.addEventListener("dragleave",()=>slot.classList.remove("drag-over"));
    slot.addEventListener("drop",e=>{
      e.preventDefault();slot.classList.remove("drag-over");
      const name=e.dataTransfer.getData("text/plain");if(name)assignStarter(name,slot.dataset.slot);
    });
  });
  $("teamCount").textContent=Object.keys(lineup).length+" / 11";
}

function renderSubstitutes(){
  $("subCount").textContent=substitutes.length+" / 9";
  $("substitutesList").innerHTML=substitutes.length?substitutes.map(name=>{
    const p=getPlayer(name);if(!p)return "";
    return `<div class="sub-player" draggable="true" data-name="${safe(p.name)}">${playerFace(p,"sub-face")}<span class="sub-player-name">${safe(p.name)}<small>${p.position} · #${p.number}</small></span><button class="sub-remove" data-sub-remove="${safe(p.name)}" title="Levétel a cserepadról">×</button></div>`;
  }).join(""):`<div class="empty-bench">Még nincs játékos a cserepadon.</div>`;
  document.querySelectorAll(".sub-player").forEach(card=>{
    card.addEventListener("click",e=>{if(e.target.closest("[data-sub-remove]"))return;selectPlayer(card.dataset.name);});
    card.addEventListener("dragstart",e=>{e.dataTransfer.setData("text/plain",card.dataset.name);});
  });
  document.querySelectorAll("[data-sub-remove]").forEach(button=>button.addEventListener("click",()=>{
    substitutes=substitutes.filter(name=>name!==button.dataset.subRemove);clearSelection();renderAll();
  }));
}

function renderBench(){
  const assigned=allAssigned();
  const available=players.filter(p=>!assigned.includes(p.name));
  $("availableCount").textContent=available.length;
  $("benchList").innerHTML=available.map(p=>`
    <div class="bench-player ${selectedPlayer===p.name?"selected":""}" draggable="true" data-name="${safe(p.name)}">
      ${playerFace(p,"available-face")}<span class="bench-name">${safe(p.name)}</span><span class="bench-position">${p.position}</span>
    </div>`).join("");
  document.querySelectorAll(".bench-player").forEach(card=>{
    card.addEventListener("click",()=>selectPlayer(card.dataset.name));
    card.addEventListener("dragstart",e=>{e.dataTransfer.setData("text/plain",card.dataset.name);e.dataTransfer.effectAllowed="move";});
  });
}

function renderAll(){renderPitch();renderSubstitutes();renderBench();}

$("putStarter").addEventListener("click",()=>{
  if(!selectedPlayer)return;
  const empty=Object.keys(formations[formation]).length;
  const validSlots=formations[formation].flatMap((row,i)=>row.map((_,j)=>i+"-"+j));
  const openSlot=validSlots.find(slot=>!lineup[slot]);
  if(!openSlot){$("selectionMessage").textContent="Már mind a 11 kezdőhely foglalt. Cserélj le valakit a pályán!";return;}
  assignStarter(selectedPlayer,openSlot);
});
$("putSub").addEventListener("click",()=>{if(selectedPlayer)assignSubstitute(selectedPlayer);});

$("formation").addEventListener("change",e=>{
  if(Object.keys(lineup).length&&!confirm("A felállásváltás újrarendezi a pályát. A kezdőcsapatot töröljük, a cserepad megmarad. Folytatod?")){
    e.target.value=formation;return;
  }
  formation=e.target.value;lineup={};clearSelection();renderAll();
});

$("clearTeam").addEventListener("click",()=>{
  if(confirm("Biztosan törlöd a kezdőt és a cserepadot is?")){
    lineup={};substitutes=[];clearSelection();renderAll();
    $("selectionMessage").textContent="A csapat összeállítása törölve.";
  }
});

$("saveTeam").addEventListener("click",()=>{
  localStorage.setItem("barcaHub7Team",JSON.stringify({formation,lineup,substitutes}));
  $("selectionMessage").textContent="✓ A kezdőcsapat és a cserepad elmentve ezen az eszközön!";
});

try{
  const saved=JSON.parse(localStorage.getItem("barcaHub7Team"));
  if(saved&&formations[saved.formation]){
    formation=saved.formation;$("formation").value=formation;
    const validSlots=new Set(formations[formation].flatMap((row,i)=>row.map((_,j)=>i+"-"+j)));
    const used=new Set();
    Object.entries(saved.lineup||{}).forEach(([slot,name])=>{
      if(validSlots.has(slot)&&players.some(p=>p.name===name)&&!used.has(name)){lineup[slot]=name;used.add(name);}
    });
    (saved.substitutes||[]).forEach(name=>{
      if(players.some(p=>p.name===name)&&!used.has(name)&&substitutes.length<9){substitutes.push(name);used.add(name);}
    });
  }
}catch(e){console.info("Nincs korábbi mentés.");}


// ==========================================
// CAMP NOU MATCHDAY · 2026. DECEMBER 1.
// A mérkőzésadatok ellenőrzött, kézzel frissített adatok.
// ==========================================

const recentMatches=[
  {date:"NOV 29",opponent:"Deportivo",score:"1–5",result:"W",competition:"La Liga"},
  {date:"NOV 25",opponent:"Sabah",score:"1–4",result:"W",competition:"Bajnokok Ligája"},
  {date:"NOV 22",opponent:"Villarreal",score:"3–2",result:"W",competition:"La Liga"},
  {date:"NOV 08",opponent:"Atlético Madrid",score:"1–2",result:"W",competition:"La Liga"},
  {date:"NOV 03",opponent:"Aston Villa",score:"3–0",result:"W",competition:"Bajnokok Ligája"}
];

const leagueTop=[
  {pos:1,name:"FC Barcelona",played:14,gd:"+40",points:39,barca:true},
  {pos:2,name:"Atlético Madrid",played:14,gd:"+17",points:34},
  {pos:3,name:"Real Madrid",played:14,gd:"+21",points:33},
  {pos:4,name:"Real Betis",played:14,gd:"+4",points:27},
  {pos:5,name:"Sevilla",played:14,gd:"0",points:22}
];

function renderMatchday(){
  $("recentResults").innerHTML=recentMatches.map(m=>`
    <div class="recent-result"><span class="result-date">${m.date}</span><span class="result-opponent">${m.opponent}<small>${m.competition}</small></span><strong class="result-score">${m.score}</strong><b class="result-badge ${m.result.toLowerCase()}">${m.result}</b></div>`).join("");
  $("leagueTableBody").innerHTML=leagueTop.map(t=>`
    <tr class="${t.barca?"barca-row":""}"><td>${t.pos}</td><td>${safe(t.name)}</td><td>${t.played}</td><td>${t.gd}</td><td><strong>${t.points}</strong></td></tr>`).join("");
}


// ==========================================
// HÓNAP JÁTÉKOSA · SZURKOLÓI SZAVAZÁS
// A voksok ezen a böngészőn, helyben tárolódnak.
// ==========================================
const voteCandidates = ["Pedri","Lamine Yamal","Raphinha","Fermín López","Pau Cubarsí"];
const voteStorageKey = "barcaHubMonthlyVote2026_12";
const voteCountsKey = "barcaHubMonthlyVoteCounts2026_12";
function getVoteCounts(){
  try { return JSON.parse(localStorage.getItem(voteCountsKey)) || {}; }
  catch { return {}; }
}
function renderVote(){
  const grid=$("voteCandidates");
  if(!grid) return;
  const myVote=localStorage.getItem(voteStorageKey);
  const counts=getVoteCounts();
  const total=voteCandidates.reduce((sum,name)=>sum+(Number(counts[name])||0),0);
  grid.innerHTML=voteCandidates.map(name=>{
    const p=players.find(player=>player.name===name);
    if(!p) return "";
    const selected=myVote===name;
    return `<button type="button" class="vote-card ${selected?"is-selected":""}" data-vote="${safe(name)}" ${myVote?"disabled":""}>
      <span class="vote-shirt">#${p.number}</span>
      <div class="vote-photo">${p.photo?`<img src="${p.photo}" alt="${safe(name)}" loading="lazy" onerror="this.remove()">`:``}</div>
      <strong>${safe(name)}</strong><small>${safe(p.position)}</small>
      <span class="vote-choice">${selected?"✓ ERRE SZAVAZTÁL":"ERRE SZAVAZOK"}</span>
    </button>`;
  }).join("");
  grid.querySelectorAll("[data-vote]").forEach(button=>button.addEventListener("click",()=>castVote(button.dataset.vote)));
  const results=$("voteResults");
  if(results){
    results.innerHTML=voteCandidates.map(name=>{
      const count=Number(counts[name])||0;
      const percent=total?Math.round(count/total*100):0;
      return `<div class="vote-result-row"><div class="vote-result-label"><strong>${safe(name)}</strong><span>${percent}% · ${count} szavazat</span></div><div class="vote-bar"><i style="width:${percent}%"></i></div></div>`;
    }).join("");
  }
  const message=$("voteMessage");
  if(message) message.textContent=myVote?`A szavazatodat már leadtad: ${myVote}. Köszönjük! Visca Barça!`:`Eddig ${total} szavazat érkezett ezen a böngészőn.`;
  const reset=$("resetVote");
  if(reset) reset.hidden=!myVote;
}
function castVote(name){
  if(!voteCandidates.includes(name) || localStorage.getItem(voteStorageKey)) return;
  const counts=getVoteCounts();
  counts[name]=(Number(counts[name])||0)+1;
  localStorage.setItem(voteCountsKey,JSON.stringify(counts));
  localStorage.setItem(voteStorageKey,name);
  renderVote();
}
$("resetVote")?.addEventListener("click",()=>{
  const myVote=localStorage.getItem(voteStorageKey);
  if(!myVote) return;
  const counts=getVoteCounts();
  counts[myVote]=Math.max(0,(Number(counts[myVote])||0)-1);
  localStorage.setItem(voteCountsKey,JSON.stringify(counts));
  localStorage.removeItem(voteStorageKey);
  renderVote();
});

// ==========================================
// KVÍZ
// ==========================================

const questions=[
  {
    q:"Melyik évben alapították a Barcelonát?",
    a:["1899","1905","1888","1910"],c:0,
    info:"A klubot Joan Gamper alapította 1899-ben."
  },
  {
    q:"Mi a Barcelona híres mottója?",
    a:["Més que un club","Forza Barça","Visca Catalunya","Sempre fort"],c:0,
    info:"A jelentése: Több mint egy klub."
  },
  {
    q:"Ki a Barcelona történetének legtöbb gólt szerző játékosa?",
    a:["Ronaldinho","Messi","Suárez","Eto'o"],c:1,
    info:"Lionel Messi a klub rekordere."
  },
  {
    q:"Hol található a Spotify Camp Nou?",
    a:["Madrid","Barcelona","Sevilla","Valencia"],c:1,
    info:"A stadion Barcelonában található."
  },
  {
    q:"Mi a Barça híres utánpótlás-akadémiájának neve?",
    a:["Cobham","La Masia","De Toekomst","Clairefontaine"],c:1,
    info:"A La Masia világhírű akadémia."
  },
  {
    q:"Melyik két szín jellemzi a Barçát?",
    a:["Zöld-fehér","Kék-gránátvörös","Fekete-fehér","Sárga-fekete"],c:1,
    info:"A blaugrana a kék és gránátvörös szín."
  },
  {
    q:"Hány Aranylabdát nyert Lionel Messi?",
    a:["5","6","7","8"],c:3,
    info:"Messi nyolc Aranylabdát nyert."
  },
  {
    q:"Ki volt a Barcelona legendás holland edzője, aki a Dream Teamet vezette?",
    a:["Louis van Gaal","Johan Cruyff","Frank Rijkaard","Ronald Koeman"],c:1,
    info:"Johan Cruyff a Dream Team edzője volt."
  },
  {
    q:"Melyik bajnokságban játszik a Barcelona?",
    a:["Premier League","Serie A","La Liga","Bundesliga"],c:2,
    info:"A Barcelona a spanyol La Ligában szerepel."
  },
  {
    q:"Mit jelent a Visca el Barça?",
    a:["Éljen a Barça!","Jó reggelt!","Hajrá Madrid!","Örök győzelem!"],c:0,
    info:"Visca el Barça! Éljen a Barcelona!"
  }
];

let quizIndex=0;
let quizScore=0;
let answered=false;

function startQuiz() {
  quizIndex=0;
  quizScore=0;

  $("quizStart").classList.add("hidden");
  $("quizEnd").classList.add("hidden");
  $("quizGame").classList.remove("hidden");

  renderQuestion();
}

function renderQuestion() {
  const q=questions[quizIndex];

  answered=false;

  $("quizNumber").textContent=
    (quizIndex+1)+" / "+questions.length;

  $("quizScore").textContent=quizScore+" PONT";

  $("quizProgress").style.width=
    (quizIndex/questions.length*100)+"%";

  $("question").textContent=q.q;

  $("feedback").textContent="";

  $("nextQuiz").classList.add("hidden");

  $("answers").innerHTML=q.a.map((a,i)=>`
    <button class="answer" data-answer="${i}">
      ${String.fromCharCode(65+i)}. ${safe(a)}
    </button>
  `).join("");

  document.querySelectorAll(".answer").forEach(button=>{
    button.addEventListener("click",()=>{
      answerQuestion(Number(button.dataset.answer));
    });
  });
}

function answerQuestion(index) {
  if(answered)return;

  answered=true;

  const q=questions[quizIndex];

  document.querySelectorAll(".answer").forEach((button,i)=>{
    button.disabled=true;

    if(i===q.c)button.classList.add("correct");
    else if(i===index)button.classList.add("wrong");
  });

  if(index===q.c)quizScore++;

  $("quizScore").textContent=quizScore+" PONT";

  $("feedback").textContent=
    (index===q.c?"✓ Helyes! ":"✕ Nem jó. ")+q.info;

  $("nextQuiz").textContent=
    quizIndex===questions.length-1
    ?"EREDMÉNY MEGTEKINTÉSE"
    :"KÖVETKEZŐ KÉRDÉS →";

  $("nextQuiz").classList.remove("hidden");
}

function nextQuestion() {
  quizIndex++;

  if(quizIndex>=questions.length) {
    finishQuiz();
  }else {
    renderQuestion();
  }
}

function finishQuiz() {
  $("quizGame").classList.add("hidden");
  $("quizEnd").classList.remove("hidden");

  $("finalScore").textContent=quizScore+"/10";

  let title;

  if(quizScore===10)title="IGAZI CULÉ! 🔥";
  else if(quizScore>=8)title="BRAVÓ, CULÉ!";
  else if(quizScore>=5)title="SZÉP TELJESÍTMÉNY!";
  else title="GYAKOROLJ MÉG!";

  $("finalTitle").textContent=title;

  $("finalText").textContent=
    "10 kérdésből "+quizScore+" helyes válasz. VISCA EL BARÇA!";
}

$("startQuiz").addEventListener("click",startQuiz);
$("nextQuiz").addEventListener("click",nextQuestion);
$("againQuiz").addEventListener("click",startQuiz);


// ==========================================
// MOBIL MENÜ
// ==========================================

$("mobileMenu").addEventListener("click",()=>{
  $("navigation").classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link=>{
  link.addEventListener("click",()=>{
    $("navigation").classList.remove("open");
  });
});


// ==========================================
// INDÍTÁS
// ==========================================

renderPlayers();
renderStats();
renderAll();
renderVote();
renderMatchday();

console.log("BARÇA HUB 9.1 LOADED 🔵🔴");

