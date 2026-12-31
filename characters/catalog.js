// The stamp order determines the late screening. Each cut maps to the user's final edit.
window.rooms = {};
window.nightStories = {
  people: {
    nazuna: {
      actor: 'nazuna', series: 'night', tone:'#ffb9de', icon:'moon',
      room:['夜游地图','Night walk','夜の散歩道'], stamp:['月光','Moonlight','月光'],
      hint:['在地图上找到对讲机，选一种回应。','Find the radio on the map and choose a reply.','地図のトランシーバーで返事を選ぶ。'],
      feature:['nazuna',1], name:'Nazuna Nanakusa',
      phrase:['天还没亮，再绕一圈吧。','One more lap before sunrise.','夜が明ける前に、もう一周。'],
      original:'七草ナズナ', reading:'ななくさ なずな', role:['吸血鬼','Vampire','吸血鬼'], voice:['雨宫天','Sora Amamiya','雨宮 天'],
      about:[
        '七草荠习惯等整座城睡着了再出门。她爱打游戏，也爱喝啤酒，还开了间帮失眠客人入睡的「添寝屋」。跟刚认识的夜守光开起玩笑来，她毫不扭捏。偏偏一听光认真说起恋爱，最先红脸的总是她。',
        'Nazuna heads out when the rest of the city is asleep. She likes video games and beer, and makes a little money helping insomniacs fall asleep. She teases Ko from the moment they meet, yet the first serious mention of love makes her blush.',
        '街が寝静まる頃に外へ出る七草ナズナ。ゲームとビールが好きで、眠れない人を相手に添い寝屋も営む。出会ったばかりのコウを平気でからかうくせに、恋の話になると真っ先に赤くなる。'
      ],
      detail:[['随身物件','Keepsake','持ち物'],['手表式对讲机','Wrist radio','腕時計型トランシーバー']],
      ties:[['夜守光','Ko Yamori','夜守コウ'],['莺馅子','Anko Uguisu','鶯餡子']],
      // Each entry pairs an anime still with a different side of the character.
      facets:[
        [2,['夜游','After dark','夜遊び'],[
          '白天挤满人的路口，到了夜里就成了荠的游乐场。带光出门的第一晚，她关心的是他今天有没有玩尽兴。要是还没玩够，谁舍得睡呢？',
          'At night, an intersection crowded by day becomes her playground. On their first walk, Nazuna wants to know if Ko had enough fun that day. Who would want to sleep with so much left to do?',
          '昼間は人でいっぱいの交差点も、夜になればナズナの遊び場。初めて一緒に歩いた晩、彼女が気にしたのは、コウが今日を満喫できたかどうかだった。'
        ]],
        [3,['恋爱话题','Love talk','恋バナ'],[
          '吸血这件事，荠可以很坦然地谈。可人类要先爱上吸血鬼，才有可能成为她的眷属。光越认真地琢磨怎么喜欢上她，荠就越不知道该往哪儿看。',
          'She can talk about drinking blood without blinking. Becoming her offspring, though, means falling for her first. The more seriously Ko takes that condition, the harder she finds it to meet his eyes.',
          '吸血の話なら平気なのに、眷属を作る条件は相手が自分に恋をすること。コウがどうしたらナズナに恋できるかと真剣に考えるほど、彼女は目のやり場に困ってしまう。'
        ]],
        [6,['对讲机','The radio','無線機'],[
          '光小时候留下的两只对讲机，有一只到了荠手里。对着手腕喊一声，就能知道今晚有没有人陪自己出门。对习惯独来独往的荠来说，这可是个新鲜的约定。',
          'One of Ko’s childhood radios found its way to Nazuna. Now she can speak into her wrist and find out if she has company tonight. For someone used to roaming alone, that is quite a change.',
          'コウが子供の頃に持っていたトランシーバーの片方は、ナズナの手に渡っていた。手首に呼びかければ今夜の遊び相手が返事をくれる。一人で夜を過ごしてきた彼女には、新しい約束だ。'
        ]]
      ],
      source:'https://yofukashi-no-uta.com/'
    },
    kurisu: {
      actor:'kurisu',series:'steins',tone:'#ffc38b',icon:'atom',
      room:['未来道具研究所','Future Gadget Lab','未来ガジェット研究所'], stamp:['世界线','World line','世界線'],
      hint:['在研究所里发送一封模拟 D-Mail。','Send a simulated D-Mail in the lab.','ラボで模擬 D メールを送る。'],
      feature:['summer',2],name:'Kurisu Makise',
      phrase:['如果记忆能回到昨天。','What if a memory could travel back a day?','もし、記憶が昨日に戻れるなら。'],
      original:'牧瀬紅莉栖', reading:'まきせ くりす', role:['脑科学研究员','Neuroscientist','脳科学者'], voice:['今井麻美','Asami Imai','今井麻美'],
      about:[
        '十八岁的牧濑红莉栖已经在美国跳级读完大学，发表过脑科学论文。她刚在秋叶原的讲座上论证了时间机器为什么不可行，转头就遇见一台能把短信送回过去的微波炉。这下，她非要把原理弄清楚不可。',
        'At eighteen, Kurisu has already graduated from university in the US and published research on the brain. In Akihabara she dismantles the case for time travel in a lecture. Then a modified microwave defies her expectations, and she has to find out how.',
        '十八歳でアメリカの大学を飛び級で卒業し、脳科学の論文を発表した牧瀬紅莉栖。秋葉原の講演でタイムマシンの可能性を次々に否定する。ところが、目の前の改造電子レンジが常識を覆すと、どうしてもその場を離れられなくなる。'
      ],
      detail:[['研究所编号','Lab ID','ラボメン番号'],['未来道具研究所 · No.004','Future Gadget Lab · No.004','未来ガジェット研究所 · No.004']],
      ties:[['冈部伦太郎','Rintaro Okabe','岡部倫太郎'],['比屋定真帆','Maho Hiyajo','比屋定真帆']],
      // Each entry pairs an anime still with a different side of the character.
      facets:[
        [2,['倾听','Listening','聞くこと'],[
          '一次次回到过去，有些事只有冈部记得。红莉栖得从头听他讲，重新推理，再想办法。有时他才说了几句话，她已经察觉到他独自撑了很久。',
          'Some memories survive a leap only with Okabe. Kurisu has to hear the story from the beginning and work it all out again. Sometimes a few words are enough for her to hear how long he has been carrying it alone.',
          '過去に戻るたび、岡部しか覚えていない出来事が増える。紅莉栖は一から話を聞き、考え直し、手を打つ。ほんの少し言葉を交わしただけで、彼がずっと一人で耐えてきたことに気づくときもある。'
        ]],
        [1,['实验室','The lab','実験'],[
          '红莉栖最熟悉的是人脑。既然一条短信能回到过去，她想试试把记忆也当成数据送回去。这个听上去最像疯狂科学家的主意，恰好出自实验室里最爱讲证据的人。',
          'The brain is her field. If a message can travel into the past, could a memory make the same trip as data? The wildest idea in the lab comes from the person who insists on evidence.',
          '専門は人の脳。メールを過去に送れるなら、記憶もデータにして送れないか。ラボで一番証拠にこだわる彼女が、いかにもマッドサイエンティストらしい発想にたどり着く。'
        ]],
        [3,['助手','“Assistant”','助手'],[
          '冈部叫她「助手」，她总要纠正一句。两人斗起嘴来谁也不肯让步，有时她还会顺口冒出几句论坛用语。比起被叫错名字，她似乎更怕人发现自己也常逛 @channel。',
          'Every “assistant” earns Okabe a correction. Neither will give ground in an argument, and sometimes a bit of internet slang slips out. The only thing worse than that nickname might be giving away how often she reads @channel.',
          '岡部に「助手」と呼ばれるたびに律儀に訂正する。口論では一歩も引かず、ついネット用語が飛び出すことも。あだ名以上に気になるのは、自分が＠ちゃんねらーだとバレることかもしれない。'
        ]]
      ],
      source:'https://steinsgate.jp/sgflash.html'
    },
    ichigo: {
      actor:'mugetsu',series:'bleach',tone:'#9edfff',icon:'blade',
      room:['斩月','Zangetsu','斬月'],stamp:['刀锋','Blade','刃'],
      hint:['滑过刀光，或轻点切换画面。','Drag the blade or switch the picture.','刀光を動かすか、絵を切り替える。'],
      feature:['ichigo',2],name:'Ichigo Kurosaki',
      phrase:['月光落在刀刃上。','Moonlight on the edge of a blade.','刃に宿る月の光。'],
      original:'黒崎一護', reading:'くろさき いちご', role:['高中生 · 死神代理','Student · Substitute Soul Reaper','高校生 · 死神代行'], voice:['森田成一','Masakazu Morita','森田成一'],
      about:[
        '黑崎一护在空座町的黑崎诊所长大，有两个妹妹，从小就看得见幽灵。天生的橘发和总皱着的眉头让他没少被人找麻烦。第一次见到朽木露琪亚的那晚，为了救家人，他接过了死神的力量。',
        'Ichigo grew up with his two younger sisters at the Kurosaki Clinic in Karakura Town. He has seen spirits since childhood. His orange hair and permanent scowl tend to attract trouble. The night he meets Rukia, he accepts her Soul Reaper powers to save his family.',
        '空座町の黒崎医院で二人の妹と育った黒崎一護。幼い頃から幽霊が見える。地毛のオレンジ色と眉間のしわのせいで、よく絡まれる。朽木ルキアと出会った夜、家族を救うために死神の力を受け取った。'
      ],
      detail:[['斩魄刀','Zanpakutō','斬魄刀'],['斩月 · 天锁斩月','Zangetsu · Tensa Zangetsu','斬月 · 天鎖斬月']],
      ties:[['朽木露琪亚','Rukia Kuchiki','朽木ルキア'],['石田雨龙','Uryu Ishida','石田雨竜']],
      // Each entry pairs an anime still with a different side of the character.
      facets:[
        [7,['护在身前','Protection','護ること'],[
          '还没握过斩魄刀的时候，一护就会为了路边一束被踢倒的祭花跟人动手。别人眼里那里空无一人，他却看得到一直守在花旁边的小女孩。',
          'Long before he held a Zanpakutō, Ichigo got into a fight over flowers knocked down at a roadside memorial. To everyone else the street was empty. He could see the little girl standing beside them.',
          '斬魄刀を握る前から、道端に供えられた花を蹴倒した相手に食ってかかる一護。誰もいないように見えるその場所で、彼には花のそばに立つ少女が見えていた。'
        ]],
        [4,['雨天','Rain','雨の日'],[
          '九岁那年的雨天，一护失去了母亲真咲。每到她的忌日，全家都会一起去扫墓。那个平时能跟老爸打得鸡飞狗跳的少年，有些自责却一直没能说出口。',
          'Ichigo was nine when he lost his mother, Masaki, on a rainy day. The family visits her grave every year. He can trade blows with his dad before breakfast, yet struggles to put the guilt he carries into words.',
          '九歳の雨の日に母・真咲を亡くした一護。毎年、命日には家族で墓参りをする。朝から父親と大げんかできる少年にも、口にできないまま抱えてきた自責の念がある。'
        ]],
        [5,['刀的名字','A name','刀の名'],[
          '他起初连自己的刀叫什么都听不清。后来，每当一护想把斩月的力量再借来一点，就得回到自己的内心，听一听那里的声音。最让他害怕的那个声音，也得听。',
          'At first he can barely hear his sword’s name. Each time he needs more of Zangetsu’s strength, he has to go back into his inner world and listen. Even to the voice that frightens him most.',
          '初めは自分の刀の名すら聞き取れなかった。斬月の力をもっと借りたいと思うたび、一護は自分の内側に戻り、そこに響く声に耳を傾ける。一番恐ろしいと感じてきた声にも。'
        ]]
      ],
      source:'https://bleach-anime.com/character/'
    },
    cc: {
      actor:'cc',series:'geass',tone:'#cced91',icon:'seal',
      room:['共犯契约','A pact between two','共犯の契約'],stamp:['契约','Pact','契約'],
      hint:['选择一段记忆，用它签下契约。','Choose a memory to seal the pact.','記憶を選んで契約を結ぶ。'],
      feature:['cc',2],name:'C.C.',
      phrase:['在所有名字之外，留下一片蓝天。','Beyond all the names, a patch of blue.','名前の向こうに残る青空。'],
      original:'シーツー', reading:'シーツー', role:['不老不死的少女','Immortal girl','不老不死の少女'], voice:['尤加奈','Yukana','ゆかな'],
      about:[
        'C.C. 在新宿的混乱中与鲁路修缔结契约，给了他能让人绝对服从的 Geass。她知道面具后面的 Zero 是谁，敢在他最得意的时候泼冷水。至于自己活了多久、真正叫什么，她很少主动说起。',
        'Amid the chaos in Shinjuku, C.C. makes a pact with Lelouch and grants him a Geass that compels obedience. She knows who wears Zero’s mask and never hesitates to puncture his pride. She says much less about her age or the name she once went by.',
        '新宿の混乱の中でルルーシュと契約を交わし、絶対遵守のギアスを授けた C.C.。ゼロの仮面の下の顔を知り、彼が得意になっている時ほど遠慮なく水を差す。自分の本当の名や、生きてきた年月はほとんど語らない。'
      ],
      detail:[['心头好','Favorites','お気に入り'],['披萨 · 芝士君玩偶','Pizza · Cheese-kun plush','ピザ · チーズくんのぬいぐるみ']],
      ties:[['鲁路修','Lelouch','ルルーシュ'],['娜娜莉','Nunnally','ナナリー']],
      // Each entry pairs an anime still with a different side of the character.
      facets:[
        [2,['披萨','Pizza','ピザ'],[
          '住进鲁路修的房间以后，C.C. 叫起外卖来一点也不客气。平常连自己的来历都懒得解释，为了攒够积分换一只芝士君，她倒是很有耐心。',
          'Once she moves into Lelouch’s room, C.C. has no qualms about ordering in. She has little patience for questions about her past, but plenty for collecting enough points to get a Cheese-kun plush.',
          'ルルーシュの部屋に住みつくと、遠慮なく宅配ピザを頼む C.C.。自分の素性を説明するのは面倒がるのに、チーズくんのためならこつこつポイントを貯める。'
        ]],
        [3,['契约','The pact','契約'],[
          '缔结契约时，她提醒鲁路修，得到这种力量的人会变得孤独。她说得那么笃定。等到她额前的印记亮起，才让人想到，这句话里也有她自己的漫长岁月。',
          'When they make the pact, she warns Lelouch that this power brings loneliness. She sounds so certain. When the mark on her forehead glows, it is easy to hear her own long history in that warning.',
          '契約の時、力を手にすれば孤独になるとルルーシュに告げる。その声に迷いはない。額の紋章が光る時、あの言葉の中に彼女自身が生きた長い年月も聞こえてくる。'
        ]],
        [5,['名字','Her name','名前'],[
          '在雪地里，鲁路修偶然听见了她的真名。C.C. 让他再叫一次。对一个总用两个字母介绍自己的人来说，想再听一遍别人叫自己的名字，已经是很少见的坦率。',
          'In the snow, Lelouch happens to hear her real name. C.C. asks him to say it again. For someone who offers the world just two letters, wanting to hear her name one more time is a rare moment of candor.',
          '雪の中でルルーシュは偶然、彼女の本当の名を耳にする。もう一度呼んでほしいと頼む C.C.。いつも二文字しか名乗らない彼女が、珍しく素直に願いを口にする。'
        ]]
      ],
      source:'https://geass.jp/R-geass/character.php'
    }
  },
  films: {
    nazuna: {
      owner:'nazuna',time:'01:07',version:'bilingual',title:['夜里见·七草荠','See You After Dark','また、夜に。'],
      note:['从路灯的暖黄走到片尾的星空，中间用一个仰头的动作换了夜色。','The light shifts from amber streetlamps to stars as Nazuna tips her head back.','街灯の琥珀色から星空へ。ナズナが顔を上げる動きで夜の色が変わる。'],
      points:[[17.083,'路灯下挥手','Under the streetlight','街灯の下'],[41.167,'仰头看夜空','Looking into the night','夜空を見上げて'],[65.25,'夜色片尾','The sky at the end','夜の終幕']]
    },
    reply: {
      owner:'nazuna',time:'02:04',title:['收到请回答·七草荠','Please Respond','聞こえたら、応えて'],
      note:['精修版沿着对讲机的信号，从一个人的特写切到两个人飞过夜城的远景。','The final cut follows a radio signal from a close-up to a wide shot of two people above the city.','トランシーバーの信号を辿り、一人のアップから夜の街を飛ぶ二人のロングショットへ。'],
      points:[[13.125,'抬起手腕','Wrist radio','手首を上げて'],[86.083,'回应','The reply','返事'],[106.958,'飞过夜城','Over the rooftops','夜の街の上で']]
    },
    summer: {
      owner:'kurisu',time:'01:31',version:'loop-sfx',title:['在你消失的夏天','The Summer You Disappeared','君が消えた夏'],
      note:['回环声效版把闭眼留给片尾。接回开头，世界线的数字又落在睁开的眼睛里。','The loop closes on a smile. When the edit starts again, another world line appears in an open eye.','ループ音響版の最後は目を閉じる瞬間。冒頭に戻ると、開いた瞳に世界線の数字が浮かぶ。'],
      points:[[1.5,'瞳孔里的数字','A number in the iris','瞳の数字'],[82.833,'白光中的侧脸','In the white light','白い光の中で'],[89.58,'闭眼微笑','A smile with eyes closed','目を閉じて微笑む']]
    },
    ichigo:{
      owner:'ichigo',time:'01:39',title:['chAngE','chAngE','chAngE'],
      note:['月牙先出现在天上，随后落在刀锋上。隔着一分钟的两个弧线，接住了同一个动作。','First a crescent in the sky, then a glint on the blade. An arc ties two shots a minute apart together.','空の三日月から刀の光へ。一分離れた二つのカットを同じ弧で結ぶ。'],
      points:[[25.5,'月牙','Crescent','三日月'],[50.133,'火光中的眼神','Eyes in the firelight','炎の中の眼差し'],[92.567,'花瓣间挥刀','A blade among petals','花びらの中の一閃']]
    },
    cc:{
      owner:'cc',time:'01:38',title:['共犯','Accomplices','共犯'],
      note:['蓝天结尾版。风吹起长发，门前的重逢过后，最后一秒停在她抬头的侧脸。','The blue-sky cut opens on windswept hair. After the reunion, the edit lingers on her upturned face.','青空エンディング。風になびく髪、扉の前での再会、最後の一秒は空を見上げる横顔。'],
      points:[[6.5,'风中回眸','A glance in the wind','風の中で'],[74.167,'门前重逢','At the door','扉の前で'],[97.25,'仰望蓝天','Under blue skies','青空を見上げて']]
    }
  }
};
