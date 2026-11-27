'use strict';

// 菜单、历史和饮食记录均存于当前浏览器，不会上传到服务器。
const diary = {
  dialog:byId('record-dialog'), form:byId('record-form'), name:byId('record-name'),
  date:byId('record-date'), kcal:byId('record-kcal'), reference:byId('calorie-reference'),
  error:byId('record-error'), grid:byId('calendar-grid'), title:byId('calendar-title'),
  dayTitle:byId('day-title'), stats:byId('day-stats'), note:byId('energy-note'), rows:byId('day-records')
};
function localDate(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function validDate(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const [y,m,d]=value.split('-').map(Number);if(y<1900||y>2100)return false;
  const test=new Date(y,m-1,d);return test.getFullYear()===y&&test.getMonth()===m-1&&test.getDate()===d;
}
let selectedDay=localDate(new Date());
let viewYear=Number(selectedDay.slice(0,4)),viewMonth=Number(selectedDay.slice(5,7))-1;
let editingId=null,calorieTouched=false, currentReference=null;
function closeDialog(el){if(typeof el.close==='function' && el.open)el.close();else el.removeAttribute('open');}
function showDialog(el){if(typeof el.showModal==='function')el.showModal();else el.setAttribute('open','');}
function updateReference(fill){
  const name=diary.name.value.trim();currentReference=REFERENCES[name]||null;
  diary.reference.replaceChildren();
  if(currentReference){
    const intro=document.createElement('span');
    intro.textContent=`参考份量 ${currentReference.portion}：约 ${currentReference.kcal} 千卡。你的实际份量、做法和配料可能不同，请自行调整。`;
    const link=document.createElement('a');link.href=currentReference.source;link.target='_blank';link.rel='noopener noreferrer';link.className='reference-link';link.textContent='查看来源';
    diary.reference.append(intro,document.createTextNode(' '),link);
    if(fill){diary.kcal.value=String(currentReference.kcal);calorieTouched=false;}
  }else{
    diary.reference.textContent='没有这道菜的可靠参考值。可根据包装、商家信息或个人估算填写；不知道就留空。';
    if(fill){diary.kcal.value='';calorieTouched=false;}
  }
}
function openRecord(item=null,existing=null){
  editingId=existing?.id||null;calorieTouched=false;
  diary.name.value=existing?.name || item?.name || '';
  diary.date.value=existing?.date || (item ? localDate(new Date()) : selectedDay);
  diary.error.textContent='';
  updateReference(!existing);
  if(existing){diary.kcal.value=existing.kcal===null?'':String(existing.kcal);calorieTouched=existing.mode!=='reference';}
  byId('record-title').textContent=existing?'修改饮食记录':'记录吃过的一餐';
  showDialog(diary.dialog);
}
function stat(label,value){const box=document.createElement('div');box.className='stat-box';const k=document.createElement('small');k.textContent=label;const v=document.createElement('strong');v.textContent=value;box.append(k,v);return box;}
function renderDiary(){
  const today=localDate(new Date());
  diary.title.textContent=`${viewYear} 年 ${viewMonth+1} 月`;
  diary.grid.replaceChildren();
  const offset=(new Date(viewYear,viewMonth,1).getDay()+6)%7;
  for(let i=0;i<offset;i++){const blank=document.createElement('span');blank.className='calendar-blank';diary.grid.append(blank);}
  const length=new Date(viewYear,viewMonth+1,0).getDate();
  for(let day=1;day<=length;day++){
    const key=`${viewYear}-${String(viewMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const b=makeButton(String(day),'calendar-day',()=>{selectedDay=key;renderDiary();});
    if(key===today)b.classList.add('today');if(state.eaten.some(r=>r.date===key))b.classList.add('has-record');
    b.setAttribute('aria-pressed',String(key===selectedDay));b.setAttribute('aria-label',`${key}${state.eaten.some(r=>r.date===key)?'，有饮食记录':''}`);diary.grid.append(b);
  }
  const list=state.eaten.filter(r=>r.date===selectedDay);
  const known=list.filter(r=>typeof r.kcal==='number' && Number.isFinite(r.kcal));
  const sum=known.reduce((a,r)=>a+r.kcal,0), unknown=list.length-known.length;
  diary.dayTitle.textContent=`${Number(selectedDay.slice(5,7))} 月 ${Number(selectedDay.slice(8,10))} 日`;
  diary.stats.replaceChildren(stat('记录的餐次',`${list.length} 次`),stat('热量合计（含估算）',known.length?`${Math.round(sum*100)/100} 千卡`:'暂无'));
  diary.note.textContent=list.length ? `${known.length} 次有热量数值${unknown?`，${unknown} 次未填；显示的数字不是完整的当日摄入`:''}。仅覆盖已记录的餐次；参考值为估算，实际因份量和做法而异。` : '记录一餐后，这里会显示已知热量及未填写的餐次。';
  diary.rows.replaceChildren();
  if(!list.length){const p=document.createElement('p');p.className='day-empty';p.textContent='这一天还没有饮食记录。';diary.rows.append(p);return;}
  list.forEach(record=>{
    const row=document.createElement('div');row.className='record-row';
    const detail=document.createElement('div'),name=document.createElement('strong'),meta=document.createElement('small');name.textContent=record.name;
    meta.textContent=record.kcal===null?'热量未记录':`${record.kcal} 千卡 · ${record.mode==='reference'?'参考估算':'自行填写'}`;detail.append(name,meta);
    const controls=document.createElement('div');controls.className='record-controls';
    const edit=makeButton('修改','',()=>openRecord(null,record));edit.setAttribute('aria-label',`修改${record.name}的记录`);
    const del=makeButton('删除','',()=>{if(!window.confirm(`删除「${record.name}」这条饮食记录？`))return;state.eaten=state.eaten.filter(r=>r.id!==record.id);save();renderDiary();});del.setAttribute('aria-label',`删除${record.name}的记录`);
    controls.append(edit,del);row.append(detail,controls);diary.rows.append(row);
  });
}
function changeMonth(delta){const date=new Date(viewYear,viewMonth+delta,1);viewYear=date.getFullYear();viewMonth=date.getMonth();selectedDay=localDate(date);renderDiary();}
function saveRecord(event){
  event.preventDefault();const name=diary.name.value.trim().replace(/\s+/g,' ');const date=diary.date.value;const raw=diary.kcal.value.trim();
  if(!name || name.length>30){diary.error.textContent='请填写不超过 30 个字的菜品名称。';return;}
  if(!validDate(date)){diary.error.textContent='请选择有效日期（1900—2100 年）。';return;}
  const kcal=raw===''?null:Number(raw);
  if(kcal!==null&&(!Number.isFinite(kcal)||kcal<0||kcal>10000)){diary.error.textContent='热量请填写 0 到 10000 之间的数字，或留空。';return;}
  const mode=kcal===null?'unknown':(!calorieTouched&&currentReference&&currentReference.kcal===kcal?'reference':'manual');
  const record={id:editingId||('meal-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),name,date,kcal,mode};
  if(editingId){const index=state.eaten.findIndex(r=>r.id===editingId);if(index>=0)state.eaten[index]=record;else state.eaten.push(record);}else state.eaten.push(record);
  save();selectedDay=date;viewYear=Number(date.slice(0,4));viewMonth=Number(date.slice(5,7))-1;closeDialog(diary.dialog);renderDiary();
}
function exportRecords(){
  const backup={format:'shike-diary',version:1,records:state.eaten};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=`食刻转转-饮食记录-${localDate(new Date())}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function validImportedRecord(x){return x && typeof x.id==='string'&&x.id.length<=100&&typeof x.name==='string'&&x.name.trim()&&x.name.length<=30&&validDate(x.date)&&(x.kcal===null||(typeof x.kcal==='number'&&Number.isFinite(x.kcal)&&x.kcal>=0&&x.kcal<=10000))&&['manual','reference','unknown'].includes(x.mode);}
async function importRecords(event){
  const input=event.target,file=input.files&&input.files[0];if(!file)return;
  try{
    if(file.size>5*1024*1024)throw new Error('备份文件过大');
    const data=JSON.parse(await file.text());
    if(data.format!=='shike-diary'||data.version!==1||!Array.isArray(data.records)||data.records.length>10000||!data.records.every(validImportedRecord))throw new Error('备份格式不正确');
    const ids=new Set(state.eaten.map(r=>r.id));let added=0;
    data.records.forEach(r=>{if(!ids.has(r.id)){state.eaten.push({id:r.id,name:r.name,date:r.date,kcal:r.kcal,mode:r.mode});ids.add(r.id);added++;}});
    save();renderDiary();window.alert(`导入完成：新增 ${added} 条记录，已有记录未覆盖。`);
  }catch(error){window.alert(`无法导入：${error.message}`);}finally{input.value='';}
}
byId('ate-this').addEventListener('click',()=>{if(state.lastWinner)openRecord(state.lastWinner);});
byId('add-record').addEventListener('click',()=>openRecord());
byId('close-record').addEventListener('click',()=>closeDialog(diary.dialog));
byId('prev-month').addEventListener('click',()=>changeMonth(-1));byId('next-month').addEventListener('click',()=>changeMonth(1));
diary.name.addEventListener('input',()=>updateReference(!calorieTouched));diary.kcal.addEventListener('input',()=>{calorieTouched=true;});diary.form.addEventListener('submit',saveRecord);
byId('export-records').addEventListener('click',exportRecords);byId('import-records').addEventListener('change',importRecords);
renderDiary();
