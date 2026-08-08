/* ============================================================================
   Каталог. Источник — прайс-лист Hugo Cross-Border (Kunming) Brand Management
   Co., Ltd. «Coffee Bean Inventory List».

   ВАЖНО ПРО ЦЕНЫ. В полях `w` и `r` лежат ИСХОДНЫЕ цифры из прайса
   (w — оптовая, r — рекомендованная розничная, оба в USD за кг). Наценка на
   сайте применяется в одном месте — константой MARKUP ниже, — чтобы прайс
   можно было сверить с оригиналом, а наценку поменять одной цифрой.
   ============================================================================ */

const MARKUP = 1.10;          // +10 % к прайсу поставщика
const PRICE_VALID_UNTIL = '2026-12-31';

/* Единые параметры упаковки: в прайсе их всего два варианта. */
const PACKS = {
  box15:  { units: 15, dims: '472 × 354 × 323', gross: 16.30 },   // коробка 15 кг
  case18: { units: 18, dims: '418 × 258 × 322', gross: 18.97 }    // короб 18 пакетов
};

/* cat  — категория (см. CATEGORIES)
   pack — ключ из PACKS
   w/r  — цена прайса, USD/кг (оптовая / рекомендованная розничная)
   stock— остаток по прайсу, т
   from — фактическое происхождение зерна (в прайсе колонка «Place of Origin»
          у всех строк заполнена складом в Баошане, поэтому происхождение
          берём из названия лота, а склад показываем отдельно) */
const PRODUCTS = [
  { id:'p01', cat:'roast', pack:'box15', w:35,    r:105,   stock:3000, img:'dark-roast-heirloom', from:'cn',
    name:{ru:'Баошань, тёмная обжарка — старые деревья Типика и Катура', en:'Baoshan Dark Roast — Old-Tree Typica & Caturra', zh:'保山深烘 · 老树铁皮卡与卡杜拉'},
    note:{ru:'Зерно со старых деревьев, глубокая обжарка. Плотное тело, горький шоколад, ореховый финиш.', en:'Old-tree lots, deep roast. Heavy body, dark chocolate, nutty finish.', zh:'老树豆深度烘焙。醇厚饱满，黑巧克力与坚果尾韵。'} },

  { id:'p02', cat:'roast', pack:'box15', w:28,    r:84,    stock:3000, img:'katim-aa-dark-roast', from:'cn',
    name:{ru:'Баошань Катимор AA, сито 16 — тёмная обжарка', en:'Baoshan Catimor AA, 16 mesh — Dark Roast', zh:'保山卡蒂姆 AA 16目 · 深烘'},
    note:{ru:'Рабочая база для эспрессо-смесей: стабильный AA, сито 16, предсказуемый профиль.', en:'The workhorse for espresso blends: consistent AA, 16 mesh, predictable profile.', zh:'意式拼配的基础豆：AA 级、16 目，风味稳定。'} },

  { id:'p03', cat:'roast', pack:'box15', w:29.6,  r:88.8,  stock:3000, img:'estate-round-bean-roast', from:'cn',
    name:{ru:'Баошань, пиберри с усадьбы — Катимор, сито 16, тёмная обжарка', en:'Baoshan Estate Peaberry — Catimor 16 mesh, Dark Roast', zh:'保山庄园圆豆 · 卡蒂姆16目 深烘'},
    note:{ru:'Пиберри обжаривается ровнее обычного зерна — выше сладость и чище кислотность.', en:'Peaberry roasts more evenly than flat beans — sweeter cup, cleaner acidity.', zh:'圆豆受热更均匀，甜感更高、酸质更干净。'} },

  { id:'p04', cat:'ferm',  pack:'box15', w:32.8,  r:98.4,  stock:6000, img:'honey-sweet-orange', from:'cn',
    name:{ru:'Цзинлань — медовый сладкий апельсин, зелёное зерно', en:'Jinglan Honey Sweet Orange — Green Beans', zh:'京兰蜜渍甜橙 · 生豆'},
    note:{ru:'Медовая обработка с выраженным цитрусовым тоном. Хорошо читается в фильтре и колд-брю.', en:'Honey process with a pronounced citrus top note. Reads well in filter and cold brew.', zh:'蜜处理，柑橘调性突出。手冲与冷萃表现优异。'} },

  { id:'p05', cat:'ferm',  pack:'box15', w:32.8,  r:98.4,  stock:6000, img:'tropical-liqueur', from:'cn',
    name:{ru:'Цзинлань — тропический фруктовый ликёр, зелёное зерно', en:'Jinglan Tropical Fruit Liqueur — Green Beans', zh:'京兰热带水果利口酒 · 生豆'},
    note:{ru:'Ферментация с тропическим профилем: маракуйя, манго, винная сладость в послевкусии.', en:'Fermented for a tropical profile: passion fruit, mango, wine-like sweetness.', zh:'发酵处理，热带风味：百香果、芒果，酒感甜韵。'} },

  { id:'p06', cat:'green', pack:'case18', w:22.8, r:68.4,  stock:6000, img:'estate-round-bean-green', from:'cn',
    name:{ru:'Баошань, пиберри — Катимор, сито 16, зелёное зерно', en:'Baoshan Peaberry — Catimor 16 mesh, Green', zh:'保山庄园圆豆 · 卡蒂姆16目 生豆'},
    note:{ru:'Отобранный пиберри для собственной обжарки. Ровный размер, влажность в норме.', en:'Sorted peaberry for your own roasting. Even screen size, moisture in spec.', zh:'精选圆豆，适合自烘。粒径均匀，含水率达标。'} },

  { id:'p07', cat:'green', pack:'case18', w:20.6, r:61.8,  stock:6000, img:'caturra-aa-green', from:'cn',
    name:{ru:'Баошань Катура AA, сито 16 — зелёное зерно', en:'Baoshan Caturra AA, 16 mesh — Green', zh:'保山卡杜拉 AA 16目 · 生豆'},
    note:{ru:'Самая доступная позиция каталога и базовое зерно для купажей.', en:'The most affordable line in the catalogue and the base bean for blends.', zh:'目录中性价比最高的基础拼配豆。'} },

  { id:'p08', cat:'ferm',  pack:'case18', w:20.6, r:61.8,  stock:5000, img:'dragon-honey-anaerobic', from:'cn',
    name:{ru:'Баошань «Драконий мёд» — анаэробная красная медовая обработка', en:'Baoshan “Dragon Honey” — Anaerobic Red Honey', zh:'保山龙蜜 · 厌氧红蜜处理'},
    note:{ru:'Красная медовая обработка в бескислородной среде: густая сладость, тон сухофруктов.', en:'Red honey process in an oxygen-free tank: dense sweetness, dried-fruit notes.', zh:'厌氧红蜜处理：甜感厚实，果干调性。'} },

  { id:'p09', cat:'ferm',  pack:'case18', w:23,   r:69,    stock:4000, img:'red-wine-natural', from:'cn',
    name:{ru:'Баошань «Красное вино» — анаэробная сухая обработка, AA', en:'Baoshan Red Wine — Anaerobic Natural, AA', zh:'保山红酒日晒 · 厌氧单一产区 AA'},
    note:{ru:'Целая вишня сушится на солнце после анаэробной стадии — винная ароматика, ягодный корпус.', en:'Whole cherry sun-dried after an anaerobic stage — wine aromatics, berry body.', zh:'厌氧后整果日晒，酒香明显，莓果风味。'} },

  { id:'p10', cat:'ferm',  pack:'case18', w:23,   r:69,    stock:3000, img:'lychee-orange', from:'cn',
    name:{ru:'Баошань «Личи и апельсин» — винная ферментация', en:'Baoshan Lychee & Orange — Wine Ferment', zh:'保山荔枝酒香甜橙'},
    note:{ru:'Поставляется в зип-пакетах: удобно для дегустаций и мелкой розницы.', en:'Ships in resealable bags — convenient for cuppings and small retail.', zh:'自封袋包装，便于杯测与小批零售。'} },

  { id:'p11', cat:'ferm',  pack:'case18', w:23.8, r:71.4,  stock:3000, img:'lieyi-black-chocolate', from:'cn',
    name:{ru:'Баошань «Ле И — чёрный шоколад», мытая анаэробная, AA', en:'Baoshan “Lieyi Black” Chocolate — Washed Anaerobic, AA', zh:'保山猎意黑巧 · 水洗厌氧 AA'},
    note:{ru:'Мытая анаэробная: чистая чашка с плотным какао-тоном, без «дикой» ферментации.', en:'Washed anaerobic: a clean cup with dense cocoa, none of the wild ferment.', zh:'水洗厌氧：干净醇厚，可可调性突出。'} },

  { id:'p12', cat:'ferm',  pack:'case18', w:22.8, r:68.4,  stock:1500, img:'lieyi-jian-fructose', from:'cn',
    name:{ru:'Баошань «Ле И Цзянь — фруктоза», мытая и солнечная сушка, AA', en:'Baoshan “Lieyi Jian” Fructose — Washed & Sun-Dried, AA', zh:'保山猎意涧果糖 · 水洗日晒 AA'},
    note:{ru:'Комбинированная обработка ради сахаристости: медовая сладость при мытой чистоте.', en:'Combined processing for sugars: honeyed sweetness with washed clarity.', zh:'复合处理提升甜度：蜜甜与水洗的干净并存。'} },

  { id:'p13', cat:'ferm',  pack:'case18', w:38.6, r:115.8, stock:2000, img:'purple-leaf-caturra', from:'cn',
    name:{ru:'Баошань «Пурпурный лист» Катура — авторская обработка, высокогорье', en:'Baoshan Purple Leaf Caturra — Signature Process, High Altitude', zh:'保山紫叶卡杜拉 · 秘制处理 高海拔'},
    note:{ru:'Редкий культивар с пурпурным листом и закрытым рецептом обработки. Лимитированные объёмы.', en:'A rare purple-leaf cultivar with a proprietary process. Limited volumes.', zh:'稀有紫叶品种，秘制处理，产量有限。'} },

  { id:'p14', cat:'green', pack:'case18', w:20.8, r:62.4,  stock:1000, img:'puer-caturra-green', from:'cn',
    name:{ru:'Пуэр, Катура AA, сито 16 — зелёное зерно', en:'Pu’er Caturra AA, 16 mesh — Green', zh:'云南普洱卡杜拉 AA 16目 · 生豆'},
    note:{ru:'Единственный лот из Пуэра: мягче баошаньского, ниже кислотность.', en:'The only Pu’er lot: softer than Baoshan, lower acidity.', zh:'目录中唯一普洱产区批次：口感更柔，酸度更低。'} },

  { id:'p15', cat:'green', pack:'case18', w:125,  r:375,   stock:2000, img:'fully-red-fruit', from:'cn',
    name:{ru:'Баошань, полностью красные плоды, высокогорье — серия «Копи Лювак»', en:'Baoshan Fully Red Cherry, High Altitude — Kopi Luwak Series', zh:'保山全红果高海拔 · 猫屎咖啡豆'},
    note:{ru:'Ручной сбор только полностью созревших плодов. Премиальная серия прайса.', en:'Hand-picked fully ripe cherries only. The price list’s premium series.', zh:'仅采摘全红果，人工精选。价目表中的高端系列。'} },

  { id:'p16', cat:'green', pack:'case18', w:138,  r:414,   stock:3000, img:'fully-red-round-bean', from:'cn',
    name:{ru:'Баошань, полностью красные плоды, высокогорье — «Копи Лювак», пиберри', en:'Baoshan Fully Red Cherry, High Altitude — Kopi Luwak Peaberry', zh:'保山全红果高海拔 · 猫屎圆豆'},
    note:{ru:'Пиберри-фракция премиальной серии: меньше зерно, концентрированнее чашка.', en:'The peaberry fraction of the premium series: smaller bean, more concentrated cup.', zh:'高端系列圆豆批次：颗粒更小，风味更集中。'} },

  { id:'p17', cat:'world', pack:'case18', w:83,   r:249,   stock:2000, img:'costa-rica-mozart', from:'cr',
    name:{ru:'Коста-Рика, серия «Композиторы» — Моцарт', en:'Costa Rica Musicians Series — Mozart', zh:'哥斯达黎加音乐家系列 · 莫扎特'},
    note:{ru:'Микролот из Коста-Рики. Прозрачная кислотность, цитрус, медовое тело.', en:'A Costa Rican micro-lot. Transparent acidity, citrus, honeyed body.', zh:'哥斯达黎加微批次。酸质通透，柑橘与蜜感。'} },

  { id:'p18', cat:'world', pack:'case18', w:46,   r:138,   stock:3000, img:'ethiopia-guji', from:'et',
    name:{ru:'Эфиопия Гуджи, Цянбиша G1 — мытая, целая вишня', en:'Ethiopia Guji, Qianbisha G1 — Washed', zh:'埃塞俄比亚古吉 · 千碧沙 G1 水洗'},
    note:{ru:'Классика Гуджи: жасмин, чёрный чай, лимонная кислотность.', en:'Classic Guji: jasmine, black tea, lemon acidity.', zh:'古吉经典风味：茉莉、红茶、柠檬酸质。'} },

  { id:'p19', cat:'green', pack:'case18', w:35.8, r:107.4, stock:6000, img:'old-growth-typica', from:'cn',
    name:{ru:'Баошань, старые деревья — Типика и Катура, зелёное зерно', en:'Baoshan Old-Growth Typica & Caturra — Green', zh:'保山老树铁皮卡 · 卡杜拉 生豆'},
    note:{ru:'Наследственные посадки Типики: тонкий ароматический профиль, ограниченный урожай.', en:'Heirloom Typica plantings: a delicate aromatic profile, limited harvest.', zh:'传承老树铁皮卡：香气细腻，产量有限。'} },

  { id:'p20', cat:'world', pack:'case18', w:48,   r:144,   stock:5500, img:'ethiopia-huaqiu', from:'et',
    name:{ru:'Эфиопия Гуджи, кооператив Буку — Хуацю G1', en:'Ethiopia Guji, Buku Co-op — Huaqiu G1', zh:'埃塞俄比亚古吉 · 布库合作社 花球 G1'},
    note:{ru:'Кооперативный лот G1 с цветочной ароматикой и ягодной сладостью.', en:'A co-op G1 lot with floral aromatics and berry sweetness.', zh:'合作社 G1 批次：花香明显，莓果甜感。'} },

  { id:'p21', cat:'world', pack:'case18', w:55,   r:165,   stock:4500, img:'ethiopia-geisha', from:'et',
    name:{ru:'Эфиопия Гори, Гейша — 1800–2100 м', en:'Ethiopia Gori Geisha — 1,800–2,100 m', zh:'埃塞俄比亚戈里 · 瑰夏 1800–2100米'},
    note:{ru:'Гейша с высоты 1800–2100 м: бергамот, жасмин, чайное тело.', en:'Geisha grown at 1,800–2,100 m: bergamot, jasmine, tea-like body.', zh:'1800–2100米瑰夏：佛手柑、茉莉、茶感。'} },

  { id:'p22', cat:'world', pack:'case18', w:38,   r:114,   stock:6000, img:'ethiopia-yirgacheffe', from:'et',
    name:{ru:'Эфиопия Иргачефф G2 — мытая', en:'Ethiopia Yirgacheffe G2 — Washed', zh:'埃塞俄比亚耶加雪菲 G2 · 水洗'},
    note:{ru:'Самый узнаваемый эфиопский профиль по разумной цене — рабочая позиция для меню.', en:'The most recognisable Ethiopian profile at a sensible price — a menu workhorse.', zh:'最具辨识度的埃塞风味，价格合理，适合日常出品。'} },

  { id:'p23', cat:'world', pack:'case18', w:52,   r:156,   stock:4000, img:'colombia-pink-wave', from:'co',
    name:{ru:'Колумбия, усадьба Hope, ферма Margarita — Pink Wave', en:'Colombia, Hope Estate, Margarita Farm — Pink Wave', zh:'哥伦比亚希望庄园 · 玛格丽塔 粉色浪潮'},
    note:{ru:'Именной микролот с фермы Margarita. Красные ягоды, карамель, длинное послевкусие.', en:'A named micro-lot from Margarita Farm. Red berries, caramel, a long finish.', zh:'玛格丽塔庄园命名微批次。红色浆果、焦糖，余韵悠长。'} },

  { id:'p24', cat:'world', pack:'case18', w:200,  r:600,   stock:500,  img:'jamaica-blue-mountain', from:'jm',
    name:{ru:'Ямайка, Blue Mountain №1 — усадьба Stoney', en:'Jamaica Blue Mountain No.1 — Stoney Estate', zh:'牙买加蓝山一号 · 斯托尼庄园'},
    note:{ru:'Топ каталога. Мягкая кислотность, ореховая сладость, минимальные остатки — 500 т.', en:'The top of the catalogue. Mild acidity, nutty sweetness, only 500 t in stock.', zh:'目录顶级批次。酸度柔和、坚果甜感，库存仅 500 吨。'} }
];

/* Категории каталога. `key` совпадает с полем cat у позиции. */
const CATEGORIES = [
  { key:'roast', ru:'Обжаренное зерно',   en:'Roasted',        zh:'熟豆' },
  { key:'green', ru:'Зелёное зерно',      en:'Green beans',    zh:'生豆' },
  { key:'ferm',  ru:'Ферментация',        en:'Fermented',      zh:'发酵处理' },
  { key:'world', ru:'Импортное зерно',    en:'Imported',       zh:'进口豆' }
];

/* Флагманская позиция — карточка «Wa Brew» из презентации All-in Coffee.
   Цены здесь в юанях и за другую единицу, поэтому лот вынесен из общей таблицы. */
const FEATURED = {
  img: 'wa-brew-featured',
  prices: [                                     // base — цифры из презентации
    { key:'retail',  base:128, unit:'u227', cur:'CNY' },
    { key:'green',   base:250, unit:'ukg',  cur:'CNY' },
    { key:'roasted', base:400, unit:'ukg',  cur:'CNY' }
  ]
};
