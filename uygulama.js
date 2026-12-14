"use strict";

const main = document.querySelector("main");
const progressKey = "bilisim-atolyesi-progress-v1";
const projectKey = "bilisim-atolyesi-projects-v2";
const lessons = window.DERSLER ?? [];
const Lab = window.AtolyeLab;
const html = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
})[ch]);
const routeWeek = week => "#hafta-"+week;
const routeLab = (week,id) => routeWeek(week)+"/lab/"+id;
const normalize = text => text.trim().toLocaleLowerCase("tr");

const allLabs = lessons.flatMap(lesson=>(lesson.labs??[]).map((lab,index)=>({
  lab,lesson,index,id:lab.id??String(index+1)
})));

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function store(key,value) {
  try { localStorage.setItem(key,JSON.stringify(value));return true; }
  catch { return false; }
}

function mark(week,changes) {
  const data=read(progressKey,{});
  data[week]={...data[week],...changes};
  return store(progressKey,data);
}

function countLabs(progress) {
  return allLabs.filter(({lesson,id})=>progress[lesson.week]?.labs?.[id]).length;
}

function weekCards(items,progress) {
  return items.map(lesson=>`
    <a class="card lesson-card" data-category="${html(lesson.category)}" href="${routeWeek(lesson.week)}">
      <div class="card-top"><span class="week-number">${String(lesson.week).padStart(2,"0")}</span><span class="badge">${html(lesson.category)}</span></div>
      <h3>${html(lesson.title)}</h3>
      <div class="card-bottom"><span>${lesson.labs?.length??0} uygulama${progress[lesson.week]?.done?" · ✓ Etkinlik":""}</span><span aria-hidden="true">↗</span></div>
    </a>`).join("");
}

function miniLabCard({lab,lesson,id},progress) {
  const complete=progress[lesson.week]?.labs?.[id];
  return `<a class="card lab-card" href="${routeLab(lesson.week,id)}">
    <div class="card-top"><span class="lab-icon" aria-hidden="true">${Lab.iconByType[lab.type]??"◇"}</span>
    <span class="badge">${complete?"✓ Tamamlandı":html(Lab.titleByType[lab.type])}</span></div>
    <h3>${html(lab.title)}</h3>
    <div class="card-bottom"><span>${lesson.week}. hafta</span><span aria-hidden="true">↗</span></div>
  </a>`;
}

function home() {
  const progress=read(progressKey,{});
  const next=lessons.find(lesson=>!progress[lesson.week]?.done)??lessons[0];
  const categories=[...new Set(lessons.map(lesson=>lesson.category))];
  const picks=allLabs.filter(item=>[6,8,14,20].includes(item.lesson.week)&&item.index===0);
  main.innerHTML=`
    <section class="hero">
      <div class="hero-copy">
        <div class="kicker">5. Sınıf · Bilişim Teknolojileri ve Yazılım</div>
        <h1>Bilişimi yaparak<br><em>öğren.</em></h1>
        <p>Robotunu programla, bilgisayarını topla, kendi tasarımını üret. Her hafta yeni bir görev seni bekliyor.</p>
        <div class="actions hero-actions">${next?`<a class="button" href="${routeWeek(next.week)}">${next.week}. haftayı aç <span aria-hidden="true">→</span></a>`:""}
          <a class="button secondary" href="#kampus">Kampüsü keşfet</a></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-orbit"></div><div class="art-tile tile-a">⌘</div><div class="art-tile tile-b">▦</div>
        <div class="art-tile tile-c">⌁</div><div class="art-tile tile-d">✳</div><span class="art-spark">✦</span>
      </div>
    </section>
    <div class="stat-row" aria-label="Site içeriği">
      <div><strong>${lessons.length}</strong> haftalık ders</div><div><strong>${allLabs.length}</strong> uygulamalı görev</div>
      <div><strong>${new Set(allLabs.map(item=>item.lab.type)).size}</strong> atölye türü</div>
    </div>
    <section class="directory" aria-labelledby="featured-title">
      <div class="section-title"><h2 id="featured-title">Deneyebileceğin atölyeler</h2><a href="#kampus">Tüm görevler <span aria-hidden="true">↗</span></a></div>
      <div class="grid featured">${picks.map(item=>miniLabCard(item,progress)).join("")}</div>
    </section>
    <section class="directory" aria-labelledby="directory-title">
      <div class="section-title"><h2 id="directory-title">Haftalık dersler</h2></div>
      <div class="filters"><input class="field" id="search" type="search" aria-label="Ders ara" placeholder="Hafta veya konu ara">
        <select class="field" id="category" aria-label="Ders alanı"><option value="">Tüm konular</option>
        ${categories.map(category=>`<option>${html(category)}</option>`).join("")}</select></div>
      <div class="grid" id="lesson-grid"></div><p class="muted" id="empty" role="status"></p>
    </section>`;
  const search=main.querySelector("#search"),category=main.querySelector("#category");
  function filter() {
    const query=normalize(search.value);
    const matches=lessons.filter(lesson=>
      (!category.value||lesson.category===category.value)&&
      normalize(`${lesson.week}. hafta ${lesson.title} ${lesson.category}`).includes(query));
    main.querySelector("#lesson-grid").innerHTML=weekCards(matches,progress);
    main.querySelector("#empty").textContent=matches.length?"":"Bu aramaya uygun ders bulunamadı.";
  }
  search.addEventListener("input",filter);
  category.addEventListener("change",filter);
  filter();
}

function campus() {
  const progress=read(progressKey,{});
  const types=[...new Set(allLabs.map(item=>item.lab.type))];
  main.innerHTML=`<section class="page-banner">
    <h1 class="page-title">Uygulama Kampüsü</h1>
    <p>${allLabs.length} görev arasından birini seç. Atölyelerini konuya, araca veya haftaya göre bulabilirsin.</p>
    </section>
    <div class="filters"><input class="field" id="camp-search" type="search" aria-label="Görev ara" placeholder="Görev, konu veya hafta ara">
      <select class="field" id="camp-type" aria-label="Atölye türü"><option value="">Tüm atölyeler</option>
        ${types.map(type=>`<option value="${html(type)}">${html(Lab.titleByType[type])}</option>`).join("")}
      </select>
      <label class="toggle-field"><input type="checkbox" id="camp-incomplete"> Tamamlanmayanlar</label>
    </div>
    <p class="section-count" id="camp-count" role="status"></p><div class="grid" id="camp-list"></div>`;
  const search=main.querySelector("#camp-search"),type=main.querySelector("#camp-type"),incomplete=main.querySelector("#camp-incomplete");
  function filter(){
    const query=normalize(search.value);
    const matches=allLabs.filter(({lab,lesson,id})=>
      (!type.value||lab.type===type.value)&&(!incomplete.checked||!progress[lesson.week]?.labs?.[id])&&
      normalize(`${lab.title} ${lesson.title} ${lesson.week}. hafta ${Lab.titleByType[lab.type]}`).includes(query));
    main.querySelector("#camp-count").textContent=matches.length?`${matches.length} uygulama`:"Aramana uygun uygulama bulunamadı.";
    main.querySelector("#camp-list").innerHTML=matches.map(item=>miniLabCard(item,progress)).join("");
  }
  search.addEventListener("input",filter);
  type.addEventListener("change",filter);
  incomplete.addEventListener("change",filter);
  filter();
}

function lessonHeader(lesson, tab) {
  const links=[["","Konu"],["/lab","Uygulamalar"],["/sinav","Mini sınav"]];
  const position=lessons.indexOf(lesson);
  const prev=lessons[position-1],next=lessons[position+1];
  return `<div class="lesson-upper"><a class="back" href="#anasayfa">← Tüm dersler</a>
      <div class="week-pager">${prev?`<a href="${routeWeek(prev.week)}">← ${prev.week}. hafta</a>`:""}
      ${next?`<a href="${routeWeek(next.week)}">${next.week}. hafta →</a>`:""}</div>
    </div><header class="lesson-cover">
    <div class="kicker">${lesson.week}. hafta · ${html(lesson.category)}</div>
    <h1 class="page-title">${html(lesson.title)}</h1>
    </header><nav class="lesson-tabs" aria-label="Ders bölümleri">
      ${links.map(([path,label])=>`<a href="${routeWeek(lesson.week)+path}" ${path===tab?'aria-current="page"':""}>${label}</a>`).join("")}
    </nav>`;
}

function showLesson(lesson,tab,id) {
  const progress=read(progressKey,{});
  const known=progress[lesson.week];
  const selectedLabs=allLabs.filter(item=>item.lesson===lesson);
  let body="";
  if(tab==="/lab"){
    const item=selectedLabs.find(item=>item.id===id);
    if(item){
      body=`<article class="workbench">
        <div class="workbench-head">
        <a class="back" href="${routeWeek(lesson.week)}/lab">← Bu haftanın uygulamaları</a>
        <span class="badge">${html(Lab.titleByType[item.lab.type])} <span id="lab-badge">${known?.labs?.[id]?" · ✓ Tamamlandı":""}</span></span>
        <h2>${html(item.lab.title)}</h2><p>${html(item.lab.brief)}</p></div><div id="workbench-ui"></div>
        <div class="lesson-nav">${selectedLabs[item.index+1]?`<a class="button secondary" href="${routeLab(lesson.week,selectedLabs[item.index+1].id)}">Sonraki uygulama →</a>`:`<a class="button secondary" href="${routeWeek(lesson.week)}/sinav">Mini sınava geç →</a>`}</div>
        </article>`;
      main.innerHTML=lessonHeader(lesson,tab)+body;
      const key=lesson.week+"-"+id;
      Lab.mount(main.querySelector("#workbench-ui"),item.lab,{
        prior:read(projectKey,{})[key],
        finish(){
          const fresh=read(progressKey,{})[lesson.week]?.labs??{};
          const saved=mark(lesson.week,{labs:{...fresh,[id]:true}});
          if(saved)main.querySelector("#lab-badge").textContent=" · ✓ Tamamlandı";
          return saved;
        },
        save(kind,data){
          const projects=read(projectKey,{});
          projects[key]={key,kind,data,title:item.lab.title,week:lesson.week,id,updated:new Date().toISOString()};
          return store(projectKey,projects);
        }
      });
      return;
    }
    body=`<section class="directory"><div class="section-title"><h2>Bu haftanın uygulamaları</h2></div>
      <div class="grid">${selectedLabs.map(item=>miniLabCard(item,progress)).join("")}</div>
      ${selectedLabs.length?"":"<p>Bu hafta için henüz laboratuvar eklenmedi.</p>"}</section>`;
  } else if(tab==="/sinav"){
    main.innerHTML=lessonHeader(lesson,tab)+`<div class="narrow" id="quiz-area"></div>`;
    quiz(lesson,known);
    return;
  } else {
    body=`<div class="lesson-layout"><div>
      <section class="panel"><h2>Konu anlatımı</h2><p>${html(lesson.summary)}</p></section>
      ${lesson.concepts?.length?`<section class="panel"><h2>Kavram kartları</h2><div class="concept-grid">
        ${lesson.concepts.map((item,index)=>`<details class="concept"><summary><span>${String(index+1).padStart(2,"0")}</span>${html(item.term)}</summary><p>${html(item.text)}</p></details>`).join("")}</div></section>`:""}
      <section class="panel activity"><h2>Sınıf görevi</h2><p>${html(lesson.activity)}</p>
      <button type="button" class="secondary" id="done" aria-pressed="${Boolean(known?.done)}">${known?.done?"✓ Etkinlik tamamlandı":"Etkinliği tamamladım"}</button><p role="status" id="done-message" hidden></p></section>
      </div><aside class="panel lesson-side"><h2>Uygulamaya geç</h2>
        ${selectedLabs.map(({lab,id})=>`<a href="${routeLab(lesson.week,id)}"><span>${html(lab.title)}</span><span aria-hidden="true">↗</span></a>`).join("")}
        <a href="${routeWeek(lesson.week)}/sinav"><span>Mini sınav</span><span aria-hidden="true">→</span></a>
      </aside></div>`;
  }
  main.innerHTML=lessonHeader(lesson,tab)+body;
  const done=main.querySelector("#done");
  done?.addEventListener("click",()=>{
    const active=done.getAttribute("aria-pressed")!=="true";
    const message=main.querySelector("#done-message");
    if(!mark(lesson.week,{done:active})){
      message.hidden=false;message.textContent="İlerleme bu tarayıcıya kaydedilemedi.";return;
    }
    message.hidden=true;
    done.setAttribute("aria-pressed",String(active));
    done.textContent=active?"✓ Etkinlik tamamlandı":"Etkinliği tamamladım";
  });
}

function quiz(lesson,known) {
  const parent=main.querySelector("#quiz-area");
  const questions=lesson.quiz.map(question=>({...question,options:Lab.randomize([question.correct,...question.distractors])}));
  if(!questions.length){parent.innerHTML='<p class="panel">Bu haftanın sınavı henüz eklenmedi.</p>';return;}
  parent.innerHTML=`<section class="panel"><h2>Mini sınav</h2>
    <p class="muted">${questions.length} soru${known?.total?` · Son deneme: ${known.correct}/${known.total}`:""}</p>
    <form id="quiz">${questions.map((question,index)=>`<fieldset><legend>${index+1}. ${html(question.prompt)}</legend>
      ${question.options.map((option,i)=>`<label class="option"><input type="radio" name="q${index}" value="${i}" required>
        <span>${html(option)}</span></label>`).join("")}<p class="quiz-note" data-feedback="${index}"></p></fieldset>`).join("")}
      <div class="actions"><button type="submit">Yanıtları kontrol et</button><button class="secondary" type="button" id="quiz-again">Yeni deneme</button></div>
      <p class="score" id="score" role="status"></p>
    </form></section>`;
  parent.querySelector("#quiz-again").addEventListener("click",()=>{quiz(lesson,read(progressKey,{})[lesson.week]);parent.querySelector("input")?.focus();});
  parent.querySelector("#quiz").addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    let correct=0;
    const review=[];
    questions.forEach((question,index)=>{
      const answer=question.options[Number(data.get("q"+index))];
      const match=answer===question.correct;
      correct+=Number(match);
      if(!match)review.push({prompt:question.prompt,correct:question.correct,explanation:question.explanation});
      const feedback=parent.querySelector(`[data-feedback="${index}"]`);
      feedback.classList.toggle("retry",!match);
      feedback.textContent=(match?"Doğru. ":"Doğru yanıt: "+question.correct+" ")+question.explanation;
    });
    const saved=mark(lesson.week,{correct,total:questions.length,review});
    parent.querySelector("#score").textContent=`${questions.length} soruda ${correct} doğru.${saved?"":" Sonuç bu tarayıcıya yazılamadı."}`;
  });
}

function showProgress() {
  const records=read(progressKey,{});
  const projects=Object.values(read(projectKey,{})).sort((a,b)=>b.updated.localeCompare(a.updated));
  const done=lessons.filter(lesson=>records[lesson.week]?.done).length;
  const labsDone=countLabs(records);
  const assessment=lessons.filter(lesson=>records[lesson.week]?.total);
  const mistakes=assessment.flatMap(lesson=>(records[lesson.week].review??[]).map(question=>({lesson,question})));
  main.innerHTML=`<section class="page-banner"><h1 class="page-title">Öğrenci masası</h1>
    <p>Görevleri, son sınav sonuçlarını ve portfolyonu bu tarayıcıda takip et.</p></section>
    <div class="stat-row progress-stats"><div><strong>${labsDone}/${allLabs.length}</strong> laboratuvar</div>
    <div><strong>${done}/${lessons.length}</strong> sınıf görevi</div><div><strong>${assessment.length}</strong> sınav denemesi olan hafta</div></div>
    <section class="panel"><h2>Haftalık gelişim</h2><div class="heatmap">${lessons.map(lesson=>{
      const record=records[lesson.week]??{};
      const count=(lesson.labs??[]).filter((item,index)=>record.labs?.[item.id??String(index+1)]).length;
      const total=lesson.labs?.length??0;
      return `<a href="${routeWeek(lesson.week)}" title="${html(lesson.title)}" class="${count&&count===total?"full":count||record.done||record.total?"started":""}">
        <b>${lesson.week}. hafta</b><span>${count}/${total} görev</span>${record.total?`<span>${record.correct}/${record.total} doğru</span>`:""}
      </a>`;
    }).join("")}</div></section>
    <section class="panel"><h2>Tekrar et</h2>
      ${mistakes.length?mistakes.map(({lesson,question})=>`<details class="concept"><summary>${lesson.week}. hafta · ${html(question.prompt)}</summary><p>${html(question.correct)} ${html(question.explanation)}</p>
      <a href="${routeWeek(lesson.week)}/sinav">Sınavı aç →</a></details>`).join(""):"<p class='muted'>Yanlış yanıt verdiğin sorular burada görünür.</p>"}
    </section>
    <section class="panel"><h2>Portfolyo</h2>
      ${projects.length?`<div class="grid">${projects.map(project=>`<a class="card lab-card" href="${routeLab(project.week,project.id)}"><h3>${html(project.title)}</h3><p>${project.week}. hafta · ${new Intl.DateTimeFormat("tr",{dateStyle:"medium"}).format(new Date(project.updated))}</p><span>Çalışmayı aç ↗</span></a>`).join("")}</div>`:"<p class='muted'>Bir çizimi, belgeyi veya 3B modeli kaydedince burada açabilirsin.</p>"}
    </section><section class="panel"><h2>Rapor ve yedek</h2><p>Raporu tablo olarak indir. Yedek dosyası ilerlemeni ve portfolyo çalışmalarını içerir.</p>
    <div class="actions"><button class="secondary" type="button" id="csv">CSV raporu indir</button><button class="secondary" type="button" id="backup">JSON yedeği indir</button>
    <button class="secondary" type="button" id="restore">Yedekten eksikleri ekle</button><input type="file" id="restore-file" accept=".json,application/json" hidden></div>
    <p id="restore-status" role="status"></p></section>`;
  main.querySelector("#csv").addEventListener("click",()=>{
    const quoted=value=>'"'+String(value).replaceAll('"','""')+'"';
    const lines=["Hafta,Konu,Laboratuvar,SinavDogru,SinavToplam"];
    lessons.forEach(lesson=>{
      const row=records[lesson.week]??{};
      const count=allLabs.filter(item=>item.lesson===lesson&&row.labs?.[item.id]).length;
      lines.push([lesson.week,quoted(" "+lesson.title),count,row.correct??"",row.total??""].join(","));
    });
    Lab.download("bilisim-gelisim.csv","\ufeff"+lines.join("\r\n"),"text/csv;charset=utf-8");
  });
  main.querySelector("#backup").addEventListener("click",()=>{
    const data={version:1,progress:records,projects:read(projectKey,{})};
    Lab.download("bilisim-yedek.json",JSON.stringify(data,null,2),"application/json");
  });
  const file=main.querySelector("#restore-file");
  main.querySelector("#restore").addEventListener("click",()=>file.click());
  file.addEventListener("change",async()=>{
    if(!file.files[0])return;
    const status=main.querySelector("#restore-status");
    let data;
    try{
      if(file.files[0].size>2_000_000)throw Error();
      data=JSON.parse(await file.files[0].text());
      if(data.version!==1||typeof data.progress!=="object"||typeof data.projects!=="object")throw Error();
    }catch{status.textContent="Yedek okunamadı. Atölyeden alınan bir JSON yedeği seç.";return;}
    const restored=validateBackup(data,records);
    if(!restored){status.textContent="Yedekteki çalışma biçimi geçersiz.";return;}
    const saved=store(progressKey,restored.progress)&&store(projectKey,restored.projects);
    showProgress();
    main.querySelector("#restore-status").textContent=saved?"Yedekteki eksik kayıtlar eklendi.":"Bazı kayıtlar tarayıcıya yazılamadı.";
  });
}

function validateBackup(data,records) {
  const progress={...records};
  const projects=read(projectKey,{});
  for(const lesson of lessons){
    const incoming=data.progress?.[lesson.week];
    if(!incoming||typeof incoming!=="object")continue;
    const old=records[lesson.week]??{};
    const available=allLabs.filter(item=>item.lesson===lesson);
    const labs={...old.labs};
    available.forEach(({id})=>{if(incoming.labs?.[id]===true)labs[id]=true;});
    progress[lesson.week]={...old,done:old.done===true||incoming.done===true,labs};
    if(!old.total&&Number.isInteger(incoming.total)&&Number.isInteger(incoming.correct)&&
      incoming.total>0&&incoming.total<=100&&incoming.correct>=0&&incoming.correct<=incoming.total){
      Object.assign(progress[lesson.week],{total:incoming.total,correct:incoming.correct});
    }
  }
  for(const {lab,lesson,id} of allLabs){
    const key=lesson.week+"-"+id;
    const item=data.projects?.[key];
    if(!item||projects[key]||typeof item.updated!=="string"||!Number.isFinite(Date.parse(item.updated)))continue;
    const value=item.data;
    let valid=false;
    if(lab.type==="pixels")valid=Array.isArray(value?.cells)&&value.cells.length===144&&value.cells.every(color=>typeof color==="string"&&/^#[\da-f]{6}$/i.test(color));
    if(lab.type==="shape")valid=typeof value?.color==="string"&&/^#[\da-f]{6}$/i.test(value.color)&&
      ["w","h","d","rx","ry"].every(key=>Number.isInteger(value[key])&&Math.abs(value[key])<=180);
    if(lab.type==="writer")valid=["white","navy","garden"].includes(value?.theme)&&Array.isArray(value.blocks)&&value.blocks.length===lab.seed.length&&
      value.blocks.every(block=>typeof block?.title==="string"&&block.title.length<=100&&typeof block.text==="string"&&block.text.length<=4000);
    if(valid)projects[key]={key,kind:lab.type,data:value,title:lab.title,week:lesson.week,id,updated:item.updated};
  }
  return {progress,projects};
}

function render(focus=false) {
  const route=location.hash.slice(1);
  const [base,section,id]=route.split("/");
  const selected=lessons.find(lesson=>"hafta-"+lesson.week===base);
  const active=["kampus","ilerleme"].includes(base)?base:"anasayfa";
  document.querySelectorAll("[data-nav]").forEach(link=>{
    if(link.dataset.nav===active&&base!=="duzenle")link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  document.title=(selected?selected.title+" · ":"")+"Bilişim Atölyesi";
  if(base==="icerik"){main.focus();return;}
  if(selected)showLesson(selected,["lab","sinav"].includes(section)?"/"+section:"",id);
  else if(base==="kampus")campus();
  else if(base==="ilerleme")showProgress();
  else if(base==="duzenle")window.ContentEditor.mount(main,{lessons,html,read,store,download:Lab.download,titleByType:Lab.titleByType});
  else home();
  if(focus){window.scrollTo(0,0);main.focus({preventScroll:true});}
}

window.addEventListener("hashchange",()=>render(true));
render();

