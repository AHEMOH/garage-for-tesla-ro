var Kh=`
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

/* rodap\xE9 do palco */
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

/* tema claro com cor forte: palco com texto claro, etiquetas e bot\xF5es continuam claros */
.stage.vivid{--fg:#fff;--fg2:rgba(255,255,255,.78);--fg3:rgba(255,255,255,.45);--chip:rgba(255,255,255,.88);--chip-b:rgba(0,0,0,.04)}
.stage.vivid .tag .pill,.stage.vivid .sc .c{color:#000}
.stage.vivid .tag .pill small{color:rgba(60,60,67,.65)}
.stage.vivid .sc.on .c{color:#fff}
.stage.vivid .alert{background:rgba(255,255,255,.9);color:#b25400}
.stage.vivid .alert.info{color:#0060df}
.root.light .stage.vivid .tyres .tv span.w{color:#ffd60a}

/* ---------- menu (\xE0 direita) ---------- */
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
/* cada controlo \xE9 um "comprimido" de vidro; sem quadrados coloridos */
.grp{display:flex;flex-direction:column;gap:6px}
.row{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:54px;padding:8px 12px 8px 56px;border-radius:18px;background:var(--tile);border:1px solid var(--tile-b);transition:background .25s}
.row.on{background:var(--tile-on)}
.row .ic{position:absolute;left:10px;top:9px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--fg2);background:var(--tile);transition:color .25s,background .25s}
.row.on .ic{color:#fff;background:var(--blue)}
/* tema claro: c\xEDrculo cinzento vis\xEDvel sobre o vidro branco */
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
/* bancos com ventila\xE7\xE3o: o \xEDcone \xE9 um bot\xE3o (Aquecer/Ventilar), com setinhas no canto */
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

/* confirma\xE7\xE3o: cart\xE3o flutuante por cima dos atalhos */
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

/* ecr\xE3s estreitos: menu por baixo */
.root.narrow{--menu-w:0px;grid-template-columns:1fr;grid-template-rows:1fr;height:var(--gft-h,var(--gft-fit,calc(100dvh - var(--header-height,56px))));min-height:480px}
.root.narrow .stage{height:auto}
/* telem\xF3vel: o menu passa a uma folha que sobe de baixo, aberta pelo bot\xE3o "Controlos" */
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
`;var gt={battery:{d:"sensor",kind:"info",tk:["charge_state_usable_battery_level","charge_state_battery_level"],re:/(_battery(_level)?|usable_battery_level|nivel_da_bateria)$/,tm:["usable_battery_level","battery_level"]},range:{d:"sensor",kind:"info",tk:["charge_state_battery_range","charge_state_est_battery_range"],re:/(_range|battery_range|autonomia_da_bateria)$/,tm:["rated_battery_range","rated_battery_range_km","est_battery_range","est_battery_range_km"]},charging:{d:"sensor",kind:"info",tk:["charge_state_charging_state"],re:/(charging_state|_charging|a_carregar)$/,tm:["charging_state"]},charge_power:{d:"sensor",kind:"info",tk:["charge_state_charger_power"],re:/(charger_power|charging_power|potencia_do_carregador)$/,tm:["charger_power"]},charge_rate:{d:"sensor",kind:"info",tk:["charge_state_charge_rate"],re:/(charge_rate|charging_rate|taxa_de_carregamento)$/},time_to_full:{d:"sensor",kind:"info",tk:["charge_state_minutes_to_full_charge"],re:/(minutes_to_full|time_to_full|time_charge_complete|tempo_ate_a_carga_completa)/,tm:["time_to_full_charge"]},energy_added:{d:"sensor",kind:"info",tk:["charge_state_charge_energy_added"],re:/(energy_added|energia_de_carga_adicionada)$/,tm:["charge_energy_added"]},cable:{d:"binary_sensor",kind:"info",tk:["charge_state_conn_charge_cable"],re:/(charge_cable|charger|cabo_de_carregamento)$/,tm:["plugged_in"]},fast_charger:{d:"binary_sensor",kind:"info",tk:["fast_charger_present"]},charger_type:{d:"sensor",kind:"info",tk:["charge_state_fast_charger_type"]},charger_current:{d:"sensor",kind:"info",tk:["charge_state_charger_actual_current"],re:/(charger_actual_current|corrente_do_carregador)$/,tm:["charger_actual_current"]},odometer:{d:"sensor",kind:"info",tk:["vehicle_state_odometer"],re:/(odometer|odometro)$/,tm:["odometer"]},inside_temp:{d:"sensor",kind:"info",tk:["climate_state_inside_temp"],re:/(temperature_inside|inside_temp|temperatura_interior)$/,tm:["inside_temp"]},outside_temp:{d:"sensor",kind:"info",tk:["climate_state_outside_temp"],re:/(temperature_outside|outside_temp|temperatura_exterior)$/,tm:["outside_temp"]},tpms_fl:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_fl"],re:/(tpms_front_left|tpms_pressure_fl|pneu_dianteiro_esquerdo)$/,tm:["tpms_pressure_fl"]},tpms_fr:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_fr"],re:/(tpms_front_right|tpms_pressure_fr|pneu_dianteiro_direito)$/,tm:["tpms_pressure_fr"]},tpms_rl:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_rl"],re:/(tpms_rear_left|tpms_pressure_rl|pneu_traseiro_esquerdo)$/,tm:["tpms_pressure_rl"]},tpms_rr:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_rr"],re:/(tpms_rear_right|tpms_pressure_rr|pneu_traseiro_direito)$/,tm:["tpms_pressure_rr"]},tpms_warn_fl:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_fl"],tm:["tpms_soft_warning_fl"]},tpms_warn_fr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_fr"],tm:["tpms_soft_warning_fr"]},tpms_warn_rl:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_rl"],tm:["tpms_soft_warning_rl"]},tpms_warn_rr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_rr"],tm:["tpms_soft_warning_rr"]},shift:{d:"sensor",kind:"info",tk:["drive_state_shift_state"],re:/(shift_state|estado_da_caixa)$/,tm:["shift_state"]},speed:{d:"sensor",kind:"info",tk:["drive_state_speed"],re:/(_speed|velocidade)$/,tm:["speed"]},location:{d:"device_tracker",kind:"info",tk:["location"],re:/(location|localizacao)$/,not:/(route|rota|origin|destination)/,tm:["location"]},online:{d:"binary_sensor",kind:"info",tk:["state"],re:/(_online|_status|_estado)$/},update:{d:"update",kind:"info",tk:["update","vehicle_state_software_update_status"],re:/(software_update|_update|atualizacao)$/,tm:["update"]},door_df:{d:"binary_sensor",kind:"info",tk:["vehicle_state_df"],tm:["driver_front_door_open"]},door_dr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_dr"],tm:["driver_rear_door_open"]},door_pf:{d:"binary_sensor",kind:"info",tk:["vehicle_state_pf"],tm:["passenger_front_door_open"]},door_pr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_pr"],tm:["passenger_rear_door_open"]},win_fd:{d:"binary_sensor",kind:"info",tk:["vehicle_state_fd_window"]},win_fp:{d:"binary_sensor",kind:"info",tk:["vehicle_state_fp_window"]},win_rd:{d:"binary_sensor",kind:"info",tk:["vehicle_state_rd_window"]},win_rp:{d:"binary_sensor",kind:"info",tk:["vehicle_state_rp_window"]},user_present:{d:"binary_sensor",kind:"info",tk:["vehicle_state_is_user_present"]},cable_lock:{d:"lock",kind:"info",tk:["charge_state_charge_port_latch"]},sched_charge:{d:"binary_sensor",kind:"info",tk:["charge_state_scheduled_charging_pending"]},charger_voltage:{d:"sensor",kind:"info",tk:["charge_state_charger_voltage"]},temp_set:{d:"sensor",kind:"info",tk:["climate_state_driver_temp_setting"]},cop:{d:"climate",kind:"info",tk:["climate_state_cabin_overheat_protection"]},cop_active:{d:"binary_sensor",kind:"info",tk:["climate_state_cabin_overheat_protection_actively_cooling"]},precond:{d:"binary_sensor",kind:"info",tk:["climate_state_is_preconditioning"]},batt_heater:{d:"binary_sensor",kind:"info",tk:["charge_state_battery_heater_on"]},auto_seat_l:{d:"switch",kind:"info",tk:["climate_state_auto_seat_climate_left"]},auto_seat_r:{d:"switch",kind:"info",tk:["climate_state_auto_seat_climate_right"]},auto_wheel:{d:"switch",kind:"info",tk:["climate_state_auto_steering_wheel_heat"]},trip_dist:{d:"sensor",kind:"info",tk:["trip_distance"]},trip_min:{d:"sensor",kind:"info",tk:["trip_duration"]},dest:{d:"device_tracker",kind:"info",tk:["route","destination"]},eta:{d:"sensor",kind:"info",tk:["drive_state_active_route_minutes_to_arrival","eta"]},dist_left:{d:"sensor",kind:"info",tk:["drive_state_active_route_miles_to_arrival","distance_remaining"]},dest_name:{d:"sensor",kind:"info",tk:["drive_state_active_route_destination","destination"]},arrival_batt:{d:"sensor",kind:"info",tk:["drive_state_active_route_energy_at_arrival","arrival_battery"]},traffic:{d:"sensor",kind:"info",tk:["drive_state_active_route_traffic_minutes_delay","traffic_delay"]},ro_state:{d:"sensor",kind:"info",tm:["state"]},ro_locked:{d:"binary_sensor",kind:"info",tm:["locked"]},ro_sentry:{d:"binary_sensor",kind:"info",tm:["sentry_mode"]},ro_climate:{d:"binary_sensor",kind:"info",tm:["is_climate_on"]},ro_frunk:{d:"binary_sensor",kind:"info",tm:["frunk_open"]},ro_trunk:{d:"binary_sensor",kind:"info",tm:["trunk_open"]},ro_port:{d:"binary_sensor",kind:"info",tm:["charge_port_door_open"]},ro_limit:{d:"sensor",kind:"info",tm:["charge_limit_soc"]},lock:{d:"lock",kind:"action",tk:["vehicle_state_locked"],re:/(_doors|_lock|fechadura)$/,not:/(charge|cabo|cable|latch)/,icon:"mdi:lock",iconOff:"mdi:lock-open-variant",confirmOff:!0,sec:"security"},sentry:{d:"switch",kind:"action",tk:["vehicle_state_sentry_mode"],re:/(sentry_mode|modo_sentinela)$/,icon:"mdi:shield-car",sec:"security"},valet:{d:"switch",kind:"action",tk:["vehicle_state_valet_mode"],re:/(valet_mode|modo_valet)$/,icon:"mdi:car-key",confirm:!0,sec:"security"},climate:{d:"climate",kind:"action",tk:["primary","driver_temp"],re:/(hvac_climate_system|climatizacao|_climate)$/,not:/(overheat|sobreaquecimento)/,icon:"mdi:fan",sec:"climate"},defrost:{d:"switch",kind:"action",tk:["climate_state_defrost_mode"],re:/(defrost|descongelacao)/,icon:"mdi:car-defrost-front",sec:"climate"},steering_heat:{d:"switch",kind:"action",tk:["climate_state_steering_wheel_heater"],re:/(heated_steering|steering_wheel_heater|aquecedor_do_volante)$/,icon:"mdi:steering",sec:"climate"},steering_level:{d:"select",kind:"action",tk:["climate_state_steering_wheel_heat_level"],re:/(heated_steering_wheel)$/,icon:"mdi:steering",sec:"climate"},seat_fl:{d:"select",kind:"action",tk:["climate_state_seat_heater_left"],re:/(heated_seat_left|seat_heater_left|aquecedor_do_assento_esquerdo)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_fr:{d:"select",kind:"action",tk:["climate_state_seat_heater_right"],re:/(heated_seat_right|seat_heater_right|aquecedor_do_assento_direito)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_rl:{d:"select",kind:"action",tk:["climate_state_seat_heater_rear_left"],re:/(heated_seat_rear_left|seat_heater_rear_left|assento_traseiro_da_esquerda)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_rr:{d:"select",kind:"action",tk:["climate_state_seat_heater_rear_right"],re:/(heated_seat_rear_right|seat_heater_rear_right|assento_traseiro_da_direita)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_fl_cool:{d:"select",kind:"info",tk:["climate_state_seat_fan_front_left"]},seat_fr_cool:{d:"select",kind:"info",tk:["climate_state_seat_fan_front_right"]},charge:{d:"switch",kind:"action",tk:["charge_state_charging_state","charge_state_charge_enable_request"],re:/(_charger|_charge|_carregar)$/,icon:"mdi:ev-station",sec:"charging"},charge_port:{d:"cover",kind:"action",tk:["charge_state_charge_port_door_open"],re:/(charger_door|charge_port|porta_de_carregamento)/,icon:"mdi:ev-plug-type2",sec:"charging"},charge_limit:{d:"number",kind:"action",tk:["charge_state_charge_limit_soc"],re:/(charge_limit|limite_de_carga)$/,icon:"mdi:battery-charging-80",sec:"charging"},charge_amps:{d:"number",kind:"action",tk:["charge_state_charge_current_request"],re:/(charging_amps|charge_current|corrente_de_carga)$/,icon:"mdi:current-ac",sec:"charging"},frunk:{d:"cover",kind:"action",tk:["vehicle_state_ft"],re:/(frunk|bagageira_dianteira)$/,icon:"mdi:car-select",confirm:!0,sec:"access"},trunk:{d:"cover",kind:"action",tk:["vehicle_state_rt"],re:/(_trunk|_bagageira)$/,icon:"mdi:car-back",confirm:!0,sec:"access"},windows:{d:"cover",kind:"action",tk:["windows"],re:/(windows|janelas_de_ventilacao)$/,icon:"mdi:car-door",sec:"access"},flash:{d:"button",kind:"action",tk:["flash_lights"],re:/(flash_lights|piscar_as_luzes)$/,icon:"mdi:car-light-high",sec:"actions"},honk:{d:"button",kind:"action",tk:["honk"],re:/(_horn|_honk|buzina)$/,icon:"mdi:bullhorn",sec:"actions"},wake:{d:"button",kind:"action",tk:["wake"],re:/(wake_up|_wake|acordar)$/,icon:"mdi:sleep-off",sec:"actions"},homelink:{d:"button",kind:"action",tk:["trigger_homelink","homelink"],re:/(homelink)$/,icon:"mdi:garage-variant",sec:"actions"},boombox:{d:"button",kind:"action",tk:["boombox"],re:/(boombox|reproduzir_peido)$/,icon:"mdi:volume-high",sec:"actions"},keyless:{d:"button",kind:"action",tk:["enable_keyless_driving"],re:/(keyless|conducao_sem_chave|remote_start)/,icon:"mdi:key-wireless",confirm:!0,sec:"actions"}},Qh=["security","climate","charging","access","actions"],zs=["climate","flash","honk","windows","sentry"],gi=["lock","frunk","trunk","charge_port"],Or=["boombox","keyless","steering_level"],Rv=Object.keys(gt).filter(s=>gt[s].kind==="action"),If={door_f:{hinge:[.705,.055],angle:58,pick:[["Paint",[.42,.73,.15,.7,.04,.14]],["Glass",[.42,.67,.63,.97,.11,.21]],["black_base",[.42,.67,.61,.97,.11,.22]],["black_reflection",[.45,.53,.57,.63,.05,.1]],["black_reflection",[.42,.72,.62,.72,-.02,.16]],["mirror",[.6,.66,.64,.76,-.02,.1]],["Paint",[.6,.69,.65,.77,-.02,.11]],["black_base",[.6,.66,.64,.77,-.02,.11]],["black_base",[.2,.74,.14,.74,.09,.22],{x:[.452,1]}]]},door_r:{hinge:[.455,.055],angle:58,pick:[["Paint",[.21,.48,.17,.75,.03,.17]],["Glass",[.14,.45,.67,.97,.11,.23],{x:[.255,1]}],["black_base",[.23,.44,.67,.97,.11,.23]],["black_reflection",[.24,.32,.6,.67,.06,.11]],["black_reflection",[.22,.46,.66,.76,.09,.19]],["black_base",[.2,.74,.14,.74,.09,.22],{x:[0,.452]}]]},hood:{hinge:[.735,.685],angle:40,dir:1,pick:[["Paint",[.71,1,.45,.71,.15,.85]]],tub:[.765,.625,.955,.465,.25,.75]},gate:{hinge:[.215,.945],angle:62,dir:-1,hide:[["black_base",[.02,.28,.7,.77,.15,.85]]],pick:[["Paint",[-.01,.06,.37,.64,.19,.81]],["Paint",[-.01,.12,.66,.8,.13,.87]],["Paint",[.05,.25,.74,.93,.18,.28]],["Glass",[.02,.24,.75,.95,.22,.78]],["black_base",[.03,.25,.75,.94,.22,.78]],["black_base",[.01,.1,.6,.69,.13,.87]],["black_base",[-.01,.1,.57,.71,.1,.9],{z:[.21,.79]}],["GlassLamp",[-.01,.1,.57,.71,.1,.9],{z:[.21,.79]}],["TailLight",[.03,.09,.61,.69,.11,.89],{z:[.21,.79]}],["chrome",[.02,.07,.62,.66,.3,.7]],["chrome",[-.01,.05,.46,.51,.6,.8]]]}},$h={trimName:null,regions:{door:[.22,.45,.72],frunkX:.72,trunkX:.17,doorMin:150,hoodY:.5},steer:{mat:"black_base"},seatSplit:.41,wcPortMat:"GlassLamp",parts:If},Zh={title:"2025 Tesla Model Y",author:"BloxBloger",url:"https://sketchfab.com/3d-models/2025-tesla-model-y-619601e7800d418da5922c4fa7833f74",license:"CC BY-NC 4.0",licenseUrl:"https://creativecommons.org/licenses/by-nc/4.0/",nc:!0,changed:!0},_i={model3_highland:{name:"Model 3 (2024+)",file:"garage-for-tesla-model3-highland.glb",paint:"Paint",length:4.72,colors:["pearl_white","stealth_grey","quicksilver","diamond_black","solid_black","ultra_red","deep_blue","marine_blue"],credit:{title:"2024 Tesla Model 3",author:"RBLXSupercars",url:"https://sketchfab.com/3d-models/2024-tesla-model-3-fd22be415215453693d67e33aa7812d0",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}},model3_classic:{name:"Model 3 (2017\u20132023)",file:"garage-for-tesla-model3-classic.glb",paint:"Paint",length:4.694,colors:["pearl_white","midnight_silver","silver_metallic","solid_black","deep_blue","red_multicoat"],scene:{trimName:null,regions:{door:[.21,.46,.72],frunkX:.72,trunkX:.17,doorSplit:"mesh"},steer:{mat:"GlossyInterior"},wcPort:[0,.035]},credit:{title:"Tesla M3 model",author:"wintrez",url:"https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}},modely_juniper:{name:"Model Y (2025+)",file:"garage-for-tesla-modely-juniper.glb",paint:"Paint",length:4.797,colors:["pearl_white","stealth_grey","quicksilver","diamond_black","solid_black","ultra_red","glacier_blue","deep_blue","marine_blue","frost_blue","coastal_blue"],scene:$h,credit:Zh},modely_standard:{name:"Model Y Standard (2026)",file:"garage-for-tesla-modely-juniper.glb",paint:"Paint",length:4.797,colors:["pearl_white","stealth_grey","diamond_black"],scene:{...$h,trim:"standard"},credit:Zh},modely_classic:{name:"Model Y (2020\u20132024)",file:"garage-for-tesla-modely-classic.glb",paint:"Paint",length:4.751,colors:["pearl_white","midnight_silver","stealth_grey","quicksilver","solid_black","deep_blue","red_multicoat","ultra_red","midnight_cherry"],scene:{trimName:null,regions:{door:[.22,.45,.72],frunkX:.72,trunkX:.17,doorMin:150,hoodY:.5,frunkBox:[.76,.97,.58,1,.15,.85]},steer:{mat:"interior"},seatSplit:.41},credit:{title:"Tesla Model Y 2021",author:"763468712",url:"https://sketchfab.com/3d-models/tesla-model-y-2021-c0a86cac582d4b33aba0fb1b1912d970",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}}},eu="model3_highland",Vi={pearl_white:{hex:"#eceef0",m:.08,r:.22,light:!0},stealth_grey:{hex:"#43464b",m:.45,r:.25},quicksilver:{hex:"#9da1a6",m:.7,r:.2,light:!0},diamond_black:{hex:"#18191c",m:.55,r:.18},solid_black:{hex:"#111214",m:.15,r:.16},ultra_red:{hex:"#a3121c",m:.35,r:.2,vivid:!0},red_multicoat:{hex:"#8c0f17",m:.35,r:.2,vivid:!0},midnight_silver:{hex:"#50545a",m:.6,r:.22},midnight_cherry:{hex:"#4a0c16",m:.55,r:.2,vivid:!0},silver_metallic:{hex:"#b1b5b9",m:.75,r:.2,light:!0},glacier_blue:{hex:"#aebfcb",m:.25,r:.24,light:!0},frost_blue:{hex:"#8fa8bd",m:.6,r:.2,light:!0},coastal_blue:{hex:"#2f5f9a",m:.55,r:.22,vivid:!0},deep_blue:{hex:"#1f3b6c",m:.55,r:.22,vivid:!0},marine_blue:{hex:"#2b507c",m:.5,r:.22,vivid:!0}},Jh=s=>String(s||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),ko=(s,e)=>Object.values(s&&s.entities||{}).filter(t=>t.device_id===e);function bi(s,e){let t=ko(s,e);return t.some(n=>n.platform==="mqtt")&&t.some(n=>/_(since|healthy|display_name|usable_battery_level)(_\d+)?$/.test(n.entity_id))}var Lf={tessie:"Tessie",teslemetry:"Teslemetry",tesla_fleet:"Tesla Fleet",tesla_custom:"Tesla Custom",mqtt:"MQTT"};function Fr(s,e){if(!e)return"";if(bi(s,e))return"TeslaMate";let t=ko(s,e).map(n=>n.platform).find(Boolean);return t?Lf[t]||t:""}function Gi(s,e){let t={};if(!s||!s.entities||!e)return t;let n=ko(s,e);if(bi(s,e)){let i=s.devices&&s.devices[e],r=[...new Set(["tesla",Jh(i&&i.name_by_user),Jh(i&&i.name)].filter(Boolean))];for(let[a,o]of Object.entries(gt)){if(!o.tm)continue;let c=n.filter(l=>l.entity_id.split(".")[0]===o.d);for(let l of o.tm){let h=new RegExp(`^(${r.join("|")})_${l}(_\\d+)?$`),u=c.find(d=>h.test(d.entity_id.split(".")[1]));if(u){t[a]=u.entity_id;break}}}return t}for(let[i,r]of Object.entries(gt)){if(!r.tk&&!r.re)continue;let a=n.filter(c=>c.entity_id.split(".")[0]===r.d),o=null;if(r.tk){for(let c of r.tk)if(o=a.find(l=>l.translation_key===c),o)break}!o&&r.re&&(o=a.find(c=>{let l=c.entity_id.split(".")[1];return r.re.test(l)&&!(r.not&&r.not.test(l))})),o&&(t[i]=o.entity_id)}return t}function xi(s){if(!s||!s.devices)return null;let e=Object.values(s.devices).filter(r=>/tesla/i.test(r.manufacturer||"")&&!/wall|powerwall|gateway|energy|connector/i.test(r.model||"")),t=Object.values(s.entities||{}),n=r=>t.some(a=>a.device_id===r.id&&(a.entity_id.startsWith("lock.")||a.entity_id.startsWith("climate."))),i=e.find(n)||e.find(r=>bi(s,r.id))||null;return i?i.id:null}var Io={en:{sc_climate:"Climate",sc_windows:"Windows",sec_security:"Security",sec_climate:"Climate",sec_charging:"Charging",sec_access:"Doors & windows",sec_actions:"Quick actions",lock:"Doors",sentry:"Sentry Mode",valet:"Valet Mode",climate:"Climate",defrost:"Defrost",steering_heat:"Heated steering wheel",steering_level:"Steering wheel heat",seat_fl:"Driver seat",seat_fr:"Passenger seat",seat_rl:"Rear left seat",seat_rr:"Rear right seat",charge:"Charging",charge_port:"Charge port",charge_limit:"Charge limit",charge_amps:"Charge current",frunk:"Frunk",trunk:"Trunk",windows:"Vent windows",flash:"Flash",honk:"Honk",wake:"Wake up",homelink:"HomeLink",boombox:"Boombox",keyless:"Keyless driving",locked:"Locked",unlocked:"Unlocked",on:"On",off:"Off",open:"Open",closed:"Closed",vented:"Vented",s_open:"Open",s_close:"Close",s_vent:"Vent",s_unlock:"Unlock",s_lock:"Lock",press:"Run",parked:"Parked",driving:"Driving",charging_s:"Charging",plugged:"Plugged in",complete:"Charge complete",asleep:"Asleep",offline:"Offline",home:"Home",away:"Away",until:"until",left:"left",inside:"Inside",outside:"Outside",odometer:"Odometer",tyres:"Tyres",confirm:"Confirm",cancel:"Cancel",close:"Close",confirm_q:"Are you sure?",m_lock:"Anyone next to the car will be able to open it.",m_frunk:"The frunk has to be closed by hand.",m_trunk:"",v_unlock:"Unlock",v_open:"Open",v_ok:"Confirm",v_enable:"Enable",c_lock:"Unlock the car?",c_frunk:"Open the frunk?",c_trunk:"Open the trunk?",c_valet:"Change Valet Mode?",c_keyless:"Enable keyless driving?",door_open:"door open",doors_open:"doors open",update:"Software update available",no_car:"No Tesla found. Pick your car in the card settings.",model_credit:"3D model",failed:"Command failed",hand_trunk:"The trunk has to be closed by hand.",seat_heat:"Heat",seat_cool:"Ventilate",seat_mode:"Heat or ventilate",done_ok:"Done",temp:"Temperature",s_off:"Off",s_low:"Low",s_med:"Medium",s_high:"High",amps:"A",ed_device:"Car",ed_car_model:"3D model",ed_interior:"Interior",int_white:"White",int_black:"Black",ed_name:"Name (optional)",ed_color:"Paint colour",ed_theme:"Theme",ed_shortcuts:"Shortcuts (bottom row)",ed_menu:"Controls in the menu",ed_teslamate:"TeslaMate data (optional)",ed_teslamate_help:"Battery, charging, doors and tyres come from TeslaMate, which updates more often. The buttons still use the car above.",ed_auto_car:"Found automatically",ed_readonly:"read only, no buttons",ed_charger:"Charger next to the car",wc_plugged:"Only while plugged in",wc_always:"Always",wc_off:"Never",ed_charger_help:'Wall Connector when charging at a normal (AC) charger, Supercharger when fast charging. "Always" also shows the Wall Connector, with the cable coiled, when the car is unplugged.',ed_auto:"Follow Home Assistant",ed_light:"Light",ed_dark:"Dark",ed_height:"Height (optional, e.g. 720px)",ed_feedback:'Show "Suggest an idea" and "Report a problem"',fb_idea:"Suggest an idea",fb_bug:"Report a problem",pearl_white:"Pearl White",stealth_grey:"Stealth Grey",quicksilver:"Quicksilver",diamond_black:"Diamond Black",solid_black:"Solid Black",ultra_red:"Ultra Red",deep_blue:"Deep Blue",marine_blue:"Marine Blue",red_multicoat:"Red Multi-Coat",midnight_silver:"Midnight Silver",silver_metallic:"Silver Metallic",glacier_blue:"Glacier Blue",frost_blue:"Frost Blue",coastal_blue:"Coastal Blue",midnight_cherry:"Midnight Cherry Red",menu_title:"Controls",not_affiliated:"Not affiliated with Tesla, Inc.",off_short:"Off",ed_ro:"Read-only (display only, no controls)",ed_ro_help:"The card cannot send any command to the car.",ed_language:"Language",sec_vehicle:"Vehicle",i_yes:"Yes",i_no:"No",i_all_ok:"All closed and locked",i_all_closed:"All closed",i_lock:"Lock",i_doors:"Doors",i_windows:"Windows",i_port:"Charge port",i_sentry:"Sentry",i_person:"Person in car",i_pos_df:"Driver",i_pos_pf:"Passenger",i_pos_dr:"Rear driver",i_pos_pr:"Rear passenger",i_where:"Charging at",i_dc:"Fast charger",i_ac_other:"Public charger",i_power:"Power",i_current:"Current",i_rate:"Charge speed",i_added:"Added",i_full_at:"Full at",i_cable:"Cable",i_unplugged:"Not plugged in",i_cable_lock:"Cable lock",i_free:"Released",i_sched:"Scheduled charging",i_today:"Charged today",i_month:"This month",i_cons:"Consumption",sec_drive:"Driving",i_drove_today:"Driven today",i_cons_trip:"Last trip, use",i_last_trip:"Last trip",i_idle:"Lost while parked",i_parked:"parked",i_week:"30 days",i_avg_days:"\xD8 {n} days",i_since:"since",i_last_charge:"Last charge",i_today_s:"today",i_grade:"Rating",c_good:"good",c_normal:"normal",c_high:"high",ed_battery_kwh:"Usable battery in kWh, for the consumption estimate (empty: Model Y Standard 60, others 75)",i_climate:"Climate",i_seat_fl:"Driver seat",i_seat_fr:"Passenger seat",i_wheel:"Steering wheel",i_defrost:"Defrost",i_cop:"Overheat protection",i_cop_fan:"Fan only",i_refresh:"Refresh (does not wake the car)",i_refreshed:"Data refreshed",i_refresh_asleep:"The car is asleep and was not woken",i_refresh_wait:"Just refreshed, try again in a minute",i_refresh_nodata:"No data yet: the car is asleep and reports when it wakes up",i_nolive:"No live data",i_nodata:"No data from the car",i_nodata_sum:"State unknown until the car reports",i_gap_tip:"Home Assistant has no data from the car right now (after a restart, until the car wakes up; the card does not wake it). Shown is the last known state.",ed_last_known:"Last known state while the car has no data (from Home Assistant's history)",ed_refresh:"Refresh button (asks Home Assistant again, never wakes the car)",i_cop_ac:"With A/C",i_cop_cooling:"Cooling now",i_precond:"Preconditioning",i_batt_heater:"Battery heater",i_inside_s:"inside",i_outside_s:"outside",i_target:"target",i_charged_today:"charged today",i_last_s:"last",i_driven_today:"driven today",i_limit:"Limit",i_up_to_date:"up to date",i_location:"Location",i_status:"Status",i_asof:"As of",i_online:"Online",i_odo:"Odometer",i_software:"Software",i_update:"Update",i_available:"Available",ed_info:"Info panel sections",model_changed:"modified",ed_plate:"Licence plate (optional)",ed_plate_country:"Country letter in the blue EU band (optional, e.g. D)",map_credit:"Map",ed_map:"Mini-map of where the car is",ed_map_help:"A faint street plan in a corner, drawn from the map data Home Assistant itself provides (2026.11 or newer). It shows where the car is parked.",ed_map_position:"Position of the mini-map",mp_br:"Bottom right",mp_bl:"Bottom left",mp_tr:"Top right",mp_tl:"Top left",i_dest:"Destination",i_arrival:"Arrival",i_dist_left:"Distance left",i_arrival_batt:"Battery at arrival",i_traffic:"Traffic",ed_map_destination:"Destination on the mini-map",ed_map_destination_help:"While the car is being navigated somewhere, the map shows the car and the destination and is zoomed so that both are on it.",ed_scale:"Size of texts and labels (empty: automatic)",ed_tags:"Labels on the car",tg_auto:"Automatic",tg_always:"Always all",tg_alerts:"Only what is open or plugged in",tg_none:"None",ed_map_address:"Address at the mini-map",ed_map_address_help:"Street and house number of where the car is, worked out from the same map data. A good guess, not always the exact house.",i_notes:"Release notes (opens notateslaapp.com)",ed_release_notes:"Software version links to its release notes",ed_release_notes_help:"A tap opens the page of that version on notateslaapp.com in a new tab (English)."},pt:{sc_climate:"Clima",sc_windows:"Janelas",sec_security:"Seguran\xE7a",sec_climate:"Clima",sec_charging:"Carregamento",sec_access:"Portas e janelas",sec_actions:"A\xE7\xF5es r\xE1pidas",sec_drive:"Viagens",i_cop:"Anti-sobreaquecimento",i_cop_fan:"S\xF3 ventilador",i_refresh:"Atualizar (n\xE3o acorda o carro)",i_refreshed:"Dados atualizados",i_refresh_asleep:"O carro est\xE1 a dormir e n\xE3o foi acordado",i_refresh_wait:"Acabou de atualizar; tente daqui a um minuto",i_refresh_nodata:"Ainda sem dados: o carro est\xE1 a dormir e reporta quando acordar",i_nolive:"Sem dados em direto",i_nodata:"Sem dados do carro",i_nodata_sum:"Estado desconhecido at\xE9 o carro reportar",i_gap_tip:"O Home Assistant n\xE3o tem dados do carro neste momento (depois de reiniciar, at\xE9 o carro acordar; o cart\xE3o n\xE3o o acorda). Mostra-se o \xFAltimo estado conhecido.",ed_last_known:"\xDAltimo estado conhecido enquanto o carro n\xE3o tem dados (do hist\xF3rico do Home Assistant)",ed_refresh:"Bot\xE3o de atualizar (pergunta de novo ao Home Assistant, nunca acorda o carro)",i_cop_ac:"Com ar condicionado",i_cop_cooling:"A arrefecer",i_drove_today:"Percorrido hoje",i_cons_trip:"Consumo \xFAltima viagem",i_last_trip:"\xDAltima viagem",i_idle:"Perda parado",i_parked:"parado",i_week:"30 dias",i_avg_days:"\xD8 {n} dias",i_since:"desde",i_last_charge:"\xDAltima carga",i_today_s:"hoje",i_grade:"Avalia\xE7\xE3o",c_good:"bom",c_normal:"normal",c_high:"alto",ed_battery_kwh:"Bateria \xFAtil em kWh, para estimar o consumo (vazio: Model Y Standard 60, outros 75)",i_inside_s:"dentro",i_outside_s:"fora",i_target:"alvo",i_charged_today:"carregado hoje",i_last_s:"\xFAltima",i_driven_today:"percorrido hoje",i_limit:"Limite",i_up_to_date:"atualizado",lock:"Portas",sentry:"Modo Sentinela",valet:"Modo Valet",climate:"Climatiza\xE7\xE3o",defrost:"Descongelar",steering_heat:"Volante aquecido",steering_level:"Aquecimento do volante",seat_fl:"Banco do condutor",seat_fr:"Banco do passageiro",seat_rl:"Banco traseiro esq.",seat_rr:"Banco traseiro dir.",charge:"Carregamento",charge_port:"Porta de carga",charge_limit:"Limite de carga",charge_amps:"Corrente de carga",frunk:"Frunk",trunk:"Bagageira",windows:"Ventilar janelas",flash:"Luzes",honk:"Buzina",wake:"Acordar",homelink:"HomeLink",boombox:"Boombox",keyless:"Condu\xE7\xE3o sem chave",locked:"Trancado",unlocked:"Destrancado",on:"Ligado",off:"Desligado",open:"Aberto",closed:"Fechado",vented:"Ventiladas",s_open:"Abrir",s_close:"Fechar",s_vent:"Ventilar",s_unlock:"Destrancar",s_lock:"Trancar",press:"Executar",parked:"Estacionado",driving:"A conduzir",charging_s:"A carregar",plugged:"Cabo ligado",complete:"Carga conclu\xEDda",asleep:"A dormir",offline:"Sem liga\xE7\xE3o",home:"Em casa",away:"Fora de casa",until:"at\xE9",left:"restantes",inside:"Dentro",outside:"Fora",odometer:"Od\xF3metro",tyres:"Pneus",confirm:"Confirmar",cancel:"Cancelar",close:"Fechar",confirm_q:"Tens a certeza?",m_lock:"Qualquer pessoa junto ao carro o pode abrir.",m_frunk:"O frunk tem de ser fechado \xE0 m\xE3o.",m_trunk:"",v_unlock:"Destrancar",v_open:"Abrir",v_ok:"Confirmar",v_enable:"Ativar",c_lock:"Destrancar o carro?",c_frunk:"Abrir o frunk?",c_trunk:"Abrir a bagageira?",c_valet:"Mudar o Modo Valet?",c_keyless:"Ativar a condu\xE7\xE3o sem chave?",door_open:"porta aberta",doors_open:"portas abertas",update:"H\xE1 uma atualiza\xE7\xE3o de software",no_car:"N\xE3o encontrei nenhum Tesla. Escolhe o carro nas defini\xE7\xF5es do cart\xE3o.",model_credit:"Modelo 3D",failed:"O comando falhou",hand_trunk:"A bagageira tem de ser fechada \xE0 m\xE3o.",seat_heat:"Aquecer",seat_cool:"Ventilar",seat_mode:"Aquecer ou ventilar",done_ok:"Feito",temp:"Temperatura",s_off:"Desligado",s_low:"Baixo",s_med:"M\xE9dio",s_high:"Alto",amps:"A",ed_device:"Carro",ed_car_model:"Modelo 3D",ed_interior:"Interior",int_white:"Branco",int_black:"Preto",ed_name:"Nome (opcional)",ed_color:"Cor da pintura",ed_theme:"Tema",ed_shortcuts:"Atalhos (fila de baixo)",ed_menu:"Controlos no menu",ed_teslamate:"Dados do TeslaMate (opcional)",ed_teslamate_help:"A bateria, a carga, as portas e os pneus passam a vir do TeslaMate, que atualiza mais vezes. Os bot\xF5es continuam a usar o carro acima.",ed_auto_car:"Encontrado sozinho",ed_readonly:"s\xF3 leitura, sem bot\xF5es",ed_charger:"Carregador ao lado do carro",wc_plugged:"S\xF3 com o cabo ligado",wc_always:"Sempre",wc_off:"Nunca",ed_charger_help:'Wall Connector nas cargas normais e Supercharger nas cargas r\xE1pidas. "Sempre" mostra tamb\xE9m o Wall Connector, com o cabo enrolado, quando o carro n\xE3o est\xE1 ligado.',ed_auto:"Igual ao Home Assistant",ed_light:"Claro",ed_dark:"Escuro",ed_height:"Altura (opcional, ex.: 720px)",ed_feedback:'Mostrar "Dar sugest\xE3o" e "Reportar problema"',fb_idea:"Dar sugest\xE3o",fb_bug:"Reportar problema",pearl_white:"Branco P\xE9rola",stealth_grey:"Cinzento Stealth",quicksilver:"Quicksilver",diamond_black:"Preto Diamante",solid_black:"Preto S\xF3lido",ultra_red:"Vermelho Ultra",deep_blue:"Azul Profundo",marine_blue:"Azul Marinho",red_multicoat:"Vermelho Multicamada",midnight_silver:"Prateado Meia-Noite",silver_metallic:"Prateado Metalizado",glacier_blue:"Azul Glaciar",frost_blue:"Azul Gelo",coastal_blue:"Azul Costeiro",midnight_cherry:"Vermelho Cereja Meia-Noite",menu_title:"Controlos",not_affiliated:"Sem liga\xE7\xE3o \xE0 Tesla, Inc.",off_short:"Desl.",ed_ro:"S\xF3 leitura (sem controlos)",ed_ro_help:"O cart\xE3o n\xE3o pode enviar nenhum comando ao carro.",ed_language:"Idioma"},de:{sc_climate:"Klima",sc_windows:"Fenster",sec_security:"Sicherheit",sec_climate:"Klima",sec_charging:"Laden",sec_access:"T\xFCren & Fenster",sec_actions:"Schnellaktionen",lock:"T\xFCren",sentry:"W\xE4chter-Modus",valet:"Valet-Modus",climate:"Klimaanlage",defrost:"Enteisen",steering_heat:"Lenkradheizung",steering_level:"Lenkradheizung (Stufe)",seat_fl:"Fahrersitz",seat_fr:"Beifahrersitz",seat_rl:"R\xFCcksitz links",seat_rr:"R\xFCcksitz rechts",charge:"Laden",charge_port:"Ladeanschluss",charge_limit:"Ladelimit",charge_amps:"Ladestrom",frunk:"Frunk",trunk:"Kofferraum",windows:"Fenster l\xFCften",flash:"Lichthupe",honk:"Hupen",wake:"Aufwecken",homelink:"HomeLink",boombox:"Boombox",keyless:"Schl\xFCsselloses Fahren",locked:"Verriegelt",unlocked:"Entriegelt",on:"An",off:"Aus",open:"Offen",closed:"Geschlossen",vented:"Spalt offen",s_open:"\xD6ffnen",s_close:"Schlie\xDFen",s_vent:"L\xFCften",s_unlock:"Entriegeln",s_lock:"Verriegeln",press:"Ausf\xFChren",parked:"Geparkt",driving:"F\xE4hrt",charging_s:"L\xE4dt",plugged:"Eingesteckt",complete:"Laden abgeschlossen",asleep:"Schl\xE4ft",offline:"Offline",home:"Zuhause",away:"Unterwegs",until:"bis",left:"\xFCbrig",inside:"Innen",outside:"Au\xDFen",odometer:"Kilometerstand",tyres:"Reifen",confirm:"Best\xE4tigen",cancel:"Abbrechen",close:"Schlie\xDFen",confirm_q:"Bist du sicher?",m_lock:"Jeder, der neben dem Auto steht, kann es dann \xF6ffnen.",m_frunk:"Der Frunk muss von Hand geschlossen werden.",m_trunk:"",v_unlock:"Entriegeln",v_open:"\xD6ffnen",v_ok:"Best\xE4tigen",v_enable:"Aktivieren",c_lock:"Auto entriegeln?",c_frunk:"Frunk \xF6ffnen?",c_trunk:"Kofferraum \xF6ffnen?",c_valet:"Valet-Modus \xE4ndern?",c_keyless:"Schl\xFCsselloses Fahren aktivieren?",door_open:"T\xFCr offen",doors_open:"T\xFCren offen",update:"Software-Update verf\xFCgbar",no_car:"Kein Tesla gefunden. W\xE4hle dein Auto in den Karteneinstellungen.",model_credit:"3D-Modell",failed:"Befehl fehlgeschlagen",hand_trunk:"Der Kofferraum muss von Hand geschlossen werden.",seat_heat:"Heizen",seat_cool:"Bel\xFCften",seat_mode:"Heizen oder bel\xFCften",done_ok:"Erledigt",temp:"Temperatur",s_off:"Aus",s_low:"Niedrig",s_med:"Mittel",s_high:"Hoch",amps:"A",ed_device:"Auto",ed_car_model:"3D-Modell",ed_interior:"Innenraum",int_white:"Wei\xDF",int_black:"Schwarz",ed_name:"Name (optional)",ed_color:"Lackfarbe",ed_theme:"Design",ed_shortcuts:"Schnelltasten (untere Reihe)",ed_menu:"Steuerung im Men\xFC",ed_teslamate:"TeslaMate-Daten (optional)",ed_teslamate_help:"Akku, Laden, T\xFCren und Reifen kommen dann von TeslaMate, das h\xE4ufiger aktualisiert. Die Schaltfl\xE4chen nutzen weiterhin das Auto oben.",ed_auto_car:"Automatisch gefunden",ed_readonly:"nur Anzeige, keine Schaltfl\xE4chen",ed_charger:"Ladestation neben dem Auto",wc_plugged:"Nur wenn eingesteckt",wc_always:"Immer",wc_off:"Nie",ed_charger_help:'Wall Connector beim Laden an einer normalen (AC-)Ladestation, Supercharger beim Schnellladen. "Immer" zeigt den Wall Connector auch, wenn das Auto nicht eingesteckt ist, mit aufgerolltem Kabel.',ed_auto:"Wie Home Assistant",ed_light:"Hell",ed_dark:"Dunkel",ed_height:"H\xF6he (optional, z. B. 720px)",ed_feedback:'"Idee vorschlagen" und "Problem melden" anzeigen',fb_idea:"Idee vorschlagen",fb_bug:"Problem melden",pearl_white:"Pearl White",stealth_grey:"Stealth Grey",quicksilver:"Quicksilver",diamond_black:"Diamond Black",solid_black:"Solid Black",ultra_red:"Ultra Red",deep_blue:"Deep Blue",marine_blue:"Marine Blue",red_multicoat:"Red Multi-Coat",midnight_silver:"Midnight Silver",silver_metallic:"Silver Metallic",glacier_blue:"Glacier Blue",frost_blue:"Frost Blue",coastal_blue:"Coastal Blue",midnight_cherry:"Midnight Cherry Red",menu_title:"Steuerung",not_affiliated:"Nicht mit Tesla, Inc. verbunden",off_short:"Aus",ed_ro:"Nur Anzeige (keine Steuerung)",ed_ro_help:"Die Karte kann keinen Befehl an das Auto senden.",ed_language:"Sprache",sec_vehicle:"Fahrzeug",i_yes:"Ja",i_no:"Nein",i_all_ok:"Alles zu und verriegelt",i_all_closed:"Alles zu",i_lock:"Schloss",i_doors:"T\xFCren",i_windows:"Fenster",i_port:"Ladeklappe",i_sentry:"W\xE4chter",i_person:"Person im Auto",i_pos_df:"Fahrer",i_pos_pf:"Beifahrer",i_pos_dr:"Fahrer hinten",i_pos_pr:"Beif. hinten",i_where:"Ladeort",i_dc:"Schnelllader",i_ac_other:"Fremdlader",i_power:"Leistung",i_current:"Strom",i_rate:"Ladetempo",i_added:"Geladen",i_full_at:"Voll um",i_cable:"Kabel",i_unplugged:"Nicht eingesteckt",i_cable_lock:"Kabelsperre",i_free:"Frei",i_sched:"Geplantes Laden",i_today:"Heute geladen",i_month:"Diesen Monat",i_cons:"Verbrauch",sec_drive:"Fahrten",i_drove_today:"Heute gefahren",i_cons_trip:"Verbr. letzte Fahrt",i_last_trip:"Letzte Fahrt",i_idle:"Standverlust",i_parked:"im Stand",i_week:"30 Tage",i_avg_days:"\xD8 {n} Tage",i_since:"seit",i_last_charge:"Zuletzt geladen",i_today_s:"heute",i_grade:"Bewertung",c_good:"gut",c_normal:"normal",c_high:"hoch",ed_battery_kwh:"Nutzbarer Akku in kWh f\xFCr die Verbrauchssch\xE4tzung (leer: Model Y Standard 60, sonst 75)",i_climate:"Klima",i_seat_fl:"Sitz Fahrer",i_seat_fr:"Sitz Beifahrer",i_wheel:"Lenkrad",i_defrost:"Entfrosten",i_cop:"Hitzeschutz",i_cop_fan:"Nur L\xFCfter",i_refresh:"Aktualisieren (weckt das Auto nicht)",i_refreshed:"Daten aktualisiert",i_refresh_asleep:"Das Auto schl\xE4ft und wurde nicht geweckt",i_refresh_wait:"Gerade erst aktualisiert, in einer Minute wieder",i_refresh_nodata:"Noch keine Daten: Das Auto schl\xE4ft und meldet sich, sobald es aufwacht",i_nolive:"Keine Live-Daten",i_nodata:"Keine Daten vom Auto",i_nodata_sum:"Zustand unbekannt, bis sich das Auto meldet",i_gap_tip:"Home Assistant hat gerade keine Daten vom Auto (nach einem Neustart, bis das Auto aufwacht; die Karte weckt es nicht). Angezeigt wird der letzte bekannte Stand.",ed_last_known:"Letzter bekannter Stand, solange das Auto keine Daten hat (aus dem Verlauf von Home Assistant)",ed_refresh:"Aktualisieren-Knopf (fragt Home Assistant neu, weckt das Auto nie)",i_cop_ac:"Mit Klimaanlage",i_cop_cooling:"K\xFChlt gerade",i_precond:"Vorkonditionierung",i_batt_heater:"Batterieheizung",i_inside_s:"innen",i_outside_s:"au\xDFen",i_target:"Ziel",i_charged_today:"heute geladen",i_last_s:"zuletzt",i_driven_today:"heute gefahren",i_limit:"Limit",i_up_to_date:"aktuell",i_location:"Standort",i_status:"Status",i_asof:"Stand",i_online:"Online",i_odo:"Kilometer",i_software:"Software",i_update:"Update",i_available:"Verf\xFCgbar",ed_info:"Abschnitte im Info-Panel",model_changed:"ver\xE4ndert",ed_plate:"Kennzeichen (optional)",ed_plate_country:"L\xE4nderbuchstabe im blauen EU-Feld (optional, z. B. D)",map_credit:"Karte",ed_map:"Mini-Karte mit dem Standort des Autos",ed_map_help:"Ein blasser Stra\xDFenplan in einer Ecke, gezeichnet aus den Kartendaten, die Home Assistant selbst bereitstellt (ab 2026.11). Sie zeigt, wo das Auto steht.",ed_map_position:"Position der Mini-Karte",mp_br:"Unten rechts",mp_bl:"Unten links",mp_tr:"Oben rechts",mp_tl:"Oben links",i_dest:"Ziel",i_arrival:"Ankunft",i_dist_left:"Noch",i_arrival_batt:"Akku bei Ankunft",i_traffic:"Verkehr",ed_map_destination:"Ziel auf der Mini-Karte",ed_map_destination_help:"W\xE4hrend das Auto irgendwohin navigiert, zeigt die Karte Auto und Ziel und ist so gezoomt, dass beide darauf sind.",ed_scale:"Gr\xF6\xDFe von Texten und Schildchen (leer: automatisch)",ed_tags:"Schildchen am Auto",tg_auto:"Automatisch",tg_always:"Immer alle",tg_alerts:"Nur was offen oder eingesteckt ist",tg_none:"Keine",ed_map_address:"Adresse an der Mini-Karte",ed_map_address_help:"Stra\xDFe und Hausnummer des Standorts, ermittelt aus denselben Kartendaten. Eine gute Sch\xE4tzung, nicht immer das exakte Haus.",i_notes:"Versionshinweise (\xF6ffnet notateslaapp.com)",ed_release_notes:"Software-Version verlinkt auf die Versionshinweise",ed_release_notes_help:"Ein Tippen \xF6ffnet die Seite dieser Version auf notateslaapp.com in einem neuen Tab (englisch)."}};function Br(s,e){let n=String((e&&e!=="auto"?e:null)||s&&(s.locale&&s.locale.language||s.language)||"en").toLowerCase();return n.startsWith("pt")?"pt":n.startsWith("de")?"de":"en"}function zr(s,e,t){let n=Io[Br(s,t)];return n&&n[e]!=null?n[e]:Io.en[e]!=null?Io.en[e]:e}var Zn=["security","climate","charging","drive","vehicle"],Vr={security:"sec_security",charging:"sec_charging",climate:"sec_climate",drive:"sec_drive",vehicle:"sec_vehicle"},nu=["vehicle"],Ce=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Df={off:"off",low:"s_low",medium:"s_med",med:"s_med",high:"s_high",0:"off",1:"s_low",2:"s_med",3:"s_high"},Nf=[["door_df","i_pos_df"],["door_pf","i_pos_pf"],["door_dr","i_pos_dr"],["door_pr","i_pos_pr"]],Uf=[["win_fd","i_pos_df"],["win_fp","i_pos_pf"],["win_rd","i_pos_dr"],["win_rp","i_pos_pr"]],vi=s=>String(s).toLowerCase(),tn=s=>`<ha-icon icon="${s}"></ha-icon>`,yn=(s,e,t,n,i)=>`<div class="kpi${i?" "+i:""}" data-k="${s}"><span class="n">${Ce(e)}${t?`<u>${Ce(t)}</u>`:""}</span><small>${Ce(n)}</small></div>`,Of=s=>s.length?`<div class="ft">${s.map(e=>`<span class="${e.tone||""}" data-k="${e.k}">${e.icon?tn(e.icon):""}<span>${Ce(e.text)}</span></span>`).join("")}</div>`:"";function Ff(s){let e=u=>s._t(u),t=[],n=[];if(s._noData()&&!s._lk())return`<div class="isum hero none" title="${Ce(e("i_gap_tip"))}">${tn("mdi:shield-off-outline")}<span>${Ce(e("i_nodata_sum"))}</span></div>`;let i=s._ent("lock")?s._ok("lock"):null,r=!s._ent("lock")&&s._ok("ro_locked");(i||r)&&(n.push("lock"),(i?i.state!=="locked":r.state==="on")&&t.push(e("unlocked")));let a=(u,d,f)=>{let g=d.filter(([m])=>s._ok(m));if(g.length){n.push(u),g.some(([m])=>s._ok(m).state==="on")&&t.push(u+" "+vi(e("open")));return}let _=f&&s._ok(f);_&&(n.push(u),_.state==="open"&&t.push(u+" "+vi(e("open"))))};a(e("i_doors"),Nf),a(e("i_windows"),Uf,"windows");let o=(u,d,f,g)=>{let _=s._ent(d)?s._ok(d):s._ok(f);_&&(n.push(u),(_.state==="open"||_.state==="on")&&!g&&t.push(u+" "+vi(e("open"))))};o(e("frunk"),"frunk","ro_frunk"),o(e("trunk"),"trunk","ro_trunk"),o(e("i_port"),"charge_port","ro_port",s._chargeInfo().plugged);let c=s._ok("user_present"),l=c&&c.state==="on";if(!n.length&&!l)return"";let h=n.length?t.length?{tone:"warn",icon:"mdi:shield-alert",text:t.join(" \xB7 ")}:{tone:"ok",icon:"mdi:shield-check",text:e(n.includes("lock")?"i_all_ok":"i_all_closed")}:null;return(h?`<div class="isum hero ${h.tone}">${tn(h.icon)}<span>${Ce(h.text)}</span></div>`:"")+(l?`<div class="pills"><span class="pl hl" data-k="person">${tn("mdi:account")}<span>${Ce(e("i_person"))}</span></span></div>`:"")}function Bf(s){let e=b=>s._t(b),t="",n=s._ent("climate")?s._ok("climate"):null,i=!s._ent("climate")&&s._ok("ro_climate"),r=s._num("inside_temp"),a=s._num("outside_temp"),o=s._targetTemp(),c=[],l={seat_fl:"auto_seat_l",seat_fr:"auto_seat_r",steering_level:"auto_wheel",steering_heat:"auto_wheel"},h=(b,x,v,M)=>{let y=s._ok(b);if(!y)return;let T=vi(y.state),A=/^cool/.test(T),S=T.replace(/^(heat|cool) /,""),w=((y.attributes||{}).options||[]).map(D=>vi(D).replace(/^(heat|cool) /,"")).filter((D,I,B)=>B.indexOf(D)===I),E=w.length>1?Math.max(0,w.indexOf(S)):{off:0,low:1,medium:2,med:2,high:3}[S]||0;if(M&&!E)return;let k=l[b]&&s._ok(l[b]);c.push({k:b,icon:v,label:x+": "+e(E?Df[S]||"on":"off"),auto:!!k&&k.state==="on",tone:E?A?"cool":"heat":"off"})};if(h("seat_fl",e("i_pos_df"),"mdi:car-seat-heater"),h("seat_fr",e("i_pos_pf"),"mdi:car-seat-heater"),h("seat_rl",e("i_pos_dr"),"mdi:car-seat-heater",!0),h("seat_rr",e("i_pos_pr"),"mdi:car-seat-heater",!0),s._ok("steering_level"))h("steering_level",e("i_wheel"),"mdi:steering");else{let b=s._ok("steering_heat");if(b){let x=s._ok("auto_wheel"),v=b.state==="on";c.push({k:"steering_heat",icon:"mdi:steering",label:e("i_wheel")+": "+e(v?"on":"off"),auto:!!x&&x.state==="on",tone:v?"heat":"off"})}}let u=s._ok("defrost");if(u){let b=u.state==="on";c.push({k:"defrost",icon:"mdi:car-defrost-front",label:e("i_defrost")+": "+e(b?"on":"off"),tone:b?"heat":"off"})}let d=c.length?`<div class="chs" style="--cc:${c.length>4?3:2}">${c.map(b=>`<span class="ch ${b.tone}" data-k="${b.k}" title="${Ce(b.label)}" aria-label="${Ce(b.label)}">${tn(b.icon)}${b.auto?"<em>A</em>":""}</span>`).join("")}</div>`:"";if(n||i||r!=null||a!=null||d){let b=n?n.state!=="off":i?i.state==="on":!1,x=n?String(n.state):"",v=b?/cool/.test(x)?"cool":/heat/.test(x)?"heat":"on":"off",M=(r!=null?`<div class="ti" data-k="inside"><span class="big">${Ce(s._fmt(r,0))}\xB0</span><small>${Ce(e("i_inside_s"))}</small></div>`:"")+(a!=null?`<div class="to" data-k="outside"><span>${Ce(s._fmt(a,0))}\xB0</span><small>${Ce(e("i_outside_s"))}</small></div>`:""),y=s._ok("precond"),T=y&&y.state==="on"?`<div class="cx hl" data-k="precond">${tn("mdi:thermometer-auto")}<span>${Ce(e("i_precond"))}</span></div>`:"";t=`<div class="cl ${v}" data-k="climate"><div class="th">${tn(b?"mdi:fan":"mdi:fan-off")}<b>${Ce(e("i_climate"))}</b></div><div class="tt">${M}${d}</div>`+(n||i?`<div class="cs">${Ce(e(b?"on":"off")+(o!=null?" \xB7 "+e("i_target")+" "+s._fmt(o,1)+"\xB0":""))}</div>`:"")+T+"</div>"}let f=[],g=s._ok("cop"),_=s._ok("cop_active");if(g){let b=_&&_.state==="on",x=g.state==="off";f.push({k:"cop",icon:"mdi:sun-thermometer",label:e("i_cop"),sub:x?e("off"):(g.state==="fan_only"?e("i_cop_fan"):g.state==="cool"?e("i_cop_ac"):e("on"))+(b?" \xB7 "+vi(e("i_cop_cooling")):""),tone:x?"off":b?"cool":"warn"})}let m=s._ent("sentry")?s._ok("sentry"):s._ok("ro_sentry");if(m){let b=m.state==="on";f.push({k:"sentry",icon:b?"mdi:shield-car":"mdi:shield-off-outline",label:e("i_sentry"),sub:e(b?"on":"off"),tone:b?"alarm":"off"})}let p=f.length?`<div class="gds">${f.map(b=>`<div class="tile gd ${b.tone}" data-k="${b.k}"><div class="th">${tn(b.icon)}<b>${Ce(b.label)}</b></div><small>${Ce(b.sub)}</small></div>`).join("")}</div>`:"";return t+p}function zf(s){let e=u=>s._t(u),t=s._chargeInfo(),n=s._chargeStats(),i=[],r=[],a=u=>s._fmt(u,u>0&&u<100?1:0),o=s._num("charge_limit")??s._num("ro_limit"),c=s._num("battery");if(t.charging){i.push(yn("power",t.power!=null?s._fmt(t.power,t.power<10?1:0):"\u2026",t.power!=null?t.powerU:"",Wf(s,t),"big"));let u=s._num("energy_added");u!=null&&i.push(yn("added","+"+a(u),"kWh",e("i_added"))),t.mins!=null&&i.push(yn("full",s._time(new Date(Date.now()+t.mins*6e4)),"",e("i_full_at")));let d=s._num("charger_current"),f=s._num("charger_voltage"),g=[d!=null?s._fmt(d)+" A":"",f!=null&&f>5?s._fmt(f)+" V":""].filter(Boolean).join(" \xB7 ");g&&r.push({k:"amps",icon:"mdi:ev-station",text:g})}else{let u=s._num("energy_added");n&&i.push(yn("today",a(n.today),"kWh",e("i_charged_today"),"big"+(n.today>0?"":" dim"))),u!=null&&u>0&&i.push(yn("last",a(u),"kWh",e("i_last_s")+(n&&n.lastDay!=null&&!s._narrow?" \xB7 "+jf(s,n.lastDay):""),n?"":"big")),n&&i.push(yn("month",a(n.month),"kWh",Kf(s))),s._ok("cable")&&r.push({k:"cable",icon:t.plugged?"mdi:power-plug":"mdi:power-plug-off",text:e(t.plugged?"plugged":"i_unplugged"),tone:t.plugged?"hl":""});let f=s._ok("sched_charge");f&&f.state==="on"&&r.push({k:"sched",icon:"mdi:clock-outline",text:e("i_sched"),tone:"hl"})}let l=s._ok("batt_heater");if(l){let u=l.state==="on";r.push({k:"heater",icon:"mdi:battery-heart-variant",text:e("i_batt_heater")+" "+vi(e(u?"on":"off")),tone:u?"warn":"dim"})}if(o!=null&&r.push({k:"limit",text:e("i_limit")+" "+s._fmt(o,0)+" %"}),!i.length&&!r.length&&c==null)return"";let h=c!=null?`<div class="bar${t.charging?" chg":""}"><i style="width:${Math.max(2,Math.min(100,c))}%"></i>${o!=null?`<b style="left:${Math.max(0,Math.min(100,o))}%"></b>`:""}</div>`:"";return`<div class="card${t.charging?" chg":""}"><div class="hd">${tn(t.charging?"mdi:ev-station":"mdi:lightning-bolt")}<span>${Ce(e(t.charging?"charging_s":"sec_charging"))}</span></div><div class="kps">${i.join("")}</div>${h}${Of(r)}</div>`}var Lo=[10,30],Hr=17.5,Do=22,Hf=s=>s<=Hr?["ok","c_good"]:s<=Do?["","c_normal"]:["warn","c_high"];function Vf(s){let e=g=>s._t(g),t=s._tripData(),n=s._unit("odometer")||"km",i=[],r=g=>s._fmt(g,g<10?1:0),a=null,o="";if(t){i.push(yn("today",r(t.todayKm),n,e("i_driven_today"),"big"+(t.todayKm>0?"":" dim")));let g=(m,p)=>m!=null&&p>=5?m/p*100:null,_=e("i_cons");if(a=g(t.todayKwh,t.consKm??t.todayKm),a==null&&t.trip&&(a=g(t.trip.kwh,t.trip.consKm??t.trip.km),_=e("i_cons_trip")),a!=null){let m=Hf(a);i.push(yn("cons",s._fmt(a,1),s._narrow?"kWh":"kWh/100 "+n,(s._narrow?"/100 "+n:_)+" \xB7 "+e(m[1]),m[0]))}if(t.idle){let m=t.idle.kwh,p=t.idle.pct,b=e("i_parked")+(s._narrow?"":t.idle.clip?" \xB7 "+e("i_week"):" "+e("i_since")+" "+Yf(s,t.idle.since));m!=null?i.push(yn("idle",(m>=.05?"\u2212":"")+s._fmt(m,1),"kWh",b,m>=2?"warn":m>=.05?"":"dim")):i.push(yn("idle",(p>0?"\u2212":"")+s._fmt(p,0),"%",b,p>=3?"warn":p>0?"":"dim"))}}let c=s._num("trip_dist"),l=s._num("trip_min");if(c!=null&&c>0?o=r(c)+" "+n+(l!=null&&l>0?" \xB7 "+s._dur(l):""):t&&t.trip&&(o=r(t.trip.km)+" "+n+(t.trip.min>0?" \xB7 "+s._dur(t.trip.min):"")),!i.length&&!o)return"";let h=g=>Math.round(Math.max(0,Math.min(100,(g-Lo[0])/(Lo[1]-Lo[0])*100))*10)/10,u=t&&t.avg&&t.avg.km>=20?t.avg.kwh/t.avg.km*100:null,d=u!=null?`<b class="avg${h(u)<18?" l":h(u)>82?" r":""}" data-k="avg" style="left:${h(u)}%"><span>${Ce(e("i_avg_days").replace("{n}",t.avg.days)+" "+s._fmt(u,1))}</span></b>`:"",f=a!=null||u!=null?`<div class="scale" style="--g:${h(Hr)}%;--n:${h(Do)}%">${d}${a!=null?`<i style="left:${h(a)}%"></i>`:""}</div><div class="scl"><span style="width:${h(Hr)}%">${Ce(e("c_good"))}</span><span style="width:${h(Do)-h(Hr)}%">${Ce(e("c_normal"))}</span><span>${Ce(e("c_high"))}</span></div>`:"";return`<div class="card"><div class="hd">${tn("mdi:road-variant")}<span>${Ce(e("sec_drive"))}</span>${o?`<em data-k="trip">${Ce((s._narrow?e("i_last_s"):e("i_last_trip"))+" "+o)}</em>`:""}</div><div class="kps">${i.join("")}</div>${f}</div>`}function Gf(s){let e=m=>s._t(m),t=[],n=(m,p,b,x,v)=>t.push(`<div class="line vl${x?" "+x:""}" data-k="${m}">${tn(p)}<span>${b}</span>${v||""}</div>`),i=' <span class="dotsep">\xB7</span> ',r=s._dataAge(),a=s._ok("online"),o=s._ok("ro_state"),c=s._noData(),l=c&&s._lk(),h=c?e(l?"i_nolive":"i_nodata"):a?e(a.state==="on"?"i_online":"asleep"):o?s._fs(o):"",u=s._refreshTarget()?`<button class="rf${s._refreshing?" spin":""}" data-k="refresh" title="${Ce(e("i_refresh"))}" aria-label="${Ce(e("i_refresh"))}">${tn("mdi:refresh")}</button>`:"",d=c?"mdi:cloud-off-outline":a&&a.state!=="on"?"mdi:sleep":"mdi:cloud-check-outline";(h||r||u)&&n("status",d,[h?`<b${c?` title="${Ce(e("i_gap_tip"))}"`:""}>${Ce(h)}</b>`:"",r?Ce(e("i_asof")+" "+s._time(r)):""].filter(Boolean).join(i),c?"gap":"",u);let f=s._num("odometer");f!=null&&n("odo","mdi:counter",Ce(s._fmt(f,0)+" "+(s._unit("odometer")||"km")));let g=s._ok("update");if(g){let m=g.attributes||{},p=m.latest_version&&m.latest_version!==m.installed_version,b=s._config.release_notes!==!1,x=(M,y)=>{let T=b?qf(M,y):"";return T?`<a class="vlink" href="${Ce(T)}" target="_blank" rel="noopener noreferrer" title="${Ce(e("i_notes"))}">${Ce(M)}</a>`:Ce(M)},v=[];m.installed_version&&v.push(Ce(e("i_software"))+" "+x(m.installed_version,p?"":m.release_url)),g.state==="on"?v.push(`<b class="up">${Ce(e("i_update"))} ${p?x(m.latest_version,m.release_url):Ce(e("i_available"))}</b>`):m.installed_version&&v.push(`<span class="cur">${Ce(e("i_up_to_date"))}</span>`),v.length&&n("software","mdi:update",v.join(i))}let _=s._nav();if(_){let m=[];_.name&&m.push(`<b>${Ce(_.name)}</b>`),_.at&&m.push(Ce(s._time(_.at)+(_.mins!=null&&_.mins>=0?" ("+s._dur(_.mins)+")":""))),_.dist!=null&&m.push(Ce(s._fmt(_.dist,_.dist<10?1:0)+" "+_.distU)),_.batt!=null&&m.push(Ce(s._fmt(_.batt,0)+" %")),_.delay!=null&&_.delay>=1&&m.push(`<span class="warn">+${Ce(s._fmt(_.delay,0))} min</span>`),m.length&&n("nav","mdi:navigation-variant",m.join(i),"nav")}return t.join("")}function Wf(s,e){let t=s._ok("charger_type"),n=t?String(t.state):"";if(s._fastCharge(e.charging))return/tesla|supercharger/i.test(n)?"Supercharger":s._t("i_dc");let i=s._ok("location");return i&&i.state==="home"?s._t("home"):s._t("i_ac_other")}var Xf="https://www.notateslaapp.com/software-updates/version/{v}/release-notes";function qf(s,e){if(typeof e=="string"&&/^https:\/\/\S+$/.test(e))return e;let t=String(s??"").trim().split(/\s+/)[0];return/^20\d\d\.\d{1,3}(\.\d{1,4}){0,3}$/.test(t)?Xf.replace("{v}",t):""}function jf(s,e){let t=new Date(e),n=new Date;if(t.toDateString()===n.toDateString())return s._t("i_today_s");try{return new Intl.DateTimeFormat(s._locale(),{weekday:"short",day:"2-digit",month:"2-digit"}).format(t)}catch{return t.toLocaleDateString()}}function Yf(s,e){let t=new Date(e);if(t.toDateString()===new Date().toDateString())return s._time(t);try{return new Intl.DateTimeFormat(s._locale(),{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return s._time(t)}}function Kf(s){try{return new Intl.DateTimeFormat(s._locale(),{month:"long"}).format(new Date)}catch{return s._t("i_month")}}var tu={security:Ff,climate:Bf,charging:zf,drive:Vf,vehicle:Gf};function iu(s,e){return tu[e]?tu[e](s):""}var No=class extends HTMLElement{setConfig(e){this._config=Object.assign({},e),this._render()}set hass(e){this._hass=e,this._render()}_tr(e){return zr(this._hass,e,this._config.language)}_schema(){let e=this._hass,t=this._config.device_id||xi(e),n=Gi(e,t),i=Object.keys(gt).filter(h=>gt[h].kind==="action"&&n[h]&&!gi.includes(h)),r=this._config.shortcuts||zs,a=h=>({value:h,label:this._tr(h)}),o=!!this._config.readonly,c=this._config.info,l=o&&c!==!1&&!(Array.isArray(c)&&!c.length);return[{name:"device_id",selector:{device:{filter:{manufacturer:"Tesla"}}}},...this._tmDevices(e).length&&!bi(e,t)?[{name:"teslamate_device_id",selector:{device:{filter:{integration:"mqtt",manufacturer:"Tesla"}}}}]:[],{name:"name",selector:{text:{}}},{name:"car_model",selector:{select:{mode:"dropdown",options:Object.entries(_i).map(([h,u])=>({value:h,label:u.name}))}}},{type:"grid",name:"",schema:[{name:"color",selector:{select:{mode:"dropdown",options:((_i[this._config.car_model]||_i.model3_highland).colors||Object.keys(Vi)).map(h=>({value:h,label:this._tr(h)}))}}},{name:"interior",selector:{select:{mode:"dropdown",options:[{value:"white",label:this._tr("int_white")},{value:"black",label:this._tr("int_black")}]}}},{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:this._tr("ed_auto")},{value:"light",label:this._tr("ed_light")},{value:"dark",label:this._tr("ed_dark")}]}}}]},{type:"grid",name:"",schema:[{name:"plate",selector:{text:{}}},{name:"plate_country",selector:{text:{}}}]},{name:"charger",selector:{select:{mode:"dropdown",options:["plugged","always","off"].map(h=>({value:h,label:this._tr("wc_"+h)}))}}},{name:"readonly",selector:{boolean:{}}},...o?[{name:"info",selector:{select:{multiple:!0,mode:"list",options:Zn.map(h=>({value:h,label:this._tr(Vr[h])}))}}},{name:"release_notes",selector:{boolean:{}}},{name:"refresh",selector:{boolean:{}}},{name:"last_known",selector:{boolean:{}}},{name:"tags",selector:{select:{mode:"dropdown",options:["auto","always","alerts","none"].map(h=>({value:h,label:this._tr("tg_"+h)}))}}},{name:"scale",selector:{number:{min:.7,max:2,step:.05,mode:"box"}}},{name:"battery_kwh",selector:{number:{min:20,max:200,step:.5,mode:"box",unit_of_measurement:"kWh"}}}]:[{name:"shortcuts",selector:{select:{multiple:!0,mode:"list",options:i.map(a)}}},{name:"menu",selector:{select:{multiple:!0,mode:"list",options:i.filter(h=>h==="climate"||!r.includes(h)).map(a)}}}],{name:"map",selector:{boolean:{}}},...this._config.map===!0?[{name:"map_address",selector:{boolean:{}}},{name:"map_destination",selector:{boolean:{}}},...l?[]:[{name:"map_position",selector:{select:{mode:"dropdown",options:[["bottom-right","br"],["bottom-left","bl"],["top-right","tr"],["top-left","tl"]].map(([h,u])=>({value:h,label:this._tr("mp_"+u)}))}}}]]:[],{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:this._tr("ed_auto")},{value:"en",label:"English"},{value:"de",label:"Deutsch"},{value:"pt",label:"Portugu\xEAs"}]}}},{name:"height",selector:{text:{}}},{name:"feedback",selector:{boolean:{}}}]}_tmDevices(e){return Object.keys(e&&e.devices||{}).filter(t=>/tesla/i.test(e.devices[t].manufacturer||"")&&bi(e,t))}_helper(e){let t=this._hass,n=this._config;if(e.name==="device_id"){let i=n.device_id||xi(t),r=i&&t.devices&&t.devices[i];if(!r)return"";let a=[r.name_by_user||r.name,Fr(t,i)].filter(Boolean).join(" \xB7 ");return(n.device_id?"":this._tr("ed_auto_car")+": ")+a+(bi(t,i)?" \xB7 "+this._tr("ed_readonly"):"")}return e.name==="teslamate_device_id"?this._tr("ed_teslamate_help"):e.name==="charger"?this._tr("ed_charger_help"):e.name==="readonly"?this._tr("ed_ro_help"):e.name==="map"?this._tr("ed_map_help"):e.name==="release_notes"?this._tr("ed_release_notes_help"):e.name==="map_address"?this._tr("ed_map_address_help"):e.name==="map_destination"?this._tr("ed_map_destination_help"):""}_render(){if(!this._hass||!this._config)return;this._form||(this._form=document.createElement("ha-form"),this._form.computeLabel=r=>this._tr("ed_"+({device_id:"device",teslamate_device_id:"teslamate",readonly:"ro"}[r.name]||r.name)),this._form.computeHelper=r=>this._helper(r),this._form.addEventListener("value-changed",r=>{let a=Object.assign({},r.detail.value);for(let o of Object.keys(a))(a[o]===""||a[o]==null)&&delete a[o];a.language==="auto"&&delete a.language,a.readonly===!1&&delete a.readonly,a.map!==!0&&(delete a.map,delete a.map_position,delete a.map_address,delete a.map_destination),a.map_address!==!1&&delete a.map_address,a.map_destination!==!1&&delete a.map_destination,a.map_position==="bottom-right"&&delete a.map_position,(a.release_notes!==!1||!a.readonly)&&delete a.release_notes,(a.refresh!==!1||!a.readonly)&&delete a.refresh,(a.last_known!==!1||!a.readonly)&&delete a.last_known,(a.tags==="auto"||!a.readonly)&&delete a.tags,(!a.readonly||!(+a.scale>0))&&delete a.scale,delete a.info_position,(!a.readonly||Array.isArray(a.info)&&a.info.length===Zn.length&&a.info.every((o,c)=>o===Zn[c]))&&delete a.info,this._config=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0}))}),this.appendChild(this._form));let e=this._hass,t=this._config.device_id||xi(e),n=Gi(e,t),i=Object.assign({car_model:"model3_highland",color:"pearl_white",interior:"white",theme:"auto",charger:"plugged",feedback:!0,readonly:!1,language:"auto"},this._config);i.readonly&&i.info==null&&(i.info=Zn.slice()),i.map=i.map===!0,i.release_notes=i.release_notes!==!1,i.refresh=i.refresh!==!1,i.last_known=i.last_known!==!1,i.map_address=i.map_address!==!1,i.map_destination=i.map_destination!==!1,i.tags||(i.tags="auto"),i.map_position||(i.map_position="bottom-right"),i.shortcuts||(i.shortcuts=zs.filter(r=>n[r])),i.menu&&(i.menu=i.menu.filter(r=>!gi.includes(r)&&(r==="climate"||!i.shortcuts.includes(r)))),i.menu||(i.menu=Object.keys(gt).filter(r=>gt[r].kind==="action"&&n[r]&&!(Or.includes(r)&&!(r==="steering_level"&&!n.steering_heat))&&!gi.includes(r)&&(r==="climate"||!i.shortcuts.includes(r)))),this._form.hass=e,this._form.data=i,this._form.schema=this._schema()}};customElements.get("garage-for-tesla-ro-card-editor")||customElements.define("garage-for-tesla-ro-card-editor",No);var Ol="170",Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$f=0,su=1,Zf=2;var Pd=1,Fl=2,Nn=3,En=0,Mt=1,yt=2,oi=0,ci=1,Ta=2,ru=3,au=4,Rr=5,wn=100,Jf=101,Qf=102,ep=103,tp=104,np=200,Oi=201,ip=202,sp=203,bc=204,or=205,rp=206,ap=207,op=208,cp=209,lp=210,hp=211,up=212,dp=213,fp=214,xc=0,vc=1,yc=2,ms=3,Mc=4,wc=5,Sc=6,Ec=7,kd=0,pp=1,mp=2,li=0,gp=1,_p=2,bp=3,Bl=4,xp=5,vp=6,yp=7,ou="attached",Mp="detached",Id=300,gs=301,_s=302,Ac=303,Tc=304,co=306,Ci=1e3,Un=1001,cr=1002,Nt=1003,zl=1004;var ls=1005;var Gt=1006,er=1007;var Sn=1008;var Bn=1009,Ld=1010,Dd=1011,lr=1012,Hl=1013,Pi=1014,gn=1015,Fi=1016,Vl=1017,Gl=1018,bs=1020,Nd=35902,Ud=1021,Od=1022,sn=1023,Fd=1024,Bd=1025,ds=1026,xs=1027,Wl=1028,Xl=1029,zd=1030,ql=1031;var jl=1033,Ma=33776,wa=33777,Sa=33778,Ea=33779,Rc=35840,Cc=35841,Pc=35842,kc=35843,Ic=36196,Lc=37492,Dc=37496,Nc=37808,Uc=37809,Oc=37810,Fc=37811,Bc=37812,zc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,jc=37820,Yc=37821,Aa=36492,Kc=36494,$c=36495,Hd=36283,Zc=36284,Jc=36285,Qc=36286;var vs=2300,ys=2301,Uo=2302,cu=2400,lu=2401,hu=2402,wp=2500;var Vd=0,lo=1,Cr=2,Sp=3200,Ep=3201;var Gd=0,Ap=1,si="",it="srgb",Ut="srgb-linear",ho="linear",et="srgb";var Wi=7680;var uu=519,Tp=512,Rp=513,Cp=514,Wd=515,Pp=516,kp=517,Ip=518,Lp=519,el=35044;var du="300 es",On=2e3,Ra=2001,zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,tr=Math.PI/180,Ms=180/Math.PI;function rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function vt(s,e,t){return Math.max(e,Math.min(t,s))}function Yl(s,e){return(s%e+e)%e}function Dp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Np(s,e,t){return s!==e?(t-s)/(e-s):0}function nr(s,e,t){return(1-t)*s+t*e}function Up(s,e,t,n){return nr(s,e,1-Math.exp(-t*n))}function Op(s,e=1){return e-Math.abs(Yl(s,e*2)-e)}function Fp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function zp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hp(s,e){return s+Math.random()*(e-s)}function Vp(s){return s*(.5-Math.random())}function Gp(s){s!==void 0&&(fu=s);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(s){return s*tr}function Xp(s){return s*Ms}function qp(s){return(s&s-1)===0&&s!==0}function jp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var jn={DEG2RAD:tr,RAD2DEG:Ms,generateUUID:rn,clamp:vt,euclideanModulo:Yl,mapLinear:Dp,inverseLerp:Np,lerp:nr,damp:Up,pingpong:Op,smoothstep:Fp,smootherstep:Bp,randInt:zp,randFloat:Hp,randFloatSpread:Vp,seededRandom:Gp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:jp,floorPowerOfTwo:Yp,setQuaternionFromProperEuler:Kp,normalize:Qe,denormalize:mn},ne=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],x=i[4],v=i[7],M=i[2],y=i[5],T=i[8];return r[0]=a*_+o*b+c*M,r[3]=a*m+o*x+c*y,r[6]=a*p+o*v+c*T,r[1]=l*_+h*b+u*M,r[4]=l*m+h*x+u*y,r[7]=l*p+h*v+u*T,r[2]=d*_+f*b+g*M,r[5]=d*m+f*x+g*y,r[8]=d*p+f*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oo.makeScale(e,t)),this}rotate(e){return this.premultiply(Oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new Ne;function Xd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $p(){let s=hr("canvas");return s.style.display="block",s}var pu={};function Js(s){s in pu||(pu[s]=!0,console.warn(s))}function Zp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jp(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qp(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var He={enabled:!0,workingColorSpace:Ut,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mu=[.64,.33,.3,.6,.15,.06],gu=[.2126,.7152,.0722],_u=[.3127,.329],bu=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[Ut]:{primaries:mu,whitePoint:_u,transfer:ho,toXYZ:bu,fromXYZ:xu,luminanceCoefficients:gu,workingColorSpaceConfig:{unpackColorSpace:it},outputColorSpaceConfig:{drawingBufferColorSpace:it}},[it]:{primaries:mu,whitePoint:_u,transfer:et,toXYZ:bu,fromXYZ:xu,luminanceCoefficients:gu,outputColorSpaceConfig:{drawingBufferColorSpace:it}}});var Xi,tl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=hr("canvas")),Xi.width=e.width,Xi.height=e.height;let n=Xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,Ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fo(i[a].image)):r.push(Fo(i[a]))}else r=Fo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,Ct=class s extends zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Un,i=Un,r=Gt,a=Sn,o=sn,c=Bn,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=rn(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Id;Ct.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(f+1)/2,M=(p+1)/2,y=(h+d)/4,T=(u+_)/4,A=(g+m)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=y/n,r=T/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=A/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends zn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),y=Math.atan2(M,p*b);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M}let v=o*b;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new P,vu=new Wt,St=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Wr.subVectors(this.max,Hs),qi.subVectors(e.a,Hs),ji.subVectors(e.b,Hs),Yi.subVectors(e.c,Hs),Jn.subVectors(ji,qi),Qn.subVectors(Yi,ji),yi.subVectors(qi,Yi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-yi.z,yi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,yi.z,0,-yi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-yi.y,yi.x,0];return!zo(t,qi,ji,Yi,Wr)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,qi,ji,Yi,Wr))?!1:(Xr.crossVectors(Jn,Qn),t=[Xr.x,Xr.y,Xr.z],zo(t,qi,ji,Yi,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new P,new P,new P,new P,new P,new P,new P,new P],dn=new P,Gr=new St,qi=new P,ji=new P,Yi=new P,Jn=new P,Qn=new P,yi=new P,Hs=new P,Wr=new P,Xr=new P,Mi=new P;function zo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Mi.fromArray(s,r);let o=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nm=new St,Vs=new P,Ho=new P,Jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Ho)),this.expandByPoint(Vs.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new P,Vo=new P,qr=new P,ei=new P,Go=new P,jr=new P,Wo=new P,Hn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vo.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=ei.dot(this.direction),c=-ei.dot(qr),l=ei.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vo).addScaledVector(qr,d),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){Go.subVectors(t,e),jr.subVectors(n,e),Wo.crossVectors(Go,jr);let a=this.direction.dot(Wo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);let c=o*this.direction.dot(jr.crossVectors(ei,jr));if(c<0)return null;let l=o*this.direction.dot(Go.cross(ei));if(l<0||c+l>a)return null;let h=-o*ei.dot(Wo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,n){let i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),ti.crossVectors(n,Kt),ti.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),ti.crossVectors(n,Kt)),ti.normalize(),Yr.crossVectors(Kt,ti),i[0]=ti.x,i[4]=Yr.x,i[8]=Kt.x,i[1]=ti.y,i[5]=Yr.y,i[9]=Kt.y,i[2]=ti.z,i[6]=Yr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],x=n[7],v=n[11],M=n[15],y=i[0],T=i[4],A=i[8],S=i[12],w=i[1],E=i[5],k=i[9],D=i[13],I=i[2],B=i[6],U=i[10],K=i[14],V=i[3],ie=i[7],J=i[11],oe=i[15];return r[0]=a*y+o*w+c*I+l*V,r[4]=a*T+o*E+c*B+l*ie,r[8]=a*A+o*k+c*U+l*J,r[12]=a*S+o*D+c*K+l*oe,r[1]=h*y+u*w+d*I+f*V,r[5]=h*T+u*E+d*B+f*ie,r[9]=h*A+u*k+d*U+f*J,r[13]=h*S+u*D+d*K+f*oe,r[2]=g*y+_*w+m*I+p*V,r[6]=g*T+_*E+m*B+p*ie,r[10]=g*A+_*k+m*U+p*J,r[14]=g*S+_*D+m*K+p*oe,r[3]=b*y+x*w+v*I+M*V,r[7]=b*T+x*E+v*B+M*ie,r[11]=b*A+x*k+v*U+M*J,r[15]=b*S+x*D+v*K+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,x=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,v=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,M=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,y=t*b+n*x+i*v+r*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/y;return e[0]=b*T,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*T,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*T,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*T,e[4]=x*T,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*T,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*T,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*T,e[8]=v*T,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*T,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*T,e[12]=M*T,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*T,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=c*l,x=c*h,v=c*u,M=n.x,y=n.y,T=n.z;return i[0]=(1-(_+p))*M,i[1]=(f+v)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(f-v)*y,i[5]=(1-(d+p))*y,i[6]=(m+b)*y,i[7]=0,i[8]=(g+x)*T,i[9]=(m-b)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ki.set(i[0],i[1],i[2]).length(),a=Ki.set(i[4],i[5],i[6]).length(),o=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let l=1/r,h=1/a,u=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=On){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===On)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ra)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=On){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h,g,_;if(o===On)g=(a+r)*u,_=-2*u;else if(o===Ra)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new P,fn=new Se,im=new P(0,0,0),sm=new P(1,1,1),ti=new P,Yr=new P,Kt=new P,yu=new Se,Mu=new Wt,An=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,wu=new P,$i=new Wt,kn=new Se,Kr=new P,Gs=new P,am=new P,om=new Wt,Su=new P(1,0,0),Eu=new P(0,1,0),Au=new P(0,0,1),Tu={type:"added"},cm={type:"removed"},Zi={type:"childadded",child:null},Xo={type:"childremoved",child:null},dt=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new An,n=new Wt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ne}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Gs,Kr,this.up):kn.lookAt(Kr,Gs,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(kn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new P(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new P,In=new P,qo=new P,Ln=new P,Ji=new P,Qi=new P,Ru=new P,jo=new P,Yo=new P,Ko=new P,$o=new qe,Zo=new qe,Jo=new qe,ri=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pn.subVectors(i,t),In.subVectors(n,t),qo.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(In),c=pn.dot(qo),l=In.dot(In),h=In.dot(qo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return $o.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),$o.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),Jo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),In.subVectors(e,t),pn.cross(In).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ji.subVectors(i,n),Qi.subVectors(r,n),jo.subVectors(e,n);let c=Ji.dot(jo),l=Qi.dot(jo);if(c<=0&&l<=0)return t.copy(n);Yo.subVectors(e,i);let h=Ji.dot(Yo),u=Qi.dot(Yo);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ji,a);Ko.subVectors(e,r);let f=Ji.dot(Ko),g=Qi.dot(Ko);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Qi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ru.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Ru,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Ji,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Qo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=Yl(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qo(a,r,e+1/3),this.g=Qo(a,r,e),this.b=Qo(a,r,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=it){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return He.fromWorkingColorSpace(Dt.copy(this),e),Math.round(vt(Dt.r*255,0,255))*65536+Math.round(vt(Dt.g*255,0,255))*256+Math.round(vt(Dt.b*255,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=it){He.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==it?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL($r);let n=nr(ni.h,$r.h,t),i=nr(ni.s,$r.s,t),r=nr(ni.l,$r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new be;be.NAMES=qd;var lm=0,zt=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=rn(),this.name="",this.blending=ci,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=or,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==or&&(n.blendDst=this.blendDst),this.blendEquation!==wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wt=class extends zt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new P,Zr=new ne,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var ka=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},hm=0,nn=new Se,ec=new dt,es=new P,$t=new St,Ws=new St,Rt=new P,ct=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?Ia:ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors($t.min,Ws.min),$t.expandByPoint(Rt),Rt.addVectors($t.max,Ws.max),$t.expandByPoint(Rt)):($t.expandByPoint(Ws.min),$t.expandByPoint(Ws.max))}$t.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(e,l),Rt.add(es)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new P,c[A]=new P;let l=new P,h=new P,u=new P,d=new ne,f=new ne,g=new ne,_=new P,m=new P;function p(A,S,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),o[A].add(_),o[S].add(_),o[w].add(_),c[A].add(m),c[S].add(m),c[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,S=b.length;A<S;++A){let w=b[A],E=w.start,k=w.count;for(let D=E,I=E+k;D<I;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new P,v=new P,M=new P,y=new P;function T(A){M.fromBufferAttribute(i,A),y.copy(M);let S=o[A];x.copy(S),x.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(y,S);let E=v.dot(c[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,E)}for(let A=0,S=b.length;A<S;++A){let w=b[A],E=w.start,k=w.count;for(let D=E,I=E+k;D<I;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new st(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Se,wi=new Hn,Jr=new Jt,Pu=new P,Qr=new P,ea=new P,ta=new P,tc=new P,na=new P,ku=new P,ia=new P,ke=class extends dt{constructor(e=new ct,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(tc.fromBufferAttribute(u,e),a?na.addScaledVector(tc,h):na.addScaledVector(tc.sub(t),h))}t.add(na)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Jr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Jr,Pu)===null||wi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,M=x;v<M;v+=3){let y=o.getX(v),T=o.getX(v+1),A=o.getX(v+2);i=sa(this,p,e,n,l,h,u,y,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);i=sa(this,a,e,n,l,h,u,b,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,M=x;v<M;v+=3){let y=v,T=v+1,A=v+2;i=sa(this,p,e,n,l,h,u,y,T,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,x=m+1,v=m+2;i=sa(this,a,e,n,l,h,u,b,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function um(s,e,t,n,i,r,a,o){let c;if(e.side===Mt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===En,o),c===null)return null;ia.copy(o),ia.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:s}}function sa(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Qr),s.getVertexPosition(c,ea),s.getVertexPosition(l,ta);let h=um(s,e,t,n,Qr,ea,ta,ku);if(h){let u=new P;ri.getBarycoord(ku,Qr,ea,ta,u),i&&(h.uv=ri.getInterpolatedAttribute(i,o,c,l,u,new ne)),r&&(h.uv1=ri.getInterpolatedAttribute(r,o,c,l,u,new ne)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};ri.getNormal(Qr,ea,ta,d.normal),h.face=d,h.barycoord=u}return h}var Vn=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(_,m,p,b,x,v,M,y,T,A,S){let w=v/T,E=M/A,k=v/2,D=M/2,I=y/2,B=T+1,U=A+1,K=0,V=0,ie=new P;for(let J=0;J<U;J++){let oe=J*E-D;for(let fe=0;fe<B;fe++){let Fe=fe*w-k;ie[_]=Fe*b,ie[m]=oe*x,ie[p]=I,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[p]=y>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(fe/T),u.push(1-J/A),K+=1}}for(let J=0;J<A;J++)for(let oe=0;oe<T;oe++){let fe=d+oe+B*J,Fe=d+oe+B*(J+1),N=d+(oe+1)+B*(J+1),q=d+(oe+1)+B*J;c.push(fe,Fe,q),c.push(Fe,N,q),V+=6}o.addGroup(f,V,S),f+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(s){let e={};for(let t=0;t<s.length;t++){let n=ws(s[t]);for(let i in n)e[i]=n[i]}return e}function dm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var Kl={clone:ws,merge:Ft},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends zt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},La=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new P,Iu=new ne,Lu=new ne,bt=class extends La{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Lu),t.subVectors(Lu,Iu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=-90,ns=1,sl=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bt(ts,ns,e,t);i.layers=this.layers,this.add(i);let r=new bt(ts,ns,e,t);r.layers=this.layers,this.add(r);let a=new bt(ts,ns,e,t);a.layers=this.layers,this.add(a);let o=new bt(ts,ns,e,t);o.layers=this.layers,this.add(o);let c=new bt(ts,ns,e,t);c.layers=this.layers,this.add(c);let l=new bt(ts,ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Da=class extends Ct{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Da(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Vn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:oi});r.uniforms.tEquirect.value=t;let a=new ke(i,r),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Gt),new sl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},nc=new P,mm=new P,gm=new Ne,Zt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=nc.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),i=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Jt,ra=new P,dr=class{constructor(e=new Zt,t=new Zt,n=new Zt,i=new Zt,r=new Zt,a=new Zt){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+a,d+h,m+g,v+b).normalize(),n[3].setComponents(c-a,d-h,m-g,v-b).normalize(),n[4].setComponents(c-o,d-u,m-_,v-x).normalize(),t===On)n[5].setComponents(c+o,d+u,m+_,v+x).normalize();else if(t===Ra)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ra.x=i.normal.x>0?e.max.x:e.min.x,ra.y=i.normal.y>0?e.max.y:e.min.y,ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _m(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Ht=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let x=0;x<l;x++){let v=x*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let x=b+l*p,v=b+l*(p+1),M=b+1+l*(p+1),y=b+1+l*p;f.push(x,v,y),f.push(v,M,y)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,km=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,F_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,V_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,K_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:bm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:wm,aomap_fragment:Sm,aomap_pars_fragment:Em,batching_pars_vertex:Am,batching_vertex:Tm,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:km,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Om,color_pars_fragment:Fm,color_pars_vertex:Bm,color_vertex:zm,common:Hm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:jm,colorspace_fragment:Ym,colorspace_pars_fragment:Km,envmap_fragment:$m,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:hg,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:ag,lights_lambert_fragment:og,lights_lambert_pars_fragment:cg,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:_g,lights_fragment_maps:bg,lights_fragment_end:xg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:wg,map_fragment:Sg,map_pars_fragment:Eg,map_particle_fragment:Ag,map_particle_pars_fragment:Tg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Pg,morphcolor_vertex:kg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Og,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Wg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:jg,project_vertex:Yg,dithering_fragment:Kg,dithering_pars_fragment:$g,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:a_,specularmap_fragment:o_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:d_,uv_pars_fragment:f_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:__,background_frag:b_,backgroundCube_vert:x_,backgroundCube_frag:v_,cube_vert:y_,cube_frag:M_,depth_vert:w_,depth_frag:S_,distanceRGBA_vert:E_,distanceRGBA_frag:A_,equirect_vert:T_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:k_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:V_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:j_,shadow_frag:Y_,sprite_vert:K_,sprite_frag:$_},ae={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Mn={basic:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ft([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ft([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ft([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ft([ae.points,ae.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ft([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ft([ae.common,ae.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ft([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ft([ae.sprite,ae.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ft([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ft([ae.lights,ae.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Mn.physical={uniforms:Ft([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var aa={r:0,b:0,g:0},Ei=new An,Z_=new Se;function J_(s,e,t,n,i,r,a){let o=new be(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,v=g(b);v===null?p(o,c):v&&v.isColor&&(p(v,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===co)?(h===void 0&&(h=new ke(new Vn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ws(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Ei)),h.material.toneMapped=He.getTransfer(v.colorSpace)!==et,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ke(new Ht(2,2),new Xt({name:"BackgroundMaterial",uniforms:ws(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=He.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(aa,jd(s)),n.buffers.color.setClear(aa.r,aa.g,aa.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:_,addToRenderList:m}}function Q_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(w,E,k,D,I){let B=!1,U=u(D,k,E);r!==U&&(r=U,l(r.object)),B=f(w,D,k,I),B&&g(w,D,k,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(w,E,k,D),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,E,k){let D=k.wireframe===!0,I=n[w.id];I===void 0&&(I={},n[w.id]=I);let B=I[E.id];B===void 0&&(B={},I[E.id]=B);let U=B[D];return U===void 0&&(U=d(c()),B[D]=U),U}function d(w){let E=[],k=[],D=[];for(let I=0;I<t;I++)E[I]=0,k[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:k,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,E,k,D){let I=r.attributes,B=E.attributes,U=0,K=k.getAttributes();for(let V in K)if(K[V].location>=0){let J=I[V],oe=B[V];if(oe===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),J===void 0||J.attribute!==oe||oe&&J.data!==oe.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(w,E,k,D){let I={},B=E.attributes,U=0,K=k.getAttributes();for(let V in K)if(K[V].location>=0){let J=B[V];J===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let oe={};oe.attribute=J,J&&J.data&&(oe.data=J.data),I[V]=oe,U++}r.attributes=I,r.attributesNum=U,r.index=D}function _(){let w=r.newAttributes;for(let E=0,k=w.length;E<k;E++)w[E]=0}function m(w){p(w,0)}function p(w,E){let k=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;k[w]=1,D[w]===0&&(s.enableVertexAttribArray(w),D[w]=1),I[w]!==E&&(s.vertexAttribDivisor(w,E),I[w]=E)}function b(){let w=r.newAttributes,E=r.enabledAttributes;for(let k=0,D=E.length;k<D;k++)E[k]!==w[k]&&(s.disableVertexAttribArray(k),E[k]=0)}function x(w,E,k,D,I,B,U){U===!0?s.vertexAttribIPointer(w,E,k,I,B):s.vertexAttribPointer(w,E,k,D,I,B)}function v(w,E,k,D){_();let I=D.attributes,B=k.getAttributes(),U=E.defaultAttributeValues;for(let K in B){let V=B[K];if(V.location>=0){let ie=I[K];if(ie===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let J=ie.normalized,oe=ie.itemSize,fe=e.get(ie);if(fe===void 0)continue;let Fe=fe.buffer,N=fe.type,q=fe.bytesPerElement,Q=N===s.INT||N===s.UNSIGNED_INT||ie.gpuType===Hl;if(ie.isInterleavedBufferAttribute){let te=ie.data,_e=te.stride,Ie=ie.offset;if(te.isInstancedInterleavedBuffer){for(let Be=0;Be<V.locationSize;Be++)p(V.location+Be,te.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let Be=0;Be<V.locationSize;Be++)x(V.location+Be,oe/V.locationSize,N,J,_e*q,(Ie+oe/V.locationSize*Be)*q,Q)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)p(V.location+te,ie.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<V.locationSize;te++)m(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let te=0;te<V.locationSize;te++)x(V.location+te,oe/V.locationSize,N,J,oe*q,oe/V.locationSize*te*q,Q)}}else if(U!==void 0){let J=U[K];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(V.location,J);break;case 3:s.vertexAttrib3fv(V.location,J);break;case 4:s.vertexAttrib4fv(V.location,J);break;default:s.vertexAttrib1fv(V.location,J)}}}}b()}function M(){A();for(let w in n){let E=n[w];for(let k in E){let D=E[k];for(let I in D)h(D[I].object),delete D[I];delete E[k]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let k in E){let D=E[k];for(let I in D)h(D[I].object),delete D[I];delete E[k]}delete n[w.id]}function T(w){for(let E in n){let k=n[E];if(k[w.id]===void 0)continue;let D=k[w.id];for(let I in D)h(D[I].object),delete D[I];delete k[w.id]}}function A(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function eb(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function tb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==sn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Bn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gn&&!A)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:M,maxSamples:y}}function nb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Zt,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,x=b*4,v=p.clippingState||null;c.value=v,v=h(g,d,x,f);for(let M=0;M!==x;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ib(s){let e=new WeakMap;function t(a,o){return o===Ac?a.mapping=gs:o===Tc&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ac||o===Tc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new rl(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ss=class extends La{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hs=4,Du=[.125,.215,.35,.446,.526,.582],Ri=20,ic=new Ss,Nu=new be,sc=null,rc=0,ac=0,oc=!1,Ti=(1+Math.sqrt(5))/2,is=1/Ti,Uu=[new P(-Ti,is,0),new P(Ti,is,0),new P(-is,0,Ti),new P(is,0,Ti),new P(0,Ti,-is),new P(0,Ti,is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,rc,ac),this._renderer.xr.enabled=oc,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Fi,format:sn,colorSpace:Ut,depthBuffer:!1},i=Ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sb(r)),this._blurMaterial=rb(r,e,t)}return i}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,n,i){let o=new bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nu),h.toneMapping=li,h.autoClear=!1;let f=new wt({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),g=new ke(new Vn,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Nu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):b===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;oa(i,b*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===gs||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Uu[(i-r-1)%Uu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let p=[],b=0;for(let T=0;T<Ri;++T){let A=T/_,S=Math.exp(-A*A/2);p.push(S),T===0?b+=S:T<m&&(b+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[i],M=3*v*(i>x-hs?i-x+hs:0),y=4*(this._cubeSize-v);oa(t,M,y,3*v,2*v),c.setRenderTarget(t),c.render(u,ic)}};function sb(s){let e=[],t=[],n=[],i=s,r=s-hs+1+Du.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-hs?c=Du[a-s+hs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let y=0;y<f;y++){let T=y%3*2/3-1,A=y>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];b.set(S,_*g*y),x.set(d,m*g*y);let w=[y,y,y,y,y,y];v.set(w,p*g*y)}let M=new ct;M.setAttribute("position",new st(b,_)),M.setAttribute("uv",new st(x,m)),M.setAttribute("faceIndex",new st(v,p)),e.push(M),i>hs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ou(s,e,t){let n=new _n(s,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function rb(s,e,t){let n=new Float32Array(Ri),i=new P(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Fu(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Bu(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ab(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ac||c===Tc,h=c===gs||c===_s;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Es(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Es(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ob(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cb(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,v=b.length;x<v;x+=3){let M=b[x+0],y=b[x+1],T=b[x+2];d.push(M,y,y,T,T,M)}}else if(g!==void 0){let b=g.array;_=g.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let M=x+0,y=x+1,T=x+2;d.push(M,y,y,T,T,M)}}else return;let m=new(Xd(d)?Ia:ka)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function lb(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ub(s,e,t){let n=new WeakMap,i=new qe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*M*4*u),T=new Pa(y,v,M,u);T.type=gn,T.needsUpdate=!0;let A=x*4;for(let w=0;w<u;w++){let E=m[w],k=p[w],D=b[w],I=v*M*4*w;for(let B=0;B<E.count;B++){let U=B*A;f===!0&&(i.fromBufferAttribute(E,B),y[I+U+0]=i.x,y[I+U+1]=i.y,y[I+U+2]=i.z,y[I+U+3]=0),g===!0&&(i.fromBufferAttribute(k,B),y[I+U+4]=i.x,y[I+U+5]=i.y,y[I+U+6]=i.z,y[I+U+7]=0),_===!0&&(i.fromBufferAttribute(D,B),y[I+U+8]=i.x,y[I+U+9]=i.y,y[I+U+10]=i.z,y[I+U+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new ne(v,M)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function db(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Na=class extends Ct{constructor(e,t,n,i,r,a,o,c,l,h=ds){if(h!==ds&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Pi),n===void 0&&h===xs&&(n=bs),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nt,this.minFilter=c!==void 0?c:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kd=new Ct,zu=new Na(1,1),$d=new Pa,Zd=new il,Jd=new Da,Hu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function Ds(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hu[i];if(r===void 0&&(r=new Float32Array(i),Hu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function At(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uo(s,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function fb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function pb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),At(t,e)}}function mb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),At(t,e)}}function gb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),At(t,e)}}function _b(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Xu.set(n),s.uniformMatrix2fv(this.addr,!1,Xu),At(t,n)}}function bb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Wu.set(n),s.uniformMatrix3fv(this.addr,!1,Wu),At(t,n)}}function xb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Gu.set(n),s.uniformMatrix4fv(this.addr,!1,Gu),At(t,n)}}function vb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),At(t,e)}}function Mb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),At(t,e)}}function wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),At(t,e)}}function Sb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Eb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),At(t,e)}}function Ab(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),At(t,e)}}function Tb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),At(t,e)}}function Rb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zu.compareFunction=Wd,r=zu):r=Kd,t.setTexture2D(e||r,i)}function Cb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zd,i)}function Pb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Jd,i)}function kb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$d,i)}function Ib(s){switch(s){case 5126:return fb;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return _b;case 35675:return bb;case 35676:return xb;case 5124:case 35670:return vb;case 35667:case 35671:return yb;case 35668:case 35672:return Mb;case 35669:case 35673:return wb;case 5125:return Sb;case 36294:return Eb;case 36295:return Ab;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return kb}}function Lb(s,e){s.uniform1fv(this.addr,e)}function Db(s,e){let t=Ds(e,this.size,2);s.uniform2fv(this.addr,t)}function Nb(s,e){let t=Ds(e,this.size,3);s.uniform3fv(this.addr,t)}function Ub(s,e){let t=Ds(e,this.size,4);s.uniform4fv(this.addr,t)}function Ob(s,e){let t=Ds(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Fb(s,e){let t=Ds(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Bb(s,e){let t=Ds(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zb(s,e){s.uniform1iv(this.addr,e)}function Hb(s,e){s.uniform2iv(this.addr,e)}function Vb(s,e){s.uniform3iv(this.addr,e)}function Gb(s,e){s.uniform4iv(this.addr,e)}function Wb(s,e){s.uniform1uiv(this.addr,e)}function Xb(s,e){s.uniform2uiv(this.addr,e)}function qb(s,e){s.uniform3uiv(this.addr,e)}function jb(s,e){s.uniform4uiv(this.addr,e)}function Yb(s,e,t){let n=this.cache,i=e.length,r=uo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Kd,r[a])}function Kb(s,e,t){let n=this.cache,i=e.length,r=uo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Zd,r[a])}function $b(s,e,t){let n=this.cache,i=e.length,r=uo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Jd,r[a])}function Zb(s,e,t){let n=this.cache,i=e.length,r=uo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||$d,r[a])}function Jb(s){switch(s){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Ub;case 35674:return Ob;case 35675:return Fb;case 35676:return Bb;case 5124:case 35670:return zb;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Zb}}var al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jb(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function qu(s,e){s.seq.push(e),s.map[e.id]=e}function Qb(s,e,t){let n=s.name,i=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){qu(t,l===void 0?new al(o,s,e):new ol(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new cl(o),qu(t,u)),t=u}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Qb(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ju(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var e0=37297,t0=0;function n0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yu=new Ne;function i0(s){He._getMatrix(Yu,He.workingColorSpace,s);let e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(s)){case ho:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ku(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+n0(s.getShaderSource(e),a)}else return i}function s0(s,e){let t=i0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r0(s,e){let t;switch(e){case gp:t="Linear";break;case _p:t="Reinhard";break;case bp:t="Cineon";break;case Bl:t="ACESFilmic";break;case vp:t="AgX";break;case yp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ca=new P;function a0(){He.getLuminanceCoefficients(ca);let s=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function c0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qs(s){return s!==""}function $u(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(s){return s.replace(h0,d0)}var u0=new Map;function d0(s,e){let t=Oe[e];if(t===void 0){let n=u0.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ll(t)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(s){return s.replace(f0,p0)}function p0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function g0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gs:case _s:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _s:e="ENVMAP_MODE_REFRACTION";break}return e}function b0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kd:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function x0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function v0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=m0(t),l=g0(t),h=_0(t),u=b0(t),d=x0(t),f=o0(t),g=c0(r),_=i.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Oe.tonemapping_pars_fragment:"",t.toneMapping!==li?r0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),a0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=ll(a),a=$u(a,t),a=Zu(a,t),o=ll(o),o=$u(o,t),o=Zu(o,t),a=Ju(a),o=Ju(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+a,v=b+p+o,M=ju(i,i.VERTEX_SHADER,x),y=ju(i,i.FRAGMENT_SHADER,v);i.attachShader(_,M),i.attachShader(_,y),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(E){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(M).trim(),I=i.getShaderInfoLog(y).trim(),B=!0,U=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,y);else{let K=Ku(i,M,"vertex"),V=Ku(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+K+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||I==="")&&(U=!1);U&&(E.diagnostics={runnable:B,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(M),i.deleteShader(y),A=new ps(i,_),S=l0(i,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,e0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=y,this}var y0=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ul(e),t.set(e,n)),n}},ul=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function M0(s,e,t,n,i,r,a){let o=new ur,c=new hl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,E,k,D){let I=k.fog,B=D.geometry,U=S.isMeshStandardMaterial?k.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),V=K&&K.mapping===co?K.image.height:null,ie=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=J!==void 0?J.length:0,fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let Fe,N,q,Q;if(ie){let Je=Mn[ie];Fe=Je.vertexShader,N=Je.fragmentShader}else Fe=S.vertexShader,N=S.fragmentShader,c.update(S),q=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let te=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,Be=D.isBatchedMesh===!0,ft=!!S.map,je=!!S.matcap,_t=!!K,H=!!S.aoMap,Qt=!!S.lightMap,Ge=!!S.bumpMap,We=!!S.normalMap,Ae=!!S.displacementMap,lt=!!S.emissiveMap,Ee=!!S.metalnessMap,L=!!S.roughnessMap,R=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,ee=S.iridescence>0,Y=S.sheen>0,Me=S.transmission>0,le=R&&!!S.anisotropyMap,pe=G&&!!S.clearcoatMap,Ye=G&&!!S.clearcoatNormalMap,se=G&&!!S.clearcoatRoughnessMap,me=ee&&!!S.iridescenceMap,Te=ee&&!!S.iridescenceThicknessMap,Re=Y&&!!S.sheenColorMap,ge=Y&&!!S.sheenRoughnessMap,Xe=!!S.specularMap,Ue=!!S.specularColorMap,rt=!!S.specularIntensityMap,O=Me&&!!S.transmissionMap,ce=Me&&!!S.thicknessMap,j=!!S.gradientMap,Z=!!S.alphaMap,de=S.alphaTest>0,he=!!S.alphaHash,Le=!!S.extensions,mt=li;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=s.toneMapping);let It={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Fe,fragmentShader:N,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Be,batchingColor:Be&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ut,alphaToCoverage:!!S.alphaToCoverage,map:ft,matcap:je,envMap:_t,envMapMode:_t&&K.mapping,envMapCubeUVHeight:V,aoMap:H,lightMap:Qt,bumpMap:Ge,normalMap:We,displacementMap:d&&Ae,emissiveMap:lt,normalMapObjectSpace:We&&S.normalMapType===Ap,normalMapTangentSpace:We&&S.normalMapType===Gd,metalnessMap:Ee,roughnessMap:L,anisotropy:R,anisotropyMap:le,clearcoat:G,clearcoatMap:pe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:se,dispersion:$,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:Te,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:Xe,specularColorMap:Ue,specularIntensityMap:rt,transmission:Me,transmissionMap:O,thicknessMap:ce,gradientMap:j,opaque:S.transparent===!1&&S.blending===ci&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:de,alphaHash:he,combine:S.combine,mapUv:ft&&_(S.map.channel),aoMapUv:H&&_(S.aoMap.channel),lightMapUv:Qt&&_(S.lightMap.channel),bumpMapUv:Ge&&_(S.bumpMap.channel),normalMapUv:We&&_(S.normalMap.channel),displacementMapUv:Ae&&_(S.displacementMap.channel),emissiveMapUv:lt&&_(S.emissiveMap.channel),metalnessMapUv:Ee&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:le&&_(S.anisotropyMap.channel),clearcoatMapUv:pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Xe&&_(S.specularMap.channel),specularColorMapUv:Ue&&_(S.specularColorMap.channel),specularIntensityMapUv:rt&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:ce&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(We||R),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(ft||Z),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:ft&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===et,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&He.getTransfer(S.emissiveMap.colorSpace)===et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yt,flipSided:S.side===Mt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(b(w,S),x(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let w=g[S.type],E;if(w){let k=Mn[w];E=Kl.clone(k.uniforms)}else E=S.uniforms;return E}function M(S,w){let E;for(let k=0,D=h.length;k<D;k++){let I=h[k];if(I.cacheKey===w){E=I,++E.usedTimes;break}}return E===void 0&&(E=new v0(s,w,S,r),h.push(E)),E}function y(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:A}}function w0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function S0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ed(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function td(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||S0),n.length>1&&n.sort(d||ed),i.length>1&&i.sort(d||ed)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function E0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new td,s.set(n,[a])):i>=r.length?(a=new td,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function A0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function T0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var R0=0;function C0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function P0(s){let e=new A0,t=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new Se,a=new Se;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,x=0,v=0,M=0,y=0,T=0;l.sort(C0);for(let S=0,w=l.length;S<w;S++){let E=l[S],k=E.color,D=E.intensity,I=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=k.r*D,u+=k.g*D,d+=k.b*D;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],D);T++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let K=E.shadow,V=t.get(E);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=U,f++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(k).multiplyScalar(D),U.distance=I,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[_]=U;let K=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,K.updateMatrices(E),E.castShadow&&y++),n.spotLightMatrix[_]=K.matrix,E.castShadow){let V=t.get(E);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=B,v++}_++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(k).multiplyScalar(D),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=U,m++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let K=E.shadow,V=t.get(E);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,x++}n.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(D),U.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=T,n.version=R0++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let x=l[p];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function nd(s){let e=new P0(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function k0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new nd(s),e.set(i,[o])):r>=a.length?(o=new nd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dl=class extends zt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends zt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function D0(s,e,t){let n=new dr,i=new ne,r=new ne,a=new qe,o=new dl({depthPacking:Ep}),c=new fl,l={},h=t.maxTextureSize,u={[En]:Mt,[Mt]:En,[yt]:yt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:I0,fragmentShader:L0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let p=this.type;this.render=function(y,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),k=s.state;k.setBlending(oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=p!==Nn&&this.type===Nn,I=p===Nn&&this.type!==Nn;for(let B=0,U=y.length;B<U;B++){let K=y[B],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ie=V.getFrameExtents();if(i.multiply(ie),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||D===!0||I===!0){let oe=this.type!==Nn?{minFilter:Nt,magFilter:Nt}:{};V.map!==null&&V.map.dispose(),V.map=new _n(i.x,i.y,oe),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let J=V.getViewportCount();for(let oe=0;oe<J;oe++){let fe=V.getViewport(oe);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),k.viewport(a),V.updateMatrices(K,oe),n=V.getFrustum(),v(T,A,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Nn&&b(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,w,E)};function b(y,T){let A=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(T,null,A,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(T,null,A,f,_,null)}function x(y,T,A,S){let w=null,E=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=w.uuid,D=T.uuid,I=l[k];I===void 0&&(I={},l[k]=I);let B=I[D];B===void 0&&(B=w.clone(),I[D]=B,T.addEventListener("dispose",M)),w=B}if(w.visible=T.visible,w.wireframe=T.wireframe,S===Nn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=s.properties.get(w);k.light=A}return w}function v(y,T,A,S,w){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===Nn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let D=e.update(y),I=y.material;if(Array.isArray(I)){let B=D.groups;for(let U=0,K=B.length;U<K;U++){let V=B[U],ie=I[V.materialIndex];if(ie&&ie.visible){let J=x(y,ie,S,w);y.onBeforeShadow(s,y,T,A,D,J,V),s.renderBufferDirect(A,null,D,J,y,V),y.onAfterShadow(s,y,T,A,D,J,V)}}}else if(I.visible){let B=x(y,I,S,w);y.onBeforeShadow(s,y,T,A,D,B,null),s.renderBufferDirect(A,null,D,B,y,null),y.onAfterShadow(s,y,T,A,D,B,null)}}let k=y.children;for(let D=0,I=k.length;D<I;D++)v(k[D],T,A,S,w)}function M(y){y.target.removeEventListener("dispose",M);for(let A in l){let S=l[A],w=y.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var N0={[xc]:vc,[yc]:Sc,[Mc]:Ec,[ms]:wc,[vc]:xc,[Sc]:yc,[Ec]:Mc,[wc]:ms};function U0(s,e){function t(){let O=!1,ce=new qe,j=null,Z=new qe(0,0,0,0);return{setMask:function(de){j!==de&&!O&&(s.colorMask(de,de,de,de),j=de)},setLocked:function(de){O=de},setClear:function(de,he,Le,mt,It){It===!0&&(de*=mt,he*=mt,Le*=mt),ce.set(de,he,Le,mt),Z.equals(ce)===!1&&(s.clearColor(de,he,Le,mt),Z.copy(ce))},reset:function(){O=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let O=!1,ce=!1,j=null,Z=null,de=null;return{setReversed:function(he){if(ce!==he){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let mt=de;de=null,this.setClear(mt)}ce=he},getReversed:function(){return ce},setTest:function(he){he?te(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(he){j!==he&&!O&&(s.depthMask(he),j=he)},setFunc:function(he){if(ce&&(he=N0[he]),Z!==he){switch(he){case xc:s.depthFunc(s.NEVER);break;case vc:s.depthFunc(s.ALWAYS);break;case yc:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case Mc:s.depthFunc(s.EQUAL);break;case wc:s.depthFunc(s.GEQUAL);break;case Sc:s.depthFunc(s.GREATER);break;case Ec:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=he}},setLocked:function(he){O=he},setClear:function(he){de!==he&&(ce&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){O=!1,j=null,Z=null,de=null,ce=!1}}}function i(){let O=!1,ce=null,j=null,Z=null,de=null,he=null,Le=null,mt=null,It=null;return{setTest:function(Je){O||(Je?te(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!O&&(s.stencilMask(Je),ce=Je)},setFunc:function(Je,hn,Tn){(j!==Je||Z!==hn||de!==Tn)&&(s.stencilFunc(Je,hn,Tn),j=Je,Z=hn,de=Tn)},setOp:function(Je,hn,Tn){(he!==Je||Le!==hn||mt!==Tn)&&(s.stencilOp(Je,hn,Tn),he=Je,Le=hn,mt=Tn)},setLocked:function(Je){O=Je},setClear:function(Je){It!==Je&&(s.clearStencil(Je),It=Je)},reset:function(){O=!1,ce=null,j=null,Z=null,de=null,he=null,Le=null,mt=null,It=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,x=null,v=null,M=null,y=null,T=new be(0,0,0),A=0,S=!1,w=null,E=null,k=null,D=null,I=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=K>=2);let ie=null,J={},oe=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),Fe=new qe().fromArray(oe),N=new qe().fromArray(fe);function q(O,ce,j,Z){let de=new Uint8Array(4),he=s.createTexture();s.bindTexture(O,he),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<j;Le++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ce+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}let Q={};Q[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(ms),Ge(!1),We(su),te(s.CULL_FACE),H(oi);function te(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function _e(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ie(O,ce){return u[O]!==ce?(s.bindFramebuffer(O,ce),u[O]=ce,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Be(O,ce){let j=f,Z=!1;if(O){j=d.get(ce),j===void 0&&(j=[],d.set(ce,j));let de=O.textures;if(j.length!==de.length||j[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Le=de.length;he<Le;he++)j[he]=s.COLOR_ATTACHMENT0+he;j.length=de.length,Z=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Z=!0);Z&&s.drawBuffers(j)}function ft(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let je={[wn]:s.FUNC_ADD,[Jf]:s.FUNC_SUBTRACT,[Qf]:s.FUNC_REVERSE_SUBTRACT};je[ep]=s.MIN,je[tp]=s.MAX;let _t={[np]:s.ZERO,[Oi]:s.ONE,[ip]:s.SRC_COLOR,[bc]:s.SRC_ALPHA,[lp]:s.SRC_ALPHA_SATURATE,[op]:s.DST_COLOR,[rp]:s.DST_ALPHA,[sp]:s.ONE_MINUS_SRC_COLOR,[or]:s.ONE_MINUS_SRC_ALPHA,[cp]:s.ONE_MINUS_DST_COLOR,[ap]:s.ONE_MINUS_DST_ALPHA,[hp]:s.CONSTANT_COLOR,[up]:s.ONE_MINUS_CONSTANT_COLOR,[dp]:s.CONSTANT_ALPHA,[fp]:s.ONE_MINUS_CONSTANT_ALPHA};function H(O,ce,j,Z,de,he,Le,mt,It,Je){if(O===oi){_===!0&&(_e(s.BLEND),_=!1);return}if(_===!1&&(te(s.BLEND),_=!0),O!==Rr){if(O!==m||Je!==S){if((p!==wn||v!==wn)&&(s.blendEquation(s.FUNC_ADD),p=wn,v=wn),Je)switch(O){case ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFunc(s.ONE,s.ONE);break;case ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case au:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case au:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,x=null,M=null,y=null,T.set(0,0,0),A=0,m=O,S=Je}return}de=de||ce,he=he||j,Le=Le||Z,(ce!==p||de!==v)&&(s.blendEquationSeparate(je[ce],je[de]),p=ce,v=de),(j!==b||Z!==x||he!==M||Le!==y)&&(s.blendFuncSeparate(_t[j],_t[Z],_t[he],_t[Le]),b=j,x=Z,M=he,y=Le),(mt.equals(T)===!1||It!==A)&&(s.blendColor(mt.r,mt.g,mt.b,It),T.copy(mt),A=It),m=O,S=!1}function Qt(O,ce){O.side===yt?_e(s.CULL_FACE):te(s.CULL_FACE);let j=O.side===Mt;ce&&(j=!j),Ge(j),O.blending===ci&&O.transparent===!1?H(oi):H(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Z=O.stencilWrite;o.setTest(Z),Z&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function We(O){O!==$f?(te(s.CULL_FACE),O!==E&&(O===su?s.cullFace(s.BACK):O===Zf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),E=O}function Ae(O){O!==k&&(U&&s.lineWidth(O),k=O)}function lt(O,ce,j){O?(te(s.POLYGON_OFFSET_FILL),(D!==ce||I!==j)&&(s.polygonOffset(ce,j),D=ce,I=j)):_e(s.POLYGON_OFFSET_FILL)}function Ee(O){O?te(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+B-1),ie!==O&&(s.activeTexture(O),ie=O)}function R(O,ce,j){j===void 0&&(ie===null?j=s.TEXTURE0+B-1:j=ie);let Z=J[j];Z===void 0&&(Z={type:void 0,texture:void 0},J[j]=Z),(Z.type!==O||Z.texture!==ce)&&(ie!==j&&(s.activeTexture(j),ie=j),s.bindTexture(O,ce||Q[O]),Z.type=O,Z.texture=ce)}function G(){let O=J[ie];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(O){Fe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Fe.copy(O))}function ge(O){N.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),N.copy(O))}function Xe(O,ce){let j=l.get(ce);j===void 0&&(j=new WeakMap,l.set(ce,j));let Z=j.get(O);Z===void 0&&(Z=s.getUniformBlockIndex(ce,O.name),j.set(O,Z))}function Ue(O,ce){let Z=l.get(ce).get(O);c.get(ce)!==Z&&(s.uniformBlockBinding(ce,Z,O.__bindingPointIndex),c.set(ce,Z))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,J={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,x=null,v=null,M=null,y=null,T=new be(0,0,0),A=0,S=!1,w=null,E=null,k=null,D=null,I=null,Fe.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:_e,bindFramebuffer:Ie,drawBuffers:Be,useProgram:ft,setBlending:H,setMaterial:Qt,setFlipSided:Ge,setCullFace:We,setLineWidth:Ae,setPolygonOffset:lt,setScissorTest:Ee,activeTexture:L,bindTexture:R,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:me,texImage3D:Te,updateUBOMapping:Xe,uniformBlockBinding:Ue,texStorage2D:Ye,texStorage3D:se,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Re,viewport:ge,reset:rt}}function id(s,e,t,n){let i=O0(n);switch(t){case Ud:return s*e;case Fd:return s*e;case Bd:return s*e*2;case Wl:return s*e/i.components*i.byteLength;case Xl:return s*e/i.components*i.byteLength;case zd:return s*e*2/i.components*i.byteLength;case ql:return s*e*2/i.components*i.byteLength;case Od:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case jl:return s*e*4/i.components*i.byteLength;case Ma:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:case kc:return Math.max(s,16)*Math.max(e,8)/4;case Rc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Ic:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Kc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Hd:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O0(s){switch(s){case Bn:case Ld:return{byteLength:1,components:1};case lr:case Dd:case Fi:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case Pi:case Hl:case gn:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function F0(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):hr("canvas")}function _(L,R,G){let $=1,ee=Ee(L);if((ee.width>G||ee.height>G)&&($=G/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Y=Math.floor($*ee.width),Me=Math.floor($*ee.height);u===void 0&&(u=g(Y,Me));let le=R?g(Y,Me):u;return le.width=Y,le.height=Me,le.getContext("2d").drawImage(L,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Me+")."),le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,R,G,$,ee=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=R;if(R===s.RED&&(G===s.FLOAT&&(Y=s.R32F),G===s.HALF_FLOAT&&(Y=s.R16F),G===s.UNSIGNED_BYTE&&(Y=s.R8)),R===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.R8UI),G===s.UNSIGNED_SHORT&&(Y=s.R16UI),G===s.UNSIGNED_INT&&(Y=s.R32UI),G===s.BYTE&&(Y=s.R8I),G===s.SHORT&&(Y=s.R16I),G===s.INT&&(Y=s.R32I)),R===s.RG&&(G===s.FLOAT&&(Y=s.RG32F),G===s.HALF_FLOAT&&(Y=s.RG16F),G===s.UNSIGNED_BYTE&&(Y=s.RG8)),R===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RG8UI),G===s.UNSIGNED_SHORT&&(Y=s.RG16UI),G===s.UNSIGNED_INT&&(Y=s.RG32UI),G===s.BYTE&&(Y=s.RG8I),G===s.SHORT&&(Y=s.RG16I),G===s.INT&&(Y=s.RG32I)),R===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),G===s.UNSIGNED_INT&&(Y=s.RGB32UI),G===s.BYTE&&(Y=s.RGB8I),G===s.SHORT&&(Y=s.RGB16I),G===s.INT&&(Y=s.RGB32I)),R===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),G===s.UNSIGNED_INT&&(Y=s.RGBA32UI),G===s.BYTE&&(Y=s.RGBA8I),G===s.SHORT&&(Y=s.RGBA16I),G===s.INT&&(Y=s.RGBA32I)),R===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),R===s.RGBA){let Me=ee?ho:He.getTransfer($);G===s.FLOAT&&(Y=s.RGBA32F),G===s.HALF_FLOAT&&(Y=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Y=Me===et?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(L,R){let G;return L?R===null||R===Pi||R===bs?G=s.DEPTH24_STENCIL8:R===gn?G=s.DEPTH32F_STENCIL8:R===lr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Pi||R===bs?G=s.DEPTH_COMPONENT24:R===gn?G=s.DEPTH_COMPONENT32F:R===lr&&(G=s.DEPTH_COMPONENT16),G}function M(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nt&&L.minFilter!==Gt?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function y(L){let R=L.target;R.removeEventListener("dispose",y),A(R),R.isVideoTexture&&h.delete(R)}function T(L){let R=L.target;R.removeEventListener("dispose",T),w(R)}function A(L){let R=n.get(L);if(R.__webglInit===void 0)return;let G=L.source,$=d.get(G);if($){let ee=$[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(L),Object.keys($).length===0&&d.delete(G)}n.remove(L)}function S(L){let R=n.get(L);s.deleteTexture(R.__webglTexture);let G=L.source,$=d.get(G);delete $[R.__cacheKey],a.memory.textures--}function w(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let ee=0;ee<R.__webglFramebuffer[$].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[$][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)s.deleteFramebuffer(R.__webglFramebuffer[$]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=L.textures;for(let $=0,ee=G.length;$<ee;$++){let Y=n.get(G[$]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(L)}let E=0;function k(){E=0}function D(){let L=E;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),E+=1,L}function I(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function B(L,R){let G=n.get(L);if(L.isVideoTexture&&Ae(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,L,R);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+R)}function U(L,R){let G=n.get(L);if(L.version>0&&G.__version!==L.version){N(G,L,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+R)}function K(L,R){let G=n.get(L);if(L.version>0&&G.__version!==L.version){N(G,L,R);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+R)}function V(L,R){let G=n.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+R)}let ie={[Ci]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},J={[Nt]:s.NEAREST,[zl]:s.NEAREST_MIPMAP_NEAREST,[ls]:s.NEAREST_MIPMAP_LINEAR,[Gt]:s.LINEAR,[er]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},oe={[Tp]:s.NEVER,[Lp]:s.ALWAYS,[Rp]:s.LESS,[Wd]:s.LEQUAL,[Cp]:s.EQUAL,[Ip]:s.GEQUAL,[Pp]:s.GREATER,[kp]:s.NOTEQUAL};function fe(L,R){if(R.type===gn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Gt||R.magFilter===er||R.magFilter===ls||R.magFilter===Sn||R.minFilter===Gt||R.minFilter===er||R.minFilter===ls||R.minFilter===Sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ie[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ie[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ie[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,J[R.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Nt||R.minFilter!==ls&&R.minFilter!==Sn||R.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Fe(L,R){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",y));let $=R.source,ee=d.get($);ee===void 0&&(ee={},d.set($,ee));let Y=I(R);if(Y!==L.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[Y].usedTimes++;let Me=ee[L.__cacheKey];Me!==void 0&&(ee[L.__cacheKey].usedTimes--,Me.usedTimes===0&&S(R)),L.__cacheKey=Y,L.__webglTexture=ee[Y].texture}return G}function N(L,R,G){let $=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=s.TEXTURE_3D);let ee=Fe(L,R),Y=R.source;t.bindTexture($,L.__webglTexture,s.TEXTURE0+G);let Me=n.get(Y);if(Y.version!==Me.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);let le=He.getPrimaries(He.workingColorSpace),pe=R.colorSpace===si?null:He.getPrimaries(R.colorSpace),Ye=R.colorSpace===si||le===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let se=_(R.image,!1,i.maxTextureSize);se=lt(R,se);let me=r.convert(R.format,R.colorSpace),Te=r.convert(R.type),Re=x(R.internalFormat,me,Te,R.colorSpace,R.isVideoTexture);fe($,R);let ge,Xe=R.mipmaps,Ue=R.isVideoTexture!==!0,rt=Me.__version===void 0||ee===!0,O=Y.dataReady,ce=M(R,se);if(R.isDepthTexture)Re=v(R.format===xs,R.type),rt&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,me,Te,null));else if(R.isDataTexture)if(Xe.length>0){Ue&&rt&&t.texStorage2D(s.TEXTURE_2D,ce,Re,Xe[0].width,Xe[0].height);for(let j=0,Z=Xe.length;j<Z;j++)ge=Xe[j],Ue?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,Te,ge.data):t.texImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,me,Te,ge.data);R.generateMipmaps=!1}else Ue?(rt&&t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,me,Te,se.data)):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,me,Te,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ue&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,Xe[0].width,Xe[0].height,se.depth);for(let j=0,Z=Xe.length;j<Z;j++)if(ge=Xe[j],R.format!==sn)if(me!==null)if(Ue){if(O)if(R.layerUpdates.size>0){let de=id(ge.width,ge.height,R.format,R.type);for(let he of R.layerUpdates){let Le=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,he,ge.width,ge.height,1,me,Le)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,se.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Re,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,se.depth,me,Te,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Re,ge.width,ge.height,se.depth,0,me,Te,ge.data)}else{Ue&&rt&&t.texStorage2D(s.TEXTURE_2D,ce,Re,Xe[0].width,Xe[0].height);for(let j=0,Z=Xe.length;j<Z;j++)ge=Xe[j],R.format!==sn?me!==null?Ue?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,Te,ge.data):t.texImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,me,Te,ge.data)}else if(R.isDataArrayTexture)if(Ue){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,se.width,se.height,se.depth),O)if(R.layerUpdates.size>0){let j=id(se.width,se.height,R.format,R.type);for(let Z of R.layerUpdates){let de=se.data.subarray(Z*j/se.data.BYTES_PER_ELEMENT,(Z+1)*j/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,me,Te,de)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Te,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,me,Te,se.data);else if(R.isData3DTexture)Ue?(rt&&t.texStorage3D(s.TEXTURE_3D,ce,Re,se.width,se.height,se.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Te,se.data)):t.texImage3D(s.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,me,Te,se.data);else if(R.isFramebufferTexture){if(rt)if(Ue)t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height);else{let j=se.width,Z=se.height;for(let de=0;de<ce;de++)t.texImage2D(s.TEXTURE_2D,de,Re,j,Z,0,me,Te,null),j>>=1,Z>>=1}}else if(Xe.length>0){if(Ue&&rt){let j=Ee(Xe[0]);t.texStorage2D(s.TEXTURE_2D,ce,Re,j.width,j.height)}for(let j=0,Z=Xe.length;j<Z;j++)ge=Xe[j],Ue?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,me,Te,ge):t.texImage2D(s.TEXTURE_2D,j,Re,me,Te,ge);R.generateMipmaps=!1}else if(Ue){if(rt){let j=Ee(se);t.texStorage2D(s.TEXTURE_2D,ce,Re,j.width,j.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Te,se)}else t.texImage2D(s.TEXTURE_2D,0,Re,me,Te,se);m(R)&&p($),Me.__version=Y.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function q(L,R,G){if(R.image.length!==6)return;let $=Fe(L,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);let Y=n.get(ee);if(ee.version!==Y.__version||$===!0){t.activeTexture(s.TEXTURE0+G);let Me=He.getPrimaries(He.workingColorSpace),le=R.colorSpace===si?null:He.getPrimaries(R.colorSpace),pe=R.colorSpace===si||Me===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ye=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!Ye&&!se?me[Z]=_(R.image[Z],!0,i.maxCubemapSize):me[Z]=se?R.image[Z].image:R.image[Z],me[Z]=lt(R,me[Z]);let Te=me[0],Re=r.convert(R.format,R.colorSpace),ge=r.convert(R.type),Xe=x(R.internalFormat,Re,ge,R.colorSpace),Ue=R.isVideoTexture!==!0,rt=Y.__version===void 0||$===!0,O=ee.dataReady,ce=M(R,Te);fe(s.TEXTURE_CUBE_MAP,R);let j;if(Ye){Ue&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Xe,Te.width,Te.height);for(let Z=0;Z<6;Z++){j=me[Z].mipmaps;for(let de=0;de<j.length;de++){let he=j[de];R.format!==sn?Re!==null?Ue?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Re,ge,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,he.width,he.height,0,Re,ge,he.data)}}}else{if(j=R.mipmaps,Ue&&rt){j.length>0&&ce++;let Z=Ee(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){Ue?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,Re,ge,me[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,me[Z].width,me[Z].height,0,Re,ge,me[Z].data);for(let de=0;de<j.length;de++){let Le=j[de].image[Z].image;Ue?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Le.width,Le.height,Re,ge,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,Le.width,Le.height,0,Re,ge,Le.data)}}else{Ue?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,ge,me[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Re,ge,me[Z]);for(let de=0;de<j.length;de++){let he=j[de];Ue?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Re,ge,he.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,Re,ge,he.image[Z])}}}m(R)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Q(L,R,G,$,ee,Y){let Me=r.convert(G.format,G.colorSpace),le=r.convert(G.type),pe=x(G.internalFormat,Me,le,G.colorSpace),Ye=n.get(R),se=n.get(G);if(se.__renderTarget=R,!Ye.__hasExternalTextures){let me=Math.max(1,R.width>>Y),Te=Math.max(1,R.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,pe,me,Te,R.depth,0,Me,le,null):t.texImage2D(ee,Y,pe,me,Te,0,Me,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),We(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,ee,se.__webglTexture,0,Ge(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,ee,se.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(L,R,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let $=R.depthTexture,ee=$&&$.isDepthTexture?$.type:null,Y=v(R.stencilBuffer,ee),Me=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=Ge(R);We(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Y,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Y,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Y,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,L)}else{let $=R.textures;for(let ee=0;ee<$.length;ee++){let Y=$[ee],Me=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),pe=x(Y.internalFormat,Me,le,Y.colorSpace),Ye=Ge(R);G&&We(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,pe,R.width,R.height):We(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let ee=$.__webglTexture,Y=Ge(R);if(R.depthTexture.format===ds)We(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(R.depthTexture.format===xs)We(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(L){let R=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let $=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){let ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=$}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");_e(R.__webglFramebuffer,L)}else if(G){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=s.createRenderbuffer(),te(R.__webglDepthbuffer[$],L,!1);else{let ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),te(R.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(L,R,G){let $=n.get(L);R!==void 0&&Q($.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ie(L)}function ft(L){let R=L.texture,G=n.get(L),$=n.get(R);L.addEventListener("dispose",T);let ee=L.textures,Y=L.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=R.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[le]=[];for(let pe=0;pe<R.mipmaps.length;pe++)G.__webglFramebuffer[le][pe]=s.createFramebuffer()}else G.__webglFramebuffer[le]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)G.__webglFramebuffer[le]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Me)for(let le=0,pe=ee.length;le<pe;le++){let Ye=n.get(ee[le]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&We(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let pe=ee[le];G.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[le]);let Ye=r.convert(pe.format,pe.colorSpace),se=r.convert(pe.type),me=x(pe.internalFormat,Ye,se,pe.colorSpace,L.isXRRenderTarget===!0),Te=Ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,me,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,G.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),te(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),fe(s.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q(G.__webglFramebuffer[le][pe],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else Q(G.__webglFramebuffer[le],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let le=0,pe=ee.length;le<pe;le++){let Ye=ee[le],se=n.get(Ye);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),fe(s.TEXTURE_2D,Ye),Q(G.__webglFramebuffer,L,Ye,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,0),m(Ye)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,$.__webglTexture),fe(le,R),R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q(G.__webglFramebuffer[pe],L,R,s.COLOR_ATTACHMENT0,le,pe);else Q(G.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,le,0);m(R)&&p(le),t.unbindTexture()}L.depthBuffer&&Ie(L)}function je(L){let R=L.textures;for(let G=0,$=R.length;G<$;G++){let ee=R[G];if(m(ee)){let Y=b(L),Me=n.get(ee).__webglTexture;t.bindTexture(Y,Me),p(Y),t.unbindTexture()}}}let _t=[],H=[];function Qt(L){if(L.samples>0){if(We(L)===!1){let R=L.textures,G=L.width,$=L.height,ee=s.COLOR_BUFFER_BIT,Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(L),le=R.length>1;if(le)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let Ye=n.get(R[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,G,$,0,0,G,$,ee,s.NEAREST),c===!0&&(_t.length=0,H.length=0,_t.push(s.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_t.push(Y),H.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let Ye=n.get(R[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ge(L){return Math.min(i.maxSamples,L.samples)}function We(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ae(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function lt(L,R){let G=L.colorSpace,$=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Ut&&G!==si&&(He.getTransfer(G)===et?($!==sn||ee!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=We}function B0(s,e){function t(n,i=si){let r,a=He.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return s.BYTE;if(n===Dd)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===Hl)return s.INT;if(n===Pi)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Fi)return s.HALF_FLOAT;if(n===Ud)return s.ALPHA;if(n===Od)return s.RGB;if(n===sn)return s.RGBA;if(n===Fd)return s.LUMINANCE;if(n===Bd)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===xs)return s.DEPTH_STENCIL;if(n===Wl)return s.RED;if(n===Xl)return s.RED_INTEGER;if(n===zd)return s.RG;if(n===ql)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Ma||n===wa||n===Sa||n===Ea)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Lc)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===jc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Kc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===Zc||n===Jc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var pl=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ct,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:H0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends zn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new ml,m=t.getContextAttributes(),p=null,b=null,x=[],v=[],M=new ne,y=null,T=new bt;T.viewport=new qe;let A=new bt;A.viewport=new qe;let S=[T,A],w=new pl,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=x[N];return q===void 0&&(q=new ir,x[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=x[N];return q===void 0&&(q=new ir,x[N]=q),q.getGripSpace()},this.getHand=function(N){let q=x[N];return q===void 0&&(q=new ir,x[N]=q),q.getHandSpace()};function D(N){let q=v.indexOf(N.inputSource);if(q===-1)return;let Q=x[q];Q!==void 0&&(Q.update(N.inputSource,N.frame,l||a),Q.dispatchEvent({type:N.type,data:N.inputSource}))}function I(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",B);for(let N=0;N<x.length;N++){let q=v[N];q!==null&&(v[N]=null,x[N].disconnect(q))}E=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",I),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _n(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,Q=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?xs:ds,Q=m.stencil?bs:Pi);let _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new _n(d.textureWidth,d.textureHeight,{format:sn,type:Bn,depthTexture:new Na(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(N){for(let q=0;q<N.removed.length;q++){let Q=N.removed[q],te=v.indexOf(Q);te>=0&&(v[te]=null,x[te].disconnect(Q))}for(let q=0;q<N.added.length;q++){let Q=N.added[q],te=v.indexOf(Q);if(te===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=v.length){v.push(Q),te=Ie;break}else if(v[Ie]===null){v[Ie]=Q,te=Ie;break}if(te===-1)break}let _e=x[te];_e&&_e.connect(Q)}}let U=new P,K=new P;function V(N,q,Q){U.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(Q.matrixWorld);let te=U.distanceTo(K),_e=q.projectionMatrix.elements,Ie=Q.projectionMatrix.elements,Be=_e[14]/(_e[10]-1),ft=_e[14]/(_e[10]+1),je=(_e[9]+1)/_e[5],_t=(_e[9]-1)/_e[5],H=(_e[8]-1)/_e[0],Qt=(Ie[8]+1)/Ie[0],Ge=Be*H,We=Be*Qt,Ae=te/(-H+Qt),lt=Ae*-H;if(q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(lt),N.translateZ(Ae),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),_e[10]===-1)N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ee=Be+Ae,L=ft+Ae,R=Ge-lt,G=We+(te-lt),$=je*ft/L*Ee,ee=_t*ft/L*Ee;N.projectionMatrix.makePerspective(R,G,$,ee,Ee,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ie(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let q=N.near,Q=N.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),w.near=A.near=T.near=q,w.far=A.far=T.far=Q,(E!==w.near||k!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,k=w.far),T.layers.mask=N.layers.mask|2,A.layers.mask=N.layers.mask|4,w.layers.mask=T.layers.mask|A.layers.mask;let te=N.parent,_e=w.cameras;ie(w,te);for(let Ie=0;Ie<_e.length;Ie++)ie(_e[Ie],te);_e.length===2?V(w,T,A):w.projectionMatrix.copy(T.projectionMatrix),J(N,w,te)};function J(N,q,Q){Q===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(Q.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ms*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let oe=null;function fe(N,q){if(h=q.getViewerPose(l||a),g=q,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let te=!1;Q.length!==w.cameras.length&&(w.cameras.length=0,te=!0);for(let Ie=0;Ie<Q.length;Ie++){let Be=Q[Ie],ft=null;if(f!==null)ft=f.getViewport(Be);else{let _t=u.getViewSubImage(d,Be);ft=_t.viewport,Ie===0&&(e.setRenderTargetTextures(b,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(b))}let je=S[Ie];je===void 0&&(je=new bt,je.layers.enable(Ie),je.viewport=new qe,S[Ie]=je),je.matrix.fromArray(Be.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Be.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Ie===0&&(w.matrix.copy(je.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),te===!0&&w.cameras.push(je)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Ie=u.getDepthInformation(Q[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,i.renderState)}}for(let Q=0;Q<x.length;Q++){let te=v[Q],_e=x[Q];te!==null&&_e!==void 0&&_e.update(te,q,l||a)}oe&&oe(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Fe=new Yd;Fe.setAnimationLoop(fe),this.setAnimationLoop=function(N){oe=N},this.dispose=function(){}}},Ai=new An,G0=new Se;function W0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,v=b.envMapRotation;x&&(m.envMap.value=x,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Ai)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X0(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){let v=x.program;n.uniformBlockBinding(b,v)}function l(b,x){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(b,M);let y=e.render.frame;r[b.id]!==y&&(d(b),r[b.id]=y)}function h(b){let x=u();b.__bindingPointIndex=x;let v=s.createBuffer(),M=b.__size,y=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=i[b.id],v=b.uniforms,M=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,T=v.length;y<T;y++){let A=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,w=A.length;S<w;S++){let E=A[S];if(f(E,y,S,M)===!0){let k=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],I=0;for(let B=0;B<D.length;B++){let U=D[B],K=_(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,k+I,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,x,v,M){let y=b.value,T=x+"_"+v;if(M[T]===void 0)return typeof y=="number"||typeof y=="boolean"?M[T]=y:M[T]=y.clone(),!0;{let A=M[T];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[T]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function g(b){let x=b.uniforms,v=0,M=16;for(let T=0,A=x.length;T<A;T++){let S=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,E=S.length;w<E;w++){let k=S[w],D=Array.isArray(k.value)?k.value:[k.value];for(let I=0,B=D.length;I<B;I++){let U=D[I],K=_(U),V=v%M,ie=V%K.boundary,J=V+ie;v+=ie,J!==0&&M-J<K.storage&&(v+=M-J),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=K.storage}}}let y=v%M;return y>0&&(v+=M-y),b.__size=v,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ua=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=it,this.toneMapping=li,this.toneMappingExposure=1;let v=this,M=!1,y=0,T=0,A=null,S=-1,w=null,E=new qe,k=new qe,D=null,I=new be(0),B=0,U=t.width,K=t.height,V=1,ie=null,J=null,oe=new qe(0,0,U,K),fe=new qe(0,0,U,K),Fe=!1,N=new dr,q=!1,Q=!1,te=new Se,_e=new Se,Ie=new P,Be=new qe,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function _t(){return A===null?V:1}let H=n;function Qt(C,F){return t.getContext(C,F)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ol}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),H===null){let F="webgl2";if(H=Qt(F,C),H===null)throw Qt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ge,We,Ae,lt,Ee,L,R,G,$,ee,Y,Me,le,pe,Ye,se,me,Te,Re,ge,Xe,Ue,rt,O;function ce(){Ge=new ob(H),Ge.init(),Ue=new B0(H,Ge),We=new tb(H,Ge,e,Ue),Ae=new U0(H,Ge),We.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),lt=new hb(H),Ee=new w0,L=new F0(H,Ge,Ae,Ee,We,Ue,lt),R=new ib(v),G=new ab(v),$=new _m(H),rt=new Q_(H,$),ee=new cb(H,$,lt,rt),Y=new db(H,ee,$,lt),Re=new ub(H,We,L),se=new nb(Ee),Me=new M0(v,R,G,Ge,We,rt,se),le=new W0(v,Ee),pe=new E0,Ye=new k0(Ge),Te=new J_(v,R,G,Ae,Y,f,c),me=new D0(v,Y,We),O=new X0(H,lt,We,Ae),ge=new eb(H,Ge,lt),Xe=new lb(H,Ge,lt),lt.programs=Me.programs,v.capabilities=We,v.extensions=Ge,v.properties=Ee,v.renderLists=pe,v.shadowMap=me,v.state=Ae,v.info=lt}ce();let j=new gl(v,H);this.xr=j,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=Ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(U,K,!1))},this.getSize=function(C){return C.set(U,K)},this.setSize=function(C,F,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,K=F,t.width=Math.floor(C*V),t.height=Math.floor(F*V),W===!0&&(t.style.width=C+"px",t.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(U*V,K*V).floor()},this.setDrawingBufferSize=function(C,F,W){U=C,K=F,V=W,t.width=Math.floor(C*W),t.height=Math.floor(F*W),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,F,W,X){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,F,W,X),Ae.viewport(E.copy(oe).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,F,W,X){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,F,W,X),Ae.scissor(k.copy(fe).multiplyScalar(V).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){Ae.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(C=!0,F=!0,W=!0){let X=0;if(C){let z=!1;if(A!==null){let re=A.texture.format;z=re===jl||re===ql||re===Xl}if(z){let re=A.texture.type,ue=re===Bn||re===Pi||re===lr||re===bs||re===Vl||re===Gl,xe=Te.getClearColor(),ve=Te.getClearAlpha(),Pe=xe.r,De=xe.g,ye=xe.b;ue?(g[0]=Pe,g[1]=De,g[2]=ye,g[3]=ve,H.clearBufferuiv(H.COLOR,0,g)):(_[0]=Pe,_[1]=De,_[2]=ye,_[3]=ve,H.clearBufferiv(H.COLOR,0,_))}else X|=H.COLOR_BUFFER_BIT}F&&(X|=H.DEPTH_BUFFER_BIT),W&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Ye.dispose(),Ee.dispose(),R.dispose(),G.dispose(),Y.dispose(),rt.dispose(),O.dispose(),Me.dispose(),j.dispose(),j.removeEventListener("sessionstart",Hh),j.removeEventListener("sessionend",Vh),mi.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=lt.autoReset,F=me.enabled,W=me.autoUpdate,X=me.needsUpdate,z=me.type;ce(),lt.autoReset=C,me.enabled=F,me.autoUpdate=W,me.needsUpdate=X,me.type=z}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Le(C){let F=C.target;F.removeEventListener("dispose",Le),mt(F)}function mt(C){It(C),Ee.remove(C)}function It(C){let F=Ee.get(C).programs;F!==void 0&&(F.forEach(function(W){Me.releaseProgram(W)}),C.isShaderMaterial&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,W,X,z,re){F===null&&(F=ft);let ue=z.isMesh&&z.matrixWorld.determinant()<0,xe=Cf(C,F,W,X,z);Ae.setMaterial(X,ue);let ve=W.index,Pe=1;if(X.wireframe===!0){if(ve=ee.getWireframeAttribute(W),ve===void 0)return;Pe=2}let De=W.drawRange,ye=W.attributes.position,Ke=De.start*Pe,at=(De.start+De.count)*Pe;re!==null&&(Ke=Math.max(Ke,re.start*Pe),at=Math.min(at,(re.start+re.count)*Pe)),ve!==null?(Ke=Math.max(Ke,0),at=Math.min(at,ve.count)):ye!=null&&(Ke=Math.max(Ke,0),at=Math.min(at,ye.count));let ht=at-Ke;if(ht<0||ht===1/0)return;rt.setup(z,X,xe,W,ve);let Vt,$e=ge;if(ve!==null&&(Vt=$.get(ve),$e=Xe,$e.setIndex(Vt)),z.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*_t()),$e.setMode(H.LINES)):$e.setMode(H.TRIANGLES);else if(z.isLine){let we=X.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*_t()),z.isLineSegments?$e.setMode(H.LINES):z.isLineLoop?$e.setMode(H.LINE_LOOP):$e.setMode(H.LINE_STRIP)}else z.isPoints?$e.setMode(H.POINTS):z.isSprite&&$e.setMode(H.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)$e.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))$e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let we=z._multiDrawStarts,Rn=z._multiDrawCounts,Ze=z._multiDrawCount,un=ve?$.get(ve).bytesPerElement:1,Hi=Ee.get(X).currentProgram.getUniforms();for(let Yt=0;Yt<Ze;Yt++)Hi.setValue(H,"_gl_DrawID",Yt),$e.render(we[Yt]/un,Rn[Yt])}else if(z.isInstancedMesh)$e.renderInstances(Ke,ht,z.count);else if(W.isInstancedBufferGeometry){let we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rn=Math.min(W.instanceCount,we);$e.renderInstances(Ke,ht,Rn)}else $e.render(Ke,ht)};function Je(C,F,W){C.transparent===!0&&C.side===yt&&C.forceSinglePass===!1?(C.side=Mt,C.needsUpdate=!0,Ur(C,F,W),C.side=En,C.needsUpdate=!0,Ur(C,F,W),C.side=yt):Ur(C,F,W)}this.compile=function(C,F,W=null){W===null&&(W=C),p=Ye.get(W),p.init(F),x.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let ue=0;ue<re.length;ue++){let xe=re[ue];Je(xe,W,z),X.add(xe)}else Je(re,W,z),X.add(re)}),x.pop(),p=null,X},this.compileAsync=function(C,F,W=null){let X=this.compile(C,F,W);return new Promise(z=>{function re(){if(X.forEach(function(ue){Ee.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){z(C);return}setTimeout(re,10)}Ge.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let hn=null;function Tn(C){hn&&hn(C)}function Hh(){mi.stop()}function Vh(){mi.start()}let mi=new Yd;mi.setAnimationLoop(Tn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(C){hn=C,j.setAnimationLoop(C),C===null?mi.stop():mi.start()},j.addEventListener("sessionstart",Hh),j.addEventListener("sessionend",Vh),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,F,A),p=Ye.get(C,x.length),p.init(F),x.push(p),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),N.setFromProjectionMatrix(_e),Q=this.localClippingEnabled,q=se.init(this.clippingPlanes,Q),m=pe.get(C,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&Po(re,F,-1/0,v.sortObjects)}Po(C,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,J),je=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,je&&Te.addToRenderList(m,C),this.info.render.frame++,q===!0&&se.beginShadows();let W=p.state.shadowsArray;me.render(W,C,F),q===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){let re=F.cameras;if(z.length>0)for(let ue=0,xe=re.length;ue<xe;ue++){let ve=re[ue];Wh(X,z,C,ve)}je&&Te.render(C);for(let ue=0,xe=re.length;ue<xe;ue++){let ve=re[ue];Gh(m,C,ve,ve.viewport)}}else z.length>0&&Wh(X,z,C,F),je&&Te.render(C),Gh(m,C,F);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,F),rt.resetDefaultState(),S=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Po(C,F,W,X){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||N.intersectsSprite(C)){X&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let ue=Y.update(C),xe=C.material;xe.visible&&m.push(C,ue,xe,W,Be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||N.intersectsObject(C))){let ue=Y.update(C),xe=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Be.copy(ue.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(xe)){let ve=ue.groups;for(let Pe=0,De=ve.length;Pe<De;Pe++){let ye=ve[Pe],Ke=xe[ye.materialIndex];Ke&&Ke.visible&&m.push(C,ue,Ke,W,Be.z,ye)}}else xe.visible&&m.push(C,ue,xe,W,Be.z,null)}}let re=C.children;for(let ue=0,xe=re.length;ue<xe;ue++)Po(re[ue],F,W,X)}function Gh(C,F,W,X){let z=C.opaque,re=C.transmissive,ue=C.transparent;p.setupLightsView(W),q===!0&&se.setGlobalState(v.clippingPlanes,W),X&&Ae.viewport(E.copy(X)),z.length>0&&Nr(z,F,W),re.length>0&&Nr(re,F,W),ue.length>0&&Nr(ue,F,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Wh(C,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Fi:Bn,minFilter:Sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let re=p.state.transmissionRenderTarget[X.id],ue=X.viewport||E;re.setSize(ue.z,ue.w);let xe=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(I),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),je&&Te.render(W);let ve=v.toneMapping;v.toneMapping=li;let Pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),q===!0&&se.setGlobalState(v.clippingPlanes,X),Nr(C,W,X),L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ye=0,Ke=F.length;ye<Ke;ye++){let at=F[ye],ht=at.object,Vt=at.geometry,$e=at.material,we=at.group;if($e.side===yt&&ht.layers.test(X.layers)){let Rn=$e.side;$e.side=Mt,$e.needsUpdate=!0,Xh(ht,W,X,Vt,$e,we),$e.side=Rn,$e.needsUpdate=!0,De=!0}}De===!0&&(L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re))}v.setRenderTarget(xe),v.setClearColor(I,B),Pe!==void 0&&(X.viewport=Pe),v.toneMapping=ve}function Nr(C,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,re=C.length;z<re;z++){let ue=C[z],xe=ue.object,ve=ue.geometry,Pe=X===null?ue.material:X,De=ue.group;xe.layers.test(W.layers)&&Xh(xe,F,W,ve,Pe,De)}}function Xh(C,F,W,X,z,re){C.onBeforeRender(v,F,W,X,z,re),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(v,F,W,X,C,re),z.transparent===!0&&z.side===yt&&z.forceSinglePass===!1?(z.side=Mt,z.needsUpdate=!0,v.renderBufferDirect(W,F,X,z,C,re),z.side=En,z.needsUpdate=!0,v.renderBufferDirect(W,F,X,z,C,re),z.side=yt):v.renderBufferDirect(W,F,X,z,C,re),C.onAfterRender(v,F,W,X,z,re)}function Ur(C,F,W){F.isScene!==!0&&(F=ft);let X=Ee.get(C),z=p.state.lights,re=p.state.shadowsArray,ue=z.state.version,xe=Me.getParameters(C,z.state,re,F,W),ve=Me.getProgramCacheKey(xe),Pe=X.programs;X.environment=C.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(C.isMeshStandardMaterial?G:R).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Pe===void 0&&(C.addEventListener("dispose",Le),Pe=new Map,X.programs=Pe);let De=Pe.get(ve);if(De!==void 0){if(X.currentProgram===De&&X.lightsStateVersion===ue)return jh(C,xe),De}else xe.uniforms=Me.getUniforms(C),C.onBeforeCompile(xe,v),De=Me.acquireProgram(xe,ve),Pe.set(ve,De),X.uniforms=xe.uniforms;let ye=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ye.clippingPlanes=se.uniform),jh(C,xe),X.needsLights=kf(C),X.lightsStateVersion=ue,X.needsLights&&(ye.ambientLightColor.value=z.state.ambient,ye.lightProbe.value=z.state.probe,ye.directionalLights.value=z.state.directional,ye.directionalLightShadows.value=z.state.directionalShadow,ye.spotLights.value=z.state.spot,ye.spotLightShadows.value=z.state.spotShadow,ye.rectAreaLights.value=z.state.rectArea,ye.ltc_1.value=z.state.rectAreaLTC1,ye.ltc_2.value=z.state.rectAreaLTC2,ye.pointLights.value=z.state.point,ye.pointLightShadows.value=z.state.pointShadow,ye.hemisphereLights.value=z.state.hemi,ye.directionalShadowMap.value=z.state.directionalShadowMap,ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ye.spotShadowMap.value=z.state.spotShadowMap,ye.spotLightMatrix.value=z.state.spotLightMatrix,ye.spotLightMap.value=z.state.spotLightMap,ye.pointShadowMap.value=z.state.pointShadowMap,ye.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=De,X.uniformsList=null,De}function qh(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=ps.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function jh(C,F){let W=Ee.get(C);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Cf(C,F,W,X,z){F.isScene!==!0&&(F=ft),L.resetTextureUnits();let re=F.fog,ue=X.isMeshStandardMaterial?F.environment:null,xe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ut,ve=(X.isMeshStandardMaterial?G:R).get(X.envMap||ue),Pe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,De=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ye=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,at=!!W.morphAttributes.color,ht=li;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ht=v.toneMapping);let Vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=Vt!==void 0?Vt.length:0,we=Ee.get(X),Rn=p.state.lights;if(q===!0&&(Q===!0||C!==w)){let en=C===w&&X.id===S;se.setState(X,C,en)}let Ze=!1;X.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Rn.state.version||we.outputColorSpace!==xe||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==ve||X.fog===!0&&we.fog!==re||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Pe||we.vertexTangents!==De||we.morphTargets!==ye||we.morphNormals!==Ke||we.morphColors!==at||we.toneMapping!==ht||we.morphTargetsCount!==$e)&&(Ze=!0):(Ze=!0,we.__version=X.version);let un=we.currentProgram;Ze===!0&&(un=Ur(X,F,z));let Hi=!1,Yt=!1,Fs=!1,ut=un.getUniforms(),vn=we.uniforms;if(Ae.useProgram(un.program)&&(Hi=!0,Yt=!0,Fs=!0),X.id!==S&&(S=X.id,Yt=!0),Hi||w!==C){Ae.buffers.depth.getReversed()?(te.copy(C.projectionMatrix),Jp(te),Qp(te),ut.setValue(H,"projectionMatrix",te)):ut.setValue(H,"projectionMatrix",C.projectionMatrix),ut.setValue(H,"viewMatrix",C.matrixWorldInverse);let Kn=ut.map.cameraPosition;Kn!==void 0&&Kn.setValue(H,Ie.setFromMatrixPosition(C.matrixWorld)),We.logarithmicDepthBuffer&&ut.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Yt=!0,Fs=!0)}if(z.isSkinnedMesh){ut.setOptional(H,z,"bindMatrix"),ut.setOptional(H,z,"bindMatrixInverse");let en=z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ut.setValue(H,"boneTexture",en.boneTexture,L))}z.isBatchedMesh&&(ut.setOptional(H,z,"batchingTexture"),ut.setValue(H,"batchingTexture",z._matricesTexture,L),ut.setOptional(H,z,"batchingIdTexture"),ut.setValue(H,"batchingIdTexture",z._indirectTexture,L),ut.setOptional(H,z,"batchingColorTexture"),z._colorsTexture!==null&&ut.setValue(H,"batchingColorTexture",z._colorsTexture,L));let Bs=W.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Re.update(z,W,un),(Yt||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,ut.setValue(H,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=ve,vn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(vn.envMapIntensity.value=F.environmentIntensity),Yt&&(ut.setValue(H,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&Pf(vn,Fs),re&&X.fog===!0&&le.refreshFogUniforms(vn,re),le.refreshMaterialUniforms(vn,X,V,K,p.state.transmissionRenderTarget[C.id]),ps.upload(H,qh(we),vn,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ps.upload(H,qh(we),vn,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(H,"center",z.center),ut.setValue(H,"modelViewMatrix",z.modelViewMatrix),ut.setValue(H,"normalMatrix",z.normalMatrix),ut.setValue(H,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let en=X.uniformsGroups;for(let Kn=0,$n=en.length;Kn<$n;Kn++){let Yh=en[Kn];O.update(Yh,un),O.bind(Yh,un)}}return un}function Pf(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,F,W){Ee.get(C.texture).__webglTexture=F,Ee.get(C.depthTexture).__webglTexture=W;let X=Ee.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,F){let W=Ee.get(C);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,W=0){A=C,y=F,T=W;let X=!0,z=null,re=!1,ue=!1;if(C){let ve=Ee.get(C);if(ve.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(H.FRAMEBUFFER,null),X=!1;else if(ve.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(ve.__hasExternalTextures)L.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ye=C.depthTexture;if(ve.__boundDepthTexture!==ye){if(ye!==null&&Ee.has(ye)&&(C.width!==ye.image.width||C.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let De=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(De[F])?z=De[F][W]:z=De[F],re=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?z=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[W]:z=De,E.copy(C.viewport),k.copy(C.scissor),D=C.scissorTest}else E.copy(oe).multiplyScalar(V).floor(),k.copy(fe).multiplyScalar(V).floor(),D=Fe;if(Ae.bindFramebuffer(H.FRAMEBUFFER,z)&&X&&Ae.drawBuffers(C,z),Ae.viewport(E),Ae.scissor(k),Ae.setScissorTest(D),re){let ve=Ee.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,W)}else if(ue){let ve=Ee.get(C.texture),Pe=F||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,ve.__webglTexture,W||0,Pe)}S=-1},this.readRenderTargetPixels=function(C,F,W,X,z,re,ue){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){Ae.bindFramebuffer(H.FRAMEBUFFER,xe);try{let ve=C.texture,Pe=ve.format,De=ve.type;if(!We.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-X&&W>=0&&W<=C.height-z&&H.readPixels(F,W,X,z,Ue.convert(Pe),Ue.convert(De),re)}finally{let ve=A!==null?Ee.get(A).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(C,F,W,X,z,re,ue){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){let ve=C.texture,Pe=ve.format,De=ve.type;if(!We.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=C.width-X&&W>=0&&W<=C.height-z){Ae.bindFramebuffer(H.FRAMEBUFFER,xe);let ye=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.bufferData(H.PIXEL_PACK_BUFFER,re.byteLength,H.STREAM_READ),H.readPixels(F,W,X,z,Ue.convert(Pe),Ue.convert(De),0);let Ke=A!==null?Ee.get(A).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,Ke);let at=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zp(H,at,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,re),H.deleteBuffer(ye),H.deleteSync(at),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,F=null,W=0){C.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1]);let X=Math.pow(2,-W),z=Math.floor(C.image.width*X),re=Math.floor(C.image.height*X),ue=F!==null?F.x:0,xe=F!==null?F.y:0;L.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,ue,xe,z,re),Ae.unbindTexture()},this.copyTextureToTexture=function(C,F,W=null,X=null,z=0){C.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],F=arguments[2],z=arguments[3]||0,W=null);let re,ue,xe,ve,Pe,De,ye,Ke,at,ht=C.isCompressedTexture?C.mipmaps[z]:C.image;W!==null?(re=W.max.x-W.min.x,ue=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,ve=W.min.x,Pe=W.min.y,De=W.isBox3?W.min.z:0):(re=ht.width,ue=ht.height,xe=ht.depth||1,ve=0,Pe=0,De=0),X!==null?(ye=X.x,Ke=X.y,at=X.z):(ye=0,Ke=0,at=0);let Vt=Ue.convert(F.format),$e=Ue.convert(F.type),we;F.isData3DTexture?(L.setTexture3D(F,0),we=H.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),we=H.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),we=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,F.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,F.unpackAlignment);let Rn=H.getParameter(H.UNPACK_ROW_LENGTH),Ze=H.getParameter(H.UNPACK_IMAGE_HEIGHT),un=H.getParameter(H.UNPACK_SKIP_PIXELS),Hi=H.getParameter(H.UNPACK_SKIP_ROWS),Yt=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ht.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ve),H.pixelStorei(H.UNPACK_SKIP_ROWS,Pe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,De);let Fs=C.isDataArrayTexture||C.isData3DTexture,ut=F.isDataArrayTexture||F.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let vn=Ee.get(C),Bs=Ee.get(F),en=Ee.get(vn.__renderTarget),Kn=Ee.get(Bs.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,en.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let $n=0;$n<xe;$n++)Fs&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,z,De+$n),C.isDepthTexture?(ut&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,z,at+$n),H.blitFramebuffer(ve,Pe,re,ue,ye,Ke,re,ue,H.DEPTH_BUFFER_BIT,H.NEAREST)):ut?H.copyTexSubImage3D(we,z,ye,Ke,at+$n,ve,Pe,re,ue):H.copyTexSubImage2D(we,z,ye,Ke,at+$n,ve,Pe,re,ue);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ut?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(we,z,ye,Ke,at,re,ue,xe,Vt,$e,ht.data):F.isCompressedArrayTexture?H.compressedTexSubImage3D(we,z,ye,Ke,at,re,ue,xe,Vt,ht.data):H.texSubImage3D(we,z,ye,Ke,at,re,ue,xe,Vt,$e,ht):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,z,ye,Ke,re,ue,Vt,$e,ht.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,z,ye,Ke,ht.width,ht.height,Vt,ht.data):H.texSubImage2D(H.TEXTURE_2D,z,ye,Ke,re,ue,Vt,$e,ht);H.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze),H.pixelStorei(H.UNPACK_SKIP_PIXELS,un),H.pixelStorei(H.UNPACK_SKIP_ROWS,Hi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Yt),z===0&&F.generateMipmaps&&H.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(C,F,W=null,X=null,z=0){return C.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],F=arguments[3],z=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,F,W,X,z)},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){y=0,T=0,A=null,Ae.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var fr=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new P,ki=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ts=class extends zt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,Xs=new P,rs=new P,as=new P,os=new ne,qs=new ne,Qd=new Se,la=new P,js=new P,ha=new P,sd=new ne,lc=new ne,rd=new ne,pr=class extends dt{constructor(e=new Ts){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new As(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new ki(n,3,0,!1)),ss.setAttribute("uv",new ki(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Qd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ua(la.set(-.5,-.5,0),as,a,rs,i,r),ua(js.set(.5,-.5,0),as,a,rs,i,r),ua(ha.set(.5,.5,0),as,a,rs,i,r),sd.set(0,0),lc.set(1,0),rd.set(1,1);let o=e.ray.intersectTriangle(la,js,ha,!1,Xs);if(o===null&&(ua(js.set(-.5,.5,0),as,a,rs,i,r),lc.set(0,1),o=e.ray.intersectTriangle(la,ha,js,!1,Xs),o===null))return;let c=e.ray.origin.distanceTo(Xs);c<e.near||c>e.far||t.push({distance:c,point:Xs.clone(),uv:ri.getInterpolation(Xs,la,js,ha,sd,lc,rd,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ua(s,e,t,n,i,r){os.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qs.x=r*os.x-i*os.y,qs.y=i*os.x+r*os.y):qs.copy(os),s.copy(e),s.x+=qs.x,s.y+=qs.y,s.applyMatrix4(Qd)}var ad=new P,od=new qe,cd=new qe,q0=new P,ld=new Se,da=new P,hc=new Jt,hd=new Se,uc=new Hn,Oa=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new St),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(i),e.ray.intersectsSphere(hc)!==!1&&(hd.copy(i).invert(),uc.copy(e.ray).applyMatrix4(hd),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;od.fromBufferAttribute(i.attributes.skinIndex,e),cd.fromBufferAttribute(i.attributes.skinWeight,e),ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=cd.getComponent(r);if(a!==0){let o=od.getComponent(r);ld.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(q0.copy(ad).applyMatrix4(ld),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},mr=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fa=class extends Ct{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Nt,h=Nt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ud=new Se,j0=new Se,Ba=class s{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:j0;ud.multiplyMatrices(o,t[r]),ud.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fa(t,e,e,sn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new mr),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ii=class extends st{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Se,dd=new Se,fa=[],fd=new St,Y0=new Se,Ys=new ke,Ks=new Jt,za=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new St),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),fd.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Ks.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),dd.multiplyMatrices(n,cs),Ys.matrixWorld=dd,Ys.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){let c=fa[a];c.instanceId=r,c.object=this,t.push(c)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(i*this.count),i,this.count,Wl,gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gr=class extends zt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new P,Va=new P,pd=new Se,$s=new Hn,pa=new Jt,dc=new P,md=new P,Rs=class extends dt{constructor(e=new ct,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ha.fromBufferAttribute(t,i-1),Va.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Va);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;pd.copy(i).invert(),$s.copy(e.ray).applyMatrix4(pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),b=h.getX(_+1),x=ma(this,e,$s,c,p,b);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=ma(this,e,$s,c,_,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=ma(this,e,$s,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=ma(this,e,$s,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ma(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Ha.fromBufferAttribute(a,i),Va.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Va,dc,md)>n)return;dc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(dc);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var gd=new P,_d=new P,Ga=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gd.fromBufferAttribute(t,i),_d.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gd.distanceTo(_d);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends zt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new Se,_l=new Hn,ga=new Jt,_a=new P,Xa=class extends dt{constructor(e=new ct,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;bd.copy(i).invert(),_l.copy(e.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);_a.fromBufferAttribute(u,m),xd(_a,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)_a.fromBufferAttribute(u,g),xd(_a,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(s,e,t,n,i,r,a){let o=_l.distanceSqToPoint(s);if(o<t){let c=new P;_l.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bn=class extends Ct{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ne:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,c=new Se;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},br=class extends an{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends br{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var ba=new P,fc=new Zl,pc=new Zl,mc=new Zl,Cs=class extends an{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(ba.subVectors(i[0],i[1]).add(i[0]),l=ba);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ba.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),fc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),pc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),mc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(fc.calc(c),pc.calc(c),mc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function K0(s,e){let t=1-s;return t*t*e}function $0(s,e){return 2*(1-s)*s*e}function Z0(s,e){return s*s*e}function sr(s,e,t,n){return K0(s,e)+$0(s,t)+Z0(s,n)}function J0(s,e){let t=1-s;return t*t*t*e}function Q0(s,e){let t=1-s;return 3*t*t*s*e}function ex(s,e){return 3*(1-s)*s*s*e}function tx(s,e){return s*s*s*e}function rr(s,e,t,n,i){return J0(s,e)+Q0(s,t)+ex(s,n)+tx(s,i)}var qa=class extends an{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,i.x,r.x,a.x,o.x),rr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends an{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,i.x,r.x,a.x,o.x),rr(e,i.y,r.y,a.y,o.y),rr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends an{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends an{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends an{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,i.x,r.x,a.x),sr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends an{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,i.x,r.x,a.x),sr(e,i.y,r.y,a.y),sr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vd(o,c.x,l.x,h.x,u.x),vd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ne().fromArray(i))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Cs,CubicBezierCurve:qa,CubicBezierCurve3:xl,EllipseCurve:br,LineCurve:ja,LineCurve3:vl,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Ka,SplineCurve:$a}),Ml=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new yl[i.type]().fromJSON(i))}return this}},Ps=class extends Ml{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ja(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ya(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new qa(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new br(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Za=class s extends ct{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new ne,f=new P,g=new P,_=new P,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=t;b++){let x=n+b*h*i,v=Math.sin(x),M=Math.cos(x);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*M,a.push(u.x,u.y,u.z),d.x=b/t,d.y=y/(e.length-1),o.push(d.x,d.y);let T=c[3*y+0]*v,A=c[3*y+1],S=c[3*y+0]*M;l.push(T,A,S)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let v=x+b*e.length,M=v,y=v+e.length,T=v+e.length+1,A=v+1;r.push(M,y,A),r.push(T,A,y)}this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var xr=class extends Ps{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ps().fromJSON(i))}return this}},nx={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ef(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=ox(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return vr(r,a,t,o,c,f,0),a}};function ef(s,e,t,n,i){let r,a;if(i===bx(s,e,t,n)>0)for(r=e;r<t;r+=n)a=yd(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=yd(r,s[r],s[r+1],a);return a&&fo(a,a.next)&&(Mr(a),a=a.next),a}function Li(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(fo(t,t.next)||pt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&dx(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?sx(s,n,i,r):ix(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Mr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=rx(Li(s),e,t),vr(s,e,t,n,i,r,2)):a===2&&ax(s,e,t,n,i,r):vr(Li(s),e,t,n,i,r,1);break}}}function ix(s){let e=s.prev,t=s,n=s.next;if(pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&us(i,o,r,c,a,l,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(pt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=wl(f,g,e,t,n),b=wl(_,m,e,t,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&us(o,h,c,u,l,d,x.x,x.y)&&pt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&us(o,h,c,u,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&us(o,h,c,u,l,d,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&us(o,h,c,u,l,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rx(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!fo(i,r)&&tf(i,n,n.next,r)&&yr(i,r)&&yr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Mr(n),Mr(n.next),n=s=r),n=n.next}while(n!==s);return Li(n)}function ax(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mx(a,o)){let c=nf(a,o);a=Li(a,a.next),c=Li(c,c.next),vr(a,e,t,n,i,r,0),vr(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ox(s,e,t,n){let i=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=ef(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(px(l));for(i.sort(cx),r=0;r<i.length;r++)t=lx(i[r],t);return t}function cx(s,e){return s.x-e.x}function lx(s,e){let t=hx(s,e);if(!t)return e;let n=nf(t,s);return Li(n,n.next),Li(t,t.next)}function hx(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&us(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),yr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&ux(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function ux(s,e){return pt(s.prev,s,e.prev)<0&&pt(e.next,s,s.next)<0}function dx(s,e,t,n){let i=s;do i.z===0&&(i.z=wl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fx(i)}function fx(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function wl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function px(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function us(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function mx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!gx(s,e)&&(yr(s,e)&&yr(e,s)&&_x(s,e)&&(pt(s.prev,s,e.prev)||pt(s,e.prev,e))||fo(s,e)&&pt(s.prev,s,s.next)>0&&pt(e.prev,e,e.next)>0)}function pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function fo(s,e){return s.x===e.x&&s.y===e.y}function tf(s,e,t,n){let i=va(pt(s,e,t)),r=va(pt(s,e,n)),a=va(pt(t,n,s)),o=va(pt(t,n,e));return!!(i!==r&&a!==o||i===0&&xa(s,t,e)||r===0&&xa(s,n,e)||a===0&&xa(t,s,n)||o===0&&xa(t,e,n))}function xa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function va(s){return s>0?1:s<0?-1:0}function gx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&tf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function yr(s,e){return pt(s.prev,s,s.next)<0?pt(s,e,s.next)>=0&&pt(s,s.prev,e)>=0:pt(s,e,s.prev)<0||pt(s,s.next,e)<0}function _x(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function nf(s,e){let t=new Sl(s.i,s.x,s.y),n=new Sl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yd(s,e,t,n){let i=new Sl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bx(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ar=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Md(e),wd(n,e);let a=e.length;t.forEach(Md);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,wd(n,t[c]);let o=nx.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Md(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function wd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ja=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new P,g=new ne;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let b=p+m,x=b,v=b+n+1,M=b+n+2,y=b+1;o.push(x,v,y),o.push(v,M,y)}}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qa=class s extends ct{constructor(e=new xr([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ar.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];ar.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=ar.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],x=b[0]+u,v=b[1]+u,M=b[2]+u;n.push(x,v,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function xx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var eo=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let y=M/t;u.x=-e*Math.cos(i+y*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+y*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(y+v,1-x),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=h[p][b+1],v=h[p][b],M=h[p+1][b],y=h[p+1][b+1];(p!==0||a>0)&&f.push(x,v,y),(p!==n-1||c<Math.PI)&&f.push(v,M,y)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wr=class s extends ct{constructor(e=new Ka(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ne,h=new P,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),b(),p()}function m(x){h=e.getPointAt(x/t,h);let v=a.normals[x],M=a.binormals[x];for(let y=0;y<=i;y++){let T=y/i*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);c.x=S*v.x+A*M.x,c.y=S*v.y+A*M.y,c.z=S*v.z+A*M.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=i;v++){let M=(i+1)*(x-1)+(v-1),y=(i+1)*x+(v-1),T=(i+1)*x+v,A=(i+1)*(x-1)+v;g.push(M,y,A),g.push(y,T,A)}}function b(){for(let x=0;x<=t;x++)for(let v=0;v<=i;v++)l.x=x/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var to=class extends zt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Pt=class extends zt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends Pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ya(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function vx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function sf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=e,o=2*t-n;break;case hu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:a=e,c=2*n-t;break;case hu:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+b*a[l+M]+x*a[c+M]+v*a[u+M];return r}},Al=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Tl=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&vx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ys;var ui=class extends on{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=vs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends on{};no.prototype.ValueTypeName="color";var Gn=class extends on{};Gn.prototype.ValueTypeName="number";var Rl=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wn=class extends on{InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends on{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=vs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends on{};Xn.prototype.ValueTypeName="vector";var io=class{constructor(e="",t=-1,n=[],i=wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(wx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=yx(c);c=Sd(c,1,h),l=Sd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Gn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];sf(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new Gn(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(Xn,f+".position",d,"pos",i),n(Wn,f+".quaternion",d,"rot",i),n(Xn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gn;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return no;case"quaternion":return Wn;case"bool":case"boolean":return ui;case"string":return di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mx(s.type);if(s.times===void 0){let t=[],n=[];sf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Cl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Sx=new Cl,qn=class{constructor(e){this.manager=e!==void 0?e:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},Sr=class extends qn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:i});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Dn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let y=0,T=h.length;y<T;y++){let A=h[y];A.onProgress&&A.onProgress(M)}p.enqueue(v),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Pl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ai.add(e,l);let h=Dn[e];delete Dn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Dn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Dn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kl=class extends qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=hr("img");function c(){h(),ai.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var so=class extends qn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,a=new kl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gc=new Se,Ed=new P,Ad=new P,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=class extends Er{constructor(){super(new bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Is=class extends ks{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Td=new Se,Zs=new P,_c=new P,Ll=class extends Er{constructor(){super(new bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zs),_c.copy(n.position),_c.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_c),n.updateMatrixWorld(),i.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td)}},Di=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dl=class extends Er{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ao=class extends qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ai.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(e,c),r.manager.itemStart(e)}};var Jl="\\[\\]\\.:\\/",Ex=new RegExp("["+Jl+"]","g"),Ql="[^"+Jl+"]",Ax="[^"+Jl.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Rx=/(WCOD+)?/.source.replace("WCOD",Ax),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),kx=new RegExp("^"+Tx+Rx+Cx+Px+"$"),Ix=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Nl;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Rd=new Se,Ar=class{constructor(e,t,n=0,i=1/0){this.ray=new Hn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(Cd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ul(e[i],this,n,t);return n.sort(Cd),n}};function Cd(s,e){return s.distance-e.distance}function Ul(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Ul(r[a],e,t,!0)}}var Tr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oo=class extends zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function eh(s,e){if(e===Vd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Cr||e===lo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Cr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Us=class extends qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new oh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=fi.extractUrlBase(e);a=fi.resolveURL(l,this.path)}else a=fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Sr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hf){try{a[ze.KHR_BINARY_GLTF]=new Mh(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ch(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ze.KHR_MATERIALS_UNLIT:a[u]=new rh;break;case ze.KHR_DRACO_MESH_COMPRESSION:a[u]=new wh(r,this.dracoLoader);break;case ze.KHR_TEXTURE_TRANSFORM:a[u]=new Sh;break;case ze.KHR_MESH_QUANTIZATION:a[u]=new Eh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Lx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sh=class{constructor(e){this.parser=e,this.name=ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ut);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Di(h),l.distance=u;break;case"spot":l=new Is(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},rh=class{constructor(){this.name=ze.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let i=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ut),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,it))}return Promise.all(i)}},ah=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},oh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(o,o)}return Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ut)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,it)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(o[0],o[1],o[2],Ut),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(o[0],o[1],o[2],Ut),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,it)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},bh=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xh=class{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vh=class{constructor(e){this.name=ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},yh=class{constructor(e){this.name=ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==cn.TRIANGLES&&l.mode!==cn.TRIANGLE_STRIP&&l.mode!==cn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Se,m=new P,p=new Wt,b=new P(1,1,1),x=new za(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,_.compose(m,p,b));for(let v in c)if(v==="_COLOR_0"){let M=c[v];x.instanceColor=new Ii(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);dt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},hf="glTF",Pr=12,af={JSON:1313821514,BIN:5130562},Mh=class{constructor(e){this.name=ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Pr,r=new DataView(e,Pr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===af.JSON){let l=new Uint8Array(e,Pr+a,o);this.content=n.decode(l)}else if(c===af.BIN){let l=Pr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Th[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Th[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ns[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,Ut,d)})})}},Sh=class{constructor(){this.name=ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eh=class{constructor(){this.name=ze.KHR_MESH_QUANTIZATION}},po=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,b=1-m,x=p-d+u;for(let v=0;v!==o;v++){let M=a[_+v+o],y=a[_+v+c]*h,T=a[g+v+o],A=a[g+v]*h;r[v]=b*M+x*y+m*T+p*A}return r}},Dx=new Wt,Ah=class extends po{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Dx.fromArray(r).normalize().toArray(r),r}},cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},of={9728:Nt,9729:Gt,9984:zl,9985:er,9986:ls,9987:Sn},cf={33071:Un,33648:cr,10497:Ci},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nx={CUBICSPLINE:void 0,LINEAR:ys,STEP:vs},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ux(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),s.DefaultMaterial}function Bi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ox(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Fx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bx(s){let e,t=s.extensions&&s.extensions[ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ih(t.attributes):e=s.indices+":"+ih(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ih(s.targets[n]);return e}function ih(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Rh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Hx=new Se,Ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new so(this.options.manager):this.textureLoader=new ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Bi(r,o,i),Yn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(fi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=th[i.type],o=Ns[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new st(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=th[i.type],l=Ns[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(b);x||(_=new l(o,p*f,i.count*f/h),x=new As(_,f/h),t.cache.add(b,x)),m=new ki(x,c,d%f/h,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new st(_,c,g);if(i.sparse!==void 0){let p=th.SCALAR,b=Ns[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new b(a[1],x,i.sparse.count*p),y=new l(a[2],v,i.sparse.count*c);o!==null&&(m=new st(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=M.length;T<A;T++){let S=M[T];if(m.setX(S,y[T*c]),c>=2&&m.setY(S,y[T*c+1]),c>=3&&m.setZ(S,y[T*c+2]),c>=4&&m.setW(S,y[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=of[d.magFilter]||Gt,h.minFilter=of[d.minFilter]||Sn,h.wrapS=cf[d.wrapS]||Ci,h.wrapT=cf[d.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Gt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Ct(_);m.needsUpdate=!0,d(m)}),t.load(fi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Yn(u,a),u.userData.mimeType=a.mimeType||zx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ze.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _r,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new gr,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ze.KHR_MATERIALS_UNLIT]){let u=i[ze.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ut),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,it)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yt);let h=r.alphaMode||nh.OPAQUE;if(h===nh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===nh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wt){let u=r.emissiveFactor;o.emissive=new be().setRGB(u[0],u[1],u[2],Ut)}return r.emissiveTexture!==void 0&&a!==wt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,it)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Yn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bi(i,u,r),u})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return lf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Bx(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ze.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=lf(new ct,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Ux(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,b=l[f];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Oa(_,b):new ke(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?p.geometry=eh(p.geometry,lo):m.mode===cn.TRIANGLE_FAN&&(p.geometry=eh(p.geometry,Cr));else if(m.mode===cn.LINES)p=new Ga(_,b);else if(m.mode===cn.LINE_STRIP)p=new Rs(_,b);else if(m.mode===cn.LINE_LOOP)p=new Wa(_,b);else if(m.mode===cn.POINTS)p=new Xa(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Fx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Yn(p,r),m.extensions&&Bi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Bi(i,u[0],r),u[0];let d=new Bt;r.extensions&&Bi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bt(jn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Se;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ba(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let b=0,x=d.length;b<x;b++){let v=d[b],M=f[b],y=g[b],T=_[b],A=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,M,y,T,A);if(S)for(let w=0;w<S.length;w++)p.push(S[w])}return new io(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Hx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new mr:l.length>1?h=new Bt:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Yn(h,r),r.extensions&&Bi(n,h,r),r.matrix!==void 0){let u=new Se;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Bt;n.name&&(r.name=i.createUniqueName(n.name)),Yn(r,n),n.extensions&&Bi(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof zt||d instanceof Ct)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];pi[r.path]===pi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(pi[r.path]){case pi.weights:l=Gn;break;case pi.rotation:l=Wn;break;case pi.position:case pi.scale:l=Xn;break;default:switch(n.itemSize){case 1:l=Gn;break;case 2:case 3:default:l=Xn;break}break}let h=i.interpolation!==void 0?Nx[i.interpolation]:ys,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+pi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Rh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wn?Ah:po;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vx(s,e,t){let n=e.attributes,i=new St;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=Rh(Ns[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Rh(Ns[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Jt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function lf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Th[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return He.workingColorSpace!==Ut&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),Yn(s,e),Vx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ox(s,e.targets,t):s})}var uf={type:"change"},kh={type:"start"},ff={type:"end"},mo=new Hn,df=new Zt,Gx=Math.cos(70*jn.DEG2RAD),Tt=new P,qt=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ph=1e-6,go=class extends oo{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Wt,this._lastTargetPosition=new P,this._quat=new Wt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tr,this._sphericalDelta=new Tr,this._scale=1,this._panOffset=new P,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new P,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xx.bind(this),this._onPointerDown=Wx.bind(this),this._onPointerUp=qx.bind(this),this._onContextMenu=Qx.bind(this),this._onMouseWheel=Kx.bind(this),this._onKeyDown=$x.bind(this),this._onTouchStart=Zx.bind(this),this._onTouchMove=Jx.bind(this),this._onMouseDown=jx.bind(this),this._onMouseMove=Yx.bind(this),this._interceptControlDown=ev.bind(this),this._interceptControlUp=tv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uf),this.update(),this.state=tt.NONE}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=qt:n>Math.PI&&(n-=qt),i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Tt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mo.origin.copy(this.object.position),mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mo.direction))<Gx?this.object.lookAt(this.target):(df.setFromNormalAndCoplanarPoint(this.object.up,this.target),mo.intersectPlane(df,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ph||this._lastTargetPosition.distanceToSquared(this.target)>Ph?(this.dispatchEvent(uf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-qt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Xx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function qx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=tt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=tt.DOLLY;break;case Ni.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tt.ROTATE}break;case Ni.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(kh)}function Yx(s){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Kx(s){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(s.preventDefault(),this.dispatchEvent(kh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ff))}function $x(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Zx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=tt.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=tt.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(kh)}function Jx(s){switch(this._trackPointer(s),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=tt.NONE}}function Qx(s){this.enabled!==!1&&s.preventDefault()}function ev(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _o=function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),x=0;x<p.length;++x){var v=p.charCodeAt(x);b[x]=v>96?v-97:v>64?v-39:v+4}for(var M=0,x=0;x<p.length;++x)b[M++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,M)}function c(p,b,x,v,M,y){var T=r.exports.sbrk,A=x+3&-4,S=T(A*v),w=T(M.length),E=new Uint8Array(r.exports.memory.buffer);E.set(M,w);var k=p(S,x,v,w,M.length);if(k==0&&y&&y(S,A,v),b.set(E.subarray(S,S+x*v)),T(S-T(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(x){var v=x.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function g(p){for(var b="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(x),M=0;M<p;++M)u[M]=f(v);URL.revokeObjectURL(v)}function _(p,b,x,v,M){for(var y=u[0],T=1;T<u.length;++T)u[T].pending<y.pending&&(y=u[T]);return new Promise(function(A,S){var w=new Uint8Array(x),E=d++;y.pending+=p,y.requests[E]={resolve:A,reject:S},y.object.postMessage({id:E,count:p,size:b,source:w,mode:v,filter:M},[w.buffer])})}function m(p){a.then(function(){var b=p.data;try{var x=new Uint8Array(b.count*b.size);c(r.exports[b.mode],x,b.count,b.size,b.source,r.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:b.id,count:b.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,x,v,M){c(r.exports.meshopt_decodeVertexBuffer,p,b,x,v,r.exports[l[M]])},decodeIndexBuffer:function(p,b,x,v){c(r.exports.meshopt_decodeIndexBuffer,p,b,x,v)},decodeIndexSequence:function(p,b,x,v){c(r.exports.meshopt_decodeIndexSequence,p,b,x,v)},decodeGltfBuffer:function(p,b,x,v,M,y){c(r.exports[h[M]],p,b,x,v,r.exports[l[y]])},decodeGltfBufferAsync:function(p,b,x,v,M){return u.length>0?_(p,b,x,h[v],l[M]):a.then(function(){var y=new Uint8Array(p*b);return c(r.exports[h[v]],y,p,b,x,r.exports[l[M]]),y})}}}();var kr=class s extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new bt;let n=this,i=t.color!==void 0?new be(t.color):new be(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Zt,u=new P,d=new P,f=new P,g=new Se,_=new P(0,0,-1),m=new qe,p=new P,b=new P,x=new qe,v=new Se,M=this.camera,y=new _n(r,a,{samples:l,type:Fi}),T=new Xt({name:c.name!==void 0?c.name:"unspecified",uniforms:Kl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=y.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(A,S,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),b.subVectors(d,_),b.reflect(u).negate(),b.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(u),M.lookAt(b),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(M.projectionMatrix),v.multiply(M.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=M.projectionMatrix;x.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],x.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],x.z=-1,x.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(x)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-o,E.elements[14]=m.w,n.visible=!1;let k=A.getRenderTarget(),D=A.xr.enabled,I=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(y),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,M),A.xr.enabled=D,A.shadowMap.autoUpdate=I,A.setRenderTarget(k);let B=w.viewport;B!==void 0&&A.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}};kr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var pf="d09GMgABAAAAAAlIABAAAAAAEgAAAAjtAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGigbh1IcegZgP1NUQVRaAGwRCAqPLI0dATYCJAOBFAtMAAQgBYQaByAMBxuND6OiejM/xV8k2Ma0Hr5oooMxFgYMaEvUMAjaMBrWFgNc9TjymT87inVQ1bLM6ulZ49+z+/33MlRC1kAh45C4kEVvmDx2ngoquKAIEhbANz98p75Lrrpr2AnJYFcIVceqOKcjlEKD9BeCj3tz3y90dykWKlX7eAULlVqIQ0cakAAGNFb66wITPPUx8X9rrfLBNzHg8cQSj9CoVhqlzMrJnNreIU1ckofI64R2og0xiZREpFEiIRNCwta/y1nOjFyGUsKTOBWb//7aCDQAwDhxkslJpyMDGoRA5RgxdOFCQgZ027Eb8mHAgUGVBwNOZSYNDIACUohIGQ12cs+gAfItfCeAEQAXrM8is1GUgml1N+gJgnL6oLEtH6LhQGYhpGbK/IwE1rgbFLiJYSaYAOFKlRETUQRj3sIEIUg4g/HDRGW+QsqfrAPML1DwV+FQqHC39AGkYN7cMCzdBSk53fKmv6pBCqrJ0CLY2pXSM4UE6XmWD3qarwzC2FoCFzfOFaDWiiZ6iTTqK4opeQMRSZaWo6BAUY0yDQpancfFE0gysfUuZRx5W8zxUwgYI2L+g0IdCB9MDYBUJ9IPzGBN36+whdR+fkxOje3PYF76ZUMIH+UKtUZrEivfR99YyNpNACZHkAF00FuXx5sXRXVFWrBDEg66zLXNSol5w6cDGRsNlXVjEL7XOvJ3uSLZDdJLzWqIRILBxVMVzCYqst6Ahi5GBx110lk3XXTVXQ89w+FbfEoBO1w/OK+CGiYMcaq6B/CGFOwZdbHBL5afcwRynMKf6OpiYjpchDFIj7g4pQPFiy0HEMDXYxBgFE2kEMA8IjiMcHHf6EAmgYcH2SYEAf037gWRWRBkZvWCAIvJyEAETcQwQGAsZgMwUV8ngVDXfnpARQSjESbjyJY3SA+FwGioUfq3OFJD7g6tDtU9pUFAhz92FUMvTAhlSA9gAwBXAMtAvwhzADcAjwAAIoFRmgxGdFOjDDkwGJeVkE3GUo6i1KFgHKnCB67NCKzgK97LeSSKRqNNJAdub+RcFta8luPcJLBhjqYmNt7QkGHLQzGVoKYZr3QNARQL8zdhFZdhWQhuxU0dsrNDUXI5ZnVFUxvib+8ashV8LQ3syuZ2xN+WkLgFfK2NTjvmxJSIAkfymhnbuqZSfsD81UP4GhoylEAB9dPBNY2MLWVnB4a8wOYVZ2DNvgxozP+SAHHigNmAhjL0LXF7KRVGT2NLKEDm4g9qsHe6Mzd29hUfC2ua8hJ8mNUN7BFYG1h1ezoRqmjYKuAt3lo5iJg+spnTs8G3kkTlRspuG9oRrIENWFm6Ly5GS4M4MbuZrd7NK+h2HKHhCDuQE8iIU4ILZRXBjaZ+O/wR+B5qI/Bwg/MunFDV0NXmY8El1GVPaHMY5b2qSIvopEW9qpjltDnUwic7qEazHLO8dxV5UUdyXp9y6t6WdW0M7qH+etMjGHGvo7tXR+uwW91U6n0bc/JUGQiW2bsOX3LV7zXsEUuPFdeX3Spftd7PrYxLqYI2HeyB4nsi8sf4ND/dOuXIi5OlIlLA1j8/Zsn48cPKenZ8/brnxy2sH98tSoBj69zGTQF2z5u30WVTndG4uQ7Zt2/+s2wOQB2DEBasAgkYD1bP+Azbs98zBVmGFRN8C1hJntL5HEFJYlwJt9xluHg93+e5nKs9bkybFKg87y7PW4498YK2slXhOUQw1RJTBLbAbHHmmjhucQZfULoj3sz1cCXL56V7WGmLnEXzeezq2RwrklZBMDoO3VN4ii7l5RzO85YfMffBJLQyZWxAbHOdbVdDwQzDYCWTfWEGMyYBy/IkzpCjU8tBEGa5r6mMhwn6CmJisr10boayTsTemqUWbl0rkidUj22uprGb3nk1U79FYjXTqfKdC92FC47kVzufNHvBIDoUW70ljXTl+MzhvieXbH77aYXhINlUFWNYGfDadwe4jAdYnzk6ae34FNc9l6OtqsT0pLGoxiMNyDhblErO5oBYGueeIswcUYgujFDxNiwRQMOQ+bFYtHdzyRBWAuhqn+V5TlmECRtL1RnUCE3vkrM2rfHgDZXHjd2YDuisJefye0ekU0vUSRuFFt+pnEQ1rpz18bwiFk9YsSFVpQIWu+exuEUb4rODnLLYZG9qaqKjfD6XWzY/yaE8SJK3IhZi7acVxiNkczXdFFjlte8K8JgPMeZsnaxmfKr7/vhTLfeOCOFgbNWmNPzqiZkjvE8u2dR74zxThJkji9BFEUr+2iUCoSQg5WxWKjmbAhJY+SnKN7O+569b90xoZj09th5YGSxgAWsg3GFxdFzxScqO4qfMPN4ow1mPxgOY8bLgGsrq5z2MjeGvw5/2DcKHdb737ZIn7xwsmCzbe7oHZLLeE5UPUUU3Vc5Q1RhVL1HNMGn17rnlfPb9SaNW3gQT1wDr6hfBGuODd3uD9H8HwB/AD+Nb9qTPlV2Q5argMQa5QaSAQ8RlwjU4gB2khDjc5XtKpvvCxTl2p9/a5a7ENqO8Y2e5ga1SekePLBwVWBnVbii8CgLcmVHihPbdftpbESIB4N+D0sVi/Lqp7p8xv7to/lPtCyD8jZsXbj05v9aVgJNt1LO0KD/D5Oo4e3zKae8/7IcB9NUHtnsr5TES9n0Lpf5QCBzkV69ppTEOt5ngI1yFPbAcbsAhuAY7BIdsgBLNbjhC7CKP1OAQ2qzSdz9tDtUbwbE4xQPFVpsFIMEGPqxsGAF0Ad7WFzmuigJ4DSgSWbRYYjo/JMFhR5e6UxId9VycWYxO/RAEmhgGyWhYTJJM0iXmSCaLDL5kFtEhJ7OzPlrDXFo6dgY5smQzYRhjlNEmYMiQTYUhloaJigFDCgOtXCqKvWc2swiXTcvAiGFQreEmOkZTjGz4LDm+8GZyIyhoqY3MwYIYyZQzxPLBw5kSJtacRiXrGi6fjME4I4yaaPep0qRLbC2diqXD84HNDLdzDi0Nxo2bHD/chAbbaCIFkWMOFYGjUtRWN8l0TNpwBZl8DOnU20FltHF2fiwT49OlBdBLRoOIa5sup9bzt0LFB70a";function bo(s,e){if(s.userData.gftIsl)return s.userData.gftIsl;let t=s.geometry,n=t.attributes.position,i=t.index,r=n.count,a=new Int32Array(r);for(let m=0;m<r;m++)a[m]=m;let o=m=>{for(;a[m]!==m;)a[m]=a[a[m]],m=a[m];return m},c=(m,p)=>{m=o(m),p=o(p),m!==p&&(a[m]=p)},l=new Map;for(let m=0;m<r;m++){let p=n.getX(m).toFixed(4)+","+n.getY(m).toFixed(4)+","+n.getZ(m).toFixed(4),b=l.get(p);b===void 0?l.set(p,m):c(m,b)}if(i)for(let m=0;m<i.count;m+=3)c(i.getX(m),i.getX(m+1)),c(i.getX(m),i.getX(m+2));let h=e.max.x-e.min.x,u=e.max.y-e.min.y,d=e.max.z-e.min.z,f=new P,g=new Float32Array(r*3),_=new Map;for(let m=0;m<r;m++){f.fromBufferAttribute(n,m).applyMatrix4(s.matrixWorld);let p=[(f.x-e.min.x)/h,(f.y-e.min.y)/u,(f.z-e.min.z)/d];g[m*3]=p[0],g[m*3+1]=p[1],g[m*3+2]=p[2];let b=o(m),x=_.get(b);x||_.set(b,x={n:0,lo:[9,9,9],hi:[-9,-9,-9]}),x.n++;for(let v=0;v<3;v++)p[v]<x.lo[v]&&(x.lo[v]=p[v]),p[v]>x.hi[v]&&(x.hi[v]=p[v])}return s.userData.gftIsl={of:m=>_.get(o(m)),F:g,list:[..._.values()]}}var jt=(s,e)=>s.lo[0]>=e[0]&&s.hi[0]<=e[1]&&s.lo[1]>=e[2]&&s.hi[1]<=e[3]&&s.lo[2]>=e[4]&&s.hi[2]<=e[5],xo=s=>[s[0],s[1],s[2],s[3],1-s[5],1-s[4]];function gf(s,e,t){let n=s.geometry,i=n.index;if(!i)return null;let r=bo(s,e),a=r.F,o=[],c=[];for(let u=0;u<i.count;u+=3){let d=i.getX(u),f=i.getX(u+1),g=i.getX(u+2);(t(r.of(d),(a[d*3]+a[f*3]+a[g*3])/3,(a[d*3+1]+a[f*3+1]+a[g*3+1])/3,(a[d*3+2]+a[f*3+2]+a[g*3+2])/3)?c:o).push(d,f,g)}if(!c.length)return null;if(!o.length)return s;let l=new ct;for(let[u,d]of Object.entries(n.attributes))l.setAttribute(u,d);l.setIndex(c),l.boundingSphere=n.boundingSphere,l.boundingBox=n.boundingBox,n.setIndex(o);let h=new ke(l,s.material);return h.name=(s.name||"part")+"_piece",h.castShadow=s.castShadow,h.receiveShadow=s.receiveShadow,h.visible=s.visible,h.userData.gftIsl=r,h.position.copy(s.position),h.quaternion.copy(s.quaternion),h.scale.copy(s.scale),s.parent.add(h),h.updateMatrixWorld(!0),h}var zi=7,Ir=Math.PI*2/zi,Ih=16.5*Math.PI/180,mf=(s,e)=>{let t=1;for(;t<s.length-1&&e>s[t][0];)t++;let n=s[t-1],i=s[t],r=Math.max(0,Math.min(1,(e-n[0])/(i[0]-n[0])));return n[1]+(i[1]-n[1])*r},Lr=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},nv=[[.3,7],[.38,5.6],[.7,0],[.74,.3],[.93,8.2],[1,13],[1.05,17]],iv=[[.3,9.7],[.4,8.6],[.6,6.6],[.76,7.2],[.8,9.2],[.84,12.2],[.9,14.5]];function _f(s,e){let t=Math.hypot(s,e),n=Math.atan2(e,s),i=Math.floor(((n-Ih)/Ir%zi+zi)%zi),r=Ih+(i+.36)*Ir,a=(s*Math.cos(r)+e*Math.sin(r))/.97,o=a+(t-a)*Lr(.86,.97,t),c=mf(nv,o),l=0,h=0;for(let g=0;g<zi;g++){let _=Ih+g*Ir,m=Math.cos(_),p=Math.sin(_),b=s*m+e*p,x=-s*p+e*m;if(b<.1||b>.95||x>.06||x<-.26)continue;let v=.195-.035*Math.max(0,Math.min(1,(b-.4)/.45)),M=v/2,y=(.885-.2)/2,T=.022,A=Math.abs(b-(.2+y))-(y-T),S=Math.abs(x+M)-(M-T),w=Math.hypot(Math.max(A,0),Math.max(S,0))+Math.min(Math.max(A,S),0)-T;if(w>.016)continue;let E=1-Lr(-.001,.014,w),k=mf(iv,t);if(k>c&&(c+=(k-c)*E),l=Math.max(l,E),g===2){let D=Math.abs(b-.8)-.032,I=Math.abs(x+M)-.026,B=Math.hypot(Math.max(D,0),Math.max(I,0))+Math.min(Math.max(D,I),0)-.012,U=1-Lr(-.006,.006,B);U>0&&(c+=9*U,h=Math.max(h,U))}}let u=1-Lr(.325,.35,t);u>0&&(c+=(9.7-c)*u,l=Math.max(l,u));let d=-1;for(let g=0;g<zi;g++){let _=Math.PI/2+Ir/2+g*Ir;d=Math.max(d,s*Math.cos(_)+e*Math.sin(_))}let f=1-Lr(.172,.192,d);return f>0&&(c+=(5.2-c)*f),[c,l,h]}var Lh=null;function sv(){if(Lh)return Lh;let s=768,e=new Float32Array(s*s),t=new Float32Array(s*s),n=document.createElement("canvas"),i=document.createElement("canvas");n.width=n.height=i.width=i.height=s;let r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),c=a.createImageData(s,s),l=o.data,h=c.data;for(let m=0;m<s;m++)for(let p=0;p<s;p++){let b=_f((p+.5)/s*2-1,1-(m+.5)/s*2);e[m*s+p]=b[0],t[m*s+p]=(1-.1*b[1])*(1-.93*b[2])}let u=s/2/264.5,d=.64,f=.77;for(let m=0;m<s;m++)for(let p=0;p<s;p++){let b=e[m*s+Math.max(0,p-1)],x=e[m*s+Math.min(s-1,p+1)],v=e[Math.max(0,m-1)*s+p],M=e[Math.min(s-1,m+1)*s+p],y=(m*s+p)*4,T=(x-b)/2*u,A=(v-M)/2*u,S=T*4,w=A*4,E=1/Math.hypot(S,w,1),k=Math.max(0,w*E*d+E*f),D=Math.round(255*Math.max(.2,Math.min(1,(.8+1.2*(k-f))*t[m*s+p])));h[y]=h[y+1]=h[y+2]=D,h[y+3]=255;let I=T*1.5,B=A*1.5,U=1/Math.hypot(I,B,1);l[y]=Math.round((I*U*.5+.5)*255),l[y+1]=Math.round((B*U*.5+.5)*255),l[y+2]=Math.round((U*.5+.5)*255),l[y+3]=255}r.putImageData(o,0,0),a.putImageData(c,0,0);let g=new bn(n),_=new bn(i);return _.colorSpace=it,g.anisotropy=_.anisotropy=8,Lh={normal:g,shade:_}}var Dh=null;function rv(){if(Dh)return Dh;let s=40,e=zi*20,t=[],n=[],i=[],r=[];for(let o=0;o<=s;o++)for(let c=0;c<e;c++){let l=o/s,h=c/e*Math.PI*2,u=l*Math.cos(h),d=l*Math.sin(h);t.push(u,d,(13-_f(u,d)[0])/264.5),n.push(u/2+.5,d/2+.5),i.push(0,0,1)}for(let o=0;o<s;o++)for(let c=0;c<e;c++){let l=o*e+c,h=o*e+(c+1)%e,u=l+e,d=h+e;o&&r.push(l,h,u),r.push(h,d,u)}let a=new ct;return a.setAttribute("position",new Ve(t,3)),a.setAttribute("uv",new Ve(n,2)),a.setAttribute("normal",new Ve(i,3)),a.setIndex(r),Dh=a}function bf(s,e,t){let n=new Bt,i=sv(),r=new Pt({color:10658987,map:i.shade,normalMap:i.normal,normalScale:new ne(.8,.8),roughness:.66,metalness:0,envMapIntensity:.75,side:yt}),a=new ke(rv(),r);a.scale.set(s,s,s),n.add(a);let o=t||new Pt({color:4342338,roughness:.9,side:yt});if(e>s){let c=new ke(new Za([[s*.99,-.004],[(s+e)/2,.002],[e,-.012]].map(l=>new ne(l[0],l[1])),72),o);c.rotation.x=Math.PI/2,n.add(c)}return n.traverse(c=>{c.isMesh&&(c.castShadow=!1,c.receiveShadow=!0)}),n}function xf(s,e){let t=new Bt,n=new Pt({color:1842464,roughness:.8,side:yt}),i=new Pt({color:1316119,roughness:.92,side:Mt}),r=(f,g,_)=>{let m=new xr,p=-f/2,b=-g/2;return m.moveTo(p+_,b),m.lineTo(p+f-_,b),m.quadraticCurveTo(p+f,b,p+f,b+_),m.lineTo(p+f,b+g-_),m.quadraticCurveTo(p+f,b+g,p+f-_,b+g),m.lineTo(p+_,b+g),m.quadraticCurveTo(p,b+g,p,b+g-_),m.lineTo(p,b+_),m.quadraticCurveTo(p,b,p+_,b),m},a=s*.52,o=e*.62,c=s*.06,l=.26,h=r(s,e,.09);h.holes.push(new Ps(r(a,o,.07).getPoints(8).map(f=>new ne(f.x+c,f.y))));let u=new ke(new Qa(h,8),n);u.rotation.x=-Math.PI/2,t.add(u);let d=new ke(new Vn(a,l,o),i);return d.position.set(c,-l/2-.002,0),t.add(d),t.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!0)}),t}function vf(s,e){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d"),a=18,o=(v,M,y,T,A)=>{r.beginPath(),r.moveTo(v+A,M),r.arcTo(v+y,M,v+y,M+T,A),r.arcTo(v+y,M+T,v,M+T,A),r.arcTo(v,M+T,v,M,A),r.arcTo(v,M,v+y,M,A),r.closePath()};r.fillStyle="#f7f7f5",o(0,0,1040,220,a),r.fill();let c=26;if(e){r.save(),o(0,0,1040,220,a),r.clip(),r.fillStyle="#0b3aa8",r.fillRect(0,0,92,220),r.restore(),r.fillStyle="#ffd400";for(let M=0;M<12;M++){let y=M*Math.PI/6;r.beginPath(),r.arc(92/2+Math.cos(y)*24,62+Math.sin(y)*24,3.4,0,Math.PI*2),r.fill()}r.fillStyle="#fff",r.font='700 56px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',r.textAlign="center",r.textBaseline="alphabetic",r.fillText(String(e).toUpperCase().slice(0,3),92/2,186),c=112}r.lineWidth=6,r.strokeStyle="#111",o(3,3,1034,214,a-2),r.stroke();let l=/^d$/i.test(e||""),h=String(s||"").toUpperCase().replace(/-/g," ").trim();l&&(h=h.replace(/([A-ZÄÖÜ])(\d)/g,"$1 $2"));let u=h.split(/\s+/).filter(Boolean),d=l&&u.length>1;r.fillStyle="#111",r.textAlign="left",r.textBaseline="middle";let f=v=>`700 ${v}px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif`,g=v=>v*.22,_=v=>v*.42,m=v=>(r.font=f(v),u.reduce((M,y)=>M+r.measureText(y).width,0)+g(v)*Math.max(0,u.length-1)+(d?_(v):0)),p=176,b=1040-c-26;for(;p>60&&m(p)>b;)p-=4;r.font=f(p);let x=c+(b-m(p))/2;return u.forEach((v,M)=>{if(r.fillStyle="#111",r.fillText(v,x,220/2+p*.04),x+=r.measureText(v).width,M!==u.length-1){if(M===0&&d){let y=x+g(p)*.5+_(p)/2,T=_(p)*.46;r.fillStyle="#c9ccd1",r.beginPath(),r.arc(y,220/2-T*1.12,T,0,Math.PI*2),r.fill(),r.fillStyle="#7fb069",r.beginPath(),r.arc(y,220/2+T*1.12,T,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0,0,0,.35)",r.lineWidth=2;for(let A of[-1.12,1.12])r.beginPath(),r.arc(y,220/2+T*A,T,0,Math.PI*2),r.stroke();x+=_(p)}x+=g(p)}}),i}var av={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uStrength:{value:.5},uBlur:{value:.45},uTexel:{value:new ne(1/1024,1/1024)},uSize:{value:new ne(5.8,3.4)}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vLocal; varying vec3 vWorld;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main(){ vUv = textureMatrix * vec4(position, 1.0); vLocal = position.xy; vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; uniform float uStrength; uniform float uBlur; uniform vec2 uTexel; uniform vec2 uSize;
    varying vec4 vUv; varying vec2 vLocal; varying vec3 vWorld;
    #include <logdepthbuf_pars_fragment>
    void main(){
      #include <logdepthbuf_fragment>
      vec2 uv = vUv.xy / vUv.w;
      float d = length(vLocal / uSize);
      float fade = 1.0 - smoothstep(0.45, 1.0, d);
      float c = abs(dot(normalize(cameraPosition - vWorld), vec3(0.0, 1.0, 0.0)));
      float fres = mix(0.55, 1.0, pow(1.0 - c, 2.0));
      float blur = uBlur * (1.0 + 0.8 * d);
      vec4 sum = vec4(0.0); float ws = 0.0;
      for (int i = -1; i <= 1; i++){ for (int j = -1; j <= 1; j++){
        vec2 o = vec2(float(i), float(j)); float w = exp(-dot(o, o) / 1.5);
        sum += texture2D(tDiffuse, uv + o * uTexel * blur) * w; ws += w; } }
      vec4 r = sum / ws;
      gl_FragColor = vec4(r.rgb * color * 0.86, r.a * uStrength * fade * fres);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function vo(s,e=256){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);s.forEach(([a,o])=>i.addColorStop(a,o)),n.fillStyle=i,n.fillRect(0,0,e,e);let r=new bn(t);return r.colorSpace=it,r}function ov(s){let e=new fr,t=(a,o=1)=>new wt({color:new be(a).multiplyScalar(o),side:Mt}),n=new ke(new eo(20,32,16),t(s?10132898:4540236));e.add(n);let i=new ke(new Ht(60,60),new wt({color:s?9079952:1842207}));i.rotation.x=-Math.PI/2,i.position.y=-1.2,e.add(i);let r=(a,o,c,l,h,u,d,f)=>{let g=new ke(new Ht(a,o),new wt({color:new be(1,1,1).multiplyScalar(c),side:yt}));g.position.set(l,h,u),g.rotation.set(d,f,0),e.add(g)};return r(14,2.2,1,0,9,0,Math.PI/2,0),r(18,.9,3.2,0,2.6,-9,0,0),r(18,.9,3.2,0,2.6,9,0,Math.PI),r(.9,6,2.2,11,3,0,0,-Math.PI/2),r(.9,6,1.6,-11,3,0,0,Math.PI/2),e}var cv=`
float gftTrunk(vec3 f) {
  float zl = f.y >= .66 ? .12 : (f.y >= .6 ? .11 : mix(.25, .15, clamp((f.y - .44) / .16, 0., 1.)));
  return min(min(min(f.z - zl, 1. - zl - f.z), min(f.y - .44, .95 - f.y)), .19 - f.x);
}`,yo=class{constructor(e,t,n={}){this.canvas=e,this.modelUrl=t,this.opts=n,this.G={ready:!1,fx:{},glows:{},anchors:{},t0:performance.now()},this.state={charging:!1,plugged:!1,climate:!1,dark:!0,paint:{hex:"#eef0f2",m:.05,r:.32}},this.bottomInset=0,this.leftInset=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;try{this.renderer=new Ua({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.failed=!0;return}let i=this.renderer;i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.outputColorSpace=it,i.toneMapping=Bl,i.shadowMap.enabled=!0,i.shadowMap.type=Fl,i.shadowMap.autoUpdate=!1;let r=this.scene=new fr;this.camera=new bt(28,1,.5,60),this.HOME={dir:new P(.72,.27,-.64).normalize(),target:new P(0,.62,0),dist:9};let a=new Es(i);this._envDark=a.fromScene(ov(!1),.04).texture,r.environment=this._envDark,this.hemi=new ro(16777215,4473924,.6),r.add(this.hemi);let o=this.sun=new Ls(16777215,1.6);o.position.set(1.5,8,-2.5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.bias=-5e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.add(o);let c=this.G,l=matchMedia("(pointer: coarse)").matches;c.reflBase=l?.7:1.4,c.reflQ=c.reflBase,c.lastMove=0,c.reflNeed=3;let h=new kr(new Ht(12,7),{shader:av,textureWidth:1024,textureHeight:1024,clipBias:.003,color:16777215,multisample:l?0:4});h.rotation.x=-Math.PI/2,h.material.transparent=!0,h.material.depthWrite=!1,h.renderOrder=0,r.add(h),c.refl=h;let u=h.onBeforeRender;h.onBeforeRender=(..._)=>{if(c.reflNeed>0||c.moving||c.animating){let m=c.ftext,p=m&&m.visible;m&&(m.visible=!1),u.apply(h,_),m&&(m.visible=p),c.reflNeed>0&&c.reflNeed--}};let d=c.ground=new ke(new Ht(40,40),new to({opacity:.28}));d.rotation.x=-Math.PI/2,d.position.y=.001,d.receiveShadow=!0,d.renderOrder=1,r.add(d);let f=c.blob=new ke(new Ht(1,1),new wt({map:vo([[0,"rgba(0,0,0,.55)"],[.55,"rgba(0,0,0,.22)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.002,f.renderOrder=2,r.add(f);let g=this.controls=new go(this.camera,e);g.enableDamping=!0,g.dampingFactor=.07,g.enablePan=!1,g.rotateSpeed=.6,g.minPolarAngle=.55,g.maxPolarAngle=1.48,g.target.copy(this.HOME.target),g.addEventListener("start",()=>{c.userAt=performance.now(),c.dragging=!0,c.homing=!1}),g.addEventListener("end",()=>{c.userAt=performance.now(),c.dragging=!1}),this._tmp=new P,this._camDir=new P,this._lastCam=new Se,this.load()}load(){let e=new Us;if(e.setMeshoptDecoder(_o),this.opts.buffer){e.parse(this.opts.buffer,"",t=>this._onModel(t),t=>{this.failed=!0,console.error("Garage for Tesla: model",t)});return}e.load(this.modelUrl,t=>this._onModel(t),void 0,t=>{this.failed=!0,console.error("Garage for Tesla: model",t),this.opts.onError&&this.opts.onError(t)})}_onModel(e){let t=this.G,n=this.scene,i=e.scene,r=new St().setFromObject(i),a=r.getSize(new P);i.scale.setScalar((this.opts.length||4.72)/Math.max(a.x,a.z)),i.updateMatrixWorld(!0),r=new St().setFromObject(i);let o=r.getCenter(new P);i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),r=new St().setFromObject(i),t.box=r,t.car=i;let c={};i.traverse(N=>{if(!N.isMesh)return;N.castShadow=!0,N.receiveShadow=!0;let q=N.material.name;q===(this.opts.paintName||"Paint")&&(N.material=this.paintMat=this.paintMat||new kt({name:"Paint",clearcoat:1,clearcoatRoughness:.06})),/glass|sub31Mtl/i.test(q)&&(N.castShadow=!1),(c[N.material.name]||=[]).push(N)}),t.mats=c;let l=(N,q)=>(c[N]||[]).forEach(Q=>{Q.material=Q.material.clone(),Q.material.emissive=new be(q),Q.material.emissiveIntensity=0,(t.lightMats||={})[N]=(t.lightMats[N]||[]).concat(Q.material)});l("HeadLight",16774364),l("TailLight",16719904),l("RearLightBar",16722458),this._handles(r,c),this._applyInterior(),this._heatParts(r,c),this._seatRims(c),this._regions(r,c);try{this.opts.trim==="standard"&&this._trimStandard(r,c),this._plates(r,c),this.opts.parts&&this._openParts(r,c)}catch(N){console.error("Garage for Tesla: model pieces",N)}n.add(i);let h=r.max.x-r.min.x,u=r.max.z-r.min.z,d=r.max.y-r.min.y;t.blob.scale.set(h*1.25,u*1.6,1);let f=(N,q,Q)=>new P(r.min.x+N*h,r.min.y+q*d,r.min.z+Q*u);t.anchors={lock:{p:f(.47,1,.5),n:new P(0,1,0)},frunk:{p:f(.9,.62,.5),n:new P(.4,1,0)},trunk:{p:f(.07,.82,.5),n:new P(-.4,1,0)},port:{p:f(.062,.655,.03),n:new P(-.4,0,-1)}};for(let[N,q]of Object.entries(this.opts.anchors||{}))t.anchors[N]&&(t.anchors[N].p=f(...q));let g=N=>{let q=c[N];if(!q||!q.length)return null;let Q=new St;return q.forEach(te=>Q.expandByObject(te)),Q},_=g("HeadLight"),m=g("TailLight"),p=_?(_.min.y+_.max.y)/2:r.min.y+.55*d,b=_?_.max.x:r.max.x-.05,x=m?(m.min.y+m.max.y)/2:r.min.y+.7*d,v=m?m.min.x:r.min.x+.05,M=[r.min.z+.17*u,r.max.z-.17*u],y=[r.min.z+.14*u,r.max.z-.14*u],T=(N,q)=>{let Q=new pr(new Ts({map:vo([[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]),color:N,transparent:!0,opacity:0,depthWrite:!1,blending:Ta}));return Q.scale.setScalar(q),n.add(Q),Q};t.glows.head=M.map(N=>{let q=T(16773846,.9);return q.position.set(b,p,N),q}),t.glows.headHalo=M.map(N=>{let q=T(16773328,1.5);return q.position.set(b+.05,p,N),q}),t.glows.tail=y.map(N=>{let q=T(16722474,.7);return q.position.set(v,x,N),q}),t.glows.headN=M.map(N=>new P(1,0,Math.sign(N)*1.2).normalize()),t.glows.tailN=y.map(N=>new P(-1,0,Math.sign(N)*1.2).normalize());let A=vo([[0,"rgba(0,0,0,.9)"],[.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]),S=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],w=new P;(c.Tyre||[]).forEach(N=>{let q=N.geometry.attributes.position;for(let Q=0;Q<q.count;Q+=2){if(w.fromBufferAttribute(q,Q).applyMatrix4(N.matrixWorld),w.y>.12)continue;let te=(w.x>0?1:0)+(w.z>0?2:0);S[te][0]+=w.x,S[te][1]+=w.z,S[te][2]++}});let E=["rl","fl","rr","fr"];t.wheels={},t.contacts=S.map((N,q)=>{if(N[2]<=10)return null;let Q=new ke(new Ht(1,1),new wt({map:A,transparent:!0,depthWrite:!1,opacity:.6}));return Q.rotation.x=-Math.PI/2,Q.scale.set(.62,.36,1),Q.position.set(N[0]/N[2],.003,N[1]/N[2]),Q.renderOrder=3,n.add(Q),t.wheels[E[q]]={pos:Q.position.clone()},Q}).filter(Boolean);let k=document.createElement("canvas");k.width=512,k.height=256;let D=k.getContext("2d"),I=(N,q,Q,te,_e)=>{D.beginPath(),D.moveTo(N+_e,q),D.arcTo(N+Q,q,N+Q,q+te,_e),D.arcTo(N+Q,q+te,N,q+te,_e),D.arcTo(N,q+te,N,q,_e),D.arcTo(N,q,N+Q,q,_e),D.closePath(),D.fill()},B=512/1.5,U=256/2.1,K=(512-B)/2,V=(256-U)/2;D.fillStyle="#fff",D.globalAlpha=.35,D.filter="blur(26px)",I(K,V,B,U,40),D.globalAlpha=1,D.filter="blur(9px)",I(K+6,V+4,B-12,U-8,34);let ie=new bn(k);ie.colorSpace=it;let J=t.under=new ke(new Ht(1,1),new wt({map:ie,color:2872947,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0,blending:Rr,blendEquation:wn,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:Oi,blendDstAlpha:Oi}));J.rotation.x=-Math.PI/2,J.position.set((r.min.x+r.max.x)/2,.005,(r.min.z+r.max.z)/2),J.scale.set(h*1.5,u*2.1,1),J.renderOrder=4,n.add(J),t.cabin=new Di(3117040,0,2.2,2),t.cabin.position.set((r.min.x+r.max.x)/2-.1,r.min.y+.75*d,0),n.add(t.cabin),t.beam=new Is(16774364,0,9,.5,.6,1.2),t.beam.position.set(b-.2,p,0),t.beam.target.position.set(b+4,0,0),n.add(t.beam,t.beam.target),t.ring=new ke(new Ja(.9,1,64),new wt({color:5932799,transparent:!0,opacity:0,depthWrite:!1,side:yt})),t.ring.rotation.x=-Math.PI/2,t.ring.position.set(r.max.x-.35,.01,0),n.add(t.ring),this._sentryFloor(r),this._floorTextInit(r);let oe=t.portDot=new pr(new Ts({map:vo([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.9)"],[.6,"rgba(255,255,255,.3)"],[1,"rgba(255,255,255,0)"]]),color:16747008,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,toneMapped:!1})),fe=null;(c.TailLight||[]).forEach(N=>{let q=N.geometry.attributes.position,Q=new P;for(let te=0;te<q.count;te++)Q.fromBufferAttribute(q,te).applyMatrix4(N.matrixWorld),(!fe||Q.z<fe.z)&&(fe=Q.clone())}),fe&&t.anchors.port.p.copy(fe).add(new P(-.015,0,.012)),oe.scale.setScalar(.08),oe.position.copy(t.anchors.port.p),oe.renderOrder=7,n.add(oe);let Fe=t.trunkDot=oe.clone();Fe.material=oe.material.clone(),Fe.position.copy(t.anchors.trunk.p),n.add(Fe),this._applyPaint(),this._applyTheme(),t.wcRoot&&this._wcPlace(),t.scRoot&&this._scPlace(),this.renderer.shadowMap.needsUpdate=!0,t.ready=!0,t.intro=performance.now(),this.opts.onReady&&this.opts.onReady()}_handles(e,t){let n=t[this.opts.trimName===void 0?"Geodoorl2sub11Mtl":this.opts.trimName];if(!n||!n.length)return;let i=e.max.x-e.min.x,r=e.max.z-e.min.z,a=e.max.y-e.min.y,o={},c=new P,l=new P,h=new P;for(let d of n){let f=d.geometry,g=f.attributes.position,_=f.index;if(_)for(let m=0;m<_.count;m+=3){c.fromBufferAttribute(g,_.getX(m)).applyMatrix4(d.matrixWorld),l.fromBufferAttribute(g,_.getX(m+1)).applyMatrix4(d.matrixWorld),h.fromBufferAttribute(g,_.getX(m+2)).applyMatrix4(d.matrixWorld);let p=((c.x+l.x+h.x)/3-e.min.x)/i,b=((c.y+l.y+h.y)/3-e.min.y)/a,x=((c.z+l.z+h.z)/3-e.min.z)/r;if(b<.56||b>.632||x>.14&&x<.86)continue;let v=p>.455&&p<.535,M=p>.245&&p<.315&&b<.617;if(!v&&!M)continue;let y=(x<.5?"L":"R")+(M?"r":"f");(o[y]||=[]).push(c.x,c.y,c.z,l.x,l.y,l.z,h.x,h.y,h.z)}}let u=this.handleMat=new kt({color:4869717,metalness:.85,roughness:.32,clearcoat:.6});for(let[d,f]of Object.entries(o)){if(f.length<27)continue;let g=[],_=[];for(let E=0;E<f.length;E+=9)g.push((f[E]+f[E+3]+f[E+6])/3),_.push((f[E+1]+f[E+4]+f[E+7])/3);let m=E=>{let k=[...E].sort((D,I)=>D-I);return k[k.length>>1]},p=m(g),b=m(_),x=[];for(let E=0;E<g.length;E++)Math.abs(g[E]-p)<.15&&Math.abs(_[E]-b)<.03&&x.push(...f.slice(E*9,E*9+9));if(x.length<27)continue;let v=0,M=0,y=0,T=x.length/3;for(let E=0;E<x.length;E+=3)v+=x[E],M+=x[E+1],y+=x[E+2];v/=T,M/=T,y/=T;let A=d[0]==="L"?-1:1;for(let E=0;E<x.length;E+=3)x[E]=v+(x[E]-v)*1.18,x[E+1]=M+(x[E+1]-M)*1.35,x[E+2]=y+(x[E+2]-y)*1.18+A*.004;let S=new ct;S.setAttribute("position",new Ve(x,3)),S.computeVertexNormals();let w=new ke(S,u);w.castShadow=!1,this.scene.add(w)}}_hideUnderHood(e,t){let n=e.max.x-e.min.x,i=e.max.y-e.min.y,r=e.max.z-e.min.z,a=new P;(t[this.opts.trimName||"Geodoorl2sub11Mtl"]||[]).forEach(o=>{let c=o.geometry,l=c.attributes.position,h=c.index;if(!h)return;let u=f=>{a.fromBufferAttribute(l,f).applyMatrix4(o.matrixWorld);let g=(a.x-e.min.x)/n,_=(a.y-e.min.y)/i,m=(a.z-e.min.z)/r;return g>.68&&_>.5&&_<.75&&m>.2&&m<.8},d=[];for(let f=0;f<h.count;f+=3){let g=h.getX(f),_=h.getX(f+1),m=h.getX(f+2);u(g)&&u(_)&&u(m)||d.push(g,_,m)}d.length!==h.count&&(o.geometry=c.clone(),o.geometry.setIndex(d))})}_heatParts(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=new P;n.heat={seats:{fl:[],fr:[],rl:[],rr:[]},steer:[]};let c=f=>{let g=f.geometry,_=g.attributes.position,m=g.index,p=_.count,b=new Int32Array(p);for(let A=0;A<p;A++)b[A]=A;let x=A=>{for(;b[A]!==A;)b[A]=b[b[A]],A=b[A];return A},v=(A,S)=>{A=x(A),S=x(S),A!==S&&(b[A]=S)},M=new Map,y=new Float32Array(p*3);for(let A=0;A<p;A++){let S=_.getX(A).toFixed(4)+","+_.getY(A).toFixed(4)+","+_.getZ(A).toFixed(4),w=M.get(S);w===void 0?M.set(S,A):v(A,w),o.fromBufferAttribute(_,A).applyMatrix4(f.matrixWorld),y[A*3]=(o.x-e.min.x)/i,y[A*3+1]=(o.y-e.min.y)/r,y[A*3+2]=(o.z-e.min.z)/a}for(let A=0;A<m.count;A+=3)v(m.getX(A),m.getX(A+1)),v(m.getX(A),m.getX(A+2));let T=new Map;for(let A=0;A<p;A++){let S=x(A),w=T.get(S);w||T.set(S,w={lo:[9,9,9],hi:[-9,-9,-9],t:0});for(let E=0;E<3;E++)w.lo[E]=Math.min(w.lo[E],y[A*3+E]),w.hi[E]=Math.max(w.hi[E],y[A*3+E])}for(let A=0;A<m.count;A+=3)T.get(x(m.getX(A))).t++;return{find:x,F:y,comp:T}},l=(f,g)=>{let _=f.geometry,m=_.index,p={},b=[];for(let M=0;M<m.count;M+=3){let y=m.getX(M),T=m.getX(M+1),A=m.getX(M+2),S=g(y,T,A);S?(p[S]||=[]).push(y,T,A):b.push(y,T,A)}let x={};if(!Object.keys(p).length)return x;let v=f.geometry=_.clone();v.setIndex(b);for(let[M,y]of Object.entries(p)){let T=new ct;for(let[S,w]of Object.entries(v.attributes))T.setAttribute(S,w);T.setIndex(y);let A=new ke(T,f.material.clone());A.position.copy(f.position),A.quaternion.copy(f.quaternion),A.scale.copy(f.scale),A.castShadow=f.castShadow,A.receiveShadow=f.receiveShadow,f.parent.add(A),A.updateMatrixWorld(!0),x[M]=A}return x},h=t.Seats?"Seats":this.opts.seatName||"Ln7Mtl",u=this.opts.seatSplit||.37;for(let f of[...t[h]||[]]){if(!f.geometry.index)continue;let{find:g,F:_,comp:m}=c(f),p=l(f,(b,x,v)=>{let M=(_[b*3]+_[x*3]+_[v*3])/3,y=(_[b*3+1]+_[x*3+1]+_[v*3+1])/3,T=(_[b*3+2]+_[x*3+2]+_[v*3+2])/3;if(M<.14||M>.84||y<.2)return null;let A=m.get(g(b)),S=(A.lo[0]+A.hi[0])/2>u,w=S?.04:.08;return T<.5-w?S?"fl":"rl":T>.5+w?S?"fr":"rr":null});for(let[b,x]of Object.entries(p))h==="Seats"&&(x.userData.seatMat=x.material),n.heat.seats[b].push(x),t[h].push(x)}let d=Object.assign({mat:"Georimblurlfsub01Mtl",box:[.55,.7,.45,.72,.22,.45],min:50},this.opts.steer);for(let f of[...t[d.mat]||[]]){if(!f.geometry.index)continue;let{find:g,comp:_}=c(f),m=d.box,p=new Set;for(let[x,v]of _){let M=(v.lo[0]+v.hi[0])/2,y=(v.lo[1]+v.hi[1])/2,T=(v.lo[2]+v.hi[2])/2;v.t>=d.min&&M>m[0]&&M<m[1]&&y>m[2]&&y<m[3]&&T>m[4]&&T<m[5]&&p.add(x)}let b=l(f,x=>p.has(g(x))?"steer":null);b.steer&&n.heat.steer.push(b.steer)}}_seatRims(e){let t=Object.keys(e).filter(u=>/rim/i.test(u)).flatMap(u=>e[u]),n=e.Tyre||[];if(!t.length||!n.length)return;let i=new P,r=(u,d)=>(u>0?"f":"r")+(d>0?"R":"L"),a=u=>{let d={};return u.forEach(f=>{let g=f.geometry.attributes.position;for(let _=0;_<g.count;_++){if(i.fromBufferAttribute(g,_).applyMatrix4(f.matrixWorld),!c(i.x,i.y,i.z))continue;let m=r(i.x,i.z);d[m]=Math.max(d[m]||0,Math.abs(i.z))}}),d},o={};n.forEach(u=>{let d=u.geometry.attributes.position;for(let f=0;f<d.count;f++){i.fromBufferAttribute(d,f).applyMatrix4(u.matrixWorld);let g=r(i.x,i.z),_=o[g]||={x:0,y:0,n:0};_.x+=i.x,_.y+=i.y,_.n++}});for(let u of Object.values(o))u.x/=u.n,u.y/=u.n;let c=(u,d,f)=>{let g=o[r(u,f)];return g&&Math.hypot(u-g.x,d-g.y)<.42},l=a(n),h=a(t);t.forEach(u=>{let d=u.geometry=u.geometry.clone(),f=d.attributes.position,g=new Float32Array(f.count*3);for(let p=0;p<f.count;p++)g[p*3]=f.getX(p),g[p*3+1]=f.getY(p),g[p*3+2]=f.getZ(p);d.setAttribute("position",new st(g,3));let _=d.attributes.position,m=new Se().copy(u.matrixWorld).invert();for(let p=0;p<_.count;p++){if(i.fromBufferAttribute(_,p).applyMatrix4(u.matrixWorld),!c(i.x,i.y,i.z))continue;let b=r(i.x,i.z),x=(h[b]||0)-(l[b]||0)+.004;x<=0||(i.z-=Math.sign(i.z)*x,i.applyMatrix4(m),_.setXYZ(p,i.x,i.y,i.z))}_.needsUpdate=!0,d.computeBoundingSphere(),d.computeBoundingBox()})}_regions(e,t){this._regionOn={value:new Array(11).fill(0)},this._regionPulse={value:0};let n=e.max.x-e.min.x,i=e.max.z-e.min.z,r=e.max.y-e.min.y,a=new P,o=Object.assign({door:[.23,.452,.7],frunkX:.72,trunkX:.17,doorMin:500,hoodY:.4},this.opts.regions?{}:{front:.81,rear:.2},this.opts.regions);if(o.front===void 0){let h=[[0,0],[0,0]];(t.Tyre||[]).forEach(u=>{let d=u.geometry.attributes.position;for(let f=0;f<d.count;f+=3){a.fromBufferAttribute(d,f).applyMatrix4(u.matrixWorld);let g=(a.x-e.min.x)/n,_=g>.5?0:1;h[_][0]+=g,h[_][1]++}}),o.front=h[0][1]?h[0][0]/h[0][1]:.81,o.rear=h[1][1]?h[1][0]/h[1][1]:.2}let c=(h,u,d)=>u>.5?0:Math.abs(h-o.front)<.09?d<.5?7:8:Math.abs(h-o.rear)<.09?d<.5?9:10:0,l=(h,u)=>(h||[]).forEach(d=>{let f=d.geometry.attributes.position,g=new Float32Array(f.count);for(let _=0;_<f.count;_++)a.fromBufferAttribute(f,_).applyMatrix4(d.matrixWorld),g[_]=u((a.x-e.min.x)/n,(a.y-e.min.y)/r,(a.z-e.min.z)/i);d.geometry.setAttribute("aRegion",new st(g,1)),this._patchRegion(d.material)});(t[this.opts.paintName||"Paint"]||[]).forEach(h=>{let u=h.geometry,d=u.attributes.position,f=u.index,g=d.count;if(/^HoodPatch/.test(h.name)){u.setAttribute("aRegion",new st(new Float32Array(g).fill(1),1)),u.setAttribute("aTrunk",new st(new Float32Array(g),1)),this._patchRegion(h.material);return}let _=new Int32Array(g);for(let E=0;E<g;E++)_[E]=E;let m=E=>{for(;_[E]!==E;)_[E]=_[_[E]],E=_[E];return E},p=(E,k)=>{E=m(E),k=m(k),E!==k&&(_[E]=k)},b=new Map;for(let E=0;E<g;E++){let k=d.getX(E).toFixed(4)+","+d.getY(E).toFixed(4)+","+d.getZ(E).toFixed(4),D=b.get(k);D===void 0?b.set(k,E):p(E,D)}if(f)for(let E=0;E<f.count;E+=3)p(f.getX(E),f.getX(E+1)),p(f.getX(E),f.getX(E+2));let x=new Float32Array(g*3),v=new Map;for(let E=0;E<g;E++){a.fromBufferAttribute(d,E).applyMatrix4(h.matrixWorld);let k=(a.x-e.min.x)/n,D=(a.y-e.min.y)/r,I=(a.z-e.min.z)/i;x[E*3]=k,x[E*3+1]=D,x[E*3+2]=I;let B=m(E),U=v.get(B);U||v.set(B,U={n:0,x:0,y:0,z:0,x0:9,x1:-9}),U.n++,U.x+=k,U.y+=D,U.z+=I,U.x0=Math.min(U.x0,k),U.x1=Math.max(U.x1,k)}let M=new Map,y=null,T=0;for(let[E,k]of v){let D=k.x/k.n,I=k.y/k.n,B=k.z/k.n;k.n<g*.4&&D>o.frunkX&&I>o.hoodY&&B>.2&&B<.8&&k.n>T&&(y=E,T=k.n)}for(let[E,k]of v){let D=k.x/k.n,I=k.y/k.n,B=k.z/k.n;if(k.n>g*.4)M.set(E,"body");else if(o.frunkBox&&D>o.frunkBox[0]&&D<o.frunkBox[1]&&I>o.frunkBox[2]&&I<o.frunkBox[3]&&B>o.frunkBox[4]&&B<o.frunkBox[5])M.set(E,"frunk");else if(k.n<300&&I<.62&&(Math.abs(D-o.door[1])<.025||Math.abs(D-o.door[2])<.025))M.set(E,"latch");else if(E!==y&&k.n<2e3&&D>o.frunkX&&I>.5&&B>.2&&B<.8)M.set(E,"latch");else if(E===y||k.n>200&&D>o.frunkX&&I>o.hoodY&&B>.2&&B<.8)M.set(E,"frunk");else if(k.n>o.doorMin&&(B<.2||B>.8)&&I>.3&&I<.6&&D>o.door[0]&&D<o.door[2]){let U=B<.5?"L":"R";M.set(E,k.x0<o.door[1]-.03&&k.x1>o.door[1]+.03?"door"+U:(D>o.door[1]?"front":"rear")+U)}else M.set(E,"")}let A=null;if(o.doorSplit==="mesh"&&f){let E=new Int32Array(g);for(let I=0;I<g;I++)E[I]=I;let k=I=>{for(;E[I]!==I;)E[I]=E[E[I]],I=E[I];return I};for(let I=0;I<f.count;I+=3){let B=k(f.getX(I)),U=k(f.getX(I+1)),K=k(f.getX(I+2));B!==U&&(E[B]=U);let V=k(U),ie=k(K);V!==ie&&(E[V]=ie)}let D=new Map;for(let I=0;I<g;I++){let B=k(I),U=D.get(B)||D.set(B,[0,0]).get(B);U[0]+=x[I*3],U[1]++}A=new Float32Array(g);for(let I=0;I<g;I++){let B=D.get(k(I));A[I]=B[0]/B[1]}}let S=new Float32Array(g);for(let E=0;E<g;E++){let k=A?A[E]:x[E*3],D=M.get(m(E)),I=o.frunkVtxBox;if(I&&(D==="body"||D==="")&&x[E*3]>I[0]&&x[E*3]<I[1]&&x[E*3+1]>I[2]&&x[E*3+1]<I[3]&&x[E*3+2]>I[4]&&x[E*3+2]<I[5]){S[E]=1;continue}S[E]=D==="frunk"?1:D==="frontL"?3:D==="rearL"?4:D==="frontR"?5:D==="rearR"?6:D==="doorL"?k>o.door[1]?3:4:D==="doorR"?k>o.door[1]?5:6:0}u.setAttribute("aRegion",new st(S,1));let w=new Float32Array(g);for(let E=0;E<g;E++){let k=M.get(m(E));w[E]=k==="body"||k===""?1:0}if(u.setAttribute("aTrunk",new st(w,1)),f){let E=[];for(let k=0;k<f.count;k+=3)M.get(m(f.getX(k)))!=="latch"&&E.push(f.getX(k),f.getX(k+1),f.getX(k+2));u.setIndex(E)}this._patchRegion(h.material)}),l(t.Tyre,c),Object.keys(t).filter(h=>/rim/i.test(h)).forEach(h=>l(t[h],c))}_pieces(e,t,n,i){let r=[];return(e[n]||[]).slice().forEach(a=>{let o=gf(a,t,i);o&&(o!==a&&e[n].push(o),r.push(o))}),r}_trimStandard(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=b=>b.forEach(x=>{x.visible=!1}),c=[.95,1.01,.42,.5,.24,.76];o(this._pieces(t,e,"HeadLight",b=>jt(b,c))),o(this._pieces(t,e,"black_base",b=>jt(b,c))),this._pieces(t,e,"GlassLamp",b=>jt(b,c)).forEach(b=>{b.material=this.paintMat,b.castShadow=!0});let l=[.88,.975,.355,.425,.07,.215];for(let b of[l,xo(l)]){for(let x of["black_base","chrome","HeadLight"])o(this._pieces(t,e,x,v=>jt(v,b)));this._pieces(t,e,"GlassLamp",x=>jt(x,b)).forEach(x=>{x.material=this.paintMat,x.castShadow=!0})}let h=[-.01,.1,.57,.71,.1,.9],u=b=>b>.27&&b<.73,d=.655;o(this._pieces(t,e,"TailLight",(b,x,v,M)=>u(M)));let f=new kt({name:"RearStrip",color:328966,roughness:.3,metalness:0,clearcoat:.4,clearcoatRoughness:.2,envMapIntensity:.22}),g=new Pt({name:"RearBand",color:1776671,roughness:.62,metalness:0,envMapIntensity:.3}),_=this._pieces(t,e,"GlassLamp",(b,x,v,M)=>jt(b,h)&&u(M)&&v>=d);_.forEach(b=>{b.material=f});let m=this._rearLetters(e,_);if(m){let b=(m[0]+(m[1]-m[0])*.56-e.min.y)/r;this._pieces(t,e,"GlassLamp",(x,v,M,y)=>jt(x,h)&&u(y)&&M>=d&&M<b).forEach(x=>{x.material=g})}this._pieces(t,e,"GlassLamp",(b,x,v,M)=>jt(b,h)&&u(M)&&v<d).forEach(b=>{b.material=this.paintMat,b.castShadow=!0}),this._rearLamps(e,t),o(this._pieces(t,e,"chrome",b=>jt(b,[.02,.07,.62,.66,.3,.7]))),o(this._pieces(t,e,"chrome",b=>jt(b,[-.01,.05,.46,.51,.6,.8]))),o(t.black222||[]),o(this._pieces(t,e,"Rim",b=>b.n<300&&b.hi[1]<.5));let p=new Set;(t.Rim||[]).forEach(b=>bo(b,e).list.forEach(x=>{if(p.has(x)||x.n<300||x.hi[1]>.5||x.lo[2]>.25&&x.hi[2]<.75)return;p.add(x);let v=x.hi[2]<.5,M=(x.hi[1]-x.lo[1])*r/2,y=e.min.x+(x.lo[0]+x.hi[0])/2*i,T=e.min.y+(x.lo[1]+x.hi[1])/2*r,A=e.min.z+(v?x.lo[2]:x.hi[2])*a+(v?-.006:.006),S=(t.Tyre||[])[0],w=S?new St().setFromObject(S):null,E=w?(w.max.y-w.min.y)/2*.718:M*.9,k=bf(E,Math.max(E,M*1.05),S&&S.material);k.userData.gft={cr:E,rad:M,tyreR:w?(w.max.y-w.min.y)/2:0},k.position.set(y,T,A),v&&(k.rotation.y=Math.PI),this.scene.add(k),(n.covers||=[]).push(k)}))}_rearLamps(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=new Ar;if(!n.car||!(t.GlassLamp||[]).length)return;n.car.updateMatrixWorld(!0);for(let m of["RearLightBar","TailLight"])(t[m]||[]).forEach(p=>{p.visible=!1});let c=m=>{for(;m;m=m.parent)if(!m.visible)return!1;return!0},l=(m,p)=>{o.set(new P(e.min.x-1,m,p),new P(1,0,0));let b=o.intersectObject(n.car,!0).find(x=>x.object.isMesh&&c(x.object));return b&&b.point.x<e.min.x+.09*i?b.point.x:null},h=(m,p,b)=>{let x=m.map((M,y)=>[M-m[0],p[y]]).filter(M=>M[1]!=null),v=null;for(let M=0;M<3&&x.length>=4;M++){let y=0,T=0,A=0,S=0,w=0,E=0,k=0,D=x.length;for(let[J,oe]of x){let fe=J*J;y+=J,T+=fe,A+=fe*J,S+=fe*fe,w+=oe,E+=oe*J,k+=oe*fe}let I=b?[[D,y,0,w],[y,T,0,E],[0,0,1,0]]:[[D,y,T,w],[y,T,A,E],[T,A,S,k]];for(let J=0;J<3;J++){let oe=J;for(let fe=J+1;fe<3;fe++)Math.abs(I[fe][J])>Math.abs(I[oe][J])&&(oe=fe);if([I[J],I[oe]]=[I[oe],I[J]],Math.abs(I[J][J])<1e-12)return v;for(let fe=0;fe<3;fe++)if(fe!==J){let Fe=I[fe][J]/I[J][J];for(let N=J;N<4;N++)I[fe][N]-=Fe*I[J][N]}}let B=I[0][3]/I[0][0],U=I[1][3]/I[1][1],K=I[2][3]/I[2][2],V=m[0];v=J=>B+U*(J-V)+K*(J-V)*(J-V);let ie=x.filter(([J,oe])=>Math.abs(oe-(B+U*J+K*J*J))<.012);if(ie.length===x.length)break;x=ie}return v},u=new Pt({name:"TailBand",color:13112347,roughness:.3,metalness:0,emissive:new be(16719904),emissiveIntensity:0,side:yt});(n.lightMats||={}).TailLight=(n.lightMats.TailLight||[]).concat(u),n.tailBands=[];let d=12,f=.006,g=m=>e.min.y+m*r,_=m=>{let p=m.filter(b=>b!=null&&isFinite(b)).sort((b,x)=>b-x);return p.length?p[p.length>>1]:0};for(let m of[0,1]){let p=N=>e.min.z+(m?1-N:N)*a,b=[],x=[],v=(N,q)=>{let Q=b.length/3;for(let te=0;te<N.length;te++)b.push(...N[te],...q[te]);for(let te=0;te+1<N.length;te++){let _e=Q+te*2;x.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}},E=Array.from({length:d+1},(N,q)=>g(.598+.0635*q/d)),k=Array.from({length:d+1},(N,q)=>p(.141+(.214-.141)*q/d)),D=p(.141),I=.0105*a,B=g(.65),U=.0115*r,K=h(E,E.map(N=>l(N,D))),V=_(E.map(N=>{let q=l(N,D-I),Q=l(N,D+I);return q!=null&&Q!=null?(Q-q)/(2*I):null}));K&&v(E.map(N=>[K(N)-V*I-f,N,D-I]),E.map(N=>[K(N)+V*I-f,N,D+I]));let ie=h(k,k.map(N=>l(B,N)),!0),J=_(k.map(N=>{let q=l(B-U,N),Q=l(B+U,N);return q!=null&&Q!=null?(Q-q)/(2*U):null})),oe=Math.max(-.3,Math.min(.3,J));if(ie&&v(k.map(N=>[ie(N)-oe*U-f-.012,B-U,N]),k.map(N=>[ie(N)+oe*U-f-.012,B+U,N])),!x.length)continue;let fe=new ct;fe.setAttribute("position",new Ve(b,3)),fe.setIndex(x),fe.computeVertexNormals();let Fe=new ke(fe,u);Fe.castShadow=!1,Fe.renderOrder=2,this.scene.add(Fe),n.tailBands.push(Fe)}}_rearLetters(e,t){if(!t.length)return null;let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=(e.min.z+e.max.z)/2,o=new Ar;t.forEach(M=>M.updateMatrixWorld(!0));let c=M=>(o.set(new P(e.min.x-1,M,a),new P(1,0,0)),o.intersectObjects(t,!1)[0]),l=null,h=null;for(let M=0;M<=80;M++){let y=e.min.y+(.55+.2*M/80)*r;c(y)&&(l==null&&(l=y),h=y)}if(l==null||h-l<.012)return null;let u=c(l+(h-l)*.78);if(!u||!u.face)return[l,h];let d=u.face.normal.clone().transformDirection(u.object.matrixWorld);d.x>0&&d.negate();let f=document.createElement("canvas");f.width=1024,f.height=64;let g=f.getContext("2d");g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle",g.font='600 58px "Helvetica Neue", Helvetica, Arial, sans-serif',"TESLA".split("").forEach((M,y)=>g.fillText(M,80+y*216,35));let _=new bn(f);_.colorSpace=it,_.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let m=.34*i/4.79,p=Math.min(m/16,(h-l)*.4),b=new ke(new Ht(m,p),new Pt({name:"RearLetters",map:_,transparent:!0,color:11843518,roughness:.4,metalness:.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),x=new P(0,0,1),v=new P().crossVectors(d,x).normalize();return b.quaternion.setFromRotationMatrix(new Se().makeBasis(x,v,d)),b.position.copy(u.point).addScaledVector(d,.003),b.castShadow=!1,b.renderOrder=2,this.scene.add(b),n.rearText=b,[l,h]}_plates(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z;n.plates=[],(t["04_-_Default"]||[]).forEach(o=>{let c=bo(o,e),l=c.F;c.list.forEach(h=>{let u=h.lo[0]>.9,d=h.hi[0]<.1;if(!u&&!d||h.hi[2]-h.lo[2]<.15||h.hi[1]-h.lo[1]>.15)return;let f=0,g=0,_=0,m=0,p=0;for(let U=0;U<l.length/3;U++){if(c.of(U)!==h)continue;let K=l[U*3],V=l[U*3+1];f++,_+=K,g+=V,m+=V*V,p+=K*V}let b=f*m-g*g,x=Math.abs(b)>1e-9?(f*p-_*g)/b:0,v=(_-x*g)/f,M=0;for(let U=0;U<l.length/3;U++){if(c.of(U)!==h)continue;let K=(l[U*3]-(v+x*l[U*3+1]))*(u?1:-1);K>M&&(M=K)}let y=(u?1:-1)*(M*i+.012),T=U=>e.min.x+(v+x*U)*i+y,A=U=>e.min.y+U*r,S=U=>e.min.z+U*a,w=h.lo[1],E=h.hi[1],k=u?h.hi[2]:h.lo[2],D=u?h.lo[2]:h.hi[2],I=new ct;I.setAttribute("position",new Ve([T(w),A(w),S(k),T(w),A(w),S(D),T(E),A(E),S(D),T(E),A(E),S(k)],3)),I.setAttribute("uv",new Ve([0,0,1,0,1,1,0,1],2)),I.setIndex(u?[0,1,2,0,2,3]:[0,2,1,0,3,2]),I.computeVertexNormals();let B=new ke(I,this._plateMat||=new Pt({roughness:.5,metalness:0,side:yt}));B.visible=!1,B.castShadow=!1,this.scene.add(B),n.plates.push(B)})}),this._plateDraw()}setPlate(e,t){let n=(e||"")+"|"+(t||"");n!==this._plateKey&&(this._plateKey=n,this._plateText=e||"",this._plateCountry=t||"",this._plateDraw())}_plateDraw(){let e=this.G;if(!e.plates||!this._plateMat)return;let t=!!(this._plateText&&String(this._plateText).trim());if(t){let n=new bn(vf(this._plateText,this._plateCountry));n.colorSpace=it,n.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this._plateMat.map&&this._plateMat.map.dispose(),this._plateMat.map=n,this._plateMat.needsUpdate=!0}e.plates.forEach(n=>{n.visible=t}),e.reflNeed=3}_openParts(e,t){let n=this.G,i=this.opts.parts,r=e.max.x-e.min.x,a=e.max.y-e.min.y,o=e.max.z-e.min.z,c=this.opts.paintName||"Paint",l=new Pt({name:"PanelInside",color:1710877,roughness:.85,side:Mt}),h=this._hoodInside=new Pt({name:"HoodInside",color:13619668,roughness:.55,side:Mt}),u=(g,_,m,p)=>!g||(!g.x||_>g.x[0]&&_<g.x[1])&&(!g.y||m>g.y[0]&&m<g.y[1])&&(!g.z||p>g.z[0]&&p<g.z[1]),d=(g,_,m)=>new P(e.min.x+g*r,e.min.y+_*a,e.min.z+m*o);n.parts=[];let f=(g,_,m,p,b)=>{if(!_)return;for(let[M,y]of _.hide||[])this._pieces(t,e,M,T=>jt(T,y)).forEach(T=>{T.visible=!1});let x=new Bt;x.name="hinge_"+g,m?x.position.set(e.min.x+_.hinge[0]*r,0,e.min.z+(m>0?1-_.hinge[1]:_.hinge[1])*o):x.position.set(e.min.x+_.hinge[0]*r,e.min.y+_.hinge[1]*a,(e.min.z+e.max.z)/2),this.scene.add(x),x.updateMatrixWorld(!0);let v=0;for(let[M,y,T]of _.pick){let A=m>0?xo(y):y;this._pieces(t,e,M,(S,w,E,k)=>(jt(S,A)||!m&&jt(S,xo(A)))&&u(T,w,E,m>0?1-k:k)).forEach(S=>{if(x.attach(S),v++,M!==c||S.material!==this.paintMat)return;let w=new ke(S.geometry,g==="frunk"?h:l);w.castShadow=!1,w.receiveShadow=!0,S.add(w);let E=S.geometry.attributes.aRegion,k=S.geometry.index;if(p&&E&&k){for(let D=0;D<k.count;D++)E.array[k.getX(D)]=p;E.needsUpdate=!0}})}if(!v){this.scene.remove(x);return}g==="trunk"&&n.rearText&&x.attach(n.rearText),n.parts.push({key:g,pivot:x,axis:m?"y":"z",max:jn.degToRad(_.angle)*(m||_.dir||1),cur:0,light:b})};if(f("frunk",i.hood,0,1,d(.86,.62,.5)),f("trunk",i.gate,0,2,d(.13,.66,.5)),f("df",i.door_f,-1,3,d(.56,.68,.34)),f("dr",i.door_r,-1,4,d(.36,.68,.34)),f("pf",i.door_f,1,5,d(.56,.68,.66)),f("pr",i.door_r,1,6,d(.36,.68,.66)),n.gatePart=n.parts.some(g=>g.key==="trunk"),n.parts.length&&(n.courtesy=new Di(16774116,0,3.4,1.4),n.courtesy.position.copy(d(.45,.68,.5)),this.scene.add(n.courtesy)),i.hood&&i.hood.tub&&n.parts.some(g=>g.key==="frunk")){let[g,_,m,p,b,x]=i.hood.tub,v=d(g,_,.5),M=d(m,p,.5),y=xf(v.distanceTo(M),(x-b)*o);y.position.copy(v).add(M).multiplyScalar(.5),y.rotation.z=Math.atan2(M.y-v.y,M.x-v.x),this.scene.add(y),n.tub=y}n.gatePart&&(t[c]||[]).forEach(g=>{let _=g.geometry.attributes.aTrunk;_&&(_.array.fill(0),_.needsUpdate=!0)})}_partsFrame(e){let t=this.G,n=this.state.open||{};if(!t.parts||!t.parts.length)return!1;let i=Math.min(.1,(e-(this._partsAt||e))/1e3);this._partsAt=e;let r=!1,a=0,o=0,c=this._lightAt||=new P;c.set(0,0,0);for(let l of t.parts){let h=n[l.key]?1:0;l.cur!==h&&(l.cur+=Math.sign(h-l.cur)*Math.min(Math.abs(h-l.cur),i/.8),l.pivot.rotation[l.axis]=l.max*l.cur*l.cur*(3-2*l.cur),r=!0),a=Math.max(a,l.cur*(l.key==="frunk"?.45:1)),l.light&&l.cur>0&&(c.addScaledVector(l.light,l.cur),o+=l.cur)}return r&&(this.renderer.shadowMap.needsUpdate=!0,t.reflNeed=3,t.courtesy&&(o>0&&t.courtesy.position.copy(c).multiplyScalar(1/o),t.courtesy.intensity=Math.min(1,o)*(this.state.dark?2.6:1.8)),this._openK=a*a*(3-2*a),!t.userAt&&!t.homing&&!t.intro&&this.goHome(!0)),r}_patchRegion(e){if(!e||e.userData.regionPatched)return;e.userData.regionPatched=!0;let t=this._regionOn,n=this._regionPulse,i=this.G.box,r={value:i.min.clone()},a={value:i.getSize(new P)};e.onBeforeCompile=o=>{o.uniforms.uRegionOn=t,o.uniforms.uRegionPulse=n,o.uniforms.uBoxMin=r,o.uniforms.uBoxSize=a,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aRegion;
attribute float aTrunk;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
flat varying float vRegion;
varying float vTrunk;
varying vec3 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRegion = aRegion; vTrunk = aTrunk; vF = ((modelMatrix * vec4(transformed, 1.0)).xyz - uBoxMin) / uBoxSize;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRegionOn[11];
uniform float uRegionPulse;
flat varying float vRegion;
varying float vTrunk;
varying vec3 vF;
`+cv).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ int rg = int(vRegion + .5); if ((rg > 0 && rg < 11 && uRegionOn[rg] > .5) || (uRegionOn[2] > .5 && vTrunk > .5 && gftTrunk(vF) > 0.0)) { gftHL = 1.0; totalEmissiveRadiance += vec3(1.0, .36, .0) * uRegionPulse * .5; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, .42, .02), uRegionPulse * .6); } }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, .5, .08), gftHL * uRegionPulse * .55);`).replace("void main() {",`void main() {
float gftHL = 0.0;`)},e.customProgramCacheKey=()=>"gft-region",e.needsUpdate=!0}setInterior(e){this.state.interior!==e&&(this.state.interior=e,this._applyInterior())}_applyInterior(){let e=this.G;if(!e.mats||!e.box)return;if(e.mats.Seats){let c=this.state.interior!=="black";e.mats.Seats.forEach(l=>{l.userData.seatMat||(l.material=l.userData.seatMat=l.material.clone()),l.material.color.set(c?14210510:1776413),l.material.roughness=c?.55:.5,l.material.userData.heatBase=l.material.color.getHex(),l.material.userData.heatLit=!0});return}let t=this.state.interior==="black",n=e.box,i=n.max.x-n.min.x,r=n.max.y-n.min.y,a=new P,o=(c,l)=>(e.mats[c]||[]).forEach(h=>{let u=h.geometry,d=u.attributes.position;if(!h.userData.cabin){let b=new Float32Array(d.count);for(let x=0;x<d.count;x++){a.fromBufferAttribute(d,x).applyMatrix4(h.matrixWorld);let v=(a.x-n.min.x)/i,M=(a.y-n.min.y)/r;b[x]=v>.14&&v<.84&&M>.2?1:0}h.userData.cabin=b,h.material=h.material.clone()}let f=h.material.color,g=new be(l),_=new Float32Array(d.count*3),m=h.userData.cabin,p=[Math.min(1,g.r/Math.max(f.r,.001)),Math.min(1,g.g/Math.max(f.g,.001)),Math.min(1,g.b/Math.max(f.b,.001))];for(let b=0;b<d.count;b++){let x=t&&m[b];_[b*3]=x?p[0]:1,_[b*3+1]=x?p[1]:1,_[b*3+2]=x?p[2]:1}u.setAttribute("color",new st(_,3)),h.material.vertexColors=!0,h.material.needsUpdate=!0});o("Ln7Mtl",1842206),o("Geodoorl2intsub651Mtl",2500394),e.reflNeed=3}setPaint(e){this.state.paint!==e&&(this.state.paint=e,this._applyPaint())}_applyPaint(){if(!this.paintMat)return;let e=this.state.paint;this.paintMat.color.set(e.hex),this.paintMat.metalness=e.m,this.paintMat.roughness=e.r,this.paintMat.envMapIntensity=e.light?1:1.25,this.paintMat.clearcoat=1,this.paintMat.clearcoatRoughness=.04,this.paintMat.needsUpdate=!0,this._hoodInside&&this._hoodInside.color.set(e.hex).multiplyScalar(.82),this.G.reflNeed=3}setTheme(e){this.state.dark===e&&this._themed||(this._themed=!!this.G.ground&&!!this.G.box,this.state.dark=e,this._applyTheme())}_applyTheme(){this._floorTextDraw();let e=this.G,t=this.state.dark;e.ground&&(this._applyPaint(),e.ground.material.opacity=t?.5:.22,e.blob.material.opacity=t?1:.7,this.hemi.intensity=t?.35:.7,this.sun.intensity=t?1.2:1.7,this.renderer.toneMappingExposure=t?.9:1,e.refl.material.uniforms.uStrength.value=t?.6:.38,(e.contacts||[]).forEach(n=>n.material.opacity=t?.85:.55),this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3)}_sentryFloor(e){let t=this.G,n=t.wheels&&t.wheels.fl,i=t.wheels&&t.wheels.fr;if(!n||!i)return;let r=(n.pos.x+i.pos.x)/2,a=Math.abs(n.pos.z-i.pos.z)-.34,o=Math.min(r+.55,e.max.x-.5),c=(n.pos.z+i.pos.z)/2,l=new Ht(2,a),h=new Xt({uniforms:{uLight:{value:new ne(o,c)},uDir:{value:1},uOn:{value:0},uDark:{value:1},uH:{value:.3}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Rr,blendEquation:wn,blendSrc:Oi,blendDst:or,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv; varying vec2 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
        uniform vec2 uLight; uniform float uDir; uniform float uOn; uniform float uDark; uniform float uH; varying vec2 vUv; varying vec2 vW;
        float lit(vec2 c) {
          vec2 d = (vW - c) * vec2(1.6, 1.0);          // oval: mais larga na dire\xE7\xE3o das rodas
          float h2 = uH * uH; return pow(h2 / (dot(d, d) + h2), 1.5);
        }
        void main(){
          #include <logdepthbuf_fragment>
          float a = lit(uLight);
          for (int i = 1; i <= 6; i++) a = max(a, lit(uLight - vec2(0., uDir * float(i) * .07)) * pow(.62, float(i)));   // rasto
          float edge = smoothstep(0., .12, vUv.y) * smoothstep(1., .88, vUv.y) * smoothstep(0., .15, vUv.x) * smoothstep(1., .85, vUv.x);
          a = clamp(a * 1.6, 0., 1.) * edge * uOn;
          vec3 c = vec3(1., .07, .02);
          gl_FragColor = uDark > .5 ? vec4(c * a * 1.2, 0.) : vec4(c * a * .75, a * .7);
        }`}),u=t.sentry=new ke(l,h);u.rotation.x=-Math.PI/2,u.position.set(o,.006,c),u.renderOrder=5,this.scene.add(u),t.sentryZ=[c-a/2+.28,c+a/2-.28],t.sentryAxleX=r;let d=t.under.material,f=this._underMask={value:0},g={value:o};d.onBeforeCompile=_=>{_.uniforms.uMask=f,_.uniforms.uMaskX=g,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying float vWX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWX = (modelMatrix * vec4(transformed, 1.0)).x;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform float uMask; uniform float uMaskX; varying float vWX;`).replace("#include <premultiplied_alpha_fragment>",`#include <premultiplied_alpha_fragment>
gl_FragColor *= mix(1.0, smoothstep(.75, 1.15, abs(vWX - uMaskX)), uMask);`)},d.customProgramCacheKey=()=>"gft-under-mask",d.needsUpdate=!0}setCarState(e){Object.assign(this.state,e)}setWallConnector(e){let t=this.state.wc||{};this.state.wc=e,e.show&&!this.G.wcReq&&this._loadWC(),(t.show!==e.show||t.connected!==e.connected)&&this._wcApply()}_loadWC(){let e=this.G;e.wcReq=!0;let t=new Us;t.setMeshoptDecoder(_o);let n=a=>{e.wcRoot=a.scene,this._wcPlace()},i=a=>console.error("Garage for Tesla: wall connector",a),r=typeof window<"u"&&window.GFT_WC_GLB_B64;r?t.parse(Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer,"",n,i):this.opts.wcUrl&&t.load(this.opts.wcUrl,n,void 0,i)}_wcPortSpot(){let e=this.G,t=e.box,n=t.max.x-t.min.x,i=t.max.y-t.min.y,r=t.max.z-t.min.z,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P,d=new P,f=0,g=this.opts.wcPortMat||"TailLight",_=this.opts.wcPortMat?0:.075;if((e.mats[g]||[]).forEach(x=>{let v=x.geometry.attributes.position,M=x.geometry.index,y=M?M.count:v.count,T=A=>M?M.getX(A):A;for(let A=0;A+2<y;A+=3){a.fromBufferAttribute(v,T(A)).applyMatrix4(x.matrixWorld),o.fromBufferAttribute(v,T(A+1)).applyMatrix4(x.matrixWorld),c.fromBufferAttribute(v,T(A+2)).applyMatrix4(x.matrixWorld),l.subVectors(o,a).cross(c.clone().sub(a));let S=l.length()/2;if(!S)continue;l.normalize(),h.copy(a).add(o).add(c).divideScalar(3);let w=(h.x-t.min.x)/n,E=(h.y-t.min.y)/i;(h.z-t.min.z)/r<.5&&w<.2&&w>_&&E>.5&&l.z<-.85&&(u.addScaledVector(h,S),d.addScaledVector(l,S),f+=S)}}),!f)return{p:e.anchors.port.p.clone(),n:e.anchors.port.n.clone().setY(0).normalize()};let m=d.setY(0).normalize(),p=u.divideScalar(f),b=this.opts.wcPort;if(b){let x=new P(-m.z,0,m.x);x.x<0&&x.negate(),p.addScaledVector(x,b[0]),p.y+=b[1]}return{p:p.addScaledVector(m,.002),n:m}}_wcPlace(){let e=this.G,t=e.wcRoot;if(!t||!e.box||e.wc)return;let n=e.box,i=b=>t.getObjectByName(b),r=i("wallConnector"),a=i("handle"),o=i("coil"),c=i("led"),l=i("handleBody"),h=i("wcFace");if(!r||!a||!o||!c||!l||!h){console.error("Garage for Tesla: wall connector model incomplete");return}t.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),t.position.set(n.min.x+.12,0,n.min.z-.42),t.rotation.y=Math.atan2(.88,.47),this.scene.add(t),t.updateMatrixWorld(!0);let u=b=>{let x=b.geometry;return x.boundingBox||x.computeBoundingBox(),x.boundingBox.clone().applyMatrix4(b.matrix)},d=u(c),f=(d.min.x+d.max.x)/2,g=d.max.y-d.min.y,_=[];for(let b=0;b<7;b++){let x=new ke(new Vn(.0045,g/7*.82,.002),new wt({color:2764595,toneMapped:!1}));x.position.set(f,d.max.y-(b+.5)*g/7,d.max.z+4e-4),r.add(x),_.push(x)}c.visible=!1;let m=u(h),p=u(l);e.wc={R:t,wc:r,handle:a,coil:o,leds:_,cin:new P(0,m.min.y+.004,.05),cout:new P(0,p.min.y,0),home:{parent:a.parent,p:a.position.clone(),q:a.quaternion.clone(),s:a.scale.clone()},port:e.portSpot||=this._wcPortSpot(),mat:o.material},this._wcApply()}_wcApply(){let e=this.G,t=e.wc,n=this.state.wc||{};if(!t)return;t.R.visible=!!n.show;let i=!!(n.show&&n.connected),r=t.handle;if(t.tube&&(this.scene.remove(t.tube),t.tube.geometry.dispose(),t.tube=null),i){let a=t.port.n.clone().add(new P(0,-.06,0)).normalize();this.scene.attach(r),r.scale.copy(t.home.s),r.position.copy(t.port.p).addScaledVector(a,-.05),r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().negate()),r.updateMatrixWorld(!0),t.R.updateMatrixWorld(!0);let o=t.wc.localToWorld(t.cin.clone()),c=r.localToWorld(t.cout.clone()),l=.0115,h=c.clone().sub(o).setY(0).normalize(),u=new P(-h.z,0,h.x),d=t.port.n,f=o.clone().add(c).multiplyScalar(.5),g=(p,b,x)=>new P(p,b,x),_=[o,o.clone().add(g(0,-.22,0)),g(o.x,.18,o.z).addScaledVector(h,.05),g(o.x,l,o.z).addScaledVector(h,.22),g(f.x,l,f.z).addScaledVector(u,.12),g(c.x,l,c.z).addScaledVector(d,.3).addScaledVector(u,-.05),g(c.x,.25,c.z).addScaledVector(d,.17),c.clone().addScaledVector(a,.12).add(g(0,-.1,0)),c.clone().addScaledVector(a,.06),c],m=t.tube=new ke(new wr(new Cs(_,!1,"centripetal"),220,.0105,8,!1),t.mat);m.castShadow=!0,m.receiveShadow=!0,this.scene.add(m)}else r.parent!==t.home.parent&&(t.home.parent.add(r),r.position.copy(t.home.p),r.quaternion.copy(t.home.q),r.scale.copy(t.home.s));t.coil.visible=!i,this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3}setSupercharger(e){let t=this.state.sc||{};this.state.sc=e,e.show&&!this.G.scReq&&this._loadSC(),t.show!==e.show&&this._scApply()}_loadSC(){let e=this.G;e.scReq=!0;let t=new Us;t.setMeshoptDecoder(_o);let n=a=>{e.scRoot=a.scene,this._scPlace()},i=a=>console.error("Garage for Tesla: supercharger",a),r=typeof window<"u"&&window.GFT_SC_GLB_B64;r?t.parse(Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer,"",n,i):this.opts.scUrl&&t.load(this.opts.scUrl,n,void 0,i)}_scPlace(){let e=this.G,t=e.scRoot;if(!t||!e.box||e.sc)return;let n=e.box,i=m=>t.getObjectByName(m),r=i("scHandle"),a=i("scHandleBody"),o=i("scCable"),c=i("scExit");if(!r||!a||!o||!c){console.error("Garage for Tesla: supercharger model incomplete");return}t.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)});let l=this.opts.scSpot||[.05,.8,62];t.position.set(n.min.x+l[0],0,n.min.z-l[1]),t.rotation.y=l[2]*Math.PI/180,t.scale.x=1,this.scene.add(t),t.updateMatrixWorld(!0);let h=e.portSpot||=this._wcPortSpot(),u=c.getWorldPosition(new P),d=t.worldToLocal(u.clone());if(d.x=-d.x,t.localToWorld(d),d.distanceTo(h.p)<u.distanceTo(h.p)){t.scale.x=-1;let m=i("scLogo");m&&(m.scale.x=-m.scale.x),t.updateMatrixWorld(!0)}let f=a.geometry;f.boundingBox||f.computeBoundingBox();let g=f.boundingBox.clone().applyMatrix4(a.matrix),_=new St().setFromObject(c);e.sc={R:t,handle:r,cable:o,exit:c,top:new P((_.min.x+_.max.x)/2,_.min.y+.02,(_.min.z+_.max.z)/2),cout:new P(0,g.min.y,0),home:{parent:r.parent,p:r.position.clone(),q:r.quaternion.clone(),s:r.scale.clone()},port:h,mat:o.material},this._scApply()}_scApply(){let e=this.G,t=e.sc,n=this.state.sc||{};if(!t)return;t.R.visible=!!n.show;let i=t.handle;if(t.tube&&(this.scene.remove(t.tube),t.tube.geometry.dispose(),t.tube=null),n.show){let r=t.port.n.clone().add(new P(0,-.06,0)).normalize(),a=i.getWorldScale(new P);this.scene.attach(i),i.scale.set(Math.abs(a.x),Math.abs(a.y),Math.abs(a.z)),i.position.copy(t.port.p).addScaledVector(r,-.05),i.quaternion.setFromUnitVectors(new P(0,1,0),r.clone().negate()),i.updateMatrixWorld(!0);let o=t.top,c=i.localToWorld(t.cout.clone()),l=(_,m,p)=>new P(_,m,p),h=o.clone().sub(t.R.position).setY(0).normalize(),u=o.clone().add(c).multiplyScalar(.5),d=Math.min(o.y,c.y)-.5,f=[o,o.clone().addScaledVector(h,.07).add(l(0,-.08,0)),o.clone().addScaledVector(h,.12).add(l(0,-.45,0)),l(u.x,d,u.z).addScaledVector(h,.1),c.clone().addScaledVector(r,.18).add(l(0,-.16,0)),c.clone().addScaledVector(r,.07),c],g=t.tube=new ke(new wr(new Cs(f,!1,"centripetal"),200,.018,10,!1),t.mat);g.castShadow=!0,g.receiveShadow=!0,this.scene.add(g)}else i.parent!==t.home.parent&&(t.home.parent.add(i),i.position.copy(t.home.p),i.quaternion.copy(t.home.q),i.scale.copy(t.home.s));t.cable.visible=!n.show,this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3}_wcLeds(e){let t=this.G.wc,n=this.state.wc;if(!t||!n||!n.show)return!1;let i=n.led||"standby",r=[.16,.18,.2],a=[.24,.9,.5],o=[.23,.55,1],c=[1,.23,.19],l=Math.floor(e*2)%2===0;return t.leds.forEach((h,u)=>{let d=r,f=1;i==="standby"?u===0&&(d=a):i==="blue"?u===3&&(d=o):i==="error"?u===0&&l&&(d=c):(d=a,f=.3+.7*Math.max(0,Math.cos(2*Math.PI*(u/7-e%1.4/1.4)))),h.material.color.setRGB(d[0]*f,d[1]*f,d[2]*f)}),i==="charge"||i==="error"}_floorTextInit(e){let t=this.G,n=e.max.x-e.min.x,i=e.max.z-e.min.z,r=document.createElement("canvas");r.width=2048,r.height=512;let a=new bn(r);a.colorSpace=it,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let o=3,c=o*r.height/r.width,l=t.ftext=new ke(new Ht(o,c),new wt({map:a,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));if(l.rotation.order="YXZ",l.rotation.x=-Math.PI/2,l.renderOrder=6,l.visible=!1,t.ftCv=r,t.ftTex=a,t.ftX=(e.min.x+e.max.x)/2,t.ftZ0=i/2+.2,t.ftH=c,t.ftPlace="",t.ftFade=0,t.ftText="",this.scene.add(l),!t.ftFont){t.ftFont="pending";try{let h=Uint8Array.from(atob(pf),d=>d.charCodeAt(0));new FontFace("GFT Inter",h.buffer,{weight:"300"}).load().then(d=>{document.fonts.add(d),t.ftFont="ok",this._floorTextDraw(!0)},()=>{t.ftFont="fail",this._floorTextDraw(!0)})}catch{t.ftFont="fail"}}}setFloorText(e){this.state.floorText=e||"",this._floorTextDraw()}setFloorVivid(e){this.state.vivid=!!e,this._floorTextDraw()}_floorTextDraw(e){let t=this.G;if(!t.ftCv)return;let n=this.state.floorText||"",i=this.state.dark||!!this.state.vivid;if(!e&&n===t.ftText&&i===t.ftWhite)return;t.ftText=n,t.ftWhite=i;let r=t.ftCv,a=r.getContext("2d");a.clearRect(0,0,r.width,r.height),n&&(a.font=`300 300px ${t.ftFont==="ok"?'"GFT Inter", ':""}-apple-system, "Segoe UI", Roboto, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillStyle=i?"#ffffff":"#000000",a.fillText(n,r.width/2,r.height/2+10,r.width-40)),t.ftTex.needsUpdate=!0}_floorTextFrame(){let e=this.G,t=e.ftext;if(!t)return;let n=performance.now(),i=Math.min(.1,(n-(e.ftT||n))/1e3);e.ftT=n;let r=this.state.floorText?1:0,a=this.camera.position.x-this.controls.target.x,o=this.camera.position.z-this.controls.target.z,l=e.ftPlace==="l"||e.ftPlace==="r"||!e.ftPlace?.45:.75,h=Math.abs(o)>Math.abs(a)*l?o<0?"l":"r":a>0?"f":"b";h!==e.ftPlace?e.ftFade>.02&&e.ftPlace?e.ftFade=Math.max(0,e.ftFade-i/.15):e.ftPlace=h:e.ftFade=r?Math.min(1,e.ftFade+i/.35):Math.max(0,e.ftFade-i/.35);let u={l:[0,-1],r:[0,1],f:[1,0],b:[-1,0]}[e.ftPlace||"l"],d=this.narrow?1.2:1,f=e.box,g=e.ftH*.5*d;t.scale.set(d,d,1),t.rotation.y=Math.atan2(u[0],u[1]),u[1]?t.position.set(e.ftX,.007,u[1]*(e.ftZ0+g)):t.position.set(u[0]>0?f.max.x+.2+g:f.min.x-.2-g,.007,(f.min.z+f.max.z)/2),t.material.opacity=e.ftFade*(this.state.dark?.62:this.state.vivid?.72:.5),t.visible=t.material.opacity>.003,(e.ftFade!==r||h!==e.ftPlace)&&(e.animating=!0)}fx(e){this.G.fx[e]=performance.now()}setInsets(e,t,n,i,r){this.bottomInset=e||0,this.topInset=t||0,this.narrow=!!n,this.rightInset=i||0,this.fit=r||null,this.canvas.style.touchAction="none";let a=this.controls;a&&(a.minPolarAngle=.55,a.maxPolarAngle=1.48),this.resize()}resize(){if(!this.renderer)return;let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1);let n=this.camera;n.aspect=e/t,n.setViewOffset(e,t,Math.round((this.rightInset||0)*.5),Math.round((this.bottomInset-this.topInset)*.48),e,t),n.updateProjectionMatrix();let i=e-(this.rightInset||0),r=t-this.bottomInset-this.topInset,a=Math.tan(jn.degToRad(n.fov/2)),o=this.fit&&this.fit.w||(this.narrow?.9:.7),c=this.fit&&this.fit.h||(this.narrow?.62:.56),l=4.6/(2*o*a*n.aspect*(i/e)),h=2/(2*c*a*(r/t));this.HOME.dist=jn.clamp(Math.max(l,h),5,22),this.controls.minDistance=this.HOME.dist*.7,this.controls.maxDistance=this.HOME.dist*1.5,this._sizeRefl(),!this.G.homing&&!this.G.userAt&&this.goHome(!0)}_sizeRefl(){let e=this.G;if(!e.refl)return;let t=this.renderer.getPixelRatio(),n=e.reflQ,i=Math.max(256,Math.round(this.canvas.clientWidth*t*n)),r=Math.max(256,Math.round(this.canvas.clientHeight*t*n));e.refl.getRenderTarget().setSize(i,r),e.refl.material.uniforms.uTexel.value.set(1/i,1/r),e.reflNeed=3}_homeDist(){return this.HOME.dist*(1+.16*(this._openK||0))}goHome(e){let t=this.HOME;e?(this.camera.position.copy(t.target).addScaledVector(t.dir,this._homeDist()),this.controls.target.copy(t.target),this.controls.update()):this.G.homing=!0}start(){this.renderer&&!this.running&&(this.running=!0,this.renderer.setAnimationLoop(e=>this._frame(e)))}stop(){this.renderer&&this.running&&(this.running=!1,this.renderer.setAnimationLoop(null))}project(e){let t=this.G,n=e.startsWith("wheel_")?t.wheels&&t.wheels[e.slice(6)]&&{p:t.wheels[e.slice(6)].pos}:t.anchors[e];if(!n)return null;let i=this.canvas.clientWidth,r=this.canvas.clientHeight,a=this._tmp.copy(n.p).project(this.camera),o=!0;return n.n&&(this.camera.getWorldDirection(this._camDir),o=n.n.clone().normalize().dot(this._camDir)<.15),{x:(a.x*.5+.5)*i,y:(-a.y*.5+.5)*r,visible:o&&a.z<1}}_frame(e){let t=this.G,n=this.camera,i=this.controls,r=this.HOME;if(!(this.maxFps>0&&!t.intro&&!t.dragging&&!t.homing&&!(t.userAt&&e-t.userAt<9e3)&&e-(this._lastDraw||0)<1e3/this.maxFps-2)){if(this._lastDraw=e,t.intro){(t.introFrames=(t.introFrames||0)+1)<=2&&(t.intro=e);let a=Math.min(1,(e-t.intro)/1600),o=1-Math.pow(1-a,3);if(a<1&&!t.userAt&&!this.reduced){let c=r.dir.clone().applyAxisAngle(new P(0,1,0),(1-o)*.55);n.position.copy(r.target).addScaledVector(c,this._homeDist()*(1+(1-o)*.35))}else a>=1&&(t.intro=0,t.userAt||this.goHome(!0))}if(t.userAt&&!t.dragging&&e-t.userAt>8e3&&(t.homing=!0),t.homing){let a=r.target.clone().addScaledVector(r.dir,this._homeDist());n.position.lerp(a,.06),i.target.lerp(r.target,.08),n.position.distanceTo(a)<.01&&(t.homing=!1,t.userAt=0)}i.update(),t.ready&&(this._fx(e,(e-t.t0)/1e3),this._reflQuality(e)),this.renderer.render(this.scene,n),this.opts.onFrame&&this.opts.onFrame()}}_reflQuality(e){let t=this.G;this.camera.updateMatrixWorld(),this._lastCam.equals(this.camera.matrixWorld)||(t.lastMove=e,this._lastCam.copy(this.camera.matrixWorld)),t.moving=e-t.lastMove<250;let n=t.moving?t.reflBase*.5:t.reflBase;n!==t.reflQ&&(t.reflQ=n,this._sizeRefl())}_setLights(e,t){(this.G.lightMats&&this.G.lightMats[e]||[]).forEach(n=>n.emissiveIntensity=t)}_fx(e,t){let n=this.G,i=n.fx,r=this.state,a=0,o=0;if(i.flash){let v=(e-i.flash)/1e3;v>2.7?i.flash=0:a=o=Math.max(0,Math.sin(v*Math.PI/.9))**.6}if(i.lock){let v=(e-i.lock)/1e3;if(v>.9)i.lock=0;else{let M=Math.max(0,Math.sin(v/.45*Math.PI));a=Math.max(a,M),o=Math.max(o,M)}}this._setLights("HeadLight",a*4),this._setLights("TailLight",o*5),this._setLights("RearLightBar",o*5),this.camera.getWorldDirection(this._camDir);let c=v=>jn.clamp(-v.dot(this._camDir)*2.2+.2,0,1);n.glows.head.forEach((v,M)=>v.material.opacity=a*.9*c(n.glows.headN[M])),n.glows.headHalo.forEach((v,M)=>v.material.opacity=a*.2*c(n.glows.headN[M])),n.glows.tail.forEach((v,M)=>v.material.opacity=o*.75*c(n.glows.tailN[M])),n.beam.intensity=a*3;let l=.5-.5*Math.cos(t*Math.PI*2/1.6),h=r.charging?.5+.5*l:r.plugged?.45:0,u=r.charging?2872947:3900150,d=!1;if(n.heat){let v=(.5-.5*Math.cos(t*Math.PI*2/1.2))*(r.dark?.8:.9),M=this._heatRed||=new be(1,.01,.01),y=this._coolBlue||=new be(.02,.35,1),T=(A,S,w=M)=>{let E=A.material;typeof E.userData.heatBase!="number"&&(E.userData.heatBase=E.color.getHex()),!(!S&&!E.userData.heatLit)&&(E.userData.heatLit=S,E.color.setHex(E.userData.heatBase),S&&E.color.lerp(w,v),E.emissive.copy(w),E.emissiveIntensity=S?v*2.2:0)};for(let[A,S]of Object.entries(n.heat.seats)){let w=!!(r.seatHeat&&r.seatHeat[A]),E=!w&&!!(r.seatCool&&r.seatCool[A]);d||=(w||E)&&S.length>0,S.forEach(k=>T(k,w||E,E?y:M))}n.heat.steer.forEach(A=>T(A,!!r.steerHeat)),d||=!!r.steerHeat&&n.heat.steer.length>0}n.under.material.color.set(u),n.under.material.opacity=h*(r.dark?.9:.6),n.under.userData.dark!==r.dark&&(n.under.userData.dark=r.dark,n.under.material.blending=r.dark?Rr:ci,n.under.material.premultipliedAlpha=r.dark,n.under.material.needsUpdate=!0);let f=r.climate?1.4+.35*Math.sin(t*1.6):0,g=(f-n.cabin.intensity)*.05;n.cabin.intensity+=g;let _=this._regionOn,m=r.open||{},p=r.tpmsWarn||{},b=[0,m.frunk,n.gatePart?m.trunk:0,m.df,m.dr,m.pf,m.pr,p.fl,p.fr,p.rl,p.rr],x=!1;for(let v=0;v<b.length;v++)_.value[v]=b[v]?1:0,x||=!!b[v];if(this._regionPulse.value=x?(.5-.5*Math.cos(t*Math.PI*2/1.2))*(r.dark?.8:.9):0,n.animating=a>0||o>0||h>0||Math.abs(g)>.002||f>0||!!i.honk||x||d||!!r.sentry,this._partsFrame(e)&&(n.animating=!0),n.portDot){let v=!!(r.open&&r.open.port);n.portDot.material.opacity=v?.35+.65*(.5-.5*Math.cos(t*Math.PI*2/1.2)):0,this.camera.getWorldDirection(this._camDir),n.portDot.visible=n.anchors.port.n.clone().normalize().dot(this._camDir)<.15;let M=!!(r.open&&r.open.trunk)&&!n.gatePart;n.trunkDot.material.opacity=M?n.portDot.material.opacity||.35+.65*(.5-.5*Math.cos(t*Math.PI*2/1.2)):0,n.trunkDot.visible=n.anchors.trunk.n.clone().normalize().dot(this._camDir)<.15,M&&(n.animating=!0),v&&(n.animating=!0)}if(n.sentry){let v=r.sentry?1:0,M=n.sentry.material.uniforms;M.uOn.value+=(v-M.uOn.value)*.08,M.uDark.value=r.dark?1:0;let y=t/1.4%2,T=y<1?y:2-y,A=n.sentryZ[0]+(n.sentryZ[1]-n.sentryZ[0])*T;M.uLight.value.y=A,M.uDir.value=y<1?1:-1,this._underMask.value=M.uOn.value}if(this._wcLeds(t)&&(n.animating=!0),this._floorTextFrame(),i.honk){let v=(e-i.honk)/1e3;if(v>1.8)i.honk=0,n.ring.material.opacity=0;else{let M=v%.9/.9;n.ring.scale.setScalar(.4+M*2.4),n.ring.material.opacity=(1-M)*.8}}}dispose(){this.stop();try{this.controls.dispose(),this.renderer.dispose()}catch{}}};var Nh="https://github.com/AHEMOH/garage-for-tesla-ro";function yf(s=navigator.userAgent){let e=/iPhone/.test(s)?"iPhone":/iPad/.test(s)?"iPad":/Android/.test(s)?"Android":/Windows/.test(s)?"Windows":/Mac OS X|Macintosh/.test(s)?"macOS":/CrOS/.test(s)?"ChromeOS":/Linux/.test(s)?"Linux":"",t,n="Browser";return/Home ?Assistant/i.test(s)?n="Home Assistant app":(t=s.match(/Edg\w*\/(\d+)/))?n="Edge "+t[1]:(t=s.match(/(?:Firefox|FxiOS)\/(\d+)/))?n="Firefox "+t[1]:(t=s.match(/(?:Chrome|CriOS)\/(\d+)/))?n="Chrome "+t[1]:(t=s.match(/Version\/(\d+).*Safari/))&&(n="Safari "+t[1]),e?n+" \xB7 "+e:n}function lv(s){return[["Card",s.version],["3D model",s.model],["Integration",s.integration],["Home Assistant",s.ha],["Opened in",s.client]].map(([e,t])=>`${e}: ${t||"unknown"}`).join(`
`)}function Mf(s,e){let t=new URLSearchParams(s==="bug"?{template:"problem.yml",info:lv(e)}:{template:"suggestion.yml",info:"Card: "+e.version});return`${Nh}/issues/new?${t.toString().replace(/\+/g,"%20")}`}var Mo=class{constructor(){this.data=null,this._at=0,this._key="",this._busy=!1}poll(e,t,n){if(!e||typeof e.callWS!="function"||!t)return;let i=t;i!==this._key&&(this._key=i,this.data=null,this._at=0);let r=Date.now();if(this._busy||r-this._at<6e5)return;this._busy=!0,this._at=r;let a=new Date,o=new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),c=new Date(a.getFullYear(),a.getMonth(),1).getTime(),l=o-29*864e5,h=2*36e5;e.callWS({type:"recorder/statistics_during_period",start_time:new Date(Math.min(c,l)).toISOString(),statistic_ids:[t],period:"day",types:["change"],units:{energy:"kWh"}}).then(u=>{if(i!==this._key)return;let d=m=>u&&m&&Array.isArray(u[m])?u[m]:[],f=m=>typeof m.start=="number"?m.start:Date.parse(m.start),g=(m,p)=>d(m).reduce((b,x)=>b+(f(x)>=p-h&&x.change>0?x.change:0),0);if(!d(t).length){this.data=null;return}let _=d(t).filter(m=>m.change>.05).map(f).pop();this.data={today:g(t,o),month:g(t,c),lastDay:_??null},n&&n()}).catch(()=>{}).finally(()=>{this._busy=!1})}};var hv=s=>{let e=parseFloat(s);return isFinite(e)?e:null};function wo(s,e=!0){let t=[];for(let n of Array.isArray(s)?s:[]){let i=n.lu!=null?n.lu*1e3:Date.parse(n.last_updated||n.last_changed||""),r=n.s!=null?n.s:n.state,a=e?hv(r):r;isFinite(i)&&a!=null&&!(e===!1&&/^(unknown|unavailable)$/.test(a))&&t.push({t:i,v:a})}return t.sort((n,i)=>n.t-i.t)}var xn=(s,e)=>{let t=null;for(let n of s){if(n.t>e+2e3)break;t=n.v}return t},So=/^(charging|starting|on)$/i;function uv(s,e,t){let n=wo(s.odo),i=wo(s.range),r=wo(s.battery),a=wo(s.charging,!1);if(n.length<1)return null;let o=new Date(e),c=new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),l=r.length?r[r.length-1].v:null,h=k=>{let D=[];for(let I of i){if(I.t<k-12*36e5)continue;if(I.t>k+2e3)break;let B=xn(r,I.t);I.v>0&&B>=20&&D.push(I.v/(B/100))}if(!D.length){let I=xn(i,k),B=xn(r,k);return I>0&&B>=5?I/(B/100):null}return D.sort((I,B)=>I-B),D.length%2?D[D.length>>1]:(D[D.length/2-1]+D[D.length/2])/2},u=(k,D)=>So.test(xn(a,k)||"")||a.some(I=>I.t>k+2e3&&I.t<=D+2e3&&So.test(I.v)),d=(k,D)=>{if(u(k,D))return null;let I=i.length?h(D):null;if(I!=null){let K=xn(i,k),V=xn(i,D);return K!=null&&V!=null&&V<=K+1?Math.max(0,K-V)*t/I:null}let B=xn(r,k),U=xn(r,D);return B!=null&&U!=null&&U<=B?(B-U)*t/100:null},f=[...i,...r].map(k=>k.t).sort((k,D)=>k-D),g=(k,D)=>{let I=k;for(let B of f){if(B>=D-2e3)break;B>I&&(I=B)}return I},_=[];for(let k=1;k<n.length;k++){if(n[k].v<=n[k-1].v+.05)continue;let D=_[_.length-1],I={t0:g(n[k-1].t,n[k].t),t1:n[k].t,km:n[k].v-n[k-1].v};D&&I.t0<=D.t1+2e3?(D.t1=I.t1,D.km+=I.km,D.parts.push(I)):_.push({t0:I.t0,t1:I.t1,km:I.km,parts:[I]})}let m=k=>k.reduce((D,I)=>{let B=d(I.t0,I.t1);return B!=null&&(D.kwh+=B,D.km+=I.km),D},{kwh:0,km:0}),p=_.flatMap(k=>k.parts).filter(k=>k.t1>=c),b=m(p),x={todayKm:p.reduce((k,D)=>k+D.km,0),todayKwh:b.km>0?b.kwh:null,consKm:b.km,trip:null,idle:null},v=m(_.flatMap(k=>k.parts)),M=Math.min(n[0].t,i.length?i[0].t:1/0);v.km>0&&(x.avg={km:v.km,kwh:v.kwh,days:Math.max(1,Math.min(30,Math.round((e-M)/864e5)))});let y=_[_.length-1];if(y){let k=m(y.parts);x.trip={km:y.km,min:Math.round((y.t1-y.t0)/6e4),kwh:k.km>0?k.kwh:null,consKm:k.km,end:y.t1}}let T=y?y.t1:n[0].t,A=!y&&n[0].t<=e-719*36e5;for(let k=0;k<a.length;k++)if(a[k].t>T&&So.test(a[k].v)){let D=a.slice(k+1).find(I=>!So.test(I.v));T=D?D.t:e}let S=xn(r,T),w=l;return S!=null&&w!=null&&e-T>=36e5&&T<e&&(x.idle={pct:Math.max(0,S-w),since:T,clip:A,...E(T,e)}),x;function E(k,D){let I=i.length?h(k):null,B=xn(i,k),U=xn(i,D);return{kwh:I!=null&&B!=null&&U!=null?Math.max(0,B-U)*t/I:null}}}var Eo=class{constructor(){this.data=null,this._at=0,this._key="",this._busy=!1,this._odo=null}poll(e,t,n,i){if(!e||typeof e.callWS!="function"||!t.odo)return;let r=[t.odo,t.range,t.battery,t.charging,n].join("|");r!==this._key&&(this._key=r,this.data=null,this._at=0);let a=e.states[t.odo],o=a?a.state:null,c=Date.now();if(this._busy||c-this._at<6e5&&o===this._odo)return;this._busy=!0,this._at=c,this._odo=o;let l=[t.odo,t.range,t.battery,t.charging].filter(Boolean);e.callWS({type:"history/history_during_period",start_time:new Date(c-720*36e5).toISOString(),end_time:new Date(c).toISOString(),entity_ids:l,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(h=>{if(r!==this._key||!h)return;let u=d=>t[d]?h[t[d]]:null;this.data=uv({odo:u("odo"),range:u("range"),battery:u("battery"),charging:u("charging")},Date.now(),n),i&&i()}).catch(()=>{}).finally(()=>{this._busy=!1})}};var Ao=new Set(["unavailable","unknown","",null,void 0]),dv=10*864e5,fv=10*6e4,To=class{constructor(){this.data=null,this._key="",this._busy=!1,this._at=0}poll(e,t,n,i,r){let a=t&&e&&e.states[t];if(!a||!Ao.has(a.state)){this.data=null,this._key="";return}if(typeof e.callWS!="function"||!n.length)return;let o=[t,a.last_changed,n.length].join("|");if(o!==this._key&&(this._key=o,this.data=null,this._at=0),this.data||this._busy||Date.now()-this._at<fv)return;this._busy=!0,this._at=Date.now();let c=Date.now(),l=d=>new Date(d).toISOString(),h=d=>typeof d.lu=="number"?d.lu*1e3:Date.parse(d.lu),u=[t,...i.filter(Boolean)];e.callWS({type:"history/history_during_period",start_time:l(c-dv),end_time:l(c),entity_ids:u,minimal_response:!0,no_attributes:!0,significant_changes_only:!1,include_start_time_state:!0}).then(d=>{let f=d&&d[t]||[],g=null;for(let m=f.length-1;m>0;m--)if(Ao.has(f[m].s)&&!Ao.has(f[m-1].s)){g=h(f[m]);break}if(g==null||o!==this._key)return null;let _=0;for(let m of u)for(let p of d[m]||[]){let b=h(p);!Ao.has(p.s)&&b<g&&b>_&&(_=b)}return e.callWS({type:"history/history_during_period",start_time:l(g-1e3),end_time:l(g-999),entity_ids:n,minimal_response:!1,no_attributes:!1,significant_changes_only:!1,include_start_time_state:!0}).then(m=>{if(o!==this._key)return;let p={},b=l(_||g);for(let x of n){let v=m&&m[x]&&m[x][0];if(!v)continue;let M=e.states[x];p[x]={entity_id:x,state:String(v.s),attributes:{...M&&M.attributes||{},...v.a||{}},last_changed:b,last_updated:b,lastKnown:!0}}this.data={states:p,gap:new Date(g),asof:_?new Date(_):null},r&&r()})}).catch(()=>{}).finally(()=>{this._busy=!1})}};function wf(s,e){let t=s instanceof Uint8Array?s:new Uint8Array(s),n=new DataView(t.buffer,t.byteOffset,t.byteLength),i=new TextDecoder,r=0,a=()=>{let g=0,_=1,m;do m=t[r++],g+=(m&127)*_,_*=128;while(m>=128&&r<=t.length);return g},o=g=>{if(g===0)a();else if(g===1)r+=8;else if(g===2){let _=a();r+=_}else if(g===5)r+=4;else throw new Error("vector tile: wire type "+g)},c=g=>g%2?-(g+1)/2:g/2,l=g=>{let _=null;for(;r<g;){let m=a(),p=m>>3,b=m&7;if(p===1&&b===2){let x=a();_=i.decode(t.subarray(r,r+x)),r+=x}else p===2&&b===5?(_=n.getFloat32(r,!0),r+=4):p===3&&b===1?(_=n.getFloat64(r,!0),r+=8):(p===4||p===5)&&b===0?_=a():p===6&&b===0?_=c(a()):p===7&&b===0?_=a()!==0:o(b)}return _},h=g=>{let _=[],m=0,p=0,b=null;for(;r<g;){let x=a(),v=x&7,M=x>>3;if(v===1||v===2)for(let y=0;y<M&&r<g;y++)m+=c(a()),p+=c(a()),v===1?_.push(b=[m,p]):b&&b.push(m,p);else v===7&&b&&b.push(b[0],b[1])}return _},u=(g,_,m)=>{let p={type:0,props:{},geom:[]},b=null;for(;r<g;){let x=a(),v=x>>3,M=x&7;if(v===2&&M===2){let y=a(),T=r+y;for(b=[];r<T;)b.push(a());r=T}else if(v===3&&M===0)p.type=a();else if(v===4&&M===2){let y=a(),T=r+y;p.geom=h(T),r=T}else o(M)}if(b)for(let x=0;x+1<b.length;x+=2)p.props[_[b[x]]]=m[b[x+1]];return p},d=g=>{let _="",m=4096,p=[],b=[],x=[];for(;r<g;){let M=a(),y=M>>3,T=M&7;if(T!==2){y===5&&T===0?m=a():o(T);continue}let A=a(),S=r+A;y===1?_=i.decode(t.subarray(r,S)):y===2?x.push(r,S):y===3?p.push(i.decode(t.subarray(r,S))):y===4&&b.push(l(S)),r=S}if(e&&!e.has(_))return null;let v=[];for(let M=0;M<x.length;M+=2)r=x[M],v.push(u(x[M+1],p,b));return r=g,{name:_,extent:m,features:v}},f={};for(;r<t.length;){let g=a(),_=g>>3,m=g&7;if(_===3&&m===2){let p=a(),b=r+p,x=d(b);x&&(f[x.name]=x),r=b}else o(m)}return f}var pv=40075016686e-3,Sf=14,mv=new Set(["ocean","water_polygons","water_lines","land","sites","buildings","streets","street_polygons","street_labels","addresses","place_labels"]),gv=/^(footway|path|cycleway|steps|track|bridleway|pedestrian)$/,Uh=6e4,_v=16,Ef={footway:[0,1],path:[0,1],cycleway:[0,1],steps:[0,1],bridleway:[0,1],track:[0,1.6],service:[1,2.2],pedestrian:[1,3],busway:[2,3],bus_guideway:[2,3],unclassified:[2,4],residential:[2,4],living_street:[2,4],tertiary:[3,5],secondary:[4,5.5],primary:[5,6],trunk:[6,6.5],motorway:[6,7]},bv=[.6,.7,.8,1,1.25,1.6,2.1],Oh={rail:[1.4,[7,5]],narrow_gauge:[1.4,[7,5]],tram:[1,[4,4]],light_rail:[1,[4,4]],funicular:[1,[4,4]],monorail:[1,[4,4]]},Af=/^(runway|taxiway|subway)$/,xv=/^(forest|wood|park|grass|grassland|meadow|garden|village_green|recreation_ground|playground|golf_course|orchard|vineyard|allotments|cemetery|grave_yard|scrub|heath)$/,Os=(s,e)=>`rgba(${s},${e})`,vv=s=>{let e=s?"236,238,246":"26,28,36",t=s?1:.8;return{green:s?"rgba(96,190,130,.12)":"rgba(52,150,84,.16)",water:s?"rgba(96,150,225,.28)":"rgba(64,128,214,.24)",area:Os(e,.11*t),parking:Os(e,.05*t),building:Os(e,s?.085:.07),rail:Os(e,.34*t),tram:Os(e,.24*t),street:[.15,.2,.3,.38,.42,.46,.5].map(n=>Os(e,n*t)),line:s?"rgba(64,156,255,.6)":"rgba(0,112,240,.55)"}},Tf=(s,e)=>{let t=s*Math.PI/180;return[(e+180)/360,(1-Math.log(Math.tan(t)+1/Math.cos(t))/Math.PI)/2]},Ro=class{constructor(e){this.canvas=e,this.tiles=new Map,this.loading=new Map,this.key="",this.shown=!1,this.off=!1,this.offUntil=0,this.draws=0,this.address="",this.place="",this.marks=null}update(e,t,n){if(!(!!e&&typeof e.fetchWithAuth=="function"&&t.w>20&&t.h>20&&!this.off&&Date.now()>=this.offUntil)){this._show(!1,n),this.key="";return}if(!(isFinite(t.lat)&&isFinite(t.lon))||Math.abs(t.lat)>85||t.lat===0&&t.lon===0){(t.w!==this.dw||t.h!==this.dh)&&(this._show(!1,n),this.key="");return}let r=t.dest&&isFinite(t.dest.lat)&&isFinite(t.dest.lon)&&Math.abs(t.dest.lat)<85?t.dest:null,a=this._view(t,r),o=[a.z,t.span,t.dark?1:0,t.w,t.h,a.dpr,t.ax,t.ay,t.rx,t.ry,t.driving?1:0,t.numberFirst?1:0,r?r.lat.toFixed(4)+","+r.lon.toFixed(4):""].join("|");if(o===this.key&&this.at&&Math.hypot(a.carT[0]-this.at[0],a.carT[1]-this.at[1])*a.ppt<2)return;this.key=o,this.at=a.carT;let c=this.job=(this.job||0)+1,l=()=>c!==this.job||!this.key;this._tile(e,a.z,a.need[0][0],a.need[0][1],!0).then(h=>h&&!l()?Promise.all(a.need.map(u=>this._tile(e,a.z,u[0],u[1]))):null).then(h=>{if(!l()){if(!h){this._show(!1,n),this.key="";return}this._draw(a,t,h),this.dw=t.w,this.dh=t.h,this.marks={car:a.car,dest:a.dest};try{this.address=a.z===Sf?this._address(a,t,h):""}catch{this.address=""}try{this.place=a.dest?this._place(a,h):""}catch{this.place=""}this.shown=!0,n&&n(!0)}}).catch(()=>{l()||(this.key="",this.offUntil=Date.now()+Uh,this._show(!1,n))})}_view(e,t){let n=Tf(e.lat,e.lon),i=pv*Math.cos(e.lat*Math.PI/180),r=e.span/300,a=n[0],o=n[1],c=null;if(t){c=Tf(t.lat,t.lon);let A=c[0]-n[0];A>.5?A-=1:A<-.5&&(A+=1),c=[n[0]+A,c[1]];let S=c[1]-n[1],w=e.fit||[e.rx*e.w*.46,e.ry*e.h*.46];r=Math.max(r,Math.abs(A)/2*i/w[0],Math.abs(S)/2*i/w[1]),a=n[0]+A/2,o=n[1]+S/2}let l=Math.max(1,Math.min(Sf,Math.floor(Math.log2(i/(r*256))))),h=2**l,u=a*h,d=o*h,f=i/h,g=f/r,_=u-e.ax*e.w/g,m=u+(1-e.ax)*e.w/g,p=d-e.ay*e.h/g,b=d+(1-e.ay)*e.h/g,x=[],v=Math.floor(u),M=Math.floor(d),y=A=>(A%h+h)%h;x.push([y(v),M,v]);for(let A=Math.floor(p);A<=Math.floor(b);A++)for(let S=Math.floor(_);S<=Math.floor(m);S++)A>=0&&A<h&&x.length<9&&!(S===v&&A===M)&&x.push([y(S),A,S]);let T=A=>[e.ax*e.w+(A[0]*h-u)*g,e.ay*e.h+(A[1]*h-d)*g];return{z:l,n:h,tx:u,ty:d,cx:v,cy:M,ppt:g,mpp:r,tileM:f,need:x,carT:[n[0]*h,n[1]*h],destT:c&&[c[0]*h,c[1]*h],car:T(n),dest:c&&T(c),dpr:Math.min(2,window.devicePixelRatio||1)}}_tile(e,t,n,i,r){let a=t+"/"+n+"/"+i,o=this.tiles.get(a);if(o)return this.tiles.delete(a),this.tiles.set(a,o),Promise.resolve(o);if(this.loading.has(a))return this.loading.get(a);let c=h=>{for(this.tiles.set(a,h);this.tiles.size>_v;)this.tiles.delete(this.tiles.keys().next().value);return h},l=e.fetchWithAuth(`/api/map_tiles/vector/${a}.mvt`).then(h=>{if(h&&h.ok)return yv(h).then(d=>c(wf(d,mv)));let u=h?h.status:0;if(u===401||u===403||u===404&&r)this.off=!0;else{if(u===404||u===204)return c({});r&&(this.offUntil=Date.now()+Uh)}return null}).catch(()=>(r&&(this.offUntil=Date.now()+Uh),null)).finally(()=>this.loading.delete(a));return this.loading.set(a,l),l}_show(e,t){e||(this.address="",this.place="",this.marks=null),e!==this.shown&&(this.shown=e,t&&t(e))}clear(){this.key="",this.shown=!1,this.address="",this.place="",this.marks=null}_place(e,t){let n=e.tileM,i=Math.hypot(e.destT[0]-e.carT[0],e.destT[1]-e.carT[1])*n,r=null;return e.need.forEach((a,o)=>{let c=t[o]&&t[o].place_labels;if(c)for(let l of c.features){let h=l.props.name;if(!(l.type!==1||!h))for(let u of l.geom){let d=Math.hypot(a[2]+u[0]/c.extent-e.destT[0],a[1]+u[1]/c.extent-e.destT[1])*n;d<Math.max(3e3,i/4)&&(!r||d<r.d)&&(r={d,name:String(h)})}}}),r?r.name:""}_address(e,t,n){let i=e.tileM,r=(h,u,d)=>e.need.forEach((f,g)=>{let _=n[g]&&n[g][h];if(!_)return;let m=i/_.extent,p=(f[2]-e.carT[0])*i,b=(f[1]-e.carT[1])*i;for(let x of _.features)x.type===u&&d(x,m,p,b)}),a=null,o=null;t.driving||r("addresses",1,(h,u,d,f)=>{let g=h.props.housenumber;if(!(g==null||g===""))for(let _ of h.geom){let m=d+_[0]*u,p=f+_[1]*u,b=Math.hypot(m,p);b<40&&(!a||b<a.d)&&(a={d:b,x:m,y:p,n:String(g)})}});let c=a?a.x:0,l=a?a.y:0;return r("street_labels",2,(h,u,d,f)=>{let g=h.props.name;if(!g)return;let _=String(h.props.kind||""),m=gv.test(_)?30:_==="service"?15:0;for(let p of h.geom)for(let b=0;b+3<p.length;b+=2){let x=d+p[b]*u,v=f+p[b+1]*u,M=d+p[b+2]*u-x,y=f+p[b+3]*u-v,T=M*M+y*y,A=T?Math.max(0,Math.min(1,((c-x)*M+(l-v)*y)/T)):0,S=Math.hypot(c-x-A*M,l-v-A*y);S<90&&(!o||S+m<o.s)&&(o={s:S+m,name:String(g)})}}),o?a?t.numberFirst?a.n+" "+o.name:o.name+" "+a.n:o.name:""}_draw(e,t,n){let i=this.canvas,r=e.dpr,a=Math.round(t.w*r),o=Math.round(t.h*r);(i.width!==a||i.height!==o)&&(i.width=a,i.height=o);let c=this.g||(this.g=i.getContext("2d",{willReadFrequently:!0})),l=vv(t.dark),h=e.mpp<3,u=Math.pow(1.5/e.mpp,.8),d=Math.max(1,Math.round(e.ppt*r)),f=Math.round(t.ax*a-(e.tx-e.cx)*d),g=Math.round(t.ay*o-(e.ty-e.cy)*d);c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,0,a,o),c.lineCap="round",c.lineJoin="round";let _=(y,T)=>e.need.forEach((A,S)=>{let w=n[S]&&n[S][y];if(!w||!w.features.length)return;let E=d/w.extent;c.save(),c.setTransform(E,0,0,E,f+(A[2]-e.cx)*d,g+(A[1]-e.cy)*d),c.beginPath(),c.rect(0,0,w.extent,w.extent),c.clip(),T(w.features,E),c.restore()}),m=(y,T,A)=>{let S=0;c.beginPath();for(let w of y)if(w.type===T&&(!A||A(w.props))){S++;for(let E of w.geom){c.moveTo(E[0],E[1]);for(let k=2;k<E.length;k+=2)c.lineTo(E[k],E[k+1])}}return S},p=(y,T,A)=>_(y,S=>{m(S,3,A)&&(c.fillStyle=T,c.fill())}),b=(y,T,A,S,w)=>_(y,(E,k)=>{m(E,2,S)&&(c.lineWidth=Math.max(.6,A)*r/k,c.setLineDash(w?w.map(D=>D*r/k):[]),w||(c.globalCompositeOperation="destination-out",c.strokeStyle="#000",c.stroke(),c.globalCompositeOperation="source-over"),c.strokeStyle=T,c.stroke())}),x=y=>!!y.tunnel,v=y=>String(y.kind||""),M=y=>!y.rail&&!Oh[v(y)]&&!Af.test(v(y));p("land",l.green,y=>xv.test(v(y))),p("sites",l.parking,y=>v(y)==="parking"),p("ocean",l.water),p("water_polygons",l.water),b("water_lines",l.water,1.2*u,y=>!x(y)&&!/^(river|canal)$/.test(v(y))),b("water_lines",l.water,3*u,y=>!x(y)&&/^(river|canal)$/.test(v(y))),p("street_polygons",l.area),h&&p("buildings",l.building);for(let y of[!0,!1]){for(let[T,A]of Object.entries(Ef)){if(!h&&A[0]===0)continue;let S=Math.max(bv[A[0]],A[1]*u),w=l.street[y?Math.max(0,A[0]-2):A[0]];b("streets",w,S*.7,E=>M(E)&&x(E)===y&&v(E)===T&&!!E.link),b("streets",w,S,E=>M(E)&&x(E)===y&&v(E)===T&&!E.link)}b("streets",l.street[y?0:1],2.2*u,T=>M(T)&&x(T)===y&&!Ef[v(T)])}for(let[y,T]of Object.entries(Oh))b("streets",y==="rail"||y==="narrow_gauge"?l.rail:l.tram,T[0]*Math.max(.8,u),A=>v(A)===y&&!x(A),T[1]);if(b("streets",l.rail,1.4*Math.max(.8,u),y=>!!y.rail&&!Oh[v(y)]&&!Af.test(v(y))&&!x(y),[7,5]),e.dest&&(c.setTransform(1,0,0,1,0,0),c.beginPath(),c.moveTo(e.car[0]*r,e.car[1]*r),c.lineTo(e.dest[0]*r,e.dest[1]*r),c.setLineDash([.1,7*r]),c.lineCap="round",c.lineWidth=2.6*r,c.strokeStyle=l.line,c.stroke(),c.setLineDash([])),(t.rx||.7)<3){let y=(t.rx||.7)*a,T=(t.ry||.7)*o,A=c.createRadialGradient(0,0,0,0,0,1);A.addColorStop(0,"rgba(0,0,0,1)"),A.addColorStop(.3,"rgba(0,0,0,1)"),A.addColorStop(.55,"rgba(0,0,0,.6)"),A.addColorStop(.8,"rgba(0,0,0,.2)"),A.addColorStop(1,"rgba(0,0,0,0)"),c.setTransform(y,0,0,T,t.ax*a,t.ay*o),c.globalCompositeOperation="destination-in",c.fillStyle=A,c.fillRect(-20,-20,40,40),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over"}this.draws++}};function yv(s){return s.arrayBuffer().then(e=>{let t=new Uint8Array(e);return t.length>2&&t[0]===31&&t[1]===139&&typeof DecompressionStream=="function"?new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer().then(n=>new Uint8Array(n)):t})}var Bh="1.6.0-ro.10",Mv=["tesla_fleet","tessie"],wv=6e4,Dr="garage-for-tesla-ro-card",Co=s=>_i[s]||_i[eu],Fh=s=>new URL("./"+s.file,import.meta.url).href,ln=new Set(["unavailable","unknown","",null,void 0]),nt=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Rf(s,e,t){let n=a=>[1,3,5].map(o=>parseInt(a.slice(o,o+2),16)),i=n(s),r=n(e);return"#"+i.map((a,o)=>Math.round(a+(r[o]-a)*t).toString(16).padStart(2,"0")).join("")}function Sv(s){let e=parseInt(s.slice(1,3),16)/255,t=parseInt(s.slice(3,5),16)/255,n=parseInt(s.slice(5,7),16)/255,i=Math.max(e,t,n),r=Math.min(e,t,n),a=(i+r)/2,o=0,c=0;if(i!==r){let l=i-r;c=a>.5?l/(2-i-r):l/(i+r),o=i===e?(t-n)/l+(t<n?6:0):i===t?(n-e)/l+2:(e-t)/l+4,o*=60}return[o,c]}function Ev(s,e){if(e)return s.vivid?{center:Rf(s.hex,"#1a1a1c",.38),mid:Rf(s.hex,"#0e0e10",.72),edge:"#09090a"}:{center:"#2e2f33",mid:"#1c1d20",edge:"#0e0e10"};if(!s.vivid)return{center:"#f7f8fa",mid:"#e8eaed",edge:"#d3d6db"};let[t,n]=Sv(s.hex),i=Math.min(54,Math.round(n*100));return{center:`hsl(${t} ${i}% 42%)`,mid:`hsl(${t} ${i-4}% 33%)`,edge:`hsl(${t} ${i-8}% 22%)`,vivid:!0}}var Av='<svg viewBox="0 0 34 70" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="24" height="64" rx="11"/><path d="M8 22h18M8 50h18" opacity=".6"/><rect x="1" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="1" y="48" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="48" width="4" height="10" rx="2" fill="currentColor"/></svg>',zh=class extends HTMLElement{static getConfigElement(){return document.createElement(Dr+"-editor")}static getStubConfig(e){let t=xi(e);return t?{device_id:t,color:"pearl_white"}:{color:"pearl_white"}}constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._busy=new Set,this._optim={},this._seatMode={},this._infoEls=[],this._stats=new Mo,this._tripStats=new Eo,this._last=new To}setConfig(e){if(!e)throw new Error("Invalid configuration");let t=i=>i?[i.car_model,i.model_url,i.model_buffer&&i.model_buffer.byteLength].join("|"):"",n=this._built&&t(this._config)!==t(e);this._config=Object.assign({color:"pearl_white",theme:"auto"},e),this._structKey=null,this._readonly()&&(clearTimeout(this._tempT),this._pendTemp=null,this._pending=null,this._optim={},this._busy.clear(),this.$&&this.$.scrim.classList.remove("show")),n&&this._reloadModel(),this._hass&&this._render()}getCardSize(){return 12}getGridOptions(){return{columns:"full",rows:"auto",min_rows:8}}set hass(e){this._hass=e,this._config&&(this._built||this._build(),this._render())}get hass(){return this._hass}connectedCallback(){clearInterval(this._tick),this._tick=setInterval(()=>{this._built&&this._hass&&this._config&&this._render()},6e4),this._scene&&this._scene.start(),this._onWin&&(addEventListener("resize",this._onWin),window.visualViewport&&visualViewport.addEventListener("resize",this._onWin),this._layout())}disconnectedCallback(){clearInterval(this._tick),this._scene&&this._scene.stop(),this._onWin&&(removeEventListener("resize",this._onWin),window.visualViewport&&visualViewport.removeEventListener("resize",this._onWin))}_build(){this._built=!0;let e=this.shadowRoot;e.innerHTML=`<style>${Kh}</style>
      <ha-card><div class="root dark">
        <section class="stage">
          <div class="mmap"><canvas aria-hidden="true"></canvas><span class="mosm">\xA9 OpenStreetMap</span></div>
          <canvas aria-label="3D"></canvas>
          <span class="mdest"></span><span class="mdot"></span><span class="maddr"></span>
          <div class="loading">\u2026</div>
          <header class="hdr">
            <div class="name"></div>
            <div class="batt"><span class="cell"><span class="fill"></span></span><ha-icon class="bolt" icon="mdi:lightning-bolt"></ha-icon><span class="pct"></span><span class="rng"></span></div>
            <div class="line status"></div>
            <div class="line temps"></div>
            <div class="vls"></div>
            <div class="alerts"></div>
          </header>
          <div class="tags"></div>
          <footer class="foot">
            <div class="odo"></div>
            <div class="shortcuts"></div>
            <div class="tyres"></div>
          </footer>
          <div class="toast"></div>
          <div class="credit scredit"></div>
          <button class="menubtn"><ha-icon icon="mdi:tune-variant"></ha-icon><span></span></button>
        </section>
        <div class="mscrim"></div><aside class="menu" aria-label="Controlos"></aside>
        <aside class="info" aria-label="Info"></aside>
        <div class="scrim"><div class="sheet" role="alertdialog" aria-modal="true"><div class="hd"><span class="sic"><ha-icon></ha-icon></span><div class="m"><b></b><p></p></div></div><div class="bt"><button class="no"></button><button class="yes"></button></div></div></div>
      </div></ha-card>`;let t=n=>e.querySelector(n);this._mini=new Ro(t(".mmap canvas")),this.$={root:t(".root"),stage:t(".stage"),canvas:t(".stage > canvas"),mmap:t(".mmap"),mdot:t(".mdot"),mdest:t(".mdest"),maddr:t(".maddr"),loading:t(".loading"),name:t(".name"),batt:t(".batt"),fill:t(".fill"),pct:t(".pct"),rng:t(".rng"),status:t(".status"),temps:t(".temps"),vls:t(".vls"),alerts:t(".alerts"),tags:t(".tags"),odo:t(".odo"),shortcuts:t(".shortcuts"),tyres:t(".tyres"),menu:t(".menu"),scrim:t(".scrim"),toast:t(".toast"),foot:t(".foot"),scredit:t(".scredit"),info:t(".info"),hdr:t(".hdr")},this.$.scrim.querySelector(".no").onclick=()=>this._closeConfirm(!1),this.$.vls.addEventListener("click",n=>{n.target.closest&&n.target.closest(".rf")&&(n.preventDefault(),this._refresh())}),this.$.scrim.querySelector(".yes").onclick=()=>this._closeConfirm(!0),this.$.scrim.onclick=n=>{n.target===this.$.scrim&&this._closeConfirm(!1)},this.$.scrim.addEventListener("keydown",n=>{n.key==="Escape"&&this._closeConfirm(!1)}),e.querySelector(".menubtn").onclick=()=>this._menu(!0),e.querySelector(".mscrim").onclick=()=>this._menu(!1),this._initScene(),this._ro=new ResizeObserver(()=>this._layout()),this._ro.observe(this.$.root),this._ro.observe(this.$.info),this._onWin=()=>this._layout()}_reloadModel(){this._scene&&(this._scene.dispose(),this._scene=null);let e=document.createElement("canvas");e.setAttribute("aria-label","3D"),this.$.canvas.replaceWith(e),this.$.canvas=e,this.$.loading.classList.remove("done"),this.$.tags.classList.remove("show"),this._initScene()}_initScene(){try{let e=Co(this._config.car_model);if(this._scene=new yo(this.$.canvas,this._config.model_url||Fh(e),{...e.scene||{},paintName:e.paint,length:e.length,buffer:this._config.model_buffer,wcUrl:Fh({file:"garage-for-tesla-wallconnector.glb"}),scUrl:Fh({file:"garage-for-tesla-supercharger.glb"}),onReady:()=>{this.$.loading.classList.add("done"),this.$.tags.classList.add("show"),this._syncScene()},onError:()=>{this.$.loading.textContent="Model failed to load"},onFrame:()=>this._placeTags()}),this._scene.failed){this.$.loading.textContent="WebGL not available";return}this._layout(),this._syncScene(),this.isConnected&&this._scene.start()}catch(e){console.error("Garage for Tesla",e),this.$.loading.textContent=String(e.message||e)}}_layout(){let e=this.$.root,t=e.clientWidth,n=this._config||{},i=!!this._infoOn,r=t>0&&t<(i?640:860),a=i&&t>=900,o=i&&!a;e.classList.toggle("narrow",r),r||e.classList.remove("menu-open"),r!==this._narrow&&(this._narrow=r,this._infoOn&&this._hass&&this._renderInfo()),e.classList.toggle("has-info",i),e.classList.toggle("dash",a),e.classList.toggle("stack",o),this.style.height=o?"auto":"",n.height?e.style.setProperty("--gft-h",n.height):r&&!o&&e.style.setProperty("--gft-fit",this._fitHeight()||"");let c=this._readonly(),l=a?Math.max(.75,Math.min(t/1280,e.clientHeight/720,1.6)):1,h=this._ui=+n.scale>0?Math.max(.7,Math.min(2,+n.scale)):Math.round(l*100)/100;e.style.setProperty("--ui",h);let u=c?n.tags:null;this._quietTags=u==="alerts"||c&&r&&u!=="always",this.$.tags.style.display=u==="none"?"none":"";for(let p of this._tagEls||[])p.hb=p.h;let d=this.$.stage,f=d.clientWidth,g=d.clientHeight,_=this.$.hdr;this._dash=a?this._dashBox(g):null;let m=r||i||this._noMenu?0:this.$.menu.offsetWidth+16;if(this._scene){let p=r?_.offsetHeight+(this._quietTags||u==="none"?14:40):0,b=this.$.foot.offsetHeight+8,x=null;a?(p=Math.round(_.offsetHeight*h*.55),b=g-this._dash.bottom+4,m=this._mapOn()?Math.round(f*.34):0,x={w:.8,h:.66}):o&&(p=Math.round(_.offsetHeight*h)+(this._quietTags||u==="none"?14:40)),this._scene.setInsets(b,p,r||o,m,x),this.$.canvas.style.touchAction=o?"pan-y":"none"}this._placeMap(a,o,m),this._placeTags()}_dashBox(e){let t=16,n=e,i=1e9;for(let r of this._infoEls)!r.html||r.el.hidden||r.s==="vehicle"||(r.s==="security"?(t=Math.max(t,r.el.offsetTop+r.el.offsetHeight+10),i=r.el.offsetLeft):n=Math.min(n,r.el.offsetTop-10));return{top:t,bottom:n,left:i}}_mapOn(){return this._config.map===!0}_mapHost(e){let t=this.$,n=t.canvas;t.mmap.parentNode!==e&&(e===t.stage?(t.stage.insertBefore(t.mmap,n),n.after(t.mdest,t.mdot,t.maddr)):e.append(t.mmap,t.mdest,t.mdot,t.maddr))}_placeMap(e,t,n){let i=this.$.stage,r=this.$.mmap,a=this._mapCard,o=this._mapOn();a&&(a.hidden=!(t&&o));let c=t&&a?a:i;this._mapHost(c);let l=c.clientWidth,h=c.clientHeight,u=String(this._config.map_position||"bottom-right"),d=()=>{this._mapBox=null,this._mini.clear(),r.classList.remove("on"),this.$.mdot.classList.remove("on"),this.$.mdest.classList.remove("on"),this.$.maddr.classList.remove("on")};if(!o||l<200||h<120){d();return}let f=e||t||u.includes("right"),g=e||t||u.includes("bottom"),_=this._ui||1,m=!e&&!t&&g&&!this.$.foot.classList.contains("empty")?this.$.foot.offsetHeight:0,p;if(t)p={x:0,y:0,w:l,h,ax:.5,ay:.5,rx:9,ry:9,ext:0,keep:0,mp:""};else if(e){let M=this._dash||this._dashBox(h),y=Math.round(l*.42),T=M.top,A=M.bottom-T;if(A<140){d();return}p={x:l-y,y:T,w:y,h:A,ax:.56,ay:.5,rx:.6,ry:.62,ext:0,mp:"",dash:!0}}else{let M=l-(f&&n||0),y=Math.round(Math.min(300,Math.max(150,M*.44),(h-m)*.7));p={x:f?l-(n||0)-y:0,y:g?h-m-y:0,w:y,h:y,ax:f?.68:.32,ay:g?.72:.3,rx:.72,ry:.72,ext:0}}this._mapBox=p,r.style.left=p.x+"px",r.style.top=p.y+"px",r.style.width=p.w+"px",r.style.height=p.h+"px";let b=r.querySelector(".mosm"),x=this.$.maddr,v=(p.ext||0)+6;b.style.left=f?"":"10px",b.style.right=f?"10px":"",b.style.top=g?"":"6px",b.style.bottom=g?v+"px":"",x.style.left=f?"":p.x+10+"px",x.style.right=f?l-p.x-p.w+10+"px":"",x.style.textAlign=f?"right":"left",x.style.top=g?"":p.y+6+Math.round(14*_)+"px",x.style.bottom=g?h-p.y-p.h+v+Math.round(14*_)+"px":"",x.style.maxWidth=Math.max(120,p.w-20)+"px",this._mapMarks(),this._renderMap()}_renderMap(){let e=this._mapBox,t=this._hass;if(!e||!t||!this._map)return;if(this._stats._busy&&!this._stats.data||this._tripStats._busy&&!this._tripStats.data){let A=this._mapT0||(this._mapT0=Date.now()),S=3e3-(Date.now()-A);if(S>0){clearTimeout(this._mapWait),this._mapWait=setTimeout(()=>this._renderMap(),S+10);return}}let i=this._ok("location"),r=i&&i.attributes||{},a=parseFloat(r.latitude),o=parseFloat(r.longitude),c=this._ok("shift"),l=!!c&&/^[drn]$/i.test(c.state),h=+this._config.map_span>0?+this._config.map_span:l?1500:400,u=this._dark()||this.$.stage.classList.contains("vivid"),d=this._config.map_destination===!1?null:this._nav(),f=d&&d.lat!=null?{lat:d.lat,lon:d.lon}:null,g=this._ui||1,_=e.mp!=null?e.mp:String(this._config.map_position||""),m=!/left/.test(_),p=22*g,b=(e.top||0)+(/top/.test(_)?p:0),x=e.h-(e.ext||0)-(/top/.test(_)?0:p),v=e.keep!=null?e.keep:.36,M=m?v*e.w:0,y=m?e.w:(1-v)*e.w,T=f?{ax:(M+y)/2/e.w,ay:(b+x)/2/e.h,rx:.66*(y-M)/e.w,ry:.62*(x-b)/e.h,fit:[Math.max(30,(y-M)/2-(e.dash?50:22)*g),Math.max(24,(x-b)/2-34*g)]}:{ax:e.ax,ay:e.ay,rx:e.rx,ry:e.ry};this._mini.update(t,{lat:a,lon:o,span:h,dark:u,w:e.w,h:e.h,...T,driving:l,dest:f,numberFirst:Br(t,this._config.language)==="en"},A=>{this.$.mmap.classList.toggle("on",A),this._mapMarks(),this._mapAddr()}),this._mapAddr()}_mapMarks(){let e=this._mapBox,t=this._mini.shown?this._mini.marks:null,n=this.$.mdot,i=this.$.mdest;if(!e)return;let r=t?t.car:[e.ax*e.w,e.ay*e.h];n.style.left=e.x+r[0]+"px",n.style.top=e.y+r[1]+"px",n.classList.toggle("on",!!t),t&&t.dest&&(i.style.left=e.x+t.dest[0]+"px",i.style.top=e.y+t.dest[1]+"px"),i.classList.toggle("on",!!(t&&t.dest))}_nav(){let e=this._ok("dest"),t=e&&e.attributes||{},n=parseFloat(t.latitude),i=parseFloat(t.longitude),r=isFinite(n)&&isFinite(i)&&!(n===0&&i===0),a=this._ok("eta"),o=this._num("dist_left"),c=this._ok("dest_name"),l=null,h=null;if(a){let u=parseFloat(a.state);if(a.attributes&&a.attributes.device_class==="timestamp"||/^\d{4}-\d\d-\d\dT/.test(a.state)){let d=new Date(a.state);isNaN(d)||(l=d,h=Math.round((d-Date.now())/6e4))}else isNaN(u)||(h=Math.round(/^h/i.test(this._unit("eta"))?u*60:u),l=new Date(Date.now()+h*6e4));h!=null&&h<-10&&(l=null,h=null)}return!r&&!l&&o==null?null:{lat:r?n:null,lon:r?i:null,name:c?String(c.state):"",at:l,mins:h,dist:o,distU:this._unit("dist_left")||"km",batt:this._num("arrival_batt"),delay:this._num("traffic")}}_mapAddr(){let e=this.$.maddr,t=this._ok("address"),n=!!this._mapBox&&this._mini.shown,i=this._config.map_address===!1||!n?"":t?String(t.state):this._mini.address,r=n&&this._config.map_destination!==!1?this._nav():null,a=r?["\u279C "+(r.name||this._mini.place||this._t("i_dest")),r.at?this._time(r.at):"",r.dist!=null?this._fmt(r.dist,r.dist<10?1:0)+" "+r.distU:""].filter(Boolean).join(" \xB7 "):"",o=(a?`<span class="mnav">${nt(a)}</span>`:"")+(i?`<span class="mad">${nt(i)}</span>`:"");e.innerHTML!==o&&(e.innerHTML=o),e.classList.toggle("on",!!o)}_setNoMenu(e){this._noMenu=!!e;let t=this.$.root;t.classList.toggle("no-menu",this._noMenu),this._noMenu&&t.classList.remove("menu-open"),this.$.scredit.innerHTML=this._noMenu?this._creditHtml(" \xB7 "):""}_fitHeight(){let e=window.visualViewport&&visualViewport.height||innerHeight,t=this.$.root.getBoundingClientRect().top+(scrollY||0);if(!(t>=0&&t<e*.5))return null;this._safe||(this._safe=document.createElement("div"),this._safe.style.cssText="position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none",document.body.appendChild(this._safe));let n=Math.floor(e-t-this._safe.offsetHeight-8);return n>=480?n+"px":null}_readonly(){return!!(this._config&&this._config.readonly)}_ent(e){return this._config.entities&&this._config.entities[e]||this._map[e]}_st(e){let t=this._ent(e),n=this._optim[e],i=this._lk(),r=t?i&&i.states[t]||this._hass.states[t]:void 0;return r&&!r.lastKnown&&!ln.has(r.state)&&this._noData()&&this._carEnt(t)?{...r,state:"unknown"}:!n||!r?r:(n.on?r.state!=="off"&&!ln.has(r.state):r.state==="off")||Date.now()>n.until?(delete this._optim[e],r):{...r,state:n.state}}_ok(e){let t=this._st(e);return t&&!ln.has(t.state)?t:null}_noData(){let e=this._ent("lock"),t=e&&this._hass.states[e];return!!t&&ln.has(t.state)}_carEnt(e){let t=this._hass.entities||{},n=t[this._ent("lock")],i=t[e];return!!(n&&i&&i.device_id===n.device_id&&i.platform===n.platform)}_lk(){return this._config.last_known!==!1&&this._noData()&&this._last.data?this._last.data:null}_pollLast(){if(this._config.last_known===!1||!this._noData()){this._last.data=null;return}let e=this._hass,t=this._ent("lock"),i=e.entities&&e.entities[t]?Object.keys(e.entities).filter(r=>this._carEnt(r)&&e.states[r]):[];this._last.poll(e,t,i,[this._ent("range"),this._ent("battery")],()=>{this._built&&this._hass&&this._render()})}_num(e){let t=this._ok(e),n=t?parseFloat(t.state):NaN;return isNaN(n)?null:n}_unit(e){let t=this._st(e);return t&&t.attributes.unit_of_measurement||""}_locale(){let e=this._config.language;return e&&e!=="auto"?e:this._hass.locale&&this._hass.locale.language||"en"}_fmt(e,t=0){try{return new Intl.NumberFormat(this._locale(),{minimumFractionDigits:t,maximumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}_fs(e){try{return this._hass.formatEntityState?this._hass.formatEntityState(e):e.state}catch{return e.state}}_t(e){return zr(this._hass,e,this._config.language)}_time(e){try{let t=e.toDateString()===new Date().toDateString();return new Intl.DateTimeFormat(this._locale(),t?{hour:"2-digit",minute:"2-digit"}:{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}).format(e)}catch{return e.toLocaleString()}}_targetTemp(){let e=this._ok("climate"),t=e&&e.attributes.temperature;return t!=null&&!isNaN(+t)?+t:this._num("temp_set")}_dataAge(){if(this._noData()){let t=this._lk();return t?t.asof||t.gap:null}let e=0;for(let[t,n]of Object.entries(this._map||{})){if(t==="online"||!/^(sensor|binary_sensor)\./.test(n))continue;let i=this._hass.states[n];if(!i||ln.has(i.state))continue;let r=Date.parse(i.last_updated||i.last_changed||"");r>e&&(e=r)}return e?new Date(e):null}_dark(){let e=this._config.theme;return e==="dark"?!0:e==="light"?!1:!!(this._hass.themes&&this._hass.themes.darkMode)}_paint(){let e=Co(this._config.car_model).colors||Object.keys(Vi);return Vi[e.includes(this._config.color)?this._config.color:e[0]]||Vi.pearl_white}_render(){let e=this._hass,t=this._config;this._device=t.device_id||xi(e),this._map=Gi(e,this._device);let n=t.teslamate_device_id;if(n&&n!==this._device&&Fr(e,n)==="TeslaMate"){let d=Gi(e,n);for(let f of Object.keys(d))gt[f].kind==="info"&&(this._map[f]=d[f])}this._pollLast();let i=this._dark(),r=this._paint(),a=Ev(r,i),o=this.$.root;if(o.classList.toggle("dark",i),o.classList.toggle("light",!i),o.classList.toggle("ro",this._readonly()),o.classList.toggle("lk",!!this._lk()),o.style.setProperty("--center",a.center),o.style.setProperty("--mid",a.mid),o.style.setProperty("--edge",a.edge),this.$.stage.classList.toggle("vivid",!!a.vivid),this._scene&&!this._scene.failed&&(this._scene.setTheme(i),this._scene.setPaint(r),this._scene.setInterior(t.interior==="black"?"black":"white"),this._scene.setFloorVivid&&this._scene.setFloorVivid(!i&&!!a.vivid)),!this._device||!Object.keys(this._map).length){this._structKey!=="empty"&&(this._structKey="empty",this._setNoMenu(!1),this._infoOn=!1,this._infoEls=[],this.$.info.innerHTML="",this._layout(),this.$.menu.innerHTML=`<div class="empty">${nt(this._t("no_car"))}</div>`,this._feedback(this.$.menu)),this.$.name.textContent=t.name||"Tesla";return}let c=JSON.stringify([this._device,this._map,t.menu,t.shortcuts,t.entities,Br(e,t.language),!!t.readonly,t.info,t.map,t.map_position]),l=c!==this._structKey;l&&(this._structKey=c,this._buildMenu(),this._buildShortcuts(),this._buildTags(),this._buildInfo()),this._renderHeader();let h=this._renderFoot();this._rows.forEach(d=>d.update()),this._scs.forEach(d=>d.update()),this._tagEls.forEach(d=>{d.update();let f=d.el.querySelector(".pill");d.pw=f?f.offsetWidth*(this._ui||1):0,d.ph=f?f.offsetHeight*(this._ui||1):0});let u=this._renderInfo();l||h||u?this._layout():this._renderMap(),this._syncScene()}_syncScene(){if(!this._scene||this._scene.failed||!this._map)return;this._scene.maxFps=+this._config.fps>0?Math.max(5,+this._config.fps):0,this._scene.setPlate(this._config.plate,this._config.plate_country);let{charging:e,plugged:t}=this._chargeInfo(),n=(v,M)=>this._ent(v)?this._ok(v):this._ok(M),i=n("climate","ro_climate"),r=v=>{let M=this._ok("tpms_warn_"+v);return!!(M&&M.state==="on")},a={frunk:"ro_frunk",trunk:"ro_trunk",charge_port:"ro_port"},o=v=>{let M=a[v]?n(v,a[v]):this._ok(v);return!!(M&&(M.state==="open"||M.state==="on"))},c=n("sentry","ro_sentry"),l={off:0,low:1,medium:2,med:2,high:3,0:0,1:1,2:2,3:3,"heat low":1,"heat medium":2,"heat high":3},h=v=>{let M=this._ok(v);return M&&l[String(M.state).toLowerCase()]||0},u=v=>{let M=this._ok(v),y=this._ok(v+"_cool");return!!(M&&/^cool /i.test(M.state)||y&&String(y.state).toLowerCase()!=="off")},d=this._ok("steering_heat"),f=this._ok("steering_level"),g=!!(d&&d.state==="on"||f&&h("steering_level")>0);this._scene.setCarState({sentry:!!(c&&c.state==="on"),charging:e,plugged:!!t,climate:!!(i&&i.state!=="off"),tpmsWarn:{fl:r("fl"),fr:r("fr"),rl:r("rl"),rr:r("rr")},seatHeat:{fl:h("seat_fl"),fr:h("seat_fr"),rl:h("seat_rl"),rr:h("seat_rr")},seatCool:{fl:u("seat_fl"),fr:u("seat_fr")},steerHeat:g,open:{port:o("charge_port"),frunk:o("frunk"),trunk:o("trunk"),df:o("door_df"),dr:o("door_dr"),pf:o("door_pf"),pr:o("door_pr")}});let _=this._num("energy_added");this._scene.setFloorText&&this._scene.setFloorText(t&&_!=null?"+"+this._fmt(_,1)+" "+(this._unit("energy_added")||"kWh"):"");let m=this._config.charger||"plugged",p=t&&this._fastCharge(e),b=this._ok("wall_connector"),x=!!(b&&/error|fault|falha/i.test(b.state));this._scene.setWallConnector&&this._scene.setWallConnector({show:m==="always"?!p:m==="off"?!1:!!t&&!p,connected:!!t&&!p,led:x?"error":!t||p?"standby":e?"charge":"blue"}),this._scene.setSupercharger&&this._scene.setSupercharger({show:m!=="off"&&p})}_fastCharge(e){let t=this._ok("fast_charger");if(t)return t.state==="on";let n=this._ok("cable"),i=n&&n.attributes||{};if(i.fast_charger_present===!0)return!0;let r=this._ok("charger_type"),a=String(r?r.state:i.fast_charger_type||"");if(/supercharger|ccs|chademo|combo/i.test(a))return!0;if(/singlewirecan/i.test(a)||!e)return!1;let o=this._ok("charge_power"),c=this._unit("charge_power"),l=this._num("charge_power");l!=null&&/^w$/i.test(c)&&(l/=1e3);let h=this._num("charger_current")??(o&&o.attributes.charger_amps_actual!=null?parseFloat(o.attributes.charger_amps_actual):null);return h!=null&&!isNaN(h)&&l!=null&&h<=1&&l>3?!0:l!=null&&l>22}_chargeInfo(){let e=this._ok("charging"),t=this._ok("cable"),n=e?e.state:t&&t.attributes.charging_state,i=n?String(n).toLowerCase():"",r=i==="charging"||i==="starting",a=r||(t?t.state==="on":!!(i&&i!=="disconnected")),o=this._minsToFull();return{st:i,charging:r,plugged:a,complete:i==="complete",mins:o,power:this._num("charge_power"),powerU:this._unit("charge_power")||"kW"}}_minsToFull(){let e=this._ok("time_to_full");if(!e)return null;let t=String(e.state).trim();if(e.attributes.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}[T ]/.test(t)){let i=Date.parse(t);return isNaN(i)?null:Math.max(0,(i-Date.now())/6e4)}let n=parseFloat(t);return isNaN(n)?null:(/^h/.test(this._unit("time_to_full"))&&(n*=60),n)}_dur(e){if(e==null)return"";e=Math.round(e);let t=Math.floor(e/60),n=e%60;return t?`${t} h ${String(n).padStart(2,"0")} min`:`${n} min`}_renderHeader(){let e=this.$,t=this._config,n=this._hass.devices&&this._hass.devices[this._device];e.name.textContent=t.name||n&&(n.name_by_user||n.name)||"Tesla";let i=this._num("battery"),r=this._num("range"),a=this._chargeInfo();e.fill.style.width=(i==null?0:Math.max(4,Math.min(100,i)))+"%",e.pct.textContent=i==null?"\u2014":this._fmt(i)+" %",e.rng.textContent=r==null?"":"\xB7 "+this._fmt(r)+" "+this._unit("range"),e.batt.classList.toggle("charging",a.charging),e.batt.classList.toggle("low",i!=null&&i<=15&&!a.charging);let o=[],c=this._ok("shift"),l=c?c.state.toLowerCase():"",h=this._ok("online"),u=this._ok("ro_state");if(/^[drn]$/.test(l)){let y=this._num("speed");o.push(this._t("driving")+(y!=null?" \xB7 "+this._fmt(y)+" "+this._unit("speed"):""))}else a.charging?o.push(this._t("charging_s")+(a.mins!=null?" \xB7 "+this._dur(a.mins)+" "+this._t("until")+" "+((this._num("charge_limit")??this._num("ro_limit"))!=null?this._fmt(this._num("charge_limit")??this._num("ro_limit"))+" %":"100 %"):"")):a.complete&&a.plugged?o.push(this._t("complete")):a.plugged?o.push(this._t("plugged")):h&&h.state==="off"||u&&/^asleep$/i.test(u.state)?o.push(this._t("asleep")):u&&/^offline$/i.test(u.state)?o.push(this._t("offline")):o.push(this._t("parked"));let d=!this._ent("lock")&&this._ok("ro_locked");d&&d.state==="off"&&o.push(this._t("locked"));let f=this._ok("location");f&&o.push(f.state==="home"?this._t("home"):f.state==="not_home"?this._t("away"):this._fs(f)),e.status.innerHTML=`<ha-icon icon="${a.charging?"mdi:ev-station":f?"mdi:map-marker-outline":"mdi:car-outline"}"></ha-icon><span>${o.map(nt).join(' <span class="dotsep">\xB7</span> ')}</span>`;let g=this._num("inside_temp"),_=this._num("outside_temp"),m=this._infoOn&&this._infoSecs().includes("climate");e.temps.innerHTML=m||g==null&&_==null?"":`<ha-icon icon="mdi:thermometer"></ha-icon><span>${[g!=null?this._t("inside")+" "+this._fmt(g)+"\xB0":"",_!=null?this._t("outside")+" "+this._fmt(_)+"\xB0":""].filter(Boolean).join(' <span class="dotsep">\xB7</span> ')}</span>`;let p=[];d&&d.state==="on"&&p.push(`<span class="alert"><ha-icon icon="mdi:lock-open-variant"></ha-icon>${nt(this._t("unlocked"))}</span>`);let b={df:"seat_fl",pf:"seat_fr",dr:"seat_rl",pr:"seat_rr"},x=0;for(let y of Object.keys(b)){let T=this._ok("door_"+y);T&&T.state==="on"&&x++}let v=this._infoOn?this._infoSecs():[];x&&!v.includes("security")&&p.push(`<span class="alert"><ha-icon icon="mdi:car-door"></ha-icon>${x} ${nt(this._t(x>1?"doors_open":"door_open"))}</span>`);for(let y of["fl","fr","rl","rr"]){let T=this._ok("tpms_warn_"+y);if(T&&T.state==="on"){p.push(`<span class="alert"><ha-icon icon="mdi:car-tire-alert"></ha-icon>${nt(this._t("tyres"))}</span>`);break}}let M=this._ok("update");M&&M.state==="on"&&!v.includes("vehicle")&&p.push(`<span class="alert info"><ha-icon icon="mdi:update"></ha-icon>${nt(this._t("update"))}</span>`),e.alerts.innerHTML=p.join("")}_renderFoot(){let e=this.$,t=this._num("odometer"),n=this._infoOn&&this._infoSecs().includes("vehicle");e.odo.innerHTML=t==null||n?"":`<span class="cap">${nt(this._t("odometer"))}</span><span class="v">${this._fmt(t)} ${nt(this._unit("odometer"))}</span>`;let i=o=>this._num("tpms_"+o);if(["fl","fr","rl","rr"].every(o=>i(o)==null))e.tyres.innerHTML="";else{let o=this._unit("tpms_fl"),c=/psi/i.test(o)?0:1,l=h=>{let u=i(h),d=this._ok("tpms_warn_"+h);return`<span class="${d&&d.state==="on"?"w":""}">${u==null?"\u2014":this._fmt(u,c)}</span>`};e.tyres.innerHTML=`<span class="cap">${nt(this._t("tyres"))} \xB7 ${nt(o)}</span><div class="tv">${l("fl")}${Av}${l("fr")}${l("rl")}${l("rr")}</div>`}let r=!e.odo.innerHTML&&!e.tyres.innerHTML&&!(this._scs&&this._scs.length),a=e.foot.classList.contains("empty");return e.foot.classList.toggle("empty",r),r!==a}_infoSecs(){if(!this._readonly())return[];let e=this._config.info;return e===!1?[]:(Array.isArray(e)?e:Zn).filter((t,n,i)=>Zn.includes(t)&&i.indexOf(t)===n)}_buildInfo(){let e=this.$.info,t=this._infoSecs();e.innerHTML="",this._infoEls=[],this.$.vls.innerHTML="";for(let n of t){if(nu.includes(n)){this._infoEls.push({s:n,el:this.$.vls,body:this.$.vls,html:null});continue}let i=document.createElement("section");i.className="isec isec-"+n,i.setAttribute("aria-label",this._t(Vr[n])),e.appendChild(i),this._infoEls.push({s:n,el:i,body:i,html:null})}if(this._infoOn=t.length>0,this._mapCard=null,this._infoOn){let n=this._mapCard=document.createElement("div");n.className="mapcard",n.hidden=!0,e.appendChild(n);let i=document.createElement("div");i.className="credit",i.innerHTML=this._creditHtml(" \xB7 "),e.appendChild(i)}}_renderInfo(){if(!this._infoOn)return!1;this._infoEls.some(r=>r.s==="drive")&&this._tripStats.poll(this._hass,{odo:this._ent("odometer"),range:this._ent("range"),battery:this._ent("battery"),charging:this._ent("charging")},this._cap(),()=>{this._built&&this._hass&&this._render()}),this._infoEls.some(r=>r.s==="charging")&&this._stats.poll(this._hass,this._ent("energy_added"),()=>{this._built&&this._hass&&this._render()});let e=()=>this._infoEls.map(r=>r.el.offsetWidth+"x"+r.el.offsetHeight).join()+"|"+this.$.hdr.offsetHeight,t=!1,n=!1,i=e();for(let r of this._infoEls){let a=iu(this,r.s);a!==r.html&&(!a!=!r.html&&(t=!0),n=!0,r.html=a,r.body.innerHTML=a,r.el.hidden=!a)}return t||n&&e()!==i}_chargeStats(){return this._stats.data}_tripData(){return this._tripStats.data}_cap(){let e=this._config,t=+e.battery_kwh;return t>10&&t<250?t:/standard/.test(e.car_model||"")?60:75}_buildTags(){let e=this.$.tags;e.innerHTML="",this._tagEls=[];let t=this._readonly(),n=(a,o,c)=>{if(!this._ent(o))return;let l=document.createElement("div");l.className="tag"+(c.round?" round":""),l.style.setProperty("--h",(c.h||34)+"px");let h=t?"div":"button";l.innerHTML=`<span class="stem"></span><span class="dot"></span><${h} class="pill"><ha-icon></ha-icon>${c.round?"":'<span class="t"><b></b><small></small></span>'}</${h}>`,t||(l.querySelector(".pill").onclick=()=>this._act(o)),e.appendChild(l);let u={el:l,anchor:a,h:c.h||34,hc:c.hc||Math.round((c.h||34)*.65),update:()=>c.update(l,this._st(o))};return this._tagEls.push(u),u};n("lock","lock",{round:!t,h:30,hc:22,update:(a,o)=>{let c=!!o&&!ln.has(o.state),l=c&&o.state==="locked";a.querySelector("ha-icon").setAttribute("icon",l||!c?"mdi:lock":"mdi:lock-open-variant"),a.classList.toggle("warn",c&&!l);let h=c?this._t(l?"locked":"unlocked"):"";a.querySelector(".pill").setAttribute("aria-label",this._t("lock")+(h?": "+h:""));let u=a.querySelector("b");u&&(u.textContent=this._t("i_lock"),a.querySelector("small").textContent=h)}});let i=(a,o,c)=>(l,h)=>{let u=h&&h.state==="open",d=!!h&&!ln.has(h.state);l.querySelector("ha-icon").setAttribute("icon",c),l.querySelector("b").textContent=this._t(o),l.querySelector("small").textContent=d?this._t(u?"open":"closed"):"",l.classList.toggle("warn",u)};n("frunk","frunk",{h:46,hc:30,update:i("frunk","frunk","mdi:car-select")}),n("trunk","trunk",{h:112,hc:48,update:i("trunk","trunk","mdi:car-back")});let r=this._ent("charge_port")?"charge_port":this._ent("charging")?"charging":null;r&&n("port",r,{h:40,hc:28,update:a=>{let o=this._chargeInfo();a.querySelector("ha-icon").setAttribute("icon",o.charging?"mdi:lightning-bolt":(o.plugged,"mdi:ev-plug-type2")),a.classList.toggle("charging",o.charging),a.classList.toggle("plugged",o.plugged&&!o.charging);let c=this._ok("charge_port"),l=!this._ent("charge_port")&&this._ok("ro_port");a.classList.toggle("warn",!o.charging&&!o.plugged&&(!!c&&c.state==="open"||!!l&&l.state==="on"));let h=a.querySelector("b"),u=a.querySelector("small");if(o.charging)h.textContent=o.power!=null?this._fmt(o.power,o.power<10?1:0)+" "+o.powerU:this._t("charging_s"),u.textContent="";else if(o.plugged)h.textContent=this._t(o.complete?"complete":"plugged"),u.textContent=this._t("charge_port");else if(this._ent("charge_port")){let d=this._ok("charge_port");h.textContent=this._t("charge_port"),u.textContent=d?this._t(d.state==="open"?"open":"closed"):""}else{let d=this._ok("ro_port");h.textContent=this._t("charge_port"),u.textContent=d?this._t(d.state==="on"?"open":"closed"):""}}})}_placeTags(){if(!this._tagEls||!this._scene)return;let e=this._quietTags,t=this.$.stage.clientWidth;for(let n of this._tagEls){let i=this._scene.project(n.anchor);if(!i){n.el.classList.add("hide");continue}n.el.classList.toggle("hide",!i.visible||e&&!/(^| )(warn|charging|plugged)( |$)/.test(n.el.className)),n.el.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`;let r=(n.pw||0)/2,a=r?Math.round(Math.max(8+r-i.x,Math.min(0,t-8-r-i.x))):0;a!==n.dx&&(n.dx=a,n.el.style.setProperty("--dx",a+"px"));let o=this._dash,c=o&&o.left<1e9&&i.x+a+r>o.left-8,l=c?o.top-4:6,h=n.hb||n.h,u=i.y-h-(n.ph||0),d=u<l?Math.max(8,Math.round(h+u-l)):h;d!==n.hs&&(n.hs=d,n.el.style.setProperty("--h",d+"px"))}}_shortcutKeys(){return this._readonly()?[]:(this._config.shortcuts||zs).filter(e=>this._ent(e)&&gt[e]&&gt[e].kind==="action"&&!gi.includes(e)).slice(0,6)}_buildShortcuts(){let e=this.$.shortcuts;e.innerHTML="",this._scs=[];let t=this._shortcutKeys();for(let n of t){let i=document.createElement("button");i.className="sc",i.innerHTML=`<span class="c"><ha-icon icon="${gt[n].icon}"></ha-icon></span><span class="l"></span>`,i.onclick=()=>this._act(n),e.appendChild(i),this._scs.push({update:()=>{let r=this._st(n);i.classList.toggle("on",this._isOn(n,r)),i.classList.toggle("busy",this._busy.has(n));let a=["climate","windows"].includes(n)?this._t("sc_"+n):this._t(n);n==="climate"&&r&&r.state!=="off"&&r.attributes.temperature!=null&&(a=this._fmt(r.attributes.temperature,1)+"\xB0"),n==="lock"&&(a=this._t(r&&r.state==="locked"?"locked":"unlocked"),i.querySelector("ha-icon").setAttribute("icon",r&&r.state==="locked"?"mdi:lock":"mdi:lock-open-variant")),i.querySelector(".l").textContent=a,i.setAttribute("aria-label",this._t(n))}})}}_isOn(e,t){if(!t)return!1;let n=gt[e].d;return n==="switch"?t.state==="on":n==="climate"?t.state!=="off"&&!ln.has(t.state):n==="cover"?t.state==="open":n==="lock"?t.state==="unlocked":!1}_menuKeys(){if(this._readonly())return[];let e=this._config,t=this._shortcutKeys();return(Array.isArray(e.menu)?e.menu.filter(i=>gt[i]&&this._ent(i)):Object.keys(gt).filter(i=>gt[i].kind==="action"&&this._ent(i)&&!this._hiddenByDefault(i))).filter(i=>!gi.includes(i)&&(i==="climate"||!t.includes(i)))}_buildMenu(){let e=this.$.menu;this._rows=[];let t=this._menuKeys();this._setNoMenu(!t.length);let n=this._t("menu_title");e.innerHTML=`<span class="grab"></span><div class="mh"><h2>${nt(n)}</h2><button class="x" aria-label="${nt(this._t("close"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>`,e.querySelector(".x").onclick=()=>this._menu(!1),this.shadowRoot.querySelector(".menubtn span").textContent=n;for(let r of Qh){let a=t.filter(l=>gt[l].sec===r);if(!a.length)continue;let o=document.createElement("div");o.className="sec sec-"+r,o.innerHTML=`<div class="st">${nt(this._t("sec_"+r))}</div><div class="grp"></div>`;let c=o.querySelector(".grp");a.forEach(l=>this._rows.push(this._row(c,l))),e.appendChild(o)}this._feedback(e);let i=document.createElement("div");i.className="credit",i.innerHTML=this._creditHtml("<br>"),e.appendChild(i)}_creditHtml(e){let t=Co(this._config.car_model).credit;return`Garage for Tesla ${Bh} \xB7 ${nt(this._t("not_affiliated"))}${e}${nt(this._t("model_credit"))}: <a href="${nt(t.url)}" target="_blank" rel="noopener">\u201C${nt(t.title)}\u201D</a> \xB7 ${nt(t.author)} \xB7 <a href="${nt(t.licenseUrl)}" target="_blank" rel="noopener">${nt(t.license)}</a>${t.changed?" \xB7 "+nt(this._t("model_changed")):""}${this._mapOn()?` \xB7 ${nt(this._t("map_credit"))}: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap</a>`:""}`}_feedback(e){if(this._config.feedback===!1)return;let t=this._hass,n=document.createElement("div");n.className="fb";let i=[...new Set(Object.keys(gt).map(a=>this._ent(a)).map(a=>a&&t.entities&&t.entities[a]&&t.entities[a].platform).filter(Boolean))],r={version:Bh,model:Co(this._config.car_model).name,integration:i.join(", "),ha:t.config&&t.config.version,client:yf()};n.innerHTML=[["idea","mdi:lightbulb-outline"],["bug","mdi:bug-outline"]].map(([a,o])=>`<a data-fb="${a}" href="${nt(Mf(a,r))}" target="_blank" rel="noopener"><ha-icon icon="${o}"></ha-icon>${nt(this._t("fb_"+a))}</a>`).join(""),e.appendChild(n)}_row(e,t){let n=gt[t],i=document.createElement("div");i.className="row";let r=t==="climate"&&this._shortcutKeys().includes("climate");i.innerHTML=`<span class="ic"><ha-icon icon="${r?"mdi:thermometer":n.icon||"mdi:car"}"></ha-icon></span><div class="top"><div class="tt"><b>${nt(this._t(r?"temp":t))}</b><small></small></div></div>`,e.appendChild(i);let a=i.querySelector(".top"),o=i.querySelector("small"),c=()=>this._ent(t),l=()=>{};if(["switch","lock"].includes(n.d)||n.d==="climate"){let h=document.createElement("button");h.className="sw",h.setAttribute("role","switch"),r||a.appendChild(h),h.onclick=()=>this._act(t);let u;if(n.d==="climate"){u=document.createElement("div"),u.className="stp",u.innerHTML='<button class="m" aria-label="\u2212">\u2212</button><span class="v"></span><button class="p" aria-label="+">+</button>',a.appendChild(u);let d=f=>{let g=this._st(t);if(!g)return;let _=g.attributes,m=parseFloat(this._pendTemp!=null?this._pendTemp:_.temperature)||21,p=_.target_temp_step||.5,b=Math.min(_.max_temp||28,Math.max(_.min_temp||15,Math.round((m+f*p)/p)*p));this._pendTemp=b,u.querySelector(".v").textContent=this._fmt(b,1)+"\xB0",clearTimeout(this._tempT),this._tempT=setTimeout(()=>{this._call("climate","set_temperature",{entity_id:c(),temperature:b},t),this._pendTemp=null},700)};u.querySelector(".m").onclick=()=>d(-1),u.querySelector(".p").onclick=()=>d(1)}l=()=>{let d=this._st(t),f=n.d==="lock"?d&&d.state==="locked":this._isOn(t,d);h.classList.toggle("on",!!f),i.classList.toggle("on",!!f&&!r),h.classList.toggle("busy",this._busy.has(t)),h.setAttribute("aria-checked",f?"true":"false"),i.classList.toggle("off-line",!d||ln.has(d.state)),n.d==="lock"?o.textContent=this._t(f?"locked":"unlocked"):n.d==="climate"?(o.style.display="none",u&&this._pendTemp==null&&d&&(u.querySelector(".v").textContent=d.attributes.temperature!=null?this._fmt(d.attributes.temperature,1)+"\xB0":"\u2014")):o.style.display="none"}}else if(n.d==="cover"||n.d==="button"){let h=document.createElement("button");h.className="cta",a.appendChild(h),h.onclick=()=>this._act(t),l=()=>{let u=this._st(t);if(h.classList.toggle("busy",this._busy.has(t)),i.classList.toggle("off-line",!u||ln.has(u.state)&&n.d!=="button"),n.d==="button"){h.textContent=this._t("press"),o.textContent="",o.style.display="none";return}let d=u&&u.state==="open";o.textContent=t==="windows"?d?this._t("vented"):this._t("closed"):d?this._t("open"):this._t("closed"),h.textContent=d?this._t("s_close"):t==="windows"?this._t("s_vent"):this._t("s_open")}}else if(n.d==="select"){let h=document.createElement("div");h.className="seg",i.appendChild(h),o.style.display="none";let u=null,d=null,f=!1,g=i.querySelector(".ic"),_=y=>/^cool /i.test(y),m=y=>/^heat /i.test(y),p={seat_fl:"seat_fl_cool",seat_fr:"seat_fr_cool"}[t],b=()=>p?this._ok(p):null,x=y=>!!y&&!ln.has(y.state)&&String(y.state).toLowerCase()!=="off",v=()=>this._seatMode[t]||"heat",M=y=>{let T=y.attributes.options||[],A=T.some(_),S=b(),w=A||!!S;if(g.classList.toggle("pick",w),g.setAttribute("role",w?"button":""),g.setAttribute("aria-label",w?this._t("seat_mode"):""),w&&g.querySelector("ha-icon").setAttribute("icon",v()==="cool"?"mdi:car-seat-cooler":"mdi:car-seat-heater"),h.innerHTML="",w&&f){for(let[I,B]of[["heat","mdi:car-seat-heater"],["cool","mdi:car-seat-cooler"]]){let U=document.createElement("button");U.className="mode"+(v()===I?" on":""),U.innerHTML=`<ha-icon icon="${B}"></ha-icon>${nt(this._t("seat_"+I))}`,U.onclick=()=>{this._seatMode[t]=I,f=!1,u=null,l()},h.appendChild(U)}return}let E=!A&&S&&v()==="cool"?p:t,k=E===t?T:S.attributes.options||[],D=A?k.filter(I=>v()==="cool"?!m(I):!_(I)):k.slice();D.sort((I,B)=>(/^auto$/i.test(I)?1:0)-(/^auto$/i.test(B)?1:0)),D.forEach((I,B)=>{let U=document.createElement("button");U.dataset.v=I,U.dataset.k=E,U.textContent=this._segLabel(I,B,D),U.onclick=()=>{this._call("select","select_option",{entity_id:this._ent(E),option:I},t);let K=S&&!A?E===t?p:t:null,V=K&&this._ok(K);String(I).toLowerCase()!=="off"&&x(V)&&this._call("select","select_option",{entity_id:this._ent(K),option:(V.attributes.options||[]).find(ie=>/^off$/i.test(ie))||"off"},t)},h.appendChild(U)})};g.onclick=()=>{g.classList.contains("pick")&&(f=!f,u=null,l())},l=()=>{let y=this._st(t);if(!y)return;let T=b(),A=JSON.stringify([y.state,T&&T.state]);A!==d&&(d=A,_(y.state)||x(T)?this._seatMode[t]="cool":(m(y.state)||T&&x(y))&&(this._seatMode[t]="heat"),u=null);let S=JSON.stringify([y.attributes.options,T&&T.attributes.options,v(),f]);S!==u&&(u=S,M(y)),h.querySelectorAll("button[data-v]").forEach(w=>{let E=this._ok(w.dataset.k);w.classList.toggle("on",!!E&&w.dataset.v===E.state)})}}else if(n.d==="number"){let h=document.createElement("span");h.className="val",a.appendChild(h),o.style.display="none";let u=document.createElement("div");u.className="sl",u.innerHTML='<input type="range">',i.appendChild(u);let d=u.querySelector("input"),f=!1,g=()=>{let _=(d.value-d.min)/(d.max-d.min||1)*100;d.style.setProperty("--p",_+"%"),h.textContent=this._fmt(+d.value)+" "+this._unit(t)};d.oninput=()=>{f=!0,g()},d.onchange=()=>{f=!1,this._call("number","set_value",{entity_id:c(),value:+d.value},t)},l=()=>{let _=this._st(t);if(!_||f)return;let m=_.attributes;d.min=m.min!=null?m.min:0,d.max=m.max!=null?m.max:100,d.step=m.step||1,ln.has(_.state)||(d.value=_.state),g()}}return{update:l}}_hiddenByDefault(e){return Or.includes(e)&&!(e==="steering_level"&&!this._ent("steering_heat"))}_segLabel(e,t,n){let i=String(e).toLowerCase().replace(/^(heat|cool) /,"");return i==="off"?this._t("off_short"):{low:"1",medium:"2",high:n&&!n.some(o=>/medium$/i.test(String(o)))?"2":"3",1:"1",2:"2",3:"3",auto:"Auto"}[i]||String(e)}_act(e){if(this._readonly())return;let t=gt[e],n=this._st(e),i=this._ent(e);if(!t||!i)return;let r=()=>{switch(t.d){case"lock":{let o=n&&n.state==="locked";this._call("lock",o?"unlock":"lock",{entity_id:i},e),this._scene&&this._scene.fx("lock");break}case"switch":this._call("switch",n&&n.state==="on"?"turn_off":"turn_on",{entity_id:i},e);break;case"climate":this._climate(n,i,e);break;case"cover":{let o=n&&n.state==="open",c=n&&n.attributes.supported_features;if(o&&c!=null&&!(+c&2)){this._toast(this._t(e==="frunk"?"m_frunk":e==="trunk"?"hand_trunk":"failed"));break}this._call("cover",o?"close_cover":"open_cover",{entity_id:i},e);break}case"button":this._call("button","press",{entity_id:i},e),e==="flash"&&this._scene&&this._scene.fx("flash"),e==="honk"&&this._scene&&this._scene.fx("honk");break;default:break}},a=null;e==="lock"&&n&&n.state==="locked"?a={t:"c_lock",m:"m_lock",v:"v_unlock",i:"mdi:lock-open-variant"}:(e==="frunk"||e==="trunk")&&!(n&&n.state==="open")?a={t:"c_"+e,m:"m_"+e,v:"v_open",i:t.icon}:e==="valet"?a={t:"c_valet",m:"",v:"v_ok",i:t.icon}:e==="keyless"&&(a={t:"c_keyless",m:"",v:"v_enable",i:t.icon}),a&&this._config.confirm!==!1?this._confirm(a,r):r()}async _climate(e,t,n){if(this._readonly())return;let i=!!e&&e.state!=="off",r=e&&e.attributes||{},a=+r.supported_features||0,o=r.hvac_modes||[],c=["heat_cool","auto","cool","heat"].find(h=>o.includes(h))||o.find(h=>h!=="off")||"heat_cool";this._optim[n]={on:!i,state:i?"off":c,until:Date.now()+12*6e4},(a&(i?256:128)?await this._call("climate",i?"turn_off":"turn_on",{entity_id:t},n):await this._call("climate","set_hvac_mode",{entity_id:t,hvac_mode:i?"off":c},n))||(delete this._optim[n],this._render())}async _call(e,t,n,i){let r=e==="homeassistant"&&t==="update_entity"&&!!n&&!!n.entity_id&&n.entity_id===this._refreshTarget();if(this._readonly()&&!r)return!1;i&&(this._busy.add(i),this._render());try{return await this._hass.callService(e,t,n),!0}catch(a){return this._toast(this._t("failed")+(a&&a.message?": "+a.message:"")),!1}finally{i&&(this._busy.delete(i),this._render())}}_refreshTarget(){if(this._config.refresh===!1||!this._hass)return null;for(let e of["battery","online","odometer"]){let t=this._ent(e),n=t&&this._hass.entities&&this._hass.entities[t];if(n&&Mv.includes(n.platform))return t}return null}async _refresh(){let e=this._refreshTarget();if(!e||this._refreshing)return;if(Date.now()-(this._refreshAt||0)<wv){this._toast(this._t("i_refresh_wait"));return}this._refreshAt=Date.now(),this._refreshing=!0,this._render();let t=await this._call("homeassistant","update_entity",{entity_id:e});if(this._stats._at=0,this._tripStats._at=0,this._refreshing=!1,this._render(),t){let n=this._ok("online");this._toast(this._t(this._noData()?"i_refresh_nodata":n&&n.state!=="on"?"i_refresh_asleep":"i_refreshed"))}}_confirm(e,t){if(this._readonly())return;let n=this.$.scrim,i=e.m?this._t(e.m):"";n.querySelector("b").textContent=this._t(e.t),n.querySelector("p").textContent=i,n.querySelector("p").style.display=i?"":"none",n.querySelector(".sic ha-icon").setAttribute("icon",e.i||"mdi:help"),n.querySelector(".no").textContent=this._t("cancel"),n.querySelector(".yes").textContent=this._t(e.v),this._pending=t,n.classList.add("show")}_closeConfirm(e){let t=this._pending;this._pending=null,this.$.scrim.classList.remove("show"),e&&t&&t()}_menu(e){this.$.root.classList.toggle("menu-open",!!e)}_toast(e){let t=this.$.toast;t.textContent=e,t.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>t.classList.remove("show"),2800)}};customElements.get(Dr)||customElements.define(Dr,zh);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===Dr)||window.customCards.push({type:Dr,name:"Garage for Tesla RO",description:"3D dashboard for your Tesla with a read-only mode and an info panel (fork of Garage for Tesla).",preview:!1,documentationURL:Nh});console.info(`%c GARAGE FOR TESLA RO %c ${Bh} `,"background:#111;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px","background:#e31937;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px");export{Bh as VERSION};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
