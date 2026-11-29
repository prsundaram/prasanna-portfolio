// Interactive portfolio behaviours
const career = [
 {period:'FEB 2023 — PRESENT · CURRENT CHAPTER',company:'Infosys Ltd.',role:'Senior Consultant · Client-facing Technical Lead',domain:'DIGITAL BANKING',project:'MANAGE MY ACCOUNTS · MMR · BATM',summary:'Leading technical implementation and engineering delivery for digital banking capabilities covering customer account management, relationship servicing and personalized banking experiences. Alongside delivery leadership, building practical AI engineering capabilities with Claude, reusable Skills, automation and a multi-agent orchestration system.',highlights:['Technical Lead responsibilities at the client, guiding implementation and engineering decisions.','Designed a multi-agent orchestrator to decompose work and delegate to specialist roles.','Created Claude Skills and slash commands for repeatable engineering workflows.','Driving Java, Spring Boot, microservices, REST API delivery, code quality and production reliability.'],capability:'TECHNICAL LEADERSHIP · AI ENGINEERING · AGENTIC AI'},
 {period:'JAN 2022 — FEB 2023',company:'Tata Consultancy Services',role:'Associate Consultant',domain:'TELECOMMUNICATIONS',project:'NETWORK DESIGN ADMINISTRATION',summary:'Worked on an application designed to automate network design and administration processes, reduce manual documentation and streamline workflows for network engineers.',highlights:['Led an 11-member team, coordinating tasks and providing technical guidance.','Developed and enhanced application functionality using Java and enterprise technologies.','Contributed to requirement analysis, Agile delivery, defect resolution and root-cause analysis.','Promoted coding standards, maintainability and quality through reviews and cross-functional coordination.'],capability:'TEAM LEADERSHIP · JAVA ENGINEERING · PROCESS AUTOMATION'},
 {period:'SEPT 2019 — JAN 2022',company:'Cognizant Technology Solutions',role:'Associate',domain:'FINANCIAL TECHNOLOGY · EMPLOYEE STOCK PLANS',project:'EXCHANGE MANAGER',summary:'Contributed to an application facilitating data exchange between an Administration System and an Employee Stock Plan Portal through file generation, transfer, processing and loading, supporting both manual and automated workflows.',highlights:['Led a six-member team and coordinated development activities and delivery.','Implemented Java and Spring-based application enhancements and backend integration.','Developed file processing and data exchange capabilities between upstream and downstream systems.','Handled unit and integration testing, production incidents, release support and validation.'],capability:'FINANCIAL SYSTEMS · DATA INTEGRATION · TEAM LEADERSHIP'},
 {period:'SEPT 2015 — AUG 2019',company:'Infosys Technologies',role:'Technology Analyst',domain:'INSURANCE',project:'GLOBAL SALES & SERVICING · ENTERPRISE INTEGRATION · METLINK',summary:'Worked across enterprise insurance applications focused on customer coverage management, system integration, data transformation and employee benefits administration.',highlights:['Designed backend services and integrations using Java, Spring Boot, microservices and REST APIs.','Built a Spring Boot application health dashboard for operational visibility.','Developed a Splunk query-generation utility using the Splunk SDK for Java.','Coordinated operational support and resource allocation for eight associates, ensuring 24×7×365 coverage.'],capability:'MICROSERVICES · ENTERPRISE INTEGRATION · OPERATIONS LEADERSHIP'},
 {period:'APR 2013 — AUG 2015',company:'Aosta Software Technologies India Limited',role:'Associate Developer',domain:'EDUCATION TECHNOLOGY',project:'CAMPUS MANAGEMENT SYSTEM',summary:'Developed a campus management application supporting fee management, student admissions, hostel administration, attendance, library management and HR operations.',highlights:['Built application modules using Java, Spring Framework and Hibernate.','Implemented user management, role-based access, menus and student portal features.','Integrated HDIV Security API and Apache POI for security and spreadsheet operations.','Developed admission workflows, configurable themes, alerts and Highcharts dashboards.'],capability:'FOUNDATIONAL SOFTWARE ENGINEERING · APPLICATION DEVELOPMENT'}
];
let activeCareer = 0;
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

function renderCareer(index) {
  activeCareer = (index + career.length) % career.length;
  const item = career[activeCareer];
  $('#detailPeriod').textContent = item.period;
  $('#detailCompany').textContent = item.company;
  $('#detailRole').textContent = item.role;
  $('#detailDomain').textContent = item.domain;
  $('#detailProject').textContent = item.project;
  $('#detailSummary').textContent = item.summary;
  $('#detailCapability').textContent = item.capability;
  $('#detailCount').innerHTML = `${String(activeCareer+1).padStart(2,'0')} <span>/ 05</span>`;
  $('#detailHighlights').innerHTML = item.highlights.map(line => `<div class="highlight">${line}</div>`).join('');
  $$('.timeline-node').forEach((node,i)=>{
    node.classList.toggle('active',i===activeCareer);
    node.setAttribute('aria-pressed',i===activeCareer?'true':'false');
  });
  const rail = $('.timeline-rail');
  if (window.innerWidth <= 760) {
    const node = $(`.timeline-node[data-index="${activeCareer}"]`);
    rail.scrollTo({left: Math.max(0,node.offsetLeft - 18), behavior:'smooth'});
    $('#timelineProgress').style.width = `${activeCareer/(career.length-1)*100}%`;
  } else {
    $('#timelineProgress').style.height = `${activeCareer/(career.length-1)*100}%`;
  }
}
$$('.timeline-node').forEach(node=>node.addEventListener('click',()=>renderCareer(Number(node.dataset.index))));
$('#timelinePrev').addEventListener('click',()=>renderCareer(activeCareer-1));
$('#timelineNext').addEventListener('click',()=>renderCareer(activeCareer+1));

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);} });
},{threshold:.12,rootMargin:'0px 0px -35px 0px'});
$$('.reveal').forEach(el=>revealObserver.observe(el));

// Reading progress and back-to-top control.
const progress = $('#readingProgress');
const backTop = $('#backTop');
function updateScrollUI(){
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY/scrollable)*100 : 0}%`;
  backTop.classList.toggle('visible',window.scrollY>560);
}
window.addEventListener('scroll',updateScrollUI,{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Mobile navigation.
const menuToggle=$('#menuToggle'), mainNav=$('#mainNav');
menuToggle.addEventListener('click',()=>{
  const open=mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
});
$$('.main-nav a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Expand the full credential list.
const certToggle=$('#certToggle');
certToggle.addEventListener('click',()=>{
  const expanded=$('#certExtra').classList.toggle('open');
  certToggle.setAttribute('aria-expanded',String(expanded));
  certToggle.innerHTML=expanded?'Show fewer credentials <span>−</span>':'Show all credentials <span>＋</span>';
});

$('#yearNow').textContent=new Date().getFullYear();
renderCareer(0);
updateScrollUI();
