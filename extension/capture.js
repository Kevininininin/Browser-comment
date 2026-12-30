// Crop, then annotate. The full viewport lives only in memory while a comment is being drafted.
// `previous` reopens an earlier result: {frame,crop,marks} from this draft, or {saved} for a stored image.
// Resolves to {image,studio}, or null when cancelled.
globalThis.annotate = async function(host, root, previous) {
  const {css,icon,bytes} = globalThis.margin;
  const layer = document.createElement("div");
  layer.id = "studio";
  layer.innerHTML = `
    <style>${css}
      #studio{position:fixed;inset:0;pointer-events:auto;display:grid;place-items:center;background:#14141380}
      #studio .card{overflow:hidden;min-width:min(520px,calc(100vw - 16px));max-width:calc(100vw - 16px)}
      #studio .row{padding:8px;flex-wrap:wrap}
      #studio .stage{display:grid;place-items:center;padding:20px;background:#e9e6dc}
      #studio canvas{display:block;touch-action:none;cursor:crosshair;outline:none;box-shadow:0 1px 4px #14141333}
      #studio.crop{background:var(--ink)}
      #studio.crop .card{position:absolute;inset:0;max-width:none;border:0;border-radius:0;background:none;display:grid;place-items:center}
      #studio.crop .stage{padding:0;background:none}
      #studio.crop .card>.row{display:none}
      #studio:not(.crop) #hint{display:none}
      #size{position:fixed;padding:2px 8px;border-radius:6px;background:var(--ink);color:var(--paper);font-size:12px;pointer-events:none}
      #hint{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);padding:5px 5px 5px 16px!important;border-radius:16px;background:var(--paper);border:1px solid var(--line);box-shadow:0 6px 20px #1414131f;flex-wrap:nowrap!important}
      #hint span{padding-right:8px}
    </style>
    <div class="card" role="dialog" aria-label="Screenshot">
      <div class="row">
        <button data-tool="arrow">${icon("arrow")}Arrow</button>
        <button data-tool="pen">${icon("pen")}Pen</button>
        <button data-tool="box">${icon("box")}Box</button>
        <span class="gap"></span>
        <button id="undo">${icon("undo")}Undo</button>
      </div>
      <div class="stage"><canvas tabindex="-1" aria-label="Screenshot editor"></canvas></div>
      <div class="row">
        <button id="again">Crop again</button>
        <span class="gap"></span>
        <button id="exit" class="quiet">Cancel</button>
        <button id="attach" class="main">Attach to comment</button>
      </div>
    </div>
    <output id="size" hidden></output>
    <div id="hint" class="row"><span>Drag over the area you want</span><button id="whole">Whole screen</button><button id="leave" class="quiet">Cancel</button></div>`;
  const $ = s => layer.querySelector(s);
  const canvas = $("canvas"), ctx = canvas.getContext("2d"), size = $("#size"), ui = root.querySelector("#ui");
  const visible = host.style.visibility;
  const listeners = new AbortController();
  const options = {capture:true, signal:listeners.signal};
  let bitmap, frame, crop, draft, tool = "arrow", marks = [];

  async function load(url) {
    const next = await createImageBitmap(new Blob([bytes(url)]));
    bitmap?.close();
    bitmap = next;
  }
  async function capture() {
    host.style.setProperty("visibility","hidden","important");
    try {
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      const {image} = await chrome.runtime.sendMessage("capture");
      if (!image) throw Error("Capture failed");
      await load(image);
      frame = image;
    } finally { host.style.visibility = visible; }
  }
  // Bitmap pixels per CSS pixel.
  const density = () => frame ? bitmap.width/innerWidth : devicePixelRatio;
  function fit() {
    const zoom = crop
      ? Math.min(Math.min(innerWidth-58,1000)/canvas.width,Math.max(80,innerHeight-190)/canvas.height,2/density())
      : Math.min(innerWidth/canvas.width,innerHeight/canvas.height);
    canvas.style.width = canvas.width*zoom+"px";
    canvas.style.height = canvas.height*zoom+"px";
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return [Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*canvas.width),
            Math.round(Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))*canvas.height)];
  }
  function bounds({points}) {
    const [x,y] = points[0], [a,b] = points.at(-1);
    return [Math.min(x,a),Math.min(y,b),Math.abs(a-x),Math.abs(b-y)];
  }
  function trace(mark, color, scale) {
    const {points,width,type} = mark;
    const [x,y] = points[0], [a,b] = points.at(-1);
    ctx.strokeStyle = color;
    ctx.lineWidth = width*scale;
    ctx.lineJoin = ctx.lineCap = "round";
    if (type === "box") return ctx.strokeRect(...bounds(mark));
    ctx.beginPath();
    ctx.moveTo(x,y);
    if (type === "pen") {
      for (const p of points) ctx.lineTo(...p);
    } else {
      ctx.lineTo(a,b);
      const angle = Math.atan2(b-y,a-x);
      for (const offset of [-0.5,0.5]) {
        ctx.moveTo(a,b);
        ctx.lineTo(a-width*5*Math.cos(angle+offset),b-width*5*Math.sin(angle+offset));
      }
    }
    ctx.stroke();
  }
  function paint() {
    const rect = crop || [0,0,bitmap.width,bitmap.height];
    ctx.drawImage(bitmap,...rect,0,0,canvas.width,canvas.height);
    size.hidden = !!crop || !draft;
    if (crop) {
      const all = draft ? [...marks,draft] : marks;
      // A white edge keeps the single ink color readable on any page.
      for (const mark of all) trace(mark,"#ffffff",2.2);
      for (const mark of all) trace(mark,"#d97757",1);
      return;
    }
    ctx.fillStyle = draft ? "#14141380" : "#14141347";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    if (!draft) return;
    const r = bounds(draft), zoom = canvas.clientWidth/canvas.width, at = canvas.getBoundingClientRect();
    if (r[2] && r[3]) ctx.drawImage(bitmap,...r,...r);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 2/zoom;
    ctx.strokeRect(...r);
    size.textContent = Math.round(r[2]/density())+" × "+Math.round(r[3]/density());
    const top = at.top+r[1]*zoom;
    size.style.left = at.left+r[0]*zoom+"px";
    size.style.top = (top > 34 ? top-32 : top+8)+"px";
  }
  function update() {
    layer.classList.toggle("crop",!crop);
    for (const button of layer.querySelectorAll("[data-tool]")) button.setAttribute("aria-pressed",button.dataset.tool === tool);
    $("#undo").disabled = !marks.length;
    paint();
  }
  function show(rect, kept = []) {
    crop = rect;
    marks = kept;
    canvas.width = crop ? crop[2] : bitmap.width;
    canvas.height = crop ? crop[3] : bitmap.height;
    fit();
    update();
    canvas.focus({preventScroll:true});
  }
  const whole = () => [0,0,bitmap.width,bitmap.height];

  try {
    if (previous?.saved) await load(previous.saved);
    else if (previous) await load(frame = previous.frame);
    else await capture();
    ui.hidden = true;
    root.append(layer);
    show(previous ? previous.crop || whole() : null, previous?.marks?.slice());
    addEventListener("resize",() => { fit(); paint(); },options);

    canvas.onpointerdown = e => {
      if (e.button || draft) return;
      e.preventDefault();
      draft = {id:e.pointerId,points:[point(e)],type:tool,width:Math.max(2,3*canvas.width/canvas.clientWidth)};
      canvas.setPointerCapture(e.pointerId);
    };
    // Pages can swallow pointerup before it reaches the canvas. Track the
    // active pointer independently of capture ownership and finish only once.
    function finish(e) {
      if (!draft || (e && draft.id !== e.pointerId)) return;
      if (e) draft.points.push(point(e));
      const mark = draft;
      draft = null;
      const rect = bounds(mark);
      if (!crop && Math.min(rect[2],rect[3]) >= 8*density()) return show(rect);
      if (crop && mark.points.length > 1 && mark.points.some(p => Math.hypot(p[0]-mark.points[0][0],p[1]-mark.points[0][1]) > mark.width)) marks.push(mark);
      update();
    }
    addEventListener("pointermove", e => {
      if (draft?.id !== e.pointerId) return;
      if (!(e.buttons & 1)) return finish();
      draft.points.push(point(e));
      paint();
    }, options);
    addEventListener("pointerup", finish, options);
    addEventListener("pointercancel", e => {
      if (draft?.id !== e.pointerId) return;
      draft = null;
      paint();
    }, options);
    canvas.onlostpointercapture = e => {
      if (draft?.id === e.pointerId && !e.buttons) finish();
    };
    addEventListener("blur", e => {
      if (e.target === window) finish();
    }, options);

    for (const button of layer.querySelectorAll("[data-tool]")) {
      button.onclick = () => { tool = button.dataset.tool; update(); };
    }
    $("#undo").onclick = () => { marks.pop(); update(); };
    $("#whole").onclick = () => show(whole());
    $("#again").disabled = !!previous?.locked;
    return await new Promise((resolve, reject) => {
      // A stored image has no surrounding frame, so cropping it again needs a new capture.
      $("#again").onclick = () => frame ? show(null) : capture().then(() => show(null),reject);
      $("#exit").onclick = $("#leave").onclick = () => resolve(null);
      $("#attach").onclick = () => resolve({
        image:canvas.toDataURL("image/webp",0.92),
        studio:frame ? {frame,crop,marks} : null
      });
    });
  } finally {
    host.style.visibility = visible;
    ui.hidden = false;
    listeners.abort();
    bitmap?.close();
    layer.remove();
  }
};
