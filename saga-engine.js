/* 《俠客行》門派故事引擎：以連續事件與前置選擇推進，不向玩家展示章節計數。 */
(function(){
'use strict';
const DATA=window.XIAXING_SAGA_DATA||[];
const stageTitles=[
'山門異兆','師長召見','同門失蹤','夜探舊院','密信現蹤','初次交鋒',
'救援抉擇','故人歸來','門規審議','傳承考驗','暗樁浮現','舊案重查',
'山下風聲','宴席試探','秘道尋蹤','失物追索','弟子結盟','長老密議',
'外敵叩門','夜半追兵','傷者證言','真假遺令','禁地開啟','殘卷拼合',
'師門裂痕','公議前夕','門派大會／世家論武','高手來訪','孤身赴約','幕後現身',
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
'門派或世家舉辦年度論武大會，各脈弟子、旁支子弟與受邀高手齊聚。表面是切磋排名，實則牽動傳承、繼承人與各方勢力的角力；你也將在自家故事中面對這場考驗。',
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
function makeHuashanNode(n){
 const chapters=[
 {title:'初入華山',beats:[
  ['你初入華山，掌門玄清真人沒有立即考校你的劍法，只讓顧長風帶你熟悉山門。沿途，外門弟子周小七偷偷告訴你：近來藏經閣一冊舊劍譜失竊，山上卻無人敢公開談論。', [['先安頓下來','你不急著追問，先記住山門規矩。',{stat:'悟性',n:2,flag:'hua_calm'}],['追問失竊劍譜','周小七說失竊當夜，思過崖方向曾有燈火。',{item:'劍譜失竊傳聞',flag:'hua_manualRumor'}],['請顧長風帶你練劍','顧長風看出你根基尚淺，親自演練清風十三式。',{stat:'臂力',n:2,flag:'hua_guFriend'}]]],
  ['幾日後，陸千城在演武場與顧長風爭執，指責他只顧提攜新人。柳清霜長老恰好經過，制止二人，並看了你一眼：華山最難解的從來不是劍招，而是人心。', [['替顧長風說話','顧長風記住你的情分，陸千城則對你多了戒心。',{flag:'hua_sideGu',item:'顧長風的信任'}],['替陸千城說句公道話','陸千城願意與你切磋，承認此事另有隱情。',{flag:'hua_sideLu',item:'陸千城的提醒'}],['請柳清霜查明緣由','柳長老答應留意兩人的爭執，並提醒你不要妄下判斷。',{flag:'hua_sideLiu'}]]],
  ['夜裡，你在住處窗邊發現一小片被雨水浸濕的紙，紙上只剩半句「氣行於內，劍出於外」。這不像普通劍譜，更像有人刻意留下的提示。', [['收好紙片','你留下第一條可追查的線索。',{item:'殘缺劍譜紙片',flag:'hua_scrap'}],['交給玄清真人','掌門神色微變，只說此事不可聲張。',{flag:'hua_toldMaster'}],['拿去問沈無涯','沈長老認出紙片上的筆意，卻沒有說出作者姓名。',{flag:'hua_toldShen'}]]]
 ]},
 {title:'華山暗流',beats:[
  ['藏經閣失竊一事終於傳開。岳寒山大長老主張按門規徹查，沈無涯卻認為失竊之物未必是完整劍譜。兩位長老的說法互相矛盾，顧長風也被列入問話名單。', [['支持岳寒山徹查','你主張先查清出入名冊，避免冤枉同門。',{flag:'hua_investigate',stat:'悟性',n:2}],['相信沈無涯的判斷','你開始追查失竊之物是否只是殘頁。',{flag:'hua_fragmentTheory',item:'殘頁線索'}],['私下提醒顧長風','顧長風承認曾去藏經閣附近，但堅稱另有原因。',{flag:'hua_guAlibi'}]]],
  ['你沿著線索來到思過崖，石壁上有幾道年代久遠的劍痕。柳清霜指出其中一式與華山現行劍法不同；岳寒山看見後，立刻命人封鎖崖道。', [['記下所有劍痕','你發現劍痕分成兩種截然不同的運劍路數。',{flag:'hua_swordMarks',item:'思過崖劍痕拓本'}],['追問岳寒山','岳長老只說這些痕跡牽涉劍宗與氣宗的舊事。',{flag:'hua_askedYue'}],['請柳清霜辨認','柳長老認出其中一式曾出現在失竊劍譜的封面圖樣。',{flag:'hua_liuRecognized'}]]],
  ['當夜有人闖入舊院，顧長風追出去後負傷而回。陸千城卻在現場留下的腳印旁，發現一枚不屬於他的華山腰牌。', [['先救顧長風','你守在他身旁，得到他未曾說出的行蹤。',{flag:'hua_savedGu',item:'顧長風口供'}],['保全現場證據','你保存腰牌與腳印，避免線索被抹去。',{flag:'hua_evidence',item:'舊院腰牌'}],['追蹤黑影','你追到後山，卻只看見一道人影消失在崖間。',{flag:'hua_chasedShadow'}]]]
 ]},
 {title:'紫霞傳承',beats:[
  ['玄清真人召你入內室。掌門坦言，紫霞神功並非單靠內力深厚便能修成；心境失衡、急於求成，反而會走火入魔。他問你是否願意接受考驗。', [['接受考驗','你答應先修心，再求內功。',{flag:'hua_zixiaTrial'}],['先完成門中調查','你請掌門容你查清失竊劍譜，玄清沒有勉強。',{flag:'hua_delayZixia'}],['詢問紫霞與劍宗舊爭','玄清說紫霞並非任何一脈的私器，真正的分歧在於如何理解武學。',{flag:'hua_askedZixia'}]]],
  ['沈無涯安排第一試：以內息運轉一盞燈火，不可使火焰忽明忽暗。你若曾向他請教，他便指出你先前留下的紙片正是調息口訣的一部分。', [['穩住內息','你以平穩氣息護住燈火。',{flag:'hua_breathPassed',stat:'內息',n:3}],['以悟性拆解口訣','你看出燈火變化與呼吸節奏的關係。',{flag:'hua_mindPassed',stat:'悟性',n:3}],['承認尚未準備好','沈無涯讓你先打好根基，日後仍可再試。',{flag:'hua_zixiaRetry'}]]],
  ['第二試由岳寒山主持。他不問招式，只讓你面對一場同門爭執：若真相會傷及華山名聲，你是否仍要說出來？', [['如實呈報','岳寒山認為你敢承擔後果。',{flag:'hua_truthTrial'}],['先保護無辜同門','他提醒你情義不能取代真相，但願意聽你解釋。',{flag:'hua_mercyTrial'}],['暫緩裁決，繼續查證','你選擇不讓任何人被草率定罪。',{flag:'hua_carefulTrial'}]]]
 ]},
 {title:'下山歷練',beats:[
  ['玄清真人命你下山查訪失竊劍譜的流向。顧長風本想同行，卻被岳寒山留下；陸千城主動請纓，說他知道一名曾替華山抄錄古譜的老匠人。', [['與陸千城同行','你給他一次證明自己的機會。',{flag:'hua_travelLu'}],['獨自下山','你不讓門中立場影響查訪。',{flag:'hua_travelAlone'}],['請周小七暗中協助','周小七熟悉山下人情，答應替你打聽消息。',{flag:'hua_travelZhou'}]]],
  ['老匠人確認那冊劍譜早已殘缺，失竊的並非完整武學，而是一頁記載劍宗舊事的序文。有人想藉此證明華山當年曾刻意抹去另一脈的傳承。', [['帶回原話','你決定讓掌門與長老共同判斷。',{flag:'hua_returnTruth',item:'劍譜序文證詞'}],['追查買主','你得知買主曾在華山附近出現。',{flag:'hua_findBuyer'}],['保護老匠人','你安排他暫避風頭，避免他遭人滅口。',{flag:'hua_protectScribe'}]]],
  ['回山途中，你遇見一名蒙面劍客。他只使出三招，便看穿你在華山所學的破綻，隨後留下話語：「真正的劍，不該困在門派的名字裡。」', [['請他指點','他留下半句劍訣，約你日後再會。',{flag:'hua_unknownSwordsman',item:'無名劍客半句劍訣'}],['追問他的身分','他不肯回答，只說思過崖的石刻尚未看完。',{flag:'hua_unknownIdentity'}],['記住三招變化','你從交手中領悟拆招之法。',{flag:'hua_swordInsight',stat:'悟性',n:3}]]]
 ]},
 {title:'獨孤遺跡',beats:[
  ['金雕忽然在華山後崖盤旋，周小七認出它曾多次落在思過崖附近。你循著羽毛找到一條被藤蔓遮住的石徑，盡頭刻著與思過崖相同的劍痕。', [['跟隨金雕入崖','你找到通往古老石室的入口。',{flag:'hua_eaglePath',item:'金雕羽毛'}],['先比對劍痕','你確認石室與思過崖刻痕出自同一人。',{flag:'hua_compareMarks'}],['通知沈無涯','沈長老認為這可能是失傳劍道的遺跡。',{flag:'hua_tellShenRuins'}]]],
  ['石室牆上刻著各種兵器的破招心得，卻沒有完整招式。無名劍客竟已先一步到此，他說獨孤求敗留下的不是一套必須照練的劍法，而是因敵而變的道理。', [['細讀全部石刻','你取得破招心得，理解傳承重在見識。',{flag:'hua_readRuins',item:'獨孤破招石刻'}],['與無名劍客交手','你在交鋒中看見自己招式的局限。',{flag:'hua_duelUnknown',stat:'悟性',n:4}],['尋找石室深處','你找到一處封存多年的劍匣，但尚無法開啟。',{flag:'hua_swordCasket',item:'古劍匣線索'}]]],
  ['石室深處留有獨孤傳承的考驗。若你只求得到一門絕學，石門便不會開；若能指出自己曾如何放下門戶之見，石門才會顯出下一道題。', [['以破招心得作答','你證明自己理解因敵制宜，取得傳承資格。',{flag:'hua_duguQualified',item:'獨孤傳承信物'}],['以華山劍法作答','你選擇以所學為根，再求變化。',{flag:'hua_duguHua'}],['暫不取傳承','你留下石室，決定待心境成熟再來。',{flag:'hua_duguWait'}]]]
 ]},
 {title:'華山危局',beats:[
  ['你回到華山，發現岳寒山已召集諸位長老。陸千城被指與外人勾結，顧長風卻在此時失蹤；兩件事都與失竊劍譜及石室線索相連。', [['先替陸千城查明','你相信證據未齊之前不能定罪。',{flag:'hua_defendLu'}],['先尋找顧長風','你將同門安危放在首位。',{flag:'hua_findGu'}],['要求公開審議','你要求所有線索在眾人面前核對。',{flag:'hua_openHearing'}]]],
  ['柳清霜拿出失竊劍譜的另一半，證明有人刻意拼接舊史，讓劍宗與氣宗再次互相猜忌。她承認自己早知殘頁存在，卻一直在等能承擔真相的人。', [['請她交出完整殘頁','你取得能還原舊事的關鍵證據。',{flag:'hua_fullFragment',item:'劍譜完整殘頁'}],['先問她為何隱瞞','柳清霜坦言當年曾有人因公開真相而被逐出師門。',{flag:'hua_liuConfession'}],['請她協助救人','她答應與你一同尋找顧長風。',{flag:'hua_liuRescue'}]]],
  ['幕後之人終於現身，竟是想借舊案逼迫華山重選掌門路線的人。他並非全然為私利，而是認為華山若不正視舊錯，終將失去立足江湖的資格。', [['以證據揭穿陰謀','你讓眾人看清被篡改的舊史。',{flag:'hua_exposePlot'}],['給對方陳述機會','你願意聽完他的理由，再交由門中公議。',{flag:'hua_hearPlot'}],['先救出顧長風','你暫緩對質，優先救回失蹤同門。',{flag:'hua_rescueGu'}]]]
 ]},
 {title:'天下劍道',beats:[
  ['華山風波平息後，玄清真人安排門中弟子參與天下劍道盛會。岳寒山希望以華山正統之名立威，沈無涯則提醒你，真正的劍道不在勝負，而在能否看懂對手。', [['依門派劍法應戰','你以扎實根基守住華山聲譽。',{flag:'hua_tournamentOrthodox'}],['以破招應變','你不拘泥固定招式，令對手難以預料。',{flag:'hua_tournamentAdapt'}],['重視切磋而非名次','你結識不同門派的劍客，拓展眼界。',{flag:'hua_tournamentFriends'}]]],
  ['比試間，無名劍客再次出現。他看過你的劍後，問你是否仍把自己視為劍宗或氣宗的一員。這一次，你已知道兩脈爭執背後真正失去的是彼此信任。', [['承認自己出身一脈','你願意承接傳統，也不否認其他道路。',{flag:'hua_acceptLineage'}],['回答劍道不分門戶','無名劍客點頭，願意再談獨孤遺意。',{flag:'hua_beyondLineage'}],['暫不回答','你認為答案應由往後行動證明。',{flag:'hua_noAnswer'}]]],
  ['玄清真人的紫霞試煉最後一關，是在內息、心境與悟性之間取得平衡。若你此前完成各項考驗，他便將紫霞神功的修習法門交給你；否則仍可留下日後再試的機會。', [['以穩定內息完成試煉','你展現持守之力，獲得紫霞神功傳授資格。',{flag:'hua_zixiaReady'}],['以心境與悟性應對','你不求速成，明白紫霞真意在於內外相合。',{flag:'hua_zixiaReady'}],['請求日後再試','玄清尊重你的決定，傳承仍為你保留。',{flag:'hua_zixiaLater'}]]]
 ]},
 {title:'紫霞問劍',beats:[
  ['華山重新安定，玄清真人召集門中眾人，請你說明這場風波之後，華山應走向何方。顧長風、陸千城、柳清霜與岳寒山各有看法，沒有人能替你作答。', [['守住舊制，逐步修補','你選擇保留門規，同時承認過去的錯誤。',{flag:'hua_endingTradition'}],['合併兩脈，重訂傳承','你主張不再以劍宗、氣宗分高下。',{flag:'hua_endingUnity'}],['讓新一代自行開創','你不替後人決定道路，只留下完整史料。',{flag:'hua_endingNew'}]]],
  ['岳寒山交出封存多年的華山舊史，沈無涯補全遺跡拓本，柳清霜將殘缺劍譜歸還藏經閣。顧長風是否回到山門、陸千城是否洗清嫌疑，取決於你此前如何對待他們。', [['讓所有真相公諸於世','華山不再以沉默維持表面安穩。',{flag:'hua_truthPublic'}],['保留部分隱情，保護當事人','你讓真相留下記錄，但不以公開羞辱代替公道。',{flag:'hua_truthPrivate'}],['交由門中公議','你不獨攬裁決，讓所有人共同承擔結果。',{flag:'hua_truthCouncil'}]]],
  ['多年後，華山弟子仍會談起這場風波。有人記得你守住了門派，有人記得你打破了門戶之見；而思過崖上的劍痕，終於不再是彼此仇視的證據。若你取得獨孤傳承信物，金雕仍會在後崖等待下一次相逢。', [['留在華山，承擔傳承','你成為新一代華山故事的見證者。',{flag:'hua_endingStay'}],['下山行走天下','你帶著華山的經歷，繼續尋找自己的劍道。',{flag:'hua_endingWander'}],['追尋獨孤遺跡更深處','若持有獨孤傳承信物，你可再開啟後續奇遇。',{flag:'hua_endingDugu'}]]]
 ]}
 ];
 const chapter=chapters[n];
 return {cat:'門派主線',sect:'華山派',title:'華山風雲錄・'+chapter.title,beats:chapter.beats.map((b,i)=>({text:b[0],choices:b[1]})),sagaInfo:{faction:'華山派',index:n,arc:n,arcTitle:chapter.title,id:'華山派::story-'+(n+1),weaponReward:''}};
}
function makeLegacyNode(faction,n){
 const q=faction==='全真教';
 const data=q?[
 ['村中初行','奉命下山處理糧款糾紛，你發現豪強侵吞村民糧食。','查帳冊|你找出帳目破綻，村民願意作證。|帶證人離開|你先保護受威脅的老農。|當面對質|豪強露出破綻，也記住你的樣貌。'],
 ['終南古墓','回山途中，你在終南山道聽見古墓方向傳來琴聲。師兄提醒，全真與古墓有舊約，不可擅闖，兩派關係也不可過度親近。','遠遠觀察|你只在墓外找到一枚古石片。|尋找琴聲|你遇見古墓弟子，彼此保持距離。|依門規返回|你沒有越界，記下琴聲時辰。'],
 ['門中比武','全真教舉行門中比武，師長提醒比武不只看勝負，也看是否守住戒律。','正統劍法|你穩紮穩打，得到師長肯定。|身法周旋|你避實擊虛，令對手難以掌握。|點到為止|你不爭名次，結識同道。'],
 ['後山劍痕','你獲准前往古墓後山，尋找王重陽留下的痕跡。山壁只有一道劍意刻痕，隱約藏著一劍化三清。','靜觀劍痕|你從一劍分化的虛實中悟出道理。|以劍法印證|你將所學與石刻相互印證。|尋找來歷|你找到王重陽留下的短句。'],
 ['周伯通奇遇','你遇見行事古怪的周伯通。他輕易化解你的招式，談起左右互搏，卻說最忌心思拘泥。','陪他遊戲|周伯通玩得盡興，願意再教你。|請教左右互搏|他示範雙手分使不同招式。|恭敬告辭|他留下日後再見的約定。'],
 ['閉關修持','師長安排你閉關，整理比武與後山見聞。王重陽遺訓提醒後人，先天功重在守一。','閉關調息|你專注內息，根基更穩。|研讀遺訓|你理解先天功修行戒律。|探望村民|你得知豪強仍在報復村民。'],
 ['先天功抉擇','師長願意讓你深造先天功，但修習者必須保持童子身，這項限制不能繞過。','符合條件求傳授|師長考校你的內息與心性。|不符合條件尊重戒律|你轉而精進其他全真武學。|暫緩決定|師長允你日後再作決定。'],
 ['武林新秀大會','全真教派你參加武林新秀大會，你此前的選擇已成為各派評價你的依據。','以道法立身|你以守正克制回應挑戰。|以一劍化三清應戰|你將王重陽劍意化為實戰。|不求名次|你廣結同道，踏出江湖第一步。']
 ]:[
 ['活死人墓來客','黃衫女子掌門命你查明墓中陌生足跡，確認是否有人破壞古墓規矩。','查足跡|你發現足跡避開墓中禁地。|詢問掌門|她提起祖師林朝英的未解往事。|巡查機關|你確認機關未被破壞。'],
 ['終南舊情','舊藏室找到林朝英字箋，提及王重陽與一場未能說完的約定。掌門提醒祖師私事不該成為江湖談資。','整理字箋|你發現字句藏著玉女功提示。|請掌門解讀|黃衫女子只解釋部分內容。|封存字箋|你尊重祖師遺願。'],
 ['玉女傳承','掌門考校你的身法、劍法與心性。玉女功、玉女劍法是根基，玉女心經不是輕易可得。','修習玉女功|你從吐納與身法打下根基。|請教玉女劍法|你學會以靈巧化解強攻。|先觀摩演練|你先理解武學節奏。'],
 ['寒玉床之謎','寒玉床異常冰冷，掌門命你查明原因。寒氣來自墓中封存多年的石室。','查石室機關|你找到封存寒氣的機關。|詢問長輩|你得知寒玉床磨練內功不可貪快。|以內息試探|你感到寒氣深處有穩定氣息。'],
 ['楊氏遺脈','黃衫女子說起楊過與小龍女，以及楊氏一脈如何守護古墓。她不願把兩人的一生簡化成傳說。','詢問楊氏傳承|你了解古墓武學如何延續。|詢問林朝英秘密|掌門說祖師秘密仍藏墓中。|承諾守護古墓|你願守護傳承，也尊重弟子自由。'],
 ['九陰殘卷','你找到一頁九陰真經殘卷。掌門明言殘卷不是完整神功，不能直接練成全篇。','細讀殘卷|你記下要義，仍需尋找其他篇章。|交由掌門保管|黃衫女子將殘卷封存。|只抄相關部分|你只取有限心得。'],
 ['江湖情劫','下山任務中，你遇見一對因誤會分離的戀人。悲歡讓你想起林朝英與王重陽。','讓兩人說清楚|你創造坦誠的機會。|尊重各自選擇|你明白情感不能強求。|獨自承受悲傷|你將遺憾化為體悟。'],
 ['古墓新主','古墓面臨是否繼續封閉的抉擇。黃衫女子請你提出看法：守護傳承不等於拒絕世間。','維持隱世|你謹慎守護祖師傳承。|有限度往來|你以任務與信任建立往來。|交由後輩議定|新一代共同承擔古墓未來。']
 ];
 const d=data[n],opts=d[2].split('|'),prefix=q?'全真':'古墓';
 const first=[];for(let i=0;i<3;i++)first.push([opts[i*2],opts[i*2+1],{flag:(q?'qz':'gm')+'_'+n+'_'+i,item:i===0?prefix+'・'+d[0]+'線索':undefined}]);
 if(q&&n===3){first[0][2].art='一劍化三清';first[0][2].grade='一流';first[0][2].value=45;}if(q&&n===4){first[1][2].art='左右互搏';first[1][2].grade='神級';first[1][2].value=90;}if(!q&&n===2){first[0][2].art='玉女功';first[0][2].grade='不入流';first[0][2].value=20;first[1][2].art='玉女劍法';first[1][2].grade='不入流';first[1][2].value=20;}if(!q&&n===6&&first[2])first[2][2].flag='gm_loveSorrow';
 const scenes=[{text:d[1],choices:first},
 {text:q?'你整理線索時，發現它與先前經歷相互呼應。師長提醒，全真修行講求循序漸進，越高深的傳承越不能急於求成。':'你將新線索帶回古墓。黃衫女子提醒，古墓傳承重視自守，武學與祖師往事不可被外人任意利用。',choices:[['整理線索','你把未解之處記錄下來。',{flag:(q?'qz':'gm')+'_record_'+n,item:prefix+'・'+d[0]+'記錄'}],['向師長回報','你得到後續追查方向。',{flag:(q?'qz':'gm')+'_report_'+n}],['暫不深究','你保留線索，先完成眼前責任。',{flag:(q?'qz':'gm')+'_defer_'+n}]]},
 {text:q?'夜深後，你再次回想王重陽的道統。全真武學不只靠秘笈延續，同道如何相處也是修行的一部分。':'夜深後，你再次讀過林朝英留下的字句。古墓真正守護的不是一段情愛傳說，而是每代弟子選擇自身道路的自由。',choices:[['將心得融入修行','你讓體悟慢慢沉澱。',{stat:q?'內息':'悟性',n:2}],['與同門分享','你與同門分享經歷，彼此理解更深。',{flag:(q?'qz':'gm')+'_share_'+n}],['獨自保留體悟','你選擇暫不對外談論。',{flag:(q?'qz':'gm')+'_private_'+n}]]}];
 return {cat:'門派主線',sect:faction,title:faction+'・'+d[0],beats:scenes,sagaInfo:{faction,index:n,arc:n,arcTitle:d[0],id:faction+'::legacy-'+(n+1),weaponReward:''}};
}
function makeNode(faction,n){
 if((faction.name==='全真教'||faction.name==='古墓派')&&n<8)return makeLegacyNode(faction.name,n);
 if(faction.name==='華山派'&&n<8)return makeHuashanNode(n);
 const m=chapterMeta(n),arc=faction.arcs[m.arc],title=stageTitles[n],weapon=weaponFor(faction.name);
 const id=faction.name+'::'+(n+1);
 const clue='saga_clue_'+n,trust='saga_trust_'+n;
 const beat1={text:'【'+faction.name+'・'+arc+'】\n\n'+faction.theme+'\n\n'+stageHooks[n]+'\n\n你身處'+faction.name+'的局勢中心。眼前的人各有立場，眼前的線索也未必可信。你打算如何開始？',choices:[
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
 return {cat:'門派恩怨',sect:faction.name,title:faction.name+'・'+title,beats:[beat1,beat2,beat3],sagaInfo:{faction:faction.name,index:n,arc:m.arc,arcTitle:arc,id,weaponReward:reward}};
}
function makeEndlessNode(faction,n){
 const key=faction.name, memory=p.storyMemory||(p.storyMemory={turn:0,choices:[],npcs:{},factions:{},knownEvents:[],lastEvent:''});
 memory.npcs=memory.npcs||{};memory.factions=memory.factions||{};
 const people=Object.values(memory.npcs).filter(x=>x&&x.name&&x.alive!==false);
 const person=people.sort((a,b)=>((b.hostility||0)+(b.trust||0)*.35)-((a.hostility||0)+(a.trust||0)*.35))[0];
 const npcName=person?person.name:(key==='華山派'?'顧長風':key==='魔教'?'天魔':key+'的舊識');
 const npc=memory.npcs[npcName]||{name:npcName,trust:0,hostility:0,history:[]};
 const factionState=memory.factions[key]||{reputation:0,history:[]};
 const last=(memory.choices||[]).slice(-1)[0];
 const lastChoice=last?last.choice:'尚未在這段江湖留下明確立場';
 const lastResult=last?last.result:'你仍有機會決定自己要成為怎樣的人';
 const seeds=[
  {name:'門中權位',hook:'掌門忽然病倒，兩位長老各自召集支持者，甚至有人開始打聽你願意站在哪一邊。',pressure:'若你支持其中一方，另一方可能從此視你為眼中釘。',choices:['支持'+npcName+'提出的人選','要求兩派公開交代主張','暫緩推舉，先查掌門病因']},
  {name:'舊友恩怨',hook:npcName+'帶著一封舊信來找你，信中記載的往事與你當年記憶不同。寄信人如今已遭追殺。',pressure:'你若替舊友作保，便要承擔他可能隱瞞你的代價。',choices:['替'+npcName+'作保','追問舊信中被隱瞞的部分','暫時與'+npcName+'保持距離']},
  {name:'失傳武學',hook:'一份失傳武學的殘卷突然現世，卷末卻寫著'+npcName+'的名字。有人指控對方私藏師門傳承。',pressure:'殘卷若落入錯誤之手，可能引發門中爭奪，甚至牽連無辜弟子。',choices:['先替'+npcName+'保管殘卷','要求公開查驗真偽','將殘卷交回師門封存']},
  {name:'江湖盟約',hook:'外地勢力送來盟約，希望'+key+'共同對付另一股勢力；盟約中卻藏著一條不對等的條款。',pressure:'接受能換來援手，拒絕則可能讓對方轉而結交你的敵人。',choices:['接受盟約，先求合作','要求修改不對等條款','拒絕盟約，另尋盟友']},
  {name:'地方紛爭',hook:'山下村鎮爆發衝突，百姓指控'+key+'的門人強占土地，門中弟子卻說自己是在阻止山賊。',pressure:'你若只相信一方，另一方可能因此受害，門派聲譽也會受到牽連。',choices:['先替百姓討回公道','分別查證雙方說法','請門中長輩出面裁決']},
  {name:'人物祕密',hook:npcName+'深夜來訪，坦承自己一直隱瞞一件足以改變你們關係的往事，並請你不要告訴任何人。',pressure:'守住秘密可能保護一個人，也可能讓更多人繼續受騙。',choices:['答應替'+npcName+'保守秘密','要求'+npcName+'說出全部真相','將此事交由可信任的長輩判斷']},
  {name:'傳承爭奪',hook:'一件祖師遺物重現江湖，數名弟子都自稱最有資格繼承，'+npcName+'卻拿出一份被忽略多年的舊證明。',pressure:'你支持誰，將影響下一代弟子的地位，也可能改變傳承方向。',choices:['支持'+npcName+'提出的傳承人','依照門規重新審核資格','讓所有候選人接受公開考驗']},
  {name:'新勢力崛起',hook:'一股新勢力在'+key+'勢力範圍外迅速擴張，對方沒有直接挑釁，卻不斷吸收門中失意弟子。',pressure:'若放任不管，勢力可能坐大；若立刻出手，也可能把原本中立的人推向對方。',choices:['主動與新勢力接觸','暗中調查其真正目的','召集同門加強戒備']}
 ];
 const seed=seeds[n%seeds.length],arc=seed.name;
 const tension=(npc.hostility||0)>(npc.trust||0)?'對方仍對你心存戒備，甚至認為你欠他一個交代。':(npc.trust||0)>0?'對方記得你曾給予的信任，這次願意先聽你說完。':'你們之間尚無深厚交情，對方不會輕易交出底牌。';
 const rep=(factionState.reputation||0)>=2?'門中不少人支持你，長輩也開始留意你的意見。':(factionState.reputation||0)<=-2?'你在門中的聲望已受影響，有人暗中反對你的作法。':'門中對你的態度仍未定，這次處置可能改變眾人的看法。';
 const prefix=key+'・'+arc+'・第'+(n+1)+'回';
 return {cat:'持續主線',sect:key,title:prefix,beats:[
  {text:'【因果延續】\n\n'+faction.theme+'\n\n'+npcName+'再次出現在你面前。'+tension+'\n\n對方提起你上次的選擇：「'+lastChoice+'」。'+lastResult+'\n\n'+seed.hook,choices:[
   [seed.choices[0],'你願意先聽對方解釋，並承擔可能引來的非議。',{npc:npcName,trust:2,flag:'endless_'+n+'_support',item:npcName+'的信任'}],
   [seed.choices[1],'你不因舊情放棄查證，對方不得不拿出證據。',{npc:npcName,hostility:1,flag:'endless_'+n+'_question',item:arc+'的證據'}],
   [seed.choices[2],'你沒有立即選邊，先尋找能夠獨立驗證的線索。',{npc:npcName,trust:0,flag:'endless_'+n+'_observe',stat:'悟性',n:2,item:arc+'的調查筆記'}]
  ]},
  {text:'【門派局勢】\n\n'+rep+'\n\n'+seed.pressure+'\n\n你查到這件事不只牽涉'+npcName+'，也影響'+key+'在江湖上的立場。有人希望你出面承擔，有人則想借你的決定打擊異己。你已經留下新的證據與人情，現在必須決定如何處理。',choices:[
   ['公開證據，交由眾人議決','你讓各方都看見事情全貌，卻也讓自己站到風口浪尖。',{faction:key,reputation:2,flag:'endless_'+n+'_public'}],
   ['私下協調，保留轉圜餘地','你不讓衝突擴大，但各方都會記得你欠下的人情。',{faction:key,reputation:1,npc:npcName,trust:1,flag:'endless_'+n+'_mediate'}],
   ['以自身立場強硬處置','你迫使反對者暫時退讓，門中也有人因此對你不滿。',{faction:key,reputation:-1,npc:npcName,hostility:1,flag:'endless_'+n+'_force'}]
  ]},
  {text:'【未完的江湖】\n\n你最後選擇了「{{LAST_CHOICE}}」。這個決定不會只影響眼前一件事：'+npcName+'會記住你的態度，'+key+'也會因你的處置而改變。\n\n風波暫時平息，卻有人在離去前留下另一條線索。遠方傳來消息：新的勢力正在活動，而你過去留下的恩怨，或許很快就會再次找上門。',choices:[
   ['接下這條新線索，繼續追查','你決定不讓事情停在表面，循著線索走向下一場風波。',{faction:key,reputation:1,flag:'endless_'+n+'_continue',item:arc+'後續線索'}],
   ['先回門中整頓人脈','你把時間用在修復關係與穩固地位，為下一次風波做準備。',{npc:npcName,trust:1,faction:key,reputation:1,flag:'endless_'+n+'_consolidate'}],
   ['離開熟悉之地，另尋機緣','你暫時放下眼前局勢，卻沒有斷開這段因果。',{stat:'福緣',n:2,flag:'endless_'+n+'_wander',item:'遠行邀帖'}]
  ]}
 ],sagaInfo:{faction:key,index:n,arc:n%8,arcTitle:arc,id:key+'::endless-'+n}};
}

const ALL=[];
DATA.forEach(f=>{for(let n=0;n<50;n++){const s=makeNode(f,n);ALL.push(s);if(typeof storyLibrary!=='undefined'&&!storyLibrary.some(x=>x.title===s.title))storyLibrary.push(s)}});
window.XIAXING_SAGA_STORIES=ALL;
function nextMissingIndex(progress){
 const done=new Set((Array.isArray(progress.completed)?progress.completed:[]).map(v=>Number(v)).filter(v=>Number.isInteger(v)&&v>=0));
 for(let i=0;i<1000000;i++)if(!done.has(i))return i;
 return 1000000;
}
window.openMainSaga=function(){
 const key=currentKey(),f=factionData(key);
 if(!f){nextLifeEvent('你沒有依附任何門派或世家，決定以自己的方式闖蕩江湖。');return}
 const g=progressFor(key);
 if(!Array.isArray(g.completed))g.completed=[];
 if(!g.flags||typeof g.flags!=='object')g.flags={};
 const n=nextMissingIndex(g);
 const bespoke=['華山派','全真教','古墓派'].includes(key)&&n<8;
 const node=bespoke?ALL.find(x=>x.sagaInfo.faction===key&&x.sagaInfo.index===n):makeEndlessNode(f,n);
 if(!node){$('chapter').textContent=f.name+'・主線載入中';$('kind').textContent='主線資料';$('story').textContent='正在重新整理主線章節，請再按一次繼續。';$('choices').innerHTML='<button onclick="openMainSaga()">繼續主線</button>';tab('story');return}
 window.startStory(node);
};
window.discoverSectStory=function(){
 const key=currentKey();
 if(key==='魔教'){showMagicCult();return}
 const f=factionData(key);
 if(!f){nextLifeEvent('你決定不依附門派或世家，獨自闖蕩江湖。');return}
 window.openMainSaga();
};
window.startStory=function(s){if(!s||!s.beats)return;p.activeStory={title:s.title,step:0,...(s.sagaInfo?{sagaInfo:s.sagaInfo}:{})};p.activeStoryData=s;p.scene='storyArc';save(true);window.renderStoryArc(s)};
window.renderStoryArc=function(s){
 const a=p.activeStory;if(!a||!s)return;
 const rawBeat=s.beats&&s.beats[a.step];if(!rawBeat){p.activeStory=null;p.activeStoryData=null;p.scene='storyArc';save(true);window.XIAXING_SAGA_ENGINE.nextLifeEvent('上一段故事暫時沒有後續資料，江湖中的新線索接續而來。');return}const beat=Array.isArray(rawBeat)?{text:rawBeat[0],choices:rawBeat[1]}:rawBeat;if(!beat||!Array.isArray(beat.choices)||!beat.choices.length){p.activeStory=null;p.activeStoryData=null;save(true);window.XIAXING_SAGA_ENGINE.nextLifeEvent((beat&&beat.text?beat.text+'\n\n':'')+'事情尚未有定論，新的變化很快找上門來。');return}
 $('chapter').textContent=s.title;
 $('kind').textContent=s.sagaInfo?'門派專屬長篇':'故事・'+s.cat;
 const latestChoice=(p.storyMemory&&p.storyMemory.choices||[]).slice(-1)[0];
 const displayText=String(beat.text||'').replace(/\\{\\{LAST_CHOICE\\}\\}/g,latestChoice?latestChoice.choice:'你的選擇');
 $('story').textContent=displayText;$('choices').innerHTML='';
 beat.choices.forEach((c,i)=>{
  const b=document.createElement('button');b.textContent='ABCD'[i]+'．'+c[0];
  b.onclick=()=>{
   if(typeof consumeStaminaChoice==='function'&&!consumeStaminaChoice())return;
   const e=c[2]||{};
   const memory=p.storyMemory||(p.storyMemory={turn:0,choices:[],npcs:{},factions:{},knownEvents:[],lastEvent:''});
   memory.turn=(memory.turn||0)+1;memory.choices=memory.choices||[];memory.npcs=memory.npcs||{};memory.factions=memory.factions||{};
   memory.choices.push({story:s.title,choice:c[0],result:c[1],turn:memory.turn,year:p.year||1});if(memory.choices.length>120)memory.choices.shift();
   if(e.flag){p.flags=p.flags||{};p.flags[e.flag]=true;if(s.sagaInfo){const g=progressFor(s.sagaInfo.faction);g.flags[e.flag]=true}}
   if(e.npc){const n=memory.npcs[e.npc]||(memory.npcs[e.npc]={name:e.npc,trust:0,hostility:0,met:0,alive:true,history:[]});n.met=(n.met||0)+1;n.trust+=Number(e.trust||0);n.hostility+=Number(e.hostility||0);n.history.push(c[0]);if(n.history.length>30)n.history.shift();if(e.npcStatus)n.status=e.npcStatus;}
   if(e.faction){const q=memory.factions[e.faction]||(memory.factions[e.faction]={reputation:0,history:[]});q.reputation+=Number(e.reputation||0);q.history.push(c[0]);if(q.history.length>30)q.history.shift();}
   if(e.memory){memory[e.memory]=true;}
   if(e.stat)change(e.stat,e.n||1);if(e.item)addItem(e.item);if(e.art)addArt(e.art,e.grade||'二流',e.value||30);if(e.weapon)addWeapon(e.weapon);if(e.time)advanceTime(e.time);if(e.life)changeBlood(e.life);
   log(s.title+'：'+c[0]+'。'+c[1]);
   if(e.duel){p.pendingLifeEvent=c[1];p.pendingStoryDuel={npc:e.npc||e.duel.name,choice:c[0],result:c[1],flag:e.flag||'',duelName:e.duel.name};const own=window.XIAXING_COMBAT.calculatePlayer(p).total;p.rival={name:e.duel.name,power:e.duel.power||Math.max(800,Math.round(own*(.85+Math.random()*.3))),relation:'江湖仇敵',wins:0,losses:0};save(true);startRivalCombat();return}
   a.step++;save(true);draw();
   if(a.step>=s.beats.length){
    p.completedStories=p.completedStories||[];if(!p.completedStories.includes(s.title))p.completedStories.push(s.title);
    if(s.sagaInfo){const g=progressFor(s.sagaInfo.faction);if(!g.completed.includes(s.sagaInfo.index))g.completed.push(s.sagaInfo.index);g.completed.sort((x,y)=>x-y);
      if(s.sagaInfo.faction==='華山派'&&s.sagaInfo.index===6){const insight=g.flags.hua_breathPassed||g.flags.hua_mindPassed;const inner=insight;const mind=insight;const heart=g.flags.hua_truthTrial||g.flags.hua_mercyTrial||g.flags.hua_carefulTrial;if(inner&&mind&&heart&&!g.flags.hua_zixiaAwarded){addArt('紫霞神功','神級',90);g.flags.hua_zixiaAwarded=true;log('你通過紫霞三試，正式習得紫霞神功。');}}
      const clue=s.sagaInfo.weaponReward?'weapon_clue_'+s.sagaInfo.weaponReward:'';if(clue&&g.flags[clue]&&s.sagaInfo.weaponReward){const w=s.sagaInfo.weaponReward;addWeapon(w);log('奇遇獲得兵器：'+w+'。');}
    }
    p.activeStory=null;p.activeStoryData=null;p.scene='storyArc';save(true);
    const nextIndex=s.sagaInfo?nextMissingIndex(progressFor(s.sagaInfo.faction)):null;
    const nextFaction=s.sagaInfo?factionData(s.sagaInfo.faction):null;
    const nextNode=s.sagaInfo?(ALL.find(x=>x.sagaInfo.faction===s.sagaInfo.faction&&x.sagaInfo.index===nextIndex)||(nextIndex>=50&&nextFaction?makeEndlessNode(nextFaction,nextIndex):null)):null;
    if(nextNode){
      const rawNextBeat=nextNode.beats[0];const nextBeat=Array.isArray(rawNextBeat)?{text:rawNextBeat[0],choices:rawNextBeat[1]}:rawNextBeat;
      const continuation='【承接前事】\n\n'+c[1]+'\n\n數日後，門中生活與先前的選擇仍在繼續。新的事件找上門來——\n\n';
      const continued={...nextNode,beats:[{...nextBeat,text:continuation+(nextBeat.text||'')},...nextNode.beats.slice(1).map(b=>Array.isArray(b)?{text:b[0],choices:b[1]}:b)]};
      p.activeStory={title:continued.title,step:0,sagaInfo:continued.sagaInfo};p.activeStoryData=continued;
      save(true);renderStoryArc(continued);
    }else{
      p.activeStory=null;p.scene='storyArc';save(true);
      window.XIAXING_SAGA_ENGINE.nextLifeEvent(c[1]);
    }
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
function nextLifeEvent(previous){
 const m=p.storyMemory||(p.storyMemory={turn:0,choices:[],npcs:{},factions:{},knownEvents:[],lastEvent:''});
 m.knownEvents=m.knownEvents||[];m.npcs=m.npcs||{};m.factions=m.factions||{};
 const npc=(name)=>m.npcs[name]||(m.npcs[name]={name,trust:0,hostility:0,met:0,alive:true,history:[]});
 const has=(key)=>!!(p.flags&&p.flags[key]);
 const events=[
  {id:'traitor_return',when:()=>has('life_betrayalTruth')||has('life_betrayalReport'),title:'叛徒的第二封信',text:'你曾經追查的叛門事件並未真正結束。如今一封新信送到手中，信中提到當初離開門派的人正被另一股勢力追殺。你當年的處置，決定了對方是否願意相信你。',choices:[
   ['設法救他一命','你決定先救人，再查清幕後勢力。',{flag:'life_traitorRescue',npc:'叛門弟子',trust:2,item:'叛徒求援信'}],
   ['趁機逼他交代內情','你不再輕信對方，要求他交出完整證據。',{flag:'life_traitorInterrogate',npc:'叛門弟子',hostility:1,item:'叛門證據'}],
   ['將信交回師門','你把選擇交由門派裁決，但也可能失去對方信任。',{flag:'life_traitorReported',npc:'叛門弟子',hostility:2,faction:p.sect||'江湖',reputation:1}]
  ]},
  {id:'friend_revenge',when:()=>has('life_savedFriend')||has('life_friendBetrayal'),title:'舊友的追兵',text:'你曾經救下的舊友，或曾向你坦承背叛的故人，再次出現在你的路上。這一次，追兵不只要抓他，也指名要你交代當年的選擇。',choices:[
   ['與舊友並肩迎敵','你願意再次承擔風險。',{duel:{name:'追殺舊友的刀客'},npc:'舊友',trust:2,flag:'life_friendStoodTogether'}],
   ['要求舊友先說出真相','你不願再被蒙在鼓裡。',{npc:'舊友',hostility:1,item:'舊友交出的密信',flag:'life_friendTruth'}],
   ['把舊友交給追兵','你選擇切斷這段牽連。',{npc:'舊友',hostility:3,flag:'life_friendAbandoned'}]
  ]},
  {id:'enemy_revenge',when:()=>has('life_enemyName')||has('life_escapeAmbush'),title:'仇家循線而來',text:'上次伏擊留下的線索終於串在一起。你發現有人沿途打聽你的行蹤，這次對方不再躲藏，而是派出真正的高手當面邀戰。',choices:[
   ['接受對方挑戰','你決定當面了結恩怨。',{duel:{name:'追魂使者'},flag:'life_enemyDuel'}],
   ['設局反查幕後之人','你利用對方留下的線索反向追蹤。',{flag:'life_enemyCounter',stat:'悟性',n:2,item:'追魂令'}],
   ['避開正面衝突','你暫時脫身，但對方仍會記住這筆帳。',{flag:'life_enemyAvoid',stat:'身法',n:2}]
  ]},
  {id:'betrayal_offer',when:()=>!!p.sect&&!has('life_betrayalOfferDone'),title:'有人邀你反叛',text:'一名自稱熟悉門中內情的人在夜裡攔住你。他指出門派高層隱瞞了一件事，並提出合作：只要你交出一份情報，他便能助你離開門派，甚至替你安排新的靠山。',choices:[
   ['答應合作，暗中取得證據','你暫時接受邀約，卻保留自己的底線。',{flag:'life_betrayalOfferDone',npc:'反叛聯絡人',trust:1,faction:p.sect,reputation:-1,item:'反叛密約'}],
   ['假意答應，反過來設局','你決定利用這次接觸找出真正主使。',{flag:'life_betrayalOfferDone',npc:'反叛聯絡人',hostility:1,stat:'悟性',n:3,item:'聯絡暗號'}],
   ['拒絕並通知師門','你沒有交出情報，但也正式捲入門內風波。',{flag:'life_betrayalOfferDone',npc:'反叛聯絡人',hostility:2,faction:p.sect,reputation:1}]
  ]},
  {id:'rival_reunion',when:()=>!!(m.npcs['渡口奇人']&&m.npcs['渡口奇人'].met>0),title:'奇人再訪',text:'渡口那名奇人再次找上你。他記得上次你如何回應切磋，這回不只想試你的武功，也想知道你是否真的把他的指點放在心上。',choices:[
   ['再次接受切磋','你與老人交手，這次他不再留手。',{duel:{name:'渡口奇人'},npc:'渡口奇人',trust:1}],
   ['展示近期所學','老人看出你的進步，指出下一處破綻。',{npc:'渡口奇人',trust:2,stat:'悟性',n:2,item:'奇人第二次指點'}],
   ['詢問他的真正身分','老人沉默片刻，留下了一個名字。',{npc:'渡口奇人',trust:1,item:'奇人身分線索'}]
  ]},
  {id:'caravan_followup',when:()=>has('life_heardCaravan'),title:'失蹤商隊的下落',text:'你先前聽過的失蹤商隊終於有了消息。倖存的車夫躲在村中，聲稱劫走貨物的並非普通山賊，而是一群穿著某門派服色的人。',choices:[
   ['保護車夫並追查','你決定先確保證人安全。',{duel:{name:'滅口的蒙面人'},flag:'life_caravanProtected',item:'商隊帳冊'}],
   ['帶帳冊去找當地門派','你要求對方給出解釋。',{flag:'life_caravanConfront',faction:'地方門派',reputation:-1,item:'商隊帳冊'}],
   ['私下追蹤貨物去向','你循著車轍找到一處秘密倉庫。',{flag:'life_caravanWarehouse',stat:'身法',n:2,item:'倉庫位置圖'}]
  ]},
  {id:'random_rival',when:()=>true,title:'江湖攔路人',text:'你行至前方山道，一名持兵刃的江湖人攔住去路。他似乎聽過你的名字，卻不肯說明消息從何而來，只提出一個要求。',choices:[
   ['應戰，看看對方本事','你不再退讓，雙方立刻交手。',{duel:{name:'攔路挑戰者'}}],
   ['先問清楚來意','對方說出一樁與你近期行動有關的傳聞。',{stat:'悟性',n:1,item:'江湖傳聞'}],
   ['繞路離開','你避免無謂爭端，繼續趕路。',{stat:'身法',n:1}]
  ]}
 ];
 const recent=m.knownEvents.slice(-4);let eligible=events.filter(e=>e.when()&&!recent.includes(e.id));
 if(!eligible.length)eligible=events.filter(e=>e.when()&&e.id!==m.lastEvent);
 if(!eligible.length)eligible=events.filter(e=>e.id==='random_rival');
 const ev={...eligible[Math.floor(Math.random()*eligible.length)]};
 if(ev.id==='random_rival'){const rivals=['青衣刀客','蒙面劍客','落魄槍師','黑衣拳師','江湖浪人'];const rival=rivals[(m.turn||0)%rivals.length];ev.title='江湖再遇・'+rival;ev.choices=ev.choices.map(c=>[c[0],c[1],c[2]?{...c[2],duel:c[2].duel?{...c[2].duel,name:rival}:undefined}:{}]);}
 m.knownEvents.push(ev.id);m.lastEvent=ev.id;if(m.knownEvents.length>80)m.knownEvents=m.knownEvents.slice(-80);
 const obj={cat:'江湖人生',title:ev.title,beats:[{text:(previous?'【前事】'+previous+'\n\n':'')+ev.text,choices:ev.choices}]};
 p.activeStory={title:obj.title,step:0};p.activeStoryData=obj;p.scene='storyArc';save(true);renderStoryArc(obj);
}
window.XIAXING_SAGA_ENGINE={nextLifeEvent,resolveDuel:function(won,previous,pending){const name=pending.npc||pending.duelName||'對手';const obj={cat:'江湖恩怨',title:won?'交手之後・勝者的餘波':'交手之後・敗者的抉擇',beats:[{text:(previous?'【交手緣由】'+previous+'\n\n':'')+(won?'你在交手中取得上風。':'你在交手中落敗，傷勢與局面都不容輕忽。')+'\n\n'+name+'沒有立刻離去。勝負已分，但這段恩怨如何延續，仍由你決定。',choices:[['放對方離開，記下這次恩怨','你沒有趁勝追擊，對方也記住了你的態度。',{npc:name,trust:won?1:0,hostility:won?0:1,flag:'duel_'+(won?'won':'lost')+'_spared'}],['追問背後的真正目的','你要求對方說出此行目的，從交談中得到新的線索。',{npc:name,trust:0,hostility:1,item:'交手後得到的線索',flag:'duel_'+(won?'won':'lost')+'_truth'}],['提出下次再戰','你沒有讓這場勝負成為終點，而是留下再會之約。',{npc:name,trust:1,hostility:1,item:'再戰之約',flag:'duel_'+(won?'won':'lost')+'_rematch'}]]}]};window.startStory(obj)},startNextEra:function(){const key=currentKey(),g=progressFor(key);g.era=(g.era||1)+1;g.completed=[];g.flags={};openMainSaga()},adventure};
const oldHub=window.worldHub;
window.worldHub=function(){oldHub()};
})();
