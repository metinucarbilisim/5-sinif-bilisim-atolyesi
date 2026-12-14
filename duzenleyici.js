"use strict";

window.ContentEditor = (() => {
  const draftKey="bilisim-atolyesi-draft-v2";
  const legacyKey="bilisim-atolyesi-draft-v1";
  const common=["title","category","summary","activity"];
  const legacyFields=[...common,"quiz"];
  const modes={
    decision:"Karar oyunu",order:"Sıralama",build:"Montaj ve eşleştirme",network:"Ağ simülatörü",
    pixels:"Piksel stüdyosu",shape:"3B stüdyo",writer:"Belge ve sunu",model:"Makine öğrenmesi",robot:"Robot kodlama",sheet:"Hesap tablosu"
  };

  function mount(main,{lessons,html,read,store,download}) {
    if(!lessons.length){main.innerHTML="<p>Ders dosyası yüklenemedi.</p>";return;}
    const saved=read(draftKey,null);
    const legacy=Array.isArray(read(legacyKey,null))?read(legacyKey,[]):[];
    const known=structuredClone(lessons);
    for(const lesson of known){
      lesson.concepts??=[];
      lesson.quiz??=[];
      lesson.labs??=[];
      lesson.labs.forEach((lab,index)=>{lab.id??=String(index+1);});
      const stored=saved?.changes?.[lesson.week];
      const old=legacy.find(item=>item.week===lesson.week);
      if(stored)Object.assign(lesson,structuredClone(stored));
      else if(!saved&&old)legacyFields.forEach(key=>{if(old[key]!=null)lesson[key]=structuredClone(old[key]);});
    }
    const templates=Object.fromEntries(lessons.flatMap(lesson=>lesson.labs??[]).map(lab=>[lab.type,lab]));
    main.innerHTML=`<div class="narrow">
      <a class="back" href="#anasayfa">← Tüm dersler</a>
      <section class="page-banner"><h1 class="page-title">İçerik düzenleyici</h1>
      <p>Dersi, sınavı ve atölyeyi formla düzenle. Yayınlamak için indirdiğin dersler.js dosyasını GitHub’a yükle.</p></section>
      <section class="panel">
      <label class="editor-field">Hafta<select class="field" id="editor-week">${known.map(lesson=>`<option value="${lesson.week}">${lesson.week}. hafta · ${html(lesson.title)}</option>`).join("")}</select></label>
      <form id="content-form" novalidate></form>
      </section></div>`;
    const select=main.querySelector("#editor-week"), form=main.querySelector("#content-form");
    let current=known[0], dirty=false;
    const materialize=item=>JSON.stringify({...item,labs:item.labs.map(({id,...lab},i)=>({...lab,id:id??String(i+1)}))});
    const base=Object.fromEntries(lessons.map(item=>[item.week,materialize(item)]));

    let notice="";
    const field=(label,name,value,kind="text",extra="")=>`<label class="editor-field">${html(label)}
      ${kind==="area" ? `<textarea class="field" name="${name}" rows="3" ${extra}>${html(value)}</textarea>` :
      `<input class="field" name="${name}" type="${kind}" value="${html(value)}" ${extra}>`}
      </label>`;
    const selectField=(label,name,value,options)=>`<label class="editor-field">${html(label)}<select class="field" name="${name}">
      ${Object.entries(options).map(([key,text])=>`<option value="${html(key)}" ${key===value?"selected":""}>${html(text)}</option>`).join("")}</select></label>`;
    const joinList=items=>items.join("\n");
    const nField=(label,name,value,min,max)=>field(label,name,value,"number",`min="${min}" max="${max}" step="1"`);
    function questionFields(question={}){
      return `<fieldset data-question><legend>Soru</legend>
        ${field("Soru metni","prompt",question.prompt)}
        ${field("Doğru cevap","correct",question.correct)}
        <div class="editor-row">${field("Yanlış seçenek 1","wrong1",question.distractors?.[0])}
        ${field("Yanlış seçenek 2","wrong2",question.distractors?.[1])}</div>
        ${field("Cevap açıklaması","explanation",question.explanation,"area")}
        <button type="button" class="secondary remove-item">Soruyu kaldır</button></fieldset>`;
    }
    function conceptFields(concept={}){
      return `<fieldset data-concept><legend>Kavram</legend>
        ${field("Kavram adı","term",concept.term)}${field("Açıklama","text",concept.text,"area")}
        <button type="button" class="secondary remove-item">Kartı kaldır</button></fieldset>`;
    }
    function labFields(lab){
      let controls="";
      switch(lab.type){
      case "decision":
        controls=field("Doğru karar","answer",lab.answer)+field("Yanlış kararlar · Her satıra bir seçenek","options",joinList(lab.options),"area")+field("Doğru kararda gösterilecek geri bildirim","feedback",lab.feedback,"area");
        break;
      case "order":
      case "network":
        controls=field(lab.type==="order"?"Adımlar · Doğru sırayla her satıra bir adım":"Bağlantı yolu · Başlangıçtan hedefe her satıra bir cihaz","sequence",joinList(lab.steps??lab.path),"area")+field("Görev tamamlanınca gösterilecek geri bildirim","feedback",lab.feedback,"area");
        break;
      case "build":
        controls=field("Yuvalar · Her satır: Görev | Doğru parça | Yanlış parça | Yanlış parça","slots",joinList(lab.slots.map(slot=>[slot.name,slot.correct,...slot.options].join(" | "))),"area")+field("Doğru kurulumda gösterilecek geri bildirim","feedback",lab.feedback,"area");
        break;
      case "pixels":
        controls=selectField("Başlangıç görseli","sample",lab.sample,{blank:"Boş tuval",rocket:"Roket",garden:"Bahçe",checker:"Dama"})+nField("En az kaç hücre değişmeli?","minimum",lab.minimum,1,144);
        break;
      case "shape":
        controls=field("Nesne adı","shape",lab.shape)+field("Başlangıç rengi","color",lab.color,"color")+
         `<div class="editor-row">${nField("Hedef genişlik","w",lab.target[0],1,9)}${nField("Hedef yükseklik","h",lab.target[1],1,9)}${nField("Hedef derinlik","d",lab.target[2],1,9)}</div>`;
        break;
      case "writer":
        controls=nField("En az kelime sayısı","minimum",lab.minimum,1,600)+
        lab.seed.map((block,index)=>`<fieldset data-text-block><legend>${lab.mode==="sunu"?"Slayt "+(index+1):"Belge şablonu"}</legend>${field("Başlangıç başlığı","blockTitle",block.title)}
        ${field("Başlangıç metni","blockText",block.text,"area")}</fieldset>`).join("");
        break;
      case "model":
        controls=`<div class="editor-row">${field("X ekseni","xLabel",lab.xLabel)}${field("Y ekseni","yLabel",lab.yLabel)}</div>`+
          field("Eğitim örnekleri · Her satır: Etiket | X | Y","points",joinList(lab.points.map(point=>[point.label,point.x,point.y].join(" | "))),"area")+
          `<div class="editor-row">${nField("Test X","testX",lab.testX,0,10)}${nField("Test Y","testY",lab.testY,0,10)}</div>`;
        break;
      case "robot":
        controls='<p class="muted">Harita 6 × 6. Sol üst hücre 0, sağ alt hücre 35. Hücreleri soldan sağa numaralandır.</p>'+
          `<div class="editor-row">${nField("Başlangıç hücresi","start",lab.start,0,35)}${nField("Hedef hücre","goal",lab.goal,0,35)}</div>`+
          field("Engeller · Hücre numaralarını virgülle ayır","walls",lab.walls.join(", "));
        break;
      case "sheet":
        controls=selectField("Beklenen işlem","operation",lab.operation,{sum:"TOPLA",average:"ORTALAMA"})+
          field("Tablo verisi · Her satır: Ad | Sayı (ondalıkta nokta kullan)","items",joinList(lab.items.map(item=>[item.caption,item.value].join(" | "))),"area");
        break;
      }
      return `<details class="lab-edit" data-lab="${html(lab.id)}" data-type="${html(lab.type)}" data-mode="${html(lab.mode??"")}">
        <summary>${html(lab.title)} · ${html(modes[lab.type])}</summary>
        ${field("Görev adı","labTitle",lab.title)}
        ${field("Öğrenciye gösterilecek yönerge","brief",lab.brief,"area")}
        ${controls}
        <div class="actions"><button type="button" class="secondary clone-lab">Örneği çoğalt</button>
        <button type="button" class="secondary remove-lab">Örneği taslaktan çıkar</button></div></details>`;
    }

    function render() {
      form.innerHTML=`
        <div class="editor-sticky"><div class="actions"><button type="submit">Taslağı kaydet</button><button type="button" class="secondary" id="export">dersler.js indir</button></div>
        <p id="edit-message" role="status">${html(notice)}</p></div>
        ${field("Konu başlığı","title",current.title)}${field("Konu alanı","category",current.category)}
        ${field("Konu anlatımı","summary",current.summary,"area")}${field("Sınıf görevi","activity",current.activity,"area")}
        <details open><summary>Uygulama örnekleri</summary>
          <div id="lab-edit-list">${current.labs.map(labFields).join("")}</div>
          <div class="editor-row">${selectField("Yeni örnek türü","newType","decision",modes)}
            <div class="actions"><button type="button" class="secondary" id="add-lab">Örnek ekle</button></div></div>
        </details>
        <details><summary>Kavram kartları</summary><div id="concept-edit-list">${current.concepts.map(conceptFields).join("")}</div>
          <button type="button" class="secondary" id="add-concept">Kart ekle</button></details>
        <details><summary>Mini sınav soruları</summary><div id="question-edit-list">${current.quiz.map(questionFields).join("")}</div>
          <button type="button" class="secondary" id="add-question">Soru ekle</button></details>`;
    }
    render();
    const flags={decision:["answer","options","feedback"],order:["sequence","feedback"],build:["slots","feedback"],network:["sequence","feedback"],
      pixels:["sample","minimum"],shape:["shape","color","w","h","d"],writer:["minimum"],model:["xLabel","yLabel","points","testX","testY"],robot:["start","goal"],sheet:["items","operation"]};
    const rows=text=>text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    const parts=line=>line.split("|").map(value=>value.trim());
    const unique=items=>new Set(items.map(value=>String(value).toLocaleLowerCase("tr"))).size===items.length;
    const get=(scope,name)=>scope.querySelector(`[name="${name}"]`).value.trim();
    function bad(scope,name,message){throw {input:scope.querySelector(`[name="${name}"]`),message};}
    function required(scope,name) {
      const value=get(scope,name);
      if(!value)bad(scope,name,"Boş bırakılan alanı doldur.");
      return value;
    }
    function count(scope,name,min,max){
      const value=Number(required(scope,name));
      if(!Number.isInteger(value)||value<min||value>max)bad(scope,name,`${min} ile ${max} arasında bir tam sayı yaz.`);
      return value;
    }
    function sequence(scope,name,min,max){
      const values=rows(required(scope,name));
      if(values.length<min||values.length>max||!unique(values))bad(scope,name,`${min}–${max} adet benzersiz satır yaz.`);
      return values;
    }

    function parseLab(row){
      const type=row.dataset.type;
      const lab={type,id:row.dataset.lab,title:required(row,"labTitle"),brief:required(row,"brief")};
      flags[type].forEach(name=>required(row,name));
      switch(type){
      case "decision":{
        const options=sequence(row,"options",2,6),answer=get(row,"answer");
        if(!unique([answer,...options]))bad(row,"options","Doğru ve yanlış seçenekler farklı olmalı.");
        return {...lab,answer,options,feedback:get(row,"feedback")};
      }
      case "order":
      case "network":
        return {...lab,[type==="order"?"steps":"path"]:sequence(row,"sequence",2,12),feedback:get(row,"feedback")};
      case "build":{
        const slots=sequence(row,"slots",1,12).map(parts).map(([name,correct,...options])=>{
          if(!name||!correct||options.length<2||options.some(value=>!value)||!unique([correct,...options]))bad(row,"slots","Her satır bir ad, doğru parça ve en az iki farklı yanlış parça içermeli.");
          return {name,correct,options};
        });
        return {...lab,slots,feedback:get(row,"feedback")};
      }
      case "pixels":
        return {...lab,sample:get(row,"sample"),minimum:count(row,"minimum",1,144)};
      case "shape":
        return {...lab,shape:get(row,"shape"),color:get(row,"color"),target:["w","h","d"].map(name=>count(row,name,1,9))};
      case "writer":
        return {...lab,mode:row.dataset.mode,minimum:count(row,"minimum",1,600),seed:[...row.querySelectorAll("[data-text-block]")].map(block=>({title:get(block,"blockTitle"),text:get(block,"blockText")}))};
      case "model":{
        const points=sequence(row,"points",2,40).map(parts).map(([label,x,y])=>{
          const valid=value=>value!==undefined&&value!==""&&Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=10;
          if(!label||!valid(x)||!valid(y))bad(row,"points","Her satıra etiket ve 0–10 arasında iki tam sayı yaz.");
          return {label,x:Number(x),y:Number(y)};
        });
        const labels=new Set(points.map(point=>point.label));
        if(labels.size<2||labels.size>4)bad(row,"points","Örnekler için 2–4 farklı etiket kullan.");
        return {...lab,xLabel:get(row,"xLabel"),yLabel:get(row,"yLabel"),points,testX:count(row,"testX",0,10),testY:count(row,"testY",0,10)};
      }
      case "robot":{
        const start=count(row,"start",0,35),goal=count(row,"goal",0,35);
        const walls=get(row,"walls").split(",").map(item=>item.trim()).filter(Boolean).map(Number);
        if(start===goal)bad(row,"goal","Başlangıç ve hedef farklı hücrelerde olmalı.");
        if(walls.some(cell=>!Number.isInteger(cell)||cell<0||cell>35||cell===start||cell===goal))bad(row,"walls","Engelleri 0–35 arasında, başlangıç ve hedef dışındaki hücrelere koy.");
        const reachable=new Set([start]), queue=[start];
        while(queue.length){
          const idx=queue.shift(),row=Math.floor(idx/6),col=idx%6;
          for(const [r,c] of [[row-1,col],[row+1,col],[row,col-1],[row,col+1]]){
            const next=r*6+c;
            if(r>=0&&r<6&&c>=0&&c<6&&!reachable.has(next)&&!walls.includes(next)){reachable.add(next);queue.push(next);}
          }
        }
        if(!reachable.has(goal))bad(row,"walls","Bu engeller hedefe giden bütün yolları kapatıyor.");
        return {...lab,start,goal,walls:[...new Set(walls)]};
      }
      case "sheet":{
        const items=sequence(row,"items",2,20).map(parts).map(([caption,value])=>{
          if(!caption||value===undefined||!value||!Number.isFinite(Number(value)))bad(row,"items","Her satırda bir ad ve geçerli bir sayı bulunmalı.");
          return {caption,value:Number(value)};
        });
        return {...lab,items,operation:get(row,"operation")};
      }
      }
      return lab;
    }

    function save(){
      const result={week:current.week};
      try{
        for(const key of common)result[key]=required(form,key);
        result.concepts=[...form.querySelectorAll("[data-concept]")].map(row=>({term:required(row,"term"),text:required(row,"text")}));
        result.quiz=[...form.querySelectorAll("[data-question]")].map(row=>{
          const prompt=required(row,"prompt"),correct=required(row,"correct"),distractors=[required(row,"wrong1"),required(row,"wrong2")];
          if(!unique([correct,...distractors]))bad(row,"correct","Bir sorunun seçeneklerinin tümü farklı olmalı.");
          return {prompt,correct,distractors,explanation:required(row,"explanation")};
        });
        result.labs=[...form.querySelectorAll("[data-lab]")].map(parseLab);
      } catch(error){
        if(!error.input)throw error;
        for(let parent=error.input.parentElement;parent&&parent!==form;parent=parent.parentElement)if(parent.tagName==="DETAILS")parent.open=true;
        error.input.focus();
        form.querySelector("#edit-message").textContent=error.message;
        return false;
      }
      Object.assign(current,result);
      dirty=false;
      [...select.options].find(option=>Number(option.value)===current.week).textContent=`${current.week}. hafta · ${current.title}`;
      const changes={};
      known.forEach(item=>{ if(materialize(item)!==base[item.week])changes[item.week]=item; });
      notice=store(draftKey,{changes})?"Taslak bu tarayıcıya kaydedildi.":"Tarayıcıya yazılamadı. İndirme seçeneğini kullanabilirsin.";
      form.querySelector("#edit-message").textContent=notice;
      return true;
    }

    function insertLab(template){
      const copy=structuredClone(template);
      copy.id="k"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
      copy.title+=" · Yeni örnek";
      const list=form.querySelector("#lab-edit-list");
      list.insertAdjacentHTML("beforeend",labFields(copy));
      list.lastElementChild.open=true;
      list.lastElementChild.querySelector("input").focus();
      dirty=true;
    }
    select.addEventListener("change",()=>{
      if(dirty&&!save()){select.value=current.week;return;}
      current=known.find(lesson=>lesson.week===Number(select.value));
      notice="";
      render();
    });
    form.addEventListener("input",()=>{dirty=true;});
    form.addEventListener("submit",event=>{event.preventDefault();save();});
    form.addEventListener("click",event=>{
      const button=event.target.closest("button");
      if(!button)return;
      if(button.id==="add-question"||button.id==="add-concept"){
        const question=button.id==="add-question";
        const list=form.querySelector(question?"#question-edit-list":"#concept-edit-list");
        list.insertAdjacentHTML("beforeend",question?questionFields():conceptFields());
        list.lastElementChild.querySelector("input").focus();dirty=true;
      } else if(button.classList.contains("remove-item")){
        const group=button.closest("fieldset");
        const control=group.hasAttribute("data-question")?"#add-question":"#add-concept";
        group.remove();form.querySelector(control).focus();dirty=true;
      } else if(button.id==="add-lab"){
        insertLab(templates[get(form,"newType")]);
      } else if(button.classList.contains("clone-lab")){
        try{insertLab(parseLab(button.closest("[data-lab]")));}
        catch(error){if(!error.input)throw error;error.input.focus();form.querySelector("#edit-message").textContent=error.message;}
      } else if(button.classList.contains("remove-lab")){
        button.closest("[data-lab]").remove();form.querySelector("#add-lab").focus();dirty=true;
      } else if(button.id==="export"&&save()){
        download("dersler.js","window.DERSLER = "+JSON.stringify(known,null,2)+";\n","text/javascript;charset=utf-8");
        form.querySelector("#edit-message").textContent="Ders dosyası indirildi. Yayın için GitHub’daki dersler.js dosyasının yerine yükle.";
      }
    });
  }
  return {mount};
})();

