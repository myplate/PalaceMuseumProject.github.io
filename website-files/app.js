const regions = [
  {
    id: "xingyou",
    order: 1,
    color: "#b43f36",
    zh: {
      name: "第一单元：行游",
      summary: "从出行、游观与文人故事进入马的世界。"
    },
    ja: {
      name: "第一章：お出掛け",
      summary: "旅、観覧、文人の物語から馬の世界へ入る。"
    },
    items: [
      {
        code: "龙马精神",
        zh: {
          title: "唐寅钱塘景物图轴",
          artist: "唐寅",
          type: "行游山水",
          intro: "画中远峰层叠，山麓屋宇错落，一人坐于阁中远眺；近景湖树丛杂，渔夫垂钓，三人驱马而至。唐寅以奇峭秀润的笔法处理山石、树木与道路，构图虽密，却能让路径在繁密景物间自然展开。作品兼具院体法度与文人雅逸，适合作为“行游”单元中由山水进入马题材的一件。"
        },
        ja: {
          title: "唐寅 銭塘景物図軸",
          artist: "唐寅",
          type: "行遊山水",
          intro: "遠くには重なる山並みと山麓の家並みがあって、近景には湖畔の樹木、釣りをする漁夫、馬で訪れる三人が描かれる。密集な構図でありながら道は自然に伸ばし、唐寅らしい鋭く秀逸のある作風で山川と文人のお出掛けを結びつける。「お出掛け」というテーマで、景色から馬のテーマへ入る作品である。"
        },
        image: "assets/region-01-tangyin.jpg",
        fallback: "assets/art-01.svg"
      },
      {
        code: "天马行空",
        zh: {
          title: "仇英归汾图卷",
          artist: "仇英",
          type: "行旅人物",
          intro: "此卷取材于山西阳曲人唐颐在苏州为官时思乡欲归的故事，吴门诸生请仇英为其作图，描绘唐氏归返河汾的场景。卷中唐颐纱帽公服，骑马沿河行进，布景错落有序，意境清幽。仇英用笔工细简练、设色雅丽，使行旅故事兼具叙事性与文人送别的情味。"
        },
        ja: {
          title: "仇英 帰汾図巻",
          artist: "仇英",
          type: "行旅人物",
          intro: "山西出身の唐頤が蘇州で官職に就きながら故郷を思い、河汾へ帰る物語をもとにした作品である。唐頤は官服姿で馬に乗り、川沿いを進む姿が描かれている。仇英の繊細かつ簡潔な筆遣い、整った構成、雅やかな色合いによって、旅の場面に別れとノスタルジックな気分が重なる。"
        },
        image: "assets/region-02-guifen.jpg",
        fallback: "assets/art-02.svg"
      }
    ]
  },
  {
    id: "mufang",
    order: 2,
    color: "#2f766d",
    zh: {
      name: "第二单元：牧放",
      summary: "观看马群、牧人和官牧制度中的壮阔场景。"
    },
    ja: {
      name: "第二章：放牧",
      summary: "馬の群、馬飼い、広大な牧場の場面をみる。"
    },
    items: [
      {
        code: "马到成功",
        zh: {
          title: "李公麟摹韦偃牧放图卷",
          artist: "李公麟",
          type: "牧马图卷",
          intro: "图中沙阜连绵、河流隐现，牧官驱赶大批官马自右向左行进，呈现盛唐官牧的宏大场景。马匹骨肉停匀，形象生动，用笔自然写意。作品虽为摹本，却在临摹唐人韦偃画马传统的同时显示出画家的创造性，也体现李公麟一系对白描和鞍马题材的深远影响。"
        },
        ja: {
          title: "李公麟 摹韋偃牧放図巻",
          artist: "李公麟",
          type: "牧馬図巻",
          intro: "砂の丘が連なり、川の流れが見え隠れする広大な場面に、馬飼いが多くの官馬を放牧する様子が描かれる。馬の体つきは均整の取れた、生き生きとした姿として描けられる。唐代の韋偃の馬絵伝統を受けながら、模倣にとどまらずクリエイティブも見られ、李公麟流派の作風と鞍馬表現の重要さを感じる。"
        },
        image: "assets/region-03-mufang.jpg",
        fallback: "assets/art-03.svg"
      },
      {
        code: "一马当先",
        zh: {
          title: "唐人（传）百马图卷",
          artist: "唐人（传）",
          type: "牧放场景",
          intro: "图卷以连续画面描绘牧人牧养官马的情形，依次可见刷浴、饲喂、养猕猴避瘟、驯马及马匹装具等细节，具有高度写实性。画面用笔粗重坚劲，构图紧凑，马匹造型准确，姿态传神。它让“牧放”单元从宏大的马群转向具体的养马生活，也呈现宋代宫廷绘画对马政与日常细节的关注。"
        },
        ja: {
          title: "唐人（伝）百馬図巻",
          artist: "唐人（伝）",
          type: "放牧場面",
          intro: "連続する画面の中に、馬飼いが官馬を世話する様子が描かれる。馬を洗い、餌を与える、猿を飼って疫病を避ける習慣、調教、馬具などさまざまの細部も見ることができ、写実性が高い作品である。力のある筆致、緊密な構図、正確な馬の造形により、「牧放」単元の生活感をよく感じる一作である。"
        },
        image: "assets/region-04-baima.jpg",
        fallback: "assets/art-04.svg"
      }
    ]
  },
  {
    id: "wugong",
    order: 3,
    color: "#425b91",
    zh: {
      name: "第三单元：武功",
      summary: "从战马、骑射与军功图像理解马在武备中的作用。"
    },
    ja: {
      name: "第三章：軍事",
      summary: "戦馬、騎射、軍功図から軍事における馬の役割を確認する。"
    },
    items: [
      {
        code: "万马奔腾",
        zh: {
          title: "赵霖昭陵六骏图卷",
          artist: "赵霖",
          type: "战马经典",
          intro: "唐太宗李世民为纪念平定天下时所骑六匹战马，曾将飒露紫、拳毛騧、白蹄乌、特勒骠、青骓、什伐赤镌刻于昭陵墓道。金代赵霖参照浮雕及宋碑作成长卷，六骏造型朴拙，用笔柔和厚重，富有质感。作品把战马、帝王功业与历史纪念结合在一起，是“武功”单元最重要的经典马题材之一。"
        },
        ja: {
          title: "趙霖 昭陵六駿図巻",
          artist: "趙霖",
          type: "戦馬の古典",
          intro: "唐太宗李世民が天下平定の際に乗った六頭の戦馬を記念し、昭陵の墓道に刻ませた故事に基づく作品です。金代の趙霖は浮彫や宋代の碑を参照して長巻に描き、六駿の素朴な造形と柔らかく厚みのある筆致で、戦馬の記憶と帝王の功業を結びました。「武功」単元を代表する重要作品です。"
        },
        image: "assets/region-05-zhaolin.jpg",
        fallback: "assets/art-05.svg"
      },
      {
        code: "骐骥无疆",
        zh: {
          title: "郎世宁弘历射猎图轴",
          artist: "郎世宁",
          type: "宫廷骑射",
          intro: "乾隆十九年木兰秋狝，清高宗弘历试骑西域良马“佶闲骝”；次年春南苑围猎再度骑乘，颇合心意，因而命郎世宁绘图纪念。画中人马采用西方写实画法，栩栩如生，树石布景则由中国宫廷画家完成。它把帝王形象、骑射传统和中西合璧的宫廷绘画语言凝聚在同一场景中。"
        },
        ja: {
          title: "郎世寧 弘暦射猟図軸",
          artist: "郎世寧",
          type: "宮廷騎射",
          intro: "乾隆十九年の木蘭秋狝で、乾隆帝は西域の名馬「佶閑騮」を試乗し、翌年の南苑での狩猟でも再び騎乗しました。これを記念して郎世寧に描かせた作品です。人物と馬は西洋的な写実で生き生きと表され、樹石は中国宮廷画家が担当しました。皇帝像、騎射の伝統、中西融合の宮廷絵画が一体となっています。"
        },
        image: "assets/region-06-hongli-hunt.jpg",
        fallback: "assets/art-06.svg"
      }
    ]
  },
  {
    id: "shenjun",
    order: 4,
    color: "#9b6a21",
    zh: {
      name: "第四单元：神骏",
      summary: "集中呈现名马的神采、写生传统与近现代奔马意象。"
    },
    ja: {
      name: "第四章：神駿",
      summary: "名馬の気品、写生の伝統と近現代の馬図を集中的に見る。"
    },
    items: [
      {
        code: "骐骥骋怀",
        zh: {
          title: "郎世宁阚虎骝图轴",
          artist: "郎世宁",
          type: "清宫贡马",
          intro: "郎世宁曾奉敕为清高宗弘历绘制所乘骏马十匹，称为《十骏图》，其中第二轴即“阚虎骝”，寓意勇猛如虎。画中马身棕白相间，鬃毛细而不乱，渲染自然且富有层次，并以汉、满、蒙三种文字标注马匹信息。作品用写实笔法突出名马的体态、毛色与神采，是“神骏”单元的重点。"
        },
        ja: {
          title: "郎世寧 闞虎騮図軸",
          artist: "郎世寧",
          type: "清宮貢馬",
          intro: "郎世寧が勅命により乾隆帝の乗馬十頭を描いた『十駿図』の第二軸で、「闞虎騮」は虎のような勇猛さを意味します。馬体は栗色と白が入り交じり、たてがみは細かく整い、自然な陰影で立体感が表されています。漢文、満文、蒙古文で馬の情報も記され、神駿単元の重点作品です。"
        },
        image: "assets/region-07-kanhuliu.jpg",
        fallback: "assets/art-07.svg"
      },
      {
        code: "万里可期",
        zh: {
          title: "徐悲鸿奔马图轴",
          artist: "徐悲鸿",
          type: "近现代奔马",
          intro: "画中一马踏空而来，气势昂扬。徐悲鸿以简括粗笔勾勒马匹轮廓，再用富有浓淡变化的墨笔敷染马身，笔势沉稳雄快，墨色淋漓酣畅。作品融入西方绘画的透视和明暗对比，产生强烈的艺术感染力，也让传统马题材在近现代中国画中获得新的精神象征。"
        },
        ja: {
          title: "徐悲鴻 奔馬図軸",
          artist: "徐悲鴻",
          type: "近現代奔馬",
          intro: "一頭の馬が宙を踏むように駆けてくる、昂揚感の強い作品です。徐悲鴻は簡潔で力強い線で馬の輪郭を描き、濃淡のある墨で馬体を染めています。筆は沈着で勢いがあり、墨色はのびやかです。西洋絵画の遠近法や明暗対比も取り入れ、近現代中国画における奔馬の象徴性を高めています。"
        },
        image: "assets/region-08-xu-beihong.jpg",
        fallback: "assets/art-08.svg"
      }
    ]
  }
];

const items = regions.flatMap((region) => region.items.map((item) => ({
  ...item,
  regionId: region.id
})));

const i18n = {
  "zh": {
    "documentTitle": "马蹄声起 · 扫码集珍",
    "qrDocumentTitle": "课堂二维码 · 马蹄声起",
    "sealHome": "集",
    "sealQr": "码",
    "brand": "马蹄声起 · 扫码集珍",
    "qrPage": "二维码页",
    "reset": "重置",
    "startCollect": "开始收集",
    "openQr": "打开二维码页",
    "progressLabel": "当前进度",
    "progressNext": "下一步",
    "progressNextText": "扫码解锁画作",
    "progressLatest": "新解锁",
    "progressComplete": "奖励已开启",
    "progressPrize": "集齐奖励",
    "progressPrizeText": "百马壁纸",
    "progressNote": "继续扫码，唤醒下一件马画。",
    "scanArea": "扫码区",
    "scanTitle": "对准二维码，点亮对应藏品",
    "cameraScan": "摄像头扫码",
    "codeRange": "二维码内容为八个四字马词",
    "startScan": "开始扫码",
    "stopScan": "停止扫码",
    "manualInput": "手动输入二维码内容",
    "confirmCollect": "确认收集",
    "scanReady": "摄像头已打开，请对准二维码。",
    "albumLabel": "藏品册",
    "albumTitle": "四域八骏藏品册",
    "albumHint": "四个区域各有两件重要藏品；收集后揭开封印，点击卡片查看说明。",
    "floorPlanLabel": "展厅平面图",
    "floorPlanTitle": "逸态萧疏，高骧纵恣。四蹄雷雹，一日天地",
    "floorPlanHint": "",
    "floorPlanDefault": "点击任意编号查看展品简介。",
    "floorPlanYears": "年代",
    "artistLabel": "作者",
    "typeLabel": "类别",
    "rewardLabel": "集齐奖励",
    "rewardTitle": "八骏入册，春声已至",
    "rewardText": "恭喜你完成全部扫码收集，获得“马蹄声起守藏人”称号。",
    "downloadWallpaper": "下载壁纸",
    "wallpaperPrize": "百马图卷壁纸奖品",
    "acceptReward": "收下奖励",
    "qrClassPage": "课堂展示页",
    "qrBrand": "马蹄声起二维码",
    "backHome": "返回收集页",
    "oneCode": "一物一码",
    "qrHeroTitle": "用另一台设备打开本页进行扫码",
    "qrHeroText": "每张二维码对应一件藏品。扫码页识别到四字马词后，主页面会点亮对应画作。",
    "lockedTitle": "封印中的藏品",
    "lockedHint": "扫码后显示名称与介绍",
    "lockedMark": "未解",
    "invalid": "没有找到这个二维码，请输入对应四字马词。",
    "already": " 已经在藏品册中。",
    "collected": "已收集：",
    "unlockSuccessTitle": "解锁成功",
    "unlockSuccessText": "已点亮：",
    "alreadyToastTitle": "已经收集过",
    "resetDone": "藏品册已重置，可以重新开始收集。",
    "unsupported": "当前浏览器不支持直接识别二维码，可使用二维码页的模拟扫码或手动输入。",
    "cameraFail": "无法打开摄像头，请检查浏览器权限，或改用手动输入/模拟扫码。",
    "simulate": "模拟扫码",
    "langButton": "日本語"
  },
  "ja": {
    "documentTitle": "ひづめの響き  QRで名画をコレクション",
    "qrDocumentTitle": "授業用QRコード 　馬蹄声起",
    "sealHome": "集め",
    "sealQr": "QR",
    "brand": "ひづめの響き  QRで名画をコレクション",
    "qrPage": "QRコードページ",
    "reset": "リセット",
    "startCollect": "集める",
    "openQr": "QRページを開く",
    "progressLabel": "現在の進捗",
    "progressNext": "次の一歩",
    "progressNextText": "QRでオープン",
    "progressLatest": "新たにオープンしたQR",
    "progressComplete": "賞品が取得しました",
    "progressPrize": "制覇賞品",
    "progressPrizeText": "百馬壁紙",
    "progressNote": "QRで次の馬の絵を集めましょう。",
    "scanArea": "スキャンエリア",
    "scanTitle": "QRコードを読み取って作品をオープン",
    "cameraScan": "カメラでスキャン",
    "codeRange": "",
    "startScan": "スキャン開始",
    "stopScan": "ストップ",
    "manualInput": "QRコードの内容を手動入力",
    "confirmCollect": "集める",
    "scanReady": "カメラを起動しました。QRコードに向いてください。",
    "albumLabel": "コレクション帳",
    "albumTitle": "四つのエリア・八つの名画",
    "albumHint": "四つの区域から二つずつ重要な作品をQRで集めると封印が解け、カードから説明を読めます。",
    "floorPlanLabel": "展示室平面図",
    "floorPlanTitle": "逸態蕭疏、高く驤りて縦恣。四蹄は雷雹、一日に天地を駆ける。",
    "floorPlanHint": "",
    "floorPlanDefault": "点を押すと作品解説が表示されます。",
    "floorPlanYears": "時代",
    "artistLabel": "作者",
    "typeLabel": "分類",
    "rewardLabel": "完成報酬",
    "rewardTitle": "八駿を集め、春の声が響く",
    "rewardText": "すべてのQR集め完了しました。「ひづめの響き：蔵の守り人」の称号を獲得しました。",
    "downloadWallpaper": "壁紙を保存",
    "wallpaperPrize": "百馬図巻 壁紙",
    "acceptReward": "賞品を受け取る",
    "qrClassPage": "授業用表示ページ",
    "qrBrand": "馬蹄声起 QRコード",
    "backHome": "コレクションページへ戻る",
    "oneCode": "一作一コード",
    "qrHeroTitle": "別の端末でこのページを開いてスキャン",
    "qrHeroText": "各QRコードは一つの作品に対応します。四字語を入力すると、収集ページで作品が解放されます。",
    "lockedTitle": "封印中の作品",
    "lockedHint": "スキャン後に名称と解説が表示されます",
    "lockedMark": "未解放",
    "invalid": "該当するQRコードが見つかりません。対応する四字語を入力してください。",
    "already": " こちらの作品はすでにコレクション入りです。",
    "collected": "集めました：",
    "unlockSuccessTitle": "オープンしました",
    "unlockSuccessText": "オープンした作品：",
    "alreadyToastTitle": "コレクションコンプリートです",
    "resetDone": "コレクション帳をリセットしました。もう一度集めます。",
    "unsupported": "このブラウザはQRコードの直接認識に対応していません。手動入力してください。",
    "cameraFail": "カメラを開けません。ブラウザ権限を確認するか、手入力/模擬スキャンを使用してください。",
    "simulate": "模擬スキャン",
    "langButton": "中文"
  }
};

const storageKey = 'mati-collected-idiom-v4';
let currentLang = localStorage.getItem('mati-lang') || 'zh';
const collectionGrid = document.querySelector('#collectionGrid');
const qrGrid = document.querySelector('#qrGrid');
const floorPlanData = window.floorPlanData || null;
const floorPlanMarkers = document.querySelector('#floorPlanMarkers');
const floorPlanActive = document.querySelector('#floorPlanActive');
const countText = document.querySelector('#countText');
const progressFill = document.querySelector('#progressFill');
const progressNextText = document.querySelector('#progressNextText');
const scanMessage = document.querySelector('#scanMessage');
const video = document.querySelector('#video');
const scannerHint = document.querySelector('#scannerHint');
const startScan = document.querySelector('#startScan');
const stopScan = document.querySelector('#stopScan');
const manualCode = document.querySelector('#manualCode');
const manualCollect = document.querySelector('#manualCollect');
const resetBtn = document.querySelector('#resetBtn');
const langToggle = document.querySelector('#langToggle');
const detailDialog = document.querySelector('#detailDialog');
const rewardDialog = document.querySelector('#rewardDialog');
let stream = null;
let scanTimer = null;
let scanCanvas = null;
let scanContext = null;
let nativeDetector = null;
let scanBusy = false;
let lastDecodeAt = 0;
let lastScanValue = '';
let lastScanAt = 0;
let activeDetailCode = null;
let activeFloorPlanNum = 44;
let toastTimer = null;
const getCollected = () => new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
const saveCollected = (set) => localStorage.setItem(storageKey, JSON.stringify([...set]));
const qrChineseOnlyKeys = new Set(['sealQr', 'qrClassPage', 'qrBrand', 'backHome', 'oneCode', 'qrHeroTitle', 'qrHeroText', 'simulate']);
function tr(key) {
  if (qrGrid && qrChineseOnlyKeys.has(key)) return i18n.zh[key] || key;
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.zh[key] || key;
}
function localItem(item) { return item[currentLang] || item.zh; }
function localRegion(region) { return region[currentLang] || region.zh; }
function localFloorItem(item) {
  if (currentLang !== 'ja') return { title: item.title, brief: item.brief, years: item.years, scene: item.scene };
  return {
    title: item.titleJa || item.title,
    brief: item.briefJa || item.brief,
    years: item.yearsJa || item.years,
    scene: item.sceneJa || String(item.scene || '').replace('场景', '場面')
  };
}
function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function briefPreview(text, length = 120) {
  const value = String(text || '').trim();
  return value.length > length ? value.slice(0, length) + '...' : value;
}
function normalizeYears(value) {
  return String(value || '')
    .replace(/([元明清宋金唐])\1+/g, '$1')
    .replace(/(近現代)\1+/g, '$1')
    .replace(/(近现代)\1+/g, '$1')
    .replace(/[。．.]+$/g, '');
}
function setImageFallback(img, fallback) {
  img.addEventListener('error', () => { img.src = fallback; }, { once: true });
}
function applyLanguage() {
  document.documentElement.lang = currentLang === 'ja' ? 'ja' : 'zh-CN';
  document.title = document.body.classList.contains('qr-page') ? tr('qrDocumentTitle') : tr('documentTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = tr(el.dataset.i18n); });
  if (langToggle) langToggle.textContent = tr('langButton');
  if (manualCode) manualCode.placeholder = '';
  renderCollection();
  renderQrCards();
  renderFloorPlan();
  if (activeDetailCode) {
    const item = items.find((entry) => entry.code === activeDetailCode);
    if (item) fillDetail(item);
  }
}
function floorUnit(item) {
  return floorPlanData && floorPlanData.units.find((unit) => unit.id === item.unitId);
}
function renderFloorPlan() {
  if (!floorPlanData || !floorPlanMarkers) return;
  const colorFor = (item) => (floorUnit(item) && floorUnit(item).color) || '#a83228';
  const groups = new Map();
  floorPlanData.exhibits.forEach((item) => {
    const key = item.x + ',' + item.y;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item.num);
  });
  const displayPoint = (item) => {
    const group = groups.get(item.x + ',' + item.y) || [];
    if (group.length <= 1) return { x: item.x, y: item.y };
    const index = group.indexOf(item.num);
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / group.length;
    const radius = 8.2;
    return {
      x: Number((item.x + Math.cos(angle) * radius).toFixed(2)),
      y: Number((item.y + Math.sin(angle) * radius).toFixed(2))
    };
  };
  floorPlanMarkers.innerHTML = floorPlanData.exhibits.map((item) => {
    const color = colorFor(item);
    const point = displayPoint(item);
    const label = localFloorItem(item).title;
    return `
      <g class="floor-marker" tabindex="0" role="button" data-num="${item.num}" aria-label="${escapeHtml(label)}">
        <title>${escapeHtml(label)}</title>
        <circle class="floor-marker-hit" cx="${point.x}" cy="${point.y}" r="8.5"></circle>
        <circle class="floor-marker-dot" cx="${point.x}" cy="${point.y}" r="4.2" fill="${color}" stroke="#fff8ea" stroke-width="1.6"></circle>
      </g>`;
  }).join('');
  document.querySelectorAll('.floor-marker').forEach((marker) => {
    marker.addEventListener('click', () => showFloorPlanItem(Number(marker.dataset.num)));
    marker.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showFloorPlanItem(Number(marker.dataset.num));
      }
    });
  });
  showFloorPlanItem(activeFloorPlanNum, true);
}
function showFloorPlanItem(num, silent = false) {
  if (!floorPlanData || !floorPlanMarkers) return;
  const item = floorPlanData.exhibits.find((entry) => entry.num === Number(num)) || floorPlanData.exhibits[0];
  const text = localFloorItem(item);
  activeFloorPlanNum = item.num;
  document.querySelectorAll('.floor-marker').forEach((marker) => {
    marker.classList.toggle('active', Number(marker.dataset.num) === item.num);
  });
  const years = normalizeYears(text.years);
  const yearsLine = years ? `<div class="floorplan-meta"><span>${tr('floorPlanYears')}：${escapeHtml(years)}</span></div>` : '';
  if (floorPlanActive) {
    floorPlanActive.innerHTML = `
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(text.title)}">
      <div>
        <h3>${escapeHtml(text.title)}</h3>
        ${yearsLine}
        <p>${escapeHtml(text.brief || tr('floorPlanDefault'))}</p>
      </div>`;
  }
  if (!silent && floorPlanActive) floorPlanActive.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function renderCollection() {
  if (!collectionGrid) return;
  const collected = getCollected();
  collectionGrid.innerHTML = '';
  regions.forEach((region) => {
    const regionText = localRegion(region);
    const group = document.createElement('section');
    group.className = 'region-group';
    group.style.setProperty('--region-color', region.color);
    const heading = document.createElement('div');
    heading.className = 'region-heading';
    const label = document.createElement('span');
    label.textContent = String(region.order).padStart(2, '0');
    const titleBlock = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = regionText.name;
    const summary = document.createElement('p');
    summary.textContent = regionText.summary;
    titleBlock.append(h3, summary);
    heading.append(label, titleBlock);
    const regionItems = document.createElement('div');
    regionItems.className = 'region-items';
    region.items.forEach((regionItem) => {
      const item = items.find((entry) => entry.code === regionItem.code) || regionItem;
      const text = localItem(item);
      const isCollected = collected.has(item.code);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'item-card ' + (isCollected ? 'collected' : 'locked');
      card.disabled = !isCollected;
      const artwork = document.createElement('div');
      artwork.className = 'artwork';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = isCollected ? text.title : tr('lockedTitle');
      setImageFallback(img, item.fallback);
      const mark = document.createElement('span');
      mark.className = 'lock-mark';
      mark.textContent = isCollected ? '' : tr('lockedMark');
      artwork.append(img, mark);
      const copy = document.createElement('div');
      copy.className = 'item-copy';
      const code = document.createElement('span');
      code.className = 'item-code';
      code.textContent = item.code;
      const itemTitle = document.createElement('h3');
      const title = document.createElement('span');
      title.className = isCollected ? 'real-title' : 'locked-title';
      title.textContent = isCollected ? text.title : tr('lockedTitle');
      itemTitle.append(title);
      const p = document.createElement('p');
      p.textContent = isCollected ? text.artist + ' · ' + text.type + '｜' + briefPreview(text.intro, 58) : tr('lockedHint');
      if (isCollected) copy.append(code);
      copy.append(itemTitle, p);
      card.append(artwork, copy);
      card.addEventListener('click', () => showDetail(item));
      regionItems.appendChild(card);
    });
    group.append(heading, regionItems);
    collectionGrid.appendChild(group);
  });
  if (countText) countText.textContent = collected.size + ' / ' + items.length;
  if (progressFill) progressFill.style.width = (collected.size / items.length) * 100 + '%';
  if (progressNextText) {
    const collectedCodes = [...collected];
    const latest = items.find((entry) => entry.code === collectedCodes[collectedCodes.length - 1]);
    if (collected.size === items.length) {
      progressNextText.textContent = tr('progressComplete');
    } else if (latest) {
      progressNextText.textContent = tr('progressLatest') + '：' + localItem(latest).title;
    } else {
      progressNextText.textContent = tr('progressNextText');
    }
  }
}
function renderQrCards() {
  if (!qrGrid) return;
  qrGrid.innerHTML = '';
  regions.forEach((region) => {
    const regionText = region.zh;
    const group = document.createElement('section');
    group.className = 'qr-region-group';
    group.style.setProperty('--region-color', region.color);
    const heading = document.createElement('div');
    heading.className = 'qr-region-heading';
    const h2 = document.createElement('h2');
    h2.textContent = regionText.name;
    const p = document.createElement('p');
    p.textContent = regionText.summary;
    heading.append(h2, p);
    const regionItems = document.createElement('div');
    regionItems.className = 'qr-region-items';
    region.items.forEach((regionItem) => {
      const item = items.find((entry) => entry.code === regionItem.code) || regionItem;
      const text = item.zh;
      const card = document.createElement('div');
      card.className = 'qr-card';
      const img = document.createElement('img');
      img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=' + encodeURIComponent(item.code);
      img.alt = item.code + ' QR';
      const h3 = document.createElement('h3');
      h3.textContent = item.code;
      const small = document.createElement('small');
      small.textContent = text.title;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = i18n.zh.simulate;
      btn.addEventListener('click', () => collect(item.code));
      card.append(img, h3, small, btn);
      regionItems.appendChild(card);
    });
    group.append(heading, regionItems);
    qrGrid.appendChild(group);
  });
}
function collect(code) {
  const value = String(code || '').trim();
  const item = items.find((entry) => entry.code === value || entry.code.toUpperCase() === value.toUpperCase());
  if (!item) { setMessage(tr('invalid')); return false; }
  const collected = getCollected();
  const alreadyHad = collected.has(item.code);
  collected.add(item.code);
  saveCollected(collected);
  renderCollection();
  const text = localItem(item);
  setMessage(alreadyHad ? text.title + tr('already') : tr('collected') + text.title);
  if (alreadyHad) {
    showScanToast(tr('alreadyToastTitle'), text.title);
  } else {
    showScanToast(tr('unlockSuccessTitle'), tr('unlockSuccessText') + text.title);
  }
  if (collected.size === items.length && !alreadyHad && rewardDialog) setTimeout(() => rewardDialog.showModal(), 900);
  return true;
}
function setMessage(text) { if (scanMessage) scanMessage.textContent = text; }
function showScanToast(title, text) {
  let toast = document.querySelector('#scanToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'scanToast';
    toast.className = 'scan-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></div>`;
  window.clearTimeout(toastTimer);
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}
function fillDetail(item) {
  const text = localItem(item);
  const img = document.querySelector('#detailImage');
  img.src = item.image;
  img.alt = text.title;
  setImageFallback(img, item.fallback);
  const region = regions.find((entry) => entry.id === item.regionId);
  document.querySelector('#detailCode').textContent = region ? localRegion(region).name : '';
  document.querySelector('#detailTitle').textContent = text.title;
  document.querySelector('#detailIntro').textContent = text.intro;
  document.querySelector('#detailArtist').textContent = text.artist;
  document.querySelector('#detailType').textContent = text.type;
}
function showDetail(item) {
  if (!detailDialog) return;
  activeDetailCode = item.code;
  fillDetail(item);
  detailDialog.showModal();
}
async function startCameraScan() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setMessage(tr('cameraFail')); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    });
    video.srcObject = stream;
    await video.play();
    scannerHint.style.display = 'none';
    startScan.disabled = true;
    stopScan.disabled = false;
    scanCanvas = scanCanvas || document.createElement('canvas');
    scanContext = scanCanvas.getContext('2d', { willReadFrequently: true });
    nativeDetector = null;
    if ('BarcodeDetector' in window) {
      try {
        nativeDetector = new BarcodeDetector({ formats: ['qr_code'] });
      } catch {
        nativeDetector = null;
      }
    }
    scanBusy = false;
    lastDecodeAt = 0;
    lastScanValue = '';
    lastScanAt = 0;
    setMessage(tr('scanReady'));
    if (!nativeDetector && typeof window.jsQR !== 'function') {
      stopCameraScan();
      setMessage(tr('unsupported'));
      return;
    }
    scanTimer = window.requestAnimationFrame(scanFrame);
  } catch {
    stopCameraScan();
    setMessage(tr('cameraFail'));
  }
}
async function scanFrame() {
  if (!stream) return;
  const now = Date.now();
  if (!scanBusy && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && now - lastDecodeAt > 180) {
    scanBusy = true;
    lastDecodeAt = now;
    const value = await detectQrValue().catch(() => '');
    scanBusy = false;
    if (value) {
      const repeated = value === lastScanValue && now - lastScanAt < 1800;
      if (!repeated) {
        lastScanValue = value;
        lastScanAt = now;
        collect(value);
      }
    }
  }
  scanTimer = window.requestAnimationFrame(scanFrame);
}
async function detectQrValue() {
  if (nativeDetector) {
    const codes = await nativeDetector.detect(video).catch(() => []);
    if (codes.length > 0 && codes[0].rawValue) return codes[0].rawValue;
  }
  if (typeof window.jsQR !== 'function' || !scanCanvas || !scanContext) return '';
  const sourceWidth = video.videoWidth;
  const sourceHeight = video.videoHeight;
  if (!sourceWidth || !sourceHeight) return '';
  const maxWidth = 900;
  const scale = Math.min(1, maxWidth / sourceWidth);
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  if (scanCanvas.width !== width) scanCanvas.width = width;
  if (scanCanvas.height !== height) scanCanvas.height = height;
  scanContext.drawImage(video, 0, 0, width, height);
  const imageData = scanContext.getImageData(0, 0, width, height);
  const result = window.jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: 'attemptBoth' });
  return result && result.data ? result.data : '';
}
function stopCameraScan() {
  if (scanTimer) window.cancelAnimationFrame(scanTimer);
  scanTimer = null;
  scanBusy = false;
  nativeDetector = null;
  if (stream) { stream.getTracks().forEach((track) => track.stop()); stream = null; }
  video.srcObject = null;
  if (scannerHint) scannerHint.style.display = 'grid';
  if (startScan) startScan.disabled = false;
  if (stopScan) stopScan.disabled = true;
}
if (startScan) startScan.addEventListener('click', startCameraScan);
if (stopScan) stopScan.addEventListener('click', stopCameraScan);
if (manualCollect) manualCollect.addEventListener('click', () => collect(manualCode.value));
if (manualCode) manualCode.addEventListener('keydown', (event) => { if (event.key === 'Enter') collect(manualCode.value); });
if (resetBtn) resetBtn.addEventListener('click', () => { localStorage.removeItem(storageKey); renderCollection(); setMessage(tr('resetDone')); });
if (langToggle) langToggle.addEventListener('click', () => { currentLang = currentLang === 'zh' ? 'ja' : 'zh'; localStorage.setItem('mati-lang', currentLang); applyLanguage(); });
const closeDetail = document.querySelector('#closeDetail');
if (closeDetail) closeDetail.addEventListener('click', () => { activeDetailCode = null; detailDialog.close(); });
const closeReward = document.querySelector('#closeReward');
if (closeReward) closeReward.addEventListener('click', () => rewardDialog.close());
applyLanguage();
