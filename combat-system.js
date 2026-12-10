/* 《俠客行》戰力與戰鬥計算 */
(function(){
'use strict';
const proficiency={'初學':0.5,'初窺門徑':0.7,'略有小成':0.9,'登堂入室':1.1,'融會貫通':1.3,'爐火純青':1.5,'一代宗師':1.8,'返璞歸真':2.0};
const titleBonus={'不入流':0,'二流':1,'一流':3,'超一流':5,'絕頂':10,'超絕頂':15,'神級':20};
const titleMultiplier={'不入流':1,'二流':1.05,'一流':1.1,'超一流':1.2,'絕頂':1.3,'超絕頂':1.4,'神級':1.5};
function mult(a){return proficiency[a&&a.stage]||0.5}
function attribute(base,arts,types,bonus=0){return (Number(base)||0)+(arts||[]).filter(a=>types.includes(a.type)).reduce((s,a)=>s+(Number(a.value)||0)*mult(a)*(a.isMain?1:0.5),0)+(Number(bonus)||0)}
function rank(n){if(n<=3000)return'不入流';if(n<=4499)return'二流';if(n<=5999)return'一流';if(n<=8999)return'超一流';if(n<=10999)return'絕頂';if(n<=12999)return'超絕頂';return'神級'}
function battlePower(stats,arts=[],bonus=0){
 const a={臂力:attribute(stats.臂力,arts,['劍法','刀法','掌法','暗器'],bonus),根骨:(Number(stats.根骨)||0)+bonus,內息:attribute(stats.內息,arts,['內功'],bonus),身法:attribute(stats.身法,arts,['輕功'],bonus),悟性:(Number(stats.悟性)||0)+bonus,福緣:(Number(stats.福緣)||0)+bonus};
 return {attributes:a,total:a.臂力*20+a.根骨*20+a.內息*20+a.身法*20+a.悟性*15+a.福緣*5};
}
function calculatePlayer(player){
 const stats=player.stats||{};
 const allArts=player.arts||[];
 const e=player.equipment;
 let arts=allArts;
 if(e&&e.initialized){const equipped=e.style==='doubleWeapon'?[e.lightness,e.finger,e.hiddenWeapon]:e.style==='doublePalm'?[e.palm1,e.palm2,e.lightness,e.finger,e.hiddenWeapon]:[e.palm1,e.lightness,e.finger,e.hiddenWeapon];arts=allArts.filter(a=>equipped.includes(a.name));}
 const talentBonus=(player.talents||[]).includes('戰神之軀')?15:0;
 let title='不入流',result;
 for(let i=0;i<8;i++){result=battlePower(stats,arts,(titleBonus[title]||0)+talentBonus);const next=rank(result.total);if(next===title)break;title=next}
 result=result||battlePower(stats,arts,talentBonus);
 result.talentBonus=talentBonus;
 result.rank=title;result.titleBonus=titleBonus[title]||0;result.titleMultiplier=titleMultiplier[title]||1;
 result.defense=result.attributes.根骨+result.attributes.內息*0.25;
 result.dodge=Math.min(0.5,Math.max(0,result.attributes.身法/(result.attributes.身法+200)*0.5));
 return result;
}
function damage(baseAttribute,art){return (Number(baseAttribute)||0)*(Number(art&&art.value)||0)*mult(art)/20}
function afterDefense(raw,def){return Math.max(1,(Number(raw)||0)*100/(100+Math.max(0,Number(def)||0)))}
function maxVital(internalArtValue=0,title='不入流'){return Math.round((1000+(Number(internalArtValue)||0)+(titleBonus[title]||0))*(titleMultiplier[title]||1))}
window.XIAXING_COMBAT={proficiency,titleBonus,titleMultiplier,attribute,battlePower,calculatePlayer,damage,afterDefense,maxVital,rank};
})();