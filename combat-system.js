/* 《俠客行》戰力與戰鬥計算｜依最新六維公式 */
(function(){
'use strict';
const proficiency={'初學':0.5,'初窺門徑':0.7,'略有小成':0.9,'登堂入室':1.1,'融會貫通':1.3,'爐火純青':1.5,'一代宗師':1.8,'返璞歸真':2.0};
const titleBonus={'不入流':0,'二流':1,'一流':3,'超一流':5,'絕頂':10,'超絕頂':15,'神級':20};
const titleMultiplier={'不入流':1,'二流':1.05,'一流':1.1,'超一流':1.2,'絕頂':1.3,'超絕頂':1.4,'神級':1.5};
function mult(a){return proficiency[a&&a.stage]||0.5}
function inferType(a){
 if(a&&a.type)return a.type;
 const n=(a&&a.name)||'';
 if(/輕功|步法|身法/.test(n))return'輕功';
 if(/指法|一陽指|六脈/.test(n))return'指法';
 if(/暗器|飛針|梨花針|袖箭|飛鏢/.test(n))return'暗器';
 if(/掌|拳|爪|擒拿/.test(n))return'掌法';
 if(/刀/.test(n))return'刀法';
 if(/劍/.test(n))return'劍法';
 if(/內功|心法|吐納|養氣|神功|真氣/.test(n))return'內功';
 return'其他';
}
function findArt(arts,name){return name?(arts||[]).find(a=>a.name===name):null}
function artValue(art){return art?(Number(art.value)||0)*mult(art):0}
function rank(n){if(n<=3000)return'不入流';if(n<=4499)return'二流';if(n<=5999)return'一流';if(n<=8999)return'超一流';if(n<=10999)return'絕頂';if(n<=12999)return'超絕頂';return'神級'}
function attribute(base,arts,types,bonus=0){
 return (Number(base)||0)+(arts||[]).filter(a=>types.includes(inferType(a))).reduce((s,a)=>s+artValue(a),0)+(Number(bonus)||0);
}
function battlePower(stats,arts=[],bonus=0,slots={}){
 const right=findArt(arts,slots.rightArt),left=findArt(arts,slots.leftArt),inner=findArt(arts,slots.innerArt),light=findArt(arts,slots.lightness);
 const rightValue=artValue(right),leftValue=artValue(left),innerValue=artValue(inner),lightValue=artValue(light);
 const a={
  臂力:(Number(stats.臂力)||0)+rightValue+leftValue+(Number(bonus)||0),
  根骨:(Number(stats.根骨)||0)+(Number(bonus)||0),
  內息:(Number(stats.內息)||0)+innerValue+(Number(bonus)||0),
  身法:(Number(stats.身法)||0)+lightValue+(Number(bonus)||0),
  悟性:(Number(stats.悟性)||0)+(Number(bonus)||0),
  福緣:(Number(stats.福緣)||0)+(Number(bonus)||0)
 };
 const total=a.臂力*25+a.根骨*10+a.內息*25+a.身法*20+a.悟性*5+a.福緣*15;
 return {attributes:a,total,slots:{rightArt:right&&right.name||'',leftArt:left&&left.name||'',innerArt:inner&&inner.name||'',lightness:light&&light.name||''},contributions:{rightArt:rightValue,leftArt:leftValue,innerArt:innerValue,lightness:lightValue}};
}
function calculatePlayer(player){
 const stats=player.stats||{},arts=player.arts||[],e=player.equipment||{};
 let rightName='',leftName='';
 const weaponArts=arts.filter(a=>['劍法','刀法'].includes(inferType(a)));
 if(e.style==='doubleWeapon'){
  rightName=e.weapon2?(e.weaponArt2||e.rightArt||(weaponArts.find(a=>a.name!==e.weaponArt1)||{}).name||''):'';
  leftName=e.weapon1?(e.weaponArt1||e.leftArt||(weaponArts[0]||{}).name||''):'';
 }else if(e.style==='doublePalm'){
  rightName=e.palm1||e.rightArt||'';
  leftName=e.palm2||e.leftArt||'';
 }else{
  rightName=e.weapon1?(e.weaponArt1||e.rightArt||e.weaponArt||(weaponArts[0]||{}).name||''):'';
  leftName=e.palm1||e.leftArt||'';
 }
 const slots={rightArt:rightName,leftArt:leftName,innerArt:e.innerArt||'',lightness:e.lightness||''};
 const title=player.title||player.jianghuTitle||player.honorTitle||'';
 const fixedTitleBonus=Number.isFinite(player.titleBonus)?player.titleBonus:(titleBonus[title]||0);
 const talentBonus=(player.talents||[]).includes('戰神之軀')?15:0;
 const result=battlePower(stats,arts,fixedTitleBonus+talentBonus,slots);
 result.talentBonus=talentBonus;
 result.rank=rank(result.total);
 result.title=title||'尚無稱號';
 result.titleBonus=fixedTitleBonus;
 result.titleMultiplier=titleMultiplier[title]||1;
 result.defense=result.attributes.根骨+result.attributes.內息*0.25;
 result.dodge=Math.min(0.5,Math.max(0,result.attributes.身法/(result.attributes.身法+200)*0.5));
 result.attackArts=[slots.rightArt,slots.leftArt].filter(Boolean);
 return result;
}
function damage(baseAttribute,art){return (Number(baseAttribute)||0)*(Number(art&&art.value)||0)*mult(art)/20}
function afterDefense(raw,def){return Math.max(1,(Number(raw)||0)*100/(100+Math.max(0,Number(def)||0)))}
function maxVital(internalArtValue=0,title='不入流'){return Math.round((1000+(Number(internalArtValue)||0)+(titleBonus[title]||0))*(titleMultiplier[title]||1))}
window.XIAXING_COMBAT={proficiency,titleBonus,titleMultiplier,attribute,battlePower,calculatePlayer,damage,afterDefense,maxVital,rank,mult,inferType,artValue};
})();