function DQ9AT_CORE(overrides) {
const tkg = overrides && overrides.tkg;
const T = (en, jp) => `\uE000${en}\uE002${jp}\uE001`;
const STR_SOLO=T('Solo','一人旅');
const STR_PARTY=T('Party','即開');
const STR_BOTH=T('Solo+Party','即+一人旅');
const EL_P='Partially No-enemy';
const EL_4='4-enemy';
const EL_3='3-enemy';
const EL_2='2-enemy';
const EL_0='No-enemy';
const EL_NP=" (No Pandora's Box)";
const EL_NM=" (No Mimic)";
const EL_NC=" (No Cannibox)";
const EL_ONLY=' only';

const b3fThreeItems=["Mini medal","Sage's elixir","Iron nails","Hephaestus' flame"];

const MAP_RANK=[0x02,0x38,0x3D,0x4C,0x51,0x65,0x79,0x8D,0xA1,0xB5,0xC9,0xDD];
const CHEST_RANK={10:'S',9:'A',8:'B',7:'C',6:'D',5:'E',4:'F',3:'G',2:'H',1:'I'};
const ENV_OPTS=[['Caves','洞窟'],['Ruins','遺跡'],['Ice','氷'],['Water','水'],['Fire','火山']];
const ENV_NAMES=Object.fromEntries(ENV_OPTS.map((o,i)=>[i+1,o]));
const BOSS_NAMES={
1:['Equinox','黒竜丸'],2:['Nemean','ハヌマーン'],3:['Shogum','スライムジェネラル'],4:['Trauminator','Sキラーマシン'],
5:['Elusid','イデアラゴン'],6:['Sir Sanguinus','ブラッドナイト'],7:['Atlas','アトラス'],8:['Hammibal','怪力軍曹イボイノス'],
9:['Fowleye','邪眼皇帝アウルート'],10:['Excalipurr','魔剣神レパルド'],11:['Tyrannosaurus Wrecks','破壊神フォロボス'],12:['Greygnarl','グレイナル']
};
const PREFIX_NAMES={
1:['Clay','はかなき'],2:['Rock','ちいさな'],3:['Granite','うす暗き'],4:['Basalt','ゆらめく'],
5:['Graphite','ざわめく'],6:['Iron','ねむれる'],7:['Copper','怒れる'],8:['Bronze','呪われし'],
9:['Steel','放たれし'],10:['Silver','けだかき'],11:['Gold','わななく'],12:['Platinum','残された'],
13:['Ruby','見えざる'],14:['Emerald','あらぶる'],15:['Sapphire','とどろく'],16:['Diamond','大いなる']
};
const SUFFIX_NAMES={
1:['Joy','花'],2:['Bliss','岩'],3:['Glee','風'],4:['Doubt','空'],
5:['Woe','獣'],6:['Dolour','夢'],7:['Regret','影'],8:['Bane','大地'],
9:['Fear','運命'],10:['Dread','魂'],11:['Hurt','闇'],12:['Gloom','光'],
13:['Doom','魔神'],14:['Evil','星々'],15:['Ruin','悪霊'],16:['Death','神々']
};
const LOCALE_NAMES={
1:['Cave','洞くつ'],2:['Tunnel','地下道'],3:['Mine','坑道'],4:['Crevasse','雪道'],
5:['Marsh','沼地'],6:['Lair','アジト'],7:['Icepit','氷穴'],8:['Lake','地底湖'],
9:['Crater','火口'],10:['Path','道'],11:['Snowhall','雪原'],12:['Moor','湿原'],
13:['Dungeon','牢ごく'],14:['Crypt','墓場'],15:['Nest','巣'],16:['Ruins','遺跡'],
17:['Tundra','凍土'],18:['Waterway','水脈'],19:['World','世界'],20:['Abyss','奈落'],
21:['Maze','迷宮'],22:['Glacier','氷河'],23:['Chasm','眠る地'],24:['Void','じごく']
};
const LOCALE_INDEX=new Uint8Array([1,2,1,1,1,3,3,4,5,3,6,6,7,8,9,10,10,11,12,13,14,14,14,14,14,15,16,17,18,15,19,19,19,19,19,20,21,22,23,24]);
const D_B=new Uint8Array([2,55,2,4,56,75,4,6,76,100,6,10,101,120,8,12,121,140,10,14,141,180,10,16,181,200,11,16,201,220,12,16,221,248,14,16]);
const D_C=new Uint8Array([2,55,1,3,56,75,2,4,76,100,3,5,101,140,4,6,141,180,5,7,181,200,6,9,201,220,8,9,221,248,9,9]);
const D_D=new Uint8Array([2,60,1,3,61,80,2,5,81,100,3,7,101,120,4,7,121,140,5,9,141,160,6,9,161,180,7,10,181,200,8,12,201,248,1,12]);
const D_E=new Uint8Array([1,100,2,100,3,75,4,75,5,50,6,50,7,30,8,20,9,20,10,20,11,10,12,10]);
const D_F=new Uint8Array([1,1,2,0,2,1,2,0,3,1,3,0,4,1,4,0,5,2,5,0,6,2,6,0,7,3,7,0,8,3,8,0,9,4,9,0,10,5,9,0,11,1,10,0,12,4,10,0]);
const D_G=new Uint8Array([2,3,1,2,4,5,1,3,6,7,1,4,8,9,2,5,10,11,2,6,12,13,3,7,14,15,4,8,16,16,6,8]);
const D_H=new Uint8Array([1,2,1,5,3,4,4,8,5,6,7,12,7,8,7,16,9,9,12,16]);
const D_I=new Uint8Array([1,3,1,6,4,6,4,9,7,9,7,12,10,12,10,16]);
const D_O=new Uint8Array([0,14,28,41,55,71,88,108,125,141,162]);
const D_P=new Uint8Array([10,10,5,10,10,8,5,8,10,10,2,8,2,2,8,8,10,2,10,10,10,10,8,8,10,2,2,2,10,10,10,10,10,10,10,1,10,10,5,2,2,5,15,15,12,10,15,12,2,5,5,1,1,1,1,5,15,10,15,1,1,1,1,1,1,10,10,1,12,1,15,10,15,15,15,10,6,1,1,10,1,10,1,1,1,1,1,1,10,10,10,10,10,15,6,2,2,15,1,1,1,1,1,1,1,1,1,1,5,13,13,10,15,15,15,5,1,1,1,1,1,1,1,1,1,10,10,10,10,10,15,10,10,8,1,1,1,1,1,1,1,15,10,10,10,15,10,8,5,5,1,1,1,1,1,1,1,1,1,1,1,1]);
const D_Q=new Uint8Array([12,14,16,15,7,18,28,23,27,0,29,13,30,31,32,33,34,35,36,22,19,1,7,46,37,38,39,40,140,41,11,42,7,2,43,44,45,49,8,50,51,139,52,53,11,8,16,3,54,47,48,76,55,56,57,139,24,58,16,59,60,61,62,63,64,65,66,67,11,68,20,139,21,69,8,70,71,72,73,74,75,11,77,78,79,80,81,82,139,83,84,85,17,4,25,86,87,11,88,89,90,91,92,93,94,95,96,97,98,99,100,17,5,11,9,10,101,102,103,104,105,106,107,108,109,110,111,112,6,17,11,9,113,114,115,116,117,118,119,120,121,122,123,9,124,17,125,26,10,126,127,128,129,130,131,132,133,134,135,136,137,138]);
const D_R=[
["125G","125G"], ["268G","268G"], ["450G","450G"], ["670G","670G"], ["880G","880G"], ["1500G","1500G"], ["3000G","3000G"],
["Gleeban groat","グビアナどうか"], ["Gleeban guinea","グビアナぎんか"], ["Gleeban gold piece","グビアナきんか"], ["Gold bar","きんかい"],
["Mini medal","ちいさなメダル"], ["Medicinal herb","やくそう"], ["Strong medicine","上やくそう"], ["Evac-u-bell","おもいでのすず"],
["Holy water","せいすい"], ["Magic water","まほうのせいすい"], ["Sage's elixir","けんじゃのせいすい"], ["Antidotal herb","どくけしそう"],
["Strong antidote","上どくけしそう"], ["Narspicious","あやかしそう"], ["Mystifying mixture","おかしなくすり"], ["Superior medicine","いやしそう"],
["Moonwort bulb","まんげつそう"], ["Panacea","ばんのうぐすり"], ["Perfect panacea","超ばんのうぐすり"], ["Yggdrasil leaf","せかいじゅのは"],
["Chimaera wing","キメラのつばさ"], ["Oaken club","こんぼう"], ["Pop socks","ニーソックス"], ["Silver bracelets","ぎんのリスト"],
["Bunny tail","うさぎのおまもり"], ["Royal soil","まりょくの土"], ["Lava lump","ようがんのカケラ"], ["Angel bell","天使のすず"],
["Silver platter","シルバートレイ"], ["Fisticup","げんこつダケ"], ["Iron nails","てつのクギ"], ["Gold ring","きんのゆびわ"],
["Gold bracer","きんのブレスレット"], ["Iron mask","てっかめん"], ["Toad oil","ガマのあぶら"], ["Fisticup","げんこつダケ"],
["Iron ore","てっこうせき"], ["Slime shield","スライムトレイ"], ["Corundum","ルビーのげんせき"], ["Rockbomb shard","ばくだん石"],
["Flintstone","つけもの石"], ["Mirrorstone","かがみ石"], ["Resurrock","命の石"], ["Strength ring","ちからのゆびわ"],
["Agility ring","はやてのリング"], ["Manky mud","どくどくヘドロ"], ["Nectar","花のみつ"], ["Sorcerer's stone","ひらめきのジュエル"],
["Glombolero","ふしぎなボレロ"], ["Saint's ashes","せいじゃのはい"], ["Malicite","うらみのほうじゅ"], ["Hephaestus' flame","ヘパイトスのひだね"],
["Muscle belt","あらくれベルト"], ["Maid outfit","メイド服"], ["Thug boots","あらくれブーツ"], ["Thug's mug","あらくれマスク"],
["Maid's mop","ヘッドドレス"], ["Toughie trousers","あらくれズボン"], ["Finessence","ぶどうエキス"], ["Aggressence","とうこんエキス"],
["Dangerous bustier","あぶないビスチェ"], ["Brouhaha boomstick","まてきの杖"], ["Hephaestus' flame","ヘパイトスのひだね"], ["Astral plume","天使のはね"],
["Densinium","ヘビーメタル"], ["Riotous wristbands","ぶしんのリスト"], ["Fingerless gloves","オープンフィンガー"], ["Mythril ore","ミスリルこうせき"],
["Veteran's gloves","古強者のグローブ"], ["Fuddle bow","ゆうわくの弓"], ["Oh-no bow","じごくの弓"], ["Blessed boots","しんかんのブーツ"],
["Skull ring","ドクロのゆびわ"], ["Hela's hammer","まじんのかなづち"], ["Hades' helm","サタンヘルム"], ["Demon whip","あくまのムチ"],
["Saint's ashes","せいじゃのはい"], ["Densinium","ヘビーメタル"], ["Lucida shard","ほしのカケラ"], ["Depressing shoes","しわよせのくつ"],
["Unhappy hat","しわよせのぼうし"], ["Veteran's armour","古強者のよろい"], ["Spellspadrilles","だいまどうシューズ"], ["Veteran's boots","古強者のブーツ"],
["Combat boots","ぶしんのブーツ"], ["She-mage shoes","まじょのブーツ"], ["Trinity tights","しんかんのタイツ"], ["Ruinous shield","はめつの盾"],
["Divine dress","さとりのワンピース"], ["Skull helm","ドクロのかぶと"], ["Matador's gloves","マタドールグラブ"], ["Pandora's box","パンドラボックス"],
["Enchanted stone","せいれいせき"], ["Mythril ore","ミスリルこうせき"], ["Hero spear","えいゆうのやり"], ["Pruning knife","こがらしのダガー"],
["Wyrmwand","ドラゴンの杖"], ["Wizardly whip","カルベロビュート"], ["Beast claws","まじゅうのツメ"], ["Attribeauty","風林火山"],
["Heavy hatchet","ふんさいのおおなた"], ["Megaton hammer","メガトンハンマー"], ["Pentarang","ペンタグラム"], ["Pandora's box","パンドラボックス"],
["Astral plume","天使のはね"], ["Ethereal stone","げんませき"], ["Reckless necklace","しにがみの首かざり"], ["Orichalcum","オリハルコン"],
["Metal slime sword","メタスラの剣"], ["Metal slime spear","メタスラのやり"], ["Metal slime shield","メタスラの盾"], ["Metal slime armour","メタスラよろい"],
["Metal slime helm","メタスラヘルム"], ["Metal slime gauntlets","メタスラのこて"], ["Metal slime sollerets","メタスラブーツ"], ["Pandora's box","パンドラボックス"],
["Reset stone","リサイクルストーン"], ["Evac-u-bell","おもいでのすず"], ["Sainted soma","天使のソーマ"], ["Orichalcum","オリハルコン"],
["Stardust sword","ほしくずのつるぎ"], ["Poker","きしんのまそう"], ["Deft dagger","サウザンドダガー"], ["Bright staff","ひかりの杖"],
["Gringham whip","グリンガムのムチ"], ["Knockout rod","しゅらのこん"], ["Dragonlord claws","竜王のツメ"], ["Critical fan","ひっさつのおうぎ"],
["Bad axe","グレートアックス"], ["Groundbreaker","大地くだき"], ["Meteorang","メテオエッジ"], ["Angel's bow","天使の弓"],
["Mimic","ミミック"], ["Cannibox","ひとくいばこ"]
];

function lcg(seed) {const r = new tkg.LCG(seed);r.next();return r.seed;}
function atFromRng(rng) {return (rng >>> 16) & 0x7FFF;}

function row4(t,rows,v,dft) {
  for (let i=0;i<rows;i++) {const b=i*4;if (v>=t[b]&&v<=t[b+1]) return[t[b+2],t[b+3]];}
  return dft;
}
function rowsHit(t,rows,lo,hi,v) {
  for (let k=lo;k<=hi;k++) {const [a,b]=row4(t,rows,k,NO_ROW);if (v>=a&&v<=b) return true;}
  return false;
}
const NO_ROW=[1,0];

function selectChestItem(rank, roll) {
  const start = D_O[rank-1], end = D_O[rank];
  let weight = 0;
  for (let i = start; i < end; i++) {
    weight += D_P[i];
    if (roll < weight) return D_R[D_Q[i]];
  }
  return null;
}

function tkgFloor(seed, index1) {
  const fd = overrides.floor(seed, index1);
  if (!fd.layout) {
    const ctx = fd.context, {grid, width, height} = fd.info;
    const spots = (ctx.field_0._chestCoords || []).slice(0, ctx.field_0.chestCount).map(c => ({x: c.x, y: c.y}));
    fd.layout = {index: index1, width, height, grid, up: ctx.upStairs, down: ctx.downStairs, spots, cache: {}};
  }
  return fd.layout;
}

const randomFrom = seed => new tkg.LCG(seed >>> 0);
const rollBetween = (r, lo, hi) => lo + r.next() % (hi - lo + 1);
function rollInRow(r, table, rows, key) {
  const range = row4(table, rows, key, null);
  return range ? rollBetween(r, range[0], range[1]) : 0;
}
const rollScaled = (r, n) => (Math.fround(r.next() - 1) * n / 32767) >>> 0;

function rollBoss(r, rank) {
  const range = row4(D_D, 9, rank, null);
  if (!range) return 0;
  const weight = boss => D_E[(boss - 1) * 2 + 1];
  let total = 0;
  for (let boss = range[0]; boss <= range[1]; boss++) total += weight(boss);
  let x = r.next() % total;
  for (let boss = range[0]; boss <= range[1]; boss++) {
    if (x < weight(boss)) return boss;
    x -= weight(boss);
  }
  return 0;
}

function rollChestRank(r, floorMR) {
  const lo = D_F[(floorMR - 1) * 4 + 1], hi = D_F[(floorMR - 1) * 4 + 2];
  return lo + (Math.fround((hi - lo + 1) * Math.fround(r.next() - 1) / 32767) >>> 0);
}

class TreasureMap {
  constructor(seed, rank) {
    Object.assign(this, {seed, rank, env: 0, floorCount: 0, smr: 0, boss: 0, prefix: 0, suffix: 0, lv: 0, locale: 0});
    this.floors = null;
    if (rank < 2 || rank > 248) return;
    const r = randomFrom(seed);
    for (let i = 0; i < 13; i++) r.next();
    this.env = tkg.envIndices[tkg.getEnvironment(seed.toString(16))] + 1;
    this.floorCount = rollInRow(r, D_B, 9, rank);
    this.smr = rollInRow(r, D_C, 8, rank);
    this.boss = rollBoss(r, rank);
    for (let i = 0; i < 12; i++) r.next();
    this.prefix = rollInRow(r, D_H, 5, this.smr);
    this.suffix = rollInRow(r, D_I, 4, this.boss);
    const area = rollInRow(r, D_G, 8, this.floorCount);
    this.lv = Math.max(1, Math.min(99, (this.boss + this.floorCount + this.smr - 4) * 3 + (r.next() % 11 - 5)));
    this.locale = LOCALE_INDEX[(area - 1) * 5 + this.env - 1];
  }

  loadFloors() {
    this.chestRankCounts = new Array(10).fill(0);
    this.floors = [];
    for (let f = 0; f < this.floorCount; f++) {
      const layout = tkgFloor(this.seed, f + 1);
      const floor = Object.assign({}, layout, {chests: layout.spots.map(s => ({x: s.x, y: s.y, rank: 0}))});
      if (f >= 2) {
        const r = randomFrom(this.seed + f + 1);
        for (let i = 0; i < floor.chests.length * 2; i++) r.next();
        for (const chest of floor.chests) {
          chest.rank = rollChestRank(r, this.smr + (f >> 2));
          this.chestRankCounts[chest.rank - 1]++;
        }
      }
      this.floors.push(floor);
    }
  }

  chestItems(f, sec) {
    const floor = this.floors[f], r = randomFrom(floor.index + this.seed + sec);
    return floor.chests.map(chest => {
      const item = selectChestItem(chest.rank, rollScaled(r, 100));
      return item === null ? null : item[0];
    });
  }
  chestItem(f, i, sec) {return this.chestItems(f, sec)[i];}

  bossName(L) {
    if (BOSS_NAMES[this.boss]) return BOSS_NAMES[this.boss][L];
    return L ? "不明" : "Unknown";
  }
  mapName(L) {
    if (!this.floorCount) return "Unknown";
    const p = PREFIX_NAMES[this.prefix][L], s = SUFFIX_NAMES[this.suffix][L], l = LOCALE_NAMES[this.locale][L];
    if (L) return `${p}${s}の${l}Lv${this.lv}`;
    return `${p} ${l} of ${s} Lv.${this.lv}`;
  }
}

const MONSTER_DB = {
  "008":{en:"Lost Soul",jp:"さまようたましい"},
  "00B":{en:"Mushroom Mage",jp:"マージマタンゴ"},
  "012":{en:"Sootheslime",jp:"ベホイムスライム"},
  "013":{en:"Cureslime",jp:"ベホマスライム"},
  "015":{en:"Robo-robin",jp:"アイアンクック"},
  "01B":{en:"Liquid Metal Slime",jp:"はぐれメタル"},
  "02A":{en:"Raving Lunatick",jp:"メーダロード"},
  "02E":{en:"Hell Niño",jp:"ヒートギズモ"},
  "02F":{en:"Freezing Fog",jp:"フロストギズモ"},
  "031":{en:"Grim Grinner",jp:"ダークホビット"},
  "034":{en:"Sluggernaut",jp:"スーパーテンツク"},
  "035":{en:"Sluggerslaught",jp:"ラストテンツク"},
  "036":{en:"Pink Sanguini",jp:"ピンクモーモン"},
  "037":{en:"Genie Sanguini",jp:"マポレーナ"},
  "03D":{en:"Salamarauder",jp:"かいぞくウーパー"},
  "03E":{en:"Axolhotl",jp:"ウパパロン"},
  "040":{en:"Bagma",jp:"ようがんピロー"},
  "04D":{en:"Gem Jamboree",jp:"ゴールデントーテム"},
  "051":{en:"Giddy Gastropog",jp:"メダパニつむり"},
  "052":{en:"Gloomy Gastropog",jp:"ダークデンデン"},
  "053":{en:"Earthenwarrior",jp:"はにわナイト"},
  "056":{en:"Skeleton Soldier",jp:"死霊の騎士"},
  "057":{en:"Dark Skeleton",jp:"影の騎士"},
  "059":{en:"Diethon",jp:"ヘルバイパー"},
  "05D":{en:"Belisha Beakon",jp:"アカイライ"},
  "062":{en:"Teaky Mask",jp:"トーテムキラー"},
  "068":{en:"Ghoul",jp:"グール"},
  "076":{en:"Bomboulder",jp:"メガザルロック"},
  "080":{en:"Live Lava",jp:"マグマロン"},
  "086":{en:"Sorcerer",jp:"ようじゅつし"},
  "097":{en:"Blastoad",jp:"キャノンキング"},
  "0AA":{en:"Red Dragon",jp:"レッドドラゴン"},
  "0AB":{en:"Rashaverak",jp:"アンドレアル"},
  "0B0":{en:"Drakulord",jp:"ドラゴン・ウー"},
  "0B2":{en:"Killing Machine",jp:"キラーマシン"},
  "0B5":{en:"Metal King Slime",jp:"メタルキング"},
  "0B8":{en:"Darkonium Slime",jp:"スライムマデュラ"},
  "0B9":{en:"Gem Slime",jp:"ゴールデンスライム"},
  "0C3":{en:"Fright Knight",jp:"ナイトリッチ"},
  "0C7":{en:"Bird of Terrordise",jp:"れんごくまちょう"},
  "0D7":{en:"Godsteed",jp:"レジェンドホース"},
  "0E4":{en:"AU-1000",jp:"ゴールドマジンガ"},
  "0EC":{en:"Geothaum",jp:"あんこくまじん"},
  "0F0":{en:"Mandrake Monarch",jp:"まかいファイター"},
};

const G_VALUES = {
  1: [0,116,132,128,128,144,132,140,124,128,124,132,140],
  2: [0,124,120,116,132,136,128,136,140,136,128,128,136],
  3: [0,108,132,116,148,128,128,128,128,136,120,120,116],
  4: [0,140,132,132,128,140,144,124,128,136,128,124,124],
  5: [0,128,128,112,128,128,132,128,136,140,136,140,136]
};
const ONLY_MONSTERS = {
  1: ["","00B","036","034","076","052","02F","04D","037","035","0B5","035","0D7"],
  2: ["","053","02A","040","034","062","097","01B","035","035","04D","0B9","0E4"],
  3: ["","008","012","068","056","031","0B2","02F","05D","0B8","0B9","0EC","0EC"],
  4: ["","03D","051","059","013","057","057","037","0B5","0F0","0F0","0B0","0B0"],
  5: ["","03E","086","015","01B","080","02E","0AA","0C3","0B5","0C7","0AB","0AB"]
};

function matchesOnlyMonFloor(env,floorMR,name){return MONSTER_DB[ONLY_MONSTERS[env][floorMR]].en===name;}

const elistLU = new Uint8Array(256);

function floorMRAt(baseMR,f) {return Math.min(12,baseMR+(f>>2));}

function getMonsterDisplayName(hx) {
  const m = MONSTER_DB[hx];
  return m ?(m.en) : hx;
}

function elistTileStats(floor) {
  const open = (x, y) => overrides.isOpenTile(floor.grid, x, y);
  let W = 0, X = 0;
  for (let y=0;y<floor.height;y++) {
    for (let x=0;x<floor.width;x++) {
      if (!open(x, y)) continue;
      const LU = (x>0 && open(x-1, y) ? 1 : 0) + (y>0 && open(x, y-1) ? 1 : 0);
      elistLU[W++] = LU;
      X += LU;
    }
  }
  const C = W*16+X*8;
  if (C <= 4128) return {A:4896+C, B:X, D:0};
  const B = (9016-4896-W*16)>>3;
  let B_pool = B, i = 0;
  while (i<W && B_pool>0) B_pool -= elistLU[i++];
  return {A:9016, B, D:W-i};
}

function getFloorElistInfo(map,f) {
  const envType = map.env;
  const floorMR = floorMRAt(map.smr,f);

  const gArr = G_VALUES[envType];
  const G = gArr ? gArr[floorMR] : 0;

  const floor = map.floors[f];
  const {A,B,D} = floor.cache.elist ||(floor.cache.elist = elistTileStats(floor));

  const isIce10_12 =(envType === 3 && floorMR >= 10 && floorMR <= 12);
  const isRuins3 =(envType === 2 && floorMR === 3);
  const isIce1 =(envType === 3 && floorMR === 1);

  const F = (isIce10_12 || isRuins3 || isIce1) ? 7 : 8;
  const ElistOfs = A+4+(B*8)+(D*4)+(F*20)+(F*8)+G;

  let state = null;

  if (ElistOfs<=0x2B30) {
    if (D !== 0) state = EL_P;
  } else if (ElistOfs>=0x2B34) {
    const onlyMonId = ONLY_MONSTERS[envType] && ONLY_MONSTERS[envType][floorMR];
    const onlyMon = MONSTER_DB[onlyMonId] ? getMonsterDisplayName(onlyMonId) : "Unknown";
    const isExc2 = (envType===2&&floorMR===7)||(envType===5&&(floorMR===3||floorMR===4))||(envType===3&&floorMR===2)||(envType===4&&floorMR===4);
    const isExc5 =(envType===1&&floorMR===1);
    const EL_diff = Math.floor((ElistOfs-0x2B34)/20);
    switch (EL_diff) {
      case 0: state = F===7 ? (D!== 0?EL_P:null) : EL_4;break;
      case 1: state = EL_3;break;
      case 2: state = isExc5 ? EL_3+EL_NP : EL_2;break;
      case 3: state = isExc5 ? EL_3+EL_NM : `${onlyMon}${EL_ONLY}`;break;
      case 4: state = isExc5 ? EL_3+EL_NC : (isIce1||isExc2?`${onlyMon}${EL_ONLY}${EL_NP}`:EL_0);break;
      case 5: state = isExc5 ? EL_2+EL_NC : (isIce1||isExc2?`${onlyMon}${EL_ONLY}${EL_NM}`:EL_0+EL_NP);break;
      case 6: state = (isIce1||isExc2||isExc5) ? `${onlyMon}${EL_ONLY}${EL_NC}` : EL_0+EL_NM;break;
      default: state = EL_0+EL_NC;break;
    }
  }
  return{state};
}

const elistClassCache = new Map();
function classifyElistState(st) {
  st = ''+st;
  let c = elistClassCache.get(st);
  if (c) return c;
  if (st.includes(EL_0) && !st.includes(EL_P)) c = {kind:'none'};
  else if (st.includes(EL_ONLY)) c = {kind:'only'};
  else if (st.includes(EL_4)) c = {kind:'reduced',count:4};
  else if (st.includes(EL_3)) c = {kind:'reduced',count:3};
  else if (st.includes(EL_2)) c = {kind:'reduced',count:2};
  else if (st.includes(EL_P)) c = {kind:'partial'};
  else c = {kind:'normal'};
  elistClassCache.set(st, c);
  return c;
}

const calcPointWalkCost = overrides && overrides.calcPointWalkCost;

function pointWalk(eng,f,x,y,gx,gy){
  const c=calcPointWalkCost(eng,f,x,y,gx,gy);
  return c===null?null:{cost:c,legs:[{f,from:[x,y],to:[gx,gy]}]};
}
const joinWalks=(...ws)=>ws.some(w=>w===null)?null:{cost:ws.reduce((a,w)=>a+w.cost,0),legs:[].concat(...ws.map(w=>w.legs))};
const NO_WALK={cost:0,legs:[]};
function reportWalk(w){
  if(overrides&&overrides.onRoute)overrides.onRoute(w);
  return w===null?null:w.cost;
}

function walkUpToFloor(eng,upTo){
  const parts=[];
  for(let f=0;f<upTo;f++){const fl=eng.floors[f];parts.push(pointWalk(eng,f,fl.up.x,fl.up.y,fl.down.x,fl.down.y));}
  return joinWalks(NO_WALK,...parts);
}

const listVisitOrders=(n)=>n===2?[[0,1],[1,0]]:[Array.from({length:n},(_,i)=>i)];

function calcSameFloorChestChainCost(eng,floor,boxes){
  const sum=walkUpToFloor(eng,floor);
  if(sum===null)return reportWalk(null);
  const fl=eng.floors[floor];
  const n=boxes.length;
  const px=[fl.up.x],py=[fl.up.y];
  for(const b of boxes){px.push(fl.chests[b].x);py.push(fl.chests[b].y);}
  const dist=[];
  for(let i=0;i<=n;i++){
    dist[i]=[];
    for(let j=1;j<=n;j++) dist[i][j]=(i===j)?0:calcPointWalkCost(eng,floor,px[i],py[i],px[j],py[j]);
  }
  let best=null,bestOrder=null;
  const walk=(rest,cur,cost,order)=>{
    if(best!==null&&cost>=best)return;
    if(rest.length===0){best=cost;bestOrder=order;return;}
    for(let k=0;k<rest.length;k++){
      const leg=dist[cur][rest[k]];
      if(leg===null)continue;
      walk(rest.slice(0,k).concat(rest.slice(k+1)),rest[k],cost+leg,order.concat(rest[k]));
    }
  };
  walk(boxes.map((_,i)=>i+1),0,0,[]);
  if(best===null)return reportWalk(null);
  const legs=[];
  let cur=0;
  for(const i of bestOrder){legs.push({f:floor,from:[px[cur],py[cur]],to:[px[i],py[i]]});cur=i;}
  return reportWalk({cost:sum.cost+best,legs:sum.legs.concat(legs)});
}

function crossFloorWalk(eng,f,x,y,g,gx,gy){
  if(f===g)return pointWalk(eng,f,x,y,gx,gy);
  const ff=eng.floors[f],fg=eng.floors[g];
  if(g===f+1)return joinWalks(pointWalk(eng,f,x,y,ff.down.x,ff.down.y),pointWalk(eng,g,fg.up.x,fg.up.y,gx,gy));
  return joinWalks(pointWalk(eng,f,x,y,ff.up.x,ff.up.y),pointWalk(eng,g,fg.down.x,fg.down.y,gx,gy));
}

function calcCrossFloorChestRouteCost(eng,wpFloor,wpIdx,targets){
  const prefix=walkUpToFloor(eng,wpFloor);
  if(prefix===null)return reportWalk(null);
  const fl=eng.floors[wpFloor];
  const wpPts=wpIdx.map(b=>[fl.chests[b].x,fl.chests[b].y]);
  const targetOrders=listVisitOrders(targets.length);
  let best=null;
  for(const ord of listVisitOrders(wpPts.length)){
    let cx=fl.up.x,cy=fl.up.y,wp=NO_WALK;
    for(const oi of ord){
      wp=joinWalks(wp,pointWalk(eng,wpFloor,cx,cy,wpPts[oi][0],wpPts[oi][1]));
      if(wp===null)break;
      cx=wpPts[oi][0];cy=wpPts[oi][1];
    }
    if(wp===null)continue;
    let segBest=null;
    for(const tOrd of targetOrders){
      let f=wpFloor,x=cx,y=cy,seg=NO_WALK;
      for(const ti of tOrd){
        const t=targets[ti];
        seg=joinWalks(seg,crossFloorWalk(eng,f,x,y,t.g,t.gx,t.gy));
        if(seg===null)break;
        f=t.g;x=t.gx;y=t.gy;
      }
      if(seg!==null&&(segBest===null||seg.cost<segBest.cost))segBest=seg;
    }
    if(segBest===null)continue;
    const total=wp.cost+segBest.cost;
    if(best===null||wp.cost<best.wp||(wp.cost===best.wp&&total<best.total))best={wp:wp.cost,total,legs:wp.legs.concat(segBest.legs)};
  }
  return reportWalk(best===null?null:{cost:prefix.cost+best.total,legs:prefix.legs.concat(best.legs)});
}

const RANKS = {
  "02":{fqMin:2,fqMax:55},
  "38":{fqMin:56,fqMax:60},
  "3D":{fqMin:61,fqMax:75},
  "4C":{fqMin:76,fqMax:80},
  "51":{fqMin:81,fqMax:100},
  "65":{fqMin:101,fqMax:120},
  "79":{fqMin:121,fqMax:140},
  "8D":{fqMin:141,fqMax:160},
  "A1":{fqMin:161,fqMax:180},
  "B5":{fqMin:181,fqMax:200},
  "C9":{fqMin:201,fqMax:220},
  "DD":{fqMin:221,fqMax:248}
};

const BQ_MIN = 2, BQ_MAX = 248;
const LOCATION_SEED_MAX = 0x7FFF;

const LOCATION_FQ_BANDS = [
  {fqMin:2,fqMax:50,locationMax:47},
  {fqMin:51,fqMax:80,locationMax:131},
  {fqMin:81,fqMax:248,locationMax:150}
];

const QUEST015 = "Quest 015";
const QUEST015_EXC = {seed:0x0032,fq:0x02,loc:5,bqFill:2};
const isQuest015InFQRange = (seed,fqMin,fqMax) => seed === QUEST015_EXC.seed && QUEST015_EXC.fq >= fqMin && QUEST015_EXC.fq <= fqMax;

const BQ_MODULO = new Int32Array(256);
const BQ_TENTH = new Float64Array(256);
const BQ_FQ_LO = new Int32Array(256);
const BQ_FQ_HI = new Int32Array(256);

function hasConditionValue(raw) {
  return raw != null && String(raw).trim() !== "";
}

function parseBaseQuality(raw) {
  if (!hasConditionValue(raw)) return null;
  const value = Number(String(raw).trim());
  return Number.isInteger(value) && value >= BQ_MIN && value <= BQ_MAX ? value : NaN;
}

function parseLocationCode(raw) {
  if (!hasConditionValue(raw)) return null;
  const text = String(raw).trim();
  if (!/^[0-9A-Fa-f]{1,2}$/.test(text)) return NaN;
  const value = parseInt(text,16);
  return value >= 0x01 && value <= 0x96 ? value : NaN;
}

function getLocationBQFilters(conds) {
  const location = parseLocationCode(conds && conds.location);
  const baseQ = parseBaseQuality(conds && conds.bq);
  return {location, baseQ, valid: !Number.isNaN(location) && !Number.isNaN(baseQ)};
}

function getLocationMax(finalQuality) {
  for (const band of LOCATION_FQ_BANDS) if (finalQuality <= band.fqMax) return band.locationMax;
}

function locationFromR3(r3,finalQuality) {return (r3 % getLocationMax(finalQuality)) + 1;}

function calcFinalQuality(baseQ,r1) {
  const final = baseQ + Math.trunc(r1 % BQ_MODULO[baseQ] - BQ_TENTH[baseQ]);
  return final < BQ_MIN ? BQ_MIN : final > BQ_MAX ? BQ_MAX : final;
}

for (let b = BQ_MIN; b <= BQ_MAX; b++) {
  const m = Math.floor(b/10)*2+1;
  BQ_MODULO[b] = m;
  BQ_TENTH[b] = b/10;
  let lo = BQ_MAX, hi = BQ_MIN;
  for (let r = 0; r < m; r++) {
    const f = calcFinalQuality(b, r);
    if (f < lo) lo = f;
    if (f > hi) hi = f;
  }
  BQ_FQ_LO[b] = lo;
  BQ_FQ_HI[b] = hi;
}

const bqScanRangeCache = {};
function getBaseQScanRange(fqMin,fqMax) {
  const key = fqMin + ':' + fqMax;
  let r = bqScanRangeCache[key];
  if (!r) {
    let lo = BQ_MIN, hi = BQ_MAX;
    while (lo <= BQ_MAX && BQ_FQ_HI[lo] < fqMin) lo++;
    while (hi >= BQ_MIN && BQ_FQ_LO[hi] > fqMax) hi--;
    r = bqScanRangeCache[key] = {lo,hi};
  }
  return r;
}

let SEED_TO_TIMERS_CACHE = null;

function getSeedTimers(seed) {
  if (!SEED_TO_TIMERS_CACHE) {
    SEED_TO_TIMERS_CACHE = {};
    for (let t = 0; t < 65536; t++) {
      const s = atFromRng(lcg(lcg(t)));
      (SEED_TO_TIMERS_CACHE[s] || (SEED_TO_TIMERS_CACHE[s] = [])).push(t);
    }
  }
  return SEED_TO_TIMERS_CACHE[seed] || [];
}

function timerToR1R3(timer) {
  const x1 = lcg(timer);
  return {r1:atFromRng(x1),r3:atFromRng(lcg(lcg(x1)))};
}

function calcLocations(seed,rStr) {
  const {fqMin,fqMax} = RANKS[rStr] || {fqMin:BQ_MIN,fqMax:BQ_MAX};
  const seenLocations = {}, outputOrder = [];
  const addLoc = (timer,loc,bqs) => {
    let set = seenLocations[loc];
    if (!set) {
      set = seenLocations[loc] = new Set();
      outputOrder.push({timer,location:loc,minBq:bqs[0]});
    }
    for (const bq of bqs) set.add(bq);
  };
  const scan = getBaseQScanRange(fqMin,fqMax);
  for (const timer of getSeedTimers(seed)) {
    const {r1,r3} = timerToR1R3(timer);
    const locToBq = {};
    for (let baseQ = scan.lo; baseQ <= scan.hi; baseQ++) {
      const finalQ = calcFinalQuality(baseQ,r1);
      if (finalQ < fqMin || finalQ > fqMax) continue;
      const calcLoc = locationFromR3(r3,finalQ);
      (locToBq[calcLoc] || (locToBq[calcLoc] = [])).push(baseQ);
    }
    for (const loc in locToBq) addLoc(timer,+loc,locToBq[loc]);
  }
  if (isQuest015InFQRange(seed,fqMin,fqMax)) addLoc(QUEST015,QUEST015_EXC.loc,[QUEST015_EXC.bqFill]);

  outputOrder.sort((a, b) => {
    if (a.timer === QUEST015) return 1;
    if (b.timer === QUEST015) return -1;
    return a.timer !== b.timer ? a.timer - b.timer : a.minBq - b.minBq;
  });
  return {outputOrder, seenLocations};
}

let _cachedLocData = null, _cachedLocSeed = null, _cachedLocRankKey = null;

function resetLocationCache() {_cachedLocData = _cachedLocSeed = _cachedLocRankKey = null;}

function getLocDataCached(seed,targetRankKey) {
  if (!Number.isInteger(seed) || seed < 0 || seed > LOCATION_SEED_MAX || targetRankKey == null) return null;
  if (!_cachedLocData || _cachedLocSeed !== seed || _cachedLocRankKey !== targetRankKey) {
    _cachedLocData = calcLocations(seed, targetRankKey);
    _cachedLocSeed = seed;
    _cachedLocRankKey = targetRankKey;
  }
  return _cachedLocData;
}

function matchesLocationBQ(locData,locNum,targetLocNum,targetBqNum) {
  const bqs = locData && locData.seenLocations[locNum];
  return !!bqs
    &&(targetLocNum === null || locNum === targetLocNum)
    &&(targetBqNum === null || bqs.has(targetBqNum));
}

function hex(n, width) {return n.toString(16).toUpperCase().padStart(width,'0');}

function buildOnlyMonExpectedStr(conds) {
  if (!(conds && conds.onlyMon)) return '';
  return conds.onlyMon + EL_ONLY;
}

function resolveRankKey(rStr,rankNum) {
  return RANKS[rStr] ? rStr : rankNum !== undefined && RANKS[rankNum] ? rankNum : null;
}

function checkBasicConds(searchEngine,conds) {
  if (conds.prefix && searchEngine.prefix != conds.prefix) return false;
  if (conds.suffix && searchEngine.suffix != conds.suffix) return false;
  if (conds.locale && searchEngine.locale != conds.locale) return false;
  if (conds.lv && searchEngine.lv != conds.lv) return false;
  if (conds.env && searchEngine.env != conds.env) return false;
  if (conds.monster && searchEngine.smr != conds.monster) return false;
  if (conds.depth && searchEngine.floorCount != conds.depth) return false;
  if (conds.boss && searchEngine.boss != conds.boss) return false;
  return true;
}

function isCombinedElistMonsterSearch(conds) {
  return !!(conds && conds.onlyMon) && ['2','3','4','PARTIAL_NONE'].includes(conds.elist);
}

function checkOnlyMonPossible(searchEngine,conds) {
  if (!(conds && conds.onlyMon)) return true;
  const baseMR = searchEngine.smr, maxFloorMR = floorMRAt(baseMR, searchEngine.floorCount-1);
  for (let fMR = baseMR; fMR <= maxFloorMR; fMR++) if (matchesOnlyMonFloor(searchEngine.env,fMR,conds.onlyMon)) return true;
  return false;
}

function checkLocationBQ(seed,conds,searchFilterLoc,targetRankKey) {
  const {location,baseQ,valid} = getLocationBQFilters(conds);
  if (!valid) return false;
  if (location === null && baseQ === null && !searchFilterLoc) return true;
  if (seed > LOCATION_SEED_MAX || targetRankKey == null) return false;

  const locData = getLocDataCached(seed, targetRankKey);
  if (!locData || locData.outputOrder.length === 0) return false;
  if (location !== null || baseQ !== null) {
    let found = false;
    for (const o of locData.outputOrder) if (matchesLocationBQ(locData, o.location, location, baseQ)) {found = true;break;}
    if (!found) return false;
  }
  return true;
}

function checkUltimateCondsMatch(engine,seed,targetRankKey,conds,searchFilterLoc) {
  resetLocationCache();
  return checkBasicConds(engine,conds) && checkLocationBQ(seed,conds,searchFilterLoc,targetRankKey);
}

function evalElistFloorHit(searchEngine,f,info,elistCond) {
  const {kind, count} = classifyElistState(info.state);
  const targetCount = kind === 'reduced' ? count : 0;
  return targetCount > 0 && elistCond === String(targetCount)
    || elistCond === 'PARTIAL_NONE' && kind === 'partial'
    || elistCond === 'ONLY' && kind === 'only'
    || elistCond === 'NONE' && kind === 'none'
    || elistCond === 'SIZE_15' && searchEngine.floors[f].width === 15;
}

function noteElistHit(result,f,done) {
  if (done) return false;
  if (result.jumpToFloor === -1) result.jumpToFloor = f;
  return true;
}

function checkElistAndD(searchEngine, conds, _onlyMonExpectedStr) {
  const result = {match:true, jumpToFloor:-1};
  const elist = conds.elist, multi = elist === 'MULTI_SPECIAL';
  if (!(elist || conds.onlyMon)) return result;

  const isCombinedSearch = isCombinedElistMonsterSearch(conds);
  let elistMatched = !elist, onlyMatched = !conds.onlyMon;
  const specials = [];
  const envType = searchEngine.env, baseMR = searchEngine.smr;

  for (let f = 0; f < searchEngine.floorCount; f++) {
    const info = getFloorElistInfo(searchEngine, f);
    if (!info.state) continue;

    const isElistHit = evalElistFloorHit(searchEngine, f, info, elist);
    const onlyHit = !isCombinedSearch && conds.onlyMon && info.state.includes(_onlyMonExpectedStr);
    if (!multi && !isElistHit && !onlyHit) continue;
    if (isCombinedSearch && !matchesOnlyMonFloor(envType, floorMRAt(baseMR, f), conds.onlyMon)) continue;
    if (multi) specials.push(f);

    if (isCombinedSearch) {
      if (noteElistHit(result, f, elistMatched)) elistMatched = onlyMatched = true;
    } else {
      if (elist && !multi && isElistHit && noteElistHit(result, f, elistMatched)) elistMatched = true;
      if (onlyHit && noteElistHit(result, f, onlyMatched)) onlyMatched = true;
    }
  }

  if (multi) {
    elistMatched = specials.length >= 2;
    if (elistMatched && result.jumpToFloor === -1) result.jumpToFloor = specials[0];
  }

  if (!elistMatched || !onlyMatched) result.match = false;
  return result;
}

function rankCanDropInMRRange(r, numMin, numMax) {
  for (let num = numMin; num <= numMax; num++) if (r >= D_F[(num - 1) * 4 + 1] && r <= D_F[(num - 1) * 4 + 2]) return true;
  return false;
}

function getRankSMRInfo(rank, conds) {
  const c = conds || {}, outside = (v, lo, hi) => v < lo || v > hi;

  if (hasConditionValue(c.bq)) {
    const bq = parseBaseQuality(c.bq), rankInfo = RANKS[hex(rank, 2)];
    if (Number.isNaN(bq) || rankInfo && (BQ_FQ_HI[bq] < rankInfo.fqMin || BQ_FQ_LO[bq] > rankInfo.fqMax)) return null;
  }

  const [minSMR, maxSMR] = row4(D_C, 8, rank, [1, 9]);
  if (c.monster && outside(parseInt(c.monster), minSMR, maxSMR)) return null;

  const [floorLo, floorHi] = row4(D_B, 9, rank, [2, 16]);
  if (c.depth && outside(parseInt(c.depth), floorLo, floorHi)) return null;
  if (c.depth2 && parseInt(c.depth2) > floorHi) return null;

  const [minBoss, maxBoss] = row4(D_D, 9, rank, [1, 12]);
  if (c.boss && outside(parseInt(c.boss), minBoss, maxBoss)) return null;

  if (c.lv) {
    const pick = (v, dft) => v ? parseInt(v) : dft, clampLv = v => v < 1 ? 1 : v > 99 ? 99 : v;
    const base = (b, d, s) => (b + d + s - 4) * 3;
    const lvLo = clampLv(base(pick(c.boss, minBoss), pick(c.depth, floorLo), pick(c.monster, minSMR)) - 5);
    const lvHi = clampLv(base(pick(c.boss, maxBoss), pick(c.depth, floorHi), pick(c.monster, maxSMR)) + 5);
    if (outside(parseInt(c.lv), lvLo, lvHi)) return null;
  }

  return {minSMR, maxSMR, maxFloorCount: c.depth ? parseInt(c.depth) : floorHi, minBoss, maxBoss};
}

function filterRanks(ranksToSearch, conds, chestRankGroups, targetFloorOffset) {
  if (!chestRankGroups) {
    if (!getLocationBQFilters(conds).valid) return [];
    if (!conds.onlyMon && !conds.monster && !hasConditionValue(conds.bq) && !conds.hasBoxCond && !conds.prefix && !conds.suffix && !conds.lv && !conds.depth && !conds.depth2 && !conds.boss) return ranksToSearch;
  }

  return ranksToSearch.filter(rank => {
    const info = getRankSMRInfo(rank, conds);
    if (!info) return false;
    const {minSMR, maxSMR, maxFloorCount, minBoss, maxBoss} = info;

    if (chestRankGroups) {
      if (chestRankGroups.length === 0) return true;
      let minFloor = 0, maxFloor = maxFloorCount - 1;
      if (targetFloorOffset != null) {
        minFloor = maxFloor = targetFloorOffset * 4;
        if (maxFloorCount <= minFloor) return false;
      }
      const minNum = floorMRAt(minSMR, minFloor), maxNum = floorMRAt(maxSMR, maxFloor);
      return chestRankGroups.every(group => group.some(r => rankCanDropInMRRange(r, minNum, maxNum)));
    }

    if (conds.prefix && !rowsHit(D_H, 5, minSMR, maxSMR, parseInt(conds.prefix))) return false;
    if (conds.suffix && !rowsHit(D_I, 4, minBoss, maxBoss, parseInt(conds.suffix))) return false;

    const maxFloor = maxFloorCount - 1;
    if (conds.hasBoxCond) {
      const maxPossibleNum = floorMRAt(maxSMR, maxFloor);
      for (let r = 10; r >= 1; r--) if (conds.reqBox[r] > 0 && !rankCanDropInMRRange(r, minSMR, maxPossibleNum)) return false;
    }
    if (!conds.onlyMon) return true;

    const targetEnv = conds.env ? parseInt(conds.env) : 0;
    const smrStart = conds.monster ? parseInt(conds.monster) : minSMR, smrEnd = conds.monster ? parseInt(conds.monster) : maxSMR;
    for (let env = 1; env <= 5; env++) {
      if (targetEnv && env !== targetEnv) continue;
      for (let fMR = 1; fMR <= 12; fMR++) {
        if (!matchesOnlyMonFloor(env,fMR,conds.onlyMon)) continue;
        for (let smr = smrStart; smr <= smrEnd; smr++) if (fMR >= smr && fMR <= floorMRAt(smr, maxFloor)) return true;
      }
    }
    return false;
  });
}

const ITEMS_MILLIONAIRE = ["Hero spear","Pruning knife","Wyrmwand","Wizardly whip","Beast claws","Attribeauty","Heavy hatchet","Megaton hammer","Pentarang","Metal slime sword","Metal slime spear"];
const ITEMS_MILLIONAIRE_BOX3 = ITEMS_MILLIONAIRE.slice(0, 7);
const ITEMS_S_WEAPONS = ["Stardust sword","Poker","Deft dagger","Bright staff","Gringham whip","Knockout rod","Dragonlord claws","Critical fan","Bad axe","Groundbreaker","Meteorang","Angel's bow"];
const ITEM_GROUPS = new Map([['Millionaire', ITEMS_MILLIONAIRE], ['S weapon', ITEMS_S_WEAPONS]]);
function expandItemGroup(v) {return ITEM_GROUPS.get(v) || [v];}
const ITEM_GROUP_JP = {'Millionaire': '大富豪', 'S weapon': 'S武器'};
const ITEM_JP = new Map(D_R);
const itemName = (en, L) => L ? ITEM_GROUP_JP[en] || ITEM_JP.get(en) || en : en;
const dispItem = en => T(en, itemName(en, 1));
const dispText = (text, L) => text.replace(/\uE000([^\uE002]*)\uE002([^\uE001]*)\uE001/g, (_, en, jp) => L ? jp : en);

function getChestRanksForItems(itemNames){
  const ranks=[],want=new Set(itemNames);
  for(let r=1;r<=10;r++){
    for(let i=D_O[r-1];i<D_O[r];i++)if(want.has(D_R[D_Q[i]][0])){ranks.push(r);break;}
  }
  return ranks;
}

function chestCondsMatch(engine,conds){
  if (!conds.hasBoxCond) return true;
  for (let r=10;r>=1;r--) if (conds.reqBox[r]>0 && engine.chestRankCounts[r-1] !== conds.reqBox[r]) return false;
  return true;
}

const fmtStep = v => Number.isInteger(v) ? '' + v : v.toFixed(1);
const fmtStepD = v => v == null ? '—' : fmtStep(v);
const minAstar = arr => {const m = Math.min(...arr.map(v => v == null ? Infinity : v));return m === Infinity ? null : m;};

const CHEST_TIMER_OFFSET = 5;

function itemRankFits(eng, p, conds, offset) {
  const cache = p.rankFits || (p.rankFits = new Map());
  if (!cache.has(eng.rank)) cache.set(eng.rank, filterRanks([eng.rank], conds, [p.chestRanks], offset).length > 0);
  return cache.get(eng.rank);
}

const meetsQuickloadBasicReq = (eng, p, conds) => eng.floorCount >=(p.isB9F ? 9 : 3) && itemRankFits(eng, p, conds, p.isB9F ? 2 : 0);

const ITEM_BASIC_REQS = {
  quickload: meetsQuickloadBasicReq,
  quickload9: meetsQuickloadBasicReq,
  third: (eng, p, conds) => eng.floorCount >=(p.isS3 ? 14 : 4) && itemRankFits(eng, p, conds, p.isS3 ? 3 : 0),
  jfire: eng => eng.smr === 9 && eng.floorCount >= 9,
  tk: eng => eng.floorCount >= 3,
};

const QL_MARK_5 = {sec: 0, mk: '⑤'}, QL_MARK_9 = {sec: 4, mk: '⑨'};
const getQuickloadMark = (p) => (p.qlSec === 0 ? QL_MARK_5 : QL_MARK_9);
const quickloadItemSet = p => p.checkSet || (p.checkSet = new Set(p.checkItems));
const QL_SOLO = {sec: 1, mk: STR_SOLO}, QL_PARTY = {sec: 2, mk: STR_PARTY};

function scanQuickloadFloors(eng, p, modeA, modeB) {
  const checkSet = quickloadItemSet(p), hitTypes = [], multi = [];
  const useB10 = p.isB9F;
  let firstHitFloor = -1, astarBoxes = null;

  for (const f of useB10 ? [8, 9] : p.targetFloors) {
    if (f >= eng.floorCount) continue;
    let boxes = null, fText = '';
    for (let i = 0; i < 2; i++) {
      const mode = i === 0 ? modeA : modeB;
      if (!mode) break;
      const names = eng.chestItems(f, mode.sec), hitIdx = [];
      for (let b = 0; b < names.length; b++) if (checkSet.has(names[b])) hitIdx.push(b);
      if (hitIdx.length < p.reqCount) continue;
      const line = `B${f + 1}F ${mode.mk} x${hitIdx.length}`;
      if (useB10) fText = fText ? fText + ' / ' + line : line;
      else hitTypes.push(line);
      if (boxes === null) boxes = hitIdx;
    }
    if (boxes === null) continue;
    if (useB10) multi.push({floor: f, text: fText, astar: calcSameFloorChestChainCost(eng, f, boxes), isB10: f === 9, isX3: boxes.length > p.reqCount});
    else if (firstHitFloor === -1) {firstHitFloor = f; astarBoxes = boxes;}
  }

  if (useB10) return multi.length > 0 ? {isHit: true, multi} : {isHit:false};
  if (hitTypes.length === 0) return {isHit:false};
  const res = {isHit: true, jumpFloor: firstHitFloor, text: hitTypes.join(' / '), astar: calcSameFloorChestChainCost(eng, firstHitFloor, astarBoxes)};
  if (astarBoxes.length > p.reqCount) res.astarX3 = true;
  return res;
}

function scanWpFirstTwo(eng, fIdx, uniSec, wpSet, hits, soloIdx, partyIdx) {
  const soloNames = eng.chestItems(fIdx, uniSec == null ? 1 : uniSec);
  const partyNames = uniSec == null ? eng.chestItems(fIdx, 2) : soloNames;
  let found = false;
  const limit = Math.min(2, soloNames.length);
  for (let b = 0; b < limit; b++) {
    const s = soloNames[b], pp = partyNames[b];
    const sHit = wpSet.has(s), pHit = wpSet.has(pp);
    if (!sHit && !pHit) continue;
    const t = uniSec != null ? `${uniSec + CHEST_TIMER_OFFSET}s` : (sHit && pHit) ? STR_BOTH : (pHit ? STR_PARTY : STR_SOLO);
    const rName = CHEST_RANK[eng.floors[fIdx].chests[b].rank] || '?';
    hits.push(`B${fIdx + 1}F ${rName}${b + 1}: ${dispItem(pHit ? pp : s)} (${t})`);
    if (sHit) soloIdx.push(b);
    if (pHit) partyIdx.push(b);
    found = true;
  }
  return found;
}
const JFIRE_WP_SET = new Set(["Sainted soma"]);
const timerShift = p => p.qlSec == null ? [null, 0] : [p.qlSec, p.qlSec - 2];

function getWpChestCases(wpPartyIdx, wpSoloIdx) {
  const same = wpPartyIdx.length === wpSoloIdx.length && wpPartyIdx.every((v, i) => v === wpSoloIdx[i]);
  if (same) return wpPartyIdx.length ? [wpPartyIdx] : [];
  const cs = [];
  if (wpPartyIdx.length) cs.push(wpPartyIdx);
  if (wpSoloIdx.length) cs.push(wpSoloIdx);
  return cs;
}

function setRouteCosts(result, costs) {
  result.astar = minAstar(costs);
  if (costs.length > 1) result.astarText = costs.map(fmtStepD).join(' / ');
}

function setWpTargetAstar(eng, o, wpFloor, fIdx, wpPartyIdx, wpSoloIdx) {
  const c3 = eng.floors[fIdx].chests[2], tgt = [{g: fIdx, gx: c3.x, gy: c3.y}];
  setRouteCosts(o, getWpChestCases(wpPartyIdx, wpSoloIdx).map(bx => calcCrossFloorChestRouteCost(eng, wpFloor, bx, tgt)));
}

function checkTKThirdChest(eng, floor, checkSec, laterSec, targets, laterTargets) {
  let valid = false, item = "", rank = "";
  if (eng.floorCount > floor && eng.floors[floor].chests.length >= 3) {
    item = eng.chestItem(floor, 2, checkSec);
    rank = CHEST_RANK[eng.floors[floor].chests[2].rank] || '?';
    valid = targets.includes(item) && !laterTargets.includes(eng.chestItem(floor, 2, laterSec));
  }
  return {valid, item, rank};
}

const DUNGEON_CHECKERS = {

  quickload: (eng, p) => scanQuickloadFloors(eng, p, QL_SOLO, QL_PARTY),

  quickload9: (eng, p) => scanQuickloadFloors(eng, p, getQuickloadMark(p)),

  third: (eng, p) => {
    const [f1, f2] = p.targetFloors;
    if (eng.floors[f1].chests.length < 3 || eng.floors[f2].chests.length < 3) return {isHit:false};
    if (p.isS3 &&(eng.floors[f1].chests[2].rank !== 10 || eng.floors[f2].chests[2].rank !== 10)) return {isHit:false};
    const p1 = eng.chestItem(f1, 2, 2), p2 = eng.chestItem(f2, 2, 2);
    const r1 = CHEST_RANK[eng.floors[f1].chests[2].rank] || '?', r2 = CHEST_RANK[eng.floors[f2].chests[2].rank] || '?';
    if (!p.checkItems.includes(p1) || !p.checkItems.includes(p2)) return {isHit:false};
    const res = {
      isHit: true, jumpFloor: f1,
      text: `B${f1 + 1}F ${r1}3: ${dispItem(p1)} / B${f2 + 1}F ${r2}3: ${dispItem(p2)}`
    };
    const up1 = eng.floors[f1].up, c1 = eng.floors[f1].chests[2], c2 = eng.floors[f2].chests[2];
    const prefix = walkUpToFloor(eng, f1);
    const forward = reportWalk(joinWalks(
      prefix,
      pointWalk(eng, f1, up1.x, up1.y, c1.x, c1.y),
      crossFloorWalk(eng, f1, c1.x, c1.y, f2, c2.x, c2.y)
    ));
    const reverse = reportWalk(joinWalks(
      prefix,
      crossFloorWalk(eng, f1, up1.x, up1.y, f2, c2.x, c2.y),
      crossFloorWalk(eng, f2, c2.x, c2.y, f1, c1.x, c1.y)
    ));
    setRouteCosts(res, [forward, reverse]);
    return res;
  },

  jfire: (eng, p) => {
    const [uniSec, shift] = timerShift(p);
    const SOMA = "Sainted soma", ELIXIR = "Sage's elixir";

    const scanWp = (wpFloor, thirdFloors, chooseShortest) => {
      if (wpFloor >= eng.floorCount) return null;
      const wpBoxCount = eng.floors[wpFloor].chests.length;
      const wpHits = [], wpSoloIdx = [], wpPartyIdx = [];
      const wpMet = scanWpFirstTwo(eng, wpFloor, uniSec, JFIRE_WP_SET, wpHits, wpSoloIdx, wpPartyIdx);

      if (!wpMet ||(wpBoxCount >= 3 && eng.chestItem(wpFloor, 2, 2 + shift) === SOMA)) return null;

      let best = null;
      for (const fIdx of thirdFloors) {
        if (fIdx >= eng.floorCount || eng.floors[fIdx].chests.length < 3 || eng.floors[fIdx].chests[2].rank !== 10) continue;
        const pItem = eng.chestItem(fIdx, 2, 2 + shift);
        if (pItem !== SOMA && pItem !== ELIXIR) continue;
        const target = {det: `B${fIdx + 1}F S3: ${dispItem(pItem)}`};
        setWpTargetAstar(eng, target, wpFloor, fIdx, wpPartyIdx, wpSoloIdx);
        if (!best || (target.astar != null && (best.astar == null || target.astar < best.astar))) best = target;
        if (!chooseShortest) break;
      }
      if (!best) return null;
      const res = {isHit: true, jumpFloor: wpFloor, text: `${wpHits.join(' / ')} / ${best.det}`, astar: best.astar};
      if (best.astarText !== undefined) res.astarText = best.astarText;
      return res;
    };

    const main = scanWp(8, [8, 9], false);

    const extra = scanWp(9, [8, 9, 10], true);
    const multi = [];
    if (main) multi.push(Object.assign({floor: 8, isJfireB10: false}, main));
    if (extra) multi.push(Object.assign({floor: 9, isJfireB10: true}, extra));
    return multi.length > 0 ? {isHit: true, multi} : {isHit:false};
  },

  tk: (eng, p) => {
    const wpSet = p.wpSet || (p.wpSet = new Set(p.wpTargets)), wpHits = [], wpSoloIdx = [], wpPartyIdx = [];
    const [uniSec, shift] = timerShift(p);
    const checkWp = fIdx => fIdx < eng.floorCount && scanWpFirstTwo(eng, fIdx, uniSec, wpSet, wpHits, wpSoloIdx, wpPartyIdx);

    if (p.isMonsterBox) {
      if (!checkWp(2) || eng.floors[2].chests.length < 3) return {isHit:false};
      const b3Rank = CHEST_RANK[eng.floors[2].chests[2].rank] || '?';
      for (let s = p.minSec + shift; s <= p.maxSec + shift; s++) {
        if (eng.chestItem(2, 2, s) !== p.targetItem) continue;
        const matDet = `B3F ${b3Rank}3 (${s + CHEST_TIMER_OFFSET}s): ${dispItem(p.targetItem)}`;
        const res = {isHit: true, jumpFloor: 2, text: `${wpHits.join(' / ')} / ${matDet}`};
        setWpTargetAstar(eng, res, 2, 2, wpPartyIdx, wpSoloIdx);
        return res;
      }
      return {isHit:false};
    }

    const wpFloor = checkWp(2) ? 2 : checkWp(3) ? 3 : -1;
    if (wpFloor === -1) return {isHit:false};

    const strict = p.strictMatTargets, targetsFor = fl => p.isMillionaire && wpFloor !== fl ? p.broadMatTargets : strict;
    const checkSec = (p.isMillionaire ? 2 : 8) + shift;
    const labelText = p.isMillionaire ? "" : `(${checkSec + CHEST_TIMER_OFFSET}s)`;
    const b3 = checkTKThirdChest(eng, 2, checkSec, 20+shift, targetsFor(2), strict);
    const b4 = checkTKThirdChest(eng, 3, checkSec, 20+shift, targetsFor(3), strict);
    if (!b3.valid && !b4.valid) return {isHit:false};

    const c2Met = b3.valid && b4.valid;
    const det = (name, c) => `${name} ${c.rank}3 ${labelText}: ${dispItem(c.item)}`;
    const matDet = c2Met ? det('B3F', b3) + ' / ' + det('B4F', b4) : b3.valid ? det('B3F', b3) : det('B4F', b4);
    const res = {isHit: true, jumpFloor: wpFloor, text: `${wpHits.join(' / ')} / ${matDet}`};
    const t3 = b3.valid ? {g: 2, gx: eng.floors[2].chests[2].x, gy: eng.floors[2].chests[2].y} : null;
    const t4 = b4.valid ? {g: 3, gx: eng.floors[3].chests[2].x, gy: eng.floors[3].chests[2].y} : null;
    const routes = c2Met ? [[t3], [t4], [t3, t4]] : [[t3 || t4]];
    const cases = getWpChestCases(wpPartyIdx, wpSoloIdx);
    const costs = bx => routes.map(targets => calcCrossFloorChestRouteCost(eng, wpFloor, bx, targets));
    setRouteCosts(res, cases.length === 1 ? costs(cases[0]) : cases.map(bx => minAstar(costs(bx))));
    return res;
  }
};

return {
    TreasureMap, MAP_RANK, CHEST_RANK, hex, resolveRankKey, resetLocationCache,
    checkUltimateCondsMatch, checkOnlyMonPossible, checkElistAndD, chestCondsMatch,
    filterRanks, buildOnlyMonExpectedStr,
    ITEM_BASIC_REQS, DUNGEON_CHECKERS, getChestRanksForItems,
    expandItemGroup, itemName, dispText, b3fThreeItems, ITEMS_MILLIONAIRE, ITEMS_MILLIONAIRE_BOX3, row4, D_C, NO_ROW,
    PREFIX_NAMES, SUFFIX_NAMES, LOCALE_NAMES, ENV_NAMES, BOSS_NAMES, MONSTER_DB, ONLY_MONSTERS,
    LOCATION_SEED_MAX, hasConditionValue, isCombinedElistMonsterSearch, parseLocationCode, parseBaseQuality,
};
}
