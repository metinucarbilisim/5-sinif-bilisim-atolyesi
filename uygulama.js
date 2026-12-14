"use strict";

const main = document.querySelector("main");
const progressKey = "bilisim-atolyesi-progress-v1";
const draftKey = "bilisim-atolyesi-draft-v1";
const lessons = window.DERSLER ?? [];
const html = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[ch]);
const url = week => "#hafta-" + week;
const normalize = text => text.trim().toLocaleLowerCase("tr");

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch { return false; }
}

function mark(week, changes) {
  const data = read(progressKey, {});
  data[week] = { ...data[week], ...changes };
  return store(progressKey, data);
}

function home() {
  const progress = read(progressKey, {});
  const next = lessons.find(item => !progress[item.week]?.done) ?? lessons[0];
  const categories = [...new Set(lessons.map(item => item.category))];
  main.innerHTML = `
    <section class="hero">
      <div class="kicker">Bilişim Teknolojileri ve Yazılım</div>
      <h1>Bilişimi yaparak<br>öğren.</h1>
      <p>Haftanın konusunu keşfet, kendi çalışmanı hazırla ve mini sınavla öğrendiklerini kontrol et.</p>
      ${next ? `<a class="button" href="${url(next.week)}">${next.week}. haftayı aç →</a>` : ""}
    </section>
    <section class="directory" aria-labelledby="directory-title">
      <h2 id="directory-title">Haftalık dersler</h2>
      <div class="filters">
        <input class="field" id="search" type="search" aria-label="Ders ara" placeholder="Hafta veya konu ara">
        <select class="field" id="category" aria-label="Ders alanı">
          <option value="">Tüm konular</option>
          ${categories.map(category => `<option>${html(category)}</option>`).join("")}
        </select>
      </div>
      <div class="grid" id="lesson-grid"></div>
      <p class="muted" id="empty" role="status"></p>
    </section>`;
  const search = main.querySelector("#search");
  const category = main.querySelector("#category");
  function filter() {
    const query = normalize(search.value);
    const matches = lessons.filter(lesson =>
      (!category.value || lesson.category === category.value) &&
      normalize(`${lesson.week}. hafta ${lesson.title} ${lesson.category}`).includes(query));
    main.querySelector("#lesson-grid").innerHTML = matches.map(lesson => `
      <a class="card" data-category="${html(lesson.category)}" href="${url(lesson.week)}">
        <div class="card-top"><span class="week-number">${String(lesson.week).padStart(2, "0")}</span><span class="badge">${html(lesson.category)}</span></div>
        <h3>${html(lesson.title)}</h3>
        <div class="card-bottom"><span>${progress[lesson.week]?.done ? "✓ Tamamlandı" : `${lesson.week}. hafta`}</span><span aria-hidden="true">↗</span></div>
      </a>`).join("");
    main.querySelector("#empty").textContent = matches.length ? "" : "Bu aramaya uygun ders bulunamadı.";
  }
  search.addEventListener("input", filter);
  category.addEventListener("change", filter);
  filter();
}

function shuffle(values) {
  const options = [...values];
  for (let end = options.length - 1; end > 0; end--) {
    const other = Math.floor(Math.random() * (end + 1));
    [options[end], options[other]] = [options[other], options[end]];
  }
  return options;
}

function showLesson(lesson) {
  const position = lessons.indexOf(lesson);
  const prev = lessons[position - 1];
  const next = lessons[position + 1];
  const known = read(progressKey, {})[lesson.week];
  const questions = lesson.quiz.map(question => ({
    ...question, options: shuffle([question.correct, ...question.distractors])
  }));
  main.innerHTML = `<article class="narrow">
    <a class="back" href="#anasayfa">← Tüm dersler</a>
    <div class="badge">${lesson.week}. hafta · ${html(lesson.category)}</div>
    <h1 class="page-title">${html(lesson.title)}</h1>
    <section class="panel"><h2>Konu anlatımı</h2><p>${html(lesson.summary)}</p></section>
    <section class="panel activity">
      <h2>Uygulama</h2><p>${html(lesson.activity)}</p>
      <button class="secondary" id="done" type="button" aria-pressed="${Boolean(known?.done)}">${known?.done ? "✓ Etkinlik tamamlandı" : "Etkinliği tamamladım"}</button>
      <p role="status" id="done-message" hidden></p>
    </section>
    ${questions.length ? `<section class="panel">
      <h2>Mini sınav</h2>
      <form id="quiz">
      ${questions.map((question, index) => `<fieldset>
        <legend>${index + 1}. ${html(question.prompt)}</legend>
        ${question.options.map((option, i) => `<label class="option"><input type="radio" name="q${index}" value="${i}" required><span>${html(option)}</span></label>`).join("")}
        <p class="quiz-note" data-feedback="${index}"></p>
      </fieldset>`).join("")}
      <button type="submit">Yanıtları kontrol et</button>
      <p class="score" id="score" role="status"></p>
      </form>
    </section>` : ""}
    <div class="lesson-nav">
      ${prev ? `<a class="button secondary" href="${url(prev.week)}">← ${prev.week}. hafta</a>` : "<span></span>"}
      ${next ? `<a class="button" href="${url(next.week)}">${next.week}. hafta →</a>` : '<a class="button" href="#ilerleme">İlerlememe bak →</a>'}
    </div>
  </article>`;
  const done = main.querySelector("#done");
  done.addEventListener("click", () => {
    const active = done.getAttribute("aria-pressed") !== "true";
    const message = main.querySelector("#done-message");
    if (!mark(lesson.week, { done: active })) {
      message.hidden = false;
      message.textContent = "İlerleme bu tarayıcıya kaydedilemedi.";
      return;
    }
    message.hidden = true;
    done.setAttribute("aria-pressed", String(active));
    done.textContent = active ? "✓ Etkinlik tamamlandı" : "Etkinliği tamamladım";
  });
  main.querySelector("#quiz")?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let correct = 0;
    questions.forEach((question, index) => {
      const match = question.options[Number(data.get("q" + index))] === question.correct;
      correct += Number(match);
      const feedback = main.querySelector(`[data-feedback="${index}"]`);
      feedback.textContent = (match ? "Doğru. " : "Doğru yanıt " + question.correct + " ") + question.explanation;
    });
    const saved = mark(lesson.week, { correct, total: questions.length });
    main.querySelector("#score").textContent = `${questions.length} soruda ${correct} doğru.${saved ? "" : " Sonuç bu tarayıcıya kaydedilemedi."}`;
  });
}

function showProgress() {
  const records = read(progressKey, {});
  const done = lessons.filter(lesson => records[lesson.week]?.done).length;
  const started = lessons.filter(lesson => records[lesson.week]?.done || records[lesson.week]?.total);
  main.innerHTML = `<section class="narrow">
    <h1 class="page-title">İlerlemem</h1>
    <p class="muted">Etkinlik işaretlerin ve son sınav sonuçların bu tarayıcıda saklanır.</p>
    <div class="panel">
      <h2>${done} / ${lessons.length} etkinlik tamamlandı</h2>
      <progress class="progress" aria-label="Tamamlanan etkinlik sayısı" value="${done}" max="${Math.max(lessons.length, 1)}"></progress>
      ${started.length ? `<ul class="progress-list">${started.map(lesson => {
        const record = records[lesson.week];
        return `<li><a href="${url(lesson.week)}">${lesson.week}. hafta · ${html(lesson.title)}</a>
          <span>${record.total ? `${record.correct} / ${record.total} doğru` : "✓ Etkinlik"}</span></li>`;
      }).join("")}</ul>` : "<p>Bir etkinliği tamamladığında veya sınav çözdüğünde sonuçların burada görünür.</p>"}
      <a class="button secondary" href="#anasayfa">Derslere dön</a>
    </div>
  </section>`;
}

function editorField(label, name, value, multiline = false) {
  return `<label class="editor-field">${label}
    ${multiline ? `<textarea class="field" name="${name}" rows="3" required>${html(value)}</textarea>` :
      `<input class="field" name="${name}" value="${html(value)}" required>`}
  </label>`;
}

function questionFields(question = {}) {
  return `<fieldset class="question-editor"><legend>Soru</legend>
    ${editorField("Soru metni", "prompt", question.prompt)}
    ${editorField("Doğru cevap", "correct", question.correct)}
    ${editorField("Yanlış seçenek 1", "wrong1", question.distractors?.[0])}
    ${editorField("Yanlış seçenek 2", "wrong2", question.distractors?.[1])}
    ${editorField("Cevap açıklaması", "explanation", question.explanation, true)}
    <button type="button" class="secondary remove-question">Soruyu kaldır</button>
  </fieldset>`;
}

function showEditor() {
  const draft = read(draftKey, structuredClone(lessons));
  main.innerHTML = `<section class="narrow">
    <a class="back" href="#anasayfa">← Tüm dersler</a>
    <h1 class="page-title">İçerik düzenleyici</h1>
    <p>Haftayı seçip metinleri veya soruları değiştir. Taslağı kaydet, ardından dersler.js dosyasını indirip GitHub’daki aynı adlı dosyanın yerine yükle.</p>
    <div class="panel">
      <label class="editor-field">Düzenlenecek hafta<select class="field" id="edit-week">
        ${draft.map(lesson => `<option value="${lesson.week}">${lesson.week}. hafta · ${html(lesson.title)}</option>`).join("")}
      </select></label>
      <form id="edit-form"></form>
      <p role="status" id="edit-message"></p>
    </div>
  </section>`;
  const select = main.querySelector("#edit-week");
  const form = main.querySelector("#edit-form");
  const message = main.querySelector("#edit-message");
  let current = draft[0];
  let dirty = false;
  if (!current) {
    message.textContent = "Ders dosyası yüklenemedi.";
    return;
  }

  function renderFields() {
    form.innerHTML = `
      ${editorField("Konu başlığı", "title", current.title)}
      ${editorField("Konu alanı", "category", current.category)}
      ${editorField("Konu anlatımı", "summary", current.summary, true)}
      ${editorField("Uygulama yönergesi", "activity", current.activity, true)}
      <details><summary>Mini sınav soruları</summary><div id="question-fields">${current.quiz.map(questionFields).join("")}</div>
      <button type="button" class="secondary" id="add-question">Soru ekle</button></details>
      <div class="actions"><button type="submit">Taslağı kaydet</button><button type="button" class="secondary" id="export">dersler.js indir</button></div>`;
  }

  function save() {
    const invalid = [...form.querySelectorAll("input, textarea")].find(input => !input.value.trim());
    if (invalid) {
      const details = invalid.closest("details");
      if (details) details.open = true;
      invalid.focus();
      message.textContent = "Lütfen tüm alanları doldur.";
      return false;
    }
    const field = (root, name) => root.querySelector(`[name="${name}"]`).value.trim();
    const quiz = [];
    for (const row of form.querySelectorAll(".question-editor")) {
      const correct = field(row, "correct");
      const distractors = [field(row, "wrong1"), field(row, "wrong2")];
      if (new Set([correct, ...distractors].map(normalize)).size < 3) {
        row.closest("details").open = true;
        row.querySelector('[name="correct"]').focus();
        message.textContent = "Her soruda üç farklı seçenek yaz.";
        return false;
      }
      quiz.push({ prompt: field(row, "prompt"), correct, distractors, explanation: field(row, "explanation") });
    }
    const title = field(form, "title");
    Object.assign(current, {
      title, category: field(form, "category"), summary: field(form, "summary"),
      activity: field(form, "activity"), quiz
    });
    dirty = false;
    [...select.options].find(option => Number(option.value) === current.week).textContent = `${current.week}. hafta · ${title}`;
    message.textContent = store(draftKey, draft) ?
      "Taslak bu tarayıcıya kaydedildi." : "Tarayıcıya kaydedilemedi. Taslağı dosya olarak indirebilirsin.";
    return true;
  }

  renderFields();
  form.noValidate = true;
  select.addEventListener("change", () => {
    if (dirty && !save()) {
      select.value = current.week;
      return;
    }
    current = draft.find(lesson => lesson.week === Number(select.value));
    renderFields();
  });
  form.addEventListener("input", () => { dirty = true; });
  form.addEventListener("submit", event => { event.preventDefault(); save(); });
  form.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.id === "add-question") {
      form.querySelector("#question-fields").insertAdjacentHTML("beforeend", questionFields());
      form.querySelector(".question-editor:last-child input").focus();
      dirty = true;
    }
    if (button.classList.contains("remove-question")) {
      button.closest("fieldset").remove();
      form.querySelector("#add-question").focus();
      dirty = true;
    }
    if (button.id === "export" && save()) {
      const file = new Blob(["window.DERSLER = " + JSON.stringify(draft, null, 2) + ";\n"], { type: "text/javascript;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "dersler.js";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 3000);
    }
  });
}

function render(focus = false) {
  const route = location.hash.slice(1);
  const selected = lessons.find(lesson => "hafta-" + lesson.week === route);
  document.querySelectorAll("[data-nav]").forEach(link => {
    const current = route === "ilerleme" ? "ilerleme" : "anasayfa";
    if (link.dataset.nav === current && route !== "duzenle") link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = (selected ? selected.title + " · " : "") + "Bilişim Atölyesi";
  if (route === "icerik") main.focus();
  else {
    if (selected) showLesson(selected);
    else if (route === "ilerleme") showProgress();
    else if (route === "duzenle") showEditor();
    else home();
    if (focus) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }
}

window.addEventListener("hashchange", () => render(true));
render();
