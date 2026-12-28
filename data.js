const FLOORS = [
  {id:"B", label:"Bodrum", img:"assets/plan_B.jpg"},
  {id:"Z", label:"Zemin", img:"assets/plan_Z.jpg"},
  {id:"kat1", label:"1. Kat", img:"assets/plan_kat1.jpg"},
  {id:"kat2", label:"2. Kat", img:"assets/plan_kat2.jpg"},
  {id:"cati", label:"Çatı", img:"assets/plan_cati.jpg"}
];
const WORKS = [
  {"id": "gorkem", "author": "Görkem Özçelik", "color": "#27cec0", "title": "Çatıdan Avluya", "place": "Çatı, +12.80", "points": [{"floor": "cati", "x": 25.7, "y": 37.4}], "tags": ["ölçek"], "poem": "Çakıl adımlarımı sayıyor.\nDurunca klimalar duyuluyor.\nParapet boyumu aşıyor,\nrüzgâr yine de ensemde.\n\nAvlu aşağıda, avcumu açsam sığacak.\nAşağıdakiler bağırmadıkça\nsesleri yukarı çıkmıyor.\nBen küçülmüyorum, avlu küçülüyor.\n\nMinare hep göze çarpıyor;\nbenim gözümse onu çevreleyen dağlarda.\nSis iniyor, minareyi belinden siliyor,\ndağlar ondan önce gitmiş.\n\nSaat dört yirmi: gölge,\nkıvrık duvara boylu boyunca yatmış.\nOturuyorum.\nGüneş çatıyı benden önce bırakıyor.\n\nAvuçtaki avlu, silinen minare,\nsayılan adımlar, ensedeki rüzgâr.\nKalkıyorum.\nÇakıl saymayı bırakmıyor.", "video": "assets/gorkem_film.mp4", photos:[
      {src:"assets/gorkem_bulut.jpg", cap:"Bulutlu, yağışlı hava"},
      {src:"assets/gorkem_gunes.jpg", cap:"Açık hava, yan ışık"},
      {src:"assets/gorkem_minare.jpg", cap:"Minare ve cephe"},
      {src:"assets/gorkem_kolon.jpg", cap:"Eşik: kolonlar ve cam"}
    ]},
  {
    id:"muhammet", author:"Muhammet Emin Bozkır", color:"#27ce93",
    title:"Bir Eşik, Bir Nefes", place:"Avluya açılan cam kapı (iki katta işaretli)",
    points:[{"floor": "Z", "x": 16.4, "y": 36.9}],
    tags:["eşik","mola","sessizlik"],
    poem:"Bir kapı açılır, geride kalır telaş,\nÖnümde uzanır gökyüzü, sessizce yavaş yavaş.\nBir adımda değişir içimdeki dünya,\nAvlu olur bazen insana en güzel mola.\n\nBir ders arası düşer avlunun sessizliğine,\nKahveler, çaylar eşlik eder dost sohbetine.\nKimi kısa bir mola verir günün telaşına,\nKimi bir nefeslik ara bulur kendi dünyasına.\n\nBir eşik uzanır iki ayrı dünya arasında,\nBiri günün telaşı, diğeri huzur avlusunda.\nHer adımda biraz daha uzaklaşır yorgunluk,\nİnsanın içine dolar gökyüzünden bir ferahlık.\n\nBazen insanın ihtiyacı uzaklara gitmek değil,\nBir an durup kendine ayırdığı küçücük bir yer.\nVe anlar ki huzur, büyük şeylerde değil,\nHer gün geçtiği bir kapının ötesinde gizliymiş meğer.",
    photos:[
      {src:"assets/muhammet_foto1.jpg", cap:"Cam kapı"},
      {src:"assets/muhammet_foto2.jpg", cap:"Kapıdan avluya bakış"}
    ]
  },
  {
    id:"ekin", author:"Ekin Biçerler", color:"#2753ce",
    title:"Mimarlığın 7 Büyük Günahı", place:"Avlunun cama dönük yüzü",
    points:[{"floor": "Z", "x": 53.8, "y": 36.3}],
    tags:[],
    poem:"Sessizliği kıskanır sağır olmak istemeyene öfkelenir,\nKendi yankısına âşık olur, huzur arayanı sesle sınar.\nRüzgârın yönünü bilmeden göğe meydan okur,\nAvlusunda fırtına kopar, kendi kusurunda boğulur.\nMinare yükselir göğe, şehveti yükseklerde saklı,\nHer yapıdan üstün olmak mıdır amacı .\nDüşünmeden çizilen duvarlar, tembelliğin mirası,\nBiraz akıl, biraz özen; eksiktir tasarımın esası.\nGösterişe harcanır nice emek, nice kaynak,\nAçgözlülük büyürken insan kalır uzak.\nYağmur yağar, yollar değişir, suya yenilir adımlar,\nMimarın çizdiği rotayı kullanıcı yeniden yazar.\nYedi günah bir yapıda, her köşesinde bir iz,\nDışarıdan heybetli görünür, içinde derin bir sessizlik.",
    photos:[
      {src:"assets/ekin_foto1.jpg", cap:"Yağmurlu avlu"},
      {src:"assets/ekin_foto2.jpg", cap:"Minare ve cephe"}
    ],
    video:"assets/ekin_film.mp4"
  },
  {"id": "k0", "author": "Yusuf", "color": "#27ce73", "title": "Yusuf", "place": "Üretim yakında eklenecek", "points": [{"floor": "B", "x": 28.1, "y": 15.6}], "tags": []},
  {"id": "k1", "author": "Hasan", "color": "#273dce", "title": "Hasan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 42.8, "y": 4.4}], "tags": []},
  {"id": "k2", "author": "Tahir", "color": "#6327ce", "title": "Tahir", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 55.5, "y": 11.8}], "tags": []},
  {"id": "k3", "author": "Sakine", "color": "#ce273c", "title": "Sakine", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 32.4, "y": 15.9}], "tags": []},
  {"id": "k4", "author": "Meryem", "color": "#6227ce", "title": "Meryem", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 24.5, "y": 20.1}], "tags": []},
  {"id": "k5", "author": "Gamze Sude", "color": "#ce3027", "title": "Gamze Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 10.0, "y": 23.4}, {"floor": "kat1", "x": 13.1, "y": 24.9}], "tags": []},
  {"id": "k6", "author": "Hilal", "color": "#ce5727", "title": "Ölçü", "place": "Merdiven", "points": [{"floor": "Z", "x": 17.0, "y": 24.7}, {"floor": "kat1", "x": 19.8, "y": 26.2}], "tags": [], "poem": "\"Dikkat! Alçak Tavan\" der küçük bir kâğıt.\nMekân bedenini hatırlatır sana.\n\nBaşını eğersin bir an,\n\nÇünkü yapı da konuşur:\n\n\"Ben buradayım, sen de buradasın.\nBirbirimizin ölçüsüyüz.\"", "video": "assets/hilal_film.mp4", "photos": [{"src": "assets/hilal_foto1.jpg", "cap": "Her basamak bir ölçü, bir nefes"}]},
  {"id": "k7", "author": "Sammira", "color": "#b9ce27", "title": "Sammira", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 22.8, "y": 32.8}], "tags": []},
  {"id": "k8", "author": "Gamze", "color": "#27a4ce", "title": "Gamze", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 24.5, "y": 33.2}], "tags": []},
  {"id": "k9", "author": "İbrahim", "color": "#27a5ce", "title": "İbrahim", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 32.7, "y": 34.1}], "tags": []},
  {"id": "k10", "author": "Kadir", "color": "#27ce6d", "title": "Kadir", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 12.5, "y": 40.1}], "tags": []},
  {"id": "k11", "author": "Kaan", "color": "#ce9a27", "title": "Kaan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 31.8, "y": 39.9}], "tags": []},
  {"id": "k12", "author": "Müzdelife", "color": "#6327ce", "title": "Müzdelife", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 39.2, "y": 40.7}], "tags": []},
  {"id": "k13", "author": "Elif Sude", "color": "#ce278d", "title": "Elif Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 45.1, "y": 38.7}], "tags": []},
  {"id": "k14", "author": "Nalan", "color": "#6427ce", "title": "Nalan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 14.9, "y": 44.7}], "tags": []},
  {"id": "k15", "author": "Aslı", "color": "#ce9c27", "title": "Aslı", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 21.3, "y": 50.8}], "tags": []},
  {"id": "k16", "author": "Sude", "color": "#ce278d", "title": "Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 51.0, "y": 41.8}], "tags": []},
  {"id": "k17", "author": "Ulaş", "color": "#ce278d", "title": "Ulaş", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 53.5, "y": 48.4}], "tags": []},
  {"id": "k18", "author": "Eylül", "color": "#ce278d", "title": "Eylül", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 52.6, "y": 49.2}], "tags": []},
  {"id": "k19", "author": "İpek", "color": "#27ce6b", "title": "İpek", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 47.7, "y": 25.2}], "tags": []},
  {"id": "k20", "author": "Ali Cemil", "color": "#ce9b27", "title": "Ali Cemil", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 61.7, "y": 24.9}], "tags": []},
  {"id": "k21", "author": "Mediha", "color": "#ce5227", "title": "Mediha", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 66.3, "y": 27.5}], "tags": []},
  {"id": "k22", "author": "Serkan", "color": "#ce273b", "title": "Duvarın Mekânsal Bütünlüğü", "place": "Geçit açıklıklı traverten duvar", "points": [{"floor": "Z", "x": 10.3, "y": 97.6}], "tags": [], "poem": "Eğimli traverten duvar gökyüzüne doğru yükselir,\nUfuk çizgisinde keskin bir sınır olur.\nKolonlar ve taş duvar taşır geniş saçakları göğe,\nAltından geçer yağmur suyu, uzar gider gölge.\n\nDuvarın içinden açılan geçitler,\nDoğu ile batıyı birbirine bağlar.\nAçıklıklardan görünür dış mekân ve yeşillikler,\nDuvar, iç ve dış arasında bir bağ oluşturur.\n\nTavandaki ince ışıklıklardan süzülür gün ışığı,\nDar aralıklardan yere düşer gölgelerin yansıması.\nGündüz güneşle, gece lambalarla değişir,\nMekânın görünüşü her ışıkta yeniden biçimlenir.\n\nYapının her parçası kendi anlamını taşır,\nTaş, ahşap, ışık ve gölge bir arada buluşur.\nDuvar ise tüm parçaları bir araya getirerek,\nMekânın bütünlüğünü ve anlamını oluşturur.", "video": "assets/serkan_film.mp4", "photos": [{"src": "assets/serkan_foto1.jpg", "cap": "Duvar, açıklıklar ve saçak"}]},
  {"id": "k23", "author": "Yeşim", "color": "#274fce", "title": "Yeşim", "place": "Üretim yakında eklenecek", "points": [{"floor": "kat1", "x": 37.9, "y": 12.1}], "tags": []}
];
