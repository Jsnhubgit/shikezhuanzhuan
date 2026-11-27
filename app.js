'use strict';

// 食物数据只包含具体菜名，不连接外部服务。可以在菜单中随时增减候选。
const MENU = [
  {id:'rice', label:'米饭盖饭', icon:'🍚', vibe:'热乎满足', meals:['番茄炒蛋盖饭','宫保鸡丁盖饭','鱼香肉丝盖饭','红烧肉盖饭','青椒肉丝盖饭','土豆炖牛肉饭','咖喱鸡肉饭','咖喱牛肉饭','照烧鸡腿饭','黑椒牛柳饭','香菇滑鸡饭','扬州炒饭','蛋炒饭','腊肠煲仔饭','卤肉饭','排骨饭']},
  {id:'noodle', label:'面条粉面', icon:'🍜', vibe:'嗦面时刻', meals:['番茄鸡蛋面','牛肉拉面','红烧牛肉面','炸酱面','担担面','葱油拌面','麻酱拌面','酸辣粉','螺蛳粉','重庆小面','刀削面','热干面','兰州牛肉面','羊肉泡馍','砂锅米线','过桥米线','桂林米粉','牛腩汤河粉']},
  {id:'chinese', label:'中式炒菜', icon:'🥘', vibe:'家常好味', meals:['番茄炒蛋','鱼香肉丝','宫保鸡丁','青椒肉丝','回锅肉','小炒黄牛肉','麻婆豆腐','地三鲜','酸辣土豆丝','西红柿炖牛腩','可乐鸡翅','香菇炖鸡','蒜蓉西兰花','红烧茄子','水煮肉片','红烧排骨']},
  {id:'hotpot', label:'麻辣汤锅', icon:'🍲', vibe:'热气腾腾', meals:['麻辣烫','骨汤麻辣烫','番茄麻辣烫','麻辣香锅','小火锅','番茄火锅','菌汤火锅','酸菜鱼','烤鱼','冒菜','毛血旺','酸汤肥牛','砂锅炖菜']},
  {id:'buns', label:'饺子包点', icon:'🥟', vibe:'暖胃治愈', meals:['猪肉白菜水饺','韭菜鸡蛋水饺','三鲜水饺','牛肉水饺','鲜虾馄饨','荠菜馄饨','生煎包','小笼包','鲜肉包子','牛肉锅贴','虾饺','叉烧包','手抓饼','肉夹馍','葱油饼']},
  {id:'western', label:'汉堡西式', icon:'🍔', vibe:'快乐加倍', meals:['香辣鸡腿堡','牛肉芝士汉堡','烤鸡汉堡','鸡肉三明治','火腿鸡蛋三明治','金枪鱼三明治','培根芝士披萨','鸡肉披萨','意大利肉酱面','奶油蘑菇意面','黑椒牛排饭','炸鸡薯条','烤鸡卷','芝士汉堡包']},
  {id:'asia', label:'日韩东南亚', icon:'🍱', vibe:'换个口味', meals:['韩式石锅拌饭','韩式泡菜炒饭','韩式炸鸡','海苔饭团','牛肉寿喜烧饭','日式咖喱饭','日式猪排饭','鳗鱼饭','寿司拼盘','日式拉面','冬阴功米粉','泰式咖喱鸡饭','越南牛肉粉','泰式罗勒肉饭','印尼炒饭']},
  {id:'light', label:'清淡轻食', icon:'🥗', vibe:'清爽一下', meals:['鸡胸肉沙拉','金枪鱼沙拉','虾仁蔬菜沙拉','玉米鸡蛋沙拉','荞麦面沙拉','紫菜蛋花汤配饭','蔬菜菌菇汤面','蒸南瓜杂粮饭','清蒸鱼配饭','鸡蛋蔬菜三明治','皮蛋瘦肉粥','南瓜粥配包子','鸡丝粥','虾仁蒸蛋配饭']},
  {id:'breakfast', label:'早餐小食', icon:'🥪', vibe:'简单方便', meals:['鸡蛋灌饼','煎饼果子','豆浆油条','小米粥配鸡蛋','馄饨配豆浆','饭团配豆浆','鸡蛋火腿三明治','玉米鸡蛋早餐','肉松面包配牛奶','茶叶蛋配烧饼','葱油拌面配鸡蛋','牛肉饼','韭菜盒子','糯米鸡']},
  {id:'snack', label:'夜宵小吃', icon:'🍢', vibe:'解馋一下', meals:['烤串拼盘','烤冷面','铁板鱿鱼','章鱼小丸子','鸡蛋仔','臭豆腐','炸鸡柳','烤红薯','炒年糕','狼牙土豆','鸡肉卷饼','关东煮','炒河粉','蚵仔煎']},
  {id:'canton', label:'粤式烧腊', icon:'🍖', vibe:'粤式风味', meals:['叉烧饭','白切鸡饭','烧鸭饭','烧鹅饭','豉油鸡饭','广式腊味饭','蜜汁叉烧','脆皮烧肉','盐焗鸡','干炒牛河','豉油皇炒面','云吞面']},
  {id:'potrice', label:'煲仔蒸饭', icon:'🍱', vibe:'饭香四溢', meals:['冬菇蒸鸡饭','鱼香茄子饭','咖喱牛腩饭','滑蛋虾仁饭','腊肉煲仔饭','排骨煲仔饭','香肠煲仔饭','土豆鸡块焖饭','豉汁排骨饭','牛肉窝蛋饭']},
  {id:'sichuan', label:'川湘风味', icon:'🌶️', vibe:'香辣过瘾', meals:['剁椒鱼头','辣椒炒肉','宫保虾球','酸菜炒肉末','泡椒牛肉','干锅花菜','干锅土豆片','水煮牛肉','香辣鸡丁','酸辣鸡杂']},
  {id:'northwest', label:'西北风味', icon:'🫓', vibe:'面香浓郁', meals:['油泼面','裤带面','羊肉手抓饭','羊肉串拌面','大盘鸡拌面','羊肉汤配饼','牛肉烧饼','凉皮','鸡蛋醪糟','臊子面']},
  {id:'porridge', label:'粥汤炖品', icon:'🥣', vibe:'温暖清淡', meals:['白粥','海鲜粥','牛肉粥','八宝粥','红豆粥','玉米粥','番茄蛋花汤','海带豆腐汤','冬瓜排骨汤','萝卜牛肉汤','山药鸡汤']},
  {id:'grill', label:'烤肉烧烤', icon:'🔥', vibe:'焦香十足', meals:['烤鸡腿饭','烤牛肉饭','韩式烤五花肉','烤羊肉串','烤鸡翅','烤鸡腿','烤茄子','烤蘑菇','烤金针菇','烤玉米','烤鸡肉串']},
  {id:'jp', label:'日式定食', icon:'🍣', vibe:'日式食刻', meals:['亲子丼','牛肉丼','日式炸鸡定食','三文鱼饭团','日式蛋包饭','日式荞麦面','日式乌冬面','日式照烧鲑鱼饭','寿司卷','味噌汤配饭']},
  {id:'korea', label:'韩式料理', icon:'🍙', vibe:'韩式好味', meals:['芝士石锅饭','韩式牛肉拌饭','紫菜包饭','韩式部队锅','韩式大酱汤','泡菜豆腐汤','韩式烤肉饭','韩式冷面','芝士年糕','韩式炸酱面']},
  {id:'sea', label:'东南亚风味', icon:'🍛', vibe:'东南亚风味', meals:['海南鸡饭','泰式青咖喱鸡饭','泰式红咖喱饭','泰式炒河粉','新加坡叻沙','越南鸡肉粉','越南春卷','印尼沙爹鸡饭','马来西亚椰浆饭','咖喱鱼蛋饭']},
  {id:'pasta', label:'意面披萨', icon:'🍝', vibe:'芝士香气', meals:['番茄肉酱意面','海鲜番茄意面','鸡肉蘑菇意面','黑椒牛肉意面','青酱意面','奶油培根意面','玛格丽特披萨','夏威夷披萨','金枪鱼披萨','蘑菇芝士披萨']},
  {id:'sandwich', label:'面包卷饼', icon:'🌯', vibe:'方便好吃', meals:['鸡蛋培根贝果','牛肉芝士贝果','鸡肉蔬菜卷','牛肉墨西哥卷','吞拿鱼全麦卷','芝士鸡蛋吐司','牛油果鸡蛋吐司','蘑菇鸡肉可颂','火腿芝士可颂','墨西哥鸡肉卷']},
  {id:'vegetarian', label:'素食蔬菜', icon:'🥬', vibe:'蔬菜时光', meals:['香菇青菜饭','番茄豆腐饭','素炒三丝配饭','蚝油生菜配饭','菌菇烩饭','清炒时蔬配饭','紫菜豆腐汤面','番茄豆腐汤饭','南瓜菌菇意面','香菇青菜面']},
  {id:'extras', label:'加餐单品', icon:'🍠', vibe:'轻松加餐', meals:['水煮鸡蛋','水煮玉米','蒸红薯','原味酸奶','苹果','香蕉','无糖豆浆','牛奶','杂粮饭团']}
];
const CUSTOM = {id:'custom',label:'我的菜单',icon:'💜',vibe:'你的心选'};
// 默认使用原有存储键；同一浏览器的新使用者各自使用独立键。
const LEGACY_KEY='shikezhuanzhuan-v1';
const PROFILE_REGISTRY_KEY='shikezhuanzhuan-local-profiles-v1';
function readProfiles(){
  let value=null;
  try{value=JSON.parse(localStorage.getItem(PROFILE_REGISTRY_KEY)||'null');}catch(_){}
  const users=[{id:'default',name:'我的记录'}],ids=new Set(['default']);
  if(value&&Array.isArray(value.users))for(const p of value.users.slice(0,30)){
    if(!p||typeof p.id!=='string'||!/^p-[a-z0-9-]{3,60}$/.test(p.id)||typeof p.name!=='string'||!p.name.trim()||p.name.trim().length>20||ids.has(p.id))continue;
    users.push({id:p.id,name:p.name.trim()});ids.add(p.id);
  }
  return {version:1,users,active:value&&ids.has(value.active)?value.active:'default'};
}
function profileDataKey(id){return id==='default'?LEGACY_KEY:`${LEGACY_KEY}:profile:${id}`;}
let profileRegistry=readProfiles();
const CURRENT_PROFILE_ID=profileRegistry.active;
const KEY=profileDataKey(CURRENT_PROFILE_ID);
const PREVIOUS_CATEGORIES = ['rice','noodle','chinese','hotpot','buns','western','asia','light','breakfast','snack'];
// 仅对名称匹配的菜品提供明确份量的公开参考，不按类别推测其他菜品。
const REFERENCES = {
 '扬州炒饭': {kcal:965, portion:'508 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '冬菇蒸鸡饭': {kcal:688, portion:'430 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '咖喱牛腩饭': {kcal:1280, portion:'800 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '叉烧饭': {kcal:1040, portion:'520 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '鱼香茄子饭': {kcal:1080, portion:'720 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '云吞面': {kcal:447, portion:'630 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '牛腩汤河粉': {kcal:619, portion:'720 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '芝士汉堡包': {kcal:610, portion:'254 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '皮蛋瘦肉粥': {kcal:260, portion:'470 克', source:'https://www.cfs.gov.hk/sc_chi/programme/programme_rafs/programme_rafs_n_01_01_nvic.html'},
 '白粥': {kcal:140, portion:'450 克', source:'https://www.cfs.gov.hk/sc_chi/programme/programme_rafs/programme_rafs_n_01_01_nvic.html'},
 '白切鸡饭': {kcal:940, portion:'550 克', source:'https://www.cfs.gov.hk/sc_chi/programme/programme_rafs/programme_rafs_n_01_01_nvic.html'},
 '豉油鸡饭': {kcal:770, portion:'460 克', source:'https://www.cfs.gov.hk/sc_chi/programme/programme_rafs/programme_rafs_n_01_01_nvic.html'},
 '烧鹅饭': {kcal:970, portion:'530 克', source:'https://www.cfs.gov.hk/sc_chi/programme/programme_rafs/programme_rafs_n_01_01_nvic.html'},
 '干炒牛河': {kcal:910, portion:'650 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '小笼包': {kcal:85, portion:'1 个，37 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '叉烧包': {kcal:143, portion:'1 个，55 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '虾饺': {kcal:50, portion:'1 个，31 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '糯米鸡': {kcal:712, portion:'1 个，339 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '香蕉': {kcal:105, portion:'1 根，118 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '水煮鸡蛋': {kcal:78, portion:'1 个，50 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'},
 '水煮玉米': {kcal:99, portion:'1 根，103 克', source:'https://www.chp.gov.hk/files/pdf/exn_nutp_058b.pdf'}
};
const byId = id => document.getElementById(id);
const els = {categories:byId('categories'), spin:byId('spin'), hint:byId('pool-hint'), result:byId('result-line'), history:byId('history'), clearHistory:byId('clear-history'), category:byId('category-value'), categoryIcon:byId('category-icon'), meal:byId('meal-value'), mealIcon:byId('meal-icon'), mood:byId('mood-value'), moodIcon:byId('mood-icon'), reels:document.querySelector('.reels'), dialog:byId('manage-dialog'), list:byId('menu-list'), count:byId('manage-count'), search:byId('search-meal'), addInput:byId('new-meal'), status:byId('dialog-status'), repeat:byId('avoid-repeat')};
let stored = {};
try { stored = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { stored = {}; }
const safeArray = v => Array.isArray(v) ? v : [];
const state = {
  selected: new Set(Array.isArray(stored.selected) ? stored.selected : MENU.map(c => c.id)),
  excluded: new Set(safeArray(stored.excluded)),
  custom: safeArray(stored.custom).filter(x => x && typeof x.name === 'string' && typeof x.id === 'string').slice(0,100),
  edits: stored.edits && typeof stored.edits === 'object' && !Array.isArray(stored.edits) ? stored.edits : {},
  removed: new Set(safeArray(stored.removed).filter(x=>typeof x==='string')),
  history: safeArray(stored.history).filter(x => x && typeof x.name === 'string').slice(0,6),
  avoidRepeat: typeof stored.avoidRepeat === 'boolean' ? stored.avoidRepeat : true,
  eaten: safeArray(stored.eaten).filter(r=>r && typeof r.id==='string' && typeof r.name==='string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && (r.kcal===null || (typeof r.kcal==='number' && Number.isFinite(r.kcal) && r.kcal>=0 && r.kcal<=10000))).slice(0,10000),
  lastWinner: null,
  spinning: false
};
// 旧版选择了全部分类时，升级后自动包含新增分类；原本主动筛选时不改变偏好。
if(!stored.menuVersion && PREVIOUS_CATEGORIES.every(id=>state.selected.has(id))) MENU.forEach(c=>state.selected.add(c.id));
function save(){
  if(CURRENT_PROFILE_ID!=='default'&&!readProfiles().users.some(p=>p.id===CURRENT_PROFILE_ID)){
    const w=byId('save-warning');if(w)w.textContent='当前使用者已被移除或无法访问，请刷新页面；此页面的新修改未保存。';return false;
  }
  try{localStorage.setItem(KEY,JSON.stringify({menuVersion:2,selected:[...state.selected],excluded:[...state.excluded],custom:state.custom,edits:state.edits,removed:[...state.removed],history:state.history,avoidRepeat:state.avoidRepeat,eaten:state.eaten}));const w=byId('save-warning');if(w)w.textContent='';return true;}catch(_){const w=byId('save-warning');if(w)w.textContent='当前浏览器无法保存记录，刷新后数据可能丢失。';return false;}
}
function categoryMeta(id){return MENU.find(c=>c.id===id)||(id==='custom'?CUSTOM:null);}
function categories(){
  const hasCustom=state.custom.some(x=>!categoryMeta(x.category)||x.category==='custom') ||
    Object.entries(state.edits).some(([id,e])=>!state.removed.has(id)&&e&&e.category==='custom');
  return hasCustom ? [...MENU,CUSTOM] : MENU;
}
function allItems(){
  const builtIn=MENU.flatMap(c=>c.meals.map((original,index)=>{
    const id=`${c.id}-${index}`,edit=state.edits[id];
    const name=edit&&typeof edit.name==='string'&&edit.name.trim()&&edit.name.trim().length<=20 ? edit.name.trim() : original;
    const meta=edit&&categoryMeta(edit.category) || c;
    return {id,name,category:meta.id,icon:meta.icon,vibe:meta.vibe,label:meta.label,isCustom:false};
  })).filter(item=>!state.removed.has(item.id));
  const own=state.custom.map(item=>{const meta=categoryMeta(item.category)||CUSTOM;return {id:item.id,name:item.name,category:meta.id,icon:meta.icon,vibe:meta.vibe,label:meta.label,isCustom:true};});
  return [...builtIn,...own];
}
function available(){return allItems().filter(x=>state.selected.has(x.category)&&!state.excluded.has(x.id));}
function randomItem(items){return items[Math.floor(Math.random()*items.length)];}
function makeButton(text,className,handler){const b=document.createElement('button');b.type='button';b.className=className;b.textContent=text;b.addEventListener('click',handler);return b;}
function renderCategories(){
  els.categories.replaceChildren();
  const all=allItems(), groups=categories();
  const selected=groups.filter(c=>state.selected.has(c.id)).length;
  byId('category-overview').textContent=`${groups.length} 类 · ${all.length} 道菜 · 已选 ${selected} 类（滑动查看全部）`;
  groups.forEach(c=>{
    const count=all.filter(x=>x.category===c.id).length, enabled=state.selected.has(c.id);
    const wrap=document.createElement('div');wrap.className='category-pill'+(enabled?' is-selected':'');
    const toggle=makeButton(enabled?'✓':'＋','category-toggle',()=>{state.selected.has(c.id)?state.selected.delete(c.id):state.selected.add(c.id);save();render();});
    toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label',`${enabled?'取消选择':'选择'}${c.label}参与抽选`);
    const inspect=makeButton(`${c.icon} ${c.label} · ${count}`,'category-open',()=>openManage(c.id));
    inspect.setAttribute('aria-label',`查看和编辑${c.label}，共${count}道菜`);
    wrap.append(toggle,inspect);els.categories.append(wrap);
  });
}
function renderHistory(){
  els.history.replaceChildren();
  if(!state.history.length){const p=document.createElement('p');p.className='empty-history';p.textContent='还没有抽选记录，去试试手气吧 ✨';els.history.append(p);}
  else state.history.forEach(x=>{const e=document.createElement('span');e.className='history-item';e.textContent=`${x.icon||'🍴'} ${x.name}`;els.history.append(e);});
  els.clearHistory.disabled=!state.history.length;
}
function render(){
  renderCategories();renderHistory();els.repeat.checked=state.avoidRepeat;
  const count=available().length;
  els.hint.textContent=count ? `当前有 ${count} 个候选 · 可随时调整偏好` : '当前没有候选菜品，请选择类别或恢复候选。';
  els.spin.disabled=state.spinning || count===0;
  byId('ate-this').disabled=state.spinning || !state.lastWinner;
}
function showItem(item){els.category.textContent=item.label;els.categoryIcon.textContent=item.icon;els.meal.textContent=item.name;els.mealIcon.textContent=item.icon;els.mood.textContent=item.vibe;els.moodIcon.textContent='✨';}
function spin(){
  let pool=available();if(state.spinning||!pool.length)return;
  if(state.avoidRepeat && state.history.length && pool.length>1){const filtered=pool.filter(x=>x.name!==state.history[0].name);if(filtered.length)pool=filtered;}
  state.spinning=true;render();els.reels.classList.add('spinning');els.result.replaceChildren();const pre=document.createElement('span');pre.className='result-dot';pre.textContent='✦';els.result.append(pre,document.createTextNode('好运转动中，今天的美味即将揭晓…'));
  let ticks=0; const timer=setInterval(()=>{showItem(randomItem(pool));ticks++;if(ticks>=12){clearInterval(timer);const winner=randomItem(pool);showItem(winner);state.lastWinner=winner;state.history.unshift({name:winner.name,icon:winner.icon});state.history=state.history.slice(0,6);state.spinning=false;els.reels.classList.remove('spinning');els.result.replaceChildren();const star=document.createElement('span');star.className='result-dot';star.textContent='✦';els.result.append(star,document.createTextNode(`今天的幸运美食是「${winner.name}」！`));save();render();}},90);
}
let editingFoodId=null;
function fillCategorySelect(select,includeAll,chosen){
  select.replaceChildren();
  if(includeAll){const o=document.createElement('option');o.value='all';o.textContent='全部分类';select.append(o);}
  [...MENU,CUSTOM].forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=`${c.icon} ${c.label}`;select.append(o);});
  select.value=chosen && (chosen==='all'&&includeAll || categoryMeta(chosen)) ? chosen : (includeAll?'all':'custom');
}
function openManage(category='all'){
  els.search.value='';els.status.textContent='可为新增菜品选择分类。';
  fillCategorySelect(byId('manage-filter'),true,category);
  fillCategorySelect(byId('add-category'),false,category==='all'?'custom':category);
  renderMenu();if(typeof els.dialog.showModal==='function')els.dialog.showModal();else els.dialog.setAttribute('open','');
}
function closeFoodEditor(){const d=byId('food-edit-dialog');if(typeof d.close==='function'&&d.open)d.close();else d.removeAttribute('open');}
function openFoodEditor(id){
  const item=allItems().find(x=>x.id===id);if(!item)return;
  editingFoodId=id;byId('food-edit-name').value=item.name;
  fillCategorySelect(byId('food-edit-category'),false,item.category);
  byId('food-edit-error').textContent='';
  const d=byId('food-edit-dialog');if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
}
function renderMenu(){
  const query=els.search.value.trim().toLocaleLowerCase(),filter=byId('manage-filter').value||'all';
  const all=allItems();const items=all.filter(x=>(filter==='all'||x.category===filter)&&(x.name.toLocaleLowerCase().includes(query)||x.label.toLocaleLowerCase().includes(query)));
  const excluded=items.filter(x=>state.excluded.has(x.id)).length;
  els.list.replaceChildren();els.count.textContent=`显示 ${items.length} 道菜 · 已排除 ${excluded} 道`;
  if(!items.length){const p=document.createElement('p');p.className='dialog-help';p.textContent='当前分类没有匹配的菜品，可以在上方添加。';els.list.append(p);return;}
  items.forEach(x=>{
    const wrap=document.createElement('div');wrap.className='food-item'+(state.excluded.has(x.id)?' excluded':'');
    const toggle=makeButton(`${x.icon} ${x.name}`,'food-toggle',()=>{state.excluded.has(x.id)?state.excluded.delete(x.id):state.excluded.add(x.id);save();renderMenu();render();});
    toggle.setAttribute('aria-pressed',String(!state.excluded.has(x.id)));toggle.setAttribute('aria-label',`${x.name}，${state.excluded.has(x.id)?'已排除，点击恢复':'已加入候选，点击排除'}`);wrap.append(toggle);
    if(filter==='all'){const tag=document.createElement('span');tag.className='food-category-tag';tag.textContent=x.label;wrap.append(tag);}
    const edit=makeButton('编辑','food-edit-button',()=>openFoodEditor(x.id));edit.setAttribute('aria-label',`编辑${x.name}`);wrap.append(edit);
    els.list.append(wrap);
  });
}
function addMeal(){
  const name=els.addInput.value.trim().replace(/\s+/g,' '),category=byId('add-category').value;
  if(!name){els.status.textContent='请先输入一道想添加的菜品。';return;}
  if(name.length>20){els.status.textContent='菜品名称最多 20 个字。';return;}
  if(!categoryMeta(category)){els.status.textContent='请选择有效的分类。';return;}
  if(state.custom.length>=100){els.status.textContent='自定义菜品已达 100 道，请先删除不需要的菜品。';return;}
  if(allItems().some(x=>x.name.toLocaleLowerCase()===name.toLocaleLowerCase())){els.status.textContent='菜单里已经有这道菜了，可以搜索后加入候选。';return;}
  state.custom.push({id:'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),name,category});
  if(category==='custom')state.selected.add('custom');
  els.addInput.value='';els.search.value='';
  byId('manage-filter').value=category;
  const c=categoryMeta(category);els.status.textContent=`已将「${name}」添加到“${c.label}”。${state.selected.has(category)?'':'该分类未勾选，勾选后才会参与抽选。'}`;
  save();renderMenu();render();
}
function saveFoodEdit(event){
  event.preventDefault();const old=allItems().find(x=>x.id===editingFoodId);if(!old)return;
  const name=byId('food-edit-name').value.trim().replace(/\s+/g,' '),category=byId('food-edit-category').value,error=byId('food-edit-error');
  if(!name||name.length>20){error.textContent='请填写不超过 20 个字的菜品名称。';return;}
  if(!categoryMeta(category)){error.textContent='请选择有效的分类。';return;}
  if(allItems().some(x=>x.id!==old.id&&x.name.toLocaleLowerCase()===name.toLocaleLowerCase())){error.textContent='菜单中已有同名菜品。';return;}
  if(old.isCustom){const item=state.custom.find(x=>x.id===old.id);item.name=name;item.category=category;}
  else state.edits[old.id]={name,category};
  if(category==='custom')state.selected.add('custom');
  els.status.textContent=`已保存「${name}」，所属分类：${categoryMeta(category).label}。${state.selected.has(category)?'':'该分类未勾选，勾选后才会参与抽选。'}`;
  save();closeFoodEditor();renderMenu();render();
}
function deleteFood(){
  const old=allItems().find(x=>x.id===editingFoodId);if(!old)return;
  if(!window.confirm(`删除“${old.name}”？${old.isCustom?'自定义菜品删除后需重新添加。':'预设菜品可以通过“恢复预设菜品”找回。'}`))return;
  if(old.isCustom)state.custom=state.custom.filter(x=>x.id!==old.id);else state.removed.add(old.id);
  state.excluded.delete(old.id);els.status.textContent=`已删除「${old.name}」。`;
  if(!categories().some(x=>x.id==='custom'))state.selected.delete('custom');
  save();closeFoodEditor();renderMenu();render();
}
function restoreDefaultMenu(){
  if(!Object.keys(state.edits).length&&!state.removed.size){els.status.textContent='预设菜品已经是原始状态。';return;}
  const restoredNames=new Set(MENU.flatMap(c=>c.meals).map(n=>n.toLocaleLowerCase()));
  const duplicate=state.custom.find(x=>restoredNames.has(x.name.toLocaleLowerCase()));
  if(duplicate){els.status.textContent=`自定义菜品“${duplicate.name}”与预设重名，请先修改自定义名称。`;return;}
  if(!window.confirm('恢复预设菜品的名称、分类和已删除项目？自定义菜品和排除设置会保留。'))return;
  state.edits={};state.removed.clear();
  if(!categories().some(x=>x.id==='custom'))state.selected.delete('custom');
  els.status.textContent='已恢复预设菜品；自定义菜品和排除设置已保留。';save();renderMenu();render();
}
byId('select-all').addEventListener('click',()=>{categories().forEach(c=>state.selected.add(c.id));save();render();});
byId('clear-categories').addEventListener('click',()=>{state.selected.clear();save();render();});
els.spin.addEventListener('click',spin);
els.repeat.addEventListener('change',()=>{state.avoidRepeat=els.repeat.checked;save();});
els.clearHistory.addEventListener('click',()=>{state.history=[];save();render();});
byId('open-manage').addEventListener('click',()=>openManage());
byId('close-manage').addEventListener('click',()=>{if(typeof els.dialog.close==='function')els.dialog.close();else els.dialog.removeAttribute('open');});
byId('add-meal').addEventListener('click',addMeal);els.addInput.addEventListener('keydown',e=>{if(e.key==='Enter')addMeal();});els.search.addEventListener('input',renderMenu);
byId('reset-excluded').addEventListener('click',()=>{state.excluded.clear();els.status.textContent='已恢复全部候选菜品。';save();renderMenu();render();});
byId('manage-filter').addEventListener('change',()=>{const chosen=byId('manage-filter').value;if(chosen!=='all')byId('add-category').value=chosen;renderMenu();});
byId('food-edit-form').addEventListener('submit',saveFoodEdit);
byId('food-edit-close').addEventListener('click',closeFoodEditor);
byId('food-delete').addEventListener('click',deleteFood);
byId('restore-default-menu').addEventListener('click',restoreDefaultMenu);
function profileName(id){return profileRegistry.users.find(p=>p.id===id)?.name||'我的记录';}
function updateProfileLabel(){byId('profile-label').textContent=profileName(CURRENT_PROFILE_ID);}
function showProfileDialog(){
  profileRegistry=readProfiles();byId('profile-status').textContent='';byId('profile-name').value='';
  renderProfiles();const d=byId('profile-dialog');if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
}
function closeProfileDialog(){const d=byId('profile-dialog');if(typeof d.close==='function'&&d.open)d.close();else d.removeAttribute('open');}
function persistProfiles(registry){
  try{localStorage.setItem(PROFILE_REGISTRY_KEY,JSON.stringify(registry));profileRegistry=registry;return true;}
  catch(_){byId('profile-status').textContent='浏览器当前无法保存使用者信息，请检查是否限制了本地存储。';return false;}
}
function reloadProfile(id){
  const registry=readProfiles();if(!registry.users.some(p=>p.id===id)){byId('profile-status').textContent='未找到该使用者，请重新打开列表。';return;}
  registry.active=id;if(persistProfiles(registry))window.location.reload();
}
function deleteProfile(id){
  const registry=readProfiles(),profile=registry.users.find(p=>p.id===id);
  if(!profile||id==='default'||id===CURRENT_PROFILE_ID)return;
  if(!window.confirm(`删除“${profile.name}”及其在本浏览器里的菜单、历史和饮食记录？此操作无法撤销。`))return;
  registry.users=registry.users.filter(p=>p.id!==id);
  if(registry.active===id)registry.active=CURRENT_PROFILE_ID;
  if(!persistProfiles(registry))return;
  try{localStorage.removeItem(profileDataKey(id));byId('profile-status').textContent=`已删除“${profile.name}”。`;}
  catch(_){byId('profile-status').textContent='使用者已移除，但浏览器未能清理对应的本地数据。';}
  renderProfiles();
}
function renderProfiles(){
  const container=byId('profile-list');container.replaceChildren();
  profileRegistry.users.forEach(profile=>{
    const row=document.createElement('div');row.className='profile-row'+(profile.id===CURRENT_PROFILE_ID?' is-current':'');
    const select=makeButton(profile.id===CURRENT_PROFILE_ID?`● ${profile.name}`:`○ ${profile.name}`,'profile-select',()=>{if(profile.id!==CURRENT_PROFILE_ID)reloadProfile(profile.id);});
    select.setAttribute('aria-label',profile.id===CURRENT_PROFILE_ID?`${profile.name}，当前使用者`:`切换到${profile.name}`);row.append(select);
    if(profile.id===CURRENT_PROFILE_ID){const label=document.createElement('small');label.textContent='当前';row.append(label);}
    else if(profile.id!=='default'){const del=makeButton('删除','profile-delete',()=>deleteProfile(profile.id));del.setAttribute('aria-label',`删除${profile.name}的本地数据`);row.append(del);}
    container.append(row);
  });
}
function createProfile(event){
  event.preventDefault();const name=byId('profile-name').value.trim().replace(/\s+/g,' '),registry=readProfiles();
  if(!name||name.length>20){byId('profile-status').textContent='请输入不超过 20 个字的使用者名称。';return;}
  if(registry.users.length>=30){byId('profile-status').textContent='当前浏览器最多添加 30 位使用者。';return;}
  if(registry.users.some(p=>p.name.toLocaleLowerCase()===name.toLocaleLowerCase())){byId('profile-status').textContent='这个名称已存在，请换一个名称。';return;}
  const id=`p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;
  registry.users.push({id,name});registry.active=id;
  if(persistProfiles(registry))window.location.reload();
}
byId('profile-open').addEventListener('click',showProfileDialog);
byId('profile-close').addEventListener('click',closeProfileDialog);
byId('profile-form').addEventListener('submit',createProfile);
updateProfileLabel();
render();
