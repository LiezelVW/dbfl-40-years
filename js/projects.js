const projects=[
{id:"two-grand-parade",title:"Two Grand Parade",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/Two-Grand-Parade-Hero-1.jpg",discipline:["civil","structures","transportation"],sector:"Commercial & Retail",type:"case-study",location:"Dublin",status:"Completed",value:"Case study",role:"Civil, Transport and Structural Engineers",director:"John Keane",directorRole:"Director · Structures",directorEmail:"john.keane@dbfl.ie",directorImage:"assets/images/team/john-keane.jpg",updatesQuery:"Two Grand Parade",updates:[{title:"Two Grand Parade",date:"2 April 2025",type:"Project update",url:"https://www.dbfl.ie/two-grand-parade-2/"},{title:"Two Grand Parade Case Study",type:"Case study",url:"https://www.dbfl.ie/project/two-grand-parade-case-study/"}],summary:"A detailed case study exploring the engineering approach, coordination and delivery behind Two Grand Parade. Case studies remain within Projects so clients can move directly from the finished work into the thinking and technical response behind it."},
{id:"rosslare",title:"Rosslare Europort",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/Rosslare-Image-2-scaled.jpg",discipline:["civil","structures","transportation"],sector:"Infrastructure",type:"project",location:"Rosslare, Wexford",status:"On Site",value:"€170M",role:"Civil, Transport and Structural Engineers",director:"Bill Bates",directorRole:"Director · Civils",directorEmail:"bill.bates@dbfl.ie",directorImage:"assets/images/team/bill-bates.jpg",updatesQuery:"Rosslare Europort",updates:[{title:"Rosslare Europort Update October 2024",date:"3 October 2024",type:"Project update",url:"https://www.dbfl.ie/rosslare-europort-update-oct-2024/"}],summary:"A nationally important port infrastructure programme comprising more than 35 buildings, approximately 120,000sqm of trailer parking and coordinated site-wide services. DBFL leads the civil and structural engineering design while active port operations continue."},
{id:"criminal-courts",title:"Criminal Courts of Justice",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/Criminal-Courts-2009-12-13_3555-3559.jpg",discipline:["civil","structures","transportation"],sector:"Public Buildings",type:"project",location:"Dublin",status:"Completed",value:"€180M",role:"Civil, Transport and Structural Engineers",director:"Colm Doyle",directorRole:"Director · Structures",directorEmail:"colm.doyle@dbfl.ie",directorImage:"assets/images/team/colm-doyle.jpg",updatesQuery:"Criminal Courts of Justice",summary:"A landmark 11-storey courts complex centred on a 40m-diameter Great Hall. The engineering response combines reinforced concrete, long-span precast courtroom floors and a structural steel roof within a demanding circular plan."},
{id:"alto-vetro",title:"Alto Vetro",image:"https://www.dbfl.ie/wp-content/uploads/2024/05/YB4B0890-scaled.jpg",discipline:["civil","structures"],sector:"Residential",type:"project",location:"Grand Canal Dock, Dublin",status:"Completed",value:"€10M",role:"Civil and Structural Engineers",director:"Fergal English",directorRole:"Director · Structures",directorEmail:"fergal.english@dbfl.ie",directorImage:"assets/images/team/fergal-english.jpg",updatesQuery:"Alto Vetro",summary:"A slender 17-storey residential tower beside Grand Canal Dock. Its composite steel frame, central concrete core, cantilevered balconies and limited waterside site demanded a precise structural solution."},
{id:"concert-hall",title:"National Concert Hall",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/National-Concert-Hall.jpg",discipline:["civil","structures","transportation"],sector:"Culture & Conservation",type:"project",location:"Earlsfort Terrace, Dublin",status:"In Progress",value:"Public programme",role:"Civil, Transport and Structural Engineers",director:"Colm Doyle",directorRole:"Director · Structures",directorEmail:"colm.doyle@dbfl.ie",directorImage:"assets/images/team/colm-doyle.jpg",updatesQuery:"National Concert Hall",summary:"A complex refurbishment and expansion programme across protected buildings dating from 1865. DBFL is helping retain historic structural fabric while extending design life and delivering new cultural and science spaces."},
{id:"velodrome",title:"National Velodrome & Badminton Centre",image:"https://www.dbfl.ie/wp-content/uploads/2026/06/NVBC-Web-Banner.jpg",discipline:["civil","structures"],sector:"Sport & Leisure",type:"project",location:"National Sports Campus, Dublin",status:"On Site",value:"Landmark development",role:"Civil and Structural Engineers",director:"Project team to be confirmed",directorRole:"DBFL project leadership",directorEmail:"info@dbfl.ie",updatesQuery:"National Velodrome Badminton Centre",updates:[{title:"Works on The National Velodrome and Badminton Centre",date:"18 June 2026",type:"Project update",url:"https://www.dbfl.ie/works-on-the-national-velodrome-and-badminton-centre/"},{title:"Drone footage captures rapid progress of Dublin Velodrome",type:"Video update",url:"https://www.stickybottle.com/latest-news/video-drone-footage-captures-rapid-progress-of-dublin-velodrome-208620"}],summary:"Ireland’s first purpose-built indoor velodrome is taking shape at the National Sports Campus. In collaboration with Price & Myers, DBFL is providing civil and structural engineering services within the Walls Construction design-and-build team.",video:"https://www.linkedin.com/embed/feed/update/urn%3Ali%3AugcPost%3A7482752368166514690?compact=1"},
{id:"the-frame",title:"The Frame, Baggot Street",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/The-Frame1.jpg",discipline:["civil","structures","transportation"],sector:"Commercial & Retail",type:"project",location:"Baggot Street, Dublin 2",status:"On Site",value:"€31M",role:"Civil, Transport and Structural Engineers",director:"John Hayes",directorRole:"Director · Structures (Chairman)",directorEmail:"john.hayes@dbfl.ie",directorImage:"assets/images/team/john-hayes.jpg",updatesQuery:"The Frame Baggot Street",summary:"A five-storey flexible office development over two basement levels beside the Grand Canal. Post-tensioned concrete slabs deliver long open spans with limited structural depth, while lower-carbon concrete supports the project’s sustainability targets."},
{id:"ulster-canal",title:"Ulster Canal Restoration",image:"https://www.dbfl.ie/wp-content/uploads/2024/06/Jons-drone-of-Ulster-Canal.jpg",discipline:["civil","structures","transportation"],sector:"Infrastructure & Active Travel",type:"project",location:"Clones, Co. Monaghan",status:"Ongoing",value:"€20M",role:"Civil, Structural, Transportation and PSDP Design",director:"Bill Bates",directorRole:"Director · Civils",directorEmail:"bill.bates@dbfl.ie",directorImage:"assets/images/team/bill-bates.jpg",updatesQuery:"Ulster Canal",updates:[{title:"Ulster Canal Refurbishment Project",date:"22 June 2024",type:"Project update",url:"https://www.dbfl.ie/ulster-canal-refurbishment-project/"}],summary:"The restoration delivers a new recreational marina, canal waterway, walking and cycling trails, bridges and the Clonfad Aqueduct. Re-use of site-won clay reduced imported material and supported a more efficient construction approach."}
];

const grid=document.getElementById("projectGrid"),search=document.getElementById("projectSearch"),count=document.getElementById("resultCount"),empty=document.getElementById("emptyState");
const buttons=[...document.querySelectorAll(".filter-button[data-filter]")];
const clearSearch=document.getElementById("searchClear");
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
 const visibleCards=[...grid.querySelectorAll(".project-card:not([hidden])")];
 grid.querySelectorAll(".project-card").forEach(card=>card.classList.remove("layout-wide","layout-narrow","layout-half","layout-full"));
 visibleCards.forEach((card,index)=>{
  if(visibleCards.length===1)card.classList.add("layout-full");
  else if(visibleCards.length===3)card.classList.add(index===0?"layout-full":"layout-half");
  else if(visibleCards.length>=4&&index===0)card.classList.add("layout-wide");
  else if(visibleCards.length>=4&&index===1)card.classList.add("layout-narrow");
  else card.classList.add("layout-half");
 });
 count.textContent=query?`${visible} result${visible===1?"":"s"} for “${search.value.trim()}”`:`${visible} project${visible===1?"":"s"} shown`;
 clearSearch.hidden=!query;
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
search.addEventListener("keydown",event=>{if(event.key==="Escape"&&search.value){search.value="";render();}});
clearSearch.addEventListener("click",()=>{search.value="";render();search.focus();});

let updatesRequest=0;
function decodeTitle(value){return new DOMParser().parseFromString(value||"","text/html").body.textContent||""}
function renderProjectUpdates(items){
 const section=document.getElementById("sheetUpdates"),list=document.getElementById("sheetUpdatesList");
 list.replaceChildren();
 section.hidden=!items.length;
 items.slice(0,3).forEach(item=>{
  const link=document.createElement("a");link.className="sheet-update";link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";
  const meta=document.createElement("span");meta.className="sheet-update-meta";meta.textContent=[item.type,item.date].filter(Boolean).join(" · ");
  const title=document.createElement("h4");title.textContent=item.title;
  const cta=document.createElement("span");cta.className="sheet-update-link";cta.textContent="Read update";
  link.append(meta,title,cta);list.append(link);
 });
}
async function loadProjectUpdates(project){
 const request=++updatesRequest,fallback=project.updates||[];
 renderProjectUpdates(fallback);
 if(!project.updatesQuery)return;
 const endpoint=`https://www.dbfl.ie/wp-json/wp/v2/posts?search=${encodeURIComponent(project.updatesQuery)}&per_page=3&_fields=date,link,title`;
 try{
  const response=await fetch(endpoint,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error("Feed unavailable");
  const posts=await response.json();
  if(request!==updatesRequest)return;
  const live=posts.map(post=>({title:decodeTitle(post.title?.rendered),date:new Intl.DateTimeFormat("en-IE",{day:"numeric",month:"long",year:"numeric"}).format(new Date(post.date)),type:"News & Insights",url:post.link}));
  renderProjectUpdates(live.length?live:fallback);
 }catch(error){if(request===updatesRequest)renderProjectUpdates(fallback)}
}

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
 loadProjectUpdates(p);
 sheet.classList.add("is-open");sheet.setAttribute("aria-hidden","false");document.body.classList.add("sheet-open");closeButton.focus();
}
function closeProject(){sheet.classList.remove("is-open");sheet.setAttribute("aria-hidden","true");document.body.classList.remove("sheet-open");document.getElementById("sheetVideo").querySelector("iframe").src="";returnFocus?.focus()}
grid.querySelectorAll(".project-card").forEach(card=>card.addEventListener("click",()=>openProject(card.dataset.id,card)));
closeButton.addEventListener("click",closeProject);sheet.querySelector(".sheet-backdrop").addEventListener("click",closeProject);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&sheet.classList.contains("is-open"))closeProject();if(event.key==="Tab"&&sheet.classList.contains("is-open")){const focusable=[closeButton,...panel.querySelectorAll("a[href],button:not([disabled])")];const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
render();

const awardsTrack=document.getElementById("awardsTrack");
const awardsPrevious=document.getElementById("awardsPrevious");
const awardsNext=document.getElementById("awardsNext");
function moveAwards(direction){
 const card=awardsTrack?.querySelector(".award-card");
 if(!awardsTrack||!card)return;
 const gap=16,distance=card.getBoundingClientRect().width+gap;
 awardsTrack.scrollBy({left:direction*distance,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
awardsPrevious?.addEventListener("click",()=>moveAwards(-1));
awardsNext?.addEventListener("click",()=>moveAwards(1));
