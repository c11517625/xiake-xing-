/* 《俠客行》世界資料第一階段整合：勢力名冊、頂尖稱號、特殊武學、天賦與核心規則 */
window.XIAXING_WORLD = {
  factions: [
    ["華山派","門派","已完成第一版","劍術傳承；紫霞神功、獨孤求敗相關奇遇。"],
    ["古墓派","門派","已完成第一版","楊姓黃衫女子掌門；林朝英、王重陽、楊過與小龍女的歷史；九陰真經殘卷。"],
    ["全真教","門派","已完成第一版","王重陽傳承；可探索古墓後山、尋找一劍化三清；周伯通與左右互搏奇遇。"],
    ["明教","門派","已完成第一版","獨立勢力；聖火傳承、教內路線分歧與西域故事。"],
    ["武當派","門派","已完成第一版","太極、陰陽與後發制人；三仙之一出身此派。"],
    ["峨嵋派","門派","已完成第一版","金頂傳承、劍掌武學；峨嵋劍后為現任掌門。"],
    ["段氏","世家","已完成第一版","大理皇族世家；玩家開局為世子／嫡系繼承人。"],
    ["慕容世家","世家","已完成第一版","姑蘇慕容；玩家為嫡系繼承人；斗轉星移核心傳承。"],
    ["南宮世家","世家","已完成第一版","江南劍道世家；玩家為世子／嫡系繼承人；劍魔曾出身此家。"],
    ["逍遙派","門派","已完成第一版","逍遙子、無崖子、天山童姥、李秋水；丁春秋叛門後創星宿派；自由歷練。"],
    ["星宿派","門派","已完成第一版","丁春秋由逍遙派叛出後創立；強者為尊、毒術與弟子爭位。"],
    ["雪山派","門派","已完成第一版","雪山劍道、祖師遺物與雪山舊亂。"],
    ["青城派","門派","已完成第一版","道門劍術與青城山傳承；門派立場獨立。"],
    ["桃花島","門派","已完成第一版","黃藥師、黃蓉前代傳承；奇門、音律、機關與醫術。"],
    ["丐幫","門派","已完成第一版","天下情報網、分舵、袋數與幫主繼承；天下第一碗支線。"],
    ["崆峒派","門派","已完成第一版","五脈傳承、七傷拳與反噬考驗。"],
    ["崑崙派","門派","已完成第一版","雙峰傳承、西域歷練與崑崙秘境；門派立場獨立。"],
    ["衡山派","門派","已完成第一版","莫大先生、劉正風、曲洋與笑傲江湖曲的歷史傳承。"],
    ["嵩山派","門派","已完成第一版","十三太保、五嶽舊盟與門派權力競逐。"],
    ["魔教","門派","已完成第一版","天魔為教主且是玩家父親；天魔劍、白龍刀；教內派系與父子主線。"],
    ["終南派","門派","故事第一版已設計","終南問道、三脈修行、祖師秘境與失傳傳承；取代原太乙教名稱。"],
    ["少林派","門派","待完整設計","十聖之一「無量佛尊」為現任主持。"],
    ["恆山派","門派","待完整設計","與衡山派為不同門派。"],
    ["日月神教","門派","待完整設計","以太監勢力為主；東廠掌握宮廷權力。"],
    ["密宗","門派","待完整設計","十魔名冊指定勢力之一。"],
    ["歐陽世家","世家","待完整設計","玩家開局為世子／嫡系繼承人。"],
    ["唐門","世家","待完整設計","玩家開局為世子／嫡系繼承人。"]
  ],
  saints: [
    ["逍遙派","北冥聖君","現任掌門"],["古墓派","活死人","現任掌門"],
    ["段氏","大理聖僧","現任家主"],["少林派","無量佛尊","現任主持"],
    ["全真教","神通聖君","現任掌門"],["武當派","太虛真君","現任掌門"],
    ["南宮世家","南宮劍帝","現任家主"],["華山派","華山劍尊","現任掌門"],
    ["峨嵋派","峨嵋劍后","現任掌門"],["慕容世家","姑蘇慕容","現任家主"]
  ],
  demonSeats: ["青城派","星宿派","密宗","明教","歐陽世家","崑崙派","崆峒派","魔教","日月神教","劍魔（原南宮世家子弟）"],
  apexHierarchy: ["天魔、問天三仙","天下十聖","天下十魔","五鳳、五龍","十花、十雄"],
  specialArts: [
    ["左右互搏","全真教","雙手可分別施展不同武學；需處理內力與體力消耗。"],
    ["顛倒穴道","崆峒派","反制部分點穴、封脈效果；不能解除所有毒傷與內傷。"],
    ["龜息大法","逍遙派","降低呼吸與氣息以隱匿、假死；施展時難以移動或戰鬥。"],
    ["攝心術","逍遙派","干擾注意力與判斷、影響部分對話；不能永久控制人格或忠誠。"],
    ["傳音收魂大法","逍遙派","遠距離隱密傳音，亦可用聲音干擾注意力。"],
    ["碧海潮生曲","桃花島","以音律與內力對範圍內敵人造成精神及節奏干擾。"],
    ["斗轉星移","慕容世家","70%機率反彈敵方傷害；觸發失敗則正常承受攻擊。"],
    ["妙手空空","奇遇","偷取物品、信件與情報；被發現會影響警戒、信任與人際關係。"],
    ["神照經","特殊傳承","戰死時25%機率復活並恢復25%生命；未死亡時每回合恢復40%生命。"]
  ],
  talents: [
    ["一眼通神","取得武學後，該武學熟練程度直接達到最高級「返璞歸真」。"],
    ["武學複製能力","可複製他人武學；複製後熟練程度從最低級「初學」開始。"]
  ],
  sectTierOdds: [["T0",10],["T1",30],["T1.5",40],["T2",70]],
  proficiency: ["初學","初窺門徑","略有小成","登堂入室","融會貫通","爐火純青","一代宗師","返璞歸真"],
  rules: [
    ["戰力公式","臂力×20＋根骨×20＋內息×20＋身法×20＋悟性×15＋福緣×5。"],
    ["武學成長","刪除學習難度，統一使用八階熟練程度；武學數值依熟練程度倍率計算。"],
    ["武器加成","神兵＋20、傳奇＋10、精良＋5、一般＋1。"],
    ["主線結構","主線、支線、隨機故事並行；重要事件可能永久錯過，部分事件可重啟。"],
    ["世界運作","重大江湖歷史固定，但玩家可改變後續；NPC有自主生活、成長與命運。"],
    ["世家開局","段氏、慕容、南宮、歐陽、唐門選角均為嫡系繼承人；女性角色同樣具繼承資格。"],
    ["隱藏門派","隱藏門派出身維持隨機，不提供直接選擇。"],
    ["玩家自由","玩家可自由歷練、離開門派、追求不同道路；暫時不能創立自己的門派或勢力。"],
    ["畫面原則","純文字遊戲；故事在上、選項在下，不加入圖片。"]
  ]
};

(function(){
  const D=window.XIAXING_WORLD;
  const nav=document.querySelector('nav');
  const game=document.getElementById('game');
  if(!nav||!game)return;
  if(!document.getElementById('worldTab')){
    const b=document.createElement('button');b.dataset.tab='world';b.textContent='世界設定';
    nav.appendChild(b);
    const sec=document.createElement('section');sec.id='worldTab';sec.className='card hidden';
    sec.innerHTML='<h2>江湖世界志</h2><p class="muted">收錄已討論的勢力、頂尖高手、特殊武學與遊戲規則。標示「待完整設計」的勢力不代表故事已完成。</p><div class="row"><button data-world-view="factions">勢力名冊</button><button data-world-view="saints">天下十聖</button><button data-world-view="demons">天下十魔</button><button data-world-view="special">特殊武學</button><button data-world-view="talents">天賦</button><button data-world-view="rules">核心規則</button></div><div id="worldContent" style="margin-top:12px"></div>';
    game.appendChild(sec);
  }
  const originalTab=window.tab;
  window.tab=function(t){
    if(t==='world'){
      ['story','arts','weapons','items','quests','jianghu','goals','records'].forEach(x=>{const el=document.getElementById(x+'Tab');if(el)el.classList.add('hidden')});
      document.getElementById('worldTab').classList.remove('hidden');
      renderWorld('factions');
    }else originalTab(t);
  };
  nav.querySelectorAll('button').forEach(b=>{if(b.dataset.tab==='world')b.onclick=()=>window.tab('world')});
  document.getElementById('worldTab').addEventListener('click',e=>{
    const b=e.target.closest('[data-world-view]');if(b)renderWorld(b.dataset.worldView);
  });
  function card(title,desc,meta=''){return '<div class="item"><b>'+title+'</b>'+(meta?' <span class="muted">｜'+meta+'</span>':'')+'<br>'+desc+'</div>'}
  function renderWorld(view){
    const el=document.getElementById('worldContent');let html='';
    if(view==='factions')html=D.factions.map(x=>card(x[0],x[3],x[1]+'・'+x[2])).join('');
    if(view==='saints')html='<p>天魔與問天三仙高於十聖。三仙分別來自全真、華山、武當，三人聯手才能抗衡天魔。</p>'+D.saints.map(x=>card(x[1],x[0],x[2])).join('');
    if(view==='demons')html='<p>十魔是個人高手席位，不代表其出身門派或世家整體為邪派。</p>'+D.demonSeats.map(x=>card(x,'十魔席位','個人稱號／出身')).join('');
    if(view==='special')html=D.specialArts.map(x=>card(x[0],x[2],x[1])).join('');
    if(view==='talents')html=D.talents.map(x=>card(x[0],x[1])).join('');
    if(view==='rules')html=D.rules.map(x=>card(x[0],x[1])).join('')+card('門派階級機率紀錄',D.sectTierOdds.map(x=>x[0]+' '+x[1]+'%').join('｜'))+card('熟練程度',D.proficiency.join(' → '));
    el.innerHTML=html||'尚無資料。';
  }
})();
