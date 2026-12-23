(() => {
  'use strict';
  const api = window.BeitAnalytics;
  const $ = id => document.getElementById(id);
  const STORE = 'beit-shimshon-analytics-admin-v1';
  const nf = new Intl.NumberFormat('ru-RU');
  const datefmt = new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Saratov',dateStyle:'short',timeStyle:'medium'});
  const fmt = n => nf.format(Number(n) || 0);
  const labels = {default:'По умолчанию',saved:'Сохранённый город',chosen:'Выбран вручную'};
  let session = null, offset = 0, total = 0, generation = 0, journalGeneration = 0;
  let appliedPeriod = null, refreshPromise = null;
  try { session = JSON.parse(sessionStorage.getItem(STORE)); } catch {}
  function setSession(data) {
    session = data?.access_token && data?.refresh_token ? {
      access_token:data.access_token,refresh_token:data.refresh_token,
      expires_at:Number(data.expires_at) || Math.floor(Date.now()/1000)+Number(data.expires_in || 3600)
    } : null;
    try { if (session) sessionStorage.setItem(STORE,JSON.stringify(session)); else sessionStorage.removeItem(STORE); } catch {}
  }
  function showLogin(message = '') {
    generation++; journalGeneration++; appliedPeriod = null;
    $('dashboard').hidden = true; $('logout').hidden = true; $('login').hidden = false;
    $('loginError').textContent = message;
    for (const id of ['dailyRows','cityRows','journalRows','chart']) $(id).replaceChildren();
    for (const id of ['views','selected_views','default_views','manual_changes']) $(id).textContent = '—';
  }
  async function refreshToken() {
    if (!session?.refresh_token) throw Object.assign(new Error('No session'),{status:401});
    if (refreshPromise) return refreshPromise;
    const token = session.refresh_token;
    refreshPromise = api.request('/auth/v1/token?grant_type=refresh_token',{refresh_token:token})
      .then(data => { if (session?.refresh_token === token) setSession(data); return session?.access_token; })
      .finally(() => {refreshPromise = null;});
    return refreshPromise;
  }
  async function rpc(name, payload) {
    if (!session) throw Object.assign(new Error('No session'),{status:401});
    if (session.expires_at < Date.now()/1000+60) await refreshToken();
    try { return await api.rpc(name,payload,session.access_token); }
    catch (e) {
      if (e.status !== 401) throw e;
      await refreshToken();
      return api.rpc(name,payload,session.access_token);
    }
  }
  function showError(err) {
    if (err.status === 401 || err.status === 403) {
      setSession(null); showLogin('Сессия истекла или доступ ограничен. Войди снова.');
    } else {
      $('dashboardError').textContent = 'Не удалось получить данные. Проверь соединение и попробуй снова.';
      $('dashboardError').hidden = false;
    }
  }
  function isoToday() {
    const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Saratov',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const value = k => parts.find(x => x.type === k).value;
    return value('year')+'-'+value('month')+'-'+value('day');
  }
  function preset(days) {
    const today = isoToday(), from = new Date(today+'T12:00:00Z');
    from.setUTCDate(from.getUTCDate()-days+1);
    $('from').value = from.toISOString().slice(0,10); $('to').value = today;
    document.querySelectorAll('[data-days]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.days)===days)));
  }
  function dateLabel(iso) { const [y,m,d]=iso.split('-'); return d+'.'+m+'.'+y; }
  function cell(tr,value,numeric=false) {
    const td=document.createElement('td');
    if(numeric)td.className='num';
    td.textContent=value;
    tr.append(td);return td;
  }
  function empty(body,cols,label) {
    const tr=document.createElement('tr'),td=cell(tr,label);
    td.colSpan=cols;td.className='empty';body.append(tr);
  }
  function renderSummary(data,period) {
    for(const id of ['views','manual_changes']) $(id).textContent=fmt(data[id]);
    for(const id of ['selected_views','default_views']) $(id).textContent=fmt((data.cities||[]).reduce((sum,c)=>sum+(Number(c[id])||0),0));
    $('chartPeriod').textContent=dateLabel(period.p_from)+' — '+dateLabel(period.p_to);
    const chart=$('chart'), days=$('dailyRows');
    chart.replaceChildren();days.replaceChildren();
    const rows=data.days||[], max=Math.max(1,...rows.map(d=>Math.max(d.views,d.changes)));
    chart.style.minWidth=Math.max(300,rows.length*12)+'px';
    const tick=Math.max(1,Math.ceil(rows.length/9));
    rows.forEach((d,i)=>{
      const day=document.createElement('div');day.className='day';
      day.title=dateLabel(d.day)+': просмотры '+fmt(d.views)+', выборы '+fmt(d.changes);
      day.setAttribute('aria-label',day.title);
      for(const [key,cls] of [['views','bar'],['changes','bar changes']]){
        const bar=document.createElement('span');bar.className=cls;bar.style.height=(d[key]?Math.max(2,Number(d[key])/max*150):0)+'px';day.append(bar);
      }
      if(i%tick===0 || i===rows.length-1){const label=document.createElement('span');label.className='date-label';label.textContent=d.day.slice(8)+'.'+d.day.slice(5,7);day.append(label);}
      chart.append(day);
      const tr=document.createElement('tr');cell(tr,dateLabel(d.day));cell(tr,fmt(d.views),true);cell(tr,fmt(d.changes),true);days.append(tr);
    });
    const cityRows=$('cityRows');cityRows.replaceChildren();
    const cities=data.cities||[], top=Math.max(1,...cities.map(x=>Number(x.manual_changes)||0));
    if(!cities.length)empty(cityRows,5,'За выбранный период данных пока нет.');
    cities.forEach(c=>{
      const tr=document.createElement('tr'),td=cell(tr,c.city);td.className='city-name';
      if(c.manual_changes){const bar=document.createElement('span');bar.className='city-bar';bar.style.width=(c.manual_changes/top*100)+'%';td.append(bar);}
      for(const key of ['manual_changes','selected_views','default_views','views'])cell(tr,fmt(c[key]),true);
      cityRows.append(tr);
    });
  }
  async function loadJournal() {
    if(!appliedPeriod || !session) return;
    const local=++journalGeneration, gen=generation;
    $('prev').disabled=true;$('next').disabled=true;
    try{
      const data=await rpc('journal',{...appliedPeriod,p_kind:$('kind').value,p_offset:offset});
      if(local!==journalGeneration||gen!==generation)return;
      total=Number(data.total)||0;
      const body=$('journalRows');body.replaceChildren();
      if(!data.rows?.length)empty(body,4,'Нет событий по выбранным условиям.');
      (data.rows||[]).forEach(event=>{
        const tr=document.createElement('tr');
        cell(tr,datefmt.format(new Date(event.received_at)));
        const td=cell(tr,'');const tag=document.createElement('span');
        tag.className='tag'+(event.event_type==='city_change'?' chosen':'');tag.textContent=event.event_type==='city_change'?'Выбор города':'Просмотр';td.append(tag);
        cell(tr,event.city);cell(tr,labels[event.city_source]||event.city_source);body.append(tr);
      });
      $('journalCount').textContent=total?fmt(offset+1)+'–'+fmt(Math.min(offset+100,total))+' из '+fmt(total):'0 событий';
      $('prev').disabled=offset===0;$('next').disabled=offset+100>=total;
    } catch(e){if(local===journalGeneration&&gen===generation)showError(e);}
  }
  async function load() {
    const period={p_from:$('from').value,p_to:$('to').value};
    const delta=(Date.parse(period.p_to)-Date.parse(period.p_from))/86400000;
    $('dashboardError').hidden=true;
    if(!Number.isFinite(delta)||delta<0||delta>365){
      $('dashboardError').textContent='Выбери корректный период: не более 366 дней.';
      $('dashboardError').hidden=false;return;
    }
    const gen=++generation; journalGeneration++;
    $('refresh').disabled=true; $('status').textContent='Загрузка данных…';
    try {
      const data=await rpc('summary',period);
      if(gen!==generation)return;
      appliedPeriod=period;offset=0;
      renderSummary(data,period);
      $('status').textContent='Обновлено: '+datefmt.format(new Date())+' (Саратов)';
      await loadJournal();
    }catch(e){if(gen===generation){$('status').textContent='';showError(e);}}
    finally{if(gen===generation)$('refresh').disabled=false;}
  }
  async function enter() {
    if(await rpc('is_admin',{})!==true){
      setSession(null);showLogin('Доступ не предоставлен. Учётная запись должна быть активирована владельцем.');return;
    }
    $('login').hidden=true;$('dashboard').hidden=false;$('logout').hidden=false;$('refresh').disabled=false;
    preset(30);await load();
  }
  $('loginForm').addEventListener('submit',async e=>{
    e.preventDefault();$('loginButton').disabled=true;$('loginError').textContent='';
    try{
      const data=await api.request('/auth/v1/token?grant_type=password',{email:$('email').value.trim(),password:$('password').value});
      setSession(data);$('password').value='';await enter();
    }catch(e){setSession(null);showLogin(e.status===400||e.status===401?'Не удалось войти. Проверь email и пароль.':'Не удалось выполнить вход. Попробуй снова.');}
    finally{$('loginButton').disabled=false;}
  });
  $('logout').addEventListener('click',()=>{
    const token=session?.access_token;setSession(null);showLogin();
    if(token)api.request('/auth/v1/logout',{},token).catch(()=>{});
  });
  $('filterForm').addEventListener('submit',e=>{e.preventDefault();load();});
  document.querySelectorAll('[data-days]').forEach(x=>x.addEventListener('click',()=>{preset(Number(x.dataset.days));load();}));
  for(const id of ['from','to'])$(id).addEventListener('change',()=>document.querySelectorAll('[data-days]').forEach(x=>x.setAttribute('aria-pressed','false')));
  $('kind').addEventListener('change',()=>{offset=0;loadJournal();});
  $('prev').addEventListener('click',()=>{offset=Math.max(0,offset-100);loadJournal();});
  $('next').addEventListener('click',()=>{if(offset+100<total){offset+=100;loadJournal();}});
  if(session)enter().catch(()=>{setSession(null);showLogin('Войди снова, чтобы открыть журнал.');});
})();
