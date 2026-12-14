"use strict";

window.AtolyeLab = (() => {
  const titleByType = {
    decision: "Karar oyunu", order: "Sıralama", build: "Montaj ve eşleştirme",
    network: "Ağ simülatörü", pixels: "Piksel stüdyosu", shape: "3B stüdyo",
    writer: "Belge ve sunu", model: "Makine öğrenmesi", robot: "Robot kodlama",
    sheet: "Hesap tablosu"
  };
  const iconByType = {
    decision:"◇", order:"↕", build:"⊞", network:"⌁", pixels:"▦",
    shape:"◈", writer:"▤", model:"✳", robot:"⌘", sheet:"▥"
  };
  const esc = text => String(text ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const randomize = list => {
    const result = [...list];
    for (let index = result.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index],result[other]] = [result[other],result[index]];
    }
    return result;
  };
  function download(name, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const address = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = address;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(address), 3000);
  }

  function mount(root, lab, hooks) {
    root.innerHTML = `<div class="lab-work"></div><p class="lab-message" id="lab-message" role="status"></p>`;
    const work = root.querySelector(".lab-work");
    function show(text, ok = false) {
      const message = root.querySelector("#lab-message");
      message.classList.toggle("success", ok);
      message.textContent = text;
    }
    const context = {
      work, show,
      finish(message) {
        const saved = hooks.finish();
        show(message + (saved ? "" : " İlerleme bu tarayıcıya yazılamadı."), true);
      },
      save(kind, data) {
        const saved = hooks.save(kind, data);
        show(saved ? "Çalışman portfolyoya kaydedildi." : "Çalışma kaydedilemedi. Depolama alanını kontrol et.");
      },
      prior: hooks.prior
    };
    const engines = {decision, order, build, network, pixels, shape, writer, model, robot, sheet};
    if (engines[lab.type]) engines[lab.type](context, lab);
    else show("Bu atölye türü yüklenemedi.");
  }

  function decision({work,finish,show}, lab) {
    const items = randomize([lab.answer,...lab.options]);
    work.innerHTML = `<div class="choice-stack">${items.map((item,index) =>
      `<button class="option-tile" type="button" data-choice="${index}">${esc(item)}</button>`).join("")}</div>`;
    work.addEventListener("click", event => {
      const button = event.target.closest("[data-choice]");
      if (!button) return;
      const correct = items[Number(button.dataset.choice)] === lab.answer;
      work.querySelectorAll("button").forEach(item => item.classList.remove("right","retry"));
      button.classList.add(correct ? "right" : "retry");
      if (correct) finish(lab.feedback);
      else show("Bu seçeneğin sonucunu bir daha düşün. Başka bir seçeneği deneyebilirsin.");
    });
  }

  function order({work,finish,show}, lab) {
    let chosen = [];
    const available = randomize(lab.steps.map((_,index)=>index));
    work.innerHTML = `<div class="split-lab">
      <section class="lab-tray"><h3>Kartlar</h3><div id="order-bank" class="choice-stack"></div></section>
      <section class="lab-tray"><h3>Benim sıram</h3><ol id="order-answer"></ol></section>
      </div><div class="actions"><button type="button" id="order-check">Sıralamayı denetle</button>
      <button type="button" class="secondary" id="order-reset">Baştan başla</button></div>`;
    function repaint() {
      work.querySelector("#order-bank").innerHTML = available.filter(index=>!chosen.includes(index))
        .map(index=>`<button type="button" class="option-tile" data-add="${index}">${esc(lab.steps[index])}</button>`).join("");
      work.querySelector("#order-answer").innerHTML = chosen.map(index=>
        `<li><button type="button" class="option-tile" aria-label="${esc(lab.steps[index])} kartını çıkar" data-del="${index}">${esc(lab.steps[index])} <span aria-hidden="true">×</span></button></li>`).join("");
    }
    repaint();
    work.addEventListener("click",event=>{
      const button=event.target.closest("button");
      if(!button)return;
      if(button.hasAttribute("data-add")) {
        chosen.push(Number(button.dataset.add));
        repaint();
        (work.querySelector("#order-bank button") ?? work.querySelector("#order-check")).focus();
      } else if(button.hasAttribute("data-del")) {
        const index=Number(button.dataset.del);
        chosen=chosen.filter(item=>item!==index);
        repaint();
        work.querySelector(`[data-add="${index}"]`).focus();
      } else if(button.id==="order-reset") {
        chosen=[];
        repaint();
        show("Kartlar sıfırlandı.");
      } else if(button.id==="order-check") {
        if(chosen.length!==lab.steps.length) show("Önce bütün kartları sıraya ekle.");
        else if(chosen.every((item,index)=>item===index)) finish(lab.feedback);
        else show("Sırada bir karışıklık var. Bir kartı çıkarıp yeniden yerleştirebilirsin.");
      }
    });
  }

  function build({work,finish,show}, lab) {
    const options = lab.slots.map(slot=>randomize([slot.correct,...slot.options]));
    work.innerHTML = `<form id="build-form">
      <div class="build-board">${lab.slots.map((slot,index)=>`
        <label class="build-slot"><span class="build-number">${index+1}</span>
          <span>${esc(slot.name)}</span><select class="field" name="slot${index}" required>
            <option value="">Parça veya seçenek seç</option>
            ${options[index].map((item,i)=>`<option value="${i}">${esc(item)}</option>`).join("")}
          </select>
        </label>`).join("")}</div>
      <button type="submit">Kurulumu denetle</button></form>`;
    work.querySelector("form").addEventListener("submit",event=>{
      event.preventDefault();
      let successes=0;
      lab.slots.forEach((slot,index)=>{
        const select=event.currentTarget.elements.namedItem("slot"+index);
        const match=options[index][Number(select.value)]===slot.correct;
        successes+=Number(match);
        select.closest("label").classList.toggle("right",match);
        select.closest("label").classList.toggle("retry",!match);
        select.setAttribute("aria-invalid",String(!match));
      });
      if(successes===lab.slots.length) finish(lab.feedback);
      else show(`${successes}/${lab.slots.length} yuva doğru. İşaretlenen yuvaları yeniden kontrol et.`);
    });
  }

  function network({work,finish,show},lab) {
    const devices=randomize(lab.path.map((_,index)=>index));
    let path=[0];
    work.innerHTML=`<section class="lab-tray"><h3>Cihaz dolabı</h3>
      <div class="device-list" id="device-list"></div></section>
      <section class="lab-tray"><h3>Kurulan bağlantı</h3><ol class="network-path" id="network-path"></ol></section>
      <div class="actions"><button id="packet" type="button">Paketi gönder</button>
      <button id="unlink" type="button" class="secondary">Son bağlantıyı çıkar</button></div>`;
    function redraw() {
      work.querySelector("#device-list").innerHTML=devices.map(index=>
        `<button type="button" class="device secondary" data-device="${index}" ${path.includes(index)?"disabled":""}>${esc(lab.path[index])}</button>`).join("");
      work.querySelector("#network-path").innerHTML=path.map(index=>`<li>${esc(lab.path[index])}</li>`).join("");
    }
    redraw();
    work.addEventListener("click",event=>{
      const item=event.target.closest("button");
      if(!item)return;
      if(item.hasAttribute("data-device")){
        path.push(Number(item.dataset.device));
        redraw();
        (work.querySelector("#device-list button:enabled") ?? work.querySelector("#packet")).focus();
      } else if(item.id==="unlink"){
        if(path.length>1)path.pop();
        redraw();
      } else if(item.id==="packet"){
        if(path.length<lab.path.length){show("Önce yol üzerindeki tüm cihazları bağla.");return;}
        if(path.every((device,index)=>device===index)){
          work.querySelectorAll("#network-path li").forEach((node,index)=>{
            node.style.setProperty("--delay",(index*110)+"ms");
            node.classList.add("transferred");
          });
          finish("Paket hedefe ulaştı. "+lab.feedback);
        } else show("Paket hedefe ulaşmadı. Cihazların sırasını değiştirip tekrar dene.");
      }
    });
  }

  const colors=["#f9fafc","#e6c5ff","#724ad9","#292344","#1cb994","#87daff","#f9ba48","#f56977","#fff0b5","#fb8959"];
  const dimension=12;
  function pixelSample(key) {
    return Array.from({length:dimension*dimension},(_,index)=>{
      const x=index%dimension,y=Math.floor(index/dimension);
      if(key==="checker") return (x+y)%2===0 ? colors[5] : colors[1];
      if(key==="rocket"){
        if(y>=3&&y<=8&&x>=4&&x<=7)return y===5 ? colors[5] : colors[2];
        if((y===2&&(x===5||x===6))||(y===8&&(x===3||x===8)))return colors[7];
      }
      if(key==="garden"){
        if(y===5&&x>=4&&x<=7 || x===6&&y>=6&&y<=9)return colors[4];
        if(y===4&&x===6)return colors[6];
        if(y>=10)return colors[2];
      }
      return colors[0];
    });
  }
  function pixels({work,finish,show,save,prior},lab) {
    const sample=pixelSample(lab.sample);
    let board=prior?.kind==="pixels"&&prior.data?.cells?.length===sample.length ? [...prior.data.cells] : [...sample];
    let color=colors[2], painting=false, history=[];
    work.innerHTML=`<div class="pixel-layout"><section class="pixel-paper">
      <div id="pixel-grid" class="pixel-grid" role="group" aria-label="12 × 12 piksel tuvali"></div></section>
      <div class="pixel-controls"><h3>Renkler</h3>
      <div class="swatches" aria-label="Renk paleti">${colors.map((value,i)=>`<button type="button" data-color="${i}" style="--swatch:${value}" aria-label="Renk ${i+1}" aria-pressed="${value===color}"></button>`).join("")}</div>
      <p class="muted">Ok tuşlarıyla kare değiştir. Enter veya boşlukla boya. İlk renk silgi olarak kullanılabilir.</p>
      <p id="pixel-count"></p><div class="actions">
      <button type="button" class="secondary" id="pixel-undo">Geri al</button>
      <button type="button" class="secondary" id="pixel-reset">Şablona dön</button>
      <button type="button" id="pixel-check">Görevi denetle</button>
      <button type="button" class="secondary" id="pixel-save">Portfolyoya kaydet</button>
      <button type="button" class="secondary" id="pixel-download">PNG indir</button>
      </div></div></div>`;
    const grid=work.querySelector("#pixel-grid");
    grid.innerHTML=board.map((value,index)=>`<button type="button" data-cell="${index}" style="--paint:${value}" tabindex="${index===0?0:-1}" aria-label="Satır ${Math.floor(index/dimension)+1}, sütun ${index%dimension+1}"></button>`).join("");
    const tileList=[...grid.children];
    const count=()=>board.filter((value,index)=>value!==sample[index]).length;
    function redraw(){
      tileList.forEach((tile,index)=>tile.style.setProperty("--paint",board[index]));
      work.querySelector("#pixel-count").textContent=`${count()} / ${lab.minimum} kare değişti`;
      work.querySelector("#pixel-undo").disabled=!history.length;
    }
    function paint(index) {
      if(index<0||index>=board.length||board[index]===color)return;
      history.push([index,board[index]]);
      board[index]=color;
      redraw();
    }
    function focusCell(cell){
      grid.querySelector('[tabindex="0"]').tabIndex=-1;
      cell.tabIndex=0;
      cell.focus();
    }
    grid.addEventListener("pointerdown",event=>{
      const item=event.target.closest("[data-cell]");
      if(!item||event.button!==0)return;
      if(event.pointerType==="mouse") painting=true;
      paint(Number(item.dataset.cell));
      focusCell(item);
    });
    grid.addEventListener("pointerover",event=>{
      const item=event.target.closest("[data-cell]");
      if(painting&&event.buttons===1&&item)paint(Number(item.dataset.cell));
    });
    grid.addEventListener("pointerup",()=>{painting=false;});
    grid.addEventListener("pointerleave",()=>{painting=false;});
    grid.addEventListener("keydown",event=>{
      const tile=event.target.closest("[data-cell]");
      const moves={ArrowUp:-dimension,ArrowDown:dimension,ArrowLeft:-1,ArrowRight:1};
      if(tile&&event.key in moves){
        event.preventDefault();
        const next=Number(tile.dataset.cell)+moves[event.key];
        if(tileList[next])focusCell(tileList[next]);
      }
    });
    redraw();
    work.addEventListener("click",event=>{
      const item=event.target.closest("button");
      if(!item)return;
      if(item.hasAttribute("data-cell"))paint(Number(item.dataset.cell));
      else if(item.hasAttribute("data-color")){
        color=colors[Number(item.dataset.color)];
        work.querySelectorAll("[data-color]").forEach(button=>button.setAttribute("aria-pressed",String(button===item)));
      } else if(item.id==="pixel-undo"){
        if(history.length){
          const [index,previous]=history.pop();
          board[index]=previous;
          redraw();
        }
      } else if(item.id==="pixel-reset"){
        board=[...sample];
        history=[];
        redraw();
      } else if(item.id==="pixel-check"){
        if(count()>=lab.minimum)finish("Mozaik tamamlandı. Portfolyoya kaydedebilir veya PNG olarak indirebilirsin.");
        else show("Görevde istenen sayıya ulaşana kadar birkaç kare daha değiştir.");
      } else if(item.id==="pixel-save")save("pixels",{cells:[...board]});
      else if(item.id==="pixel-download"){
        const canvas=document.createElement("canvas");
        canvas.width=canvas.height=dimension*24;
        const context=canvas.getContext("2d");
        board.forEach((value,index)=>{
          context.fillStyle=value;
          context.fillRect((index%dimension)*24,Math.floor(index/dimension)*24,24,24);
        });
        canvas.toBlob(blob=>{if(blob)download("piksel-calismam.png",blob);});
      }
    });
  }

  function shape({work,finish,show,save,prior},lab) {
    const existing=prior?.kind==="shape" ? prior.data : {};
    const controls=[
      ["w","Genişlik",1,9,existing.w??3],["h","Yükseklik",1,9,existing.h??3],
      ["d","Derinlik",1,9,existing.d??3],["rx","Dikey dönüş",-85,85,existing.rx??-20],
      ["ry","Yatay dönüş",-180,180,existing.ry??36]
    ];
    work.innerHTML=`<div class="split-lab"><section class="shape-stage" aria-hidden="true">
      <div class="shape-model">${["front","back","left","right","top","bottom"].map(face=>`<div class="face ${face}"></div>`).join("")}</div>
      </section><form class="shape-tools">
      ${controls.map(([id,name,min,max,value])=>`<label class="control-range">${name} <output id="read-${id}"></output><input type="range" name="${id}" min="${min}" max="${max}" value="${value}"></label>`).join("")}
      <label class="editor-field">Yüzey rengi<input name="color" type="color" value="${esc(existing.color??lab.color)}"></label>
      <div class="actions"><button type="submit">Ölçüleri denetle</button><button type="button" class="secondary" id="shape-save">Portfolyoya kaydet</button></div></form></div>`;
    const form=work.querySelector("form"), object=work.querySelector(".shape-model");
    function fields(){
      const data=Object.fromEntries(new FormData(form));
      controls.forEach(([key])=>data[key]=Number(data[key]));
      return data;
    }
    function draw(){
      const data=fields();
      controls.forEach(([key])=>{
        form.querySelector("#read-"+key).textContent=data[key]+(["w","h","d"].includes(key)?" birim":"°");
      });
      for(const key of ["w","h","d"])object.style.setProperty("--"+key,(data[key]*19)+"px");
      object.style.setProperty("--rx",data.rx+"deg");
      object.style.setProperty("--ry",data.ry+"deg");
      object.style.setProperty("--object",data.color);
    }
    draw();
    form.addEventListener("input",draw);
    form.addEventListener("submit",event=>{
      event.preventDefault();
      const data=fields();
      const result=[data.w,data.h,data.d];
      if(result.every((value,index)=>value===lab.target[index]))finish(lab.shape+" görevdeki ölçülere ulaştı.");
      else show("Ölçüler hedefe uymuyor. Genişlik, yükseklik ve derinliği görev yönergesiyle karşılaştır.");
    });
    work.querySelector("#shape-save").addEventListener("click",()=>save("shape",fields()));
  }

  function writer({work,finish,show,save,prior},lab) {
    const slides=lab.mode==="sunu";
    let blocks=(prior?.kind==="writer" ? prior.data?.blocks : lab.seed).map(block=>({...block}));
    let current=0, theme=prior?.kind==="writer" ? prior.data.theme : "white";
    const themes={white:"Açık",navy:"Lacivert",garden:"Yeşil"};
    work.innerHTML=`<div class="split-lab">
      <div class="lab-tray"><h3>${slides?"Sunu düzenleyici":"Belge düzenleyici"}</h3>
      ${slides?'<div id="pages" class="page-tabs" aria-label="Slaytlar"></div>':""}
      <label class="editor-field">Başlık <input class="field" id="writing-title" maxlength="100"></label>
      <label class="editor-field">${slides?"Slayt metni":"Belge metni"} <textarea class="field" id="writing-body" rows="6" maxlength="4000"></textarea></label>
      <label class="editor-field">Görünüm <select id="writing-theme" class="field">${Object.entries(themes).map(([key,label])=>`<option value="${key}">${label}</option>`).join("")}</select></label>
      </div><section class="lab-tray"><h3>Canlı önizleme</h3><div class="writing-preview" id="writing-preview"></div>
      ${slides?'<button class="secondary" type="button" id="show-slide">Sonraki slayt</button>':""}</section></div>
      <div class="actions"><button type="button" id="writer-check">Ölçütleri denetle</button>
      <button type="button" class="secondary" id="writer-save">Portfolyoya kaydet</button>
      <button type="button" class="secondary" id="writer-download">HTML indir</button></div>`;
    const input=work.querySelector("#writing-title"), body=work.querySelector("#writing-body"), selector=work.querySelector("#writing-theme");
    if(!(theme in themes))theme="white";
    selector.value=theme;
    function preview(){
      const pane=work.querySelector("#writing-preview");
      pane.dataset.theme=theme;
      pane.innerHTML=`<h4>${esc(blocks[current].title||"Başlıksız")}</h4>
        ${blocks[current].text.split(/\n\s*\n/).map(paragraph=>`<p>${esc(paragraph)}</p>`).join("")}`;
    }
    function showPage(page) {
      current=page;
      input.value=blocks[page].title;
      body.value=blocks[page].text;
      if(slides)work.querySelector("#pages").innerHTML=blocks.map((_,index)=>
        `<button type="button" class="secondary" data-slide="${index}" aria-pressed="${index===page}">${index+1}</button>`).join("");
      preview();
    }
    showPage(0);
    input.addEventListener("input",()=>{blocks[current].title=input.value;preview();});
    body.addEventListener("input",()=>{blocks[current].text=body.value;preview();});
    selector.addEventListener("change",()=>{theme=selector.value;preview();});
    work.addEventListener("click",event=>{
      const button=event.target.closest("button");
      if(!button)return;
      if(button.hasAttribute("data-slide")){
        showPage(Number(button.dataset.slide));
        work.querySelector(`[data-slide="${current}"]`).focus();
      } else if(button.id==="show-slide")showPage((current+1)%blocks.length);
      else if(button.id==="writer-check"){
        const wordCount=blocks.reduce((sum,block)=>sum+block.text.trim().split(/\s+/).filter(Boolean).length,0);
        const missing=[];
        if(blocks.some(block=>!block.title.trim()||!block.text.trim()))missing.push("Her bölümde başlık ve metin kullan.");
        if(wordCount<lab.minimum)missing.push(`En az ${lab.minimum} kelime yaz. Şu anda ${wordCount} kelime var.`);
        if(!slides&&blocks[0].text.trim().split(/\n\s*\n/).length<2)missing.push("Metni boş satırla ayrılan en az iki paragrafa böl.");
        if(blocks.every((block,i)=>block.title===lab.seed[i]?.title&&block.text===lab.seed[i]?.text))missing.push("Başlangıç örneğini kendi içeriğinle düzenle.");
        if(missing.length)show(missing.join(" "));
        else finish("Çalışman başlık, metin ve düzen ölçütlerini karşıladı. İçeriğinin doğruluğunu da kontrol et.");
      } else if(button.id==="writer-save")save("writer",{blocks,theme});
      else if(button.id==="writer-download"){
        const palette={white:["#fff","#23223a"],navy:["#24224c","#fff"],garden:["#dff9ec","#153f33"]}[theme];
        const markup=`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(blocks[0].title)}</title>
          <style>body{font:18px/1.6 system-ui;max-width:800px;margin:2rem auto;padding:0 1rem;background:${palette[0]};color:${palette[1]}}section{padding:1rem 0;border-bottom:1px solid currentColor}p{white-space:pre-wrap}</style>
          ${blocks.map(block=>`<section><h1>${esc(block.title)}</h1><p>${esc(block.text)}</p></section>`).join("")}</html>`;
        download(slides?"sunumum.html":"belgem.html",markup,"text/html;charset=utf-8");
      }
    });
  }

  function model({work,finish,show},lab) {
    const labels=[...new Set(lab.points.map(point=>point.label))];
    const colors=["#7147dc","#188464","#d96337","#186ab2"];
    const color=label=>colors[labels.indexOf(label)%colors.length];
    let points=[], prediction;
    work.innerHTML=`<div class="split-lab"><section class="lab-tray">
      <h3>Örnek grafiği</h3><canvas class="model-canvas" width="400" height="330" aria-label="Eğitim noktalarının dağılım grafiği"></canvas>
      <p class="muted">${esc(lab.xLabel)} (X) · ${esc(lab.yLabel)} (Y)</p>
      <div class="model-legend">${labels.map(label=>`<span><i style="--dot:${color(label)}"></i>${esc(label)}</span>`).join("")}</div>
      <p id="model-count"></p>
      </section><div class="lab-tray"><h3>Eğitim verisi</h3>
      <div class="actions"><button type="button" class="secondary" id="model-example">Örnekleri yükle</button><button type="button" class="secondary" id="model-reset">Temizle</button></div>
      <form id="add-example">
      <label class="editor-field">Etiket <select name="label" class="field">${labels.map(label=>`<option>${esc(label)}</option>`).join("")}</select></label>
      <div class="inline-fields"><label>${esc(lab.xLabel)}<input class="field" name="x" type="number" min="0" max="10" value="3" required></label><label>${esc(lab.yLabel)}<input class="field" name="y" type="number" min="0" max="10" value="3" required></label></div>
      <button type="submit" class="secondary">Nokta ekle</button>
      </form><form id="predict"><h3>Yeni örneği dene</h3>
      <div class="inline-fields"><label>X<input class="field" name="x" type="number" min="0" max="10" value="${lab.testX}" required></label><label>Y<input class="field" name="y" type="number" min="0" max="10" value="${lab.testY}" required></label></div>
      <button type="submit">Tahmin yap</button></form></div></div>`;
    const canvas=work.querySelector("canvas");
    const cx=canvas.getContext("2d");
    const origin={x:37,y:294};
    const scale={x:32,y:24};
    function plot(x,y) { return [origin.x+x*scale.x,origin.y-y*scale.y]; }
    function draw(){
      cx.clearRect(0,0,canvas.width,canvas.height);
      cx.font="12px system-ui";
      cx.textAlign="center";
      for(let i=0;i<=10;i++){
        const [x,y]=plot(i,i);
        cx.strokeStyle="#e1dfee";
        cx.beginPath();cx.moveTo(x,54);cx.lineTo(x,294);cx.stroke();
        cx.beginPath();cx.moveTo(37,y);cx.lineTo(357,y);cx.stroke();
        cx.fillStyle="#5c527a";
        cx.fillText(i,x,313);
        cx.fillText(i,18,y+4);
      }
      points.forEach(point=>{
        const [x,y]=plot(point.x,point.y);
        cx.beginPath();cx.arc(x,y,6,0,Math.PI*2);
        cx.fillStyle=color(point.label);cx.fill();
      });
      if(prediction){
        const [x,y]=plot(prediction.x,prediction.y);
        const [a,b]=plot(prediction.nearest.x,prediction.nearest.y);
        cx.strokeStyle="#1e1539";cx.lineWidth=2;
        cx.beginPath();cx.moveTo(a,b);cx.lineTo(x,y);cx.stroke();
        cx.strokeRect(x-8,y-8,16,16);cx.lineWidth=1;
      }
      work.querySelector("#model-count").textContent=labels.map(label=>
        `${label}: ${points.filter(point=>point.label===label).length} örnek`).join(" · ");
    }
    draw();
    work.querySelector("#model-example").addEventListener("click",()=>{
      points=lab.points.map(point=>({...point}));prediction=null;draw();show("Örnekler yüklendi. Yeni bir nokta için tahmin isteyebilirsin.");
    });
    work.querySelector("#model-reset").addEventListener("click",()=>{
      points=[];prediction=null;draw();show("Örnekler temizlendi.");
    });
    work.querySelector("#add-example").addEventListener("submit",event=>{
      event.preventDefault();
      if(points.length>=40){show("Grafikte en fazla 40 nokta kullanılabilir.");return;}
      const data=new FormData(event.currentTarget);
      points.push({label:data.get("label"),x:Number(data.get("x")),y:Number(data.get("y"))});
      prediction=null;draw();show("Nokta eğitim verisine eklendi.");
    });
    work.querySelector("#predict").addEventListener("submit",event=>{
      event.preventDefault();
      if(!points.length){show("Önce en az bir eğitim örneği ekle.");return;}
      const data=new FormData(event.currentTarget),x=Number(data.get("x")),y=Number(data.get("y"));
      const distance=point=>Math.hypot(point.x-x,point.y-y);
      const nearest=points.reduce((best,point)=>distance(point)<distance(best)?point:best);
      prediction={x,y,nearest};draw();
      const message=`Tahmin: ${nearest.label}. En yakın örnek (${nearest.x}, ${nearest.y}), uzaklık ${distance(nearest).toFixed(1)} birim.`;
      if(new Set(points.map(point=>point.label)).size>=2)finish(message);
      else show(message+" Görevi tamamlamak için iki farklı etiketle dene.");
    });
  }

  function robot({work,finish,show},lab) {
    const side=6;
    const directions={"↑":[-1,0],"↓":[1,0],"←":[0,-1],"→":[0,1]};
    let commands=[], runId=0;
    work.innerHTML=`<div class="split-lab"><section class="lab-tray">
      <h3>Görev haritası</h3><div class="robot-grid" aria-label="6 × 6 görev haritası"></div>
      <p class="muted">⌘ Robot · ★ Hedef · ■ Engel</p>
      </section><section class="lab-tray"><h3>Komutlar</h3>
      <div class="actions robot-keys">${Object.keys(directions).map(symbol=>`<button type="button" class="secondary" data-move="${symbol}" aria-label="${{"↑":"Yukarı","↓":"Aşağı","←":"Sola","→":"Sağa"}[symbol]}">${symbol}</button>`).join("")}</div>
      <p class="robot-code" id="robot-code"></p><div class="actions">
      <button type="button" id="robot-run">Programı çalıştır</button><button type="button" class="secondary" id="robot-pop">Son komutu çıkar</button>
      <button type="button" class="secondary" id="robot-reset">Baştan başla</button></div></section></div>`;
    function draw(position) {
      const grid=work.querySelector(".robot-grid");
      grid.innerHTML=Array.from({length:side*side},(_,index)=>{
        const state=index===position?"robot":index===lab.goal?"goal":lab.walls.includes(index)?"wall":"empty";
        return `<span class="grid-cell ${state}" aria-label="${Math.floor(index/side)+1}. satır, ${index%side+1}. sütun: ${{robot:"robot",goal:"hedef",wall:"engel",empty:"boş"}[state]}">${{robot:"⌘",goal:"★",wall:"■",empty:""}[state]}</span>`;
      }).join("");
      work.querySelector("#robot-code").textContent=commands.length?commands.join(" "):"Henüz komut yok.";
    }
    draw(lab.start);
    work.addEventListener("click",async event=>{
      const button=event.target.closest("button");
      if(!button)return;
      const token=++runId;
      if(button.hasAttribute("data-move")){
        if(commands.length<24)commands.push(button.dataset.move);
        else show("Bir görevde en fazla 24 komut kullan.");
        draw(lab.start);
      } else if(button.id==="robot-pop"){
        commands.pop();draw(lab.start);
      } else if(button.id==="robot-reset"){
        commands=[];draw(lab.start);show("Robot başlangıca döndü.");
      } else if(button.id==="robot-run"){
        if(!commands.length){show("Önce bir komut ekle.");return;}
        let pos=lab.start;
        draw(pos);
        for(const command of commands){
          await new Promise(resolve=>setTimeout(resolve,180));
          if(token!==runId||!work.isConnected)return;
          const [dr,dc]=directions[command];
          const row=Math.floor(pos/side)+dr,col=pos%side+dc;
          const next=row*side+col;
          if(row<0||row>=side||col<0||col>=side||lab.walls.includes(next)){
            show("Robot bir engele ya da haritanın sınırına geldi. Komutlarını düzenle.");return;
          }
          pos=next;draw(pos);
        }
        if(pos===lab.goal)finish("Robot hedefe ulaştı. "+commands.length+" komut çalıştı.");
        else show("Program tamamlandı ama robot hedefe ulaşmadı.");
      }
    });
  }

  function sheet({work,finish,show},lab) {
    const range="B2:B"+(lab.items.length+1);
    work.innerHTML=`<div class="split-lab">
      <section class="lab-tray"><h3>Çalışma sayfası</h3>
      <table class="sheet"><thead><tr><th></th><th scope="col">A</th><th scope="col">B</th></tr></thead>
      <tbody><tr><th scope="row">1</th><td>Kalem</td><td>Değer</td></tr>
      ${lab.items.map((item,i)=>`<tr><th scope="row">${i+2}</th><td>${esc(item.caption)}</td><td>B${i+2} · ${esc(item.value)}</td></tr>`).join("")}
      </tbody></table></section>
      <form class="lab-tray"><h3>Formül yaz</h3><p><code>=TOPLA(${range})</code> veya <code>=ORTALAMA(${range})</code> kullan.</p>
      <label class="editor-field">Formül<input class="field" name="formula" autocomplete="off" placeholder="=…" required></label>
      <button type="submit">Hesapla</button></form></div>`;
    work.querySelector("form").addEventListener("submit",event=>{
      event.preventDefault();
      const text=event.currentTarget.elements.formula.value.toLocaleUpperCase("tr").replace(/\s/g,"");
      const match=text.match(/^=(TOPLA|ORTALAMA)\(B(\d+):B(\d+)\)$/);
      if(!match){show("Formülü örnekteki gibi yaz. Parantez içinde bir B sütunu aralığı kullan.");return;}
      const [,fn,start,end]=match,from=Number(start),to=Number(end);
      if(from<2||to>lab.items.length+1||from>to){show("Aralık tablodaki değer satırlarının dışına çıkıyor.");return;}
      const values=lab.items.slice(from-2,to-1).map(item=>item.value);
      const sum=values.reduce((total,value)=>total+value,0);
      const result=fn==="TOPLA"?sum:sum/values.length;
      const format=new Intl.NumberFormat("tr",{maximumFractionDigits:2}).format(result);
      const goal=lab.operation==="sum"?"TOPLA":"ORTALAMA";
      if(fn===goal&&from===2&&to===lab.items.length+1)finish("Formül doğru. Sonuç: "+format+".");
      else show("Bu formülün sonucu "+format+". Görev için doğru işlemi ve bütün veri satırlarını kullan.");
    });
  }

  return {mount,titleByType,iconByType,download,randomize};
})();
