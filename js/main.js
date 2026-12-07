const slides = [...document.querySelectorAll('.slide')];
const tabs = [...document.querySelectorAll('.hero-tab')];
const dots = [...document.querySelectorAll('.dot')];
let current = 0;
let timer;

function showSlide(index){
  if (!slides.length || !Number.isFinite(index)) return;
  current = (index + slides.length) % slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===current));
  tabs.forEach((tab,i)=>tab.classList.toggle('is-active',i===current));
  dots.forEach((dot,i)=>dot.classList.toggle('is-active',i===current));
  resetTimer();
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function resetTimer(){
  clearInterval(timer);
  if (slides.length > 1 && !reducedMotion.matches && !document.hidden) {
    timer = setInterval(()=>showSlide(current+1),6500);
  }
}
reducedMotion.addEventListener('change', resetTimer);
document.addEventListener('visibilitychange', resetTimer);
document.getElementById('prevSlide')?.addEventListener('click',()=>showSlide(current-1));
document.getElementById('nextSlide')?.addEventListener('click',()=>showSlide(current+1));
[...tabs,...dots].forEach(btn=>btn.addEventListener('click',()=>showSlide(Number(btn.dataset.go))));
resetTimer();

const header=document.getElementById('siteHeader');
window.addEventListener('scroll',()=>header?.classList.toggle('is-scrolled',window.scrollY>40));

const menuToggle=document.getElementById('menuToggle');
const mobileNav=document.getElementById('mobileNav');
const menuClose=document.getElementById('menuClose');
let menuReturnFocus=null;
function setMenuOpen(open){
  if (!mobileNav || !menuToggle || !menuClose) return;
  if(open) menuReturnFocus=document.activeElement;
  mobileNav.classList.toggle('is-open',open);
  mobileNav.setAttribute('aria-hidden',String(!open));
  mobileNav.inert=!open;
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  document.body.classList.toggle('menu-open',open);
  if(open){menuClose.focus();}
  else if(menuReturnFocus instanceof HTMLElement){menuReturnFocus.focus();}
}
menuToggle?.addEventListener('click',()=>setMenuOpen(true));
menuClose?.addEventListener('click',()=>setMenuOpen(false));
const menuSubcategories={
  'About Us':[
    ['About DBFL','about.html'],
    ['Our Team','https://dbfl-team.vercel.app/'],
    ['Values & Social Responsibility','values.html']
  ],
  'Projects':[
    ['All Projects','projects.html'],
    ['Awards','https://www.dbfl.ie/projects/awards/'],
    ['Case Studies','https://www.dbfl.ie/projects/?project-category=&project-sector=case-studies']
  ],
  'Careers':[
    ['Careers at DBFL','careers.html'],
    ['Graduate Development Programme','https://www.dbfl.ie/graduate-development-programme/'],
    ['Early Career Programme','https://www.dbfl.ie/early-career-programme/']
  ],
  'Sustainability':[
    ['Sustainability at DBFL','https://www.dbfl.ie/sustainability/'],
    ['Environmental, Social & Governance Report','https://www.dbfl.ie/sustainability-2/']
  ]
};

document.querySelectorAll('.overlay-links > a').forEach(anchor=>{
  const items=menuSubcategories[anchor.textContent.trim()];
  if(!items)return;
  const group=document.createElement('div');
  group.className='nav-accordion';
  const button=document.createElement('button');
  button.className='nav-parent-toggle';
  button.type='button';
  button.setAttribute('aria-expanded','false');
  button.innerHTML=`<span>${anchor.textContent.trim()}</span><span class="nav-disclosure" aria-hidden="true">+</span>`;
  const submenu=document.createElement('div');
  submenu.className='nav-submenu';
  const inner=document.createElement('div');
  inner.className='nav-submenu-inner';
  items.forEach(([label,href])=>{
    const link=document.createElement('a');
    link.href=href;
    link.textContent=label;
    inner.appendChild(link);
  });
  submenu.appendChild(inner);
  group.append(button,submenu);
  anchor.replaceWith(group);
  button.addEventListener('click',()=>{
    const willOpen=!group.classList.contains('is-open');
    document.querySelectorAll('.nav-accordion.is-open').forEach(openGroup=>{
      if(openGroup!==group){
        openGroup.classList.remove('is-open');
        openGroup.querySelector('.nav-parent-toggle')?.setAttribute('aria-expanded','false');
      }
    });
    group.classList.toggle('is-open',willOpen);
    button.setAttribute('aria-expanded',String(willOpen));
  });
});

mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));
document.addEventListener('keydown',event=>{
  if(!mobileNav?.classList.contains('is-open')) return;
  if(event.key==='Escape'){setMenuOpen(false);return;}
  if(event.key==='Tab'){
    const focusable=[...mobileNav.querySelectorAll('a[href],button:not([disabled]),input:not([disabled])')];
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
  }
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('is-visible')});
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Interactive anniversary timeline
const timelineData = {
  pre1987: {
    displayYear: 'Pre-1987',
    kicker: 'Before DBFL',
    title: 'The practice that came before',
    text: 'Paddy Darling, Ronald Battye, Paul Forde and Jim Lawler were junior partners in Stanislaus Kenny & Partners from the early 1980s.',
    archive: 'Major work included the £40 million Wheatfield works and prison contract, one of the country’s largest projects at the time.',
    image: 'assets/images/office-merrion-square.jpg?v=2',
    imageLabel: 'The story starts before 1987'
  },
  1987: {
    displayYear: '1987',
    kicker: 'Where it all began',
    title: 'DBFL is founded',
    text: 'Paddy Darling, Ronald Battye, Paul Forde and Jim Lawler established a new practice after the partners of Stanislaus Kenny & Partners chose to separate.',
    archive: 'The first office occupied a rented floor at 55 Merrion Square. Money was tight, and the founders had to knock on doors to win work.',
    image: 'assets/images/founders-1987.jpg',
    imageLabel: 'The four founders'
  },
  1997: {
    displayYear: '1997',
    kicker: 'Broadening the practice',
    title: 'From housing to prominent projects',
    text: 'DBFL’s portfolio expanded beyond its early housing work into larger residential, civic and cultural projects.',
    archive: 'Projects from this chapter include Alto Vetro, the Criminal Courts of Justice and the National Concert Hall.',
    image: 'assets/images/project-alto-vetro.jpg',
    imageLabel: 'Alto Vetro'
  },
  2008: {
    displayYear: '2008',
    kicker: 'Challenging times',
    title: 'Resilience through a difficult market',
    text: 'The construction crash reshaped the Irish market. DBFL came through a severe downturn and began a gradual recovery from 2014.',
    archive: 'The experience influenced the next phase of the business, with greater diversification and a stronger public sector base.',
    image: 'assets/images/office-herbert-house.jpg',
    imageLabel: 'A resilient practice'
  },
  2014: {
    displayYear: '2014',
    kicker: 'Sustainable, targeted growth',
    title: 'A broader, more balanced practice',
    text: 'DBFL developed its Civil, Structural, Transportation and Energy services while building a respected transport team.',
    archive: 'Public sector projects grew to represent approximately 30–40% of turnover, supported by relationships with major clients.',
    image: 'assets/images/office-ormond-house.jpg',
    imageLabel: 'Ormond House'
  },
  2024: {
    displayYear: '2024',
    kicker: 'A national footprint',
    title: 'One firm across four locations',
    text: 'The opening of the Galway office completed a national presence that began in Dublin and expanded to Waterford in 2008 and Cork in 2019.',
    archive: 'Dublin 1987. Waterford 2008. Cork 2019. Galway 2024.',
    image: 'assets/images/ireland-offices-map.svg',
    imageLabel: 'Four offices across Ireland'
  },
  2026: {
    displayYear: '2026',
    kicker: 'Built on hard work',
    title: 'Made stronger by great people',
    text: 'DBFL grew from four founders with limited resources into one of Ireland’s leading consulting engineering practices.',
    archive: 'The company has grown. The principles of accessible leadership, technical responsibility and close client relationships remain.',
    image: 'assets/images/dbfl-team-2026.webp',
    imageLabel: 'The DBFL team at the 2026 town hall'
  },
  2027: {
    displayYear: '2027',
    kicker: 'Celebrating 40 years',
    title: 'Engineering sustainable futures',
    text: 'DBFL marks four decades of engineering progress—celebrating the people, partnerships and projects that shaped the practice while looking confidently towards the future.',
    archive: '1987–2027. Forty years of technical responsibility, trusted collaboration and lasting value.',
    image: 'assets/images/dbfl-40-celebrating.webp',
    imageLabel: 'DBFL celebrates 40 years'
  }
};

const yearButtons = [...document.querySelectorAll('.timeline-year')];
const timelineYears = document.querySelector('.timeline-years');
const timelinePanel = document.getElementById('timelinePanel');

function updateTimeline(year, focusPanel = false){
  const data = timelineData[year];
  if(!data || !timelinePanel) return;
  const index = yearButtons.findIndex(btn => btn.dataset.year === String(year));
  timelinePanel.classList.add('is-changing');
  setTimeout(() => {
    document.getElementById('timelinePanelYear').textContent = data.displayYear || year;
    document.getElementById('timelineKicker').textContent = data.kicker;
    document.getElementById('timelineTitle').textContent = data.title;
    document.getElementById('timelineText').textContent = data.text;
    document.getElementById('timelineArchive').textContent = data.archive;
    document.getElementById('timelineImageLabel').textContent = data.imageLabel || 'DBFL archive';
    document.getElementById('timelineImage').style.backgroundImage = `linear-gradient(145deg,rgba(241,90,36,.18),rgba(255,255,255,.04)),url('${data.image}')`;
    yearButtons.forEach((btn,i)=>{
      const active = i === index;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-selected',String(active));
    });
    timelineYears.dataset.index = String(index);
    timelinePanel.classList.remove('is-changing');
    if(focusPanel) timelinePanel.focus({preventScroll:true});
  },220);
}

yearButtons.forEach((btn,index)=>{
  btn.addEventListener('click',()=>updateTimeline(btn.dataset.year));
  btn.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    let next=index;
    if(event.key==='ArrowRight') next=(index+1)%yearButtons.length;
    if(event.key==='ArrowLeft') next=(index-1+yearButtons.length)%yearButtons.length;
    if(event.key==='Home') next=0;
    if(event.key==='End') next=yearButtons.length-1;
    yearButtons[next].focus();
    updateTimeline(yearButtons[next].dataset.year);
  });
});

// Set the initial timeline panel from the selected tab on first load.
// This prevents the CSS fallback image from showing until the user changes tabs.
updateTimeline('pre1987');

// Interactive office journey: selecting a milestone highlights its matching map pin.
const officeItems = [...document.querySelectorAll('.office-milestones li[data-office]')];
const officePins = [...document.querySelectorAll('.office-map-pin[data-office]')];
function setActiveOffice(office) {
  officeItems.forEach(item => {
    const active = item.dataset.office === office;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  officePins.forEach(pin => {
    const active = pin.dataset.office === office;
    pin.classList.toggle('is-active', active);
    pin.setAttribute('aria-pressed', String(active));
  });
}
officeItems.forEach(item => {
  item.addEventListener('click', () => setActiveOffice(item.dataset.office));
  item.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveOffice(item.dataset.office);
    }
  });
});
officePins.forEach(pin => pin.addEventListener('click', () => {
  setActiveOffice(pin.dataset.office);
  const matchingItem = officeItems.find(item => item.dataset.office === pin.dataset.office);
  if (matchingItem) matchingItem.scrollIntoView({block:'nearest',behavior:reducedMotion.matches?'auto':'smooth'});
}));
document.querySelectorAll('.office-map-pin .pin-label a').forEach(link=>link.addEventListener('click',event=>event.stopPropagation()));
setActiveOffice('dublin');

// Life at DBFL: load the existing DBFL Vimeo film only when requested.
const peopleVideoLaunch=document.getElementById('peopleVideoLaunch');
const peopleVideoDialog=document.getElementById('peopleVideoDialog');
const peopleVideoClose=document.getElementById('peopleVideoClose');
const peopleVideoFrame=document.getElementById('peopleVideoFrame');
if(peopleVideoLaunch&&peopleVideoDialog&&peopleVideoClose&&peopleVideoFrame){
  let videoReturnFocus=null;
  function closePeopleVideo(){
    peopleVideoDialog.classList.remove('is-open');
    peopleVideoDialog.setAttribute('aria-hidden','true');
    peopleVideoDialog.inert=true;
    peopleVideoFrame.replaceChildren();
    document.body.classList.remove('video-open');
    if(videoReturnFocus)videoReturnFocus.focus();
  }
  peopleVideoLaunch.addEventListener('click',()=>{
    videoReturnFocus=document.activeElement;
    const frame=document.createElement('iframe');
    frame.src='https://player.vimeo.com/video/1153988565?autoplay=1';
    frame.title='Life at DBFL';
    frame.allow='autoplay; fullscreen; picture-in-picture';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    peopleVideoFrame.replaceChildren(frame);
    peopleVideoDialog.inert=false;
    peopleVideoDialog.classList.add('is-open');
    peopleVideoDialog.setAttribute('aria-hidden','false');
    document.body.classList.add('video-open');
    peopleVideoClose.focus();
  });
  peopleVideoClose.addEventListener('click',closePeopleVideo);
  peopleVideoDialog.addEventListener('click',event=>{if(event.target===peopleVideoDialog)closePeopleVideo();});
  document.addEventListener('keydown',event=>{
    if(!peopleVideoDialog.classList.contains('is-open'))return;
    if(event.key==='Escape'){closePeopleVideo();}
    if(event.key==='Tab' && event.shiftKey && document.activeElement===peopleVideoClose){
      event.preventDefault();
      peopleVideoFrame.querySelector('iframe')?.focus();
    }
  });
}
