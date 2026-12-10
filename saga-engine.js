/* 《俠客行》門派長篇引擎：每勢力八大主線、五十小章；保留自由探索與奇遇。 */
(function(){
'use strict';
const DATA=window.XIAXING_SAGA_DATA||[];
const stageTitles=[
'山門異兆','師長召見','同門失蹤','夜探舊院','密信現蹤','初次交鋒',
'救援抉擇','故人歸來','門規審議','傳承考驗','暗樁浮現','舊案重查',
'山下風聲','宴席試探','秘道尋蹤','失物追索','弟子結盟','長老密議',
'外敵叩門','夜半追兵','傷者證言','真假遺令','禁地開啟','殘卷拼合',
'師門裂痕','公議前夕','擂台風波','高手來訪','孤身赴約','幕後現身',
'恩怨清算','傳承抉擇','兵器線索','奇人指點','失傳一式','故地重遊',
'盟友求援','敵手反轉','門主召令','大局初定','餘波未息','遠行邀約',
'舊友託孤','秘寶爭奪','終局對質','眾人抉擇','新規立下','江湖回響',
'傳承交接','新局開篇'
];
const stageHooks=[
'山門近日接連出現異象，值夜弟子都說曾聽見不該出現的聲音。',
'師長忽然召見你，沒有談武學，反而問起你最近與哪些人往來。',
'一名同門無故失蹤，留下的物件指向門中一處久未開啟的地方。',
'夜色深沉，舊院燈火未熄。你發現有人先你一步進入其中。',
'一封沒有署名的密信送到手中，信上只寫著一個與門派歷史有關的名字。',
'對方不再躲藏，一場短促交鋒讓你察覺此事牽涉的遠不止一人。',
'追查途中有人身陷險境，你必須決定先救人、先取證，還是兩者兼顧。',
'一位多年未見的故人突然歸來，帶回的消息卻與眾人記憶不同。',
'門中開始議論是否應按舊規處置此事，年輕弟子與長老各執一詞。',
'傳承考驗正式開始，考的並非單純武功，而是你如何看待門派。',
'你察覺某個看似忠心的人一直在暗中傳遞消息。',
'舊案卷宗重新出現，其中幾處記載與當事人的說法互相矛盾。',
'山下百姓流傳新的傳聞，傳聞中的人物似乎與門內之事有關。',
'一場宴席看似尋常，席間每句客套話都藏著試探。',
'你找到一條被封多年的秘道，入口留有近期使用過的痕跡。',
'門派重要信物不翼而飛，所有線索都指向最不可能的人。',
'幾名弟子私下結盟，希望你在關鍵時刻替他們說一句話。',
'長老們閉門密議，議題竟是是否要犧牲一名弟子換取門派安穩。',
'外敵突然叩門，對方提出的條件竟與你正在追查的秘密有關。',
'夜半有人追來滅口，你必須在有限時間內保住證人與證物。',
'一名重傷者醒來，說出的第一句話推翻了此前所有推測。',
'一紙遺令突然現世，字跡與印信都像真的，內容卻令人難以置信。',
'門派禁地終於開啟，裡面留下的不是寶藏，而是一段被刻意抹去的歷史。',
'數份殘缺記錄拼在一起，逐漸顯露出事件真正的起點。',
'昔日並肩的人開始站到不同立場，門派內部的裂痕已無法遮掩。',
'正式公議即將召開，各方都希望你交出手中的證據。',
'一場比試被人暗中動了手腳，勝負背後另有目的。',
'一位江湖高手登門拜訪，點名要見你，並帶來一個交換條件。',
'你獨自赴約，對方提出的真相可能讓你失去多年信任的人。',
'真正的幕後之人終於露面，但他聲稱自己所做的一切都是為了門派。',
'多年恩怨到了清算之時，當事人卻未必都願意接受公道。',
'一份核心傳承擺在眼前，你必須決定交給誰、如何保存。',
'一件古老兵器的線索浮現，持有者與門派的關係並不單純。',
'一名行蹤不定的奇人願意指點你，但要求你先完成一件看似無關的事。',
'失傳武學只剩一式真意，能否領悟取決於你此前的選擇。',
'重返舊地時，當年留下的痕跡已被改動，有人不希望你想起往事。',
'盟友傳來急信，若不及時相助，前面建立的信任可能全部瓦解。',
'曾經的敵手突然反轉立場，指出真正的威脅一直藏在你身邊。',
'門主下達召令，要求所有涉事之人當面說清楚。',
'多條線索終於匯合，門派與江湖的局勢即將迎來改變。',
'事件看似落幕，卻有一個人沒有出席最後的議事。',
'遠方送來邀約，邀你離開熟悉之地，追查更大的傳承。',
'一位舊友將重要之人託付給你，並留下尚未完成的承諾。',
'秘寶現世，各方勢力同時趕到，真正的考驗是如何避免無謂流血。',
'你與幕後之人當面對質，他說出的理由並非全然虛假。',
'所有關係人聚在一起，最後的選擇將決定這段故事如何收束。',
'眾人等待你的決定，你可以追求嚴懲、和解，也可以另立規矩。',
'門派開始制定新規，過去的做法是否延續，將影響下一代弟子。',
'消息傳遍江湖，各方對你的選擇作出不同反應。',
'舊傳承交到新一代手中，但傳承者未必是最強的人。',
'新的江湖局勢正在形成，你的故事不會在此停止。'
];
const familyKey=s=>s==='段氏世家'?'段氏':s==='唐門世家'?'唐門':s==='歐陽世家'?'歐陽世家':s;
function currentKey(){return p?(p.sect||familyKey(p.family||'')):''}
function factionData(key){return DATA.find(x=>x.name===key)}
const chapterCounts=[6,6,6,6,6,6,7,7];
function chapterMeta(n){let left=n;for(let a=0;a<8;a++){if(left<chapterCounts[a])return {arc:a,local:left};left-=chapterCounts[a]}return {arc:7,local:6}}
function progressFor(key){p.sagaProgress=p.sagaProgress||{};p.sagaProgress[key]=p.sagaProgress[key]||{completed:[],flags:{},era:1};return p.sagaProgress[key]}
function weaponFor(key){const map={'華山派':'紫霞神劍','峨嵋派':'倚天劍','丐幫':'打狗棒','南宮世家':'帝王劍','唐門':'暴雨梨花針','魔教':'天魔劍','明教':'聖火令','武當派':'真武劍','全真教':'七星劍','崑崙派':'崑崙神劍','桃花島':'玉簫','少林派':'達摩禪杖','密宗':'金剛降魔杵'};return map[key]||''}
function makeNode(faction,n){
 const m=chapterMeta(n),arc=faction.arcs[m.arc],title=stageTitles[n],weapon=weaponFor(faction.name);
 const id=faction.name+'::'+(n+1);
 const clue='saga_clue_'+n,trust='saga_trust_'+n;
 const beat1={text:'【'+faction.name+'・'+arc+'】\n\n'+faction.theme+'\n\n【'+(n+1)+'／50 '+title+'】\n'+stageHooks[n]+'\n\n你身處'+faction.name+'的局勢中心。眼前的人各有立場，眼前的線索也未必可信。你打算如何開始？',choices:[
 ['先查證物與舊紀錄','你沒有急著下定論，先把能核實的細節記下。',{item:faction.name+'・'+title+'線索',stat:'悟性',n:2,flag:clue}],
 ['先與當事人交談','你選擇從人心入手，對方願意多透露一些。',{item:faction.name+'・'+title+'口供',stat:'福緣',n:2,flag:trust}],
 ['向師長或長輩請教','長輩提醒你此事與'+arc+'有關，不可只看眼前得失。',{stat:'內息',n:2,flag:'saga_guidance_'+n}],
 ['暫不表態，暗中觀察','你先不讓任何一方知道自己的立場，行動更加自由。',{stat:'身法',n:2,flag:'saga_neutral_'+n}]
 ]};
 const beat2={text:'調查逐漸深入。'+(p.sagaProgress&&p.sagaProgress[faction.name]&&p.sagaProgress[faction.name].flags[clue]?'你先前留下的線索此刻派上用場，幾處矛盾終於連在一起。':'你回想此前聽到的說法，發現每個人都只說出了部分真相。')+'\\n\\n'+faction.name+'的'+arc+'並非單純的門內爭執。有人想保住舊秩序，有人希望藉此改變自己的命運。你必須選擇接下來的做法。',choices:[
 ['保護證人，繼續追查','證人願意與你同行，但你也因此被盯上。',{item:'證人信物：'+faction.name,stat:'根骨',n:2,flag:'saga_witness_'+n}],
 ['公開部分證據，逼對方現身','局勢迅速升溫，幕後之人不得不有所動作。',{item:'公開證據：'+faction.name,stat:'膽識',n:2,flag:'saga_exposed_'+n}],
 ['與對方談判，交換情報','你得到一條新情報，卻也欠下對方一份人情。',{item:'交換情報：'+faction.name,stat:'福緣',n:2,flag:'saga_bargain_'+n}],
 ['獨自追蹤可疑人物','你發現一處隱蔽地點，似乎藏著更早的秘密。',{item:'隱蔽地點：'+faction.name,stat:'身法',n:2,flag:'saga_trail_'+n}]
 ]};
 const reward=weapon&&[5,17,28,43].includes(n)?weapon:'';
 const finalChoices=[
 ['以門規與證據處置','你選擇讓事情回到規矩與公議之中。',{stat:'悟性',n:3,item:faction.name+'・'+title+'案卷',flag:'saga_justice_'+n}],
 ['以情義保全重要之人','你留下轉圜餘地，這份情義或許會在日後得到回應。',{stat:'福緣',n:3,item:faction.name+'・人情信物',flag:'saga_mercy_'+n}],
 ['以實力迫使各方退讓','眾人暫時停止爭鬥，但你也成為各方關注的對象。',{stat:'臂力',n:3,item:faction.name+'・威名',flag:'saga_power_'+n}],
 ['保留真相，帶著線索繼續前行','你沒有替所有人作出決定，故事仍留下可以追查的伏筆。',{stat:'身法',n:3,item:faction.name+'・未解之謎',flag:'saga_open_'+n}]
 ];
 if(reward)finalChoices.push(['追尋兵器傳承線索','你找到通往「'+reward+'」的真正線索；是否能取得，仍要看後續奇遇。',{item:'兵器傳承線索：'+reward,flag:'weapon_clue_'+reward}]);
 const beat3={text:'事情來到暫時的分水嶺。'+faction.name+'中有人希望你給出答案，也有人希望你永遠不要再追問。你已經掌握足以改變局面的線索，但這並不代表所有謎團都已解開。',choices:finalChoices.slice(0,4)};
 if(reward)beat3.choices[3]=['追尋兵器傳承線索','你找到通往「'+reward+'」的真正線索；是否能取得，仍要看後續奇遇。',{item:'兵器傳承線索：'+reward,flag:'weapon_clue_'+reward}];
 return {cat:'門派恩怨',sect:faction.name,title:faction.name+'・'+(n+1).toString().padStart(2,'0')+' '+title,beats:[beat1,beat2,beat3],sagaInfo:{faction:faction.name,index:n,arc:m.arc,arcTitle:arc,id,weaponReward:reward}};
}
const ALL=[];
DATA.forEach(f=>{for(let n=0;n<50;n++){const s=makeNode(f,n);ALL.push(s);if(typeof storyLibrary!=='undefined'&&!storyLibrary.some(x=>x.title===s.title))storyLibrary.push(s)}});
window.XIAXING_SAGA_STORIES=ALL;
window.openMainSaga=function(){
 const key=currentKey(),f=factionData(key);
 if(!f){$('chapter').textContent='門派長篇主線';$('kind').textContent='尚未選擇門派';$('story').textContent='目前角色沒有門派或世家身分。你仍可透過江湖奇遇、人物故事與自由探索展開人生。';$('choices').innerHTML='<button onclick="worldHub()">返回江湖</button>';tab('story');return}
 const g=progressFor(key),n=g.completed.length;
 if(n>=50){g.era=Math.max(2,g.era||2);$('chapter').textContent=f.name+'・新時代篇章';$('kind').textContent='長篇延續';$('story').textContent='你已走過'+f.name+'的八大主線、五十個小章節。這並不是人生結局。新的掌門、更迭的人物、舊日選擇留下的恩怨，都將成為下一時代的起點。你可以繼續自由闖蕩，也可以開啟新時代的延伸故事。';$('choices').innerHTML='<button class="primary" onclick="window.XIAXING_SAGA_ENGINE.startNextEra()">開啟新時代延伸篇章</button><button onclick="worldHub()">返回江湖</button>';tab('story');return}
 const m=chapterMeta(n),node=ALL.find(x=>x.sagaInfo.faction===key&&x.sagaInfo.index===n);
 $('chapter').textContent=f.name+'・大主線'+(m.arc+1)+'／8：'+f.arcs[m.arc]+'｜小章'+(n+1)+'／50';
 $('kind').textContent='門派長篇主線・'+f.arcs[m.arc];
 $('story').textContent='【本門長篇故事】\n'+f.theme+'\n\n【目前進度】大主線 '+(m.arc+1)+'／8・'+f.arcs[m.arc]+'\n小章 '+(n+1)+'／50：'+stageTitles[n]+'\n\n'+(g.flags['saga_open_'+(n-1)]?'上一段留下的未解之謎仍在發酵。':'前面的故事與選擇已經成為你在門中的名聲。')+'\n\n這一小章包含三段劇情與多個選擇；你做出的決定會留下線索、人情與後續影響。';
 $('choices').innerHTML='';
 const b=document.createElement('button');b.className='primary';b.textContent='開始本章故事｜'+node.title;b.onclick=()=>startStory(node);$('choices').appendChild(b);
 const side=document.createElement('button');side.textContent='查看本門其他奇遇';side.onclick=()=>window.XIAXING_SAGA_ENGINE.adventure();$('choices').appendChild(side);
 const back=document.createElement('button');back.textContent='返回自由江湖';back.onclick=worldHub;$('choices').appendChild(back);tab('story');
};
window.discoverSectStory=function(){
 const key=currentKey();
 if(key==='魔教'){showMagicCult();return}
 const f=factionData(key);
 if(!f){$('chapter').textContent='門派故事';$('kind').textContent='自由出身';$('story').textContent='你目前沒有門派或世家身分，可以透過奇遇與江湖人物故事展開自己的道路。';$('choices').innerHTML='<button onclick="worldHub()">返回江湖</button>';tab('story');return}
 window.openMainSaga();
};
const oldStart=window.startStory;
window.startStory=function(s){if(s&&s.sagaInfo){p.activeStory={title:s.title,step:0,sagaInfo:s.sagaInfo};p.scene='storyArc';renderStoryArc(s)}else oldStart(s)};
window.renderStoryArc=function(s){
 const a=p.activeStory;if(!a||!s)return;
 const beat=s.beats[a.step];if(!beat){worldHub();return}
 $('chapter').textContent=(s.sagaInfo?'大主線'+(s.sagaInfo.arc+1)+'・小章'+(s.sagaInfo.index+1)+'｜':'')+s.title+'・'+(a.step+1)+'／'+s.beats.length;
 $('kind').textContent=s.sagaInfo?'門派專屬長篇':'故事・'+s.cat;
 $('story').textContent=beat.text;$('choices').innerHTML='';
 beat.choices.forEach((c,i)=>{
  const b=document.createElement('button');b.textContent='ABCD'[i]+'．'+c[0];
  b.onclick=()=>{
   const e=c[2]||{};
   if(e.flag){p.flags=p.flags||{};p.flags[e.flag]=true;if(s.sagaInfo){const g=progressFor(s.sagaInfo.faction);g.flags[e.flag]=true}}
   if(e.stat)change(e.stat,e.n||1);if(e.item)addItem(e.item);if(e.art)addArt(e.art,e.grade||'二流',e.value||30);if(e.weapon)addWeapon(e.weapon);if(e.time)advanceTime(e.time);if(e.life)p.life=Math.max(1,Math.min(100,p.life+e.life));
   log(s.title+'：'+c[0]+'。'+c[1]);a.step++;save(true);draw();
   if(a.step>=s.beats.length){
    p.completedStories=p.completedStories||[];if(!p.completedStories.includes(s.title))p.completedStories.push(s.title);
    if(s.sagaInfo){const g=progressFor(s.sagaInfo.faction);if(!g.completed.includes(s.sagaInfo.index))g.completed.push(s.sagaInfo.index);g.completed.sort((x,y)=>x-y);
      const clue=s.sagaInfo.weaponReward?'weapon_clue_'+s.sagaInfo.weaponReward:'';if(clue&&g.flags[clue]&&s.sagaInfo.weaponReward){const w=s.sagaInfo.weaponReward;addWeapon(w);log('奇遇獲得兵器：'+w+'。');}
    }
    p.activeStory=null;p.scene='worldHub';save(true);
    $('chapter').textContent=s.title+'・本章完結';$('kind').textContent='故事紀錄';
    $('story').textContent=c[1]+'\n\n本章故事暫告一段落。你的選擇、線索、人情與取得的物品已記錄；下一章會承接目前進度。';
    $('choices').innerHTML='<button class="primary" id="sagaNext">繼續門派長篇</button><button id="sagaHub">返回自由江湖</button>';
    $('sagaNext').onclick=()=>window.openMainSaga();$('sagaHub').onclick=()=>worldHub();
   }else renderStoryArc(s);
  };$('choices').appendChild(b);
 });tab('story');
};
const adventureStories=[
 {title:'孤劍客的最後一程',weapon:'玄鐵重劍',place:'終南山外的荒谷',hook:'一名身負重傷的獨臂劍客將一張殘破地圖交給你，說地圖所指之處埋著一柄無主重劍。',beats:[
  {text:'你沿地圖來到荒谷，石壁上留著深深劍痕。劍痕不像尋常劍法，反倒像有人以重物破開山石。',choices:[['沿劍痕尋找','你找到一處被巨石封住的洞口。',{item:'荒谷劍痕拓印',flag:'adventure_swordtrail'}],['先尋找獨臂劍客','劍客已不知去向，只留下半句口訣。',{item:'獨臂劍客口訣'}],['探查附近村落','村民說多年以前曾有劍客在此閉關。',{item:'荒谷舊聞'}]]},
  {text:'洞口後方傳來金鐵之聲，似乎有人也在尋找同一件東西。你看見洞中石台上插著一柄漆黑重劍。',choices:[['先確認是否有人埋伏','你識破暗處機關，避免受傷。',{stat:'悟性',n:3,flag:'adventure_sword_safe'}],['直接進洞拔劍','重劍沉得驚人，你勉強將它移動。',{stat:'臂力',n:2}],['等待對方現身','一名自稱鑄劍師後人的老人走出來。',{item:'鑄劍師後人信物'}]]},
  {text:'老人告訴你，這柄玄鐵重劍並非誰先拔出便歸誰，而要看持劍者是否願意承受它的重量與孤獨。',choices:[['以自身力量拔劍','你通過考驗，取得玄鐵重劍。',{weapon:'玄鐵重劍'}],['請老人代為保管','老人答應替你守劍，日後可再來。',{item:'玄鐵重劍保管憑證'}],['將重劍留在原處','你尊重傳承，不取無主之物。',{stat:'福緣',n:3}]]}
 ]},
 {title:'金雕引路',weapon:'獨孤傳承',place:'華山後崖',hook:'一隻金雕反覆在你附近盤旋，似乎要引你前往華山後崖某處。',beats:[
 {text:'金雕落在懸崖石台，爪下有一截舊布，布上繡著早已失傳的劍式。',choices:[['跟隨金雕深入山崖','你發現一條隱蔽石階。',{item:'金雕羽毛',flag:'golden_eagle_path'}],['先研究舊布劍式','你看出劍式與獨孤求敗傳說有關。',{item:'獨孤劍式線索'}],['設法餵食金雕','金雕對你放下戒心，願意再次引路。',{item:'金雕信任'}]]},
 {text:'石階盡頭有一座無名石室，牆上刻著劍、刀、槍等兵器的破招心得，卻沒有完整招式。',choices:[['逐字抄錄石刻','你得到一份破招心得。',{item:'獨孤破招石刻'}],['尋找石室暗格','你找到一柄古劍留下的劍鞘。',{item:'古劍鞘'}],['在石室靜坐體悟','你領會不拘泥招式的劍意。',{stat:'悟性',n:4,flag:'golden_eagle_insight'}]]},
 {text:'石室深處傳出金雕長鳴，地底似有封存多年的兵器。你明白真正的傳承並非只在兵器，而在如何理解天下武學。',choices:[['接受獨孤傳承考驗','你取得獨孤傳承資格，後續可追尋獨孤九劍與神兵。',{item:'獨孤傳承信物'}],['尋找玄鐵重劍','若已掌握相關線索，可循石室暗道尋找玄鐵重劍。',{item:'玄鐵重劍位置線索'}],['將石室封存','你留下傳承，避免它落入貪婪之人手中。',{stat:'福緣',n:3}]]}
 ]},
 {title:'玉簫夜渡',weapon:'玉簫',place:'東海孤島',hook:'海上傳來斷續簫聲，漁民說每逢月圓便有人看見孤島燈火。',beats:[
 {text:'你乘船抵達孤島，潮聲之中隱約有音律牽引心神。',choices:[['循簫聲入林','你找到一座刻滿音律的石亭。',{item:'孤島音律譜'}],['先查看潮汐與地勢','你找到不受潮水影響的安全路徑。',{stat:'悟性',n:2}],['在岸邊等候吹簫之人','一位白衣女子現身，問你是否懂音律。',{item:'白衣琴客邀帖'}]]},
 {text:'石亭內留有半闕曲譜，末尾寫著「音可傷人，亦可救人」。你聽出其中暗藏碧海潮生曲的運氣法門。',choices:[['依譜試奏','你掌握音律運氣的入門心得。',{item:'碧海潮生曲殘譜'}],['尋找另一半曲譜','你在海蝕洞中找到另一段旋律。',{item:'曲譜後半'}],['不碰曲譜，先救受困漁民','漁民告訴你孤島主人曾救過一船人。',{stat:'福緣',n:3}]]},
 {text:'月上中天，吹簫之人將一支舊玉簫放在石桌上，說它只交給懂得克制音律力量的人。',choices:[['承諾不以音律傷害無辜','你取得玉簫。',{weapon:'玉簫'}],['請求學習完整曲譜','對方答應在日後考驗你。',{item:'音律再訪之約'}],['婉拒玉簫','你留下善意，對方贈你一枚海螺。',{item:'月圓海螺'}]]}
 ]},
 {title:'聖火令失蹤',weapon:'聖火令',place:'西域分壇',hook:'明教分壇傳出聖火令失蹤的消息，左右使各執一詞。',beats:[
 {text:'分壇弟子封鎖出入口，四大法王的舊部也趕來查問。',choices:[['先安撫分壇弟子','你取得分壇信任。',{item:'分壇通行令'}],['檢查聖火祭壇','祭壇下留有暗格痕跡。',{item:'祭壇暗格線索',flag:'fire令_clue'}],['分別詢問左右使','兩人的說法有一處完全相反。',{item:'左右使口供'}]]},
 {text:'追查發現，聖火令可能被人帶出分壇，目的是挑起教內派系衝突。',choices:[['沿商道追蹤','你找到一名被收買的商隊護衛。',{item:'商隊護衛口供'}],['回頭保護祭壇','你阻止第二次調包。',{stat:'根骨',n:3}],['與法王舊部合作','對方交出密信。',{item:'法王密信'}]]},
 {text:'真正持有聖火令的人現身，表示只願將信物交給能讓教內重歸團結的人。',choices:[['促成教內和解後接令','你取得聖火令。',{weapon:'聖火令'}],['請教主裁決','聖火令交回明教總壇，你獲得教中人情。',{item:'明教人情'}],['不取聖火令，公開陰謀','你避免派系相殘。',{stat:'福緣',n:4}]]}
 ]}
];
adventureStories.push(
 {title:'白龍刀沉江',weapon:'白龍刀',place:'大江沉船古渡',hook:'江湖傳聞，魔教舊日神兵白龍刀曾隨一艘沉船墜入大江，近來枯水露出船桅。',beats:[
  {text:'枯水河灘露出半截沉船，船身刻著魔教舊徽。附近漁民不敢靠近，說夜裡常聽見刀鳴。',choices:[['先向漁民打聽沉船來歷','你得知沉船曾載著一名護刀使者。',{item:'沉船舊聞'}],['下水查看船艙','你找到被水草纏住的刀匣。',{item:'白龍刀刀匣線索',flag:'white_dragon_case'}],['沿岸尋找其他倖存者','一名老船工說出沉船前的異常。',{item:'老船工證詞'}]]},
  {text:'船艙內有機關，刀匣旁還留著護刀人的遺書。遺書寫明白龍刀不可落入只求殺戮之人手中。',choices:[['破解機關再取刀','你安全打開刀匣。',{item:'護刀人遺書'}],['先將遺書帶回岸上','你找到遺書中提及的第二處藏刀地點。',{item:'第二藏刀地圖'}],['將刀匣交給魔教舊部','舊部願意告訴你真正的護刀規矩。',{item:'魔教護刀規矩'}]]},
  {text:'白龍刀終於現世，刀身寒光映水。護刀人的遺願仍在，你必須決定如何處置這件神兵。',choices:[['承諾守住護刀規矩，取刀','你取得白龍刀。',{weapon:'白龍刀'}],['將白龍刀交還魔教','魔教舊部承諾記下這份恩情。',{item:'魔教護刀人情'}],['將刀重新封存','你不讓神兵再次引發殺戮。',{stat:'福緣',n:4}]]}
 ]},
 {title:'金剛降魔杵',weapon:'金剛降魔杵',place:'雪域古寺',hook:'雪域商旅帶來消息，一座封閉多年的古寺在暴雪後露出入口，寺中供奉的降魔杵疑似仍在。',beats:[
  {text:'古寺門前有兩道不同年代的封印，僧人與商隊都不願先行入內。',choices:[['依古寺戒文解讀封印','你找到不傷害封印的開門方式。',{item:'古寺戒文'}],['詢問守寺僧人','老僧告訴你降魔杵曾用來守護難民。',{item:'守寺僧口述'}],['繞到後山尋找入口','你發現一條被雪掩埋的石階。',{item:'後山石階位置'}]]},
  {text:'寺中壁畫記錄一場雪域災劫，降魔杵並非為爭鬥而鑄，而是護送百姓離開戰火的信物。',choices:[['修復壁畫缺損','你讀懂壁畫最後一段誓言。',{item:'護民誓言'}],['尋找供奉密室','你找到降魔杵所在的石龕。',{item:'石龕位置'}],['先協助寺外受困旅人','旅人帶你避開寺內殘存機關。',{stat:'福緣',n:3}]]},
  {text:'金剛降魔杵就在石龕之中。守寺僧問你，力量究竟是為了降服他人，還是守護弱者。',choices:[['以守護之心承接傳承','你取得金剛降魔杵。',{weapon:'金剛降魔杵'}],['請寺僧繼續守護神兵','你得到密宗一脈的人情。',{item:'密宗守寺人情'}],['不取神兵，留下護民誓言','你記住這段傳承的真正意義。',{stat:'內息',n:4}]]}
 ]}
);
function adventure(){
 const choices=adventureStories.filter(s=>!(p.completedStories||[]).includes(s.title));
 const story=choices[Math.floor(Math.random()*choices.length)];
 if(!story){$('chapter').textContent='奇遇暫歇';$('kind').textContent='江湖傳聞';$('story').textContent='近期你已走訪多處奇遇之地。等一段時日，新的傳聞或許會再次出現。';$('choices').innerHTML='<button onclick="worldHub()">返回江湖</button>';tab('story');return}
 const beats=story.beats.map((b,i)=>({text:'【奇遇地點】'+story.place+'\n\n'+(i===0?story.hook:'你沿著先前線索繼續追查。')+'\n\n'+b.text,choices:b.choices}));
 const obj={cat:'江湖奇遇',title:story.title,beats};
 if(!storyLibrary.some(x=>x.title===obj.title))storyLibrary.push(obj);
 window.startStory(obj);
}
window.XIAXING_SAGA_ENGINE={startNextEra:function(){const key=currentKey(),g=progressFor(key);g.era=(g.era||1)+1;g.completed=[];g.flags={};openMainSaga()},adventure};
const oldHub=window.worldHub;
window.worldHub=function(){oldHub();if(!p)return;const b=document.createElement('button');b.className='primary';b.textContent='尋訪特殊奇遇｜秘境、傳承與神兵';b.onclick=adventure;$('choices').insertBefore(b,$('choices').children[1]||null)};
})();
