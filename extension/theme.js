// Shared look: one palette, one button system and one icon set for every surface.
globalThis.margin = (() => {
  const paths = {
    pick:'<path d="M4 3.5l12 5-5.2 1.8L9 15.5z"/>',
    comments:'<path d="M3.5 4.5h13v9h-7l-3.5 3v-3H3.500z"/>',
    shot:'<path d="M3 7V4.5A1.5 1.5 0 0 1 4.5 3H7M13 3h2.500A1.500 1.500 0 0 1 17 4.500V7M17 13v2.500a1.500 1.500 0 0 1-1.500 1.500H13M7 17H4.500A1.500 1.500 0 0 1 3 15.500V13"/><circle cx="10" cy="10" r="2.500"/>',
    copy:'<rect x="7" y="7" width="9.500" height="9.500" rx="2"/><path d="M13 7V5a1.500 1.500 0 0 0-1.500-1.500H5A1.500 1.500 0 0 0 3.500 5v6.500A1.500 1.500 0 0 0 5 13h2"/>',
    down:'<path d="M10 3.500v9M6.500 9.500L10 13l3.500-3.500M4 16.500h12"/>',
    close:'<path d="M5 5l10 10M15 5L5 15"/>',
    trash:'<path d="M4 6h12M8 6V4h4v2M6 6l.7 10h6.600L14 6"/>',
    arrow:'<path d="M4 16L16 4M8.500 4H16v7.500"/>',
    pen:'<path d="M4 16l1-3.500L13.500 4 16 6.500 7.500 15z"/>',
    box:'<rect x="3.500" y="5" width="13" height="10" rx="1"/>',
    undo:'<path d="M7 4L3.500 7.500 7 11M3.500 7.500H12a4 4 0 0 1 0 8H8"/>'
  };
  const icon = name => `<svg aria-hidden="true" viewBox="0 0 20 20">${paths[name]}</svg>`;
  const css = `
    :host{--paper:#faf9f5;--desk:#f0eee6;--soft:#efede5;--line:#e3e1d8;--edge:#cfccc0;--ink:#141413;--quiet:#5f5d56;--clay:#d97757;
      --sans:Inter,system-ui,sans-serif;--serif:"Source Serif 4",Charter,"Iowan Old Style",Georgia,serif;color-scheme:light}
    *{box-sizing:border-box;margin:0;font:400 14px/20px var(--sans);color:var(--ink);letter-spacing:normal}
    [hidden]{display:none!important}
    svg{width:18px;height:18px;flex:none;display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
    svg,svg *,button *{color:inherit}
    button{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 12px;border:0;border-radius:10px;background:transparent;font-weight:500;white-space:nowrap;cursor:pointer}
    button:hover,button[aria-pressed=true]{background:var(--soft)}
    button:focus-visible,pre:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
    textarea:focus-visible{outline:none}
    button:disabled{opacity:.45;cursor:default}
    button.quiet{color:var(--quiet)}
    button.icon{width:40px;padding:0}
    button.small{height:32px;padding:0 8px;font-size:13px}
    button.small.icon{width:32px;padding:0}
    button.main{background:var(--ink);color:var(--paper);padding:0 16px;box-shadow:none}
    button.main:enabled:hover{background:#33322f}
    button.outline{box-shadow:inset 0 0 0 1px var(--edge)}
    .card{background:var(--paper);border:1px solid var(--line);border-radius:16px;box-shadow:0 12px 32px #14141324;pointer-events:auto}
    .row{display:flex;align-items:center;gap:4px}
    .gap{flex:1}
    .badge{flex:none;width:24px;height:24px;border-radius:12px;background:var(--clay);font-size:12px;font-weight:600;line-height:24px;text-align:center}
    .meta{display:block;font-size:12px;line-height:18px;color:var(--quiet);overflow-wrap:anywhere}`;
  // Data URLs are decoded locally so a page's connection policy cannot interfere.
  const bytes = url => Uint8Array.from(atob(url.split(",")[1]), c => c.charCodeAt(0));
  return {css,icon,bytes};
})();
