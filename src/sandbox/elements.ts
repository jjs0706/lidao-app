export interface ElementDefinition {
  id: string;
  name: string;
  category: string;
  icon: string; // 使用emoji作为图标
  defaultScale: number;
  draggable: boolean;
  rotatable: boolean;
  scalable: boolean;
}

export const elementCategories = [
  { id: 'mythology', name: '神话传说' },
  { id: 'religion', name: '文化宗教' },
  { id: 'nature', name: '自然物质' },
  { id: 'custom', name: '风俗行为' },
  { id: 'shape', name: '颜色形状' },
  { id: 'number', name: '数字方位' },
  { id: 'people', name: '人物人体' },
  { id: 'creature', name: '植物动物' },
  { id: 'building', name: '建筑设施' },
  { id: 'treasure', name: '珍宝器物' }
];

// 辅助函数：创建元素
const createElement = (
  id: string,
  name: string,
  category: string,
  icon: string,
  defaultScale: number = 1
): ElementDefinition => ({
  id,
  name,
  category,
  icon,
  defaultScale,
  draggable: true,
  rotatable: true,
  scalable: true
});

export const elements: ElementDefinition[] = [
  // ========== 1. 神话传说 (25个) ==========
  ...[
    ['dragon', '🐉', '龙'],
    ['phoenix', '🦅', '凤凰'],
    ['unicorn', '🦄', '独角兽'],
    ['fairy', '🧚', '仙女'],
    ['elf', '🧝', '精灵'],
    ['mermaid', '🧜', '美人鱼'],
    ['genie', '🧞', '神灯精灵'],
    ['vampire', '🧛', '吸血鬼'],
    ['zombie', '🧟', '僵尸'],
    ['superhero', '🦸', '超级英雄'],
    ['supervillain', '🦹', '超级反派'],
    ['mage', '🧙', '魔法师'],
    ['ghost', '👻', '幽灵'],
    ['alien', '👽', '外星人'],
    ['robot', '🤖', '机器人'],
    ['monster', '👾', '怪物'],
    ['ogre', '👹', '食人魔'],
    ['goblin', '👺', '哥布林'],
    ['angel', '👼', '天使'],
    ['devil', '😈', '恶魔'],
    ['skull', '💀', '骷髅'],
    ['pirate', '🏴‍☠️', '海盗'],
    ['knight', '⚔️', '骑士'],
    ['crown', '👑', '王冠'],
    ['crystal-ball', '🔮', '水晶球']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'mythology', icon as string)),

  // ========== 2. 文化宗教 (20个) ==========
  ...[
    ['church', '⛪', '教堂'],
    ['mosque', '🕌', '清真寺'],
    ['temple', '🛕', '寺庙'],
    ['synagogue', '🕍', '犹太教堂'],
    ['shinto', '⛩️', '神社'],
    ['kaaba', '🕋', '克尔白'],
    ['prayer-beads', '📿', '念珠'],
    ['menorah', '🕎', '烛台'],
    ['om', '🕉️', '奥姆符号'],
    ['star-of-david', '✡️', '大卫之星'],
    ['cross', '✝️', '十字架'],
    ['peace', '☮️', '和平符号'],
    ['yin-yang', '☯️', '阴阳'],
    ['wheel-of-dharma', '☸️', '法轮'],
    ['latin-cross', '✝️', '拉丁十字'],
    ['orthodox-cross', '☦️', '东正教十字'],
    ['star-and-crescent', '☪️', '星月'],
    ['khanda', '🛕', '坎达'],
    ['dharma-wheel', '☸️', '法轮'],
    ['buddhist-temple', '🛕', '佛教寺庙']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'religion', icon as string)),

  // ========== 3. 自然物质 (30个) ==========
  ...[
    ['sun', '☀️', '太阳'],
    ['moon', '🌙', '月亮'],
    ['star', '⭐', '星星'],
    ['cloud', '☁️', '云'],
    ['rainbow', '🌈', '彩虹'],
    ['mountain', '⛰️', '山'],
    ['volcano', '🌋', '火山'],
    ['desert', '🏜️', '沙漠'],
    ['beach', '🏖️', '海滩'],
    ['island', '🏝️', '岛屿'],
    ['forest', '🌲', '森林'],
    ['palm-tree', '🌴', '棕榈树'],
    ['cactus', '🌵', '仙人掌'],
    ['herb', '🌿', '草药'],
    ['shamrock', '☘️', '三叶草'],
    ['maple', '🍁', '枫叶'],
    ['fallen-leaf', '🍂', '落叶'],
    ['mushroom', '🍄', '蘑菇'],
    ['chestnut', '🌰', '栗子'],
    ['seedling', '🌱', '幼苗'],
    ['evergreen', '🌲', '常青树'],
    ['deciduous', '🌳', '落叶树'],
    ['potted-plant', '🪴', '盆栽'],
    ['bouquet', '💐', '花束'],
    ['cherry-blossom', '🌸', '樱花'],
    ['white-flower', '💮', '白花'],
    ['rose', '🌹', '玫瑰'],
    ['hibiscus', '🌺', '芙蓉'],
    ['sunflower', '🌻', '向日葵'],
    ['blossom', '🌼', '开花']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'nature', icon as string)),

  // ========== 4. 风俗行为 (15个) ==========
  ...[
    ['jack-o-lantern', '🎃', '南瓜灯'],
    ['christmas-tree', '🎄', '圣诞树'],
    ['fireworks', '🎆', '烟花'],
    ['sparkler', '🎇', '仙女棒'],
    ['firecracker', '🧨', '鞭炮'],
    ['balloon', '🎈', '气球'],
    ['party-popper', '🎉', '派对喷花'],
    ['confetti', '🎊', '五彩纸屑'],
    ['tanabata-tree', '🎋', '七夕树'],
    ['pine-decoration', '🎍', '门松'],
    ['japanese-dolls', '🎎', '日本人偶'],
    ['carp-streamer', '🎏', '鲤鱼旗'],
    ['wind-chime', '🎐', '风铃'],
    ['moon-ceremony', '🎑', '赏月'],
    ['gift', '🎁', '礼物']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'custom', icon as string)),

  // ========== 5. 颜色形状 (20个) ==========
  ...[
    ['red-circle', '🔴', '红色圆'],
    ['blue-circle', '🔵', '蓝色圆'],
    ['white-circle', '⚪', '白色圆'],
    ['black-circle', '⚫', '黑色圆'],
    ['red-square', '🟥', '红色方'],
    ['blue-square', '🟦', '蓝色方'],
    ['white-square', '⬜', '白色方'],
    ['black-square', '⬛', '黑色方'],
    ['orange-diamond', '🔶', '橙色菱形'],
    ['blue-diamond', '🔷', '蓝色菱形'],
    ['small-orange-diamond', '🔸', '小橙菱形'],
    ['small-blue-diamond', '🔹', '小蓝菱形'],
    ['red-triangle', '🔺', '红色三角'],
    ['white-medium-star', '⭐', '白色中星'],
    ['glowing-star', '🌟', '发光星'],
    ['sparkles', '✨', '闪光'],
    ['dashed-line', '💨', '虚线'],
    ['collision', '💥', '碰撞'],
    ['sweat-droplets', '💦', '汗滴'],
    ['zzz', '💤', '睡眠']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'shape', icon as string)),

  // ========== 6. 数字方位 (15个) ==========
  ...[
    ['zero', '0️⃣', '零'],
    ['one', '1️⃣', '一'],
    ['two', '2️⃣', '二'],
    ['three', '3️⃣', '三'],
    ['four', '4️⃣', '四'],
    ['five', '5️⃣', '五'],
    ['six', '6️⃣', '六'],
    ['seven', '7️⃣', '七'],
    ['eight', '8️⃣', '八'],
    ['nine', '9️⃣', '九'],
    ['ten', '🔟', '十'],
    ['up-arrow', '⬆️', '上箭头'],
    ['down-arrow', '⬇️', '下箭头'],
    ['left-arrow', '⬅️', '左箭头'],
    ['right-arrow', '➡️', '右箭头']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'number', icon as string)),

  // ========== 7. 人物人体 (25个) ==========
  ...[
    ['baby', '👶', '婴儿'],
    ['child', '🧒', '儿童'],
    ['boy', '👦', '男孩'],
    ['girl', '👧', '女孩'],
    ['person', '🧑', '人'],
    ['man', '👨', '男人'],
    ['woman', '👩', '女人'],
    ['older-person', '🧓', '老人'],
    ['old-man', '👴', '老男人'],
    ['old-woman', '👵', '老女人'],
    ['man-health-worker', '👨‍⚕️', '男医生'],
    ['woman-health-worker', '👩‍⚕️', '女医生'],
    ['man-student', '👨‍🎓', '男学生'],
    ['woman-student', '👩‍🎓', '女学生'],
    ['man-teacher', '👨‍🏫', '男教师'],
    ['woman-teacher', '👩‍🏫', '女教师'],
    ['man-judge', '👨‍⚖️', '男法官'],
    ['woman-judge', '👩‍⚖️', '女法官'],
    ['man-farmer', '👨‍🌾', '男农民'],
    ['woman-farmer', '👩‍🌾', '女农民'],
    ['man-cook', '👨‍🍳', '男厨师'],
    ['woman-cook', '👩‍🍳', '女厨师'],
    ['man-mechanic', '👨‍🔧', '男技工'],
    ['woman-mechanic', '👩‍🔧', '女技工'],
    ['man-office-worker', '👨‍💼', '男白领'],
    ['woman-office-worker', '👩‍💼', '女白领']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'people', icon as string)),

  // ========== 8. 植物动物 (35个) ==========
  ...[
    ['monkey-face', '🐵', '猴脸'],
    ['monkey', '🐒', '猴子'],
    ['gorilla', '🦍', '大猩猩'],
    ['orangutan', '🦧', '猩猩'],
    ['dog-face', '🐶', '狗脸'],
    ['dog', '🐕', '狗'],
    ['guide-dog', '🦮', '导盲犬'],
    ['poodle', '🐩', '贵宾犬'],
    ['wolf', '🐺', '狼'],
    ['fox', '🦊', '狐狸'],
    ['raccoon', '🦝', '浣熊'],
    ['cat-face', '🐱', '猫脸'],
    ['cat', '🐈', '猫'],
    ['black-cat', '🐈‍⬛', '黑猫'],
    ['lion', '🦁', '狮子'],
    ['tiger-face', '🐯', '老虎脸'],
    ['tiger', '🐅', '老虎'],
    ['leopard', '🐆', '豹子'],
    ['horse-face', '🐴', '马脸'],
    ['horse', '🐎', '马'],
    ['unicorn-animal', '🦄', '独角兽'],
    ['zebra', '🦓', '斑马'],
    ['deer', '🦌', '鹿'],
    ['bison', '🦬', '野牛'],
    ['cow-face', '🐮', '牛脸'],
    ['ox', '🐂', '公牛'],
    ['water-buffalo', '🐃', '水牛'],
    ['cow', '🐄', '奶牛'],
    ['pig-face', '🐷', '猪脸'],
    ['pig', '🐖', '猪'],
    ['boar', '🐗', '野猪'],
    ['pig-nose', '🐽', '猪鼻子'],
    ['ram', '🐏', '公羊'],
    ['ewe', '🐑', '母羊'],
    ['goat', '🐐', '山羊']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'creature', icon as string)),

  // ========== 9. 建筑设施 (25个) ==========
  ...[
    ['house-building', '🏠', '房屋'],
    ['house-with-garden', '🏡', '带花园的房子'],
    ['office-building', '🏢', '办公楼'],
    ['japanese-post-office', '🏣', '日本邮局'],
    ['post-office', '🏤', '邮局'],
    ['hospital', '🏥', '医院'],
    ['bank', '🏦', '银行'],
    ['hotel', '🏨', '酒店'],
    ['love-hotel', '🏩', '情侣酒店'],
    ['convenience-store', '🏪', '便利店'],
    ['school', '🏫', '学校'],
    ['department-store', '🏬', '百货商店'],
    ['factory', '🏭', '工厂'],
    ['castle', '🏰', '城堡'],
    ['wedding', '💒', '婚礼'],
    ['tokyo-tower', '🗼', '东京塔'],
    ['statue-of-liberty', '🗽', '自由女神像'],
    ['church-building', '⛪', '教堂建筑'],
    ['mosque-building', '🕌', '清真寺建筑'],
    ['hindu-temple', '🛕', '印度教寺庙'],
    ['synagogue-building', '🕍', '犹太教堂建筑'],
    ['shinto-shrine', '⛩️', '神社建筑'],
    ['kaaba-building', '🕋', '克尔白建筑'],
    ['fountain', '⛲', '喷泉'],
    ['tent', '⛺', '帐篷']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'building', icon as string)),

  // ========== 10. 珍宝器物 (20个) ==========
  ...[
    ['watch', '⌚', '手表'],
    ['mobile-phone', '📱', '手机'],
    ['laptop', '💻', '笔记本电脑'],
    ['keyboard', '⌨️', '键盘'],
    ['desktop-computer', '🖥️', '台式电脑'],
    ['printer', '🖨️', '打印机'],
    ['computer-mouse', '🖱️', '鼠标'],
    ['trackball', '🖲️', '轨迹球'],
    ['joystick', '🕹️', '游戏杆'],
    ['clamp', '🗜️', '夹钳'],
    ['computer-disk', '💽', '电脑磁盘'],
    ['floppy-disk', '💾', '软盘'],
    ['cd', '💿', '光盘'],
    ['dvd', '📀', 'DVD'],
    ['abacus', '🧮', '算盘'],
    ['movie-camera', '🎥', '电影摄影机'],
    ['film-frames', '🎞️', '电影胶片'],
    ['telephone', '☎️', '电话'],
    ['telephone-receiver', '📞', '电话听筒'],
    ['pager', '📟', '寻呼机']
  ].map(([id, icon, name]) => createElement(id as string, name as string, 'treasure', icon as string))
];

export const getElementsByCategory = (categoryId: string): ElementDefinition[] => {
  return elements.filter(element => element.category === categoryId);
};

// 统计元素数量
export const getElementCount = (): number => elements.length;
