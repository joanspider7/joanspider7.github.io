const $=s=>document.querySelector(s);
const views={
 assembly:"LIONESS assembly with the solar panels hidden, showing the optics and electronics.",
 frame:"The LIONESS frame, shown without the internal hardware.",
 avionics:"The isolated avionics stack with board carriers, battery holders, and reaction wheels."
};
for(const b of document.querySelectorAll('.toggle button')){
 b.onclick=()=>{
  const id=b.dataset.model;
  $('.model').src=''+id+'.webp';
  $('.model').alt=views[id];
  for(const el of b.parentElement.children) el.setAttribute('aria-pressed',el===b);
 }
}
const projects={
 lioness:{
  title:'LIONESS 6U CubeSat',group:'Columbia Space Initiative',role:'Structures & Thermals Lead',date:'November 2026 · Critical Design Review',
  intro:'Our spectrograph takes up half of a 6U spacecraft. I worked with the avionics team to fit the electronics into the other half without blocking the optical path.',
  sections:[
   ['Two bays, one frame','The spacecraft measures 366 × 226.3 × 100 mm. We reserved 3U for the spectrograph and its optical tubes and 3U for electronics. As the avionics team selected components, I checked their dimensions against the assembly and updated the CAD layout.','other','The open frame shows the optical tubes and electronics side by side. Solar wings hidden.'],
   ['Stacking the electronics','From bottom to top, our design places the radio, batteries, power system, flight computer, torquer carrier, and reaction wheels in a single stack. The radio, power system, and flight computer use 85 × 85 mm carriers. Corner standoffs set the gaps between boards.','avionics','Avionics stack in isolation. The gaps between boards need to accommodate components, plugs, and cable bends.'],
   ['Making room for batteries','Our review model placed eight 18650 cells in two four-cell holders between the communications and power boards. Putting the cells next to the power board gives the temperature sensor a short path to the cell it monitors during charging. The final battery configuration was still open at review.','battery','Two four-cell holders from the team’s critical design review.'],
   ['Choosing a frame material','I compared 6061-T6 and 7075 aluminum with my co-lead, weighing thermal conductivity, cost, and whether we could machine the frame in-house. The design we presented used 7075 aluminum with a nominal wall thickness of 3 mm and called for outsourced machining.','frame','Frame geometry at the design review, before fabrication.'],
   ['Checking deployment clearance','The solar wings have to fit against the frame for launch and clear the spacecraft as they pivot outward. Our design used two 200 × 315 mm wings with 12 cells each. The team proposed a burn-wire release to free them from their restraints.','wings','Deployed configuration from the review. The release mechanism was still in design.'],
   ['Leading the review','I coordinate about 15 students working on structures, payload mounts, and thermal simulations. I assign design work and review progress. At the November review, I presented our mechanical design with the team to faculty and industry experts. Before choosing final standoffs, we still needed to verify hole locations, populated board heights, and access for connectors and assembly tools.']
  ],credit:'CAD and review images: Columbia Space Initiative, LIONESS team, November 2026. Rendered colors and finishes are illustrative.'
 },
 formula:{
  title:'Formula SAE manufacturing',group:'Columbia Formula Racing',role:'Manufacturing Team Member',date:'November 2025 – Present',
  intro:'I work in the shop on parts for our electric race car, from preparing aluminum stock to machining a batch of 10 battery pack tabs with the team.',
  sections:[
   ['A batch of 10 pack tabs','Before running the CNC mill, I reviewed the existing CAM toolpaths and setup sheets. I used them to select the cutting tools and check how deep each operation would cut. I then worked with the team to mill the tabs for the battery pack.','tabs','Machined battery pack tabs on the shop bench.'],
   ['A suspension rocker','I cut aluminum stock to size on the horizontal and vertical bandsaws and helped mill a suspension rocker. The operations included machining the outer profile, pockets, and holes shown here.','rocker','The rocker after machining, with the central bore and mounting holes visible.'],
   ['Nickel fuse samples','I used a waterjet to cut fuse samples from nickel strip. The electrical team needed the samples for tests supporting the car’s electrical safety documentation.','nickel','Waterjet-cut nickel strip prepared for fuse testing.'],
   ['Building an ergonomics jig','I used a laser cutter to cut the wooden components of an ergonomics jig and a drill press to make the mounting holes.']
  ]
 },
 lioncub:{
  title:'LionCub flight hardware',group:'Columbia Space Initiative',role:'CubeSat Structures Team',date:'1U CubeSat · Reached orbit',
  intro:'LionCub reached orbit as Columbia’s first satellite. I worked on the mechanism designed to move a resin-printed Roar-ee, our school mascot, into view of the onboard camera.',
  sections:[
   ['Inside a 1U CubeSat','The door and slider had to fit inside the frame for launch. I modeled the existing spring mechanism in CAD and proposed how to mount it. My teammates refined the mounting arrangement for the hardware that flew.','lioncub','Prelaunch CAD assembly with the hinged door closed. The final door is shown below.'],
   ['How the slider works','The burn wire was designed to release the restraint. The spring would then drive the slider outward, pushing the door open and carrying Roar-ee into the camera’s view.','slider','The blue slider travels along the silver guide.'],
   ['Working on flight hardware','I used a drill press to make mounting holes in the aluminum flight frame and checked the hole sizes against the assembly fasteners. We tracked LionCub in orbit, but I don’t have confirmation that the door opened.','flight','The assembled satellite before launch. The door hinge is visible on the right.']
  ],
  credit:'CAD models and flight hardware photo: Columbia Space Initiative, LionCub team. Render colors distinguish components and do not indicate flight materials.'
 },
 amazon:{
  title:'Hardware test automation',group:'Amazon · Cupertino, CA',role:'Software Development Engineer Intern',date:'May – August 2026',
  intro:'Finding the right logs after a hardware regression test took about 25 minutes of manual work. I built a diagnostic tool that retrieves them in one request.',
  sections:[
   ['From a failed test to the right logs','I built a pipeline to collect, validate, and package telemetry and logs from automated hardware tests. The tool lets an engineer identify the unit and failure mode and retrieve the relevant logs together.'],
   ['Preserving test data','The pipeline used AWS Lambda, S3, DynamoDB, and Step Functions. I reduced steady-state log storage by roughly 50% and checked that the stored data remained intact using byte-level comparisons and 42 automated tests against known-good outputs.']
  ]
 }
};
const detail=$('#detail'),home=$('#home'),dialog=$('dialog');
function route(){
 const key=location.hash.slice(1);
 const p=Object.hasOwn(projects,key)?projects[key]:null;
 dialog.close();detail.hidden=!p;home.hidden=!!p;
 document.title=(p?p.title+' | Joan Delgadillo':'Joan Delgadillo | Mechanical Engineering');
 if(!p){
  const target=document.getElementById(key||'top')||document.body;
  target.scrollIntoView();return;
 }
 detail.innerHTML='<a class="read" href="#projects">All projects</a><div class="case"><p class="kicker">'+p.group+'</p><h1>'+p.title+'</h1><p class="summary">'+p.intro+'</p><div class="facts"><b>'+p.role+'</b><span>'+p.date+'</span></div></div>'+
 p.sections.map(([title,copy,img,cap])=>'<section class="row '+(img?'':'plain')+'"><div><h3>'+title+'</h3><p>'+copy+'</p></div>'+(img?'<figure><button class="zoom '+img+'" aria-label="Enlarge image: '+cap+'"><img src="'+img+'.webp" alt="'+cap+'"></button><figcaption>'+cap+'</figcaption></figure>':'')+'</section>').join('')+
 (p.credit?'<p class="credit">'+p.credit+'</p>':'')+'<a class="btn primary" href="#projects">All projects</a>';
 window.scrollTo(0,0);detail.querySelector('h1').tabIndex=-1;detail.querySelector('h1').focus({preventScroll:true});
}
detail.addEventListener('click',e=>{
 const img=e.target.closest('.zoom')?.querySelector('img');if(!img)return;
 const enlarged=dialog.querySelector('img');enlarged.src=img.src;enlarged.alt=img.alt;
 dialog.querySelector('p').textContent=img.alt;dialog.showModal();
});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
window.addEventListener('hashchange',route);route();
