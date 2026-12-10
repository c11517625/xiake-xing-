/* 《俠客行》統一戰鬥計算模組 */
(function(){
'use strict';
const proficiency = {
  '初學':0.5,'初窺門徑':0.7,'略有小成':0.9,'登堂入室':1.1,
  '融會貫通':1.3,'爐火純青':1.5,'一代宗師':1.8,'返璞歸真':2.0
};
const titleBonus = {'不入流':0,'二流':1,'一流':3,'超一流':5,'絕頂':10,'超絕頂':15,'神級':20};
const titleMultiplier = {'不入流':1,'二流':1.05,'一流':1.1,'超一流':1.2,'絕頂':1.3,'超絕頂':1.4,'神級':1.5};
function multiplier(art){return proficiency[art&&art.stage]||0.5}
function attribute(base, arts, types, bonus=0){
  const relevant=(arts||[]).filter(a=>types.includes(a.type));
  return (Number(base)||0)+relevant.reduce((sum,a)=>sum+(Number(a.value)||0)*multiplier(a)*(a.isMain?1:0.5),0)+(Number(bonus)||0);
}
function battlePower(stats, arts=[], bonuses={}){
  const arm=attribute(stats.臂力,arts,['劍法','刀法','掌法','暗器'],bonuses.臂力);
  const root=(Number(stats.根骨)||0)+(Number(bonuses.根骨)||0);
  const inner=attribute(stats.內息,arts,['內功'],bonuses.內息);
  const speed=attribute(stats.身法,arts,['輕功'],bonuses.身法);
  const wisdom=(Number(stats.悟性)||0)+(Number(bonuses.悟性)||0);
  const fortune=(Number(stats.福緣)||0)+(Number(bonuses.福緣)||0);
  return {attributes:{臂力:arm,根骨:root,內息:inner,身法:speed,悟性:wisdom,福緣:fortune},
    total:arm*20+root*20+inner*20+speed*20+wisdom*15+fortune*5};
}
function damage(baseAttribute, art){
  return (Number(baseAttribute)||0)*(Number(art&&art.value)||0)*multiplier(art)/20;
}
function defense(stats){
  return (Number(stats.根骨)||0)+(Number(stats.內息)||0)*0.25;
}
function afterDefense(rawDamage, defenseValue){
  return Math.max(1,(Number(rawDamage)||0)*100/(100+Math.max(0,Number(defenseValue)||0)));
}
function dodgeRate(speed){
  return Math.min(0.5,Math.max(0,(Number(speed)||0)/((Number(speed)||0)+200)*0.5));
}
function maxVital(internalArtValue=0, title='不入流'){
  const bonus=titleBonus[title]||0, mult=titleMultiplier[title]||1;
  return Math.round((1000+(Number(internalArtValue)||0)+bonus)*mult);
}
function rank(power){
  if(power<=3000)return '不入流';
  if(power<=4499)return '二流';
  if(power<=5999)return '一流';
  if(power<=8999)return '超一流';
  if(power<=10999)return '絕頂';
  if(power<=12999)return '超絕頂';
  return '神級';
}
window.XIAXING_COMBAT={proficiency,titleBonus,titleMultiplier,attribute,battlePower,damage,defense,afterDefense,dodgeRate,maxVital,rank};
const nav=document.querySelector('nav'),game=document.getElementById('game');
if(nav&&game&&!document.getElementById('combatTab')){
  const btn=document.createElement('button');btn.dataset.tab='combat';btn.textContent='戰鬥規則';nav.appendChild(btn);
  const panel=document.createElement('section');panel.id='combatTab';panel.className='card hidden';
  panel.innerHTML='<h2>戰鬥計算與角色戰力</h2><div id="combatSummary"></div><div class="item"><b>統一傷害公式</b><br>原始對應能力 × 武功數值 × 熟練度倍率 ÷ 20。劍、刀、掌、暗器使用臂力；內功攻擊使用內息；輕功攻擊使用身法。</div><div class="item"><b>防禦公式</b><br>防禦值＝根骨＋內息 × 0.25。實際傷害＝攻擊傷害 × 100 ÷（100＋防禦值）。</div><div class="item"><b>閃避公式</b><br>閃避率＝身法 ÷（身法＋200）× 50%，最高 50%。</div><div class="item"><b>血量／氣血上限</b><br>（1000＋內功數值＋稱號加成）× 稱號倍率。</div><div class="item"><b>總戰力</b><br>臂力×20＋根骨×20＋內息×20＋身法×20＋悟性×15＋福緣×5。</div><div class="item"><b>境界稱號</b><br>不入流：3000以下；二流：3001–4499；一流：4500–5999；超一流：6000–8999；絕頂：9000–10999；超絕頂：11000–12999；神級：13000以上。</div>';
  game.appendChild(panel);
  const oldTab=window.tab;
  window.tab=function(t){
    if(t==='combat'){
      ['story','arts','weapons','items','quests','jianghu','goals','records','world'].forEach(x=>{const el=document.getElementById(x+'Tab');if(el)el.classList.add('hidden')});
      panel.classList.remove('hidden');renderSummary();
    }else {panel.classList.add('hidden');const worldPanel=document.getElementById('worldTab');if(worldPanel)worldPanel.classList.add('hidden');oldTab(t);}
  };
  btn.onclick=()=>window.tab('combat');
  function renderSummary(){
    const el=document.getElementById('combatSummary');
    if(typeof p==='undefined'||!p){el.innerHTML='開始遊戲後，這裡會顯示角色戰力。';return}
    const stats=p.stats||{},arts=p.arts||[];
    const result=battlePower(stats,arts,p.titleBonuses||{});
    const rankName=rank(result.total);
    el.innerHTML='<div class="item"><b>'+p.name+'｜'+rankName+'</b><br>總戰力：<strong>'+Math.round(result.total).toLocaleString('zh-TW')+'</strong><br>'+Object.entries(result.attributes).map(([k,v])=>k+'：'+Number(v).toFixed(1)).join('　｜　')+'</div><div class="item">防禦值：'+defense(result.attributes).toFixed(1)+'<br>閃避率：'+(dodgeRate(result.attributes.身法)*100).toFixed(1)+'%<br>血量／氣血上限計算：依內功數值與稱號套用公式。</div><p class="muted">武學需在資料中標記類別（type）及主要功法（isMain），才會納入對應屬性加成；未分類的舊存檔武學不會被錯誤歸類。</p>';
  }
}
})();