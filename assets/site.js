const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.primary-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open){d.parentElement.querySelectorAll('details').forEach(x=>{if(x!==d)x.open=false;});}}));const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const winsFeed=document.getElementById('winsFeed');
if(winsFeed){
  let winItems=[
    {icon:'⭐',name:'N****i',game:'Poker',amount:'₹95,500'},
    {icon:'🎰',name:'H****r',game:'Live Baccarat',amount:'₹1,80,000'},
    {icon:'😊',name:'R****m',game:'Cricket Betting',amount:'₹45,000'},
    {icon:'🎉',name:'S****a',game:'Teen Patti',amount:'₹1,20,000'},
    {icon:'🏆',name:'K****l',game:'Slot Machine',amount:'₹78,500'},
    {icon:'💰',name:'F****n',game:'Live Roulette',amount:'₹2,35,000'}
  ];
  const amountPool=['₹95,500','₹1,80,000','₹45,000','₹1,20,000','₹78,500','₹2,35,000','₹1,05,000','₹88,000','₹2,10,000'];
  const renderWins=()=>{winsFeed.innerHTML=winItems.map(item=>`<div class="win-row"><div class="win-icon">${item.icon}</div><div class="win-meta"><strong>${item.name}</strong><span>${item.game}</span></div><div class="win-amount">${item.amount}</div></div>`).join('');};
  renderWins();
  setInterval(()=>{
    const first=winItems.shift();
    first.amount=amountPool[Math.floor(Math.random()*amountPool.length)];
    winItems.push(first);
    renderWins();
  },2600);
}


// Home live score animation

const liveMatchesGrid=document.getElementById('liveMatchesGrid');
if(liveMatchesGrid){
  const liveStamp=document.getElementById('liveScoreStamp');
  const cards=[...liveMatchesGrid.querySelectorAll('.live-match-card')];
  const scoreStates=[
    [
      {league:'🏏 T20 Series',status:'LIVE',statusClass:'live',home:'Bangladesh',homeScore:'145/6',away:'India',awayScore:'120/4',update:'The 16th over is underway.',odds:['BD 1.85','IND 2.10','Draw 3.50']},
      {league:'⚽ Premier League',status:'LIVE',statusClass:'live',home:'Man City',homeScore:'2',away:'Arsenal',awayScore:'1',update:'67 minutes running.',odds:['City 1.45','ARS 3.20','Draw 4.00']},
      {league:'🏏 ODI Series',status:'Tomorrow',statusClass:'upcoming',home:'Pakistan',homeScore:'',away:'Sri Lanka',awayScore:'',update:'Tomorrow 8:00 PM (IST)',odds:['PAK 1.75','SL 2.30','Draw 3.80']}
    ],
    [
      {league:'🏏 T20 Series',status:'LIVE',statusClass:'live',home:'Bangladesh',homeScore:'151/6',away:'India',awayScore:'128/4',update:'The 18th over has started.',odds:['BD 1.72','IND 2.24','Draw 3.60']},
      {league:'⚽ Premier League',status:'LIVE',statusClass:'live',home:'Man City',homeScore:'2',away:'Arsenal',awayScore:'2',update:'74 minutes running.',odds:['City 2.20','ARS 2.80','Draw 2.35']},
      {league:'🏏 ODI Series',status:'Tomorrow',statusClass:'upcoming',home:'Pakistan',homeScore:'',away:'Sri Lanka',awayScore:'',update:'Starts in 18 hours',odds:['PAK 1.72','SL 2.36','Draw 3.85']}
    ],
    [
      {league:'🏏 T20 Series',status:'LIVE',statusClass:'live',home:'Bangladesh',homeScore:'164/7',away:'India',awayScore:'141/5',update:'Target pressure building in the 19th over.',odds:['BD 1.90','IND 1.98','Draw 3.40']},
      {league:'⚽ Premier League',status:'LIVE',statusClass:'live',home:'Man City',homeScore:'3',away:'Arsenal',awayScore:'2',update:'81 minutes running.',odds:['City 1.38','ARS 4.10','Draw 5.25']},
      {league:'🏏 ODI Series',status:'Tomorrow',statusClass:'upcoming',home:'Pakistan',homeScore:'',away:'Sri Lanka',awayScore:'',update:'Tomorrow 8:00 PM (IST)',odds:['PAK 1.78','SL 2.28','Draw 3.70']}
    ]
  ];
  let scoreIndex=0;
  const renderLiveCard=(card,data)=>{
    card.classList.toggle('is-live',data.statusClass==='live');
    card.classList.toggle('upcoming',data.statusClass!=='live');
    const badgeHTML=data.statusClass==='live'?'<span class="pulse-dot"></span>':'';
    card.querySelector('.match-league').textContent=data.league;
    card.querySelector('.match-status').className='match-status '+data.statusClass;
    card.querySelector('.match-status').innerHTML=badgeHTML+data.status;
    card.querySelector('.team-one').textContent=data.home;
    card.querySelector('.team-one-score').textContent=data.homeScore;
    card.querySelector('.team-two').textContent=data.away;
    card.querySelector('.team-two-score').textContent=data.awayScore;
    card.querySelector('.match-update').textContent=data.update;
    card.querySelector('.odd-one').textContent=data.odds[0];
    card.querySelector('.odd-two').textContent=data.odds[1];
    card.querySelector('.odd-three').textContent=data.odds[2];
  };
  const renderLiveState=()=>{
    scoreStates[scoreIndex].forEach((data,idx)=>renderLiveCard(cards[idx],data));
    if(liveStamp){
      const now=new Date();
      liveStamp.textContent='Auto-refreshing match highlights • updated '+now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    }
  };
  renderLiveState();
  setInterval(()=>{scoreIndex=(scoreIndex+1)%scoreStates.length;renderLiveState();},4800);
}
