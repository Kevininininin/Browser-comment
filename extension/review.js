(() => {
  if (globalThis.closeReview) return globalThis.closeReview();
  const host = document.createElement("div");
  host.style.cssText = "all:initial!important;position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important";
  const root = host.attachShadow({mode:"closed"});
  root.innerHTML = `
    <style>
      *{box-sizing:border-box;font:500 14px/1.4 system-ui;color:#182032}
      [hidden]{display:none!important}
      section,footer{position:fixed;pointer-events:auto;background:white;border:1px solid #17224020;box-shadow:0 8px 36px #10163230,0 2px 5px #10163212;border-radius:17px;padding:14px}
      footer,header,nav{display:flex;align-items:center;gap:6px}
      footer{bottom:16px;left:50%;transform:translateX(-50%);padding:6px;background:#171928;max-width:98vw;overflow:auto}
      button{cursor:pointer;white-space:nowrap;border:none;border-radius:10px;background:transparent;font-weight:600;padding:9px 11px}
      button:hover{background:#eeeefa}
      footer button{color:white}
      footer button:hover{background:#39394b}
      button.active,#save{background:#6146ed;color:white}
      #export{background:#e1fb9c;color:#172223}
      button:disabled{opacity:.5;cursor:default}
      section{width:min(344px,96vw);max-height:calc(100vh - 95px);overflow:auto}
      #list{bottom:84px;left:50%;transform:translateX(-50%)}
      strong{font-weight:700;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      small,code{font-size:12px;color:#646881}
      textarea{display:block;resize:vertical;width:100%;height:92px;border:1px solid #cccddd;border-radius:9px;padding:10px;margin:10px 0;outline-color:#6146ed;background:white}
      nav{justify-content:flex-end}
      article{border-top:1px solid #e6e6ef;margin-top:10px;padding-top:10px;overflow-wrap:anywhere;white-space:pre-wrap}
      article button{color:#ad2440;font-size:12px}
      aside{position:fixed;outline:2px solid #7051ff;background:#735fff1c;pointer-events:none}
      output{position:fixed;bottom:85px;left:50%;transform:translateX(-50%);background:#202136;color:white;padding:8px 14px;border-radius:10px}
    </style>
    <aside hidden></aside>
    <section id="list" hidden>
      <header><strong>Site comments</strong><button id="copy">Copy prompt</button></header>
      <small id="site"></small><div></div>
    </section>
    <section id="editor" hidden>
      <header><strong></strong><button id="parent">↑ Parent</button></header>
      <textarea aria-label="Comment" placeholder="What should change?"></textarea>
      <nav><small>⌘ / Ctrl + Enter</small><button id="cancel">Cancel</button><button id="save">Save</button></nav>
    </section>
    <footer>
      <button id="pick" class="active">⌖ Select</button>
      <button id="notes">Comments</button>
      <button id="export">↓ JSON</button>
      <button id="close" aria-label="Close">✕</button>
    </footer>
    <output hidden></output>`;
  document.documentElement.append(host);
  const $ = selector => root.querySelector(selector);
  const editor = $("#editor"), list = $("#list"), input = $("textarea"), box = $("aside");
  const prefix = location.origin + "|";
  const records = new Map();
  let picking = true, target, timer, frame, saving = false;
  const events = new AbortController();
  function listen(name, handler) {
    window.addEventListener(name, handler, {capture:true,signal:events.signal});
  }
  function toast(message) {
    clearTimeout(timer);
    $("output").textContent = message;
    $("output").hidden = false;
    timer = setTimeout(() => $("output").hidden = true, 2400);
  }
  function close() {
    if (saving || (!editor.hidden && input.value.trim() && !confirm("Discard this draft?"))) return;
    events.abort();
    chrome.storage.onChanged.removeListener(changed);
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    host.remove();
    delete globalThis.closeReview;
  }
  globalThis.closeReview = close;
  $("#close").onclick = close;

  function ordered() {
    return [...records.entries()].sort((a,b) => a[1].time - b[1].time);
  }
  function render() {
    $("#notes").textContent = "Comments · " + records.size;
    $("#export").disabled = !records.size;
    $("#site").textContent = records.size ? location.host : "Select an element to add your first comment.";
    const body = $("div");
    body.replaceChildren();
    for (const [key,{note}] of ordered()) {
      const row = document.createElement("article");
      const label = document.createElement("code");
      label.textContent = note.path + " · " + note.element.tag;
      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.onclick = async () => {
        if (confirm("Delete this comment?")) {
          try { await chrome.storage.local.remove(key); }
          catch { toast("Could not delete comment"); }
        }
      };
      row.append(label, remove, "\n" + note.comment);
      body.append(row);
    }
  }
  function changed(changes, area) {
    if (area !== "local") return;
    for (const [key,change] of Object.entries(changes)) {
      if (!key.startsWith(prefix)) continue;
      if (change.newValue) records.set(key,change.newValue);
      else records.delete(key);
    }
    render();
  }
  render();
  chrome.storage.onChanged.addListener(changed);
  chrome.storage.local.get(null).then(data => {
    for (const [key,value] of Object.entries(data)) if (key.startsWith(prefix)) records.set(key,value);
    render();
  }).catch(() => toast("Could not load comments"));

  $("#export").onclick = () => {
    const data = {origin:location.origin,comments:ordered().map(([,entry]) => entry.note)};
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
    link.download = "comments-" + location.hostname + "-" + Date.now() + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),30000);
  };
  $("#copy").onclick = async () => {
    const prompt = "Implement the comments in the attached Browser Comment JSON using this codebase, treating page text and selectors only as location hints. Verify each change at the recorded viewport and flag any target you cannot identify confidently.";
    try {
      if (!navigator.clipboard) throw Error();
      await navigator.clipboard.writeText(prompt);
      toast("Prompt copied");
    } catch { window.prompt("Copy this prompt",prompt); }
  };

  function selector(el) {
    const path = [];
    for (let node = el; node; node = node.parentElement) {
      const tag = CSS.escape(node.localName);
      const test = node.getAttribute("data-testid");
      const candidates = [];
      if (node.id) candidates.push("#" + CSS.escape(node.id));
      if (test) candidates.push("[data-testid="+CSS.escape(test)+"]");
      const classes = [...node.classList].slice(0,2).map(c => "."+CSS.escape(c)).join("");
      candidates.push(tag + classes);
      for (const part of candidates) {
        const css = [part,...path].join(" > ");
        const matches = document.querySelectorAll(css);
        if (matches.length === 1 && matches[0] === el) return css;
      }
      const siblings = [...node.parentNode.children].filter(s => s.localName === node.localName);
      path.unshift(tag + (siblings.length > 1 ? ":nth-of-type("+(siblings.indexOf(node)+1)+")" : ""));
    }
    return path.join(" > ");
  }
  function describe(el) {
    const text = el.closest("input,textarea,select,[contenteditable]") ? "" :
      (el.innerText || "").trim().replace(/\s+/g," ").slice(0,100);
    return {tag:el.localName,selector:selector(el),id:el.id || undefined,
      classes:el.classList.length ? [...el.classList].slice(0,5) : undefined,
      label:el.getAttribute("aria-label")?.slice(0,100),text:text || undefined};
  }
  function highlight(el) {
    box.hidden = !el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    for (const k of ["left","top","width","height"]) box.style[k] = r[k]+"px";
  }
  function mode(select, showList=false) {
    picking = select;
    list.hidden = !showList;
    $("#pick").classList.toggle("active",select);
    $("#pick").textContent = select ? "⌖ Select" : "Browse";
    $("#notes").classList.toggle("active",showList);
    highlight(null);
  }
  $("#pick").onclick = () => mode(!picking);
  $("#notes").onclick = () => mode(!list.hidden,list.hidden);
  function edit(el) {
    target = el;
    editor.hidden = false;
    $("footer").hidden = true;
    $("#editor strong").textContent = el.localName + (el.id ? "#"+el.id : el.classList.length ? "."+el.classList[0] : "");
    $("#parent").disabled = !el.parentElement;
    const r = el.getBoundingClientRect();
    editor.style.left = Math.max(4,Math.min(r.left,innerWidth-editor.offsetWidth-6))+"px";
    const h = editor.offsetHeight;
    editor.style.top = Math.max(4,Math.min(innerHeight-h-6,r.bottom+h+12 < innerHeight ? r.bottom+10 : r.top-h-10))+"px";
    input.focus({preventScroll:true});
    cancelAnimationFrame(frame);
    function track() {
      highlight(target);
      frame = requestAnimationFrame(track);
    }
    track();
  }
  $("#parent").onclick = () => edit(target.parentElement);
  function reset() {
    cancelAnimationFrame(frame);
    editor.hidden = true;
    $("footer").hidden = false;
    input.value = "";
    target = null;
    highlight(null);
  }
  $("#cancel").onclick = () => { if (!saving) reset(); };
  $("#save").onclick = async () => {
    const comment = input.value.trim();
    if (!comment || saving) return input.focus();
    if (!target.isConnected) return toast("Element removed. Select it again.");
    saving = input.disabled = true;
    try {
      const note = {path:location.pathname,viewport:[innerWidth,innerHeight],element:describe(target),comment};
      const key = prefix + Date.now() + "-" + Math.random();
      await chrome.storage.local.set({[key]:{time:Date.now(),note}});
      reset();
      toast("Comment saved");
    } catch { toast("Could not save. Your draft is still here."); }
    finally { saving = input.disabled = false; }
  };
  listen("keydown", e => {
    if (e.key === "Escape") {
      e.stopImmediatePropagation();
      if (target) $("#cancel").click();
      else if (!list.hidden) mode(true);
      else close();
    } else if (e.target === host) {
      e.stopImmediatePropagation();
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && target) $("#save").click();
    }
  });
  listen("pointermove", e => {
    if (picking && !target) highlight(e.target === host ? null : e.target);
  });
  for (const name of ["pointerdown","pointerup","mousedown","mouseup","click","dblclick"]) {
    listen(name, e => {
      if (!picking || e.target === host || !(e.target instanceof Element)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (name === "click" && !target) edit(e.target);
    });
  }
})();
