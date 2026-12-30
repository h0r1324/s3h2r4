// 파일이 아직 없는 이미지·영상 자리에 필요한 파일 이름을 표시
function missing(el){
  const d=document.createElement('div');
  d.className=el.classList.contains('media')?'media missing':'missing';
  d.style.cssText=el.style.cssText;
  d.textContent=el.getAttribute('src');
  el.replaceWith(d);
}
document.querySelectorAll('.icon img,.media').forEach(el=>{
  if(el.error||(el.tagName==='IMG'&&el.complete&&!el.naturalWidth))missing(el);
  else el.addEventListener('error',()=>missing(el),{once:true});
});

// #about, #contact-form 주소로 창 열기
const dialogs={'#about':'dlg-about','#contact-form':'dlg-contact-form'};
function route(){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  const id=dialogs[location.hash];
  if(id)document.getElementById(id).showModal();
}
addEventListener('hashchange',route);
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
  d.addEventListener('close',()=>{
    if(dialogs[location.hash]===d.id)history.replaceState(null,'',location.pathname+location.search);
  });
});

// 정적 사이트에는 메일 서버가 없으므로 방문자의 메일 앱으로 전달
document.querySelector('.contact form').addEventListener('submit',e=>{
  e.preventDefault();
  location.href='mailto:s3h2r4@gmail.com?body='+encodeURIComponent(e.target.message.value);
});

// 이전·다음 작업 버튼
const stops=[...document.querySelectorAll('#top,.project,#end')];
const arrows=document.querySelector('.arrows');
const place=()=>arrows.classList.toggle('on',scrollY>innerHeight*.5);
addEventListener('scroll',place,{passive:true});
arrows.addEventListener('click',e=>{
  const step=+e.target.dataset.step;if(!step)return;
  const pos=s=>s.getBoundingClientRect().top-28;
  const to=step>0?stops.find(s=>pos(s)>30):stops.filter(s=>pos(s)<-30).pop();
  if(to)to.scrollIntoView();
});
place();route();
