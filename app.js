const menu=[
['cookie.jpg','12″ cookie cake','$40','12-in-cookie-cakes-1','Cookie cakes','Bear and pine forest design shown.'],
['lemon.avif','Lemon blueberry cake','$95','lemon-blueberry-cake-8-in','Cakes','8-inch cake topped with blueberries.'],
['biscoff.avif','Biscoff cookie butter cupcakes','$45','biscoff-cookie-butter-cupcakes','Cupcakes','Cookie butter cupcakes with a biscuit on top.'],
['pops.avif','Cake pops','From $38','cake-pops-by-dozen','Pops','By the dozen. Heart designs shown.'],
['smash.avif','First birthday smash cake','$35','first-birthday-smash-cake','Cakes','Four layers, 4 inches. Price varies by design.'],
['barrel.avif','6″ barrel cake','$100','6-in-barrel-cake','Cakes','Price depends on the beverages on top. Confirm details with the baker.']
];
const base='https://bakesy.shop/b/the-crafty-cookie/products/';
let list=[],pos=0;
function render(group){
 list=menu.map((_,i)=>i).filter(i=>group==='All'||menu[i][4]===group);
 grid.innerHTML=list.map(i=>{
 const [src,title,cost,slug,,detail]=menu[i];
 return '<figure><button onclick="openPhoto('+i+')" aria-label="Enlarge '+title+'"><img src="img/'+src+'" alt="'+title+'"></button><figcaption>'+title+'</figcaption><b>'+cost+'</b><p>'+detail+'</p><p><a href="'+base+slug+'">View on Bakesy ↗</a></p></figure>'
 }).join('');
 for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===group)
}
for(const g of new Set(['All',...menu.map(m=>m[4])])){
 const b=document.createElement('button');b.textContent=g;b.onclick=()=>render(g);filters.append(b)
}
render('All');
function openPhoto(i){
 if(!list.includes(i))render('All');
 pos=list.indexOf(i);
 const [src,title,cost,slug,,detail]=menu[i];
 photo.src='img/'+src;photo.alt=title;document.querySelector('#name').textContent=title;
 desc.textContent=cost+' · '+detail;buy.href=base+slug;
 if(!viewer.open)viewer.showModal()
}
function move(d){openPhoto(list[(pos+d+list.length)%list.length])}
viewer.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
const fmt=d=>d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const today=['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
date.min=today;
date.oninput=()=>{
 if(!date.value||!date.validity.valid){result.textContent='Choose today or a future date.';return}
 const day=86400000,event=new Date(date.value+'T00:00:00Z');
 const friday=new Date(+event-((event.getUTCDay()+2)%7||7)*day);
 const by=new Date(+friday-14*day);
 result.textContent=friday<new Date(today)?'The preceding Friday has passed. Ask the baker about alternatives.':
 'Suggested pickup: '+fmt(friday)+'. '+(by<new Date(today)?'Inside the two-week window. Check rush fees and availability.':'Request by '+fmt(by)+' to allow two weeks.')+' Confirm on Bakesy.'
};
