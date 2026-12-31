// Still Awake? · Anime series in release order, grouped by cover
const picks = [
  {"key":"night","zh":"彻夜之歌","en":"Call of the Night","ja":"よふかしのうた","year":2022,"file":"356774.jpg",
    "entries": [
      {"zh":"彻夜之歌 第一季","en":"Call of the Night · Season 1","ja":"よふかしのうた 第1期","year":2022,"kind":"tv","link":"https://bgm.tv/subject/356774","file":"356774.jpg"},
      {"zh":"彻夜之歌 第二季","en":"Call of the Night Season 2","ja":"よふかしのうた Season 2","year":2025,"kind":"tv","link":"https://bgm.tv/subject/484623","file":"night-02.jpg"}
    ]
  },
  {"key":"steins","zh":"命运石之门","en":"STEINS;GATE","ja":"STEINS;GATE","year":2011,"file":"10380.jpg",
    "entries": [
      {"zh":"命运石之门 第一季","en":"Steins;Gate · Season 1","ja":"STEINS;GATE 第1期","year":2011,"kind":"tv","link":"https://bgm.tv/subject/10380","file":"10380.jpg"},
      {"zh":"命运石之门 第25话 · 横行跋扈的离家漫游癖","en":"Steins;Gate 25 · Egoistic Poriomania","ja":"STEINS;GATE 第25話 横行跋扈のポリオマニア","year":2012,"kind":"ova","link":"https://www.nitroplus.co.jp/news/2012/2834.php","file":"steins-02.jpg"},
      {"zh":"命运石之门 负荷领域的既视感","en":"Steins;Gate the Movie · Load Region of Déjà Vu","ja":"劇場版 STEINS;GATE 負荷領域のデジャヴ","year":2013,"kind":"film","link":"https://bgm.tv/subject/23119","file":"steins-03.jpg"},
      {"zh":"命运石之门 第23话β · 境界面上的缺失之环","en":"Steins;Gate 23β · Divide by Zero","ja":"STEINS;GATE 第23話β 境界面上のミッシングリンク","year":2015,"kind":"special","link":"https://www.nitroplus.co.jp/news/2017/7852.php","file":"steins-04.jpg"},
      {"zh":"命运石之门 0","en":"Steins;Gate 0","ja":"シュタインズ・ゲート ゼロ","year":2018,"kind":"tv","link":"https://bgm.tv/subject/129807","file":"steins-05.jpg"},
      {"zh":"命运石之门 0 · 结晶多形的情人节","en":"Steins;Gate 0 · Bittersweet Intermedio","ja":"シュタインズ・ゲート ゼロ 結晶多形のヴァレンティヌス","year":2018,"kind":"ova","link":"https://steinsgate0-anime.com/product/bd_dvd/","file":"steins-06.png"}
    ]
  },
  {"key":"bleach","zh":"死神","en":"BLEACH","ja":"BLEACH","year":2004,"file":"1600.jpg",
    "entries": [
      {"zh":"死神","en":"BLEACH","ja":"BLEACH","year":2004,"kind":"tv","link":"https://bgm.tv/subject/1600","file":"1600.jpg"},
      {"zh":"无人的回忆","en":"Memories of Nobody","ja":"MEMORIES OF NOBODY","year":2006,"kind":"film","link":"https://bgm.tv/subject/1925","file":"bleach-1925.jpg"},
      {"zh":"钻石星尘的反叛 · 另一个冰轮丸","en":"The DiamondDust Rebellion","ja":"The DiamondDust Rebellion もう一つの氷輪丸","year":2007,"kind":"film","link":"https://bgm.tv/subject/1924","file":"bleach-1924.jpg"},
      {"zh":"消逝于黑暗中 · 呼唤着你的名字","en":"Fade to Black","ja":"Fade to Black 君の名を呼ぶ","year":2008,"kind":"film","link":"https://bgm.tv/subject/2875","file":"bleach-2875.jpg"},
      {"zh":"地狱篇","en":"Hell Verse","ja":"地獄篇","year":2010,"kind":"film","link":"https://bgm.tv/subject/18480","file":"bleach-18480.jpg"},
      {"zh":"千年血战篇","en":"Thousand-Year Blood War","ja":"千年血戦篇","year":2022,"kind":"tv","link":"https://bgm.tv/subject/302286","file":"bleach-302286.jpg"},
      {"zh":"千年血战篇 · 诀别谭","en":"Thousand-Year Blood War · The Separation","ja":"千年血戦篇 訣別譚","year":2023,"kind":"tv","link":"https://bgm.tv/subject/412916","file":"bleach-412916.jpg"},
      {"zh":"千年血战篇 · 相克谭","en":"Thousand-Year Blood War · The Conflict","ja":"千年血戦篇 相剋譚","year":2024,"kind":"tv","link":"https://bgm.tv/subject/457326","file":"bleach-457326.jpg"},
      {"zh":"千年血战篇 · 祸进谭","en":"Thousand-Year Blood War · The Calamity","ja":"千年血戦篇 禍進譚","year":2026,"kind":"tv","link":"https://bgm.tv/subject/530725","file":"bleach-530725.jpg"},
      {"zh":"雨中的回忆","en":"Memories in the Rain","ja":"Memories in the Rain","year":2004,"kind":"ova","link":"https://bgm.tv/subject/133679","file":"bleach-133679.jpg"},
      {"zh":"被封印的狂乱之剑","en":"The Sealed Sword Frenzy","ja":"The Sealed Sword Frenzy","year":2005,"kind":"ova","link":"https://bgm.tv/subject/133680","file":"bleach-133680.jpg"},
      {"zh":"护廷十三屋台大作战！","en":"KaraBuri! The Gotei 13 Food Stall Battle","ja":"カラブリ！護廷十三屋台大作戦！","year":2009,"kind":"special","link":"https://bgm.tv/subject/460147","file":"bleach-460147.jpg"}
    ]
  },
  {"key":"geass","zh":"Code Geass 反叛的鲁路修","en":"Code Geass: Lelouch of the Rebellion","ja":"コードギアス 反逆のルルーシュ","year":2006,"file":"793.jpg",
    "entries": [
      {"zh":"Code Geass 反叛的鲁路修 第一季","en":"Code Geass: Lelouch of the Rebellion · Season 1","ja":"コードギアス 反逆のルルーシュ 第1期","year":2006,"kind":"tv","link":"https://bgm.tv/subject/793","file":"793.jpg"},
      {"zh":"假面的轨迹、假面的真相","en":"The Mask’s Path & The Truth Behind the Mask","ja":"仮面の軌跡・仮面の真実","year":2006,"kind":"recap","link":"https://geass.jp/product/blue-ray/","file":"geass-21.png","alignLeft":true},
      {"zh":"反叛的鲁路修 特典短篇","en":"Lelouch of the Rebellion: Picture Dramas","ja":"反逆のルルーシュ ピクチャードラマ","year":2007,"kind":"special","link":"https://geass.jp/first/dvd_01.html","file":"geass-22.png","alignLeft":true},
      {"zh":"反叛的鲁路修 暗黑的背叛","en":"Lelouch of the Rebellion: Black Rebellion","ja":"反逆のルルーシュ SPECIAL EDITION BLACK REBELLION","year":2008,"kind":"recap","link":"https://bgm.tv/subject/99926","file":"geass-02.jpg"},
      {"zh":"反叛的鲁路修 R2","en":"Lelouch of the Rebellion R2","ja":"反逆のルルーシュ R2","year":2008,"kind":"tv","link":"https://bgm.tv/subject/8","file":"geass-03.jpg"},
      {"zh":"反叛的鲁路修 R2 特典短篇","en":"Lelouch of the Rebellion R2: Picture Dramas","ja":"反逆のルルーシュ R2 イラストドラマ","year":2008,"kind":"special","link":"https://geass.jp/r2/dvd_01r2.html","file":"geass-23.png","alignLeft":true},
      {"zh":"反叛的鲁路修 R2 零之镇魂曲","en":"Lelouch of the Rebellion R2: Zero Requiem","ja":"反逆のルルーシュ R2 SPECIAL EDITION ZERO REQUIEM","year":2009,"kind":"recap","link":"https://bgm.tv/subject/99952","file":"geass-04.jpg"},
      {"zh":"奇迹的生日 特典短篇","en":"Miraculous Birthday: Picture Drama","ja":"キセキの誕生日 ピクチャードラマ","year":2010,"kind":"special","link":"https://geass.jp/r2/dvd_kiseki.html","file":"geass-24.gif"},
      {"zh":"娜娜莉梦游仙境","en":"Nunnally in Wonderland","ja":"ナナリー in ワンダーランド","year":2012,"kind":"ova","link":"https://bgm.tv/subject/35866","file":"geass-05.jpg"},
      {"zh":"亡国的阿基德 第一章 翼龙降临","en":"Akito the Exiled 1: The Wyvern Arrives","ja":"亡国のアキト 第1章 翼竜は舞い降りた","year":2012,"kind":"film","link":"https://bgm.tv/subject/24593","file":"geass-06.jpg"},
      {"zh":"亡国的阿基德 第二章 翼龙折翅","en":"Akito the Exiled 2: The Wyvern Divided","ja":"亡国のアキト 第2章 引き裂かれし翼竜","year":2013,"kind":"film","link":"https://bgm.tv/subject/63130","file":"geass-07.jpg"},
      {"zh":"亡国的阿基德 第三章 辉芒陨落","en":"Akito the Exiled 3: The Brightness Falls","ja":"亡国のアキト 第3章 輝くもの天より堕つ","year":2015,"kind":"film","link":"https://bgm.tv/subject/86773","file":"geass-08.jpg"},
      {"zh":"亡国的阿基德 第四章 憎恨记忆","en":"Akito the Exiled 4: Memories of Hatred","ja":"亡国のアキト 第4章 憎しみの記憶から","year":2015,"kind":"film","link":"https://bgm.tv/subject/113887","file":"geass-09.jpg"},
      {"zh":"亡国的阿基德 最终章 致我所爱","en":"Akito the Exiled 5: To Beloved Ones","ja":"亡国のアキト 最終章 愛シキモノタチヘ","year":2016,"kind":"film","link":"https://bgm.tv/subject/132580","file":"geass-10.jpg"},
      {"zh":"奇迹的周年纪念 特典短篇","en":"Miraculous Anniversary: Picture Drama","ja":"キセキのアニバーサリー ピクチャードラマ","year":2017,"kind":"special","link":"https://geass.jp/product/blue-ray/","file":"geass-25.png","alignLeft":true},
      {"zh":"反叛的鲁路修 Ⅰ 兴道","en":"Lelouch of the Rebellion I: Initiation","ja":"反逆のルルーシュ Ⅰ 興道","year":2017,"kind":"recap","link":"https://bgm.tv/subject/199229","file":"geass-11.jpg","group":"main"},
      {"zh":"反叛的鲁路修 Ⅱ 叛道","en":"Lelouch of the Rebellion II: Transgression","ja":"反逆のルルーシュ Ⅱ 叛道","year":2018,"kind":"recap","link":"https://bgm.tv/subject/199230","file":"geass-12.jpg","group":"main"},
      {"zh":"反叛的鲁路修 Ⅲ 皇道","en":"Lelouch of the Rebellion III: Glorification","ja":"反逆のルルーシュ Ⅲ 皇道","year":2018,"kind":"recap","link":"https://bgm.tv/subject/199231","file":"geass-13.jpg","group":"main"},
      {"zh":"复活的鲁路修","en":"Lelouch of the Re;surrection","ja":"復活のルルーシュ","year":2019,"kind":"film","link":"https://bgm.tv/subject/199228","file":"geass-14.jpg"},
      {"zh":"复活的鲁路修 深海的碎片","en":"Re;surrection: Fragments of the Deep Sea","ja":"復活のルルーシュ Re;f 103.00 深海のカケラ","year":2019,"kind":"special","link":"https://geass.jp/R-geass/blu-ray.php","file":"geass-26.png"},
      {"zh":"夺还的罗赛 第一幕","en":"Rozé of the Recapture: Act 1","ja":"奪還のロゼ 第1幕","year":2024,"kind":"film","link":"https://bgm.tv/subject/321469","file":"geass-15.jpg"},
      {"zh":"夺还的罗赛 第二幕","en":"Rozé of the Recapture: Act 2","ja":"奪還のロゼ 第2幕","year":2024,"kind":"film","link":"https://bgm.tv/subject/470832","file":"geass-16.jpg"},
      {"zh":"夺还的罗赛 第三幕","en":"Rozé of the Recapture: Act 3","ja":"奪還のロゼ 第3幕","year":2024,"kind":"film","link":"https://bgm.tv/subject/470833","file":"geass-17.jpg"},
      {"zh":"夺还的罗赛 最终幕","en":"Rozé of the Recapture: Final Act","ja":"奪還のロゼ 最終幕","year":2024,"kind":"film","link":"https://bgm.tv/subject/470834","file":"geass-18.jpg"},
      {"zh":"夺还的罗赛 全12集版","en":"Rozé of the Recapture: 12-Episode Edition","ja":"奪還のロゼ 全12話版","year":2024,"kind":"tv","link":"https://bgm.tv/subject/500557","file":"geass-19.jpg"},
      {"zh":"逐星的阿斯帕尔 Ⅰ–Ⅳ","en":"Star Chaser Aspal I–IV","ja":"星追いのアスパル Ⅰ–Ⅳ","year":2027,"kind":"next","link":"https://geass.jp/aspal/","file":"geass-20.jpg"}
    ]
  },
  {"key":"kon","zh":"轻音少女","en":"K-ON!","ja":"けいおん！","year":2009,"file":"kon-01.jpg",
    "entries": [
      {"zh":"轻音少女 第一季","en":"K-ON! · Season 1","ja":"けいおん！ 第1期","year":2009,"kind":"tv","link":"https://bgm.tv/subject/1424","file":"kon-01.jpg"},
      {"zh":"里轻音！","en":"Ura-On!","ja":"うらおん!","year":2009,"kind":"spin","link":"https://bgm.tv/subject/31525","file":"kon-02.jpg"},
      {"zh":"轻音少女 番外篇 Live House！","en":"K-ON! Live House!","ja":"けいおん！番外編「ライブハウス！」","year":2010,"kind":"ova","link":"https://www.tbs.co.jp/tbs-ch/item/a0198/","file":"kon-03.jpg","wide":true},
      {"zh":"轻音少女 第二季","en":"K-ON!!","ja":"けいおん！！","year":2010,"kind":"tv","link":"https://bgm.tv/subject/3774","file":"kon-04.jpg"},
      {"zh":"里轻音！！","en":"Ura-On!!","ja":"うらおん!!","year":2010,"kind":"spin","link":"https://bgm.tv/subject/31531","file":"kon-05.jpg"},
      {"zh":"轻音少女 第二季 番外篇 计划！","en":"K-ON!! Plan!","ja":"けいおん！！番外編「計画！」","year":2011,"kind":"ova","link":"https://www.tbs.co.jp/tbs-ch/item/a0090/","file":"kon-06.jpg","wide":true},
      {"zh":"轻音少女 剧场版","en":"K-ON! The Movie","ja":"映画けいおん！","year":2011,"kind":"film","link":"https://bgm.tv/subject/12426","file":"kon-07.jpg"}
    ]
  },
  {"key":"frieren","zh":"葬送的芙莉莲","en":"Frieren: Beyond Journey’s End","ja":"葬送のフリーレン","year":2023,"file":"400602.jpg",
    "entries": [
      {"zh":"葬送的芙莉莲 第一季","en":"Frieren: Beyond Journey’s End · Season 1","ja":"葬送のフリーレン 第1期","year":2023,"kind":"tv","link":"https://bgm.tv/subject/400602","file":"400602.jpg"},
      {"zh":"葬送的芙莉莲 ～●●的魔法～","en":"Frieren · The Magic of ●●","ja":"葬送のフリーレン ～●●の魔法～","year":2023,"kind":"spin","link":"https://bgm.tv/subject/459283","file":"frieren-02.jpg","wide":true},
      {"zh":"葬送的芙莉莲 ～●●的魔法～ 第二季","en":"Frieren · The Magic of ●● Season 2","ja":"葬送のフリーレン ～●●の魔法～ 第2期","year":2025,"kind":"spin","link":"https://bgm.tv/subject/549563","file":"frieren-03.jpg","wide":true},
      {"zh":"葬送的芙莉莲 第二季","en":"Frieren: Beyond Journey’s End Season 2","ja":"葬送のフリーレン 第2期","year":2026,"kind":"tv","link":"https://bgm.tv/subject/515759","file":"frieren-04.jpg"},
      {"zh":"葬送的芙莉莲 第三季 黄金乡篇","en":"Frieren Season 3 · Golden Land Arc","ja":"葬送のフリーレン 第3期【黄金郷編】","year":2027,"kind":"next","link":"https://bgm.tv/subject/638133","file":"frieren-05.jpg"}
    ]
  },
  {"key":"eupho","zh":"吹响吧！上低音号","en":"Sound! Euphonium","ja":"響け！ユーフォニアム","year":2015,"file":"eupho-01.jpg",
    "entries": [
      {"zh":"吹响吧！上低音号 第一季","en":"Sound! Euphonium · Season 1","ja":"響け！ユーフォニアム 第1期","year":2015,"kind":"tv","link":"https://bgm.tv/subject/115908","file":"eupho-01.jpg"},
      {"zh":"吹响吧！上低音号 番外篇 奔跑吧，最中","en":"Sound! Euphonium: Ready, Set, Monaka","ja":"響け！ユーフォニアム 番外編「かけだすモナカ」","year":2015,"kind":"ova","link":"https://tv.anime-eupho.com/sp/story/ex/","file":"eupho-02.jpg"},
      {"zh":"剧场版 吹响吧！上低音号～欢迎来到北宇治高中吹奏乐部～","en":"Sound! Euphonium The Movie – Welcome to the Kitauji High School Concert Band","ja":"劇場版 響け！ユーフォニアム～北宇治高校吹奏楽部へようこそ～","year":2016,"kind":"recap","link":"https://bgm.tv/subject/152092","file":"eupho-03.jpg"},
      {"zh":"吹响吧！上低音号 第二季","en":"Sound! Euphonium 2","ja":"響け！ユーフォニアム2","year":2016,"kind":"tv","link":"https://bgm.tv/subject/152091","file":"eupho-04.jpg"},
      {"zh":"剧场版 吹响吧！上低音号～想要传达的旋律～","en":"Sound! Euphonium The Movie – May the Melody Reach You!","ja":"劇場版 響け！ユーフォニアム～届けたいメロディ～","year":2017,"kind":"recap","link":"https://bgm.tv/subject/211089","file":"eupho-05.jpg"},
      {"zh":"莉兹与青鸟","en":"Liz and the Blue Bird","ja":"リズと青い鳥","year":2018,"kind":"film","link":"https://bgm.tv/subject/216371","file":"eupho-06.jpg"},
      {"zh":"剧场版 吹响吧！上低音号～誓言的终章～","en":"Sound! Euphonium The Movie – Our Promise: A Brand New Day","ja":"劇場版 響け！ユーフォニアム～誓いのフィナーレ～","year":2019,"kind":"film","link":"https://bgm.tv/subject/216372","file":"eupho-07.jpg"},
      {"zh":"特别篇 吹响吧！上低音号～合奏比赛～","en":"Sound! Euphonium: Special Feature – Ensemble Contest","ja":"特別編 響け！ユーフォニアム～アンサンブルコンテスト～","year":2023,"kind":"special","link":"https://bgm.tv/subject/386195","file":"eupho-08.jpg"},
      {"zh":"吹响吧！上低音号 第三季","en":"Sound! Euphonium 3","ja":"響け！ユーフォニアム3","year":2024,"kind":"tv","link":"https://bgm.tv/subject/283643","file":"eupho-09.jpg"},
      {"zh":"最终乐章 吹响吧！上低音号 前篇","en":"Sound! Euphonium, The Final Movie Part 1","ja":"最終楽章 響け！ユーフォニアム 前編","year":2026,"kind":"film","link":"https://bgm.tv/subject/544816","file":"eupho-10.jpg"},
      {"zh":"最终乐章 吹响吧！上低音号 后篇","en":"Sound! Euphonium, The Final Movie Part 2","ja":"最終楽章 響け！ユーフォニアム 後編","year":2026,"kind":"film","link":"https://bgm.tv/subject/563041","file":"eupho-11.jpg"}
    ]
  },
  {"key":"jojo","zh":"JOJO的奇妙冒险 星尘斗士","en":"JoJo’s Bizarre Adventure: Stardust Crusaders","ja":"ジョジョの奇妙な冒険 スターダストクルセイダース","year":2014,"file":"jojo-04.jpg","seriesName":{"zh":"JOJO的奇妙冒险","en":"JoJo’s Bizarre Adventure","ja":"ジョジョの奇妙な冒険"},
    "entries": [
      {"zh":"幻影之血","en":"Phantom Blood","ja":"ファントムブラッド","year":2012,"kind":"tv","link":"https://bgm.tv/subject/43558","file":"jojo-01.jpg"},
      {"zh":"战斗潮流","en":"Battle Tendency","ja":"戦闘潮流","year":2012,"kind":"tv","link":"https://jojo-portal.com/anime/pb-bt/bddvd/02/","file":"jojo-02.jpg"},
      {"zh":"幻影之血与战斗潮流 总集篇","en":"Phantom Blood & Battle Tendency Recap","ja":"ジョジョの奇妙な冒険 総集編","year":2014,"kind":"recap","link":"https://bgm.tv/subject/99859","file":"jojo-03.jpg"},
      {"zh":"星尘斗士","en":"Stardust Crusaders","ja":"スターダストクルセイダース","year":2014,"kind":"tv","link":"https://bgm.tv/subject/85631","file":"jojo-04.jpg"},
      {"zh":"星尘斗士 埃及篇","en":"Stardust Crusaders: Battle in Egypt","ja":"スターダストクルセイダース エジプト編","year":2015,"kind":"tv","link":"https://bgm.tv/subject/113292","file":"jojo-05.jpg"},
      {"zh":"不灭钻石","en":"Diamond Is Unbreakable","ja":"ダイヤモンドは砕けない","year":2016,"kind":"tv","link":"https://bgm.tv/subject/150490","file":"jojo-06.jpg"},
      {"zh":"岸边露伴一动不动 富豪村","en":"Thus Spoke Kishibe Rohan: Millionaire Village","ja":"岸辺露伴は動かない 富豪村","year":2017,"kind":"ova","link":"https://jojo-portal.com/anime/rohan/story/","file":"jojo-07.jpg"},
      {"zh":"岸边露伴一动不动 六壁坂","en":"Thus Spoke Kishibe Rohan: Mutsu-kabe Hill","ja":"岸辺露伴は動かない 六壁坂","year":2018,"kind":"ova","link":"https://bgm.tv/subject/237852","file":"jojo-08.jpg"},
      {"zh":"黄金之风","en":"Golden Wind","ja":"黄金の風","year":2018,"kind":"tv","link":"https://bgm.tv/subject/235128","file":"jojo-09.jpg"},
      {"zh":"黄金之风 特别总集篇 Ⅰ–Ⅲ","en":"Golden Wind Recaps I–III","ja":"黄金の風 特別番組 全3回","year":2019,"kind":"recap","link":"https://jojo-portal.com/anime/gw/","file":"jojo-10.jpg"},
      {"zh":"岸边露伴一动不动 忏悔室与跑步者","en":"Thus Spoke Kishibe Rohan: At a Confessional & The Run","ja":"岸辺露伴は動かない 懺悔室・ザ・ラン","year":2020,"kind":"ova","link":"https://bgm.tv/subject/289138","file":"jojo-11.jpg"},
      {"zh":"石之海 第1部分","en":"Stone Ocean: Part 1","ja":"ストーンオーシャン 第1クール","year":2021,"kind":"tv","link":"https://bgm.tv/subject/332261","file":"jojo-12.jpg"},
      {"zh":"石之海 第2部分","en":"Stone Ocean: Part 2","ja":"ストーンオーシャン 第2クール","year":2022,"kind":"tv","link":"https://bgm.tv/subject/375913","file":"jojo-13.jpg"},
      {"zh":"石之海 第3部分","en":"Stone Ocean: Part 3","ja":"ストーンオーシャン 第3クール","year":2022,"kind":"tv","link":"https://bgm.tv/subject/395782","file":"jojo-14.jpg"},
      {"zh":"飙马野郎 第一赛段","en":"Steel Ball Run: 1st Stage","ja":"スティール・ボール・ラン 1st STAGE","year":2026,"kind":"tv","link":"https://bgm.tv/subject/551918","file":"jojo-15.jpg"},
      {"zh":"飙马野郎 第二、三赛段","en":"Steel Ball Run: 2nd & 3rd Stages","ja":"スティール・ボール・ラン 2nd & 3rd STAGE","year":2026,"kind":"tv","link":"https://bgm.tv/subject/639938","file":"jojo-16.jpg"},
      {"zh":"飙马野郎 第四至第六赛段","en":"Steel Ball Run: Stages 4–6","ja":"スティール・ボール・ラン 4th–6th STAGE","year":2027,"kind":"next","link":"https://bgm.tv/subject/736529","file":"jojo-17.jpg","wide":true},
      {"zh":"星尘斗士 旧版 OVA（1993、2000）","en":"JoJo’s Bizarre Adventure: Original OVAs (1993 & 2000)","ja":"ジョジョの奇妙な冒険 旧OVA版（1993・2000年）","year":1993,"kind":"ova","link":"https://bgm.tv/subject/38326","file":"jojo-18.jpg","group":"extra"},
      {"zh":"剧场版 幻影之血","en":"Phantom Blood: The Movie","ja":"劇場版 ジョジョの奇妙な冒険 ファントムブラッド","year":2007,"kind":"film","link":"https://bgm.tv/subject/61534","file":"jojo-19.jpg","group":"extra"}
    ]
  },
  {"key":"jjk","zh":"咒术回战","en":"JUJUTSU KAISEN","ja":"呪術廻戦","year":2020,"file":"294993.jpg",
    "entries": [
      {"zh":"咒术回战 第一季","en":"Jujutsu Kaisen · Season 1","ja":"呪術廻戦 第1期","year":2020,"kind":"tv","link":"https://bgm.tv/subject/294993","file":"294993.jpg"},
      {"zh":"剧场版 咒术回战 0","en":"Jujutsu Kaisen 0","ja":"劇場版 呪術廻戦 0","year":2021,"kind":"film","link":"https://bgm.tv/subject/331559","file":"jjk-02.jpg"},
      {"zh":"咒术回战 第二季 · 怀玉·玉折 / 涩谷事变","en":"Jujutsu Kaisen Season 2 · Hidden Inventory / Premature Death & Shibuya Incident","ja":"呪術廻戦 懐玉・玉折／渋谷事変","year":2023,"kind":"tv","link":"https://bgm.tv/subject/369304","file":"jjk-03.jpg"},
      {"zh":"咒术回战 第二季 · 闲话前后篇","en":"Jujutsu Kaisen Season 2 · Interlude Parts 1 & 2","ja":"呪術廻戦 第2期 閑話 前編・後編","year":2023,"kind":"recap","link":"https://jujutsukaisen.jp/news/20230703_02.php","file":"jjk-08.jpg"},
      {"zh":"咒术回战 怀玉·玉折 总集篇","en":"Jujutsu Kaisen · Hidden Inventory / Premature Death – The Movie","ja":"劇場版総集編 呪術廻戦 懐玉・玉折","year":2025,"kind":"recap","link":"https://bgm.tv/subject/509599","file":"jjk-04.jpg"},
      {"zh":"剧场版 咒术回战 · 涩谷事变特别剪辑版 × 死灭回游先行上映","en":"Jujutsu Kaisen · Execution","ja":"劇場版 呪術廻戦『渋谷事変 特別編集版』×『死滅回游 先行上映』","year":2025,"kind":"recap","link":"https://bgm.tv/subject/582014","file":"jjk-05.jpg"},
      {"zh":"咒术回战 第三季 · 死灭回游 前篇","en":"Jujutsu Kaisen Season 3 · The Culling Game Part 1","ja":"呪術廻戦 死滅回游 前編","year":2026,"kind":"tv","link":"https://bgm.tv/subject/472741","file":"jjk-06.jpg"},
      {"zh":"咒术回战 第三季 · 闲话","en":"Jujutsu Kaisen Season 3 · Interlude","ja":"呪術廻戦 死滅回游 前編 閑話","year":2026,"kind":"recap","link":"https://jujutsukaisen.jp/news/20260109_07.php","file":"jjk-09.jpg"},
      {"zh":"咒术回战 第四季 · 死灭回游 后篇","en":"Jujutsu Kaisen Season 4 · The Culling Game Part 2","ja":"呪術廻戦 死滅回游 後編","year":2027,"kind":"next","link":"https://bgm.tv/subject/616668","file":"jjk-07.jpg"}
    ]
  },
  {"key":"zero","zh":"Fate/Zero","en":"Fate/Zero","ja":"Fate/Zero","year":2011,"file":"zero-01.jpg",
    "entries": [
      {"zh":"Fate/Zero 第一季","en":"Fate/Zero: Season 1","ja":"Fate/Zero 第1期","year":2011,"kind":"tv","link":"https://bgm.tv/subject/10639","file":"zero-01.jpg"},
      {"zh":"Fate/Zero Remix 总集篇","en":"Fate/Zero Remix","ja":"Fate/Zero Remix","year":2012,"kind":"recap","link":"https://bgm.tv/subject/36379","file":"zero-02.jpg"},
      {"zh":"Fate/Zero 第二季","en":"Fate/Zero: Season 2","ja":"Fate/Zero 第2期","year":2012,"kind":"tv","link":"https://www.fate-zero.jp/bdbox/02.html","file":"zero-03.jpg"},
      {"zh":"拜托了！爱因兹贝伦咨询室","en":"Please! Einzbern Consultation Room","ja":"お願い！アインツベルン相談室","year":2012,"kind":"special","link":"https://bgm.tv/subject/49619","file":"zero-04.jpg"},
      {"zh":"Fate/Zero Café","en":"Fate/Zero Café","ja":"Fate/ゼロカフェ","year":2013,"kind":"special","link":"https://bgm.tv/subject/77552","file":"zero-05.jpg"},
      {"zh":"Fate/Zero Café 第2弹","en":"Fate/Zero Café 2","ja":"Fate/ゼロカフェ 第2弾","year":2016,"kind":"special","link":"https://bgm.tv/subject/336523","file":"zero-06.jpg"},
      {"zh":"Fate/stay night 命运之夜","en":"Fate/stay night","ja":"Fate/stay night","year":2006,"kind":"tv","link":"https://bgm.tv/subject/290","file":"zero-07.jpg","group":"related"},
      {"zh":"Fate/stay night 电视总集篇","en":"Fate/stay night TV Reproduction","ja":"Fate/stay night TV reproduction","year":2010,"kind":"recap","link":"https://bgm.tv/subject/3955","file":"zero-08.jpg","group":"related"},
      {"zh":"剧场版 Fate/stay night 无限剑制","en":"Fate/stay night: Unlimited Blade Works — The Movie","ja":"劇場版 Fate/stay night UNLIMITED BLADE WORKS","year":2010,"kind":"film","link":"https://bgm.tv/subject/3484","file":"zero-09.jpg","group":"related"},
      {"zh":"Fate/stay night 无限剑制 第一季","en":"Fate/stay night: Unlimited Blade Works S1","ja":"Fate/stay night [Unlimited Blade Works] 第1期","year":2014,"kind":"tv","link":"https://bgm.tv/subject/95225","file":"zero-10.jpg","group":"related"},
      {"zh":"Fate/stay night 无限剑制 第二季","en":"Fate/stay night: Unlimited Blade Works S2","ja":"Fate/stay night [Unlimited Blade Works] 第2期","year":2015,"kind":"tv","link":"https://bgm.tv/subject/109386","file":"zero-11.jpg","group":"related"},
      {"zh":"无限剑制 另一结局 sunny day","en":"Unlimited Blade Works: sunny day","ja":"Unlimited Blade Works「sunny day」","year":2015,"kind":"special","link":"https://www.fate-sn.com/ubw/bdbox/box_second.html","file":"zero-12.jpg","group":"related"},
      {"zh":"天之杯 Ⅰ 恶兆之花","en":"Heaven’s Feel I. presage flower","ja":"劇場版 Fate/stay night [Heaven's Feel] I.presage flower","year":2017,"kind":"film","link":"https://bgm.tv/subject/109375","file":"zero-13.jpg","group":"related"},
      {"zh":"天之杯 Ⅱ 迷失之蝶","en":"Heaven’s Feel II. lost butterfly","ja":"劇場版 Fate/stay night [Heaven's Feel] II.lost butterfly","year":2019,"kind":"film","link":"https://bgm.tv/subject/175599","file":"zero-14.jpg","group":"related"},
      {"zh":"天之杯 Ⅲ 春之歌","en":"Heaven’s Feel III. spring song","ja":"劇場版 Fate/stay night [Heaven's Feel] III.spring song","year":2020,"kind":"film","link":"https://bgm.tv/subject/175600","file":"zero-15.jpg","group":"related"}
    ]
  },
  {"key":"titan","zh":"进击的巨人","en":"Attack on Titan","ja":"進撃の巨人","year":2013,"file":"titan-55770.jpg",
    "entries": [
      {"zh":"进击的巨人 第一季","en":"Attack on Titan · Season 1","ja":"進撃の巨人 Season 1","year":2013,"kind":"tv","link":"https://bgm.tv/subject/55770","file":"titan-55770.jpg"},
      {"zh":"Q 版剧场 · 飞起来！训练兵团","en":"Chibi Theater · Fly, Cadets, Fly!","ja":"ちみキャラ劇場 とんでけ！訓練兵団","year":2013,"kind":"spin","link":"https://bgm.tv/subject/82510","file":"titan-82510.jpg","wide":true},
      {"zh":"伊尔泽的笔记 · 一名调查兵团成员的手记","en":"Ilse’s Notebook: Memoirs of a Scout Regiment Member","ja":"イルゼの手帳 ―ある調査兵団員の手記―","year":2013,"kind":"oad","link":"https://www.b-ch.com/titles/7608/001","file":"titan-oad-01.jpg","wide":true},
      {"zh":"突然的来访者 · 饱受折磨的青春诅咒","en":"The Sudden Visitor: The Torturous Curse of Youth","ja":"突然の来訪者 ―苛まれる青春の呪い―","year":2014,"kind":"oad","link":"https://www.b-ch.com/titles/7608/002","file":"titan-oad-02.jpg","wide":true},
      {"zh":"困难","en":"Distress","ja":"困難","year":2014,"kind":"oad","link":"https://www.b-ch.com/titles/7608/003","file":"titan-oad-03.jpg","wide":true},
      {"zh":"剧场版 前篇 · 红莲的弓矢","en":"Part 1 · Crimson Bow and Arrow","ja":"劇場版 前編 ～紅蓮の弓矢～","year":2014,"kind":"recap","link":"https://bgm.tv/subject/101266","file":"titan-101266.jpg","group":"main"},
      {"zh":"无悔的选择 前篇","en":"No Regrets · Part 1","ja":"悔いなき選択 前編","year":2014,"kind":"oad","link":"https://www.b-ch.com/titles/7608/004","file":"titan-oad-04.jpg","wide":true},
      {"zh":"无悔的选择 后篇","en":"No Regrets · Part 2","ja":"悔いなき選択 後編","year":2015,"kind":"oad","link":"https://www.b-ch.com/titles/7608/005","file":"titan-oad-05.jpg","wide":true},
      {"zh":"剧场版 后篇 · 自由之翼","en":"Part 2 · Wings of Freedom","ja":"劇場版 後編 ～自由の翼～","year":2015,"kind":"recap","link":"https://bgm.tv/subject/101267","file":"titan-101267.jpg","group":"main"},
      {"zh":"进击！巨人中学校","en":"Attack on Titan: Junior High","ja":"進撃！巨人中学校","year":2015,"kind":"spin","link":"https://bgm.tv/subject/141781","file":"titan-141781.jpg"},
      {"zh":"进击的巨人 第二季","en":"Attack on Titan · Season 2","ja":"進撃の巨人 Season 2","year":2017,"kind":"tv","link":"https://bgm.tv/subject/118335","file":"titan-118335.jpg"},
      {"zh":"LOST GIRLS · 再见，希娜之墙 前篇","en":"Lost Girls · Wall Sina, Goodbye (Part 1)","ja":"LOST GIRLS · Wall Sina, Goodbye 前編","year":2017,"kind":"oad","link":"https://www.b-ch.com/titles/7608/006","file":"titan-oad-06.jpg","wide":true},
      {"zh":"第二季剧场版 · 觉醒的咆哮","en":"Season 2 · Roar of Awakening","ja":"劇場版 Season 2 ～覚醒の咆哮～","year":2018,"kind":"recap","link":"https://bgm.tv/subject/228407","file":"titan-228407.jpg","group":"main"},
      {"zh":"LOST GIRLS · 再见，希娜之墙 后篇","en":"Lost Girls · Wall Sina, Goodbye (Part 2)","ja":"LOST GIRLS · Wall Sina, Goodbye 後編","year":2018,"kind":"oad","link":"https://www.b-ch.com/titles/7608/007","file":"titan-oad-07.jpg","wide":true},
      {"zh":"进击的巨人 第三季 Part 1","en":"Attack on Titan · Season 3 Part 1","ja":"進撃の巨人 Season 3 Part 1","year":2018,"kind":"tv","link":"https://bgm.tv/subject/217300","file":"titan-217300.jpg"},
      {"zh":"LOST GIRLS · 迷失在残酷的世界里","en":"Lost Girls · Lost in the Cruel World","ja":"LOST GIRLS · Lost in the cruel world","year":2018,"kind":"oad","link":"https://www.b-ch.com/titles/7608/008","file":"titan-oad-08.jpg","wide":true},
      {"zh":"Q 版剧场 · 四格！调查兵团利威尔班","en":"Chibi Theater · Levi Squad","ja":"ちみキャラ劇場 4コマ!調査兵団リヴァイ班","year":2018,"kind":"spin","link":"https://bgm.tv/subject/285061","file":"titan-285061.jpg","wide":true},
      {"zh":"进击的巨人 第三季 Part 2","en":"Attack on Titan · Season 3 Part 2","ja":"進撃の巨人 Season 3 Part.2","year":2019,"kind":"tv","link":"https://bgm.tv/subject/263750","file":"titan-263750.jpg"},
      {"zh":"进击的巨人 编年史","en":"Attack on Titan: Chronicle","ja":"「進撃の巨人」〜クロニクル〜","year":2020,"kind":"recap","link":"https://bgm.tv/subject/310656","file":"titan-310656.jpg","group":"main"},
      {"zh":"进击的巨人 最终季 Part 1","en":"The Final Season · Part 1","ja":"進撃の巨人 The Final Season Part 1","year":2020,"kind":"tv","link":"https://bgm.tv/subject/285666","file":"titan-285666.jpg"},
      {"zh":"Q 版剧场 · 四格！调查兵团 Final","en":"Chibi Theater · Survey Corps Final","ja":"ちみキャラ劇場 4コマ!調査兵団ファイナル","year":2021,"kind":"spin","link":"https://bgm.tv/subject/354778","file":"titan-354778.jpg","wide":true},
      {"zh":"进击的巨人 最终季 Part 2","en":"The Final Season · Part 2","ja":"進撃の巨人 The Final Season Part.2","year":2022,"kind":"tv","link":"https://bgm.tv/subject/331752","file":"titan-331752.jpg"},
      {"zh":"最终季 完结篇 前篇","en":"The Final Chapters · Special 1","ja":"The Final Season 完結編 前編","year":2023,"kind":"special","link":"https://bgm.tv/subject/376739","file":"titan-376739.jpg","group":"main"},
      {"zh":"最终季 完结篇 后篇","en":"The Final Chapters · Special 2","ja":"The Final Season 完結編 後編","year":2023,"kind":"special","link":"https://bgm.tv/subject/415779","file":"titan-415779.jpg","group":"main"},
      {"zh":"剧场版 完结篇 · THE LAST ATTACK","en":"Attack on Titan: THE LAST ATTACK","ja":"劇場版 完結編 THE LAST ATTACK","year":2024,"kind":"film","link":"https://bgm.tv/subject/508708","file":"titan-508708.jpg"}
    ]
  },
  {"key":"hyouka","zh":"冰菓","en":"Hyouka","ja":"氷菓","year":2012,"file":"hyouka-01.jpg",
    "entries": [
      {"zh":"冰菓","en":"Hyouka","ja":"氷菓","year":2012,"kind":"tv","link":"https://bgm.tv/subject/27364","file":"hyouka-01.jpg"},
      {"zh":"冰菓 应该持有之物","en":"Hyouka: What Should Be Had","ja":"氷菓 持つべきものは","year":2013,"kind":"ova","link":"https://bgm.tv/subject/111762","file":"hyouka-02.jpg"}
    ]
  }
];
