(() => {
  if (globalThis.closeReview) return globalThis.closeReview();
  const {css,icon} = globalThis.margin;
  const exporter = globalThis.marginExport;
  const host = document.createElement("div");
  host.style.cssText = "all:initial!important;position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important";
  const root = host.attachShadow({mode:"closed"});
  root.innerHTML = `
    <style>${css}
      #outline{position:fixed;outline:2px solid var(--clay);outline-offset:3px;border-radius:6px;pointer-events:none}
      #pins button{position:fixed;left:0;top:0;width:28px;height:28px;padding:0;border-radius:14px;background:var(--clay);font-size:13px;font-weight:600;box-shadow:0 0 0 2px var(--paper);pointer-events:auto}
      #bar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);gap:2px;padding:5px;box-shadow:0 6px 20px #1414131f}
      #editor{position:fixed;width:min(360px,calc(100vw - 16px));padding:14px 16px 12px}
      #path{display:flex;align-items:center;flex-wrap:wrap}
      #path *{font-size:12px;color:var(--quiet)}
      #path button{display:block;height:24px;padding:0 5px;border-radius:6px;max-width:150px;overflow:hidden;text-overflow:ellipsis;font-weight:400}
      #path button[aria-pressed=true]{color:var(--ink);font-weight:600}
      textarea{display:block;width:100%;height:84px;margin:6px 0 8px;padding:4px 5px;border:0;border-radius:6px;background:transparent;resize:none;font:400 19px/26px var(--serif)}
      textarea::placeholder{color:var(--quiet);opacity:1}
      #attached{padding:0 5px 12px}
      #thumb{height:auto;padding:0;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px var(--edge)}
      #thumb img{display:block;max-width:176px;max-height:76px}
      #list{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);width:min(400px,calc(100vw - 16px));max-height:min(480px,calc(100vh - 100px));overflow:auto;padding:8px 20px}
      #list article{display:flex;align-items:flex-start;gap:12px;padding:12px 0}
      #list article+article{border-top:1px solid var(--line)}
      #list .open{flex:1;min-width:0;display:block;height:auto;padding:0;border-radius:4px;background:none;text-align:left;white-space:normal}
      .words{display:block;font:400 18px/25px var(--serif);overflow-wrap:anywhere;white-space:pre-wrap}
      #none{padding:16px 0;font:400 19px/26px var(--serif)}
      #toast{position:fixed;top:20px;left:50%;transform:translateX(-50%);display:flex;align-items:center;max-width:calc(100vw - 16px);padding:0 6px 0 16px;min-height:40px;border-radius:12px;background:var(--ink);color:var(--paper);pointer-events:auto}
      #toast span{color:inherit;padding-right:10px}
      #toast button{height:32px;padding:0 10px;color:inherit;background:none;font-weight:600;text-decoration:underline;text-underline-offset:3px}
      dialog{position:fixed;inset:0;margin:auto;width:min(920px,calc(100vw - 32px));height:min(664px,calc(100vh - 32px));padding:0;overflow:hidden}
      dialog[open]{display:flex;flex-direction:column}
      dialog::backdrop{background:#14141380}
      dialog h2{flex:1;font:500 24px/32px var(--serif)}
      dialog h3{font-size:13px;font-weight:600}
      #top{gap:16px;padding:14px 14px 14px 24px;border-bottom:1px solid var(--line)}
      #views{display:flex;gap:2px;padding:3px;border-radius:12px;background:#ebe8de}
      #views button{height:34px;border-radius:9px}
      #views button[aria-pressed=true]{background:#fff;box-shadow:0 1px 3px #14141329}
      #overview{flex:1;min-height:0;display:flex}
      #index{flex:none;width:320px;padding:16px 12px;border-right:1px solid var(--line);overflow:auto}
      #index h3{padding:0 12px 6px}
      #index button{display:flex;align-items:flex-start;justify-content:flex-start;gap:10px;width:100%;height:auto;padding:10px 12px;text-align:left;white-space:normal;font-weight:400}
      #index button>span:last-child{min-width:0}
      #index .words{font:400 14px/20px var(--sans);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
      #index #files h3{padding-top:16px}
      #files button{overflow-wrap:anywhere}
      #detail{flex:1;min-width:0;padding:24px 28px;overflow:auto}
      #detail .words{font-size:22px;line-height:30px}
      #detail img{display:block;max-width:100%;max-height:176px;margin-top:16px;border-radius:8px;box-shadow:0 0 0 1px var(--edge)}
      #detail h3{padding:20px 0 4px}
      #detail h3:first-child{padding-top:0}
      #detail .full{max-height:none}
      #detail pre{margin-top:16px;padding:14px 16px;border-radius:8px}
      #detail label{display:flex;align-items:center;gap:8px;margin-top:16px;cursor:pointer}
      #detail input{width:16px;height:16px;accent-color:var(--ink)}
      #detail dl>div{display:flex;gap:16px;padding:8px 0;border-bottom:1px solid var(--line)}
      dt{flex:none;width:120px;color:var(--quiet)}
      dd{flex:1;min-width:0;overflow-wrap:anywhere}
      pre{flex:1;min-height:0;overflow:auto;padding:20px 24px;background:var(--desk);font:400 13px/20px ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
      pre:focus-visible{outline-offset:-2px}
      #bottom{gap:8px;padding:12px 14px 12px 24px;border-top:1px solid var(--line);flex-wrap:wrap}
      #bottom p{flex:1 1 220px;font-size:13px;line-height:18px;color:var(--quiet)}
      @media(max-width:680px){
        #overview{display:block;overflow:auto}
        #index{width:auto;border-right:0;border-bottom:1px solid var(--line)}
        dt{width:92px}
        #bar .label{display:none}
      }
    </style>
    <div id="ui">
      <div id="outline" hidden></div>
      <div id="pins"></div>
      <section id="editor" class="card" aria-label="Comment" hidden>
        <div id="path"></div>
        <textarea aria-label="Comment" placeholder="What should change?"></textarea>
        <div id="attached" class="row" hidden>
          <button id="thumb" aria-label="Edit annotations"><img alt="Attached screenshot"></button>
          <span class="gap"></span>
          <button id="redraw" class="small">Edit</button>
          <button id="remove" class="small quiet">Remove</button>
        </div>
        <div class="row">
          <button id="shot">${icon("shot")}<span>Screenshot</span></button>
          <span class="gap"></span>
          <button id="cancel" class="quiet">Cancel</button>
          <button id="save" class="main" title="⌘ or Ctrl + Enter">Save</button>
        </div>
      </section>
      <section id="list" class="card" aria-label="Comments" hidden></section>
      <div id="bar" class="card row" role="toolbar" aria-label="Browser Comment">
        <button id="pick" title="Select or browse (V)">${icon("pick")}<span class="label"></span></button>
        <button id="notes" title="Show comments (L)" aria-label="Comments">${icon("comments")}<span class="label">Comments</span><span id="count"></span></button>
        <button id="export" title="Export" aria-label="Export">${icon("down")}<span class="label">Export</span></button>
        <button id="close" class="icon quiet" title="Close (Esc)" aria-label="Close">${icon("close")}</button>
      </div>
      <dialog class="card" aria-labelledby="title">
        <div id="top" class="row">
          <h2 id="title"></h2>
          <div id="views"><button id="readable">Overview</button><button id="raw">JSON</button></div>
          <button id="dismiss" class="icon quiet" aria-label="Close export">${icon("close")}</button>
        </div>
        <div id="overview">
          <div id="index"><h3>Comments</h3><div id="entries"></div><div id="files"></div></div>
          <div id="detail"></div>
        </div>
        <pre id="json" tabindex="0" aria-label="comments.json" hidden></pre>
        <div id="bottom" class="row">
          <p></p>
          <button id="copy">${icon("copy")}<span aria-live="polite"></span></button>
          <button id="download">${icon("down")}<span aria-live="polite"></span></button>
        </div>
      </dialog>
      <div id="toast" role="status" hidden><span></span><button hidden>Undo</button></div>
    </div>`;
  document.documentElement.append(host);
  const $ = selector => root.querySelector(selector);
  const editor = $("#editor"), list = $("#list"), input = $("textarea"), box = $("#outline"), dialog = $("dialog");
  const prefix = location.origin + "|";
  const records = new Map(), pins = new Map();
  let picking = true, saving = false, capturing = false, timer, hovered, peeked;
  // The open composer: {key,record,leaf,target,context,text,image,studio}. Null when closed.
  let draft = null, snapshots;
  const events = new AbortController();
  function listen(name, handler) {
    window.addEventListener(name, handler, {capture:true,signal:events.signal});
  }
  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function toast(message, undo) {
    clearTimeout(timer);
    $("#toast span").textContent = message;
    $("#toast button").hidden = !undo;
    $("#toast button").onclick = () => { $("#toast").hidden = true; undo(); };
    $("#toast").hidden = false;
    timer = setTimeout(() => $("#toast").hidden = true, undo ? 6000 : 2600);
  }
  const dirty = () => draft && (input.value.trim() !== draft.text || draft.image !== draft.record?.screenshot);
  // Leaves the composer if nothing would be lost; otherwise points back to it.
  function settle() {
    if (saving || capturing) return false;
    if (!dirty()) { reset(); return true; }
    toast("Save or cancel this comment first");
    input.focus();
    return false;
  }
  function close() {
    if (capturing || saving || (dirty() && !confirm("Discard this draft?"))) return;
    events.abort();
    chrome.storage.onChanged.removeListener(changed);
    clearInterval(watch);
    clearTimeout(timer);
    host.remove();
    delete globalThis.closeReview;
  }
  globalThis.closeReview = close;
  $("#close").onclick = close;

  function ordered() {
    return [...records.entries()].sort((a,b) => a[1].time - b[1].time);
  }
  // Notes saved on this path, matched to live elements by their stored selector.
  function locate({note}) {
    if (note.path !== location.pathname) return null;
    try { return document.querySelector(note.element.selector); }
    catch { return null; }
  }
  function where(record) {
    const {note,screenshot} = record;
    const place = note.path !== location.pathname ? note.path + " · " + exporter.name(note.element)
      : locate(record) ? exporter.name(note.element) : "Element not found on this page";
    return place + (screenshot ? " · Screenshot" : "");
  }
  function render() {
    $("#count").textContent = records.size;
    $("#export").disabled = !records.size;
    drawPins();
    drawList();
  }
  function drawList() {
    if (list.hidden) return;
    list.replaceChildren();
    if (!records.size) return list.append(Object.assign(make("p","","No comments yet. Click anything on the page to start."),{id:"none"}));
    ordered().forEach(([key,record],index) => {
      const row = make("article"), open = make("button","open"), remove = make("button","small icon quiet");
      open.append(make("span","words",record.note.comment),make("span","meta",where(record)));
      open.onclick = () => revisit(key);
      remove.innerHTML = icon("trash");
      remove.setAttribute("aria-label","Delete comment "+(index+1));
      remove.onclick = () => discard(key);
      row.append(make("span","badge",index+1),open,remove);
      list.append(row);
    });
  }
  async function discard(key) {
    const record = records.get(key);
    try {
      await chrome.storage.local.remove(key);
      toast("Comment deleted",async () => {
        try { await chrome.storage.local.set({[key]:record}); }
        catch { toast("Could not restore the comment"); }
      });
    } catch { toast("Could not delete comment"); }
  }
  function drawPins() {
    const used = new Map();
    const live = new Set();
    ordered().forEach(([key,record],index) => {
      const el = locate(record);
      const r = el?.getBoundingClientRect();
      if (!r || !(r.width || r.height) || r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > host.clientWidth) return;
      let pin = pins.get(key);
      if (!pin) {
        pin = make("button");
        pin.onclick = () => revisit(key);
        pins.set(key,pin);
        $("#pins").append(pin);
      }
      live.add(key);
      const nth = used.get(el) || 0;
      used.set(el,nth+1);
      const x = Math.max(4,Math.min(host.clientWidth-32,r.right-14))-nth*24;
      const y = Math.max(4,Math.min(innerHeight-32,r.top-14));
      const label = String(index+1), move = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      if (pin.textContent !== label) {
        pin.textContent = label;
        pin.setAttribute("aria-label","Open comment "+label);
      }
      if (pin.style.transform !== move) pin.style.transform = move;
    });
    for (const [key,pin] of pins) if (!live.has(key)) { pin.remove(); pins.delete(key); }
  }
  function changed(changes, area) {
    if (area !== "local") return;
    for (const [key,change] of Object.entries(changes)) {
      if (!key.startsWith(prefix)) continue;
      if (change.newValue) records.set(key,change.newValue);
      else records.delete(key);
      if (draft?.key === key && !change.newValue && !saving) reset();
    }
    render();
  }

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
    box.hidden = !el?.isConnected;
    if (box.hidden) return;
    const r = el.getBoundingClientRect();
    for (const k of ["left","top","width","height"]) box.style[k] = r[k]+"px";
  }
  function refresh() {
    highlight(peeked || draft?.target || hovered);
    drawPins();
  }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; if (host.isConnected) refresh(); });
  }
  listen("scroll",schedule);
  listen("resize",() => { if (draft) place(); schedule(); });
  // Catches layout shifts and in-page navigation, which fire no event of their own.
  const watch = setInterval(refresh,300);

  function mode(select) {
    picking = select;
    hovered = null;
    $("#pick").setAttribute("aria-pressed",select);
    $("#pick").setAttribute("aria-label",select ? "Selecting" : "Browsing");
    $("#pick span").textContent = select ? "Selecting" : "Browsing";
    refresh();
  }
  function showList(open) {
    list.hidden = !open;
    $("#notes").setAttribute("aria-pressed",open);
    drawList();
  }
  $("#pick").onclick = () => mode(!picking);
  $("#notes").onclick = () => { if (!draft || settle()) showList(list.hidden); };
  function interaction(node) {
    const state = {};
    for (const name of ["selected","expanded","pressed","current","checked","disabled","posinset","setsize","hidden"]) {
      const value = node.getAttribute("aria-"+name);
      if (value !== null) state["aria-"+name] = value.slice(0,48);
    }
    for (const attr of ["data-state","data-active","data-index","data-slide-index","data-swiper-slide-index"]) {
      if (node.hasAttribute(attr)) state[attr] = node.getAttribute(attr).slice(0,48);
    }
    for (const name of ["hover","focus","checked","disabled"]) {
      if (node.matches(":"+name)) state[name] = true;
    }
    if (node.matches("details,dialog")) state.open = node.open;
    if (node.matches("input[type=checkbox],input[type=radio]")) state.checked = node.checked;
    return state;
  }
  function snapshot(el) {
    snapshots = new Map();
    for (let node = el; node; node = node.parentElement) {
      snapshots.set(node,{tag:node.localName,id:node.id || undefined,
        classes:node.classList.length ? [...node.classList].slice(0,3) : undefined,
        role:node.getAttribute("role") || undefined,state:interaction(node)});
    }
  }
  function selection(el) {
    const parents = [];
    for (let node = el.parentElement; node && parents.length < 5; node = node.parentElement) {
      if (snapshots.has(node)) parents.push(snapshots.get(node));
    }
    const scope = el.closest('[role="tablist"],[aria-roledescription="carousel"],[role="tabpanel"],section,main') || el.parentElement;
    const active = scope ? [...scope.querySelectorAll('[role="tab"][aria-selected="true"],[aria-current]:not([aria-current="false"]),[aria-roledescription="slide"][aria-hidden="false"]')]
      .slice(0,3).map(node => ({selector:selector(node),state:interaction(node)})) : [];
    return {path:location.pathname,viewport:[innerWidth,innerHeight],element:describe(el),
      parents,interaction:{...snapshots.get(el)?.state,active:active.length ? active : undefined}};
  }
  function attach(image, studio = null) {
    draft.image = image;
    draft.studio = studio;
    $("#attached").hidden = !image;
    if (image) $("#thumb img").src = image;
    else $("#thumb img").removeAttribute("src");
    $("#shot span").textContent = image ? "Retake" : "Screenshot";
    // A note whose element is elsewhere cannot be photographed from this page.
    $("#shot").disabled = !draft.target;
  }
  async function photograph(previous) {
    if (capturing || saving) return;
    capturing = editor.inert = true;
    try {
      const result = await globalThis.annotate(host,root,previous);
      if (result) attach(result.image,result.studio);
    } catch { toast("Capture failed. Keep this tab active and retry."); }
    finally {
      capturing = editor.inert = false;
      place();
      input.focus({preventScroll:true});
    }
  }
  $("#shot").onclick = () => photograph();
  $("#thumb").onclick = $("#redraw").onclick = () => photograph(draft.studio || {saved:draft.image,locked:!draft.target});
  $("#remove").onclick = () => { attach(undefined); place(); input.focus(); };
  $("#thumb img").onload = () => draft && place();

  // Four steps of the path at a time, centered on the selection, with … to reach the rest.
  function drawPath() {
    const path = $("#path");
    peeked = null;
    path.replaceChildren();
    if (!draft.target) return path.append(make("span","",where({...draft.record,screenshot:null})));
    const chain = [];
    for (let node = draft.leaf; node; node = node.parentElement) chain.unshift(node);
    const at = chain.indexOf(draft.target);
    const start = Math.max(0,Math.min(at-1,chain.length-4)), end = Math.min(chain.length,start+4);
    function step(index, text) {
      const node = chain[index], button = make("button","",text);
      button.title = exporter.name({tag:node.localName,id:node.id,classes:[...node.classList]});
      button.setAttribute("aria-pressed",index === at);
      button.onpointerenter = () => { peeked = node; highlight(node); };
      button.onpointerleave = () => { peeked = null; highlight(draft?.target); };
      button.onclick = () => target(node);
      path.append(button);
    }
    if (start) { step(start-1,"…"); path.append(make("span","","›")); }
    for (let index = start; index < end; index++) {
      if (index > start) path.append(make("span","","›"));
      const node = chain[index];
      step(index,exporter.name({tag:node.localName,id:node.id,classes:[...node.classList]}));
    }
    if (end < chain.length) { path.append(make("span","","›")); step(end,"…"); }
  }
  function target(el) {
    draft.target = el;
    draft.context = selection(el);
    drawPath();
    highlight(el);
    place();
    input.focus({preventScroll:true});
  }
  function place() {
    if (!draft || editor.hidden) return;
    const w = editor.offsetWidth, h = editor.offsetHeight, floor = innerHeight-76, wide = host.clientWidth; // excludes the page scrollbar
    const r = draft.target?.getBoundingClientRect();
    let left = (wide-w)/2, top = (floor-h)/2;
    if (r) {
      left = r.left;
      top = r.bottom+12+h <= floor ? r.bottom+12 : r.top-12-h >= 8 ? r.top-12-h : floor-h;
    }
    editor.style.left = Math.max(8,Math.min(left,wide-w-8))+"px";
    editor.style.top = Math.max(8,Math.min(top,floor-h))+"px";
  }
  function compose(el, key) {
    const record = records.get(key);
    showList(false);
    hovered = null;
    if (el) snapshot(el);
    const {comment = "",...context} = record?.note || {};
    draft = {key,record,leaf:el,target:el,text:comment,context:record ? context : selection(el)};
    input.value = comment;
    $("#save").textContent = record ? "Update" : "Save";
    ready();
    editor.hidden = false;
    attach(record?.screenshot);
    drawPath();
    highlight(el);
    place();
    input.focus({preventScroll:true});
  }
  function revisit(key) {
    if (draft?.key === key) return input.focus();
    if (draft && !settle()) return;
    const el = locate(records.get(key));
    const r = el?.getBoundingClientRect();
    if (r && (r.top < 0 || r.bottom > innerHeight)) el.scrollIntoView({block:"center",behavior:"instant"});
    compose(el,key);
  }
  function reset() {
    editor.hidden = true;
    input.value = "";
    $("#thumb img").removeAttribute("src");
    draft = snapshots = peeked = null;
    highlight(null);
  }
  const ready = () => $("#save").disabled = !input.value.trim();
  input.oninput = ready;
  $("#cancel").onclick = () => { if (!saving) reset(); };
  $("#save").onclick = async () => {
    const comment = input.value.trim();
    if (!comment || saving || capturing) return input.focus();
    const {key,record,target:el,context,image} = draft;
    if (el && !el.isConnected) return toast("Element removed. Select it again.");
    saving = input.disabled = true;
    try {
      const time = record?.time || Date.now();
      await chrome.storage.local.set({[key || prefix+time+"-"+Math.random()]:{time,note:{...context,comment},screenshot:image}});
      reset();
      toast(record ? "Comment updated" : "Comment saved");
    } catch { toast("Could not save. Try a smaller crop or free storage."); }
    finally { saving = input.disabled = false; }
  };

  let bundle, withInstructions;
  function show(raw) {
    $("#overview").hidden = raw;
    $("#json").hidden = !raw;
    $("#raw").setAttribute("aria-pressed",raw);
    $("#readable").setAttribute("aria-pressed",!raw);
  }
  function open(button, ...parts) {
    for (const other of root.querySelectorAll("#index button")) other.setAttribute("aria-pressed",other === button);
    $("#detail").replaceChildren(...parts);
    $("#detail").scrollTop = 0;
  }
  function detail(record, button) {
    const facts = make("dl");
    for (const [term,value] of exporter.explain(location.host,record.note)) {
      const row = make("div");
      row.append(make("dt","",term),make("dd","",value));
      facts.append(row);
    }
    const parts = [make("p","words",record.note.comment)];
    if (record.screenshot) {
      const image = make("img");
      image.alt = "Attached screenshot";
      image.src = record.screenshot;
      parts.push(image);
    }
    open(button,...parts,make("h3","","What your agent will know"),facts);
  }
  function code(text, label) {
    const block = make("pre","",text);
    block.tabIndex = 0;
    block.setAttribute("aria-label",label);
    return block;
  }
  function fileRow(name, what, view) {
    const button = make("button"), text = make("span","",name);
    text.append(make("span","meta",what));
    button.append(text);
    button.onclick = () => view(button);
    return button;
  }
  function fileDetail({file,what,text,image}, button) {
    let content;
    if (image) {
      content = make("img","full");
      content.alt = what;
      content.src = image;
    } else content = code(text,file);
    open(button,make("h3","",file),make("span","meta",what),content);
  }
  const instructionsNote = () => !bundle.zip ? "Copied together with your comments"
    : withInstructions ? "In the ZIP as prompt.md" : "Copied separately, not in the ZIP";
  function instructionsDetail(button) {
    const note = make("span","meta",instructionsNote());
    const parts = [make("h3","","Agent instructions"),note,code(bundle.instructions,"Agent instructions")];
    if (bundle.zip) {
      const label = make("label"), check = make("input");
      check.type = "checkbox";
      check.checked = withInstructions;
      check.onchange = () => {
        withInstructions = check.checked;
        note.textContent = button.querySelector(".meta").textContent = instructionsNote();
      };
      label.append(check,"Also include in the ZIP");
      parts.push(label);
    }
    open(button,...parts);
  }
  // The toast sits behind the open dialog, so its buttons confirm in place.
  function label(button, text, done) {
    const span = button.querySelector("span");
    clearTimeout(button.timer);
    span.textContent = done || text;
    if (done) button.timer = setTimeout(() => span.textContent = text,2000);
  }
  function openExport() {
    if (!records.size || (draft && !settle())) return;
    showList(false);
    const all = ordered().map(([,record]) => record);
    bundle = exporter.build(location.origin,all);
    withInstructions = false;
    $("#title").textContent = bundle.title;
    $("#json").textContent = bundle.json;
    $("#entries").replaceChildren(...all.map((record,index) => {
      const button = make("button"), text = make("span");
      text.append(make("span","words",record.note.comment),make("span","meta",where(record)));
      button.append(make("span","badge",index+1),text);
      button.onclick = () => detail(record,button);
      return button;
    }));
    $("#files").replaceChildren(
      make("h3","","What’s included"),
      ...bundle.files.map(item => fileRow(item.file,item.what,button => fileDetail(item,button))),
      make("h3","","For your agent"),
      fileRow("Agent instructions",instructionsNote(),instructionsDetail)
    );
    detail(all[0],$("#entries").firstChild);
    // The dark button is always the one that carries the comments.
    $("#bottom p").textContent = (bundle.zip ? "Attach the ZIP and paste the instructions. " : "") + "Form field values and URL queries are never in the JSON.";
    label($("#copy"),bundle.zip ? "Copy instructions" : "Copy for agent");
    label($("#download"),bundle.zip ? "Download ZIP" : "Download JSON");
    $("#copy").className = bundle.zip ? "outline" : "main";
    $("#download").className = bundle.zip ? "main" : "outline";
    show(false);
    dialog.showModal();
  }
  $("#export").onclick = openExport;
  $("#readable").onclick = () => show(false);
  $("#raw").onclick = () => show(true);
  $("#dismiss").onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  $("#download").onclick = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(bundle.blob(withInstructions));
    link.download = "comments-" + location.hostname + "-" + Date.now() + (bundle.zip ? ".zip" : ".json");
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),30000);
    // A ZIP goes with the copied instructions, so both buttons stay within reach.
    if (bundle.zip) return label($("#download"),"Download ZIP","Downloaded");
    dialog.close();
    toast("JSON downloaded");
  };
  // Plain http pages have no async clipboard, so fall back to a selection copy.
  async function copyText(text) {
    try { return await navigator.clipboard.writeText(text); }
    catch {
      const area = make("textarea");
      area.value = text;
      dialog.append(area);
      area.select();
      const done = document.execCommand("copy");
      area.remove();
      if (!done) throw Error("Copy failed");
    }
  }
  $("#copy").onclick = async () => {
    try {
      await copyText(bundle.text);
      if (bundle.zip) return label($("#copy"),"Copy instructions","Copied");
      dialog.close();
      toast("Copied "+bundle.count+". Paste into your agent.");
    } catch {
      if (bundle.zip) {
        // Show the text so it can still be selected by hand.
        show(false);
        $("#files").lastChild.click();
        return label($("#copy"),"Copy instructions","Could not copy");
      }
      dialog.close();
      toast("Could not copy. Use Download instead.");
    }
  };

  mode(true);
  showList(false);
  render();
  chrome.storage.onChanged.addListener(changed);
  chrome.storage.local.get(null).then(data => {
    for (const [key,value] of Object.entries(data)) if (key.startsWith(prefix)) records.set(key,value);
    render();
  }).catch(() => toast("Could not load comments"));

  // Letter shortcuts must never steal typing from the page or the composer.
  function typing(e) {
    const el = e.composedPath()[0], active = document.activeElement;
    return [el,active].some(node => node instanceof Element && node !== host &&
      (node.isContentEditable || node.matches("input,textarea,select,iframe,[role=textbox],[role=combobox],[role=searchbox]"))) ||
      root.activeElement === input;
  }
  listen("keydown", e => {
    if (capturing) {
      if (e.key === "Escape") $("#exit")?.click();
      e.stopImmediatePropagation();
      return;
    }
    const ours = e.target === host;
    if (e.key === "Escape") {
      e.stopImmediatePropagation();
      e.preventDefault();
      if (dialog.open) dialog.close();
      else if (draft) $("#cancel").click();
      else if (!list.hidden) showList(false);
      else close();
      return;
    }
    if (ours) e.stopImmediatePropagation();
    if (ours && e.key === "Enter" && (e.ctrlKey || e.metaKey) && draft) return $("#save").click();
    if (dialog.open || draft || e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || typing(e)) return;
    const shortcut = {v:$("#pick"),l:$("#notes")}[e.key.toLowerCase()];
    if (!shortcut) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    shortcut.click();
  });
  for (const name of ["keyup","keypress"]) {
    listen(name, e => { if (e.target === host) e.stopImmediatePropagation(); });
  }
  listen("pointermove", e => {
    if (!picking || draft) return;
    hovered = e.target === host ? null : e.target;
    highlight(hovered);
  });
  for (const name of ["pointerdown","pointerup","mousedown","mouseup","click","dblclick"]) {
    listen(name, e => {
      if (!picking || e.target === host || !(e.target instanceof Element)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (name === "click" && !draft) compose(e.target);
    });
  }
})();
