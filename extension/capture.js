// The full viewport lives only in memory for the duration of this editor.
globalThis.annotate = async function(host, root) {
  const layer = document.createElement("div");
  layer.innerHTML = `
    <style>
      #studio{position:fixed;inset:0;background:#171928;pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px}
      #studio nav{flex-wrap:wrap;justify-content:center}
      #studio button,#studio span{color:white}
      #studio button:enabled:hover{background:#49446b}
      #studio canvas{touch-action:none;cursor:crosshair;display:block}
      #studio main{flex:1;min-height:0;width:100%;display:grid;place-items:center;grid-template:100% / 100%}
      #studio #attach{background:#dfff94;color:#192421}
    </style>
    <nav><span>Drag to crop</span>
      <button data-tool="pen">Pen</button><button data-tool="arrow">Arrow</button>
      <button data-tool="box">Box</button><input type="color" aria-label="Ink" value="#ff304d">
      <button id="undo">Undo</button><button id="crop">Recrop</button>
      <button id="exit">Cancel</button><button id="attach">Attach</button>
    </nav>
    <main><canvas tabindex="-1" aria-label="Screenshot editor"></canvas></main>`;
  layer.id = "studio";
  const $ = s => layer.querySelector(s);
  const canvas = $("canvas"), ctx = canvas.getContext("2d");
  const visible = host.style.visibility;
  let bitmap, observer;
  const listeners = new AbortController();
  const options = {capture:true, signal:listeners.signal};
  try {
    host.style.setProperty("visibility","hidden","important");
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    const {image} = await chrome.runtime.sendMessage("capture");
    if (!image) throw Error("Capture failed");
    bitmap = await createImageBitmap(await (await fetch(image)).blob());
    host.style.visibility = visible;
    root.append(layer);
    let crop, draft, tool = "arrow";
    const marks = [];
    function fit() {
      const area = $("main");
      const zoom = Math.min(area.clientWidth/canvas.width,area.clientHeight/canvas.height);
      canvas.style.width = canvas.width*zoom+"px";
      canvas.style.height = canvas.height*zoom+"px";
    }
    observer = new ResizeObserver(fit);
    observer.observe($("main"));
    function point(e) {
      const r = canvas.getBoundingClientRect();
      return [Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*canvas.width),
              Math.round(Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))*canvas.height)];
    }
    function bounds({points}) {
      const [x,y] = points[0], [a,b] = points.at(-1);
      return [Math.min(x,a),Math.min(y,b),Math.abs(a-x),Math.abs(b-y)];
    }
    function draw(mark) {
      const {points,color,width,type} = mark;
      const [x,y] = points[0], [a,b] = points.at(-1);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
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
      if (!crop) {
        ctx.fillStyle = "#0c102466";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        if (draft) {
          const r = bounds(draft);
          ctx.drawImage(bitmap,...r,...r);
          ctx.strokeStyle = "white";
          ctx.lineWidth = 2;
          ctx.strokeRect(...r);
        }
      } else {
        marks.forEach(draw);
        if (draft) draw(draft);
      }
    }
    function update() {
      $("span").textContent = crop ? "Annotate · "+crop[2]+" × "+crop[3] : "Drag to crop";
      for (const button of layer.querySelectorAll("[data-tool]")) {
        button.disabled = !crop;
        button.classList.toggle("active",!!crop && button.dataset.tool === tool);
      }
      $("#attach").disabled = $("#crop").disabled = !crop;
      $("#undo").disabled = !marks.length;
      paint();
    }
    function resize(rect) {
      crop = rect;
      marks.length = 0;
      canvas.width = crop ? crop[2] : bitmap.width;
      canvas.height = crop ? crop[3] : bitmap.height;
      fit();
      update();
      canvas.focus({preventScroll:true});
    }
    resize(null);
    canvas.onpointerdown = e => {
      if (e.button || draft) return;
      e.preventDefault();
      draft = {id:e.pointerId,points:[point(e)],type:tool,color:$("input").value,
        width:Math.max(2,3*canvas.width/canvas.clientWidth)};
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
      if (!crop && Math.min(rect[2],rect[3]) >= 4) return resize(rect);
      if (crop && mark.points.length > 1) marks.push(mark);
      update();
    }
    window.addEventListener("pointermove", e => {
      if (draft?.id !== e.pointerId) return;
      if (!(e.buttons & 1)) return finish();
      draft.points.push(point(e));
      paint();
    }, options);
    window.addEventListener("pointerup", finish, options);
    window.addEventListener("pointercancel", e => {
      if (draft?.id !== e.pointerId) return;
      draft = null;
      paint();
    }, options);
    canvas.onlostpointercapture = e => {
      if (draft?.id === e.pointerId && !e.buttons) finish();
    };
    window.addEventListener("blur", e => {
      if (e.target === window) finish();
    }, options);
    for (const button of layer.querySelectorAll("[data-tool]")) {
      button.onclick = () => { tool = button.dataset.tool; update(); };
    }
    $("#undo").onclick = () => { marks.pop(); update(); };
    $("#crop").onclick = () => resize(null);
    return await new Promise(resolve => {
      $("#exit").onclick = () => resolve(null);
      $("#attach").onclick = () => resolve(canvas.toDataURL("image/webp",0.92));
    });
  } finally {
    host.style.visibility = visible;
    listeners.abort();
    observer?.disconnect();
    bitmap?.close();
    layer.remove();
  }
};
