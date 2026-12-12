export const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;overflow:hidden;border-radius:var(--ha-card-border-radius,16px);border:none;background:none}
*{box-sizing:border-box}
.root{
  --font:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","Helvetica Neue","Inter",var(--ha-font-family-body,Roboto),Arial,sans-serif;
  --ease:cubic-bezier(.25,.1,.25,1);--spring:cubic-bezier(.175,.885,.32,1.275);
  font-family:var(--font);-webkit-font-smoothing:antialiased;
  position:relative;display:grid;grid-template-columns:1fr;height:var(--gft-h,calc(100vh - var(--header-height,56px)));min-height:560px;
  color:var(--fg);background:var(--edge);overflow:hidden}
.root.dark{--fg:#fff;--fg2:rgba(235,235,245,.62);--fg3:rgba(235,235,245,.32);--panel:#151517;--row:#232326;--row2:#2e2e32;--sep:rgba(84,84,88,.55);
  --blue:#0A84FF;--green:#30D158;--orange:#FF9F0A;--red:#FF453A;--indigo:#5E5CE6;--gray:#8E8E93;--yellow:#FFD60A;--chip:rgba(36,36,40,.72);--chip-b:rgba(255,255,255,.08);--track:#39393d}
.root.light{--fg:#000;--fg2:rgba(60,60,67,.62);--fg3:rgba(60,60,67,.3);--panel:#f2f2f7;--row:#fff;--row2:#e9e9ee;--sep:rgba(60,60,67,.22);
  --blue:#007AFF;--green:#34C759;--orange:#FF9500;--red:#FF3B30;--indigo:#5856D6;--gray:#8E8E93;--yellow:#FFCC00;--chip:rgba(255,255,255,.78);--chip-b:rgba(0,0,0,.06);--track:#e9e9ea}
button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:3px solid color-mix(in srgb,var(--blue) 55%,transparent);outline-offset:2px}
ha-icon{--mdc-icon-size:22px;display:inline-flex}

/* ---------- palco ---------- */
.stage{position:relative;min-width:0;overflow:hidden;color:var(--fg);background:radial-gradient(ellipse 72% 62% at 50% 46%,var(--center) 0%,var(--mid) 45%,var(--edge) 100%);transition:background .8s var(--ease)}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}
.loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--fg2);font-size:15px;transition:opacity .5s}
.loading.done{opacity:0;pointer-events:none}

.hdr{position:absolute;left:32px;top:28px;right:32px;pointer-events:none;display:flex;flex-direction:column;gap:6px;transform:scale(var(--ui,1));transform-origin:0 0}
.hdr .name{font-size:34px;line-height:1.1;font-weight:700;letter-spacing:.2px;font-family:"SF Pro Display",var(--font)}
.batt{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:600;margin-top:2px}
.batt .cell{position:relative;width:34px;height:15px;border-radius:5px;border:1.5px solid var(--fg3);padding:1.5px}
.batt .cell:after{content:"";position:absolute;right:-4.5px;top:4px;width:2.5px;height:5px;border-radius:0 2px 2px 0;background:var(--fg3)}
.batt .fill{display:block;height:100%;border-radius:2.5px;background:var(--fg);transition:width .6s var(--ease)}
.batt.charging .fill{background:var(--green)} .batt.low .fill{background:var(--red)}
.batt .rng{color:var(--fg2);font-weight:500}
.batt .bolt{color:var(--green);--mdc-icon-size:18px;display:none} .batt.charging .bolt{display:inline-flex}
.line{display:flex;align-items:center;gap:6px;font-size:15px;color:var(--fg2)}
.line ha-icon{--mdc-icon-size:16px;opacity:.85}
.dotsep{opacity:.5}
.alerts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;pointer-events:auto}
.alert{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:99px;font-size:13px;font-weight:600;background:color-mix(in srgb,var(--orange) 18%,transparent);color:var(--orange)}
.alert.info{background:color-mix(in srgb,var(--blue) 16%,transparent);color:var(--blue)}
.alert ha-icon{--mdc-icon-size:15px}
.root.light .alert{color:#b25400}.root.light .tyres .tv span.w{color:#b25400}

/* etiquetas presas ao carro */
.tags{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .6s .3s}
.tags.show{opacity:1}
.tag{position:absolute;left:0;top:0;will-change:transform;transition:opacity .25s}
.tag.hide{opacity:0;pointer-events:none}
.tag .dot{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:var(--fg);box-shadow:0 0 0 3px color-mix(in srgb,var(--fg) 18%,transparent)}
.tag .stem{position:absolute;left:-.5px;bottom:0;width:1px;height:var(--h,34px);background:linear-gradient(to top,var(--fg),transparent);opacity:.55}
.tag .pill{position:absolute;bottom:var(--h,34px);left:0;transform:translateX(calc(-50% + var(--dx,0px))) scale(var(--ui,1));transform-origin:50% 100%;pointer-events:auto;display:flex;align-items:center;gap:8px;white-space:nowrap;
  min-height:40px;padding:7px 14px 7px 10px;border-radius:14px;background:var(--chip);border:1px solid var(--chip-b);
  -webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:0 6px 20px rgba(0,0,0,.18);transition:transform .1s var(--ease),background .2s}
.tag .pill:active{transform:translateX(calc(-50% + var(--dx,0px))) scale(calc(var(--ui,1)*.96))}
.tag .pill ha-icon{--mdc-icon-size:20px}
.tag .pill .t{display:flex;flex-direction:column;line-height:1.15;text-align:left}
.tag .pill b{font-size:13px;font-weight:600}
.tag .pill small{font-size:12px;color:var(--fg2)}
.tag .pill small:empty{display:none}
.tag.round .pill{padding:0;width:46px;height:46px;min-height:0;border-radius:50%;justify-content:center}
.tag.round .pill ha-icon{--mdc-icon-size:22px}
.tag.on .pill ha-icon{color:var(--green)}
.tag.warn .pill ha-icon{color:var(--orange)}
.tag.warn .dot{background:var(--orange);box-shadow:0 0 0 3px color-mix(in srgb,var(--orange) 35%,transparent)}
.tag.charging .pill ha-icon{color:var(--green)}
.tag.plugged .pill ha-icon{color:var(--blue)}

/* rodapé do palco */
.foot{position:absolute;left:0;right:var(--menu-w,0px);bottom:0;padding:0 32px 26px;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:16px;pointer-events:none}
.foot>*{pointer-events:auto}
.odo{display:flex;flex-direction:column;gap:2px}
.cap{font-size:12px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;color:var(--fg2)}
.odo .v{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.odo .sub{font-size:13px;color:var(--fg2);margin-top:6px;display:flex;flex-direction:column;gap:2px}
.shortcuts{display:flex;gap:18px;justify-content:center}
.sc{display:flex;flex-direction:column;align-items:center;gap:7px;width:64px}
.sc .c{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--chip);border:1px solid var(--chip-b);
  -webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);transition:transform .1s var(--ease),background .25s,color .25s}
.sc:active .c{transform:scale(.92)}
.sc.on .c{background:var(--blue);color:#fff;border-color:transparent}
.sc .l{font-size:12px;font-weight:500;color:var(--fg2);text-align:center;line-height:1.2}
.sc.busy .c{animation:pulse 1s infinite}
@keyframes pulse{50%{opacity:.55}}
.tyres{justify-self:end;display:flex;flex-direction:column;align-items:center;gap:8px}
.tyres .tv{display:grid;grid-template-columns:40px 34px 40px;grid-template-rows:auto auto;gap:8px 10px;align-items:center;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}
.tyres .tv svg{grid-row:1 / span 2;grid-column:2;width:34px;height:70px;color:var(--fg3)}
.tyres .tv>span:nth-of-type(odd){text-align:right}.tyres .tv span.w{color:var(--orange)}

/* tema claro com cor forte: palco com texto claro, etiquetas e botões continuam claros */
.stage.vivid{--fg:#fff;--fg2:rgba(255,255,255,.78);--fg3:rgba(255,255,255,.45);--chip:rgba(255,255,255,.88);--chip-b:rgba(0,0,0,.04)}
.stage.vivid .tag .pill,.stage.vivid .sc .c{color:#000}
.stage.vivid .tag .pill small{color:rgba(60,60,67,.65)}
.stage.vivid .sc.on .c{color:#fff}
.stage.vivid .alert{background:rgba(255,255,255,.9);color:#b25400}
.stage.vivid .alert.info{color:#0060df}
.root.light .stage.vivid .tyres .tv span.w{color:#ffd60a}

/* ---------- menu (à direita) ---------- */
.root{--menu-w:388px}
.stage{grid-column:1;grid-row:1}
/* menu flutuante em vidro fosco (estilo "liquid glass") */
.menu{grid-column:1;grid-row:1;justify-self:end;position:relative;z-index:3;width:356px;margin:16px 16px 16px 0;border-radius:28px;
  overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:22px 16px 18px;display:flex;flex-direction:column;gap:18px;
  background:var(--glass);border:1px solid var(--glass-b);
  -webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);
  box-shadow:inset 0 1px 0 var(--glass-hi),inset 0 -1px 0 rgba(0,0,0,.08),0 24px 60px rgba(0,0,0,.28)}
.menu::-webkit-scrollbar{display:none}
.root.dark{--glass:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.05) 45%,rgba(255,255,255,.08));--glass-b:rgba(255,255,255,.16);--glass-hi:rgba(255,255,255,.28);--tile:rgba(255,255,255,.07);--tile-b:rgba(255,255,255,.08);--tile-on:rgba(255,255,255,.16)}
.root.light{--glass:linear-gradient(160deg,rgba(255,255,255,.72),rgba(255,255,255,.42) 45%,rgba(255,255,255,.55));--glass-b:rgba(255,255,255,.7);--glass-hi:rgba(255,255,255,.95);--tile:rgba(255,255,255,.55);--tile-b:rgba(0,0,0,.05);--tile-on:rgba(255,255,255,.9)}
.menu .grab{display:none}
.menu .mh{display:flex;align-items:center;justify-content:space-between;gap:10px}
.menu .mh .x{display:none;width:32px;height:32px;border-radius:50%;background:var(--tile);place-items:center}
.root.narrow .menu .mh .x{display:grid}
.menu .mh .x ha-icon{--mdc-icon-size:18px}
.menu h2{margin:0 6px;font-size:20px;font-weight:700;letter-spacing:.2px;font-family:"SF Pro Display",var(--font)}
.sec>.st{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--fg2);letter-spacing:.6px;text-transform:uppercase;margin:0 6px 8px}
.sec>.st:after{content:"";flex:1;height:1px;background:var(--glass-b)}
/* cada controlo é um "comprimido" de vidro; sem quadrados coloridos */
.grp{display:flex;flex-direction:column;gap:6px}
.row{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:54px;padding:8px 12px 8px 56px;border-radius:18px;background:var(--tile);border:1px solid var(--tile-b);transition:background .25s}
.row.on{background:var(--tile-on)}
.row .ic{position:absolute;left:10px;top:9px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--fg2);background:var(--tile);transition:color .25s,background .25s}
.row.on .ic{color:#fff;background:var(--blue)}
/* tema claro: círculo cinzento visível sobre o vidro branco */
.root.light .row .ic{color:rgba(60,60,67,.75);background:rgba(120,120,128,.14);box-shadow:inset 0 0 0 1px rgba(0,0,0,.04)}
.root.light .row.on .ic{color:#fff;background:var(--blue);box-shadow:none}
.root.light .menu .mh .x{background:rgba(120,120,128,.14)}
.row .ic ha-icon{--mdc-icon-size:19px}
.row .top{display:flex;align-items:center;gap:10px;min-height:36px}
.row .tt{flex:1;min-width:0;display:flex;flex-direction:column}
.row .tt b{font-size:15px;font-weight:600;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .tt small{font-size:12.5px;color:var(--fg2);line-height:1.3}
.row.off-line{opacity:.5}
.sw{position:relative;width:46px;height:28px;border-radius:99px;background:var(--track);transition:background .25s var(--ease);flex:none}
.sw:after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2);transition:transform .3s var(--spring)}
.sw.on{background:var(--blue)} .sw.on:after{transform:translateX(18px)}
.sw.busy{opacity:.6}
.root.dark .sw{background:rgba(255,255,255,.16)}
.cta{flex:none;height:32px;padding:0 14px;border-radius:99px;font-size:13.5px;font-weight:600;color:var(--fg);background:var(--tile-on);border:1px solid var(--tile-b);transition:transform .1s}
.cta:active{transform:scale(.96)} .cta.busy{opacity:.55}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px;margin-top:8px}
.seg button{height:30px;border-radius:99px;font-size:12.5px;font-weight:600;color:var(--fg2);background:var(--tile);border:1px solid var(--tile-b)}
.seg button.on{background:var(--blue);color:#fff;border-color:transparent}
.seg button.mode{display:flex;align-items:center;justify-content:center;gap:5px}
.seg button.mode ha-icon{--mdc-icon-size:16px}
/* bancos com ventilação: o ícone é um botão (Aquecer/Ventilar), com setinhas no canto */
.row .ic.pick{cursor:pointer;box-shadow:inset 0 0 0 1.5px var(--blue)}
.row .ic.pick:after{content:"";position:absolute;right:-2px;bottom:-2px;width:13px;height:13px;border-radius:50%;background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23fff' d='M21 9l-4-4v3h-7v2h7v3M7 11l-4 4 4 4v-3h7v-2H7v-3z'/%3E%3C/svg%3E") center/11px no-repeat}
.sl{display:flex;align-items:center;gap:10px;margin-top:6px}
.sl input{flex:1;-webkit-appearance:none;appearance:none;height:6px;border-radius:3px;background:linear-gradient(to right,var(--blue) var(--p,50%),var(--track) var(--p,50%));outline:none}
.root.dark .sl input{background:linear-gradient(to right,var(--blue) var(--p,50%),rgba(255,255,255,.16) var(--p,50%))}
.sl input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer}
.sl input::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.val{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--fg2)}
.stp{display:flex;align-items:center;gap:4px;flex:none}
.stp button{width:34px;height:30px;border-radius:99px;background:var(--tile-on);border:1px solid var(--tile-b);display:grid;place-items:center;font-size:18px;line-height:1}
.stp .v{min-width:54px;text-align:center;font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}
.fb{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 6px -8px}
.fb a{display:inline-flex;align-items:center;gap:6px;min-height:36px;font-size:13px;font-weight:600;color:var(--fg2);text-decoration:none;-webkit-tap-highlight-color:transparent;transition:color .2s}
.fb a:hover,.fb a:active{color:var(--fg)}
.fb a:focus-visible{outline:3px solid color-mix(in srgb,var(--blue) 55%,transparent);outline-offset:2px;border-radius:8px}
.fb ha-icon{--mdc-icon-size:17px}
.credit{font-size:11px;line-height:1.5;color:var(--fg3);margin:0 6px}
.credit a{color:inherit}
.empty{padding:40px;color:var(--fg2);font-size:15px}

/* confirmação: cartão flutuante por cima dos atalhos */
.scrim{position:absolute;inset:0;z-index:5;display:grid;grid-template-columns:minmax(0,1fr) var(--menu-w,0px);background:rgba(0,0,0,.28);opacity:0;pointer-events:none;transition:opacity .25s var(--ease)}
.scrim.show{opacity:1;pointer-events:auto}
.sheet{grid-column:1;justify-self:center;align-self:end;margin-bottom:28px;width:min(420px,calc(100% - 32px));padding:18px;border-radius:24px;
  background:var(--panel);border:1px solid var(--chip-b);box-shadow:0 24px 60px rgba(0,0,0,.35),0 2px 8px rgba(0,0,0,.15);
  transform:translateY(24px);transition:transform .35s var(--spring)}
.scrim.show .sheet{transform:none}
.sheet .hd{display:flex;gap:14px;align-items:center}
.sheet .sic{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;color:var(--orange);background:color-mix(in srgb,var(--orange) 15%,transparent)}
.sheet .sic ha-icon{--mdc-icon-size:24px}
.sheet b{display:block;font-size:17px;font-weight:600;line-height:1.3}
.sheet p{margin:2px 0 0;font-size:14px;color:var(--fg2);line-height:1.35}
.sheet .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.sheet .bt button{height:46px;border-radius:14px;font-size:16px;font-weight:600;transition:transform .1s var(--ease),filter .2s}
.sheet .bt button:active{transform:scale(.97)}
.sheet .no{background:var(--row2);color:var(--fg)}
.sheet .yes{background:var(--fg);color:var(--panel)}
.sheet .yes:hover{filter:brightness(1.08)}
.root.narrow .scrim{grid-template-columns:1fr}
.root.narrow .sheet{align-self:center;margin:0}
.toast{position:absolute;left:50%;bottom:120px;transform:translate(-50%,10px);padding:10px 16px;border-radius:99px;background:var(--fg);color:var(--panel);font-size:14px;font-weight:600;opacity:0;transition:all .3s var(--ease);pointer-events:none;z-index:6}
.toast.show{opacity:1;transform:translate(-50%,0)}

/* ecrãs estreitos: menu por baixo */
.root.narrow{--menu-w:0px;grid-template-columns:1fr;grid-template-rows:1fr;height:var(--gft-h,var(--gft-fit,calc(100dvh - var(--header-height,56px))));min-height:480px}
.root.narrow .stage{height:auto}
/* telemóvel: o menu passa a uma folha que sobe de baixo, aberta pelo botão "Controlos" */
.root.narrow .menu{position:absolute;left:8px;right:8px;bottom:8px;width:auto;justify-self:stretch;margin:0;height:min(80%,640px);z-index:4;border-radius:28px;
  padding-top:12px;box-shadow:0 -12px 40px rgba(0,0,0,.35);transform:translateY(105%);transition:transform .38s var(--ease);visibility:hidden}
.root.narrow.menu-open .menu{transform:none;visibility:visible}
.root.narrow .menu .grab{display:block;width:36px;height:5px;border-radius:3px;background:var(--fg3);margin:0 auto 6px}
.root.narrow .menu .mh{display:flex}
.mscrim{display:none}
.root.narrow .mscrim{display:block;position:absolute;inset:0;z-index:3;background:rgba(0,0,0,.3);opacity:0;pointer-events:none;transition:opacity .3s}
.root.narrow.menu-open .mscrim{opacity:1;pointer-events:auto}
.menubtn{display:none}
.root.narrow .menubtn{display:flex;position:absolute;top:18px;right:16px;z-index:2;align-items:center;gap:6px;height:40px;padding:0 14px 0 11px;border-radius:99px;
  font-size:14px;font-weight:600;color:var(--fg);background:var(--chip);border:1px solid var(--chip-b);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
.stage.vivid .menubtn{color:#000}
.root.narrow .menubtn ha-icon{--mdc-icon-size:18px}
.root.narrow .hdr{left:20px;top:20px} .root.narrow .hdr .name{font-size:28px}
.root.narrow .foot{grid-template-columns:1fr 1fr;padding:0 20px 18px}
.root.narrow .shortcuts{grid-column:1 / -1;grid-row:1;gap:8px}
.root.narrow .sc{width:58px} .root.narrow .sc .c{width:50px;height:50px}
/* nothing to control: no menu, no menu button; the 3D model credit moves to the bottom edge of the stage */
.root.no-menu{--menu-w:0px}
.root.no-menu .menu,.root.no-menu .menubtn,.root.no-menu .mscrim{display:none}
.scredit{display:none;position:absolute;left:0;right:0;bottom:5px;margin:0;padding:0 14px;text-align:center;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.scredit a{pointer-events:auto}
.root.no-menu .scredit{display:block}
/* read-only: the tags are labels, there is no dialog */
.root.ro .tag .pill{pointer-events:none;cursor:default}
.root.ro .scrim{display:none}
.root.ro .tag.warn .pill small{color:var(--orange);font-weight:600}
.root.light.ro .tag.warn .pill small,.root.ro .stage.vivid .tag.warn .pill small{color:#b25400}
.root.ro .foot.empty{display:none}

/* ---------- info (read-only): pictures instead of tables; over the stage on a tablet (dash), under it on a phone (stack) ---------- */
.info{display:none}
.root.has-info{--menu-w:0px}
.root.has-info .scredit{display:none}
.root.has-info .info{display:grid;color:var(--fg);--u:calc(1px*var(--ui,1))}
.isec[hidden],.mapcard[hidden]{display:none!important}
.cl,.tile,.card,.mapcard{position:relative;min-width:0;background:var(--glass);border:1px solid var(--glass-b);-webkit-backdrop-filter:blur(16px) saturate(170%);backdrop-filter:blur(16px) saturate(170%);box-shadow:inset 0 1px 0 var(--glass-hi),0 10px 30px rgba(0,0,0,.16)}
/* the shield */
.isum{display:flex;align-items:center;gap:calc(11*var(--u));font-weight:700;color:var(--fg)}
.isum.ok{color:var(--green)} .isum.warn{color:var(--orange)} .isum.none{color:var(--fg2)}
.root.light .isum.warn{color:#b25400} .root.light .isum.ok{color:#1d8a3e}
.isum.hero{font-size:calc(21*var(--u));line-height:1.25;padding:calc(13*var(--u)) calc(17*var(--u));border-radius:calc(16*var(--u));background:color-mix(in srgb,currentColor 13%,transparent);border:1px solid color-mix(in srgb,currentColor 32%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.isum.hero ha-icon{--mdc-icon-size:calc(33*var(--u));flex:none}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:calc(9*var(--u))}
.pl{display:inline-flex;align-items:center;gap:6px;padding:calc(5*var(--u)) calc(12*var(--u)) calc(5*var(--u)) calc(9*var(--u));border-radius:999px;font-size:calc(12.5*var(--u));font-weight:600;background:var(--tile);border:1px solid var(--tile-b)}
.pl ha-icon{--mdc-icon-size:calc(16*var(--u))}
.pl.hl{color:var(--blue);background:color-mix(in srgb,var(--blue) 16%,transparent)}
/* climate: the big tile */
.cl{display:flex;flex-direction:column;padding:calc(13*var(--u)) calc(16*var(--u));border-radius:calc(16*var(--u));--tc:var(--fg)}
.th{display:flex;align-items:center;gap:calc(7*var(--u));min-width:0;color:var(--fg2);font-weight:600}
.th b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cl .th{font-size:calc(13.5*var(--u))} .cl .th ha-icon{--mdc-icon-size:calc(20*var(--u));color:var(--tc)}
.tt{display:flex;align-items:flex-end;gap:calc(18*var(--u));margin-top:calc(2*var(--u))}
.tt small{display:block;font-size:calc(11*var(--u));color:var(--fg2)}
.tt .big{display:block;font-size:calc(60*var(--u));font-weight:700;line-height:1.05;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.tt .to span{display:block;font-size:calc(31*var(--u));font-weight:700;line-height:1.15;color:var(--fg2)}
.cs{margin-top:auto;padding-top:calc(4*var(--u));font-size:calc(13*var(--u));color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cx{display:flex;align-items:center;gap:calc(5*var(--u));font-size:calc(13*var(--u));line-height:1.35;white-space:nowrap;overflow:hidden}
.cx span{overflow:hidden;text-overflow:ellipsis} .cx ha-icon{--mdc-icon-size:calc(15*var(--u));flex:none}
.cx.dim{color:var(--fg2)} .cx.hl{color:var(--blue)}
.cl.heat{--tc:var(--red);background:color-mix(in srgb,var(--red) 15%,transparent);border-color:color-mix(in srgb,var(--red) 35%,transparent)}
.cl.cool,.cl.on{--tc:var(--blue);background:color-mix(in srgb,var(--blue) 15%,transparent);border-color:color-mix(in srgb,var(--blue) 35%,transparent)}
/* climate: seats, wheel and defrost as symbols in the tile (the colour says it: grey off, red heating, blue ventilating) */
.tt .chs{margin-left:auto;align-self:center;display:grid;grid-template-columns:repeat(var(--cc,2),calc(38*var(--u)));gap:calc(6*var(--u))}
.ch{position:relative;display:grid;place-items:center;height:calc(38*var(--u));border-radius:calc(10*var(--u));color:var(--fg2);background:color-mix(in srgb,var(--fg) 7%,transparent)}
.ch ha-icon{--mdc-icon-size:calc(21*var(--u))}
.ch.heat{color:var(--red);background:color-mix(in srgb,var(--red) 22%,transparent)}
.ch.cool{color:var(--blue);background:color-mix(in srgb,var(--blue) 22%,transparent)}
.ch em{position:absolute;right:calc(3*var(--u));top:calc(2*var(--u));font-style:normal;font-size:calc(8.5*var(--u));font-weight:800;line-height:1;color:inherit;opacity:.85}
/* overheat protection and sentry mode: they run on their own while parked and draw power, so each is a tile that lights up */
.gds{display:grid;gap:calc(10*var(--u))}
/* last known state (no data from the car right now): the car's own values a little paler */
.root.lk .isum,.root.lk .cl,.root.lk .gds{opacity:.72;filter:saturate(.6)}
.tile{display:flex;flex-direction:column;justify-content:center;gap:calc(4*var(--u));min-width:0;padding:calc(10*var(--u)) calc(14*var(--u));border-radius:calc(14*var(--u));--tc:var(--fg2)}
.tile .th{font-size:calc(12.5*var(--u))} .tile .th ha-icon{--mdc-icon-size:calc(19*var(--u));flex:none;color:var(--tc)}
.tile small{font-size:calc(15*var(--u));font-weight:600;color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.warn{--tc:var(--orange);background:color-mix(in srgb,var(--orange) 15%,transparent);border-color:color-mix(in srgb,var(--orange) 38%,transparent)}
.tile.cool{--tc:var(--blue);background:color-mix(in srgb,var(--blue) 15%,transparent);border-color:color-mix(in srgb,var(--blue) 38%,transparent)}
.tile.alarm{--tc:var(--red);background:color-mix(in srgb,var(--red) 15%,transparent);border-color:color-mix(in srgb,var(--red) 38%,transparent)}
.tile.warn small,.tile.cool small,.tile.alarm small{color:var(--tc)}
/* charging and driving: a card each, the figures big */
.card{display:flex;flex-direction:column;padding:calc(13*var(--u)) calc(17*var(--u));border-radius:calc(16*var(--u))}
.card .hd{display:flex;align-items:center;gap:calc(6*var(--u));min-width:0;font-size:calc(10*var(--u));font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--fg2)}
.card .hd ha-icon{--mdc-icon-size:calc(14*var(--u));flex:none}
.card .hd em{margin-left:auto;font-style:normal;font-weight:500;letter-spacing:0;text-transform:none;font-size:calc(11*var(--u));white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.card.chg{background:color-mix(in srgb,var(--green) 13%,transparent);border-color:color-mix(in srgb,var(--green) 32%,transparent)}
.card.chg .hd{color:var(--green)}
.kps{display:flex;align-items:flex-end;gap:calc(20*var(--u));margin-top:calc(6*var(--u));min-width:0}
.kpi{min-width:0}
.kpi .n{display:block;font-size:calc(21*var(--u));font-weight:700;line-height:1.2;white-space:nowrap;font-variant-numeric:tabular-nums}
.kpi .n u{text-decoration:none;font-size:.58em;font-weight:600;color:var(--fg2);margin-left:.2em}
.kpi.big .n{font-size:calc(37*var(--u));letter-spacing:-.02em;line-height:1.12}
.kpi.big .n u{font-size:.46em;letter-spacing:0}
.kpi small{display:block;font-size:calc(11*var(--u));color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kpi.dim .n{color:var(--fg2)} .kpi.ok .n{color:var(--green)} .kpi.warn .n{color:var(--orange)}
.root.light .kpi.ok .n{color:#1d8a3e} .root.light .kpi.warn .n{color:#b25400}
.bar{position:relative;height:calc(10*var(--u));border-radius:99px;background:var(--fg3);margin-top:auto}
.kps{margin-bottom:calc(12*var(--u))}
.bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--fg)}
.bar.chg i{background:var(--green)}
.bar b{position:absolute;top:calc(-4*var(--u));bottom:calc(-4*var(--u));width:3px;margin-left:-3px;border-radius:2px;background:var(--fg)}
.ft{display:flex;justify-content:space-between;gap:calc(10*var(--u));margin-top:calc(7*var(--u));font-size:calc(11*var(--u));color:var(--fg2);min-width:0}
.ft>span{display:inline-flex;align-items:center;gap:calc(4*var(--u));min-width:0;white-space:nowrap}
.ft>span>span{overflow:hidden;text-overflow:ellipsis}
.ft ha-icon{--mdc-icon-size:calc(13*var(--u));flex:none}
.ft .dim{opacity:.6} .ft .hl{color:var(--blue)} .ft .warn{color:var(--orange)}
.scale{position:relative;height:calc(10*var(--u));border-radius:99px;margin-top:auto;background:linear-gradient(90deg,var(--green) 0 var(--g),var(--gray) var(--g) var(--n),var(--orange) var(--n) 100%)}
.scale b.avg{position:absolute;top:calc(-4*var(--u));bottom:calc(-4*var(--u));width:2px;margin-left:-1px;border-radius:1px;background:var(--fg);opacity:.85}   /* the average of the last days */
.scale b.avg span{position:absolute;bottom:calc(100% + 3*var(--u));left:0;transform:translateX(-50%);font-size:calc(10.5*var(--u));font-weight:600;line-height:1;white-space:nowrap;color:var(--fg2)}
.scale b.avg.l span{transform:translateX(-4px)} .scale b.avg.r span{transform:translateX(calc(-100% + 4px))}
.scale i{position:absolute;top:calc(-6*var(--u));width:calc(5*var(--u));height:calc(22*var(--u));margin-left:calc(-2.5*var(--u));border-radius:3px;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.45)}
.scl{display:flex;margin-top:calc(6*var(--u));font-size:calc(11*var(--u));color:var(--fg2)}
.scl span{text-align:center;white-space:nowrap} .scl span:last-child{flex:1}
/* the car's state: lines under the header */
.vls{display:flex;flex-direction:column;gap:6px}
.vls:empty{display:none}
.vl b{color:var(--fg);font-weight:600}
.vl .up,.vl .up a{color:var(--blue)} .root.light .vl .up,.root.light .vl .up a{color:#0060df}
.vl .warn{color:var(--orange)}
.vl.nav ha-icon{color:var(--blue)}
.vl .rf{pointer-events:auto;flex:none;display:inline-grid;place-items:center;width:30px;height:30px;margin:-6px 0 -6px 2px;padding:0;border:0;border-radius:50%;background:none;color:var(--fg2);cursor:pointer;-webkit-tap-highlight-color:transparent}
.vl .rf ha-icon{--mdc-icon-size:17px;color:inherit}
.vl .rf:hover,.vl .rf:focus-visible{background:color-mix(in srgb,var(--fg) 10%,transparent);outline:none}
.vl .rf.spin{color:var(--blue)} .vl .rf.spin ha-icon{animation:gft-spin .9s linear infinite}
@keyframes gft-spin{to{transform:rotate(360deg)}}
.vl a.vlink{pointer-events:auto;color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--fg3)}
/* tablet: over the stage; the shield top right, the tiles along the bottom, nothing scrolls */
.root.dash .info{position:absolute;inset:0;z-index:2;pointer-events:none;padding:calc(22*var(--u)) calc(24*var(--u)) calc(4*var(--u));gap:calc(10*var(--u));
  grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto auto;grid-template-areas:". sec sec" ". . ." "clim chg drv" "cr cr cr"}
.root.dash .isec-security{grid-area:sec;justify-self:end;width:min(calc(440*var(--u)),100%)}
.root.dash .isec-climate{grid-area:clim;display:flex;gap:calc(10*var(--u));height:calc(170*var(--u))}
.root.dash .isec-charging{grid-area:chg;min-width:0} .root.dash .isec-drive{grid-area:drv;min-width:0}
.root.dash .card{height:calc(170*var(--u))}
.root.dash .cl{flex:1 1 auto}
.root.dash .gds{flex:none;width:calc(165*var(--u));grid-auto-rows:minmax(0,1fr)}
.root.dash .mapcard{display:none}
.root.dash .info .credit{grid-area:cr;margin:0;text-align:center;font-size:max(9px,calc(9*var(--u)));line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.root.dash .info a,.root.dash .info .credit{pointer-events:auto}
/* phone: the stage on top, the tiles under it, the page scrolls */
.root.stack{height:auto;min-height:0;grid-template-rows:auto auto}
.root.stack .stage{height:var(--gft-h,clamp(380px,58vh,620px))}
.root.stack .info{grid-row:2;grid-template-columns:minmax(0,1fr);gap:10px;padding:10px 12px 14px;align-content:start}
.root.stack .isec-climate{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.root.stack .gds{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
.root.stack .tile{min-height:66px}
.root.stack .card{min-height:150px}
.root.stack .kps{justify-content:space-between}
.root.stack .card:has(.scale b.avg) .kps{margin-bottom:calc(22*var(--u))}   /* room for the average's value above the scale */
.root.stack .kpi:not(.big){text-align:right}
.root.stack .mapcard{height:220px;border-radius:18px;overflow:hidden}
.root.stack .info .credit{margin:2px 0 0;font-size:10px;line-height:14px;text-align:center}
/* ---------- mini-map: a faint schematic of where the car is, behind the 3D canvas ---------- */
.mmap{position:absolute;pointer-events:none;opacity:0;transition:opacity 1.2s var(--ease)}.mmap.on{opacity:1}
.mosm{position:absolute;font-size:calc(9px*var(--ui,1));line-height:1;letter-spacing:.2px;color:var(--fg3);white-space:nowrap}
.mdot{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--blue);pointer-events:none;opacity:0;transition:opacity 1.2s var(--ease);transform:scale(var(--ui,1));
  box-shadow:0 0 0 2.5px #fff,0 0 0 9px color-mix(in srgb,var(--blue) 24%,transparent),0 2px 6px rgba(0,0,0,.35)}
.mdot.on{opacity:1}
.mdest{position:absolute;width:15px;height:15px;margin:-7.5px 0 0 -7.5px;border-radius:50%;box-sizing:border-box;border:4px solid var(--blue);background:#fff;pointer-events:none;opacity:0;transition:opacity 1.2s var(--ease);transform:scale(var(--ui,1));
  box-shadow:0 2px 6px rgba(0,0,0,.35)}
.mdest.on{opacity:1}
.maddr{position:absolute;pointer-events:none;opacity:0;transition:opacity 1.2s var(--ease);font-size:calc(12.5px*var(--ui,1));font-weight:600;line-height:calc(16px*var(--ui,1));color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  text-shadow:0 0 6px var(--edge),0 0 2px var(--edge)}
.maddr.on{opacity:.92}
.maddr{display:flex;flex-direction:column}
.maddr span{overflow:hidden;text-overflow:ellipsis}
.maddr .mnav{color:var(--blue);font-weight:700}
.root.light .maddr .mnav{color:#0060df}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
