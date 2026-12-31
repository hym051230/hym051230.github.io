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
      about:['自由自在的吸血鬼。她带睡不着的光认识了另一座城市，却偏偏一聊恋爱就脸红。','A free-spirited vampire who shows a sleepless Ko another side of the city. Bring up romance and she blushes.','自由気ままな吸血鬼。眠れないコウに夜の街を教える一方、恋の話になるとすぐ照れる。'],
      ties:[
        [['夜守光','Ko Yamori','夜守コウ'],['与她一起夜游，想成为吸血鬼。','Her companion on late walks wants to become a vampire.','一緒に夜を歩き、吸血鬼になることを願う少年。']],
        [['莺馅子','Anko Uguisu','鶯餡子'],['追查吸血鬼的侦探，和她的过去有交集。','A detective whose hunt for vampires intersects with her past.','ナズナの過去に繋がる、吸血鬼を追う探偵。']]
      ], source:'https://yofukashi-no-uta.com/'
    },
    kurisu: {
      actor:'kurisu',series:'steins',tone:'#ffc38b',icon:'atom',
      room:['未来道具研究所','Future Gadget Lab','未来ガジェット研究所'], stamp:['世界线','World line','世界線'],
      hint:['在研究所里发送一封模拟 D-Mail。','Send a simulated D-Mail in the lab.','ラボで模擬 D メールを送る。'],
      feature:['summer',2],name:'Kurisu Makise',
      phrase:['如果记忆能回到昨天。','What if a memory could travel back a day?','もし、記憶が昨日に戻れるなら。'],
      about:['研究大脑与记忆的科学家，未来道具研究所的 004 号成员。她把一道关于时间的假设，变成了能反复验证的实验。','A neuroscientist studying memory and member 004 of the Future Gadget Lab. She turns a question about time into a repeatable experiment.','記憶を研究する脳科学者で、未来ガジェット研究所のラボメン No.004。時間についての仮説を実験へと導く。'],
      ties:[
        [['冈部伦太郎','Rintaro Okabe','岡部倫太郎'],['总叫她「助手」的实验搭档。两人一起面对时间跳跃的后果。','Her lab partner calls her his assistant. Together they face the consequences of time leaps.','彼女を助手と呼ぶ実験仲間。共にタイムリープの結果と向き合う。']],
        [['比屋定真帆','Maho Hiyajo','比屋定真帆'],['美国脑科学研究所的前辈。','Her senior colleague at the neuroscience institute in the US.','アメリカの脳科学研究所での先輩。'],'https://steinsgate.jp/altair/character/']
      ],source:'https://steinsgate.jp/phenogram/story/makise.html'
    },
    ichigo: {
      actor:'mugetsu',series:'bleach',tone:'#9edfff',icon:'blade',
      room:['斩月','Zangetsu','斬月'],stamp:['刀锋','Blade','刃'],
      hint:['滑过刀光，或轻点切换画面。','Drag the blade or switch the picture.','刀光を動かすか、絵を切り替える。'],
      feature:['ichigo',2],name:'Ichigo Kurosaki',
      phrase:['月光落在刀刃上。','Moonlight on the edge of a blade.','刃に宿る月の光。'],
      about:['能看见幽灵的高中生。遇见朽木露琪亚后，他成为死神代理，手里的斩魄刀名为斩月。','A high school student who can see spirits. After meeting Rukia, he becomes a Substitute Soul Reaper and wields Zangetsu.','幽霊が見える高校生。朽木ルキアと出会い、死神代行として斬魄刀「斬月」を手にする。'],
      ties:[
        [['朽木露琪亚','Rukia Kuchiki','朽木ルキア'],['一场意外的相遇，让一护第一次获得死神之力。','A chance encounter with her gives Ichigo his first Soul Reaper powers.','偶然の出会いをきっかけに一護に死神の力を与えた。']],
        [['石田雨龙','Uryu Ishida','石田雨竜'],['同班同学，也是与死神立场不同的灭却师。','A classmate and a Quincy, with a different view of the Soul Reapers.','一護の同級生で、死神とは立場の異なる滅却師。']]
      ],source:'https://bleach-anime.com/character/'
    },
    cc: {
      actor:'cc',series:'geass',tone:'#cced91',icon:'seal',
      room:['共犯契约','A pact between two','共犯の契約'],stamp:['契约','Pact','契約'],
      hint:['选择一段记忆，用它签下契约。','Choose a memory to seal the pact.','記憶を選んで契約を結ぶ。'],
      feature:['cc',2],name:'C.C.',
      phrase:['在所有名字之外，留下一片蓝天。','Beyond all the names, a patch of blue.','名前の向こうに残る青空。'],
      about:['把 Geass 交给鲁路修的不老不死的少女。契约把两人的命运连在了一起。','An immortal girl who gives Lelouch the power of Geass. A contract binds their fates together.','ルルーシュにギアスを与えた不老不死の少女。契約が二人の運命を結ぶ。'],
      ties:[
        [['鲁路修','Lelouch','ルルーシュ'],['与她缔结契约，也是一路同行的共犯。','Her partner in the contract and her accomplice.','契約を交わし、共に歩む共犯者。']],
        [['娜娜莉','Nunnally','ナナリー'],['鲁路修的妹妹，也是他决心改变世界的原因。','Lelouch’s younger sister, whose future inspires him to change the world.','ルルーシュが世界を変えようとするきっかけになった妹。']]
      ],source:'https://geass.jp/R-geass/character.php'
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
