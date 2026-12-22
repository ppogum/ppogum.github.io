'use strict';
const projects = {
  0: {title:'Ppogum 뽀금이', slug:'ppogum', count:7, alt:['수족관 메인','분홍빛 수족관','물고기 성장','밤의 수족관','수족관 메뉴','물고기 도감','수족관 꾸미기'], paragraphs:[
    '“내 운동 기록이 게임으로 이어지면 어떨까?”에서 출발했어요.<br>걸음 수로 물고기를 키우는 게임으로,<br>기획부터 디자인, 출시까지 완료했어요.'],
    link:{label:'App Store에서 다운로드',url:'https://apps.apple.com/kr/app/%EB%BD%80%EA%B8%88-%EA%B1%B8%EC%9D%8C%EC%9C%BC%EB%A1%9C-%ED%82%A4%EC%9A%B0%EB%8A%94-%EC%96%B4%ED%95%AD/id6838712019'}},
  6: {title:'마이둥 on Desktop', slug:'mydoong', count:2, alt:['마이둥 물고기 캐릭터','맥 데스크탑에서 움직이는 마이둥'], paragraphs:[
    'ChatGPT에서 펫을 만든 뒤,<br>채팅창 밖에서도 함께하면 좋겠다는 생각으로 시작했어요.<br>내 맥북 데스크탑 위를 떠다니는 펫을 직접 만들었어요.<br>누구나 자신만의 데스크탑 펫을 만들 수 있도록 제작 프롬프트를 정리했어요.']},
  5: {title:'OPIc Coach', slug:'opic', count:8, paragraphs:[
    '7일 독학으로 오픽 IH를 받기 위해 직접 만든 실전 연습 앱이에요. 검색창에 입력한 내용을 바탕으로 AI가 최신 기출 정보와 오픽 유튜브 스크립트를 검색·정리하고, 연습 문제와 모의고사로 구성해 실전처럼 훈련할 수 있도록 만들었어요. 직접 사용하며 준비해 실제 IH를 달성했어요.']},
  3: {title:'Face Balance', slug:'face', count:0, alt:['AI 분석가 AURA 소개','얼굴 분석 기술 소개','분석 데이터 안내','카메라 권한 안내','얼굴 스캔','부위별 분석 결과'], paragraphs:[
    '내 얼굴의 비율을 확인하고 싶다는 호기심에서 시작했어요.<br>MediaPipe Face Mesh를 연동해 478개 랜드마크로 얼굴을 매핑해<br>얼굴을 따라 흐르는 스캔 효과부터 부위별 지표와 메쉬 표현까지 세밀하게 구현했어요.<br>얼굴 스캔 과정의 시각적 피드백과 안내, 결과를 이해하는 화면의 흐름을 고민해요.']},
  7: {title:'우리', slug:'woori', count:6, paragraphs:[
    '“둘만의 디데이와 약속을 한곳에 모으면 어떨까?”에서 출발했어요.<br>함께한 날을 세고, 캘린더로 데이트를 요청하고,<br>위시리스트와 사진을 함께 채워가는 커플 디데이 앱이에요.<br>홈 화면에 설치해 쓰는 웹앱으로 기획하고 디자인하며 직접 만들었어요.']},
  8: {title:'English Widget 영어위젯', slug:'english', count:8, paragraphs:[
    '“내가 자주 쓰는 말투로 영어를 배운다면 어떨까?”에서 출발했어요.<br>매일 자기 전 GPT와 나눈 대화로 데이터를 쌓아<br>홈 화면과 잠금화면 위젯에 보여지게 했어요.<br>매일 밤 나눈 대화는 구글 문서에 복습노트로 올라오고,<br>표현 학습부터 퀴즈, 평가까지 확인할 수 있어요.']},
  4: {title:'NAILO — 네일 예약 플랫폼', paragraphs:[
    '시술 옵션에 따라 예상 시간과 금액을 계산하고,<br>예약 가능한 시간을 보여주는 네일 예약 서비스를 만들었어요.<br>반복 문의 없이 직접 확인하고 예약하도록 설계하고,<br>당일 빈자리는 옵션을 간소화한 별도 흐름으로 구성했어요.',
    '<strong>데스크 리서치·사용자 인터뷰</strong>부터 <strong>퍼소나·저니맵, 와이어프레임·화면 설계, UX/UI 디자인</strong>까지 전 과정을 진행했어요.']},
  2: {title:'샐러디 앱 개선', paragraphs:[
    '복잡한 커스텀 옵션을 단계별로 정리하고,<br>선택한 재료와 금액을 한눈에 확인·수정하도록 주문 흐름을 개선했어요.<br>자주 먹는 조합을 ‘나만의 메뉴’로 저장해 재주문으로 연결하고,<br>홈의 주요 기능과 멤버십 혜택도 쉽게 찾도록 재구성했어요.',
    '아이콘과 디자인 시스템을 함께 정리하고 있어요.']}
};
const projectDialog=document.getElementById('project-dialog');
const contactDialog=document.getElementById('contact-dialog');
function gallery(project){
 const host=document.getElementById('project-gallery');host.replaceChildren();
 if(!project.count)return;
 const files={ppogum:'ppogum-gallery.png',face:'face-gallery.png',mydoong:'mydoong-gallery.png',opic:'opic-gallery.png',woori:'woori-gallery.webp',english:'english-gallery.webp'};
 const frame=document.createElement('div');frame.className='gallery-frame';
 const track=document.createElement('div');track.className='gallery-track';track.tabIndex=0;track.setAttribute('role','region');track.setAttribute('aria-label',project.title+' 전체 이미지. 좌우로 스크롤');
 const img=document.createElement('img');img.src='assets/web/'+files[project.slug]+'?v=gallery-20261222b';img.alt=project.title+' 전체 화면 모음';img.draggable=false;img.height=project.slug==='face'?307:305;img.width={ppogum:1277,face:1084,mydoong:747,opic:1295,woori:936,english:1254}[project.slug];track.append(img);
 const next=document.createElement('button');next.className='gallery-next';next.textContent='SWIPE →';next.setAttribute('aria-label','이미지를 오른쪽으로 스크롤');frame.append(track,next);host.append(frame);
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const move=direction=>{const atEnd=track.scrollLeft>=track.scrollWidth-track.clientWidth-2;track.scrollTo({left:direction===1&&atEnd?0:track.scrollLeft+direction*track.clientWidth*.75,behavior:reduced?'instant':'smooth'})};
 next.onclick=()=>move(1);track.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 let drag=null;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:track.scrollLeft};track.classList.add('dragging');track.setPointerCapture(e.pointerId)});
 track.addEventListener('pointermove',e=>{if(drag)track.scrollLeft=drag.left-(e.clientX-drag.x)});
 const end=()=>{drag=null;track.classList.remove('dragging')};
 track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);track.addEventListener('lostpointercapture',end);
}
document.querySelectorAll('.card').forEach(card=>card.addEventListener('click',()=>{
 const p=projects[card.dataset.id];document.getElementById('project-title').textContent=p.title;
 document.getElementById('project-description').innerHTML=p.paragraphs.map(text=>`<p>${text}</p>`).join('');
 const link=document.getElementById('project-link');link.hidden=!p.link;if(p.link){link.href=p.link.url;link.textContent=p.link.label+' ↗'}else link.removeAttribute('href');
 document.getElementById('project-attachment').hidden=card.dataset.id!=='6';document.getElementById('project-attachment').open=false;gallery(p);projectDialog.showModal();projectDialog.scrollTop=0;
}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 document.querySelectorAll('.card').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.type!==button.dataset.filter);
}));
for(const dialog of [projectDialog,contactDialog]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
}
document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{if(!contactDialog.contains(link))link.addEventListener('click',e=>{e.preventDefault();document.getElementById('copy-status').textContent='';contactDialog.showModal()})});
document.getElementById('copy-email').onclick=async()=>{const email=document.getElementById('contact-email');const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText(email.value);status.textContent='이메일 주소를 복사했어요.'}catch{email.focus();email.select();status.textContent='이메일 주소를 선택해 복사해 주세요.'}};


