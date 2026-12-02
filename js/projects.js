const projects=[
{id:"two-grand-parade",title:"Two Grand Parade",image:"https://raw.githubusercontent.com/LiezelVW/dbfl-news_and_insights/main/images/Two-Grand-Parade-Feb25-15-2048x1536.jpg",discipline:["civil","structures","transportation"],sector:"Commercial & Retail",type:"case-study",location:"Dublin",status:"Completed",value:"Case study",role:"Civil, Transport and Structural Engineers",director:"John Keane",directorRole:"Director · Structures",directorEmail:"john.keane@dbfl.ie",directorImage:"assets/images/team/john-keane.jpg",summary:"A detailed case study exploring the engineering approach, coordination and delivery behind Two Grand Parade. Case studies remain within Projects so clients can move directly from the finished work into the thinking and technical response behind it."},
{id:"rosslare",title:"Rosslare Europort",image:"assets/images/hero-rosslare.jpg",discipline:["civil","structures","transportation"],sector:"Infrastructure",type:"project",location:"Rosslare, Wexford",status:"On Site",value:"€170M",role:"Civil, Transport and Structural Engineers",director:"Bill Bates",directorRole:"Director · Civils",directorEmail:"bill.bates@dbfl.ie",directorImage:"assets/images/team/bill-bates.jpg",summary:"A nationally important port infrastructure programme comprising more than 35 buildings, approximately 120,000sqm of trailer parking and coordinated site-wide services. DBFL leads the civil and structural engineering design while active port operations continue."},
{id:"criminal-courts",title:"Criminal Courts of Justice",image:"assets/images/project-criminal-courts.jpg",discipline:["civil","structures","transportation"],sector:"Public Buildings",type:"project",location:"Dublin",status:"Completed",value:"€180M",role:"Civil, Transport and Structural Engineers",director:"Colm Doyle",directorRole:"Director · Structures",directorEmail:"colm.doyle@dbfl.ie",directorImage:"assets/images/team/colm-doyle.jpg",summary:"A landmark 11-storey courts complex centred on a 40m-diameter Great Hall. The engineering response combines reinforced concrete, long-span precast courtroom floors and a structural steel roof within a demanding circular plan."},
{id:"alto-vetro",title:"Alto Vetro",image:"assets/images/project-alto-vetro.jpg",discipline:["civil","structures"],sector:"Residential",type:"project",location:"Grand Canal Dock, Dublin",status:"Completed",value:"€10M",role:"Civil and Structural Engineers",director:"Fergal English",directorRole:"Director · Structures",directorEmail:"fergal.english@dbfl.ie",directorImage:"assets/images/team/fergal-english.jpg",summary:"A slender 17-storey residential tower beside Grand Canal Dock. Its composite steel frame, central concrete core, cantilevered balconies and limited waterside site demanded a precise structural solution."},
{id:"concert-hall",title:"National Concert Hall",image:"assets/images/project-national-concert-hall.jpg",discipline:["civil","structures","transportation"],sector:"Culture & Conservation",type:"project",location:"Earlsfort Terrace, Dublin",status:"In Progress",value:"Public programme",role:"Civil, Transport and Structural Engineers",director:"Colm Doyle",directorRole:"Director · Structures",directorEmail:"colm.doyle@dbfl.ie",directorImage:"assets/images/team/colm-doyle.jpg",summary:"A complex refurbishment and expansion programme across protected buildings dating from 1865. DBFL is helping retain historic structural fabric while extending design life and delivering new cultural and science spaces."},
{id:"velodrome",title:"National Velodrome & Badminton Centre",image:"assets/images/DBFL_SCREENSHOT34.jpg",discipline:["civil","structures"],sector:"Sport & Leisure",type:"project",location:"National Sports Campus, Dublin",status:"On Site",value:"Landmark development",role:"Civil and Structural Engineers",director:"Project team to be confirmed",directorRole:"DBFL project leadership",directorEmail:"info@dbfl.ie",summary:"Ireland’s first purpose-built indoor velodrome is taking shape at the National Sports Campus. In collaboration with Price & Myers, DBFL is providing civil and structural engineering services within the Walls Construction design-and-build team.",video:"https://www.linkedin.com/embed/feed/update/urn%3Ali%3AugcPost%3A7482752368166514690?compact=1"}
];

const grid=document.getElementById("projectGrid"),search=document.getElementById("projectSearch"),count=document.getElementById("resultCount"),empty=document.getElementById("emptyState");
const buttons=[...document.querySelectorAll(".filter-button")];
const sheet=document.getElementById("projectSheet"),panel=sheet.querySelector(".sheet-panel"),closeButton=document.getElementById("sheetClose");
let active="all",activeType="all",returnFocus=null;

function render(){
 const query=search.value.trim().toLowerCase();
 let visible=0;
 grid.querySelectorAll(".project-card").forEach(card=>{
  const project=projects.find(item=>item.id===card.dataset.id);
  const discipline=active==="all"||project.discipline.includes(active);
  const typeMatch=activeType==="all"||project.type===activeType;
  const match=typeMatch&&(!query||[project.title,project.sector,project.location,project.director].join(" ").toLowerCase().includes(query));
  card.hidden=!(discipline&&match);
  if(!card.hidden)visible++;
 });
 count.textContent=`${visible} project${visible===1?"":"s"} shown`;
 empty.hidden=visible!==0;
}
buttons.forEach(button=>button.addEventListener("click",()=>{
 active=button.dataset.filter;
 buttons.forEach(item=>{const selected=item===button;item.classList.toggle("is-active",selected);item.setAttribute("aria-pressed",String(selected))});
 render();
}));
document.querySelectorAll(".type-button").forEach(button=>button.addEventListener("click",()=>{
 activeType=button.dataset.type;
 document.querySelectorAll(".type-button").forEach(item=>{const selected=item===button;item.classList.toggle("is-active",selected);item.setAttribute("aria-pressed",String(selected))});
 render();
}));
search.addEventListener("input",render);

function openProject(id,trigger){
 const p=projects.find(item=>item.id===id); if(!p)return;
 returnFocus=trigger;
 document.getElementById("sheetImage").src=p.image;
 document.getElementById("sheetImage").alt=p.title;
 document.getElementById("sheetSector").textContent=p.sector;
 document.getElementById("sheetTitle").textContent=p.title;
 document.getElementById("sheetLocation").textContent=p.location;
 document.getElementById("sheetStatus").textContent=p.status;
 document.getElementById("sheetValue").textContent=p.value;
 document.getElementById("sheetRole").textContent=p.role;
 document.getElementById("sheetSummary").textContent=p.summary;
 document.getElementById("sheetDirector").textContent=p.director;
 document.getElementById("sheetDirectorRole").textContent=p.directorRole;
 document.getElementById("sheetDirectorLink").href=`mailto:${p.directorEmail}`;
 const directorImage=document.getElementById("sheetDirectorImage");
 directorImage.hidden=!p.directorImage;
 directorImage.src=p.directorImage||"";
 directorImage.alt=p.directorImage?`${p.director} — Project Director`:"";
 const video=document.getElementById("sheetVideo");
 video.hidden=!p.video;
 video.querySelector("iframe").src=p.video||"";
 sheet.classList.add("is-open");sheet.setAttribute("aria-hidden","false");document.body.classList.add("sheet-open");closeButton.focus();
}
function closeProject(){sheet.classList.remove("is-open");sheet.setAttribute("aria-hidden","true");document.body.classList.remove("sheet-open");document.getElementById("sheetVideo").querySelector("iframe").src="";returnFocus?.focus()}
grid.querySelectorAll(".project-card").forEach(card=>card.addEventListener("click",()=>openProject(card.dataset.id,card)));
closeButton.addEventListener("click",closeProject);sheet.querySelector(".sheet-backdrop").addEventListener("click",closeProject);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&sheet.classList.contains("is-open"))closeProject();if(event.key==="Tab"&&sheet.classList.contains("is-open")){const focusable=[closeButton,...panel.querySelectorAll("a[href],button:not([disabled])")];const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
render();
