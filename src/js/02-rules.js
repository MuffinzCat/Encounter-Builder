// Silnik zasad: progi trudności, mnożniki DMG 2014, ocena starcia.
function multiplier(count,players){
  const steps=[0.5,1,1.5,2,2.5,3,4,5];
  let i=count<=1?1:count===2?2:count<=6?3:count<=10?4:count<=14?5:6;
  if(players<3)i++;else if(players>=6)i--;
  return steps[Math.max(0,Math.min(steps.length-1,i))];
}
function thresholds(){
  const T=S.rules==="2014"?T14:T24,k=S.rules==="2014"?4:3;
  return [...Array(k)].map((_,j)=>S.party.reduce((a,g)=>a+T[g.lvl][j]*g.n,0));
}
// bounds[i]..bounds[i+1] = band of difficulty i (0 trivial .. 4 deadly)
function bounds(th){
  return S.rules==="2014"?[0,th[0],th[1],th[2],th[3],th[3]*1.6]:[0,th[0]/2,th[0],th[1],th[2],th[2]*1.5];
}
function evaluate(mons,th=thresholds()){
  const players=S.party.reduce((a,g)=>a+g.n,0);
  const count=mons.reduce((a,m)=>a+m.n,0);
  const raw=mons.reduce((a,m)=>a+xpOf(m)*m.n,0);
  const mult=S.rules==="2014"?multiplier(count,players):1;
  const xp=Math.round(raw*mult),b=bounds(th);
  let idx;
  if(S.rules==="2014")idx=xp>=b[4]?4:xp>=b[3]?3:xp>=b[2]?2:xp>=b[1]?1:0;
  else idx=xp>b[4]?4:xp>b[3]?3:xp>b[2]?2:xp>b[1]?1:0;
  return{players,count,raw,xp,idx,mult,th,b};
}
