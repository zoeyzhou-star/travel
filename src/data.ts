export interface TravelItem {
  id: string;
  nameZh: string;
  nameJp: string;
  city: 'osaka' | 'kyoto' | 'kobe' | 'nara' | 'uji';
  type: 'attraction' | 'restaurant' | 'shopping';
  rank: number;
  image: string; // Real Unsplash Image URL
  image_key: string; // Unique lowercase romaji identifier
  address: string;
  
  // Bilingual Detailed Locations
  addressZh: string;
  addressJp: string;
  nearestStationZh: string;
  nearestStationJp: string;
  
  // Attractions
  volume?: string;
  sentiment?: number;
  hours?: string;
  price?: string;
  payment?: 'cash' | 'card';
  
  // Restaurants
  category?: string;
  tabelog?: number;
  google?: number;
  booking?: 'none' | 'online' | 'phone';
  onlineUrl?: string;
  budgetDay?: string;
  budgetNight?: string;
  
  // Shopping
  crowdLevel?: 'high' | 'mid' | 'low';
  crowdPercent?: number;
  suggestion?: string;
  taxFree?: boolean;
  discount?: string;
  waitTime?: string;
}

const ATTRACT_NAMES: Record<string, { zh: string; jp: string }[]> = {
  kyoto: [
    { zh: "清水寺", jp: "Kiyomizu-dera" },
    { zh: "伏见稻荷大社", jp: "Fushimi Inari-taisha" },
    { zh: "金阁寺", jp: "Kinkaku-ji" },
    { zh: "岚山竹林小径", jp: "Arashiyama Bamboo Grove" },
    { zh: "二条城", jp: "Nijo Castle" },
    { zh: "银阁寺", jp: "Ginkaku-ji" },
    { zh: "八坂神社", jp: "Yasaka Shrine" },
    { zh: "三年坂二年坂", jp: "Sannenzaka & Ninenzaka" },
    { zh: "祗园花见小路", jp: "Gion Hanamikoji" },
    { zh: "天龙寺", jp: "Tenryu-ji" },
    { zh: "哲学之道", jp: "Philosopher's Path" },
    { zh: "贵船神社", jp: "Kifune Shrine" },
    { zh: "下鸭神社", jp: "Shimogamo Shrine" },
    { zh: "琉璃光院", jp: "Rurikoin" },
    { zh: "平安神宫", jp: "Heian Shrine" },
    { zh: "南禅寺", jp: "Nanzen-ji" },
    { zh: "永观堂", jp: "Eikan-do" },
    { zh: "北野天满宫", jp: "Kitano Tenmangu" },
    { zh: "鸭川", jp: "Kamogawa River" },
    { zh: "三十三间堂", jp: "Sanjusangendo" },
    { zh: "鞍马寺", jp: "Kurama-dera" },
    { zh: "东寺", jp: "To-ji" },
    { zh: "锦天满宫", jp: "Nishiki Tenmangu" },
    { zh: "大觉寺", jp: "Daikaku-ji" },
    { zh: "龙安寺", jp: "Ryoan-ji" }
  ],
  osaka: [
    { zh: "日本环球影城 (USJ)", jp: "Universal Studios Japan" },
    { zh: "大阪城天守阁", jp: "Osaka Castle" },
    { zh: "通天阁", jp: "Tsutenkaku" },
    { zh: "海游馆", jp: "Osaka Aquarium Kaiyukan" },
    { zh: "梅田蓝天大厦", jp: "Umeda Sky Building" },
    { zh: "天保山大摩天轮", jp: "Tempozan Ferris Wheel" },
    { zh: "四天王寺", jp: "Shitennoji Temple" },
    { zh: "黑门市场", jp: "Kuromon Ichiba Market" },
    { zh: "难波八阪神社", jp: "Namba Yasaka Shrine" },
    { zh: "中之岛公园", jp: "Nakanoshima Park" },
    { zh: "天神桥筋商店街", jp: "Tenjinbashisuji" },
    { zh: "万博纪念公园", jp: "Expo '70 Park" },
    { zh: "住吉大社", jp: "Sumiyoshi Taisha" },
    { zh: "箕面瀑布", jp: "Minoh Waterfall" },
    { zh: "天保山港口村", jp: "Tempozan Harbor Village" },
    { zh: "道顿堀", jp: "Dotonbori" },
    { zh: "心斋桥", jp: "Shinsaibashi" },
    { zh: "空庭温泉", jp: "Solaniwa Onsen" },
    { zh: "大阪造币局", jp: "Osaka Mint Museum" },
    { zh: "国立国际美术馆", jp: "National Museum of Art, Osaka" },
    { zh: "四天王寺本坊庭园", jp: "Shitennoji Honbo Garden" },
    { zh: "临空公园", jp: "Rinku Park" },
    { zh: "HEP FIVE摩天轮", jp: "HEP FIVE Ferris Wheel" },
    { zh: "大阪历史博物馆", jp: "Osaka Museum of History" },
    { zh: "天王寺动物园", jp: "Tennoji Zoo" }
  ],
  kobe: [
    { zh: "神户港灯塔", jp: "Kobe Port Tower" },
    { zh: "有马温泉 太阁之汤", jp: "Arima Onsen Taiko-no-yu" },
    { zh: "生田神社", jp: "Ikuta Shrine" },
    { zh: "六甲山展望台", jp: "Mount Rokko Observatory" },
    { zh: "神户布引香草园", jp: "Nunobiki Herb Gardens" },
    { zh: "北野异人馆街", jp: "Kitano Ijinkan-gai" },
    { zh: "神户南京町唐人街", jp: "Nankinmachi Chinatown" },
    { zh: "神户动物王国", jp: "Kobe Animal Kingdom" },
    { zh: "须磨海滨水族馆", jp: "Suma Aqualife Park" },
    { zh: "姬路城", jp: "Himeji Castle" },
    { zh: "舞子公园 (明石海峡)", jp: "Maiko Park" },
    { zh: "摩耶山掬星台", jp: "Mount Maya Kikuseidai" },
    { zh: "神户市立王子动物园", jp: "Oji Zoo" },
    { zh: "旧居留地", jp: "Former Foreign Settlement" },
    { zh: "须磨浦山上游园", jp: "Sumaura Sanjo Yuen" },
    { zh: "六甲高山植物园", jp: "Rokko Alpine Botanical Garden" },
    { zh: "瑞宝寺公园", jp: "Zuihoji Park" },
    { zh: "美利坚公园", jp: "Meriken Park" },
    { zh: "明石海峡大桥", jp: "Akashi Kaikyo Bridge" },
    { zh: "神户港震灾纪念公园", jp: "Kobe Port Earthquake Memorial Park" },
    { zh: "须磨离宫公园", jp: "Suma Rikyu Park" },
    { zh: "六甲八音盒博物馆", jp: "Rokko International Musical Box Museum" },
    { zh: "北野天满神社", jp: "Kitano Tenman Shrine" },
    { zh: "相乐园", jp: "Sorakuen Garden" },
    { zh: "六甲山牧场", jp: "Rokko Mountain Pasture" }
  ],
  nara: [
    { zh: "奈良公园 (小鹿区)", jp: "Nara Park" },
    { zh: "东大寺", jp: "Todai-ji" },
    { zh: "春日大社", jp: "Kasuga Taisha" },
    { zh: "兴福寺", jp: "Kofuku-ji" },
    { zh: "药师寺", jp: "Yakushi-ji" },
    { zh: "唐招提寺", jp: "Toshodai-ji" },
    { zh: "若草山", jp: "Mount Wakakusa" },
    { zh: "奈良町古街", jp: "Naramachi" },
    { zh: "吉野山 (千本樱)", jp: "Mount Yoshino" },
    { zh: "依水园", jp: "Isuien Garden" },
    { zh: "法隆寺", jp: "Horyu-ji" },
    { zh: "飞鸟村", jp: "Asuka Village" },
    { zh: "平城宫迹", jp: "Heijo Palace Site" },
    { zh: "新药师寺", jp: "Shin-Yakushiji" },
    { zh: "元兴寺", jp: "Gango-ji" },
    { zh: "奈良国立博物馆", jp: "Nara National Museum" },
    { zh: "猿泽池", jp: "Sarusawa-ike Pond" },
    { zh: "谷濑吊桥", jp: "Tanize Suspension Bridge" },
    { zh: "谈山神社", jp: "Tanzan Shrine" },
    { zh: "长谷寺", jp: "Hase-dera" },
    { zh: "室生寺", jp: "Murou-ji" },
    { zh: "冈寺", jp: "Oka-dera" },
    { zh: "橿原神宫", jp: "Kashihara Jingu" },
    { zh: "奈良町格子之家", jp: "Naramachi Koshi-no-Ie" },
    { zh: "志贺直哉旧居", jp: "Shiga Naoya Former Residence" }
  ],
  uji: [
    { zh: "平等院", jp: "Byodoin Temple" },
    { zh: "宇治川中之岛", jp: "Uji River Nakanoshima" },
    { zh: "宇治上神社", jp: "Ujigami Shrine" },
    { zh: "三室户寺 (绣球花)", jp: "Mimurotoji Temple" },
    { zh: "万福寺", jp: "Manpukuji Temple" },
    { zh: "源氏物语博物馆", jp: "The Tale of Genji Museum" },
    { zh: "宇治神社", jp: "Uji Shrine" },
    { zh: "兴圣寺", jp: "Koshoji Temple" },
    { zh: "对凤庵 茶室", jp: "Taiho-an Tea House" },
    { zh: "朝日山展望台", jp: "Asahiyama Observatory" },
    { zh: "白山神社", jp: "Hakusan Shrine" },
    { zh: "宇治市植物公园", jp: "Uji Botanical Garden" },
    { zh: "天濑水坝", jp: "Amagase Dam" },
    { zh: "琴坂", jp: "Kotozaka Path" },
    { zh: "桥寺放生院", jp: "Hashidera Hojoin" },
    { zh: "惠心院", jp: "Eishin-in Temple" },
    { zh: "宇治川ライン", jp: "Uji River Line" },
    { zh: "天濑森林公园", jp: "Amagase Forest Park" },
    { zh: "宇治茶历史公园", jp: "Uji Tea History Park" },
    { zh: "喜撰山大坝", jp: "Kisenyama Dam" },
    { zh: "宇治武田院周边", jp: "Uji Takeda Walk" },
    { zh: "十一面观音立像", jp: "Juichimen Kannon Temple" },
    { zh: "宇治桥", jp: "Uji Bridge" },
    { zh: "宇治川派流", jp: "Ujigawa Canal Area" },
    { zh: "塔之森", jp: "Tono Island Pagoda" }
  ]
};

const REST_NAMES: Record<string, { zh: string; jp: string; category: string }[]> = {
  kyoto: [
    { zh: "广川鳗鱼饭", jp: "Unagi Hirokawa", category: "鳗鱼饭 / Unagi" },
    { zh: "菊乃井 无庵", jp: "Kikunoi Muan", category: "怀石料理 / Kaiseki" },
    { zh: "一兰拉面 (河原町店)", jp: "Ichiran Kawaramachi", category: "豚骨拉面 / Ramen" },
    { zh: "京都胜牛 (牛排饭)", jp: "Gyukatsu Kyoto Katsugyu", category: "炸牛排 / Gyukatsu" },
    { zh: "顺正 豆腐料理", jp: "Junsei Tofu", category: "汤豆腐 / Yudofu" },
    { zh: "瓢亭 怀石料理", jp: "Hyotei", category: "怀石料理 / Kaiseki" },
    { zh: "猪一拉面", jp: "Ramen Inoichi", category: "拉面 / Ramen" },
    { zh: "三岛亭 寿喜烧", jp: "Mishima-tei", category: "寿喜烧 / Sukiyaki" },
    { zh: "弘 烧肉", jp: "Yakiniku Hiro", category: "黑毛和牛烧肉 / Yakiniku" },
    { zh: "都路里 抹茶", jp: "Gion Tsujiri", category: "抹茶甜品 / Matcha Sweets" }
  ],
  osaka: [
    { zh: "松阪牛烧肉 M (法善寺店)", jp: "Matsusakagyu Yakiniku M", category: "松阪和牛烧肉 / Yakiniku" },
    { zh: "蟹道乐 (道顿堀本店)", jp: "Kani Doraku Honten", category: "螃蟹全席 / Crab Banquet" },
    { zh: "大起水产旋转寿司", jp: "Daiki Suisan Sushi", category: "回转寿司 / Sushi" },
    { zh: "炉端烧 渔火", jp: "Isaribi Robatayaki", category: "海鲜烧烤 / Robatayaki" },
    { zh: "本家大章鱼烧", jp: "Honke Otako", category: "大阪章鱼烧 / Takoyaki" },
    { zh: "八重胜 串炸", jp: "Yaekatsu", category: "串炸 / Kushikatsu" },
    { zh: "美津大阪烧", jp: "Mizuno Okonomiyaki", category: "大阪烧 / Okonomiyaki" },
    { zh: "金龙拉面", jp: "Kinryu Ramen", category: "豚骨拉面 / Ramen" },
    { zh: "自由轩 咖喱饭", jp: "Jiyuken", category: "名物咖喱 / Curry" },
    { zh: "北极星 蛋包饭", jp: "Hokkyokusei", category: "蛋包饭 / Omurice" }
  ],
  kobe: [
    { zh: "Misono神户牛 (本店)", jp: "Misono Kobe Beef", category: "铁板神户牛 / Teppanyaki" },
    { zh: "广重牛丼", jp: "Gyudon Hiroshige", category: "和牛牛丼 / Beef Bowl" },
    { zh: "石田屋神户牛", jp: "Ishida Kobe Beef", category: "神户牛排 / Steak" },
    { zh: "神户Plaza牛排", jp: "Steakland Kobe", category: "铁板和牛 / Teppanyaki" },
    { zh: "观音屋 奶酪蛋糕", jp: "Kannonya", category: "丹麦芝士蛋糕 / Dessert" },
    { zh: "老祥记 包子", jp: "Roshoki", category: "中华豚馒 / Pork Bun" },
    { zh: "西村咖啡店", jp: "Nishimura's Coffee", category: "咖啡老铺 / Cafe" },
    { zh: "赤暖帘 拉面", jp: "Akanoren", category: "神户中华拉面 / Ramen" },
    { zh: "元祖 葱烧 冰见", jp: "Negiyaki Himi", category: "葱烧 / Okonomiyaki" },
    { zh: "神户大井肉店", jp: "O Meat shop", category: "神户牛寿喜烧 / Sukiyaki" }
  ],
  nara: [
    { zh: "志津香釜饭 (公园店)", jp: "Shizuka Kamameshi", category: "传统釜饭 / Kamameshi" },
    { zh: "奈良吉野本葛 天极堂", jp: "Tengyokudo Nara", category: "吉野葛点心 / Kudzu Sweets" },
    { zh: "柿叶寿司 平宗", jp: "Hirasou Kakino-ha Sushi", category: "柿叶寿司 / Sushi" },
    { zh: "丰川 鳗鱼饭", jp: "Toyokawa", category: "关东风鳗鱼饭 / Unagi" },
    { zh: "鱼佐 烤鱼", jp: "Uosa", category: "奈良大和御膳 / Traditional" },
    { zh: "玄 荞麦面", jp: "Soba Gen", category: "十割荞麦面 / Soba" },
    { zh: "巾着乌冬 面斗庵", jp: "Mentouan", category: "巾着乌冬面 / Udon" },
    { zh: "菊水楼 怀石", jp: "Kikusuiro", category: "料亭怀石 / Kaiseki" },
    { zh: "大佛布丁 (本店)", jp: "Daibutsu Pudding", category: "大佛牛乳布丁 / Sweets" },
    { zh: "奈良和菓子 菅屋", jp: "Sugaya", category: "大和四季和菓子 / Sweets" }
  ],
  uji: [
    { zh: "中村藤吉 (本店)", jp: "Nakamura Tokichi", category: "抹茶甜点与荞麦面 / Cafe" },
    { zh: "伊藤久右卫门 (本店)", jp: "Ito Kyuemon Honten", category: "宇治茶美食 / Matcha Café" },
    { zh: "宇治川寿司", jp: "Ujigawa Sushi", category: "川鱼与握寿司 / Sushi" },
    { zh: "三星园上林三入本店", jp: "Mitsuboshien", category: "将军茶老铺 / Matcha" },
    { zh: "辻利兵卫本店", jp: "Tsuji Rihei Honten", category: "浓茶芭菲与甜品 / Matcha" },
    { zh: "宇治 茶和花", jp: "Matcha Ramen Chawaka", category: "抹茶拉面 / Ramen" },
    { zh: "辰巳屋 宇治茶怀石", jp: "Tatsumiya Kaiseki", category: "宇治茶怀石料理 / Kaiseki" },
    { zh: "宇治上林茶研所", jp: "Ujigama Matcha Lab", category: "抹茶研磨体验 / Matcha" },
    { zh: "Amano 抹茶甜品", jp: "Café Amano", category: "法式抹茶烘焙 / Dessert" },
    { zh: "宇治和菓子 骏河屋", jp: "Surugaya Uji", category: "茶团子与羊羹 / Wagashi" }
  ]
};

const SHOP_NAMES: Record<string, { zh: string; jp: string }[]> = {
  kyoto: [
    { zh: "大丸百货 京都店", jp: "Daimaru Kyoto" },
    { zh: "锦市场", jp: "Nishiki Market" },
    { zh: "高岛屋 京都店", jp: "Takashimaya Kyoto" },
    { zh: "藤井大丸", jp: "Fujii Daimaru" },
    { zh: "京都河原町OPA", jp: "Kawaramachi OPA" },
    { zh: "京都站 Porta地下街", jp: "Kyoto Porta" }
  ],
  osaka: [
    { zh: "心斋桥筋商店街", jp: "Shinsaibashi-suji" },
    { zh: "阪急百货 梅田总店", jp: "Hankyu Umeda" },
    { zh: "临空城奥特莱斯", jp: "Rinku Premium Outlets" },
    { zh: "难波公园购物中心", jp: "Namba Parks" },
    { zh: "阿倍野HARUKAS近铁百货", jp: "Kintetsu Department Store" },
    { zh: "LUCUA Osaka (梅田LUCUA)", jp: "LUCUA Osaka" }
  ],
  kobe: [
    { zh: "三宫中心街", jp: "Sannomiya Center Gai" },
    { zh: "神户临海乐园 UMIE", jp: "Harborland UMIE" },
    { zh: "阪急百货 神户店", jp: "Hankyu Kobe" },
    { zh: "Mint Kobe (神户薄荷百货)", jp: "Mint Kobe" },
    { zh: "神户马赛克广场", jp: "Kobe Mosaic" },
    { zh: "三井奥特莱斯 玛林匹亚神户", jp: "Mitsui Outlet Park Marine Pia" }
  ],
  nara: [
    { zh: "东向商店街", jp: "Higashimuki Street" },
    { zh: "奈良三条通商店街", jp: "Sanjo-dori" },
    { zh: "近铁百货 奈良店", jp: "Kintetsu Nara" },
    { zh: "奈良Mochiidono中心街", jp: "Mochiidono Center Gai" },
    { zh: "奈良VIERRA购物街", jp: "Vierra Nara" },
    { zh: "奈良町传统工艺馆周边", jp: "Naramachi Craft Shops" }
  ],
  uji: [
    { zh: "平等院表参道", jp: "Byodoin Omotesando" },
    { zh: "宇治桥通商店街", jp: "Ujibashi-dori" },
    { zh: "宇治川物产馆", jp: "Uji River Souvenir Shop" },
    { zh: "辻利 宇治本店", jp: "Tsuji Matcha Shop" },
    { zh: "福寿园 宇治茶工房", jp: "Fukujuen Uji Tea Factory" },
    { zh: "宇治茶物产振兴会馆", jp: "Uji Tea Promotion Hall" }
  ]
};

// Rich Unsplash pools grouped by category - expanded to ensure unique, gorgeous visuals
const ATTRACTION_IMAGES = [
  "https://images.unsplash.com/photo-1542640244-7e672d6cef21?auto=format&fit=crop&w=600&q=80", // Castle
  "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", // Kiyomizudera
  "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80", // Torii
  "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80", // Golden Pavilion
  "https://images.unsplash.com/photo-1549137708-30043aa0d704?auto=format&fit=crop&w=600&q=80", // Deer
  "https://images.unsplash.com/photo-1490806869550-27b976c29952?auto=format&fit=crop&w=600&q=80", // Fuji-like Mt
  "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=600&q=80", // Gardens
  "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80", // Bamboo grove
  "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=600&q=80", // Street
  "https://images.unsplash.com/photo-1517524006129-1a341f7f3e93?auto=format&fit=crop&w=600&q=80", // Tower
  "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=600&q=80", // Kyoto alley
  "https://images.unsplash.com/photo-1526481280693-3bfa756120f1?auto=format&fit=crop&w=600&q=80", // Pagoda
  "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80", // Sakura temple
  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80", // Bamboo forest
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80", // Ancient wood
  "https://images.unsplash.com/photo-1542359649-31e03cd4d909?auto=format&fit=crop&w=600&q=80", // Himeji Castle
  "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=600&q=80", // Zen garden
  "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80", // Arashiyama river
  "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=600&q=80", // Gion Kyoto
  "https://images.unsplash.com/photo-1570114603079-12071109cc4c?auto=format&fit=crop&w=600&q=80", // Kyoto street
  "https://images.unsplash.com/photo-1573155993874-d5d48af862ba?auto=format&fit=crop&w=600&q=80", // Todaiji Nara
  "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80", // Shinto shrine
  "https://images.unsplash.com/photo-1557409518-e91822473a8c?auto=format&fit=crop&w=600&q=80", // Japanese garden pond
  "https://images.unsplash.com/photo-1505852673653-a57c7c884d5c?auto=format&fit=crop&w=600&q=80", // Japanese nature forest
  "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80"  // Torii gate lake
];

const REST_IMAGES = [
  "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80", // Sushi
  "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80", // Ramen
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", // Beef
  "https://images.unsplash.com/photo-1581263052419-79cf02476b7e?auto=format&fit=crop&w=600&q=80", // Matcha latte
  "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80", // Matcha desert
  "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80", // Yakitori
  "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80", // Sushi bar
  "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80", // Bento
  "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80", // Gyoza
  "https://images.unsplash.com/photo-1511216113906-8f57bb83e776?auto=format&fit=crop&w=600&q=80", // Tempura
  "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80", // Sukiyaki
  "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=600&q=80"  // Kaiseki
];

const SHOP_IMAGES = [
  "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80", // Neon street
  "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80", // Bags
  "https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&w=600&q=80", // Mall
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80", // Boutique
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80", // Tower mall
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80", // Festive market
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80", // Boutique
  "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80", // Department Store
  "https://images.unsplash.com/photo-1582037928802-13c545362bf7?auto=format&fit=crop&w=600&q=80", // Modern shop
  "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=600&q=80"  // Luxury displays
];

// Helper to resolve highly realistic bilingual addresses and subway transit access points
export function getBilingualLocation(
  city: 'osaka' | 'kyoto' | 'kobe' | 'nara' | 'uji',
  type: 'attraction' | 'restaurant' | 'shopping',
  nameZh: string,
  nameJp: string,
  rank: number
): {
  addressZh: string;
  addressJp: string;
  nearestStationZh: string;
  nearestStationJp: string;
} {
  // Famous Specific Mappings
  const specificMap: Record<string, { addressZh: string; addressJp: string; stationZh: string; stationJp: string }> = {
    // Kyoto
    "清水寺": {
      addressZh: "京都府京都市东山区清水1丁目294",
      addressJp: "京都府京都市東山区清水1丁目294",
      stationZh: "京阪本线「清水五条站」步行约22分钟，或搭乘市营巴士至「五条坂站」下车步行10分钟",
      stationJp: "京阪本線「清水五条駅」徒歩約22分、または市営バス「五条坂」下車徒歩10分"
    },
    "伏见稻荷大社": {
      addressZh: "京都府京都市伏见区深草薮之内町68",
      addressJp: "京都府京都市伏見区深草藪之内町68",
      stationZh: "JR奈良线「稻荷站」出口即达，或京阪本线「伏见稻荷站」步行5分钟",
      stationJp: "JR奈良線「稲荷駅」すぐ、または京阪本線「伏見稲荷駅」徒歩5分"
    },
    "金阁寺": {
      addressZh: "京都府京都市北区金阁寺町1",
      addressJp: "京都府京都市北区金閣寺町1",
      stationZh: "市营巴士「金阁寺道站」下车步行3分钟 / 京福电铁「等持院站」步行20分钟",
      stationJp: "市バス「金閣寺道」下車徒歩3分 / 京福電鉄「等持院駅」徒歩20分"
    },
    "岚山竹林小径": {
      addressZh: "京都府京都市右京区嵯峨小仓山堂前町",
      addressJp: "京都府京都市右京区嵯峨小倉山堂前町",
      stationZh: "岚电岚山本线「岚山站」步行12分钟 / JR山阴本线「嵯峨岚山站」步行15分钟",
      stationJp: "嵐電嵐山線「嵐山駅」徒歩12分 / JR嵯峨野線「嵯峨嵐山駅」徒歩15分"
    },
    "二条城": {
      addressZh: "京都府京都市中京区二条通堀川西入二条城町541",
      addressJp: "京都府京都市中京区二条通堀川西入二条城町541",
      stationZh: "京都市营地铁东西线「二条城前站」出口即达",
      stationJp: "地下鉄東西線「二条城前駅」すぐ"
    },
    "银阁寺": {
      addressZh: "京都府京都市左京区银阁寺町2",
      addressJp: "京都府京都市左京区銀閣寺町2",
      stationZh: "市营巴士「银阁寺道站」下车步行5分钟",
      stationJp: "市バス「銀閣寺道」下車徒歩5分"
    },
    "八坂神社": {
      addressZh: "京都府京都市东山区祗园町北侧625",
      addressJp: "京都府京都市東山区祇園町北側625",
      stationZh: "京阪本线「祗园四条站」步行约5分钟 / 阪急京都线「京都河原町站」步行8分钟",
      stationJp: "京阪本線「祇園四条駅」徒歩5分 / 阪急京都線「京都河原町駅」徒歩8分"
    },
    "三年坂二年坂": {
      addressZh: "京都府京都市东山区清水2丁目",
      addressJp: "京都府京都市東山区清水2丁目",
      stationZh: "市营巴士「清水道站」下车步行5分钟",
      stationJp: "市バス「清水道」下車徒歩5分"
    },
    "祗园花见小路": {
      addressZh: "京都府京都市东山区祗园町南侧",
      addressJp: "京都府京都市東山区祇園町南側",
      stationZh: "京阪本线「祗园四条站」步行约3分钟 / 地铁「三条京阪站」步行10分钟",
      stationJp: "京阪本線「祇園四条駅」徒歩3分 / 地下鉄「三条京阪駅」徒歩10分"
    },
    
    // Osaka
    "日本环球影城 (USJ)": {
      addressZh: "大阪府大阪市此花区樱岛2丁目1-33",
      addressJp: "大阪府大阪市此花区桜島2丁目1-33",
      stationZh: "JR樱岛线「环球城站」(Universal City) 步行3分钟",
      stationJp: "JRゆめ咲線「ユニバーサルシティ駅」徒歩3分"
    },
    "大阪城天守阁": {
      addressZh: "大阪府大阪市中央区大阪城1-1",
      addressJp: "大阪府大阪市中央区大阪城1-1",
      stationZh: "地铁中央线「森之宫站」/「谷町四丁目站」下车步行12分钟",
      stationJp: "地下鉄中央線「森ノ宮駅」/「谷町四丁目駅」徒歩12分"
    },
    "通天阁": {
      addressZh: "大阪府大阪市浪速区惠美须东1丁目18-6",
      addressJp: "大阪府大阪市浪速区恵美須東1丁目18-6",
      stationZh: "地下铁堺筋线「惠美须町站」步行3分钟 / 御堂筋线「动物园前站」步行6分钟",
      stationJp: "地下鉄堺筋線「恵美須町駅」徒歩3分 / 御堂筋線「動物園前駅」徒歩6分"
    },
    "海游馆": {
      addressZh: "大阪府大阪市港区海岸通1丁目1-10",
      addressJp: "大阪府大阪市港区海岸通1丁目1-10",
      stationZh: "大阪地下铁中央线「大阪港站」1号出口步行5分钟",
      stationJp: "地下鉄中央線「大阪港駅」1番出口徒歩5分"
    },
    "梅田蓝天大厦": {
      addressZh: "大阪府大阪市北区大淀中1丁目1-88",
      addressJp: "大阪府大阪市北区大淀中1丁目1-88",
      stationZh: "JR「大阪站」/ 地铁御堂筋线「梅田站」北口步行9分钟",
      stationJp: "JR「大阪駅」/ 地下鉄御堂筋線「梅田駅」北口徒歩9分"
    },
    "黑门市场": {
      addressZh: "大阪府大阪市中央区日本桥2丁目4-1",
      addressJp: "大阪府大阪市中央区日本橋2丁目4-1",
      stationZh: "大阪地下铁千日前线・堺筋线「日本桥站」10号出口步行2分钟",
      stationJp: "地下鉄千日前線・堺筋線「日本橋駅」10番出口徒歩2分"
    },
    "难波八阪神社": {
      addressZh: "大阪府大阪市浪速区元町2丁目9-19",
      addressJp: "大阪府大阪市浪速区元町2丁目9-19",
      stationZh: "大阪地下铁御堂筋线・四桥线「难波站」步行约6分钟",
      stationJp: "地下鉄御堂筋線・四つ橋線「なんば駅」徒歩6分"
    },

    // Kobe
    "神户港灯塔": {
      addressZh: "兵库县神户市中央区波止场町5-5",
      addressJp: "兵庫県神戸市中央区波止場町5-5",
      stationZh: "神户市营地铁海岸线「港元町站」出口步行5分钟",
      stationJp: "神戸市営地下鉄海岸線「みなと元町駅」徒歩5分"
    },
    "有马温泉 太阁之汤": {
      addressZh: "兵库县神户市北区有马町池之尻292-2",
      addressJp: "兵庫県神戸市北区有馬町池の尻292-2",
      stationZh: "神户电铁有马线「有马温泉站」步行7分钟",
      stationJp: "神戸電鉄有馬線「有馬温泉駅」徒歩7分"
    },
    "生田神社": {
      addressZh: "兵库县神户市中央区下山手通1丁目2-1",
      addressJp: "兵庫県神戸市中央区下山手通1丁目2-1",
      stationZh: "JR神户线「三之宫站」/ 阪急线「神户三宫站」步行约5分钟",
      stationJp: "JR「三ノ宮駅」/ 阪急「神戸三宮駅」徒歩5分"
    },

    // Nara
    "奈良公园 (小鹿区)": {
      addressZh: "奈良县奈良市登大路町30",
      addressJp: "奈良県奈良市登大路町30",
      stationZh: "近铁奈良线「近铁奈良站」步行5分钟 / JR奈良站步行约18分钟",
      stationJp: "近鉄奈良線「近鉄奈良駅」徒歩5分 / JR奈良駅徒歩18分"
    },
    "东大寺": {
      addressZh: "奈良县奈良市杂司町406-1",
      addressJp: "奈良県奈良市雑司町406-1",
      stationZh: "近铁奈良线「近铁奈良站」步行20分钟，或搭乘市内循环巴士至「大佛殿春日大社前」站下车",
      stationJp: "近鉄奈良線「近鉄奈良駅」徒歩20分、または市内循環バス「大仏殿春日大社前」すぐ"
    },
    "春日大社": {
      addressZh: "奈良县奈良市春日野町160",
      addressJp: "奈良県奈良市春日野町160",
      stationZh: "近铁奈良线「近铁奈良站」搭乘奈良交通巴士至「春日大社本殿」站下车即达",
      stationJp: "近鉄奈良線「近鉄奈良駅」から奈良交通バス「春日大社本殿」下車すぐ"
    },

    // Uji
    "平等院": {
      addressZh: "京都府宇治市宇治莲华116",
      addressJp: "京都府宇治市宇治蓮華116",
      stationZh: "JR奈良线「宇治站」步行10分钟 / 京阪宇治线「宇治站」步行10分钟",
      stationJp: "JR奈良線「宇治駅」徒歩10分 / 京阪宇治線「宇治駅」徒歩10分"
    },
    "宇治上神社": {
      addressZh: "京都府宇治市宇治山田59",
      addressJp: "京都府宇治市宇治山田59",
      stationZh: "京阪宇治线「宇治站」步行10分钟 / JR奈良线「宇治站」步行20分钟",
      stationJp: "京阪宇治線「宇治駅」徒歩10分 / JR奈良線「宇治駅」徒歩20分"
    },
    "三室户寺 (绣球花)": {
      addressZh: "京都府宇治市莵道滋贺谷21",
      addressJp: "京都府宇治市莵道滋賀谷21",
      stationZh: "京阪宇治线「三室户站」下车步行15分钟",
      stationJp: "京阪宇治線「三室戸駅」下車徒歩15分"
    },

    // Restaurants
    "广川鳗鱼饭": {
      addressZh: "京都府京都市右京区嵯峨天龙寺北造路町48-1",
      addressJp: "京都府京都市右京区嵯峨天竜寺北造路町48-1",
      stationZh: "岚电岚山本线「岚山站」步行约3分钟 / JR「嵯峨岚山站」步行8分钟",
      stationJp: "嵐電嵐山本線「嵐山駅」徒歩3分 / JR「嵯峨嵐山駅」徒歩8分"
    },
    "蟹道乐 (道顿堀本店)": {
      addressZh: "大阪府大阪市中央区道顿堀1-6-18",
      addressJp: "大阪府大阪市中央区道頓堀1-6-18",
      stationZh: "大阪地下铁御堂筋线「难波站」步行约3分钟",
      stationJp: "地下鉄御堂筋線「なんば駅」徒歩3分"
    },
    "松阪牛烧肉 M (法善寺店)": {
      addressZh: "大阪府大阪市中央区难波1-1-19 法善寺横丁",
      addressJp: "大阪府大阪市中央区難波1-1-19 法善寺横丁",
      stationZh: "大阪地下铁御堂筋线「难波站」步行约4分钟",
      stationJp: "地下鉄御堂筋線「なんば駅」徒歩4分"
    },
    "中村藤吉 (本店)": {
      addressZh: "京都府宇治市宇治壹番10",
      addressJp: "京都府宇治市宇治壱番10",
      stationZh: "JR奈良线「宇治站」出口步行约1分钟 / 京阪宇治线「宇治站」步行10分钟",
      stationJp: "JR奈良線「宇治駅」から徒歩1分 / 京阪宇治線「宇治駅」徒歩10分"
    },
    "伊藤久右卫门 (本店)": {
      addressZh: "京都府宇治市莵道荒牧19-3",
      addressJp: "京都府宇治市莵道荒牧19-3",
      stationZh: "京阪宇治线「宇治站」步行5分钟 / 京阪「三室户站」步行6分钟",
      stationJp: "京阪宇治線「宇治駅」徒歩5分 / 京阪「三室戸駅」徒歩6分"
    },

    // Shopping
    "大丸百货 京都店": {
      addressZh: "京都府京都市下京区四条通高仓西入立卖西町79",
      addressJp: "京都府京都市下京区四条通高倉西入立売西町79",
      stationZh: "阪急京都线「乌丸站」步行1分钟 / 地铁乌丸线「四条站」步行2分钟",
      stationJp: "阪急京都線「烏丸駅」徒歩1分 / 地下鉄烏丸線「四条駅」徒歩2分"
    },
    "阪急百货 梅田总店": {
      addressZh: "大阪府大阪市北区角田町8-7",
      addressJp: "大阪府大阪市北区角田町8-7",
      stationZh: "阪急线・阪神线「大阪梅田站」直通 / JR「大阪站」步行2分钟",
      stationJp: "阪急線・阪神線「大阪梅田駅」直結 / JR「大阪駅」徒歩2分"
    },
    "心斋桥筋商店街": {
      addressZh: "大阪府大阪市中央区心斋桥筋1丁目至2丁目",
      addressJp: "大阪府大阪市中央区心斎橋筋1丁目〜2丁目",
      stationZh: "大阪地下铁御堂筋线・长堀鹤见绿地线「心斋桥站」步行约1分钟",
      stationJp: "地下鉄御堂筋線「心斎橋駅」より徒歩1分"
    }
  };

  if (specificMap[nameZh]) {
    const s = specificMap[nameZh];
    return {
      addressZh: s.addressZh,
      addressJp: s.addressJp,
      nearestStationZh: s.stationZh,
      nearestStationJp: s.stationJp
    };
  }

  // Smart programmatic procedural address & transit mapping based on real district metadata
  const cityPrefZh = { osaka: "大阪府大阪市", kyoto: "京都府京都市", kobe: "兵库县神户市", nara: "奈良县奈良市", uji: "京都府宇治市" };
  const cityPrefJp = { osaka: "大阪府大阪市", kyoto: "京都府京都市", kobe: "兵庫県神戸市", nara: "奈良県奈良市", uji: "京都府宇治市" };

  const districtZh = {
    osaka: ["中央区", "北区", "此花区", "港区", "浪速区", "天王寺区", "阿倍野区"],
    kyoto: ["东山区", "中京区", "下京区", "左京区", "右京区", "北区", "伏见区"],
    kobe: ["中央区", "东滩区", "滩区", "兵库区", "北区", "长田区", "垂水区"],
    nara: ["登大路町", "高畑町", "杂司町", "春日野町", "川上町", "西大寺"],
    uji: ["宇治妙乐", "宇治莲华", "宇治乙方", "莵道滋贺", "莵道荒牧", "小仓町"]
  };

  const districtJp = {
    osaka: ["中央区", "北区", "此花区", "港区", "浪速区", "天王寺区", "阿倍野区"],
    kyoto: ["東山区", "中京区", "下京区", "左京区", "右京区", "北区", "伏見区"],
    kobe: ["中央区", "東灘区", "灘区", "兵庫区", "北区", "長達区", "垂水区"],
    nara: ["登大路町", "高畑町", "雑司町", "春日野町", "川上町", "西大寺"],
    uji: ["宇治妙楽", "宇治蓮華", "宇治乙方", "莵道滋賀", "莵道荒牧", "小倉町"]
  };

  const streetNum = `${(rank * 3) % 20 + 1}丁目${(rank * 7) % 15 + 1}番地`;

  const stations = {
    osaka: [
      { zh: "大阪地下铁御堂筋线「梅田站」步行约5分钟", jp: "大阪メトロ御堂筋線「梅田駅」より徒歩5分" },
      { zh: "大阪地下铁中央线「本町站」出口步行4分钟", jp: "大阪メトロ中央線「本町駅」より徒歩4分" },
      { zh: "南海电铁「难波站」步行6分钟", jp: "南海電鉄「難波駅」より徒歩6分" },
      { zh: "大阪地下铁谷町线「天王寺站」步行3分钟", jp: "大阪メトロ谷町線「天王寺駅」より徒歩3分" },
      { zh: "JR环状线「福岛站」步行8分钟", jp: "JR環状線「福島駅」より徒歩8分" }
    ],
    kyoto: [
      { zh: "京阪本线「祗园四条站」步行约6分钟", jp: "京阪本線「祇園四条駅」より徒歩6分" },
      { zh: "阪急京都线「乌丸站」2号出口步行4分钟", jp: "阪急京都線「烏丸駅」より徒歩4分" },
      { zh: "京都市营地铁「四条站」步行5分钟", jp: "地下鉄烏丸線「四条駅」より徒歩5分" },
      { zh: "JR「京都站」北口步行12分钟", jp: "JR「京都駅」北口より徒歩12分" },
      { zh: "市营巴士「清水道站」下车步行约4分钟", jp: "市バス「清水道」バス停より徒歩4分" }
    ],
    kobe: [
      { zh: "JR神户线「三之宫站」中央口步行5分钟", jp: "JR神戸線「三ノ宮駅」より徒歩5分" },
      { zh: "阪急神户线「神户三宫站」西口步行4分钟", jp: "阪急「神戸三宮駅」より徒歩4分" },
      { zh: "神户市营地下铁「西神・山手线」三宫站步行5分钟", jp: "市営地下鉄「三宮駅」より徒歩5分" },
      { zh: "JR山阳新干线「新神户站」直通步行8分钟", jp: "山陽新幹線「新神戸駅」より徒歩8分" }
    ],
    nara: [
      { zh: "近铁奈良线「近铁奈良站」东出口步行6分钟", jp: "近鉄奈良線「近鉄奈良駅」東口より徒歩6分" },
      { zh: "JR奈良线「奈良站」中央出口步行14分钟", jp: "JR奈良線「奈良駅」より徒歩14分" },
      { zh: "奈良交通巴士「县厅前站」下车步行2分钟", jp: "奈良交通バス「県庁前」バス停より徒歩2分" }
    ],
    uji: [
      { zh: "京阪宇治线「宇治站」步行约5分钟", jp: "京阪宇治線「宇治駅」より徒歩5分" },
      { zh: "JR奈良线「宇治站」南出口步行8分钟", jp: "JR奈良線「宇治駅」南口より徒歩8分" },
      { zh: "京阪宇治线「三室户站」出口步行12分钟", jp: "京阪宇治線「三室戸駅」より徒歩12分" }
    ]
  };

  const distIdx = rank % districtZh[city].length;
  const statIdx = rank % stations[city].length;

  const dZh = districtZh[city][distIdx];
  const dJp = districtJp[city][distIdx];

  const st = stations[city][statIdx];

  let stZh = "";
  let stJp = "";
  if (city === 'kyoto') {
    const streets = ["四条通", "乌丸通", "河原町通", "御池通", "三条通"];
    stZh = streets[rank % streets.length] + streetNum;
    stJp = streets[rank % streets.length] + streetNum;
  } else if (city === 'osaka') {
    const streets = ["御堂筋", "堺筋", "千日前通", "本町通", "长堀通"];
    stZh = streets[rank % streets.length] + streetNum;
    stJp = streets[rank % streets.length] + streetNum;
  } else if (city === 'kobe') {
    const streets = ["北野坂", "生田新道", "花镇通", "山手通", "波止场町"];
    stZh = streets[rank % streets.length] + streetNum;
    stJp = streets[rank % streets.length] + streetNum;
  } else {
    stZh = "中央通り" + streetNum;
    stJp = "中央通り" + streetNum;
  }

  return {
    addressZh: `${cityPrefZh[city]}${dZh}${stZh}`,
    addressJp: `${cityPrefJp[city]}${dJp}${stJp}`,
    nearestStationZh: st.zh,
    nearestStationJp: st.jp
  };
}

const toImageKey = (jpName: string): string => {
  return jpName
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/g, '') // remove special chars except spaces, dashes, underscores
    .replace(/[\s-]+/g, '_')       // replace spaces and dashes with single underscore
    .replace(/^_+|_+$/g, '');      // trim leading/trailing underscores
};

const SPECIFIC_REAL_IMAGES: Record<string, string> = {
  // Kyoto Attractions
  "清水寺": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80",
  "伏见稻荷大社": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "金阁寺": "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80",
  "岚山竹林小径": "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80",
  "二条城": "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80",
  "银阁寺": "https://images.unsplash.com/photo-1582197171485-618beea83262?auto=format&fit=crop&w=600&q=80",
  "八坂神社": "https://images.unsplash.com/photo-1624253321150-138382d56a5c?auto=format&fit=crop&w=600&q=80",
  "三年坂二年坂": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  "祗园花见小路": "https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?auto=format&fit=crop&w=600&q=80",
  "天龙寺": "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=600&q=80",
  "哲学之道": "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80",
  "贵船神社": "https://images.unsplash.com/photo-1505852673653-a57c7c884d5c?auto=format&fit=crop&w=600&q=80",
  "下鸭神社": "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80",
  "琉璃光院": "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=600&q=80",
  "平安神宫": "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80",
  "南禅寺": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80",
  "东寺": "https://images.unsplash.com/photo-1526481280693-3bfa756120f1?auto=format&fit=crop&w=600&q=80",
  "龙安寺": "https://images.unsplash.com/photo-1557409518-e91822473a8c?auto=format&fit=crop&w=600&q=80",

  // Osaka Attractions
  "日本环球影城 (USJ)": "https://images.unsplash.com/photo-1568849676085-51415703900f?auto=format&fit=crop&w=600&q=80",
  "大阪城天守阁": "https://images.unsplash.com/photo-1542640244-7e672d6cef21?auto=format&fit=crop&w=600&q=80",
  "通天阁": "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80",
  "海游馆": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  "梅田蓝天大厦": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
  "天保山大摩天轮": "https://images.unsplash.com/photo-1490806869550-27b976c29952?auto=format&fit=crop&w=600&q=80",
  "四天王寺": "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80",
  "黑门市场": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80",
  "难波八阪神社": "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80",
  "中之岛公园": "https://images.unsplash.com/photo-1557409518-e91822473a8c?auto=format&fit=crop&w=600&q=80",
  "万博纪念公园": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80",
  "道顿堀": "https://images.unsplash.com/photo-1590253509349-4ee682869f35?auto=format&fit=crop&w=600&q=80",
  "心斋桥": "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80",
  "空庭温泉": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",

  // Kobe Attractions
  "神户港灯塔": "https://images.unsplash.com/photo-1517524006129-1a341f7f3e93?auto=format&fit=crop&w=600&q=80",
  "有马温泉 太阁之汤": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
  "生田神社": "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80",
  "六甲山展望台": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  "神户布引香草园": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",
  "神户南京町唐人街": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "姬路城": "https://images.unsplash.com/photo-1599433093833-25df9db788c1?auto=format&fit=crop&w=600&q=80",
  "美利坚公园": "https://images.unsplash.com/photo-1517524006129-1a341f7f3e93?auto=format&fit=crop&w=600&q=80",
  "明石海峡大桥": "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80",

  // Nara Attractions
  "奈良公园 (小鹿区)": "https://images.unsplash.com/photo-1549137708-30043aa0d704?auto=format&fit=crop&w=600&q=80",
  "东大寺": "https://images.unsplash.com/photo-1590059341071-f9252bc03cc2?auto=format&fit=crop&w=600&q=80",
  "春日大社": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80",
  "兴福寺": "https://images.unsplash.com/photo-1526481280693-3bfa756120f1?auto=format&fit=crop&w=600&q=80",
  "若草山": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  "吉野山 (千本樱)": "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80",
  "依水园": "https://images.unsplash.com/photo-1557409518-e91822473a8c?auto=format&fit=crop&w=600&q=80",

  // Uji Attractions
  "平等院": "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=600&q=80",
  "宇治川中之岛": "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80",
  "宇治上神社": "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80",
  "三室户寺 (绣球花)": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",

  // Restaurants
  "广川鳗鱼饭": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
  "蟹道乐 (道顿堀本店)": "https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&w=600&q=80",
  "松阪牛烧肉 M (法善寺店)": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
  "中村藤吉 (本店)": "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
  "伊藤久右卫门 (本店)": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",

  // Shopping Centers
  "大丸百货 京都店": "https://images.unsplash.com/photo-1560243563-062bff001d68?auto=format&fit=crop&w=600&q=80",
  "阪急百货 梅田总店": "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80",
  "心斋桥筋商店街": "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&w=600&q=80",
  "锦市场": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  "高岛屋 京都店": "https://images.unsplash.com/photo-1560243563-062bff001d68?auto=format&fit=crop&w=600&q=80",
  "临空城奥特莱斯": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
  "难波公园购物中心": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
  "阿倍野HARUKAS近铁百货": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
  "平等院表参道": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
};

const resolveImage = (
  type: 'attraction' | 'restaurant' | 'shopping',
  nameZh: string,
  nameJp: string,
  fallbackImage: string
): string => {
  if (SPECIFIC_REAL_IMAGES[nameZh]) {
    return SPECIFIC_REAL_IMAGES[nameZh];
  }
  for (const [key, val] of Object.entries(SPECIFIC_REAL_IMAGES)) {
    if (nameZh.includes(key) || key.includes(nameZh) || nameJp.toLowerCase().includes(key.toLowerCase())) {
      return val;
    }
  }

  const lowerJp = nameJp.toLowerCase();
  const lowerZh = nameZh.toLowerCase();

  if (type === 'restaurant') {
    if (lowerZh.includes('拉面') || lowerJp.includes('ramen')) {
      return "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('烧肉') || lowerZh.includes('和牛') || lowerZh.includes('牛排') || lowerZh.includes('牛丼') || lowerZh.includes('肉') || lowerJp.includes('beef') || lowerJp.includes('steak') || lowerJp.includes('wagyu') || lowerJp.includes('meat') || lowerJp.includes('gyudon')) {
      return "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('寿司') || lowerJp.includes('sushi') || lowerZh.includes('蟹') || lowerJp.includes('crab')) {
      return "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('抹茶') || lowerZh.includes('咖啡') || lowerZh.includes('甜品') || lowerZh.includes('点心') || lowerZh.includes('布丁') || lowerZh.includes('蛋糕') || lowerZh.includes('菓子') || lowerJp.includes('cafe') || lowerJp.includes('coffee') || lowerJp.includes('matcha') || lowerJp.includes('pudding') || lowerJp.includes('sweet') || lowerJp.includes('dessert')) {
      return "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('烤鱼') || lowerZh.includes('烤') || lowerZh.includes('海鲜')) {
      return "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80";
    }
    return "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=600&q=80";
  }

  if (type === 'shopping') {
    if (lowerZh.includes('街') || lowerZh.includes('市场') || lowerJp.includes('market') || lowerJp.includes('suji') || lowerJp.includes('gai') || lowerJp.includes('dori')) {
      return "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('百货') || lowerZh.includes('商场') || lowerZh.includes('中心') || lowerJp.includes('daimaru') || lowerJp.includes('hankyu') || lowerJp.includes('takashimaya') || lowerJp.includes('mall') || lowerJp.includes('lucua')) {
      return "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80";
    }
    return "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80";
  }

  if (type === 'attraction') {
    if (lowerZh.includes('神宫') || lowerZh.includes('神社') || lowerZh.includes('大社') || lowerJp.includes('shrine') || lowerJp.includes('taisha')) {
      return "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('寺') || lowerZh.includes('堂') || lowerZh.includes('院') || lowerJp.includes('temple') || lowerJp.includes('dera') || lowerJp.includes('ji')) {
      return "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('城') || lowerJp.includes('castle')) {
      return "https://images.unsplash.com/photo-1599433093833-25df9db788c1?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('温泉') || lowerZh.includes('汤') || lowerJp.includes('onsen')) {
      return "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('竹') || lowerZh.includes('林') || lowerJp.includes('bamboo')) {
      return "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('鹿') || lowerZh.includes('动物') || lowerJp.includes('zoo') || lowerJp.includes('deer') || lowerJp.includes('animal') || lowerJp.includes('pasture')) {
      return "https://images.unsplash.com/photo-1549137708-30043aa0d704?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('公园') || lowerZh.includes('园') || lowerZh.includes('庭园') || lowerJp.includes('park') || lowerJp.includes('garden')) {
      return "https://images.unsplash.com/photo-1557409518-e91822473a8c?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('桥') || lowerZh.includes('大桥') || lowerJp.includes('bridge') || lowerJp.includes('suspension')) {
      return "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80";
    }
    if (lowerZh.includes('山') || lowerZh.includes('峰') || lowerZh.includes('展望') || lowerJp.includes('mount') || lowerJp.includes('rokko') || lowerJp.includes('observatory')) {
      return "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80";
    }
  }

  return fallbackImage;
};

const buildDatabase = (): TravelItem[] => {
  const list: TravelItem[] = [];
  const cities: ('osaka' | 'kyoto' | 'kobe' | 'nara' | 'uji')[] = ['osaka', 'kyoto', 'kobe', 'nara', 'uji'];

  for (const city of cities) {
    // 1. Attractions (approx 25)
    const attracts = ATTRACT_NAMES[city] || [];
    attracts.forEach((item, index) => {
      const rank = index + 1;
      const geo = getBilingualLocation(city, 'attraction', item.zh, item.jp, rank);
      const rawDefault = ATTRACTION_IMAGES[index % ATTRACTION_IMAGES.length];
      
      list.push({
        id: `${city}-attract-${rank}`,
        nameZh: item.zh,
        nameJp: item.jp,
        city,
        type: 'attraction',
        rank,
        image: resolveImage('attraction', item.zh, item.jp, rawDefault),
        image_key: toImageKey(item.jp),
        address: geo.addressJp, // for maps / compatibility
        addressZh: geo.addressZh,
        addressJp: geo.addressJp,
        nearestStationZh: geo.nearestStationZh,
        nearestStationJp: geo.nearestStationJp,
        volume: `${Math.max(1.5, 35 - index * 1.3).toFixed(1)}k`,
        sentiment: Math.max(88, 99 - (index * 1)),
        hours: index === 0 ? "09:00 - 21:00" : index === 1 ? "24小时开放" : "08:30 - 17:30",
        price: index % 3 === 0 ? "成人 600 日元" : index % 3 === 1 ? "免费" : "成人 1,000 日元",
        payment: index % 2 === 0 ? 'cash' : 'card'
      });
    });

    // 2. Restaurants (approx 10)
    const rests = REST_NAMES[city] || [];
    rests.forEach((item, index) => {
      const rank = index + 1;
      const geo = getBilingualLocation(city, 'restaurant', item.zh, item.jp, rank);
      const rawDefault = REST_IMAGES[index % REST_IMAGES.length];
      
      list.push({
        id: `${city}-rest-${rank}`,
        nameZh: item.zh,
        nameJp: item.jp,
        city,
        type: 'restaurant',
        rank,
        image: resolveImage('restaurant', item.zh, item.jp, rawDefault),
        image_key: toImageKey(item.jp),
        address: geo.addressJp,
        addressZh: geo.addressZh,
        addressJp: geo.addressJp,
        nearestStationZh: geo.nearestStationZh,
        nearestStationJp: geo.nearestStationJp,
        category: item.category,
        tabelog: parseFloat((3.88 - index * 0.05).toFixed(2)),
        google: parseFloat((4.8 - index * 0.06).toFixed(1)),
        booking: index % 3 === 0 ? 'phone' : index % 3 === 1 ? 'online' : 'none',
        onlineUrl: "https://www.tablecheck.com/",
        budgetDay: `¥${Math.round(1500 + index * 500)}`,
        budgetNight: `¥${Math.round(4000 + index * 1200)}`
      });
    });

    // 3. Shopping Centers (approx 6)
    const shops = SHOP_NAMES[city] || [];
    shops.forEach((item, index) => {
      const rank = index + 1;
      const geo = getBilingualLocation(city, 'shopping', item.zh, item.jp, rank);
      const rawDefault = SHOP_IMAGES[index % SHOP_IMAGES.length];
      
      list.push({
        id: `${city}-shop-${rank}`,
        nameZh: item.zh,
        nameJp: item.jp,
        city,
        type: 'shopping',
        rank,
        image: resolveImage('shopping', item.zh, item.jp, rawDefault),
        image_key: toImageKey(item.jp),
        address: geo.addressJp,
        addressZh: geo.addressZh,
        addressJp: geo.addressJp,
        nearestStationZh: geo.nearestStationZh,
        nearestStationJp: geo.nearestStationJp,
        crowdLevel: index % 3 === 0 ? 'high' : index % 3 === 1 ? 'mid' : 'low',
        crowdPercent: Math.max(15, 95 - index * 12),
        suggestion: index % 2 === 0 
          ? "退税排队较长，建议避开15:00-18:00旅游大巴高峰，可享受5%优惠。" 
          : "当前退税窗口空闲，持有银联/微信支付享专属折扣。",
        taxFree: index % 4 !== 3,
        discount: index % 2 === 0 ? "5% 游客专属折扣" : "凭护照额外10%免税 + 5%折扣",
        waitTime: index % 3 === 0 ? "40 分钟" : index % 3 === 1 ? "15 分钟" : "免排队"
      });
    });
  }

  return list;
};

export const KANSAI_DATABASE = buildDatabase();

export const CITIES = [
  { id: 'osaka', nameZh: '大阪', nameEn: 'Osaka', icon: '🏯' },
  { id: 'kyoto', nameZh: '京都', nameEn: 'Kyoto', icon: '⛩️' },
  { id: 'kobe', nameZh: '神户', nameEn: 'Kobe', icon: '⚓' },
  { id: 'nara', nameZh: '奈良', nameEn: 'Nara', icon: '🦌' },
  { id: 'uji', nameZh: '宇治', nameEn: 'Uji', icon: '🍵' }
] as const;
