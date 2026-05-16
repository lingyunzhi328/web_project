export interface SiteConfig {
  language: string;
  title: string;
  description: string;
  brandName: string;
}

export interface HeroConfig {
  titleText: string;
  subtitleLines: string[];
  ctaLabel: string;
  roomLabel: string;
  fluidImagePath: string;
}

export interface GalleryConfig {
  eyebrowLabel: string;
  titleLines: string[];
  stats: { label: string; value: string }[];
  sideLabel: string;
  works: WorkItem[];
}

export interface WorkItem {
  id: string;
  title: string;
  type: string;
  status: string;
  metrics: string;
  image: string;
  artist: string;
  location: string;
  medium: string;
  article: string;
}

export interface InstantConfig {
  textLines: string[];
  videoPath: string;
  roomLabel: string;
}

export interface FooterConfig {
  brandText: string;
  taglineLines: string[];
  navigationHeading: string;
  navigationLinks: { label: string; href?: string }[];
  contactHeading: string;
  contactLinks: { label: string; href?: string }[];
  copyright: string;
  creditText: string;
}

export interface WorkDetailConfig {
  statusLabel: string;
  mediumLabel: string;
  dimensionsLabel: string;
  locationLabel: string;
  yearLabel: string;
  collectionLabel: string;
  backButtonLabel: string;
  navAriaLabel: string;
  backToGalleryLabel: string;
  articleFallback: string;
  galleryNotFound: string;
  galleryNotFoundSubtitle: string;
  returnButtonLabel: string;
  workNotFound: string;
  workNotFoundMessage: string;
  backToListLabel: string;
  notFoundTitle: string;
  notFoundLink: string;
  backLabel: string;
  metaRoomSuffix: string;
  artistLabel: string;
  footerNote: string;
}

// ─────────────────────────────────────────────
// SITE CONFIG
// ─────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  language: "zh-CN",
  title: "舌尖上的浙大 - 数字博物馆",
  description:
    "浙江大学SQTP项目——求是味觉记忆：数据可视化与文化叙事下的浙大饮食文化研究。探索银泉食堂的风味数字地图与人气菜品榜单。",
  brandName: "求是味觉记忆",
};

// ─────────────────────────────────────────────
// HERO CONFIG
// ─────────────────────────────────────────────

export const heroConfig: HeroConfig = {
  titleText: "求是味觉记忆",
  subtitleLines: [
    "数据可视化与文化叙事下的",
    "浙大饮食文化研究",
    "集风味数字地图与人气菜品榜单于一体的交互式平台",
  ],
  ctaLabel: "开始探索",
  roomLabel: "Room 01 // 味觉启程",
  fluidImagePath: "/images/hero-bg.jpg",
};

// ─────────────────────────────────────────────
// GALLERY CONFIG — 使用Excel中提取的真实菜品图片
// ─────────────────────────────────────────────

export const galleryConfig: GalleryConfig = {
  eyebrowLabel: "ROOM 02 // 风味图鉴",
  titleLines: ["银泉食堂", "人气菜品"],
  stats: [
    { label: "问卷样本", value: "82份" },
    { label: "覆盖区域", value: "4大区" },
    { label: "菜品数据", value: "200+道" },
    { label: "访谈记录", value: "5+场" },
  ],
  sideLabel: "银泉食堂::风味数字地图",
  works: [
    {
      id: "F-001",
      title: "南昌拌粉",
      type: "二楼速选",
      status: "人气王",
      metrics: "TOP1",
      image: "/images/dishes/2F_row3.jpeg",
      artist: "江西风味",
      location: "二楼速选区",
      medium: "米粉 / 花生 / 酸菜 / 辣椒油",
      article:
        "南昌拌粉源自江西南昌的传统小吃，银泉食堂将其引入校园，让广大师生足不出校就能品尝到地道的江西风味。\n\n这道菜品以爽滑的米粉为基底，配上香脆的花生米、爽口的酸菜、鲜香的辣椒油，再加上葱花点缀，口感层次丰富。对于来自江西的学子来说，这是一份乡愁的慰藉；对于其他地区的师生而言，则是一次味蕾的冒险。",
    },
    {
      id: "F-002",
      title: "Biangbiang面",
      type: "二楼西北",
      status: "西北招牌",
      metrics: "TOP2",
      image: "/images/dishes/2F_row68.jpg",
      artist: "陕西名吃",
      location: "二楼西北风味区",
      medium: "宽面条 / 牛肉 / 青菜 / 辣油",
      article:
        "Biangbiang面是陕西八大怪之一，以其面条像裤带般宽大厚实而闻名。银泉食堂二楼西北风味区将这一地道的西北美食带到了浙大校园。\n\n面条手工扯制，宽厚筋道，配上炖煮入味的牛肉片和清爽的青菜，再浇上一勺红亮的辣椒油，辣而不燥，香而不腻。对于喜爱面食的师生来说，这是一碗让人回味无穷的家乡味道。",
    },
    {
      id: "F-003",
      title: "烤鸭卷",
      type: "二楼速选",
      status: "网红爆款",
      metrics: "TOP3",
      image: "/images/dishes/2F_row5.jpeg",
      artist: "京味改良",
      location: "二楼速选区",
      medium: "烤鸭 / 薄饼 / 甜面酱 / 黄瓜",
      article:
        "烤鸭卷是北京烤鸭的校园改良版，将酥脆的鸭皮、鲜嫩的鸭肉、爽脆的黄瓜条和葱丝一起卷入薄饼中，涂上甜面酱，一口咬下，多重口感在口中交织。\n\n这道菜品因其方便食用、味道出众而成为银泉食堂的网红爆款，在社交媒体上经常被学生打卡分享，是食堂的人气担当之一。",
    },
    {
      id: "F-004",
      title: "羊肉泡馍",
      type: "二楼西北",
      status: "文化传承",
      metrics: "TOP4",
      image: "/images/dishes/2F_row80.jpg",
      artist: "西北经典",
      location: "二楼西北风味区",
      medium: "羊肉 / 馍块 / 粉丝 / 高汤",
      article:
        "羊肉泡馍是陕西最具代表性的美食之一，有着千年历史。银泉食堂二楼西北风味区将这一传统名吃呈现给浙大师生。\n\n炖煮数小时的羊肉汤清澈鲜美，配上掰碎的馍块和滑溜的粉丝，撒上翠绿的香菜，一碗热气腾腾的羊肉泡馍，既能驱寒暖身，也能让来自西北的学子感受到家乡的味道。",
    },
    {
      id: "F-005",
      title: "瓦香鸡",
      type: "一楼A口",
      status: "麻辣鲜香",
      metrics: "TOP5",
      image: "/images/dishes/1FA_row20.jpeg",
      artist: "川渝风味",
      location: "一楼A口 家常炒菜",
      medium: "鸡肉 / 土豆 / 辣椒 / 花椒",
      article:
        "瓦香鸡是一道源自川渝地区的经典菜品，以独特的瓦罐烹制方式锁住食材的鲜美。银泉食堂的瓦香鸡选用鲜嫩鸡肉块，配以软糯的土豆和火红的干辣椒，再加上麻香四溢的花椒。\n\n每一块鸡肉都充分吸收了酱汁的精华，麻辣鲜香，口感丰富。对于嗜辣的师生来说，这是一道让人欲罢不能的美味佳肴。",
    },
    {
      id: "F-006",
      title: "黑椒牛柳意面",
      type: "一楼B口",
      status: "西式简餐",
      metrics: "TOP6",
      image: "/images/dishes/1FB_row15.jpeg",
      artist: "中西融合",
      location: "一楼B口 西式简餐",
      medium: "意大利面 / 牛柳 / 黑椒汁",
      article:
        "黑椒牛柳意面是银泉食堂一楼B口西式简餐区的代表菜品，将中式烹饪技法与西式食材巧妙融合。\n\n嫩滑的黑椒牛柳切成条状，与彩椒、洋葱一同快炒，再与煮至弹牙的意大利面相拌，黑椒汁浓郁辛香，每一口都能感受到中西合璧的独特魅力。对于想换换口味的师生来说，这道菜品是不二之选。",
    },
    {
      id: "F-007",
      title: "烤鸡煲仔饭",
      type: "一楼A口",
      status: "现做现卖",
      metrics: "TOP7",
      image: "/images/dishes/1FA_row60.jpeg",
      artist: "粤式经典",
      location: "一楼A口 煲仔饭窗口",
      medium: "烤鸡 / 米饭 / 锅巴",
      article:
        "煲仔饭是广东地区的传统美食，以陶煲为器皿，米饭与配料一同焖煮，底部形成金黄酥脆的锅巴是其灵魂所在。\n\n银泉食堂的烤鸡煲仔饭选用金黄酥脆的烤鸡，米饭粒粒分明，锅巴香脆可口。每一份都是现点现做，保证了最佳的口感和温度，让师生品尝到最地道的粤式风味。",
    },
    {
      id: "F-008",
      title: "大盘鸡",
      type: "二楼西北",
      status: "西北硬菜",
      metrics: "TOP8",
      image: "/images/dishes/2F_row75.jpg",
      artist: "新疆名吃",
      location: "二楼西北风味区",
      medium: "鸡肉 / 土豆 / 宽面 / 辣椒",
      article:
        "大盘鸡是新疆最具代表性的美食之一，以其大份量、重口味而闻名。银泉食堂二楼西北风味区将这一硬菜呈现给浙大师生。\n\n大块的鸡肉和土豆炖至软烂入味，配以青红椒和洋葱提味，最后将宽厚的面条铺在盘底，吸收了浓郁的汤汁。一份大盘鸡分量十足，适合与朋友一同分享。",
    },
    {
      id: "F-009",
      title: "广式烤鸡饭",
      type: "二楼速选",
      status: "人气推荐",
      metrics: "TOP9",
      image: "/images/dishes/2F_row21.jpeg",
      artist: "广式风味",
      location: "二楼速选区",
      medium: "烤鸡腿 / 米饭 / 姜葱酱",
      article:
        "广式烤鸡饭是银泉食堂的人气菜品，选用优质鸡腿肉，经过特制酱料腌制后烤制而成。外皮金黄酥脆，内里鲜嫩多汁。\n\n配以清香的姜葱蘸酱和洁白如玉的米饭，一份烤鸡饭就是一顿丰盛的午餐。无论是口感还是卖相，这道菜品都堪称食堂里的明星之选。",
    },
    {
      id: "F-010",
      title: "小炒肉煲仔饭",
      type: "一楼A口",
      status: "经典家常",
      metrics: "TOP10",
      image: "/images/dishes/1FA_row62.jpeg",
      artist: "湘味家常",
      location: "一楼A口 煲仔饭窗口",
      medium: "五花肉 / 青椒 / 米饭 / 锅巴",
      article:
        "小炒肉煲仔饭将湖南经典小炒肉与粤式煲仔饭巧妙结合。五花肉片炒至微卷出油，配上青椒的清香，铺在热气腾腾的米饭上。\n\n底部的锅巴金黄酥脆，肉汁渗入每一粒米饭中，香辣开胃。这道融合菜品深受师生喜爱，是煲仔饭窗口的常青树。",
    },
    {
      id: "F-011",
      title: "鸡肉蘑菇焗饭",
      type: "二楼速选",
      status: "西式暖食",
      metrics: "HOT",
      image: "/images/dishes/2F_row47.png",
      artist: "西式风味",
      location: "二楼速选区",
      medium: "米饭 / 鸡肉 / 蘑菇 / 芝士",
      article:
        "鸡肉蘑菇焗饭是银泉食堂的暖心力作。以番茄酱汁为基底，铺上嫩滑的鸡肉丁和鲜香的蘑菇片，再覆盖一层厚厚的马苏里拉芝士，入烤箱烤至表面金黄。\n\n出炉时芝士拉丝诱人，番茄的酸甜、鸡肉的鲜嫩和芝士的浓郁在口中交织，每一口都是满满的幸福感。",
    },
    {
      id: "F-012",
      title: "奥尔良鸡胸轻食",
      type: "一楼B口",
      status: "健康轻食",
      metrics: "HOT",
      image: "/images/dishes/1FB_row35.jpeg",
      artist: "轻食主义",
      location: "一楼B口 轻食窗口",
      medium: "鸡胸肉 / 蔬菜 / 低卡酱汁",
      article:
        "奥尔良鸡胸轻食是银泉食堂一楼B口推出的健康餐品。选用低脂高蛋白的鸡胸肉，以奥尔良风味腌制后烤制，配上新鲜的时令蔬菜。\n\n这道菜品以低油低盐、高蛋白为特点，深受健身人群和注重健康饮食的师生喜爱，体现了当代大学生饮食观念的转变。",
    },
    {
      id: "F-013",
      title: "T骨猪排",
      type: "一楼B口",
      status: "西式精选",
      metrics: "PICK",
      image: "/images/dishes/1FB_row17.jpeg",
      artist: "西式精选",
      location: "一楼B口 西式简餐",
      medium: "T骨猪排 / 配菜 / 酱汁",
      article:
        "T骨猪排是银泉食堂一楼B口西式简餐区的精选菜品。选用优质猪排，经过精心烹制，外焦里嫩，肉汁丰富。\n\n配以时令蔬菜和特制酱汁，摆盘精致，口感出众。这道菜品为师生提供了高品质的西式用餐体验。",
    },
    {
      id: "F-014",
      title: "油泼拉条",
      type: "二楼西北",
      status: "西北面食",
      metrics: "PICK",
      image: "/images/dishes/2F_row71.jpg",
      artist: "陕西面食",
      location: "二楼西北风味区",
      medium: "手工拉条 / 辣椒油 / 蒜末 / 葱花",
      article:
        "油泼拉条是陕西传统面食的代表之一。手工拉制的面条筋道弹牙，煮熟后码上蒜末、葱花、辣椒面，一勺热油泼上去，滋啦一声，香气四溢。\n\n这道菜品看似简单，却最能体现西北面食的精髓。对于西北籍学子来说，这是一碗直击灵魂乡愁的味道。",
    },
    {
      id: "F-015",
      title: "冬阴功MAMA面",
      type: "一楼B口",
      status: "东南亚风",
      metrics: "NEW",
      image: "/images/dishes/1FB_row24.png",
      artist: "泰式风味",
      location: "一楼B口 异域风味",
      medium: "MAMA面 / 冬阴功汤底 / 海鲜",
      article:
        "冬阴功MAMA面是银泉食堂一楼B口引入的东南亚风味菜品。酸辣开胃的冬阴功汤底，配上泰国进口的MAMA方便面和新鲜海鲜。\n\n这道菜品为师生带来了全新的味觉体验，酸、辣、鲜、香在口中交织，让人仿佛置身于曼谷的街头小摊。",
    },
    {
      id: "F-016",
      title: "章鱼小丸子",
      type: "一楼B口",
      status: "日式小吃",
      metrics: "SNACK",
      image: "/images/dishes/1FB_row6.jpeg",
      artist: "日式小食",
      location: "一楼B口 小食窗口",
      medium: "章鱼粒 / 面糊 / 木鱼花 / 酱汁",
      article:
        "章鱼小丸子是银泉食堂一楼B口的人气日式小吃。外皮金黄酥脆，内里柔软，每一颗都包裹着Q弹的章鱼粒。\n\n淋上特制酱汁和沙拉酱，撒上飘动的木鱼花，既是解馋的小食，也是许多师生的下午茶首选。",
    },
  ],
};

// ─────────────────────────────────────────────
// INSTANT CONFIG
// ─────────────────────────────────────────────

export const instantConfig: InstantConfig = {
  textLines: [
    "味觉记忆",
    "在味道消散之前 记录它",
    "每一道菜品背后，都承载着地域文化的印记与师生的情感故事",
  ],
  videoPath: "/videos/ambient.mp4",
  roomLabel: "Room 03 // 文化故事",
};

// ─────────────────────────────────────────────
// FOOTER CONFIG — 导航链接指向真实页面
// ─────────────────────────────────────────────

export const footerConfig: FooterConfig = {
  brandText: "求是味觉记忆",
  taglineLines: [
    "数据可视化与文化叙事下的",
    "浙大饮食文化研究",
    "SQTP 项目 / 浙江大学",
  ],
  navigationHeading: "导航",
  navigationLinks: [
    { label: "项目介绍", href: "/intro" },
    { label: "风味图鉴", href: "/#gallery" },
    { label: "文化故事", href: "/stories" },
    { label: "问卷数据", href: "/survey" },
    { label: "厨师访谈", href: "/interview" },
  ],
  contactHeading: "联系",
  contactLinks: [
    { label: "项目负责人：郑子毅" },
    { label: "指导教师：丁甜" },
    { label: "浙江大学后勤集团" },
  ],
  copyright: "2025 浙江大学 求是味觉记忆项目组",
  creditText: "以数据与味觉编织校园记忆",
};

// ─────────────────────────────────────────────
// WORK DETAIL CONFIG (Chinese labels)
// ─────────────────────────────────────────────

export const workDetailConfig: WorkDetailConfig = {
  statusLabel: "状态",
  mediumLabel: "配料",
  dimensionsLabel: "规格",
  locationLabel: "位置",
  yearLabel: "年份",
  collectionLabel: "分类",
  backButtonLabel: "返回图鉴",
  navAriaLabel: "作品导航",
  backToGalleryLabel: "返回图鉴",
  articleFallback: "暂无详细介绍。",
  galleryNotFound: "图鉴未找到",
  galleryNotFoundSubtitle: "请返回图鉴首页查看所有菜品",
  returnButtonLabel: "返回图鉴",
  workNotFound: "作品未找到",
  workNotFoundMessage: "该作品不存在或已被移除",
  backToListLabel: "返回列表",
  notFoundTitle: "菜品未找到",
  notFoundLink: "返回首页",
  backLabel: "返回",
  metaRoomSuffix: "风味图鉴",
  artistLabel: "风味类型",
  footerNote: "求是味觉记忆",
};
