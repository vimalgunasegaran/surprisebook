(() => {
  const book = document.querySelector("#moni-book");
  const entry = document.querySelector("#moni-entry");
  const content = window.moniScrapbookContent;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const find = (selector) => book.querySelector(selector);
  const whiteHeart = "\u{1f90d}";
  const heartMarkup = '<span class="mb-white-heart">' + whiteHeart + '</span>';
  function writeWithHeart(element, text) {
    const [start, ...rest] = text.split(whiteHeart);
    element.textContent = start;
    for (const part of rest) {
      const heart = document.createElement("span");
      heart.className = "mb-white-heart";
      heart.textContent = whiteHeart;
      element.append(heart, part);
    }
  }


  const tulips = `<svg class="mb-tulips" viewBox="0 0 144 122" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#596b4e" stroke-width="2.5">
      <path d="M70 114Q48 76 39 44m36 70Q72 63 75 27m4 85q19-31 29-64"/>
      <path fill="#9ba97b" d="M64 102Q43 101 31 76q26 2 33 26m14 4q7-23 24-30-4 23-24 30m-7-30Q54 68 53 53q16 4 18 23"/>
    </g>
    <g stroke="#81465f" stroke-width="2.2">
      <path fill="#e397ae" d="M43 53Q20 52 21 27l13 7 3-12 9 12 10-7q7 21-13 26Z"/>
      <path fill="#bf9ad6" d="M75 37Q55 33 58 10l10 8 8-12 7 12 10-7q2 24-18 26Z"/>
      <path fill="#efaeaa" d="M104 58Q89 53 95 31l9 7 8-10 4 13 12-4q-3 24-24 21Z"/>
    </g>
    <path stroke="#fff3eb" stroke-width="2" d="m29 40 4 5m34-23 3 5m30 17 2 5"/>
    <path stroke="#9c5270" stroke-width="2" d="M60 108q18-6 30-1m-17-2q-20-14-16-4 4 8 16 4 17-12 17-4-1 7-17 4Z"/>
  </svg>`;

  const envelopeIcon = `<svg class="mb-note-icon" viewBox="0 0 44 32" aria-hidden="true" fill="none" stroke="#754e84" stroke-width="1.5" stroke-linejoin="round">
    <rect x="1" y="3" width="42" height="27" rx="3" fill="#fff1f6"/><path d="m2 5 20 15L42 5M2 28l13-13m27 13L29 15"/>
    <path fill="#c67ca1" d="M22 18c-7-4-5-10 0-7 5-3 7 3 0 7Z"/>
  </svg>`;

  function character(side) {
    const rabbit = side === "left";
    return `<svg class="mb-character mb-${side}" viewBox="0 0 102 120" aria-hidden="true" stroke="#583d5e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      ${rabbit
        ? '<path fill="#e5d4f1" d="M33 48Q14 10 25 6q10-4 22 37m6 0Q52 5 63 5q13 0 5 42"/><path stroke="#d093b6" d="m29 17 9 24m23-24-2 21"/>'
        : '<path fill="#f7cfb5" d="M26 51C7 47 13 22 29 23q13 0 15 17m15 0q6-21 21-15 15 8 1 27"/><path fill="none" stroke="#ac716e" d="M22 38q3-7 10-4m41 1q7-4 10 4"/>'}
      <path fill="${rabbit ? "#a98ac6" : "#c7829d"}" d="M25 109q-3-30 26-30t26 30q-24 13-52 0Z"/>
      <path fill="${rabbit ? "#e5d4f1" : "#f7cfb5"}" d="M19 63c-2-18 15-28 33-28 19 0 34 11 34 28 0 18-16 27-34 27-21 0-32-11-33-27Z"/>
      <path d="M39 61v2m25-2v2m-16 6q4 6 9 0" fill="none"/>
      <path d="M31 70h6m30 0h6" stroke="#d2789a" stroke-width="3"/>
      <path fill="${rabbit ? "#e5d4f1" : "#f7cfb5"}" d="${rabbit ? "M66 94q11-5 23-4 9 5-1 10l-19 3" : "M36 94q-11-5-23-4-9 5 1 10l19 3"}"/>
      ${rabbit ? '<path fill="#fff3d7" d="m43 96 8-3 8 3-8 7Z"/>' : '<path fill="#d58ca9" d="M62 44q-6-9 1-12 4 1 5 8 6-5 9-1 1 7-9 7Z"/><path class="mb-pinch" fill="#f7cfb5" d="M80 92q-5-8-2-15 3-7 7-4 2 2-1 6l4-1q-2-6 1-7 4-1 5 6l1 9q-1 6-7 8Z"/>'}
    </svg>`;
  }

  const pair = character("left") + character("right");
  const drawings = {
    tea: `<svg viewBox="0 0 180 120" aria-hidden="true" fill="none" stroke="#78556e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="#ab728a" d="M53 43q-8-9 0-16t1-13m58 28q-8-9 0-16t1-13"/>
      <path fill="#f6bbcf" d="M66 55h10q18 18-10 23m65-21h9q16 16-10 22"/>
      <path fill="#fff0e0" d="M34 50h39q0 35-20 35T34 50Zm58 2h40q-1 34-21 34T92 52Z"/>
      <path d="M24 91q28 10 58 0m2 2q30 10 58 0"/>
      <path fill="#df89a5" d="M84 36q-16-11-5-14l5 4 5-4q11 3-5 14Z"/>
    </svg>`,
    moon: `<svg viewBox="0 0 180 120" aria-hidden="true" fill="none" stroke="#78556e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#ffedb6" d="M110 17a32 32 0 1 0 23 42q-36 8-23-42Z"/>
      <path d="M43 24v14m-7-7h14m91 1v12m-6-6h12M56 58v10m-5-5h10"/>
      <path fill="#fff6f5" d="M27 95h118q-6-14-22-8-7-18-26-7-15-15-30 1-22-9-27 4-8-1-13 10Z"/>
    </svg>`,
    flowers: tulips
  };

  const notes = [
    ["Enna miss pannumbodhu", "Moni, sila neram unakku anuppa oru periya message type pannuven. Kadaisila ‘saaptiya?’ nu mattum anuppuven. Andha ‘saaptiya?’ kulla ivlo irukku."],
    ["Namma sandai potta apram", "Kovam innum irundhaalum parava illa. Un side enna nu sollu. Indha vaatti kurukka pesaama kekkuren."],
    ["Unakku sirippu venumna", "Ippo nee konjam sirichiruppa nu namburen. Sirikkala na sollu… en mokka joke collection ready-ah irukku."]
  ];

  book.innerHTML = `
    <header><button type="button" class="mb-back" hidden>‹ Back</button><button type="button" class="mb-exit">Close diary</button></header>
    <article class="mb-page mb-cover">
      <h2 id="mb-cover-title" tabindex="-1">Moni, idhu unakkaaga…</h2>
      ${tulips}
      <button type="button" class="mb-tab">Open diary ♡</button>
      <p class="mb-sign">From Vimal</p>
    </article>
    <article class="mb-page" hidden>
      <h2 id="mb-miss-title" tabindex="-1">Innaiku enna konjam miss panniya?</h2>
      <div class="mb-stage mb-miss-stage">${pair}</div>
      <p class="mb-reply" aria-live="polite"></p>
      <div class="mb-row">
        <button type="button" class="mb-romba" aria-pressed="false">Romba ${heartMarkup}</button>
        <button type="button" class="mb-konjam" aria-pressed="false">Konjam 🤏</button>
      </div>
      <button type="button" class="mb-next" data-page="2" hidden>Chinna notes ›</button>
    </article>
    <article class="mb-page" hidden>
      <h2 id="mb-notes-title" tabindex="-1">Unakkaaga chinna notes</h2>
      <div class="mb-envelopes">${notes.map(([title], index) =>
        `<button type="button" class="mb-note-button" data-note="${index}" aria-expanded="false" aria-controls="mb-note">${envelopeIcon}<span>${title}</span></button>`).join("")}</div>
      <div class="mb-note" id="mb-note" hidden>
        <h3 tabindex="-1"></h3><p></p>
        <button type="button" class="mb-close-note">Close note</button>
      </div>
      <button type="button" class="mb-next" data-page="3">Namma album ›</button>
    </article>
    <article class="mb-page" hidden>
      <h2 id="mb-album-title" tabindex="-1">Namma chinna chinna moments</h2>
      <figure class="mb-polaroid" aria-live="polite" aria-atomic="true">
        <div class="mb-picture"></div><figcaption></figcaption>
      </figure>
      <div class="mb-controls">
        <button type="button" class="mb-prev-photo">‹ Previous</button>
        <span class="mb-count" aria-label="Photo position"></span>
        <button type="button" class="mb-next-photo">Next ›</button>
      </div>
      <button type="button" class="mb-next" data-page="4">Birthday letter ›</button>
    </article>
    <article class="mb-page" hidden>
      <h2 id="mb-letter-title" tabindex="-1">Unakku oru letter</h2>
      <button type="button" class="mb-sealed" aria-expanded="false" aria-controls="mb-letter">
        <span class="mb-seal" aria-hidden="true">♥</span>Moni mattum open pannanum
      </button>
      <div class="mb-letter" id="mb-letter" hidden><h3 tabindex="-1"></h3></div>
      <button type="button" class="mb-next" data-page="5" hidden>Oru hug ›</button>
    </article>
    <article class="mb-page mb-hug-page" hidden>
      <h2 id="mb-hug-title" tabindex="-1">Oru kutty hug</h2>
      <div class="mb-stage mb-hug-stage">${pair}</div>
      <div class="mb-row">
        <button type="button" class="mb-hold">♥ Press and hold</button>
        <button type="button" class="mb-tap">Tap for a hug</button>
        <button type="button" class="mb-replay" hidden>Innum oru hug?</button>
      </div>
      <p class="mb-reply mb-hug-status" role="status"></p>
    </article>`;

  const pages = [...book.querySelectorAll(".mb-page")];
  const back = find(".mb-back");
  const tab = find(".mb-tab");
  const missStage = find(".mb-miss-stage");
  const romba = find(".mb-romba");
  const konjam = find(".mb-konjam");
  const notePanel = find(".mb-note");
  const polaroid = find(".mb-polaroid");
  const previousPhoto = find(".mb-prev-photo");
  const nextPhoto = find(".mb-next-photo");
  const seal = find(".mb-sealed");
  const letter = find(".mb-letter");
  const hugPage = find(".mb-hug-page");
  const hugStage = find(".mb-hug-stage");
  const hold = find(".mb-hold");
  const tap = find(".mb-tap");
  const replay = find(".mb-replay");
  let pageIndex = 0;
  let activeNote;
  let photoIndex = 0;
  let swipeStart;
  let coverTimer;
  let letterTimer;
  let hugFrame;
  let hugPointer;
  let hugComplete = false;
  let keyboardHolding = false;

  function showPage(index) {
    if (pageIndex === 5 && index !== 5) resetHug();
    pageIndex = index;
    pages.forEach((page, i) => { page.hidden = i !== index; });
    back.hidden = index === 0;
    const heading = pages[index].querySelector("h2");
    book.setAttribute("aria-labelledby", heading.id);
    book.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }

  function closeNote(restoreFocus = false) {
    notePanel.hidden = true;
    if (!activeNote) return;
    activeNote.setAttribute("aria-expanded", "false");
    if (restoreFocus) activeNote.focus();
    activeNote = undefined;
  }

  function selectReply(isRomba) {
    missStage.classList.toggle("mb-running", isRomba);
    missStage.classList.toggle("mb-tiny", !isRomba);
    romba.setAttribute("aria-pressed", String(isRomba));
    konjam.setAttribute("aria-pressed", String(!isRomba));
    writeWithHeart(find(".mb-reply"), isRomba ? "Naanum, Moni! 🤍" : "Ivlo dhaana?");
    find('[data-page="2"]').hidden = false;
  }

  const memories = content.memories.length ? content.memories : [{ drawing: "flowers", caption: "" }];
  function showPhoto(index) {
    photoIndex = Math.max(0, Math.min(index, memories.length - 1));
    const memory = memories[photoIndex];
    const picture = find(".mb-picture");
    const illustration = drawings[memory.drawing] || drawings.flowers;
    if (memory.photo) {
      const image = new Image();
      image.alt = memory.alt || memory.caption || "Namma memory";
      image.draggable = false;
      image.addEventListener("error", () => {
        if (picture.firstChild === image) picture.innerHTML = illustration;
      });
      picture.replaceChildren(image);
      image.src = memory.photo;
    } else {
      picture.innerHTML = illustration;
    }
    find("figcaption").textContent = memory.caption;
    find(".mb-count").textContent = `${photoIndex + 1} / ${memories.length}`;
    previousPhoto.disabled = photoIndex === 0;
    nextPhoto.disabled = photoIndex === memories.length - 1;
  }

  function resetHug() {
    stopHug();
    hugComplete = false;
    hugPage.style.setProperty("--hug", 0);
    hugStage.querySelectorAll(".mb-floating").forEach((heart) => heart.remove());
    hold.hidden = false;
    tap.hidden = false;
    replay.hidden = true;
    find(".mb-hug-status").textContent = "";
  }

  function finishHug() {
    hugComplete = true;
    stopHug();
    hugPage.style.setProperty("--hug", 1);
    for (let index = 0; index < 5; index++) {
      const heart = document.createElement("span");
      heart.className = "mb-floating";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = "♥";
      heart.style.setProperty("--drift", `${(index - 2) * 24}px`);
      heart.style.setProperty("--delay", `${index * 75}ms`);
      hugStage.append(heart);
      setTimeout(() => heart.remove(), 1350);
    }
    hold.hidden = true;
    tap.hidden = true;
    replay.hidden = false;
    writeWithHeart(find(".mb-hug-status"), "Katti pudichachu 🤍");
    replay.focus({ preventScroll: true });
  }

  function startHug(duration) {
    if (hugComplete || hugFrame !== undefined) return;
    const start = performance.now();
    function advance(now) {
      const progress = duration ? Math.min((now - start) / duration, 1) : 1;
      hugPage.style.setProperty("--hug", progress);
      if (progress === 1) finishHug();
      else hugFrame = requestAnimationFrame(advance);
    }
    hugFrame = requestAnimationFrame(advance);
  }

  function stopHug() {
    if (hugFrame !== undefined) cancelAnimationFrame(hugFrame);
    hugFrame = undefined;
    hugPointer = undefined;
    keyboardHolding = false;
    if (!hugComplete) hugPage.style.setProperty("--hug", 0);
  }

  const greeting = letter.querySelector("h3");
  writeWithHeart(greeting, content.letter.greeting);
  for (const paragraph of [...content.letter.paragraphs, content.letter.signature]) {
    const text = document.createElement("p");
    text.textContent = paragraph;
    letter.append(text);
  }
  letter.lastElementChild.className = "mb-sign";

  entry.addEventListener("click", () => {
    book.showModal();
    showPage(0);
  });
  book.addEventListener("click", (event) => event.stopPropagation());
  book.addEventListener("close", () => {
    clearTimeout(coverTimer);
    clearTimeout(letterTimer);
    tab.disabled = false;
    pages[0].classList.remove("mb-turning");
    closeNote();
    missStage.classList.remove("mb-running", "mb-tiny");
    romba.setAttribute("aria-pressed", "false");
    konjam.setAttribute("aria-pressed", "false");
    find(".mb-reply").textContent = "";
    find('[data-page="2"]').hidden = true;
    showPhoto(0);
    seal.disabled = false;
    seal.setAttribute("aria-expanded", "false");
    letter.hidden = true;
    find('[data-page="5"]').hidden = true;
    resetHug();
    entry.focus({ preventScroll: true });
  });
  find(".mb-exit").onclick = () => book.close();
  back.onclick = () => showPage(pageIndex - 1);
  tab.onclick = () => {
    tab.disabled = true;
    pages[0].classList.add("mb-turning");
    coverTimer = setTimeout(() => {
      showPage(1);
      tab.disabled = false;
      pages[0].classList.remove("mb-turning");
    }, reducedMotion.matches ? 0 : 460);
  };
  romba.onclick = () => selectReply(true);
  konjam.onclick = () => selectReply(false);

  book.querySelectorAll("[data-page]").forEach((button) => {
    button.onclick = () => showPage(Number(button.dataset.page));
  });
  book.querySelectorAll("[data-note]").forEach((button) => {
    button.onclick = () => {
      if (activeNote === button) {
        closeNote(true);
        return;
      }
      closeNote();
      const [title, body] = notes[Number(button.dataset.note)];
      notePanel.querySelector("h3").textContent = title;
      notePanel.querySelector("p").textContent = body;
      activeNote = button;
      button.setAttribute("aria-expanded", "true");
      notePanel.hidden = false;
      notePanel.querySelector("h3").focus();
    };
  });
  find(".mb-close-note").onclick = () => closeNote(true);

  previousPhoto.onclick = () => showPhoto(photoIndex - 1);
  nextPhoto.onclick = () => showPhoto(photoIndex + 1);
  polaroid.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    polaroid.setPointerCapture(event.pointerId);
  };
  polaroid.onpointerup = (event) => {
    if (swipeStart?.id !== event.pointerId) return;
    const x = event.clientX - swipeStart.x;
    const y = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(x) > 35 && Math.abs(x) > Math.abs(y)) showPhoto(photoIndex + (x < 0 ? 1 : -1));
  };
  polaroid.onlostpointercapture = () => { swipeStart = undefined; };
  showPhoto(0);

  seal.onclick = () => {
    seal.setAttribute("aria-expanded", "true");
    seal.disabled = true;
    letterTimer = setTimeout(() => {
      letter.hidden = false;
      find('[data-page="5"]').hidden = false;
      if (pageIndex === 4) greeting.focus();
    }, reducedMotion.matches ? 0 : 400);
  };
  hold.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0 || hugFrame !== undefined) return;
    hugPointer = event.pointerId;
    hold.setPointerCapture(event.pointerId);
    startHug(1250);
  };
  hold.onlostpointercapture = (event) => {
    if (event.pointerId === hugPointer) stopHug();
  };
  hold.onpointerup = hold.onpointercancel = (event) => {
    if (event.pointerId === hugPointer) stopHug();
  };
  hold.oncontextmenu = (event) => event.preventDefault();
  hold.onkeydown = (event) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (event.repeat || hugFrame !== undefined) return;
    keyboardHolding = true;
    startHug(1250);
  };
  hold.onkeyup = (event) => {
    if (keyboardHolding && (event.key === " " || event.key === "Enter")) stopHug();
  };
  hold.onblur = () => { if (keyboardHolding) stopHug(); };
  tap.onclick = () => {
    stopHug();
    startHug(reducedMotion.matches ? 0 : 550);
  };
  replay.onclick = () => {
    resetHug();
    hold.focus({ preventScroll: true });
  };
})();
