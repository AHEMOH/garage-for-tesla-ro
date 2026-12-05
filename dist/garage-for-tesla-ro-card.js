var Oh=`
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

/* ---------- info panel (read-only): same frosted glass as the menu ---------- */
.info{display:none}
.root.has-info .info{display:grid;grid-column:1;grid-row:1;position:relative;z-index:3;align-content:start;grid-template-columns:var(--info-tpl,repeat(var(--info-cols,1),minmax(0,1fr)));color:var(--fg);
  background:var(--glass);border:1px solid var(--glass-b);
  -webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);
  box-shadow:inset 0 1px 0 var(--glass-hi),inset 0 -1px 0 rgba(0,0,0,.08),0 18px 44px rgba(0,0,0,.24)}
.root.has-info .scredit{display:none}
/* wide card: beside the car, where the menu used to be */
.root.info-side{--menu-w:calc(var(--info-w,230px) + 32px)}
.root.info-side .info{justify-self:end;align-self:start;width:var(--info-w,230px);max-height:calc((100% - 32px)/var(--ui,1));transform:scale(var(--ui,1));transform-origin:100% 0;margin:16px 16px 16px 0;border-radius:26px;padding:18px 18px 12px;gap:16px 22px;overflow-y:auto;scrollbar-width:none}
.root.info-side .info::-webkit-scrollbar{display:none}
/* narrower card: a strip of columns floating over the bottom of the stage; the car is centred in what is left above it */
.root.info-strip{--menu-w:0px}
.root.info-strip .info{align-self:end;justify-self:stretch;margin:0 12px 12px;border-radius:22px;padding:12px 16px 8px;gap:10px 18px}
.root.info-strip .foot{bottom:var(--info-h,0px)}
.root.info-strip .toast{bottom:calc(var(--info-h,0px) + 24px)}
/* phone: the strip sits below the stage (two columns), the card grows with it */
.root.narrow.info-strip{height:auto;min-height:0;grid-template-rows:auto auto}
.root.narrow.info-strip .stage{height:var(--gft-h,62vh);min-height:380px}
.root.narrow.info-strip .info{grid-row:2;align-self:start;margin:8px;padding:12px 14px 8px;gap:12px 16px}
.isec{min-width:0}
.isec .it{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;color:var(--fg2);letter-spacing:.6px;text-transform:uppercase;line-height:16px;margin:0 0 4px}
.isec .it:after{content:"";flex:1;height:1px;background:var(--glass-b)}
.ir{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:12.5px;line-height:19px}
.ir .k{flex:0 1 auto;min-width:0;color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ir .v{flex:none;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}
a.ir{color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
a.ir .v{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--fg3)}   /* a link, without taking room from the label */
a.ir:active .v{opacity:.6}
.ir.dim .v{color:var(--fg2);font-weight:500}
.ir.warn .v{color:var(--orange)} .ir.ok .v{color:var(--green)} .ir.hl .v{color:var(--blue)}
.isum{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;line-height:20px;margin-bottom:3px}
.isum ha-icon{--mdc-icon-size:16px;flex:none}
.isum span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.isum.ok{color:var(--green)} .isum.warn{color:var(--orange)}
.root.light .ir.warn .v,.root.light .isum.warn{color:#b25400}
.root.light .ir.ok .v,.root.light .isum.ok{color:#1d8a3e}
.root.light .ir.hl .v{color:#0060df}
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
.info .credit{grid-column:1 / -1;margin:0;font-size:10px;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.root.info-side .info .credit,.root.narrow .info .credit{white-space:normal}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;var mt={battery:{d:"sensor",kind:"info",tk:["charge_state_usable_battery_level","charge_state_battery_level"],re:/(_battery(_level)?|usable_battery_level|nivel_da_bateria)$/,tm:["usable_battery_level","battery_level"]},range:{d:"sensor",kind:"info",tk:["charge_state_battery_range","charge_state_est_battery_range"],re:/(_range|battery_range|autonomia_da_bateria)$/,tm:["rated_battery_range","rated_battery_range_km","est_battery_range","est_battery_range_km"]},charging:{d:"sensor",kind:"info",tk:["charge_state_charging_state"],re:/(charging_state|_charging|a_carregar)$/,tm:["charging_state"]},charge_power:{d:"sensor",kind:"info",tk:["charge_state_charger_power"],re:/(charger_power|charging_power|potencia_do_carregador)$/,tm:["charger_power"]},charge_rate:{d:"sensor",kind:"info",tk:["charge_state_charge_rate"],re:/(charge_rate|charging_rate|taxa_de_carregamento)$/},time_to_full:{d:"sensor",kind:"info",tk:["charge_state_minutes_to_full_charge"],re:/(minutes_to_full|time_to_full|time_charge_complete|tempo_ate_a_carga_completa)/,tm:["time_to_full_charge"]},energy_added:{d:"sensor",kind:"info",tk:["charge_state_charge_energy_added"],re:/(energy_added|energia_de_carga_adicionada)$/,tm:["charge_energy_added"]},cable:{d:"binary_sensor",kind:"info",tk:["charge_state_conn_charge_cable"],re:/(charge_cable|charger|cabo_de_carregamento)$/,tm:["plugged_in"]},fast_charger:{d:"binary_sensor",kind:"info",tk:["fast_charger_present"]},charger_type:{d:"sensor",kind:"info",tk:["charge_state_fast_charger_type"]},charger_current:{d:"sensor",kind:"info",tk:["charge_state_charger_actual_current"],re:/(charger_actual_current|corrente_do_carregador)$/,tm:["charger_actual_current"]},odometer:{d:"sensor",kind:"info",tk:["vehicle_state_odometer"],re:/(odometer|odometro)$/,tm:["odometer"]},inside_temp:{d:"sensor",kind:"info",tk:["climate_state_inside_temp"],re:/(temperature_inside|inside_temp|temperatura_interior)$/,tm:["inside_temp"]},outside_temp:{d:"sensor",kind:"info",tk:["climate_state_outside_temp"],re:/(temperature_outside|outside_temp|temperatura_exterior)$/,tm:["outside_temp"]},tpms_fl:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_fl"],re:/(tpms_front_left|tpms_pressure_fl|pneu_dianteiro_esquerdo)$/,tm:["tpms_pressure_fl"]},tpms_fr:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_fr"],re:/(tpms_front_right|tpms_pressure_fr|pneu_dianteiro_direito)$/,tm:["tpms_pressure_fr"]},tpms_rl:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_rl"],re:/(tpms_rear_left|tpms_pressure_rl|pneu_traseiro_esquerdo)$/,tm:["tpms_pressure_rl"]},tpms_rr:{d:"sensor",kind:"info",tk:["vehicle_state_tpms_pressure_rr"],re:/(tpms_rear_right|tpms_pressure_rr|pneu_traseiro_direito)$/,tm:["tpms_pressure_rr"]},tpms_warn_fl:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_fl"],tm:["tpms_soft_warning_fl"]},tpms_warn_fr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_fr"],tm:["tpms_soft_warning_fr"]},tpms_warn_rl:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_rl"],tm:["tpms_soft_warning_rl"]},tpms_warn_rr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_tpms_soft_warning_rr"],tm:["tpms_soft_warning_rr"]},shift:{d:"sensor",kind:"info",tk:["drive_state_shift_state"],re:/(shift_state|estado_da_caixa)$/,tm:["shift_state"]},speed:{d:"sensor",kind:"info",tk:["drive_state_speed"],re:/(_speed|velocidade)$/,tm:["speed"]},location:{d:"device_tracker",kind:"info",tk:["location"],re:/(location|localizacao)$/,not:/(route|rota|origin|destination)/,tm:["location"]},online:{d:"binary_sensor",kind:"info",tk:["state"],re:/(_online|_status|_estado)$/},update:{d:"update",kind:"info",tk:["update","vehicle_state_software_update_status"],re:/(software_update|_update|atualizacao)$/,tm:["update"]},door_df:{d:"binary_sensor",kind:"info",tk:["vehicle_state_df"],tm:["driver_front_door_open"]},door_dr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_dr"],tm:["driver_rear_door_open"]},door_pf:{d:"binary_sensor",kind:"info",tk:["vehicle_state_pf"],tm:["passenger_front_door_open"]},door_pr:{d:"binary_sensor",kind:"info",tk:["vehicle_state_pr"],tm:["passenger_rear_door_open"]},win_fd:{d:"binary_sensor",kind:"info",tk:["vehicle_state_fd_window"]},win_fp:{d:"binary_sensor",kind:"info",tk:["vehicle_state_fp_window"]},win_rd:{d:"binary_sensor",kind:"info",tk:["vehicle_state_rd_window"]},win_rp:{d:"binary_sensor",kind:"info",tk:["vehicle_state_rp_window"]},user_present:{d:"binary_sensor",kind:"info",tk:["vehicle_state_is_user_present"]},cable_lock:{d:"lock",kind:"info",tk:["charge_state_charge_port_latch"]},sched_charge:{d:"binary_sensor",kind:"info",tk:["charge_state_scheduled_charging_pending"]},charger_voltage:{d:"sensor",kind:"info",tk:["charge_state_charger_voltage"]},temp_set:{d:"sensor",kind:"info",tk:["climate_state_driver_temp_setting"]},cop:{d:"climate",kind:"info",tk:["climate_state_cabin_overheat_protection"]},cop_active:{d:"binary_sensor",kind:"info",tk:["climate_state_cabin_overheat_protection_actively_cooling"]},precond:{d:"binary_sensor",kind:"info",tk:["climate_state_is_preconditioning"]},batt_heater:{d:"binary_sensor",kind:"info",tk:["charge_state_battery_heater_on"]},dest:{d:"device_tracker",kind:"info",tk:["route","destination"]},eta:{d:"sensor",kind:"info",tk:["drive_state_active_route_minutes_to_arrival","eta"]},dist_left:{d:"sensor",kind:"info",tk:["drive_state_active_route_miles_to_arrival","distance_remaining"]},dest_name:{d:"sensor",kind:"info",tk:["drive_state_active_route_destination","destination"]},arrival_batt:{d:"sensor",kind:"info",tk:["drive_state_active_route_energy_at_arrival","arrival_battery"]},traffic:{d:"sensor",kind:"info",tk:["drive_state_active_route_traffic_minutes_delay","traffic_delay"]},ro_state:{d:"sensor",kind:"info",tm:["state"]},ro_locked:{d:"binary_sensor",kind:"info",tm:["locked"]},ro_sentry:{d:"binary_sensor",kind:"info",tm:["sentry_mode"]},ro_climate:{d:"binary_sensor",kind:"info",tm:["is_climate_on"]},ro_frunk:{d:"binary_sensor",kind:"info",tm:["frunk_open"]},ro_trunk:{d:"binary_sensor",kind:"info",tm:["trunk_open"]},ro_port:{d:"binary_sensor",kind:"info",tm:["charge_port_door_open"]},ro_limit:{d:"sensor",kind:"info",tm:["charge_limit_soc"]},lock:{d:"lock",kind:"action",tk:["vehicle_state_locked"],re:/(_doors|_lock|fechadura)$/,not:/(charge|cabo|cable|latch)/,icon:"mdi:lock",iconOff:"mdi:lock-open-variant",confirmOff:!0,sec:"security"},sentry:{d:"switch",kind:"action",tk:["vehicle_state_sentry_mode"],re:/(sentry_mode|modo_sentinela)$/,icon:"mdi:shield-car",sec:"security"},valet:{d:"switch",kind:"action",tk:["vehicle_state_valet_mode"],re:/(valet_mode|modo_valet)$/,icon:"mdi:car-key",confirm:!0,sec:"security"},climate:{d:"climate",kind:"action",tk:["primary","driver_temp"],re:/(hvac_climate_system|climatizacao|_climate)$/,not:/(overheat|sobreaquecimento)/,icon:"mdi:fan",sec:"climate"},defrost:{d:"switch",kind:"action",tk:["climate_state_defrost_mode"],re:/(defrost|descongelacao)/,icon:"mdi:car-defrost-front",sec:"climate"},steering_heat:{d:"switch",kind:"action",tk:["climate_state_steering_wheel_heater"],re:/(heated_steering|steering_wheel_heater|aquecedor_do_volante)$/,icon:"mdi:steering",sec:"climate"},steering_level:{d:"select",kind:"action",tk:["climate_state_steering_wheel_heat_level"],re:/(heated_steering_wheel)$/,icon:"mdi:steering",sec:"climate"},seat_fl:{d:"select",kind:"action",tk:["climate_state_seat_heater_left"],re:/(heated_seat_left|seat_heater_left|aquecedor_do_assento_esquerdo)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_fr:{d:"select",kind:"action",tk:["climate_state_seat_heater_right"],re:/(heated_seat_right|seat_heater_right|aquecedor_do_assento_direito)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_rl:{d:"select",kind:"action",tk:["climate_state_seat_heater_rear_left"],re:/(heated_seat_rear_left|seat_heater_rear_left|assento_traseiro_da_esquerda)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_rr:{d:"select",kind:"action",tk:["climate_state_seat_heater_rear_right"],re:/(heated_seat_rear_right|seat_heater_rear_right|assento_traseiro_da_direita)$/,icon:"mdi:car-seat-heater",sec:"climate"},seat_fl_cool:{d:"select",kind:"info",tk:["climate_state_seat_fan_front_left"]},seat_fr_cool:{d:"select",kind:"info",tk:["climate_state_seat_fan_front_right"]},charge:{d:"switch",kind:"action",tk:["charge_state_charging_state","charge_state_charge_enable_request"],re:/(_charger|_charge|_carregar)$/,icon:"mdi:ev-station",sec:"charging"},charge_port:{d:"cover",kind:"action",tk:["charge_state_charge_port_door_open"],re:/(charger_door|charge_port|porta_de_carregamento)/,icon:"mdi:ev-plug-type2",sec:"charging"},charge_limit:{d:"number",kind:"action",tk:["charge_state_charge_limit_soc"],re:/(charge_limit|limite_de_carga)$/,icon:"mdi:battery-charging-80",sec:"charging"},charge_amps:{d:"number",kind:"action",tk:["charge_state_charge_current_request"],re:/(charging_amps|charge_current|corrente_de_carga)$/,icon:"mdi:current-ac",sec:"charging"},frunk:{d:"cover",kind:"action",tk:["vehicle_state_ft"],re:/(frunk|bagageira_dianteira)$/,icon:"mdi:car-select",confirm:!0,sec:"access"},trunk:{d:"cover",kind:"action",tk:["vehicle_state_rt"],re:/(_trunk|_bagageira)$/,icon:"mdi:car-back",confirm:!0,sec:"access"},windows:{d:"cover",kind:"action",tk:["windows"],re:/(windows|janelas_de_ventilacao)$/,icon:"mdi:car-door",sec:"access"},flash:{d:"button",kind:"action",tk:["flash_lights"],re:/(flash_lights|piscar_as_luzes)$/,icon:"mdi:car-light-high",sec:"actions"},honk:{d:"button",kind:"action",tk:["honk"],re:/(_horn|_honk|buzina)$/,icon:"mdi:bullhorn",sec:"actions"},wake:{d:"button",kind:"action",tk:["wake"],re:/(wake_up|_wake|acordar)$/,icon:"mdi:sleep-off",sec:"actions"},homelink:{d:"button",kind:"action",tk:["trigger_homelink","homelink"],re:/(homelink)$/,icon:"mdi:garage-variant",sec:"actions"},boombox:{d:"button",kind:"action",tk:["boombox"],re:/(boombox|reproduzir_peido)$/,icon:"mdi:volume-high",sec:"actions"},keyless:{d:"button",kind:"action",tk:["enable_keyless_driving"],re:/(keyless|conducao_sem_chave|remote_start)/,icon:"mdi:key-wireless",confirm:!0,sec:"actions"}},Hh=["security","climate","charging","access","actions"],Us=["climate","flash","honk","windows","sentry"],di=["lock","frunk","trunk","charge_port"],kr=["boombox","keyless","steering_level"],Qx=Object.keys(mt).filter(s=>mt[s].kind==="action"),xf={door_f:{hinge:[.705,.055],angle:58,pick:[["Paint",[.42,.73,.15,.7,.04,.14]],["Glass",[.42,.67,.63,.97,.11,.21]],["black_base",[.42,.67,.61,.97,.11,.22]],["black_reflection",[.45,.53,.57,.63,.05,.1]],["black_reflection",[.42,.72,.62,.72,-.02,.16]],["mirror",[.6,.66,.64,.76,-.02,.1]],["Paint",[.6,.69,.65,.77,-.02,.11]],["black_base",[.6,.66,.64,.77,-.02,.11]],["black_base",[.2,.74,.14,.74,.09,.22],{x:[.452,1]}]]},door_r:{hinge:[.455,.055],angle:58,pick:[["Paint",[.21,.48,.17,.75,.03,.17]],["Glass",[.14,.45,.67,.97,.11,.23],{x:[.255,1]}],["black_base",[.23,.44,.67,.97,.11,.23]],["black_reflection",[.24,.32,.6,.67,.06,.11]],["black_reflection",[.22,.46,.66,.76,.09,.19]],["black_base",[.2,.74,.14,.74,.09,.22],{x:[0,.452]}]]},hood:{hinge:[.735,.685],angle:40,dir:1,pick:[["Paint",[.71,1,.45,.71,.15,.85]]],tub:[.765,.625,.955,.465,.25,.75]},gate:{hinge:[.215,.945],angle:62,dir:-1,hide:[["black_base",[.02,.28,.7,.77,.15,.85]]],pick:[["Paint",[-.01,.06,.37,.64,.19,.81]],["Paint",[-.01,.12,.66,.8,.13,.87]],["Paint",[.05,.25,.74,.93,.18,.28]],["Glass",[.02,.24,.75,.95,.22,.78]],["black_base",[.03,.25,.75,.94,.22,.78]],["black_base",[.01,.1,.6,.69,.13,.87]],["black_base",[-.01,.1,.57,.71,.1,.9],{z:[.21,.79]}],["GlassLamp",[-.01,.1,.57,.71,.1,.9],{z:[.21,.79]}],["TailLight",[.03,.09,.61,.69,.11,.89],{z:[.21,.79]}],["chrome",[.02,.07,.62,.66,.3,.7]],["chrome",[-.01,.05,.46,.51,.6,.8]]]}},Fh={trimName:null,regions:{door:[.22,.45,.72],frunkX:.72,trunkX:.17,doorMin:150,hoodY:.5},steer:{mat:"black_base"},seatSplit:.41,wcPortMat:"GlassLamp",parts:xf},Bh={title:"2025 Tesla Model Y",author:"BloxBloger",url:"https://sketchfab.com/3d-models/2025-tesla-model-y-619601e7800d418da5922c4fa7833f74",license:"CC BY-NC 4.0",licenseUrl:"https://creativecommons.org/licenses/by-nc/4.0/",nc:!0,changed:!0},fi={model3_highland:{name:"Model 3 (2024+)",file:"garage-for-tesla-model3-highland.glb",paint:"Paint",length:4.72,colors:["pearl_white","stealth_grey","quicksilver","diamond_black","solid_black","ultra_red","deep_blue","marine_blue"],credit:{title:"2024 Tesla Model 3",author:"RBLXSupercars",url:"https://sketchfab.com/3d-models/2024-tesla-model-3-fd22be415215453693d67e33aa7812d0",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}},model3_classic:{name:"Model 3 (2017\u20132023)",file:"garage-for-tesla-model3-classic.glb",paint:"Paint",length:4.694,colors:["pearl_white","midnight_silver","silver_metallic","solid_black","deep_blue","red_multicoat"],scene:{trimName:null,regions:{door:[.21,.46,.72],frunkX:.72,trunkX:.17,doorSplit:"mesh"},steer:{mat:"GlossyInterior"},wcPort:[0,.035]},credit:{title:"Tesla M3 model",author:"wintrez",url:"https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}},modely_juniper:{name:"Model Y (2025+)",file:"garage-for-tesla-modely-juniper.glb",paint:"Paint",length:4.797,colors:["pearl_white","stealth_grey","quicksilver","diamond_black","solid_black","ultra_red","glacier_blue","deep_blue","marine_blue","frost_blue","coastal_blue"],scene:Fh,credit:Bh},modely_standard:{name:"Model Y Standard (2026)",file:"garage-for-tesla-modely-juniper.glb",paint:"Paint",length:4.797,colors:["pearl_white","stealth_grey","diamond_black"],scene:{...Fh,trim:"standard"},credit:Bh},modely_classic:{name:"Model Y (2020\u20132024)",file:"garage-for-tesla-modely-classic.glb",paint:"Paint",length:4.751,colors:["pearl_white","midnight_silver","stealth_grey","quicksilver","solid_black","deep_blue","red_multicoat","ultra_red","midnight_cherry"],scene:{trimName:null,regions:{door:[.22,.45,.72],frunkX:.72,trunkX:.17,doorMin:150,hoodY:.5,frunkBox:[.76,.97,.58,1,.15,.85]},steer:{mat:"interior"},seatSplit:.41},credit:{title:"Tesla Model Y 2021",author:"763468712",url:"https://sketchfab.com/3d-models/tesla-model-y-2021-c0a86cac582d4b33aba0fb1b1912d970",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}}},Vh="model3_highland",Fi={pearl_white:{hex:"#eceef0",m:.08,r:.22,light:!0},stealth_grey:{hex:"#43464b",m:.45,r:.25},quicksilver:{hex:"#9da1a6",m:.7,r:.2,light:!0},diamond_black:{hex:"#18191c",m:.55,r:.18},solid_black:{hex:"#111214",m:.15,r:.16},ultra_red:{hex:"#a3121c",m:.35,r:.2,vivid:!0},red_multicoat:{hex:"#8c0f17",m:.35,r:.2,vivid:!0},midnight_silver:{hex:"#50545a",m:.6,r:.22},midnight_cherry:{hex:"#4a0c16",m:.55,r:.2,vivid:!0},silver_metallic:{hex:"#b1b5b9",m:.75,r:.2,light:!0},glacier_blue:{hex:"#aebfcb",m:.25,r:.24,light:!0},frost_blue:{hex:"#8fa8bd",m:.6,r:.2,light:!0},coastal_blue:{hex:"#2f5f9a",m:.55,r:.22,vivid:!0},deep_blue:{hex:"#1f3b6c",m:.55,r:.22,vivid:!0},marine_blue:{hex:"#2b507c",m:.5,r:.22,vivid:!0}},zh=s=>String(s||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),vo=(s,e)=>Object.values(s&&s.entities||{}).filter(t=>t.device_id===e);function pi(s,e){let t=vo(s,e);return t.some(n=>n.platform==="mqtt")&&t.some(n=>/_(since|healthy|display_name|usable_battery_level)(_\d+)?$/.test(n.entity_id))}var yf={tessie:"Tessie",teslemetry:"Teslemetry",tesla_fleet:"Tesla Fleet",tesla_custom:"Tesla Custom",mqtt:"MQTT"};function Dr(s,e){if(!e)return"";if(pi(s,e))return"TeslaMate";let t=vo(s,e).map(n=>n.platform).find(Boolean);return t?yf[t]||t:""}function Bi(s,e){let t={};if(!s||!s.entities||!e)return t;let n=vo(s,e);if(pi(s,e)){let i=s.devices&&s.devices[e],r=[...new Set(["tesla",zh(i&&i.name_by_user),zh(i&&i.name)].filter(Boolean))];for(let[a,o]of Object.entries(mt)){if(!o.tm)continue;let c=n.filter(l=>l.entity_id.split(".")[0]===o.d);for(let l of o.tm){let h=new RegExp(`^(${r.join("|")})_${l}(_\\d+)?$`),u=c.find(d=>h.test(d.entity_id.split(".")[1]));if(u){t[a]=u.entity_id;break}}}return t}for(let[i,r]of Object.entries(mt)){if(!r.tk&&!r.re)continue;let a=n.filter(c=>c.entity_id.split(".")[0]===r.d),o=null;if(r.tk){for(let c of r.tk)if(o=a.find(l=>l.translation_key===c),o)break}!o&&r.re&&(o=a.find(c=>{let l=c.entity_id.split(".")[1];return r.re.test(l)&&!(r.not&&r.not.test(l))})),o&&(t[i]=o.entity_id)}return t}function mi(s){if(!s||!s.devices)return null;let e=Object.values(s.devices).filter(r=>/tesla/i.test(r.manufacturer||"")&&!/wall|powerwall|gateway|energy|connector/i.test(r.model||"")),t=Object.values(s.entities||{}),n=r=>t.some(a=>a.device_id===r.id&&(a.entity_id.startsWith("lock.")||a.entity_id.startsWith("climate."))),i=e.find(n)||e.find(r=>pi(s,r.id))||null;return i?i.id:null}var Mo={en:{sc_climate:"Climate",sc_windows:"Windows",sec_security:"Security",sec_climate:"Climate",sec_charging:"Charging",sec_access:"Doors & windows",sec_actions:"Quick actions",lock:"Doors",sentry:"Sentry Mode",valet:"Valet Mode",climate:"Climate",defrost:"Defrost",steering_heat:"Heated steering wheel",steering_level:"Steering wheel heat",seat_fl:"Driver seat",seat_fr:"Passenger seat",seat_rl:"Rear left seat",seat_rr:"Rear right seat",charge:"Charging",charge_port:"Charge port",charge_limit:"Charge limit",charge_amps:"Charge current",frunk:"Frunk",trunk:"Trunk",windows:"Vent windows",flash:"Flash",honk:"Honk",wake:"Wake up",homelink:"HomeLink",boombox:"Boombox",keyless:"Keyless driving",locked:"Locked",unlocked:"Unlocked",on:"On",off:"Off",open:"Open",closed:"Closed",vented:"Vented",s_open:"Open",s_close:"Close",s_vent:"Vent",s_unlock:"Unlock",s_lock:"Lock",press:"Run",parked:"Parked",driving:"Driving",charging_s:"Charging",plugged:"Plugged in",complete:"Charge complete",asleep:"Asleep",offline:"Offline",home:"Home",away:"Away",until:"until",left:"left",inside:"Inside",outside:"Outside",odometer:"Odometer",tyres:"Tyres",confirm:"Confirm",cancel:"Cancel",close:"Close",confirm_q:"Are you sure?",m_lock:"Anyone next to the car will be able to open it.",m_frunk:"The frunk has to be closed by hand.",m_trunk:"",v_unlock:"Unlock",v_open:"Open",v_ok:"Confirm",v_enable:"Enable",c_lock:"Unlock the car?",c_frunk:"Open the frunk?",c_trunk:"Open the trunk?",c_valet:"Change Valet Mode?",c_keyless:"Enable keyless driving?",door_open:"door open",doors_open:"doors open",update:"Software update available",no_car:"No Tesla found. Pick your car in the card settings.",model_credit:"3D model",failed:"Command failed",hand_trunk:"The trunk has to be closed by hand.",seat_heat:"Heat",seat_cool:"Ventilate",seat_mode:"Heat or ventilate",done_ok:"Done",temp:"Temperature",s_off:"Off",s_low:"Low",s_med:"Medium",s_high:"High",amps:"A",ed_device:"Car",ed_car_model:"3D model",ed_interior:"Interior",int_white:"White",int_black:"Black",ed_name:"Name (optional)",ed_color:"Paint colour",ed_theme:"Theme",ed_shortcuts:"Shortcuts (bottom row)",ed_menu:"Controls in the menu",ed_teslamate:"TeslaMate data (optional)",ed_teslamate_help:"Battery, charging, doors and tyres come from TeslaMate, which updates more often. The buttons still use the car above.",ed_auto_car:"Found automatically",ed_readonly:"read only, no buttons",ed_charger:"Charger next to the car",wc_plugged:"Only while plugged in",wc_always:"Always",wc_off:"Never",ed_charger_help:'Wall Connector when charging at a normal (AC) charger, Supercharger when fast charging. "Always" also shows the Wall Connector, with the cable coiled, when the car is unplugged.',ed_auto:"Follow Home Assistant",ed_light:"Light",ed_dark:"Dark",ed_height:"Height (optional, e.g. 720px)",ed_feedback:'Show "Suggest an idea" and "Report a problem"',fb_idea:"Suggest an idea",fb_bug:"Report a problem",pearl_white:"Pearl White",stealth_grey:"Stealth Grey",quicksilver:"Quicksilver",diamond_black:"Diamond Black",solid_black:"Solid Black",ultra_red:"Ultra Red",deep_blue:"Deep Blue",marine_blue:"Marine Blue",red_multicoat:"Red Multi-Coat",midnight_silver:"Midnight Silver",silver_metallic:"Silver Metallic",glacier_blue:"Glacier Blue",frost_blue:"Frost Blue",coastal_blue:"Coastal Blue",midnight_cherry:"Midnight Cherry Red",menu_title:"Controls",not_affiliated:"Not affiliated with Tesla, Inc.",off_short:"Off",ed_ro:"Read-only (display only, no controls)",ed_ro_help:"The card cannot send any command to the car.",ed_language:"Language",sec_vehicle:"Vehicle",i_yes:"Yes",i_no:"No",i_all_ok:"All closed and locked",i_all_closed:"All closed",i_lock:"Lock",i_doors:"Doors",i_windows:"Windows",i_port:"Charge port",i_sentry:"Sentry",i_person:"Person in car",i_pos_df:"Driver",i_pos_pf:"Passenger",i_pos_dr:"Rear driver",i_pos_pr:"Rear passenger",i_where:"Charging at",i_dc:"Fast charger",i_ac_other:"Public charger",i_power:"Power",i_current:"Current",i_rate:"Charge speed",i_added:"Added",i_full_at:"Full at",i_cable:"Cable",i_unplugged:"Not plugged in",i_cable_lock:"Cable lock",i_free:"Released",i_sched:"Scheduled charging",i_today:"Charged today",i_month:"This month",i_cons:"Consumption",i_climate:"Climate",i_seat_fl:"Driver seat",i_seat_fr:"Passenger seat",i_wheel:"Steering wheel",i_defrost:"Defrost",i_cop:"Overheat protection",i_cop_fan:"Fan only",i_cop_cooling:"Cooling",i_precond:"Preconditioning",i_batt_heater:"Battery heater",i_location:"Location",i_status:"Status",i_asof:"As of",i_online:"Online",i_odo:"Odometer",i_software:"Software",i_update:"Update",i_available:"Available",ed_info:"Info panel sections",ed_info_position:"Info panel position",ip_auto:"Automatic",ip_side:"Beside the car",ip_bottom:"Below the car",model_changed:"modified",ed_plate:"Licence plate (optional)",ed_plate_country:"Country letter in the blue EU band (optional, e.g. D)",map_credit:"Map",ed_map:"Mini-map of where the car is",ed_map_help:"A faint street plan in a corner, drawn from the map data Home Assistant itself provides (2026.11 or newer). It shows where the car is parked.",ed_map_position:"Position of the mini-map",mp_br:"Bottom right",mp_bl:"Bottom left",mp_tr:"Top right",mp_tl:"Top left",i_dest:"Destination",i_arrival:"Arrival",i_dist_left:"Distance left",i_arrival_batt:"Battery at arrival",i_traffic:"Traffic",ed_map_destination:"Destination on the mini-map",ed_map_destination_help:"While the car is being navigated somewhere, the map shows the car and the destination and is zoomed so that both are on it.",i_per:"Per",ed_scale:"Size of texts and labels (empty: automatic)",ed_tags:"Labels on the car",tg_auto:"Automatic",tg_always:"Always all",tg_alerts:"Only what is open or plugged in",tg_none:"None",ed_map_address:"Address at the mini-map",ed_map_address_help:"Street and house number of where the car is, worked out from the same map data. A good guess, not always the exact house.",i_notes:"Release notes (opens notateslaapp.com)",ed_release_notes:"Software version links to its release notes",ed_release_notes_help:"A tap opens the page of that version on notateslaapp.com in a new tab (English)."},pt:{sc_climate:"Clima",sc_windows:"Janelas",sec_security:"Seguran\xE7a",sec_climate:"Clima",sec_charging:"Carregamento",sec_access:"Portas e janelas",sec_actions:"A\xE7\xF5es r\xE1pidas",lock:"Portas",sentry:"Modo Sentinela",valet:"Modo Valet",climate:"Climatiza\xE7\xE3o",defrost:"Descongelar",steering_heat:"Volante aquecido",steering_level:"Aquecimento do volante",seat_fl:"Banco do condutor",seat_fr:"Banco do passageiro",seat_rl:"Banco traseiro esq.",seat_rr:"Banco traseiro dir.",charge:"Carregamento",charge_port:"Porta de carga",charge_limit:"Limite de carga",charge_amps:"Corrente de carga",frunk:"Frunk",trunk:"Bagageira",windows:"Ventilar janelas",flash:"Luzes",honk:"Buzina",wake:"Acordar",homelink:"HomeLink",boombox:"Boombox",keyless:"Condu\xE7\xE3o sem chave",locked:"Trancado",unlocked:"Destrancado",on:"Ligado",off:"Desligado",open:"Aberto",closed:"Fechado",vented:"Ventiladas",s_open:"Abrir",s_close:"Fechar",s_vent:"Ventilar",s_unlock:"Destrancar",s_lock:"Trancar",press:"Executar",parked:"Estacionado",driving:"A conduzir",charging_s:"A carregar",plugged:"Cabo ligado",complete:"Carga conclu\xEDda",asleep:"A dormir",offline:"Sem liga\xE7\xE3o",home:"Em casa",away:"Fora de casa",until:"at\xE9",left:"restantes",inside:"Dentro",outside:"Fora",odometer:"Od\xF3metro",tyres:"Pneus",confirm:"Confirmar",cancel:"Cancelar",close:"Fechar",confirm_q:"Tens a certeza?",m_lock:"Qualquer pessoa junto ao carro o pode abrir.",m_frunk:"O frunk tem de ser fechado \xE0 m\xE3o.",m_trunk:"",v_unlock:"Destrancar",v_open:"Abrir",v_ok:"Confirmar",v_enable:"Ativar",c_lock:"Destrancar o carro?",c_frunk:"Abrir o frunk?",c_trunk:"Abrir a bagageira?",c_valet:"Mudar o Modo Valet?",c_keyless:"Ativar a condu\xE7\xE3o sem chave?",door_open:"porta aberta",doors_open:"portas abertas",update:"H\xE1 uma atualiza\xE7\xE3o de software",no_car:"N\xE3o encontrei nenhum Tesla. Escolhe o carro nas defini\xE7\xF5es do cart\xE3o.",model_credit:"Modelo 3D",failed:"O comando falhou",hand_trunk:"A bagageira tem de ser fechada \xE0 m\xE3o.",seat_heat:"Aquecer",seat_cool:"Ventilar",seat_mode:"Aquecer ou ventilar",done_ok:"Feito",temp:"Temperatura",s_off:"Desligado",s_low:"Baixo",s_med:"M\xE9dio",s_high:"Alto",amps:"A",ed_device:"Carro",ed_car_model:"Modelo 3D",ed_interior:"Interior",int_white:"Branco",int_black:"Preto",ed_name:"Nome (opcional)",ed_color:"Cor da pintura",ed_theme:"Tema",ed_shortcuts:"Atalhos (fila de baixo)",ed_menu:"Controlos no menu",ed_teslamate:"Dados do TeslaMate (opcional)",ed_teslamate_help:"A bateria, a carga, as portas e os pneus passam a vir do TeslaMate, que atualiza mais vezes. Os bot\xF5es continuam a usar o carro acima.",ed_auto_car:"Encontrado sozinho",ed_readonly:"s\xF3 leitura, sem bot\xF5es",ed_charger:"Carregador ao lado do carro",wc_plugged:"S\xF3 com o cabo ligado",wc_always:"Sempre",wc_off:"Nunca",ed_charger_help:'Wall Connector nas cargas normais e Supercharger nas cargas r\xE1pidas. "Sempre" mostra tamb\xE9m o Wall Connector, com o cabo enrolado, quando o carro n\xE3o est\xE1 ligado.',ed_auto:"Igual ao Home Assistant",ed_light:"Claro",ed_dark:"Escuro",ed_height:"Altura (opcional, ex.: 720px)",ed_feedback:'Mostrar "Dar sugest\xE3o" e "Reportar problema"',fb_idea:"Dar sugest\xE3o",fb_bug:"Reportar problema",pearl_white:"Branco P\xE9rola",stealth_grey:"Cinzento Stealth",quicksilver:"Quicksilver",diamond_black:"Preto Diamante",solid_black:"Preto S\xF3lido",ultra_red:"Vermelho Ultra",deep_blue:"Azul Profundo",marine_blue:"Azul Marinho",red_multicoat:"Vermelho Multicamada",midnight_silver:"Prateado Meia-Noite",silver_metallic:"Prateado Metalizado",glacier_blue:"Azul Glaciar",frost_blue:"Azul Gelo",coastal_blue:"Azul Costeiro",midnight_cherry:"Vermelho Cereja Meia-Noite",menu_title:"Controlos",not_affiliated:"Sem liga\xE7\xE3o \xE0 Tesla, Inc.",off_short:"Desl.",ed_ro:"S\xF3 leitura (sem controlos)",ed_ro_help:"O cart\xE3o n\xE3o pode enviar nenhum comando ao carro.",ed_language:"Idioma"},de:{sc_climate:"Klima",sc_windows:"Fenster",sec_security:"Sicherheit",sec_climate:"Klima",sec_charging:"Laden",sec_access:"T\xFCren & Fenster",sec_actions:"Schnellaktionen",lock:"T\xFCren",sentry:"W\xE4chter-Modus",valet:"Valet-Modus",climate:"Klimaanlage",defrost:"Enteisen",steering_heat:"Lenkradheizung",steering_level:"Lenkradheizung (Stufe)",seat_fl:"Fahrersitz",seat_fr:"Beifahrersitz",seat_rl:"R\xFCcksitz links",seat_rr:"R\xFCcksitz rechts",charge:"Laden",charge_port:"Ladeanschluss",charge_limit:"Ladelimit",charge_amps:"Ladestrom",frunk:"Frunk",trunk:"Kofferraum",windows:"Fenster l\xFCften",flash:"Lichthupe",honk:"Hupen",wake:"Aufwecken",homelink:"HomeLink",boombox:"Boombox",keyless:"Schl\xFCsselloses Fahren",locked:"Verriegelt",unlocked:"Entriegelt",on:"An",off:"Aus",open:"Offen",closed:"Geschlossen",vented:"Spalt offen",s_open:"\xD6ffnen",s_close:"Schlie\xDFen",s_vent:"L\xFCften",s_unlock:"Entriegeln",s_lock:"Verriegeln",press:"Ausf\xFChren",parked:"Geparkt",driving:"F\xE4hrt",charging_s:"L\xE4dt",plugged:"Eingesteckt",complete:"Laden abgeschlossen",asleep:"Schl\xE4ft",offline:"Offline",home:"Zuhause",away:"Unterwegs",until:"bis",left:"\xFCbrig",inside:"Innen",outside:"Au\xDFen",odometer:"Kilometerstand",tyres:"Reifen",confirm:"Best\xE4tigen",cancel:"Abbrechen",close:"Schlie\xDFen",confirm_q:"Bist du sicher?",m_lock:"Jeder, der neben dem Auto steht, kann es dann \xF6ffnen.",m_frunk:"Der Frunk muss von Hand geschlossen werden.",m_trunk:"",v_unlock:"Entriegeln",v_open:"\xD6ffnen",v_ok:"Best\xE4tigen",v_enable:"Aktivieren",c_lock:"Auto entriegeln?",c_frunk:"Frunk \xF6ffnen?",c_trunk:"Kofferraum \xF6ffnen?",c_valet:"Valet-Modus \xE4ndern?",c_keyless:"Schl\xFCsselloses Fahren aktivieren?",door_open:"T\xFCr offen",doors_open:"T\xFCren offen",update:"Software-Update verf\xFCgbar",no_car:"Kein Tesla gefunden. W\xE4hle dein Auto in den Karteneinstellungen.",model_credit:"3D-Modell",failed:"Befehl fehlgeschlagen",hand_trunk:"Der Kofferraum muss von Hand geschlossen werden.",seat_heat:"Heizen",seat_cool:"Bel\xFCften",seat_mode:"Heizen oder bel\xFCften",done_ok:"Erledigt",temp:"Temperatur",s_off:"Aus",s_low:"Niedrig",s_med:"Mittel",s_high:"Hoch",amps:"A",ed_device:"Auto",ed_car_model:"3D-Modell",ed_interior:"Innenraum",int_white:"Wei\xDF",int_black:"Schwarz",ed_name:"Name (optional)",ed_color:"Lackfarbe",ed_theme:"Design",ed_shortcuts:"Schnelltasten (untere Reihe)",ed_menu:"Steuerung im Men\xFC",ed_teslamate:"TeslaMate-Daten (optional)",ed_teslamate_help:"Akku, Laden, T\xFCren und Reifen kommen dann von TeslaMate, das h\xE4ufiger aktualisiert. Die Schaltfl\xE4chen nutzen weiterhin das Auto oben.",ed_auto_car:"Automatisch gefunden",ed_readonly:"nur Anzeige, keine Schaltfl\xE4chen",ed_charger:"Ladestation neben dem Auto",wc_plugged:"Nur wenn eingesteckt",wc_always:"Immer",wc_off:"Nie",ed_charger_help:'Wall Connector beim Laden an einer normalen (AC-)Ladestation, Supercharger beim Schnellladen. "Immer" zeigt den Wall Connector auch, wenn das Auto nicht eingesteckt ist, mit aufgerolltem Kabel.',ed_auto:"Wie Home Assistant",ed_light:"Hell",ed_dark:"Dunkel",ed_height:"H\xF6he (optional, z. B. 720px)",ed_feedback:'"Idee vorschlagen" und "Problem melden" anzeigen',fb_idea:"Idee vorschlagen",fb_bug:"Problem melden",pearl_white:"Pearl White",stealth_grey:"Stealth Grey",quicksilver:"Quicksilver",diamond_black:"Diamond Black",solid_black:"Solid Black",ultra_red:"Ultra Red",deep_blue:"Deep Blue",marine_blue:"Marine Blue",red_multicoat:"Red Multi-Coat",midnight_silver:"Midnight Silver",silver_metallic:"Silver Metallic",glacier_blue:"Glacier Blue",frost_blue:"Frost Blue",coastal_blue:"Coastal Blue",midnight_cherry:"Midnight Cherry Red",menu_title:"Steuerung",not_affiliated:"Nicht mit Tesla, Inc. verbunden",off_short:"Aus",ed_ro:"Nur Anzeige (keine Steuerung)",ed_ro_help:"Die Karte kann keinen Befehl an das Auto senden.",ed_language:"Sprache",sec_vehicle:"Fahrzeug",i_yes:"Ja",i_no:"Nein",i_all_ok:"Alles zu und verriegelt",i_all_closed:"Alles zu",i_lock:"Schloss",i_doors:"T\xFCren",i_windows:"Fenster",i_port:"Ladeklappe",i_sentry:"W\xE4chter",i_person:"Person im Auto",i_pos_df:"Fahrer",i_pos_pf:"Beifahrer",i_pos_dr:"Fahrer hinten",i_pos_pr:"Beif. hinten",i_where:"Ladeort",i_dc:"Schnelllader",i_ac_other:"Fremdlader",i_power:"Leistung",i_current:"Strom",i_rate:"Ladetempo",i_added:"Geladen",i_full_at:"Voll um",i_cable:"Kabel",i_unplugged:"Nicht eingesteckt",i_cable_lock:"Kabelsperre",i_free:"Frei",i_sched:"Geplantes Laden",i_today:"Heute geladen",i_month:"Diesen Monat",i_cons:"Verbrauch",i_climate:"Klima",i_seat_fl:"Sitz Fahrer",i_seat_fr:"Sitz Beifahrer",i_wheel:"Lenkrad",i_defrost:"Entfrosten",i_cop:"Hitzeschutz",i_cop_fan:"Nur L\xFCfter",i_cop_cooling:"K\xFChlt",i_precond:"Vorkonditionierung",i_batt_heater:"Batterieheizung",i_location:"Standort",i_status:"Status",i_asof:"Stand",i_online:"Online",i_odo:"Kilometer",i_software:"Software",i_update:"Update",i_available:"Verf\xFCgbar",ed_info:"Abschnitte im Info-Panel",ed_info_position:"Position des Info-Panels",ip_auto:"Automatisch",ip_side:"Neben dem Auto",ip_bottom:"Unter dem Auto",model_changed:"ver\xE4ndert",ed_plate:"Kennzeichen (optional)",ed_plate_country:"L\xE4nderbuchstabe im blauen EU-Feld (optional, z. B. D)",map_credit:"Karte",ed_map:"Mini-Karte mit dem Standort des Autos",ed_map_help:"Ein blasser Stra\xDFenplan in einer Ecke, gezeichnet aus den Kartendaten, die Home Assistant selbst bereitstellt (ab 2026.11). Sie zeigt, wo das Auto steht.",ed_map_position:"Position der Mini-Karte",mp_br:"Unten rechts",mp_bl:"Unten links",mp_tr:"Oben rechts",mp_tl:"Oben links",i_dest:"Ziel",i_arrival:"Ankunft",i_dist_left:"Noch",i_arrival_batt:"Akku bei Ankunft",i_traffic:"Verkehr",ed_map_destination:"Ziel auf der Mini-Karte",ed_map_destination_help:"W\xE4hrend das Auto irgendwohin navigiert, zeigt die Karte Auto und Ziel und ist so gezoomt, dass beide darauf sind.",i_per:"Je",ed_scale:"Gr\xF6\xDFe von Texten und Schildchen (leer: automatisch)",ed_tags:"Schildchen am Auto",tg_auto:"Automatisch",tg_always:"Immer alle",tg_alerts:"Nur was offen oder eingesteckt ist",tg_none:"Keine",ed_map_address:"Adresse an der Mini-Karte",ed_map_address_help:"Stra\xDFe und Hausnummer des Standorts, ermittelt aus denselben Kartendaten. Eine gute Sch\xE4tzung, nicht immer das exakte Haus.",i_notes:"Versionshinweise (\xF6ffnet notateslaapp.com)",ed_release_notes:"Software-Version verlinkt auf die Versionshinweise",ed_release_notes_help:"Ein Tippen \xF6ffnet die Seite dieser Version auf notateslaapp.com in einem neuen Tab (englisch)."}};function Nr(s,e){let n=String((e&&e!=="auto"?e:null)||s&&(s.locale&&s.locale.language||s.language)||"en").toLowerCase();return n.startsWith("pt")?"pt":n.startsWith("de")?"de":"en"}function Ur(s,e,t){let n=Mo[Nr(s,t)];return n&&n[e]!=null?n[e]:Mo.en[e]!=null?Mo.en[e]:e}var jn=["security","charging","climate","vehicle"],Or={security:"sec_security",charging:"sec_charging",climate:"sec_climate",vehicle:"sec_vehicle"},gi=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),vf={off:"off",low:"s_low",medium:"s_med",med:"s_med",high:"s_high",0:"off",1:"s_low",2:"s_med",3:"s_high"},Mf=[["door_df","i_pos_df"],["door_pf","i_pos_pf"],["door_dr","i_pos_dr"],["door_pr","i_pos_pr"]],wf=[["win_fd","i_pos_df"],["win_fp","i_pos_pf"],["win_rd","i_pos_dr"],["win_rp","i_pos_pr"]];function Sf(s,e){let t=l=>s._t(l),n=[],i=null,r=(l,h,u)=>{h!=null&&h!==""&&n.push({k:l,v:h,tone:u||""})},a=(l,h,u)=>{let d=s._num(l);if(d==null)return null;let f=s._unit(l)||u||"";return s._fmt(d,h)+(f?" "+f:"")},o=(l,h)=>{let u=s._ok(h);u&&r(l,t(u.state==="on"?"on":"off"),u.state==="on"?"hl":"dim")},c=l=>String(l).toLowerCase();if(e==="security"){let l=0,h=!1,u=!1,d=s._ent("lock")?s._ok("lock"):null,f=!s._ent("lock")&&s._ok("ro_locked");(d||f)&&(u=!0,h=d?d.state!=="locked":f.state==="on",r(t("i_lock"),t(h?"unlocked":"locked"),h?"warn":""));let g=(y,x,b)=>{let M=x.filter(([w])=>s._ok(w));if(M.length){let w=M.filter(([A])=>s._ok(A).state==="on");l+=w.length,r(y,w.length?w.length===1?t(w[0][1])+" "+c(t("open")):w.length+" "+c(t("open")):t("closed"),w.length?"warn":"")}else if(b){let w=s._ok(b);if(!w)return;let A=w.state==="open";A&&l++,r(y,t(A?"open":"closed"),A?"warn":"")}};g(t("i_doors"),Mf),g(t("i_windows"),wf,"windows");let _=(y,x,b,M)=>{let w=s._ent(x)?s._ok(x):s._ok(b);if(!w)return;let A=w.state==="open"||w.state==="on";A&&!M&&l++,r(y,t(A?"open":"closed"),A?M?"hl":"warn":"")};_(t("frunk"),"frunk","ro_frunk"),_(t("trunk"),"trunk","ro_trunk"),_(t("i_port"),"charge_port","ro_port",s._chargeInfo().plugged);let m=s._ent("sentry")?s._ok("sentry"):s._ok("ro_sentry");m&&r(t("i_sentry"),t(m.state==="on"?"on":"off"),m.state==="on"?"hl":"dim");let p=s._ok("user_present");if(p&&p.state==="on"&&r(t("i_person"),t("i_yes"),"hl"),n.length){let y=[];h&&y.push(t("unlocked")),l&&y.push(l+" "+c(t("open"))),i=y.length?{tone:"warn",icon:"mdi:shield-alert",text:y.join(" \xB7 ")}:{tone:"ok",icon:"mdi:shield-check",text:t(u?"i_all_ok":"i_all_closed")}}}if(e==="charging"){let l=s._chargeInfo();if(l.charging){r(t("i_where"),Ef(s,l),"hl"),l.power!=null&&r(t("i_power"),s._fmt(l.power,l.power<10?1:0)+" "+l.powerU,"ok");let u=s._num("charger_current"),d=s._num("charger_voltage");r(t("i_current"),[u!=null?s._fmt(u)+" A":"",d!=null&&d>5?s._fmt(d)+" V":""].filter(Boolean).join(" \xB7 ")),r(t("i_rate"),a("charge_rate",0)),r(t("i_added"),a("energy_added",1,"kWh")),l.mins!=null&&r(t("i_full_at"),s._time(new Date(Date.now()+l.mins*6e4)))}if(r(t("charge_limit"),a("charge_limit",0,"%")||a("ro_limit",0,"%")),!l.charging){r(t("charge_amps"),a("charge_amps",0,"A")),s._ok("cable")&&r(t("i_cable"),t(l.plugged?"plugged":"i_unplugged"),l.plugged?"hl":"dim");let u=s._ok("cable_lock");u&&r(t("i_cable_lock"),t(u.state==="locked"?"locked":"i_free"),u.state==="locked"?"":"dim");let d=s._ok("sched_charge");d&&r(t("i_sched"),t(d.state==="on"?"i_yes":"i_no"),d.state==="on"?"hl":"dim")}let h=s._chargeStats();if(h){let u=d=>s._fmt(d,d>0&&d<100?1:0)+" kWh";if(r(t("i_today"),u(h.today),h.today>0?"":"dim"),r(t("i_month"),u(h.month),h.month>0?"":"dim"),h.dist30>=150&&h.kwh30>0){let d="\u2248 "+s._fmt(h.kwh30/h.dist30*100,1)+" kWh";s._narrow?r(t("i_per")+" 100 "+h.distUnit,d):r(t("i_cons"),d+"/100 "+h.distUnit)}}}if(e==="climate"){let l=s._ent("climate")?s._ok("climate"):null,h=!s._ent("climate")&&s._ok("ro_climate");if(l||h){let g=l?l.state!=="off":h.state==="on",_=s._targetTemp();r(t("i_climate"),t(g?"on":"off")+(_!=null?" \xB7 "+s._fmt(_,1)+"\xB0":""),g?"hl":"dim")}let u=(g,_,m)=>{let p=s._ok(_);if(!p)return;let y=c(p.state).replace(/^(heat|cool) /,""),x=vf[y],b=x==="off";b&&m||r(g,x?t(x):p.state,b?"dim":"hl")};u(t("i_seat_fl"),"seat_fl"),u(t("i_seat_fr"),"seat_fr"),u(t("seat_rl"),"seat_rl",!0),u(t("seat_rr"),"seat_rr",!0),s._ok("steering_level")?u(t("i_wheel"),"steering_level"):o(t("i_wheel"),"steering_heat"),o(t("i_defrost"),"defrost");let d=s._ok("cop"),f=s._ok("cop_active");if(d){let g=f&&f.state==="on",_=d.state==="off";r(t("i_cop"),g?t("i_cop_cooling"):_?t("off"):d.state==="fan_only"?t("i_cop_fan"):t("on"),g?"hl":_?"dim":"")}o(t("i_precond"),"precond"),o(t("i_batt_heater"),"batt_heater")}if(e==="vehicle"){let l=s._ok("location");l&&r(t("i_location"),l.state==="home"?t("home"):l.state==="not_home"?t("away"):s._fs(l));let h=s._nav();h&&(h.name&&r(t("i_dest"),h.name,"hl"),h.at&&r(t("i_arrival"),s._time(h.at)+(h.mins!=null&&h.mins>=0?" \xB7 "+s._dur(h.mins):""),"hl"),h.dist!=null&&r(t("i_dist_left"),s._fmt(h.dist,h.dist<10?1:0)+" "+h.distU),h.batt!=null&&r(t("i_arrival_batt"),s._fmt(h.batt,0)+" %"),h.delay!=null&&h.delay>=1&&r(t("i_traffic"),"+"+s._fmt(h.delay,0)+" min","warn"));let u=s._dataAge(),d=s._ok("online"),f=s._ok("ro_state");d?r(t("i_status"),t(d.state==="on"?"i_online":"asleep"),d.state==="on"?"":"dim"):f&&r(t("i_status"),s._fs(f)),u&&r(t("i_asof"),s._time(u)),r(t("i_odo"),a("odometer",0));let g=s._ok("update");if(g){let _=g.attributes||{},m=_.latest_version&&_.latest_version!==_.installed_version,p=s._config.release_notes!==!1;_.installed_version&&(r(t("i_software"),_.installed_version),p&&(n[n.length-1].href=Gh(_.installed_version,m?"":_.release_url))),g.state==="on"&&(r(t("i_update"),m?_.latest_version:t("i_available"),"hl"),p&&m&&(n[n.length-1].href=Gh(_.latest_version,_.release_url)))}}return{sum:i,rows:n}}function Ef(s,e){let t=s._ok("charger_type"),n=t?String(t.state):"";if(s._fastCharge(e.charging))return/tesla|supercharger/i.test(n)?"Supercharger":s._t("i_dc");let i=s._ok("location");return i&&i.state==="home"?s._t("home"):s._t("i_ac_other")}var Tf="https://www.notateslaapp.com/software-updates/version/{v}/release-notes";function Gh(s,e){if(typeof e=="string"&&/^https:\/\/\S+$/.test(e))return e;let t=String(s??"").trim().split(/\s+/)[0];return/^20\d\d\.\d{1,3}(\.\d{1,4}){0,3}$/.test(t)?Tf.replace("{v}",t):""}function Wh(s,e){let{sum:t,rows:n}=Sf(s,e);if(!n.length)return"";let i=r=>r.href?`<a class="ir lnk ${r.tone}" href="${gi(r.href)}" target="_blank" rel="noopener noreferrer" title="${gi(s._t("i_notes"))}"><span class="k">${gi(r.k)}</span><span class="v">${gi(r.v)}</span></a>`:`<div class="ir ${r.tone}"><span class="k">${gi(r.k)}</span><span class="v">${gi(r.v)}</span></div>`;return(t?`<div class="isum ${t.tone}"><ha-icon icon="${t.icon}"></ha-icon><span>${gi(t.text)}</span></div>`:"")+n.map(i).join("")}var wo=class extends HTMLElement{setConfig(e){this._config=Object.assign({},e),this._render()}set hass(e){this._hass=e,this._render()}_tr(e){return Ur(this._hass,e,this._config.language)}_schema(){let e=this._hass,t=this._config.device_id||mi(e),n=Bi(e,t),i=Object.keys(mt).filter(c=>mt[c].kind==="action"&&n[c]&&!di.includes(c)),r=this._config.shortcuts||Us,a=c=>({value:c,label:this._tr(c)}),o=!!this._config.readonly;return[{name:"device_id",selector:{device:{filter:{manufacturer:"Tesla"}}}},...this._tmDevices(e).length&&!pi(e,t)?[{name:"teslamate_device_id",selector:{device:{filter:{integration:"mqtt",manufacturer:"Tesla"}}}}]:[],{name:"name",selector:{text:{}}},{name:"car_model",selector:{select:{mode:"dropdown",options:Object.entries(fi).map(([c,l])=>({value:c,label:l.name}))}}},{type:"grid",name:"",schema:[{name:"color",selector:{select:{mode:"dropdown",options:((fi[this._config.car_model]||fi.model3_highland).colors||Object.keys(Fi)).map(c=>({value:c,label:this._tr(c)}))}}},{name:"interior",selector:{select:{mode:"dropdown",options:[{value:"white",label:this._tr("int_white")},{value:"black",label:this._tr("int_black")}]}}},{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:this._tr("ed_auto")},{value:"light",label:this._tr("ed_light")},{value:"dark",label:this._tr("ed_dark")}]}}}]},{type:"grid",name:"",schema:[{name:"plate",selector:{text:{}}},{name:"plate_country",selector:{text:{}}}]},{name:"charger",selector:{select:{mode:"dropdown",options:["plugged","always","off"].map(c=>({value:c,label:this._tr("wc_"+c)}))}}},{name:"readonly",selector:{boolean:{}}},...o?[{name:"info",selector:{select:{multiple:!0,mode:"list",options:jn.map(c=>({value:c,label:this._tr(Or[c])}))}}},{name:"info_position",selector:{select:{mode:"dropdown",options:["auto","side","bottom"].map(c=>({value:c,label:this._tr("ip_"+c)}))}}},{name:"release_notes",selector:{boolean:{}}},{name:"tags",selector:{select:{mode:"dropdown",options:["auto","always","alerts","none"].map(c=>({value:c,label:this._tr("tg_"+c)}))}}},{name:"scale",selector:{number:{min:.7,max:2,step:.05,mode:"box"}}}]:[{name:"shortcuts",selector:{select:{multiple:!0,mode:"list",options:i.map(a)}}},{name:"menu",selector:{select:{multiple:!0,mode:"list",options:i.filter(c=>c==="climate"||!r.includes(c)).map(a)}}}],{name:"map",selector:{boolean:{}}},...this._config.map===!0?[{name:"map_address",selector:{boolean:{}}},{name:"map_destination",selector:{boolean:{}}},{name:"map_position",selector:{select:{mode:"dropdown",options:[["bottom-right","br"],["bottom-left","bl"],["top-right","tr"],["top-left","tl"]].map(([c,l])=>({value:c,label:this._tr("mp_"+l)}))}}}]:[],{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:this._tr("ed_auto")},{value:"en",label:"English"},{value:"de",label:"Deutsch"},{value:"pt",label:"Portugu\xEAs"}]}}},{name:"height",selector:{text:{}}},{name:"feedback",selector:{boolean:{}}}]}_tmDevices(e){return Object.keys(e&&e.devices||{}).filter(t=>/tesla/i.test(e.devices[t].manufacturer||"")&&pi(e,t))}_helper(e){let t=this._hass,n=this._config;if(e.name==="device_id"){let i=n.device_id||mi(t),r=i&&t.devices&&t.devices[i];if(!r)return"";let a=[r.name_by_user||r.name,Dr(t,i)].filter(Boolean).join(" \xB7 ");return(n.device_id?"":this._tr("ed_auto_car")+": ")+a+(pi(t,i)?" \xB7 "+this._tr("ed_readonly"):"")}return e.name==="teslamate_device_id"?this._tr("ed_teslamate_help"):e.name==="charger"?this._tr("ed_charger_help"):e.name==="readonly"?this._tr("ed_ro_help"):e.name==="map"?this._tr("ed_map_help"):e.name==="release_notes"?this._tr("ed_release_notes_help"):e.name==="map_address"?this._tr("ed_map_address_help"):e.name==="map_destination"?this._tr("ed_map_destination_help"):""}_render(){if(!this._hass||!this._config)return;this._form||(this._form=document.createElement("ha-form"),this._form.computeLabel=r=>this._tr("ed_"+({device_id:"device",teslamate_device_id:"teslamate",readonly:"ro"}[r.name]||r.name)),this._form.computeHelper=r=>this._helper(r),this._form.addEventListener("value-changed",r=>{let a=Object.assign({},r.detail.value);for(let o of Object.keys(a))(a[o]===""||a[o]==null)&&delete a[o];a.language==="auto"&&delete a.language,a.readonly===!1&&delete a.readonly,a.map!==!0&&(delete a.map,delete a.map_position,delete a.map_address,delete a.map_destination),a.map_address!==!1&&delete a.map_address,a.map_destination!==!1&&delete a.map_destination,a.map_position==="bottom-right"&&delete a.map_position,(a.release_notes!==!1||!a.readonly)&&delete a.release_notes,(a.tags==="auto"||!a.readonly)&&delete a.tags,(!a.readonly||!(+a.scale>0))&&delete a.scale,(a.info_position==="auto"||!a.readonly)&&delete a.info_position,(!a.readonly||Array.isArray(a.info)&&a.info.length===jn.length&&a.info.every((o,c)=>o===jn[c]))&&delete a.info,this._config=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0}))}),this.appendChild(this._form));let e=this._hass,t=this._config.device_id||mi(e),n=Bi(e,t),i=Object.assign({car_model:"model3_highland",color:"pearl_white",interior:"white",theme:"auto",charger:"plugged",feedback:!0,readonly:!1,language:"auto",info_position:"auto"},this._config);i.readonly&&i.info==null&&(i.info=jn.slice()),i.map=i.map===!0,i.release_notes=i.release_notes!==!1,i.map_address=i.map_address!==!1,i.map_destination=i.map_destination!==!1,i.tags||(i.tags="auto"),i.map_position||(i.map_position="bottom-right"),i.shortcuts||(i.shortcuts=Us.filter(r=>n[r])),i.menu&&(i.menu=i.menu.filter(r=>!di.includes(r)&&(r==="climate"||!i.shortcuts.includes(r)))),i.menu||(i.menu=Object.keys(mt).filter(r=>mt[r].kind==="action"&&n[r]&&!(kr.includes(r)&&!(r==="steering_level"&&!n.steering_heat))&&!di.includes(r)&&(r==="climate"||!i.shortcuts.includes(r)))),this._form.hass=e,this._form.data=i,this._form.schema=this._schema()}};customElements.get("garage-for-tesla-ro-card-editor")||customElements.define("garage-for-tesla-ro-card-editor",wo);var El="170",Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Af=0,Xh=1,Rf=2;var _d=1,Tl=2,In=3,vn=0,vt=1,yt=2,ii=0,si=1,Ma=2,qh=3,jh=4,Sr=5,xn=100,Cf=101,Pf=102,If=103,Lf=104,kf=200,ki=201,Df=202,Nf=203,ac=204,ir=205,Uf=206,Of=207,Ff=208,Bf=209,zf=210,Hf=211,Vf=212,Gf=213,Wf=214,oc=0,cc=1,lc=2,us=3,hc=4,uc=5,dc=6,fc=7,bd=0,Xf=1,qf=2,ri=0,jf=1,Yf=2,Kf=3,Al=4,Zf=5,$f=6,Jf=7,Yh="attached",Qf="detached",xd=300,ds=301,fs=302,pc=303,mc=304,io=306,Ei=1e3,Ln=1001,sr=1002,Dt=1003,Rl=1004;var rs=1005;var Vt=1006,Zs=1007;var yn=1008;var Nn=1009,yd=1010,vd=1011,rr=1012,Cl=1013,Ti=1014,fn=1015,Di=1016,Pl=1017,Il=1018,ps=1020,Md=35902,wd=1021,Sd=1022,tn=1023,Ed=1024,Td=1025,cs=1026,ms=1027,Ll=1028,kl=1029,Ad=1030,Dl=1031;var Nl=1033,_a=33776,ba=33777,xa=33778,ya=33779,gc=35840,_c=35841,bc=35842,xc=35843,yc=36196,vc=37492,Mc=37496,wc=37808,Sc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,kc=37818,Dc=37819,Nc=37820,Uc=37821,va=36492,Oc=36494,Fc=36495,Rd=36283,Bc=36284,zc=36285,Hc=36286;var gs=2300,_s=2301,So=2302,Kh=2400,Zh=2401,$h=2402,ep=2500;var Cd=0,so=1,Er=2,tp=3200,np=3201;var Pd=0,ip=1,ei="",nt="srgb",Nt="srgb-linear",ro="linear",et="srgb";var zi=7680;var Jh=519,sp=512,rp=513,ap=514,Id=515,op=516,cp=517,lp=518,hp=519,Vc=35044;var Qh="300 es",kn=2e3,wa=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,$s=Math.PI/180,bs=180/Math.PI;function nn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function xt(s,e,t){return Math.max(e,Math.min(t,s))}function Ul(s,e){return(s%e+e)%e}function up(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Js(s,e,t){return(1-t)*s+t*e}function fp(s,e,t,n){return Js(s,e,1-Math.exp(-t*n))}function pp(s,e=1){return e-Math.abs(Ul(s,e*2)-e)}function mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _p(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bp(s,e){return s+Math.random()*(e-s)}function xp(s){return s*(.5-Math.random())}function yp(s){s!==void 0&&(eu=s);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(s){return s*$s}function Mp(s){return s*bs}function wp(s){return(s&s-1)===0&&s!==0}function Sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ep(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Gn={DEG2RAD:$s,RAD2DEG:bs,generateUUID:nn,clamp:xt,euclideanModulo:Ul,mapLinear:up,inverseLerp:dp,lerp:Js,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:_p,randFloat:bp,randFloatSpread:xp,seededRandom:yp,degToRad:vp,radToDeg:Mp,isPowerOfTwo:wp,ceilPowerOfTwo:Sp,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:Tp,normalize:Je,denormalize:dn},ne=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],b=i[7],M=i[2],w=i[5],A=i[8];return r[0]=a*_+o*y+c*M,r[3]=a*m+o*x+c*w,r[6]=a*p+o*b+c*A,r[1]=l*_+h*y+u*M,r[4]=l*m+h*x+u*w,r[7]=l*p+h*b+u*A,r[2]=d*_+f*y+g*M,r[5]=d*m+f*x+g*w,r[8]=d*p+f*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new De;function Ld(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ap(){let s=ar("canvas");return s.style.display="block",s}var tu={};function Ys(s){s in tu||(tu[s]=!0,console.warn(s))}function Rp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cp(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pp(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ze={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ze.define({[Nt]:{primaries:nu,whitePoint:su,transfer:ro,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:nt},outputColorSpaceConfig:{drawingBufferColorSpace:nt}},[nt]:{primaries:nu,whitePoint:su,transfer:et,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:nt}}});var Hi,Gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hi===void 0&&(Hi=ar("canvas")),Hi.width=e.width,Hi.height=e.height;let n=Hi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(To(i[a].image)):r.push(To(i[a]))}else r=To(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Rt=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=Vt,a=yn,o=tn,c=Nn,l=s.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=nn(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=xd;Rt.DEFAULT_ANISOTROPY=1;var Xe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(f+1)/2,M=(p+1)/2,w=(h+d)/4,A=(u+_)/4,T=(g+m)/4;return x>b&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=A/n):b>M?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=A/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,o=Math.sin(o*w)/M}let b=o*y;if(c=c*m+d*b,l=l*m+f*b,h=h*m+g*b,u=u*m+_*b,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new P,ou=new Gt,wt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Br.subVectors(this.max,Os),Vi.subVectors(e.a,Os),Gi.subVectors(e.b,Os),Wi.subVectors(e.c,Os),Yn.subVectors(Gi,Vi),Kn.subVectors(Wi,Gi),_i.subVectors(Vi,Wi);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-_i.z,_i.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,_i.z,0,-_i.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-_i.y,_i.x,0];return!Ro(t,Vi,Gi,Wi,Br)||(t=[1,0,0,0,1,0,0,0,1],!Ro(t,Vi,Gi,Wi,Br))?!1:(zr.crossVectors(Yn,Kn),t=[zr.x,zr.y,zr.z],Ro(t,Vi,Gi,Wi,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},En=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,Fr=new wt,Vi=new P,Gi=new P,Wi=new P,Yn=new P,Kn=new P,_i=new P,Os=new P,Br=new P,zr=new P,bi=new P;function Ro(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){bi.fromArray(s,r);let o=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var kp=new wt,Fs=new P,Co=new P,$t=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Co)),this.expandByPoint(Fs.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new P,Po=new P,Hr=new P,Zn=new P,Io=new P,Vr=new P,Lo=new P,On=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Po.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Po);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Zn.dot(this.direction),c=-Zn.dot(Hr),l=Zn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Po).addScaledVector(Hr,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){Io.subVectors(t,e),Vr.subVectors(n,e),Lo.crossVectors(Io,Vr);let a=this.direction.dot(Lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,e);let c=o*this.direction.dot(Vr.crossVectors(Zn,Vr));if(c<0)return null;let l=o*this.direction.dot(Io.cross(Zn));if(l<0||c+l>a)return null;let h=-o*Zn.dot(Lo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Np)}lookAt(e,t,n){let i=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),$n.crossVectors(n,Yt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),$n.crossVectors(n,Yt)),$n.normalize(),Gr.crossVectors(Yt,$n),i[0]=$n.x,i[4]=Gr.x,i[8]=Yt.x,i[1]=$n.y,i[5]=Gr.y,i[9]=Yt.y,i[2]=$n.z,i[6]=Gr.z,i[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],b=n[11],M=n[15],w=i[0],A=i[4],T=i[8],v=i[12],S=i[1],E=i[5],k=i[9],D=i[13],L=i[2],H=i[6],U=i[10],$=i[14],G=i[3],ie=i[7],J=i[11],oe=i[15];return r[0]=a*w+o*S+c*L+l*G,r[4]=a*A+o*E+c*H+l*ie,r[8]=a*T+o*k+c*U+l*J,r[12]=a*v+o*D+c*$+l*oe,r[1]=h*w+u*S+d*L+f*G,r[5]=h*A+u*E+d*H+f*ie,r[9]=h*T+u*k+d*U+f*J,r[13]=h*v+u*D+d*$+f*oe,r[2]=g*w+_*S+m*L+p*G,r[6]=g*A+_*E+m*H+p*ie,r[10]=g*T+_*k+m*U+p*J,r[14]=g*v+_*D+m*$+p*oe,r[3]=y*w+x*S+b*L+M*G,r[7]=y*A+x*E+b*H+M*ie,r[11]=y*T+x*k+b*U+M*J,r[15]=y*v+x*D+b*$+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,x=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,b=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,M=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,w=t*y+n*x+i*b+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*A,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,e[4]=x*A,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*A,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*A,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*A,e[8]=b*A,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*A,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*A,e[12]=M*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,y=c*l,x=c*h,b=c*u,M=n.x,w=n.y,A=n.z;return i[0]=(1-(_+p))*M,i[1]=(f+b)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+x)*A,i[9]=(m-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);let l=1/r,h=1/a,u=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=kn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===kn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=kn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h,g,_;if(o===kn)g=(a+r)*u,_=-2*u;else if(o===wa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new P,hn=new Se,Dp=new P(0,0,0),Np=new P(1,1,1),$n=new P,Gr=new P,Yt=new P,cu=new Se,lu=new Gt,Mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,hu=new P,qi=new Gt,An=new Se,Wr=new P,Bs=new P,Op=new P,Fp=new Gt,uu=new P(1,0,0),du=new P(0,1,0),fu=new P(0,0,1),pu={type:"added"},Bp={type:"removed"},ji={type:"childadded",child:null},ko={type:"childremoved",child:null},ut=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Mn,n=new Gt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new De}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Bs,Wr,this.up):An.lookAt(Wr,Bs,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(An),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new P(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new P,Rn=new P,Do=new P,Cn=new P,Yi=new P,Ki=new P,mu=new P,No=new P,Uo=new P,Oo=new P,Fo=new Xe,Bo=new Xe,zo=new Xe,ti=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),Rn.subVectors(n,t),Do.subVectors(e,t);let a=un.dot(un),o=un.dot(Rn),c=un.dot(Do),l=Rn.dot(Rn),h=Rn.dot(Do),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(a,Cn.y),c.addScaledVector(o,Cn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fo.setScalar(0),Bo.setScalar(0),zo.setScalar(0),Fo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fo,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Rn.subVectors(e,t),un.cross(Rn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Yi.subVectors(i,n),Ki.subVectors(r,n),No.subVectors(e,n);let c=Yi.dot(No),l=Ki.dot(No);if(c<=0&&l<=0)return t.copy(n);Uo.subVectors(e,i);let h=Yi.dot(Uo),u=Ki.dot(Uo);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Yi,a);Oo.subVectors(e,r);let f=Yi.dot(Oo),g=Ki.dot(Oo);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ki,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mu.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(mu,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Yi,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Ho(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ze.workingColorSpace){if(e=Ul(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ho(a,r,e+1/3),this.g=Ho(a,r,e),this.b=Ho(a,r,e-1/3)}return ze.toWorkingColorSpace(this,i),this}setStyle(e,t=nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return ze.fromWorkingColorSpace(kt.copy(this),e),Math.round(xt(kt.r*255,0,255))*65536+Math.round(xt(kt.g*255,0,255))*256+Math.round(xt(kt.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.fromWorkingColorSpace(kt.copy(this),t);let n=kt.r,i=kt.g,r=kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ze.workingColorSpace){return ze.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=nt){ze.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,i=kt.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Xr);let n=Js(Jn.h,Xr.h,t),i=Js(Jn.s,Xr.s,t),r=Js(Jn.l,Xr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new be;be.NAMES=kd;var zp=0,Bt=class extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=nn(),this.name="",this.blending=si,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=ir,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==ir&&(n.blendDst=this.blendDst),this.blendEquation!==xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends Bt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new P,qr=new ne,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var Ta=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hp=0,en=new Se,Vo=new ut,Zi=new P,Kt=new wt,zs=new wt,At=new P,ot=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ld(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Kt.min,zs.min),Kt.expandByPoint(At),At.addVectors(Kt.max,zs.max),Kt.expandByPoint(At)):(Kt.expandByPoint(zs.min),Kt.expandByPoint(zs.max))}Kt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)At.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),At.add(Zi)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new P,c[T]=new P;let l=new P,h=new P,u=new P,d=new ne,f=new ne,g=new ne,_=new P,m=new P;function p(T,v,S){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),o[T].add(_),o[v].add(_),o[S].add(_),c[T].add(m),c[v].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,v=y.length;T<v;++T){let S=y[T],E=S.start,k=S.count;for(let D=E,L=E+k;D<L;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new P,b=new P,M=new P,w=new P;function A(T){M.fromBufferAttribute(i,T),w.copy(M);let v=o[T];x.copy(v),x.sub(M.multiplyScalar(M.dot(v))).normalize(),b.crossVectors(w,v);let E=b.dot(c[T])<0?-1:1;a.setXYZW(T,x.x,x.y,x.z,E)}for(let T=0,v=y.length;T<v;++T){let S=y[T],E=S.start,k=S.count;for(let D=E,L=E+k;D<L;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new Se,xi=new On,jr=new $t,_u=new P,Yr=new P,Kr=new P,Zr=new P,Go=new P,$r=new P,bu=new P,Jr=new P,Pe=class extends ut{constructor(e=new ot,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Go.fromBufferAttribute(u,e),a?$r.addScaledVector(Go,h):$r.addScaledVector(Go.sub(t),h))}t.add($r)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(jr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(jr,_u)===null||xi.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(gu.copy(r).invert(),xi.copy(e.ray).applyMatrix4(gu),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,M=x;b<M;b+=3){let w=o.getX(b),A=o.getX(b+1),T=o.getX(b+2);i=Qr(this,p,e,n,l,h,u,w,A,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);i=Qr(this,a,e,n,l,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,M=x;b<M;b+=3){let w=b,A=b+1,T=b+2;i=Qr(this,p,e,n,l,h,u,w,A,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,b=m+2;i=Qr(this,a,e,n,l,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vp(s,e,t,n,i,r,a,o){let c;if(e.side===vt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===vn,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:s}}function Qr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Yr),s.getVertexPosition(c,Kr),s.getVertexPosition(l,Zr);let h=Vp(s,e,t,n,Yr,Kr,Zr,bu);if(h){let u=new P;ti.getBarycoord(bu,Yr,Kr,Zr,u),i&&(h.uv=ti.getInterpolatedAttribute(i,o,c,l,u,new ne)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,c,l,u,new ne)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};ti.getNormal(Yr,Kr,Zr,d.normal),h.face=d,h.barycoord=u}return h}var Fn=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(_,m,p,y,x,b,M,w,A,T,v){let S=b/A,E=M/T,k=b/2,D=M/2,L=w/2,H=A+1,U=T+1,$=0,G=0,ie=new P;for(let J=0;J<U;J++){let oe=J*E-D;for(let fe=0;fe<H;fe++){let Oe=fe*S-k;ie[_]=Oe*y,ie[m]=oe*x,ie[p]=L,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[p]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(fe/A),u.push(1-J/T),$+=1}}for(let J=0;J<T;J++)for(let oe=0;oe<A;oe++){let fe=d+oe+H*J,Oe=d+oe+H*(J+1),N=d+(oe+1)+H*(J+1),q=d+(oe+1)+H*J;c.push(fe,Oe,q),c.push(Oe,N,q),G+=6}o.addGroup(f,G,v),f+=G,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){let e={};for(let t=0;t<s.length;t++){let n=xs(s[t]);for(let i in n)e[i]=n[i]}return e}function Gp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Dd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}var Ol={clone:xs,merge:Ot},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Bt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ra=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new P,xu=new ne,yu=new ne,_t=class extends Ra{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,xu,yu),t.subVectors(yu,xu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=-90,Ji=1,qc=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t($i,Ji,e,t);i.layers=this.layers,this.add(i);let r=new _t($i,Ji,e,t);r.layers=this.layers,this.add(r);let a=new _t($i,Ji,e,t);a.layers=this.layers,this.add(a);let o=new _t($i,Ji,e,t);o.layers=this.layers,this.add(o);let c=new _t($i,Ji,e,t);c.layers=this.layers,this.add(c);let l=new _t($i,Ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ca=class extends Rt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vt,blending:ii});r.uniforms.tEquirect.value=t;let a=new Pe(i,r),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=Vt),new qc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Wo=new P,qp=new P,jp=new De,Zt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Wo.subVectors(n,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jp.getNormalMatrix(e),i=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new $t,ea=new P,cr=class{constructor(e=new Zt,t=new Zt,n=new Zt,i=new Zt,r=new Zt,a=new Zt){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,m-f,b-p).normalize(),n[1].setComponents(c+r,d+l,m+f,b+p).normalize(),n[2].setComponents(c+a,d+h,m+g,b+y).normalize(),n[3].setComponents(c-a,d-h,m-g,b-y).normalize(),n[4].setComponents(c-o,d-u,m-_,b-x).normalize(),t===kn)n[5].setComponents(c+o,d+u,m+_,b+x).normalize();else if(t===wa)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ea.x=i.normal.x>0?e.max.x:e.min.x,ea.y=i.normal.y>0?e.max.y:e.min.y,ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yp(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var zt=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let x=0;x<l;x++){let b=x*u-r;g.push(b,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let x=y+l*p,b=y+l*(p+1),M=y+1+l*(p+1),w=y+1+l*p;f.push(x,b,w),f.push(b,M,w)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,v_=`#define TOON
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
}`,M_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Kp,alphahash_pars_fragment:Zp,alphamap_fragment:$p,alphamap_pars_fragment:Jp,alphatest_fragment:Qp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:cm,bumpmap_pars_fragment:lm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:bm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:ym,displacementmap_pars_vertex:vm,displacementmap_vertex:Mm,emissivemap_fragment:wm,emissivemap_pars_fragment:Sm,colorspace_fragment:Em,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Im,fog_vertex:Lm,fog_pars_vertex:km,fog_fragment:Dm,fog_pars_fragment:Nm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Om,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:jm,lights_fragment_begin:Ym,lights_fragment_maps:Km,lights_fragment_end:Zm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:cg,morphnormal_vertex:lg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:vg,opaque_fragment:Mg,packing:wg,premultiplied_alpha_fragment:Sg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:kg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Og,specularmap_fragment:Fg,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:jg,background_vert:Yg,background_frag:Kg,backgroundCube_vert:Zg,backgroundCube_frag:$g,cube_vert:Jg,cube_frag:Qg,depth_vert:e_,depth_frag:t_,distanceRGBA_vert:n_,distanceRGBA_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:c_,meshbasic_frag:l_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:__,meshphysical_vert:b_,meshphysical_frag:x_,meshtoon_vert:y_,meshtoon_frag:v_,points_vert:M_,points_frag:w_,shadow_vert:S_,shadow_frag:E_,sprite_vert:T_,sprite_frag:A_},ae={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},bn={basic:{uniforms:Ot([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Ot([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Ot([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Ot([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Ot([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Ot([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Ot([ae.points,ae.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Ot([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Ot([ae.common,ae.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Ot([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Ot([ae.sprite,ae.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Ot([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Ot([ae.lights,ae.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};bn.physical={uniforms:Ot([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var ta={r:0,b:0,g:0},vi=new Mn,R_=new Se;function C_(s,e,t,n,i,r,a){let o=new be(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,b=g(y);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===io)?(h===void 0&&(h=new Pe(new Fn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:xs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(x.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(vi)),h.material.toneMapped=ze.getTransfer(b.colorSpace)!==et,(u!==b||d!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Pe(new zt(2,2),new Wt({name:"BackgroundMaterial",uniforms:xs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ze.getTransfer(b.colorSpace)!==et,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(ta,Dd(s)),n.buffers.color.setClear(ta.r,ta.g,ta.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:m}}function P_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(S,E,k,D,L){let H=!1,U=u(D,k,E);r!==U&&(r=U,l(r.object)),H=f(S,D,k,L),H&&g(S,D,k,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(S,E,k,D),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,E,k){let D=k.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let H=L[E.id];H===void 0&&(H={},L[E.id]=H);let U=H[D];return U===void 0&&(U=d(c()),H[D]=U),U}function d(S){let E=[],k=[],D=[];for(let L=0;L<t;L++)E[L]=0,k[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:k,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,E,k,D){let L=r.attributes,H=E.attributes,U=0,$=k.getAttributes();for(let G in $)if($[G].location>=0){let J=L[G],oe=H[G];if(oe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),J===void 0||J.attribute!==oe||oe&&J.data!==oe.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(S,E,k,D){let L={},H=E.attributes,U=0,$=k.getAttributes();for(let G in $)if($[G].location>=0){let J=H[G];J===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let oe={};oe.attribute=J,J&&J.data&&(oe.data=J.data),L[G]=oe,U++}r.attributes=L,r.attributesNum=U,r.index=D}function _(){let S=r.newAttributes;for(let E=0,k=S.length;E<k;E++)S[E]=0}function m(S){p(S,0)}function p(S,E){let k=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;k[S]=1,D[S]===0&&(s.enableVertexAttribArray(S),D[S]=1),L[S]!==E&&(s.vertexAttribDivisor(S,E),L[S]=E)}function y(){let S=r.newAttributes,E=r.enabledAttributes;for(let k=0,D=E.length;k<D;k++)E[k]!==S[k]&&(s.disableVertexAttribArray(k),E[k]=0)}function x(S,E,k,D,L,H,U){U===!0?s.vertexAttribIPointer(S,E,k,L,H):s.vertexAttribPointer(S,E,k,D,L,H)}function b(S,E,k,D){_();let L=D.attributes,H=k.getAttributes(),U=E.defaultAttributeValues;for(let $ in H){let G=H[$];if(G.location>=0){let ie=L[$];if(ie===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let J=ie.normalized,oe=ie.itemSize,fe=e.get(ie);if(fe===void 0)continue;let Oe=fe.buffer,N=fe.type,q=fe.bytesPerElement,Q=N===s.INT||N===s.UNSIGNED_INT||ie.gpuType===Cl;if(ie.isInterleavedBufferAttribute){let te=ie.data,_e=te.stride,Ie=ie.offset;if(te.isInstancedInterleavedBuffer){for(let Fe=0;Fe<G.locationSize;Fe++)p(G.location+Fe,te.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Fe=0;Fe<G.locationSize;Fe++)m(G.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let Fe=0;Fe<G.locationSize;Fe++)x(G.location+Fe,oe/G.locationSize,N,J,_e*q,(Ie+oe/G.locationSize*Fe)*q,Q)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)p(G.location+te,ie.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let te=0;te<G.locationSize;te++)x(G.location+te,oe/G.locationSize,N,J,oe*q,oe/G.locationSize*te*q,Q)}}else if(U!==void 0){let J=U[$];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(G.location,J);break;case 3:s.vertexAttrib3fv(G.location,J);break;case 4:s.vertexAttrib4fv(G.location,J);break;default:s.vertexAttrib1fv(G.location,J)}}}}y()}function M(){T();for(let S in n){let E=n[S];for(let k in E){let D=E[k];for(let L in D)h(D[L].object),delete D[L];delete E[k]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let k in E){let D=E[k];for(let L in D)h(D[L].object),delete D[L];delete E[k]}delete n[S.id]}function A(S){for(let E in n){let k=n[E];if(k[S.id]===void 0)continue;let D=k[S.id];for(let L in D)h(D[L].object),delete D[L];delete k[S.id]}}function T(){v(),a=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function I_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function L_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==tn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let T=A===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fn&&!T)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:M,maxSamples:w}}function k_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Zt,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=h(g,d,x,f);for(let M=0;M!==x;++M)b[M]=t[M];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==_;++x,b+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function D_(s){let e=new WeakMap;function t(a,o){return o===pc?a.mapping=ds:o===mc&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new jc(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=class extends Ra{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},as=4,vu=[.125,.215,.35,.446,.526,.582],Si=20,Xo=new ys,Mu=new be,qo=null,jo=0,Yo=0,Ko=!1,wi=(1+Math.sqrt(5))/2,Qi=1/wi,wu=[new P(-wi,Qi,0),new P(wi,Qi,0),new P(-Qi,0,wi),new P(Qi,0,wi),new P(0,wi,-Qi),new P(0,wi,Qi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,jo,Yo),this._renderer.xr.enabled=Ko,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Di,format:tn,colorSpace:Nt,depthBuffer:!1},i=Su(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N_(r)),this._blurMaterial=U_(r,e,t)}return i}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,n,i){let o=new _t(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=ri,h.autoClear=!1;let f=new Mt({name:"PMREM.Background",side:vt,depthWrite:!1,depthTest:!1}),g=new Pe(new Fn,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Mu),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;na(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ds||e.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;na(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Xo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wu[(i-r-1)%wu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Si-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Si;m>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Si}`);let p=[],y=0;for(let A=0;A<Si;++A){let T=A/_,v=Math.exp(-T*T/2);p.push(v),A===0?y+=v:A<m&&(y+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let b=this._sizeLods[i],M=3*b*(i>x-as?i-x+as:0),w=4*(this._cubeSize-b);na(t,M,w,3*b,2*b),c.setRenderTarget(t),c.render(u,Xo)}};function N_(s){let e=[],t=[],n=[],i=s,r=s-as+1+vu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-as?c=vu[a-s+as-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,T=w>2?0:-1,v=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(v,_*g*w),x.set(d,m*g*w);let S=[w,w,w,w,w,w];b.set(S,p*g*w)}let M=new ot;M.setAttribute("position",new it(y,_)),M.setAttribute("uv",new it(x,m)),M.setAttribute("faceIndex",new it(b,p)),e.push(M),i>as&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Su(s,e,t){let n=new pn(s,e,t);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function U_(s,e,t){let n=new Float32Array(Si),i=new P(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Eu(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Tu(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function O_(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pc||c===mc,h=c===ds||c===fs;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new vs(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new vs(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function F_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function B_(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,b=y.length;x<b;x+=3){let M=y[x+0],w=y[x+1],A=y[x+2];d.push(M,w,w,A,A,M)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let M=x+0,w=x+1,A=x+2;d.push(M,w,w,A,A,M)}}else return;let m=new(Ld(d)?Aa:Ta)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function z_(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function V_(s,e,t){let n=new WeakMap,i=new Xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let v=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let b=o.attributes.position.count*x,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*M*4*u),A=new Ea(w,b,M,u);A.type=fn,A.needsUpdate=!0;let T=x*4;for(let S=0;S<u;S++){let E=m[S],k=p[S],D=y[S],L=b*M*4*S;for(let H=0;H<E.count;H++){let U=H*T;f===!0&&(i.fromBufferAttribute(E,H),w[L+U+0]=i.x,w[L+U+1]=i.y,w[L+U+2]=i.z,w[L+U+3]=0),g===!0&&(i.fromBufferAttribute(k,H),w[L+U+4]=i.x,w[L+U+5]=i.y,w[L+U+6]=i.z,w[L+U+7]=0),_===!0&&(i.fromBufferAttribute(D,H),w[L+U+8]=i.x,w[L+U+9]=i.y,w[L+U+10]=i.z,w[L+U+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new ne(b,M)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function G_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Pa=class extends Rt{constructor(e,t,n,i,r,a,o,c,l,h=cs){if(h!==cs&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ti),n===void 0&&h===ms&&(n=ps),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dt,this.minFilter=c!==void 0?c:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ud=new Rt,Au=new Pa(1,1),Od=new Ea,Fd=new Xc,Bd=new Ca,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Ps(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ru[i];if(r===void 0&&(r=new Float32Array(i),Ru[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ao(s,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function W_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function X_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function j_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function Y_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Lu.set(n),s.uniformMatrix2fv(this.addr,!1,Lu),Et(t,n)}}function K_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Iu.set(n),s.uniformMatrix3fv(this.addr,!1,Iu),Et(t,n)}}function Z_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Pu.set(n),s.uniformMatrix4fv(this.addr,!1,Pu),Et(t,n)}}function $_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function Q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function eb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function tb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function ib(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function rb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Au.compareFunction=Id,r=Au):r=Ud,t.setTexture2D(e||r,i)}function ab(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fd,i)}function ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bd,i)}function cb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Od,i)}function lb(s){switch(s){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return j_;case 35674:return Y_;case 35675:return K_;case 35676:return Z_;case 5124:case 35670:return $_;case 35667:case 35671:return J_;case 35668:case 35672:return Q_;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(s,e){s.uniform1fv(this.addr,e)}function ub(s,e){let t=Ps(e,this.size,2);s.uniform2fv(this.addr,t)}function db(s,e){let t=Ps(e,this.size,3);s.uniform3fv(this.addr,t)}function fb(s,e){let t=Ps(e,this.size,4);s.uniform4fv(this.addr,t)}function pb(s,e){let t=Ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mb(s,e){let t=Ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gb(s,e){let t=Ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _b(s,e){s.uniform1iv(this.addr,e)}function bb(s,e){s.uniform2iv(this.addr,e)}function xb(s,e){s.uniform3iv(this.addr,e)}function yb(s,e){s.uniform4iv(this.addr,e)}function vb(s,e){s.uniform1uiv(this.addr,e)}function Mb(s,e){s.uniform2uiv(this.addr,e)}function wb(s,e){s.uniform3uiv(this.addr,e)}function Sb(s,e){s.uniform4uiv(this.addr,e)}function Eb(s,e,t){let n=this.cache,i=e.length,r=ao(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ud,r[a])}function Tb(s,e,t){let n=this.cache,i=e.length,r=ao(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fd,r[a])}function Ab(s,e,t){let n=this.cache,i=e.length,r=ao(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bd,r[a])}function Rb(s,e,t){let n=this.cache,i=e.length,r=ao(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Od,r[a])}function Cb(s){switch(s){case 5126:return hb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return _b;case 35667:case 35671:return bb;case 35668:case 35672:return xb;case 35669:case 35673:return yb;case 5125:return vb;case 36294:return Mb;case 36295:return wb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lb(t.type)}},Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cb(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function ku(s,e){s.seq.push(e),s.map[e.id]=e}function Pb(s,e,t){let n=s.name,i=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),a=Zo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ku(t,l===void 0?new Yc(o,s,e):new Kc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Zc(o),ku(t,u)),t=u}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Pb(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Du(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ib=37297,Lb=0;function kb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nu=new De;function Db(s){ze._getMatrix(Nu,ze.workingColorSpace,s);let e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(ze.getTransfer(s)){case ro:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Uu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+kb(s.getShaderSource(e),a)}else return i}function Nb(s,e){let t=Db(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ub(s,e){let t;switch(e){case jf:t="Linear";break;case Yf:t="Reinhard";break;case Kf:t="Cineon";break;case Al:t="ACESFilmic";break;case $f:t="AgX";break;case Jf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ia=new P;function Ob(){ze.getLuminanceCoefficients(ia);let s=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Bb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ks(s){return s!==""}function Ou(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(s){return s.replace(Hb,Gb)}var Vb=new Map;function Gb(s,e){let t=Ue[e];if(t===void 0){let n=Vb.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(s){return s.replace(Wb,Xb)}function Xb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function qb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function jb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Kb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bd:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case qf:e="ENVMAP_BLENDING_ADD";break}return e}function Zb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function $b(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=qb(t),l=jb(t),h=Yb(t),u=Kb(t),d=Zb(t),f=Fb(t),g=Bb(r),_=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ue.tonemapping_pars_fragment:"",t.toneMapping!==ri?Ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=$c(a),a=Ou(a,t),a=Fu(a,t),o=$c(o),o=Ou(o,t),o=Fu(o,t),a=Bu(a),o=Bu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+a,b=y+p+o,M=Du(i,i.VERTEX_SHADER,x),w=Du(i,i.FRAGMENT_SHADER,b);i.attachShader(_,M),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(E){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(M).trim(),L=i.getShaderInfoLog(w).trim(),H=!0,U=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,w);else{let $=Uu(i,M,"vertex"),G=Uu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+$+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||L==="")&&(U=!1);U&&(E.diagnostics={runnable:H,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:L,prefix:p}})}i.deleteShader(M),i.deleteShader(w),T=new hs(i,_),v=zb(i,_)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Ib)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var Jb=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}};function Qb(s,e,t,n,i,r,a){let o=new or,c=new Jc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,E,k,D){let L=k.fog,H=D.geometry,U=v.isMeshStandardMaterial?k.environment:null,$=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),G=$&&$.mapping===io?$.image.height:null,ie=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=J!==void 0?J.length:0,fe=0;H.morphAttributes.position!==void 0&&(fe=1),H.morphAttributes.normal!==void 0&&(fe=2),H.morphAttributes.color!==void 0&&(fe=3);let Oe,N,q,Q;if(ie){let $e=bn[ie];Oe=$e.vertexShader,N=$e.fragmentShader}else Oe=v.vertexShader,N=v.fragmentShader,c.update(v),q=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let te=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,Fe=D.isBatchedMesh===!0,dt=!!v.map,qe=!!v.matcap,gt=!!$,z=!!v.aoMap,Jt=!!v.lightMap,Ve=!!v.bumpMap,Ge=!!v.normalMap,Te=!!v.displacementMap,ct=!!v.emissiveMap,Ee=!!v.metalnessMap,I=!!v.roughnessMap,R=v.anisotropy>0,V=v.clearcoat>0,K=v.dispersion>0,ee=v.iridescence>0,Y=v.sheen>0,Me=v.transmission>0,le=R&&!!v.anisotropyMap,pe=V&&!!v.clearcoatMap,je=V&&!!v.clearcoatNormalMap,se=V&&!!v.clearcoatRoughnessMap,me=ee&&!!v.iridescenceMap,Ae=ee&&!!v.iridescenceThicknessMap,Re=Y&&!!v.sheenColorMap,ge=Y&&!!v.sheenRoughnessMap,We=!!v.specularMap,Ne=!!v.specularColorMap,st=!!v.specularIntensityMap,O=Me&&!!v.transmissionMap,ce=Me&&!!v.thicknessMap,j=!!v.gradientMap,Z=!!v.alphaMap,de=v.alphaTest>0,he=!!v.alphaHash,Le=!!v.extensions,pt=ri;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=s.toneMapping);let It={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:Oe,fragmentShader:N,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Fe,batchingColor:Fe&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Nt,alphaToCoverage:!!v.alphaToCoverage,map:dt,matcap:qe,envMap:gt,envMapMode:gt&&$.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Jt,bumpMap:Ve,normalMap:Ge,displacementMap:d&&Te,emissiveMap:ct,normalMapObjectSpace:Ge&&v.normalMapType===ip,normalMapTangentSpace:Ge&&v.normalMapType===Pd,metalnessMap:Ee,roughnessMap:I,anisotropy:R,anisotropyMap:le,clearcoat:V,clearcoatMap:pe,clearcoatNormalMap:je,clearcoatRoughnessMap:se,dispersion:K,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:We,specularColorMap:Ne,specularIntensityMap:st,transmission:Me,transmissionMap:O,thicknessMap:ce,gradientMap:j,opaque:v.transparent===!1&&v.blending===si&&v.alphaToCoverage===!1,alphaMap:Z,alphaTest:de,alphaHash:he,combine:v.combine,mapUv:dt&&_(v.map.channel),aoMapUv:z&&_(v.aoMap.channel),lightMapUv:Jt&&_(v.lightMap.channel),bumpMapUv:Ve&&_(v.bumpMap.channel),normalMapUv:Ge&&_(v.normalMap.channel),displacementMapUv:Te&&_(v.displacementMap.channel),emissiveMapUv:ct&&_(v.emissiveMap.channel),metalnessMapUv:Ee&&_(v.metalnessMap.channel),roughnessMapUv:I&&_(v.roughnessMap.channel),anisotropyMapUv:le&&_(v.anisotropyMap.channel),clearcoatMapUv:pe&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:je&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(v.sheenRoughnessMap.channel),specularMapUv:We&&_(v.specularMap.channel),specularColorMapUv:Ne&&_(v.specularColorMap.channel),specularIntensityMapUv:st&&_(v.specularIntensityMap.channel),transmissionMapUv:O&&_(v.transmissionMap.channel),thicknessMapUv:ce&&_(v.thicknessMap.channel),alphaMapUv:Z&&_(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ge||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(dt||Z),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:dt&&v.map.isVideoTexture===!0&&ze.getTransfer(v.map.colorSpace)===et,decodeVideoTextureEmissive:ct&&v.emissiveMap.isVideoTexture===!0&&ze.getTransfer(v.emissiveMap.colorSpace)===et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yt,flipSided:v.side===vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)S.push(E),S.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(y(S,v),x(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function b(v){let S=g[v.type],E;if(S){let k=bn[S];E=Ol.clone(k.uniforms)}else E=v.uniforms;return E}function M(v,S){let E;for(let k=0,D=h.length;k<D;k++){let L=h[k];if(L.cacheKey===S){E=L,++E.usedTimes;break}}return E===void 0&&(E=new $b(s,S,v,r),h.push(E)),E}function w(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function A(v){c.remove(v)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:T}}function e0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function t0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Hu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||t0),n.length>1&&n.sort(d||Hu),i.length>1&&i.sort(d||Hu)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function n0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vu,s.set(n,[a])):i>=r.length?(a=new Vu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function i0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function s0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var r0=0;function a0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function o0(s){let e=new i0,t=s0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new Se,a=new Se;function o(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,b=0,M=0,w=0,A=0;l.sort(a0);for(let v=0,S=l.length;v<S;v++){let E=l[v],k=E.color,D=E.intensity,L=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=k.r*D,u+=k.g*D,d+=k.b*D;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],D);A++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let $=E.shadow,G=t.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=U,f++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(k).multiplyScalar(D),U.distance=L,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[_]=U;let $=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,$.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,E.castShadow){let G=t.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=H,b++}_++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(k).multiplyScalar(D),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=U,m++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let $=E.shadow,G=t.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=E.shadow.matrix,x++}n.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(D),U.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==x||T.numSpotShadows!==b||T.numSpotMaps!==M||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=x,T.numSpotShadows=b,T.numSpotMaps=M,T.numLightProbes=A,n.version=r0++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Gu(s){let e=new o0(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function c0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gu(s),e.set(i,[o])):r>=a.length?(o=new Gu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var el=class extends Bt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Bt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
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
}`;function u0(s,e,t){let n=new cr,i=new ne,r=new ne,a=new Xe,o=new el({depthPacking:np}),c=new tl,l={},h=t.maxTextureSize,u={[vn]:vt,[vt]:vn,[yt]:yt},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:l0,fragmentShader:h0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(w,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=s.getRenderTarget(),S=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),k=s.state;k.setBlending(ii),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=p!==In&&this.type===In,L=p===In&&this.type!==In;for(let H=0,U=w.length;H<U;H++){let $=w[H],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ie=G.getFrameExtents();if(i.multiply(ie),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,G.mapSize.y=r.y)),G.map===null||D===!0||L===!0){let oe=this.type!==In?{minFilter:Dt,magFilter:Dt}:{};G.map!==null&&G.map.dispose(),G.map=new pn(i.x,i.y,oe),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let J=G.getViewportCount();for(let oe=0;oe<J;oe++){let fe=G.getViewport(oe);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),k.viewport(a),G.updateMatrices($,oe),n=G.getFrustum(),b(A,T,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===In&&y(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,S,E)};function y(w,A){let T=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,T,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,T,f,_,null)}function x(w,A,T,v){let S=null,E=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)S=E;else if(S=T.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=S.uuid,D=A.uuid,L=l[k];L===void 0&&(L={},l[k]=L);let H=L[D];H===void 0&&(H=S.clone(),L[D]=H,A.addEventListener("dispose",M)),S=H}if(S.visible=A.visible,S.wireframe=A.wireframe,v===In?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=s.properties.get(S);k.light=T}return S}function b(w,A,T,v,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===In)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let D=e.update(w),L=w.material;if(Array.isArray(L)){let H=D.groups;for(let U=0,$=H.length;U<$;U++){let G=H[U],ie=L[G.materialIndex];if(ie&&ie.visible){let J=x(w,ie,v,S);w.onBeforeShadow(s,w,A,T,D,J,G),s.renderBufferDirect(T,null,D,J,w,G),w.onAfterShadow(s,w,A,T,D,J,G)}}}else if(L.visible){let H=x(w,L,v,S);w.onBeforeShadow(s,w,A,T,D,H,null),s.renderBufferDirect(T,null,D,H,w,null),w.onAfterShadow(s,w,A,T,D,H,null)}}let k=w.children;for(let D=0,L=k.length;D<L;D++)b(k[D],A,T,v,S)}function M(w){w.target.removeEventListener("dispose",M);for(let T in l){let v=l[T],S=w.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var d0={[oc]:cc,[lc]:dc,[hc]:fc,[us]:uc,[cc]:oc,[dc]:lc,[fc]:hc,[uc]:us};function f0(s,e){function t(){let O=!1,ce=new Xe,j=null,Z=new Xe(0,0,0,0);return{setMask:function(de){j!==de&&!O&&(s.colorMask(de,de,de,de),j=de)},setLocked:function(de){O=de},setClear:function(de,he,Le,pt,It){It===!0&&(de*=pt,he*=pt,Le*=pt),ce.set(de,he,Le,pt),Z.equals(ce)===!1&&(s.clearColor(de,he,Le,pt),Z.copy(ce))},reset:function(){O=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let O=!1,ce=!1,j=null,Z=null,de=null;return{setReversed:function(he){if(ce!==he){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let pt=de;de=null,this.setClear(pt)}ce=he},getReversed:function(){return ce},setTest:function(he){he?te(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(he){j!==he&&!O&&(s.depthMask(he),j=he)},setFunc:function(he){if(ce&&(he=d0[he]),Z!==he){switch(he){case oc:s.depthFunc(s.NEVER);break;case cc:s.depthFunc(s.ALWAYS);break;case lc:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case uc:s.depthFunc(s.GEQUAL);break;case dc:s.depthFunc(s.GREATER);break;case fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=he}},setLocked:function(he){O=he},setClear:function(he){de!==he&&(ce&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){O=!1,j=null,Z=null,de=null,ce=!1}}}function i(){let O=!1,ce=null,j=null,Z=null,de=null,he=null,Le=null,pt=null,It=null;return{setTest:function($e){O||($e?te(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function($e){ce!==$e&&!O&&(s.stencilMask($e),ce=$e)},setFunc:function($e,on,wn){(j!==$e||Z!==on||de!==wn)&&(s.stencilFunc($e,on,wn),j=$e,Z=on,de=wn)},setOp:function($e,on,wn){(he!==$e||Le!==on||pt!==wn)&&(s.stencilOp($e,on,wn),he=$e,Le=on,pt=wn)},setLocked:function($e){O=$e},setClear:function($e){It!==$e&&(s.clearStencil($e),It=$e)},reset:function(){O=!1,ce=null,j=null,Z=null,de=null,he=null,Le=null,pt=null,It=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,b=null,M=null,w=null,A=new be(0,0,0),T=0,v=!1,S=null,E=null,k=null,D=null,L=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=$>=2);let ie=null,J={},oe=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),Oe=new Xe().fromArray(oe),N=new Xe().fromArray(fe);function q(O,ce,j,Z){let de=new Uint8Array(4),he=s.createTexture();s.bindTexture(O,he),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<j;Le++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ce+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}let Q={};Q[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(us),Ve(!1),Ge(Xh),te(s.CULL_FACE),z(ii);function te(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function _e(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ie(O,ce){return u[O]!==ce?(s.bindFramebuffer(O,ce),u[O]=ce,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Fe(O,ce){let j=f,Z=!1;if(O){j=d.get(ce),j===void 0&&(j=[],d.set(ce,j));let de=O.textures;if(j.length!==de.length||j[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Le=de.length;he<Le;he++)j[he]=s.COLOR_ATTACHMENT0+he;j.length=de.length,Z=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Z=!0);Z&&s.drawBuffers(j)}function dt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let qe={[xn]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[Pf]:s.FUNC_REVERSE_SUBTRACT};qe[If]=s.MIN,qe[Lf]=s.MAX;let gt={[kf]:s.ZERO,[ki]:s.ONE,[Df]:s.SRC_COLOR,[ac]:s.SRC_ALPHA,[zf]:s.SRC_ALPHA_SATURATE,[Ff]:s.DST_COLOR,[Uf]:s.DST_ALPHA,[Nf]:s.ONE_MINUS_SRC_COLOR,[ir]:s.ONE_MINUS_SRC_ALPHA,[Bf]:s.ONE_MINUS_DST_COLOR,[Of]:s.ONE_MINUS_DST_ALPHA,[Hf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Gf]:s.CONSTANT_ALPHA,[Wf]:s.ONE_MINUS_CONSTANT_ALPHA};function z(O,ce,j,Z,de,he,Le,pt,It,$e){if(O===ii){_===!0&&(_e(s.BLEND),_=!1);return}if(_===!1&&(te(s.BLEND),_=!0),O!==Sr){if(O!==m||$e!==v){if((p!==xn||b!==xn)&&(s.blendEquation(s.FUNC_ADD),p=xn,b=xn),$e)switch(O){case si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFunc(s.ONE,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,x=null,M=null,w=null,A.set(0,0,0),T=0,m=O,v=$e}return}de=de||ce,he=he||j,Le=Le||Z,(ce!==p||de!==b)&&(s.blendEquationSeparate(qe[ce],qe[de]),p=ce,b=de),(j!==y||Z!==x||he!==M||Le!==w)&&(s.blendFuncSeparate(gt[j],gt[Z],gt[he],gt[Le]),y=j,x=Z,M=he,w=Le),(pt.equals(A)===!1||It!==T)&&(s.blendColor(pt.r,pt.g,pt.b,It),A.copy(pt),T=It),m=O,v=!1}function Jt(O,ce){O.side===yt?_e(s.CULL_FACE):te(s.CULL_FACE);let j=O.side===vt;ce&&(j=!j),Ve(j),O.blending===si&&O.transparent===!1?z(ii):z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Z=O.stencilWrite;o.setTest(Z),Z&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function Ge(O){O!==Af?(te(s.CULL_FACE),O!==E&&(O===Xh?s.cullFace(s.BACK):O===Rf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),E=O}function Te(O){O!==k&&(U&&s.lineWidth(O),k=O)}function ct(O,ce,j){O?(te(s.POLYGON_OFFSET_FILL),(D!==ce||L!==j)&&(s.polygonOffset(ce,j),D=ce,L=j)):_e(s.POLYGON_OFFSET_FILL)}function Ee(O){O?te(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function I(O){O===void 0&&(O=s.TEXTURE0+H-1),ie!==O&&(s.activeTexture(O),ie=O)}function R(O,ce,j){j===void 0&&(ie===null?j=s.TEXTURE0+H-1:j=ie);let Z=J[j];Z===void 0&&(Z={type:void 0,texture:void 0},J[j]=Z),(Z.type!==O||Z.texture!==ce)&&(ie!==j&&(s.activeTexture(j),ie=j),s.bindTexture(O,ce||Q[O]),Z.type=O,Z.texture=ce)}function V(){let O=J[ie];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function je(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(O){Oe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Oe.copy(O))}function ge(O){N.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),N.copy(O))}function We(O,ce){let j=l.get(ce);j===void 0&&(j=new WeakMap,l.set(ce,j));let Z=j.get(O);Z===void 0&&(Z=s.getUniformBlockIndex(ce,O.name),j.set(O,Z))}function Ne(O,ce){let Z=l.get(ce).get(O);c.get(ce)!==Z&&(s.uniformBlockBinding(ce,Z,O.__bindingPointIndex),c.set(ce,Z))}function st(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,J={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,b=null,M=null,w=null,A=new be(0,0,0),T=0,v=!1,S=null,E=null,k=null,D=null,L=null,Oe.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:_e,bindFramebuffer:Ie,drawBuffers:Fe,useProgram:dt,setBlending:z,setMaterial:Jt,setFlipSided:Ve,setCullFace:Ge,setLineWidth:Te,setPolygonOffset:ct,setScissorTest:Ee,activeTexture:I,bindTexture:R,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:me,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Ne,texStorage2D:je,texStorage3D:se,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Re,viewport:ge,reset:st}}function Wu(s,e,t,n){let i=p0(n);switch(t){case wd:return s*e;case Ed:return s*e;case Td:return s*e*2;case Ll:return s*e/i.components*i.byteLength;case kl:return s*e/i.components*i.byteLength;case Ad:return s*e*2/i.components*i.byteLength;case Dl:return s*e*2/i.components*i.byteLength;case Sd:return s*e*3/i.components*i.byteLength;case tn:return s*e*4/i.components*i.byteLength;case Nl:return s*e*4/i.components*i.byteLength;case _a:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:case xc:return Math.max(s,16)*Math.max(e,8)/4;case gc:case bc:return Math.max(s,8)*Math.max(e,8)/2;case yc:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case va:case Oc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rd:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zc:case Hc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p0(s){switch(s){case Nn:case yd:return{byteLength:1,components:1};case rr:case vd:case Di:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case Ti:case Cl:case fn:return{byteLength:4,components:1};case Md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function m0(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):ar("canvas")}function _(I,R,V){let K=1,ee=Ee(I);if((ee.width>V||ee.height>V)&&(K=V/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(K*ee.width),Me=Math.floor(K*ee.height);u===void 0&&(u=g(Y,Me));let le=R?g(Y,Me):u;return le.width=Y,le.height=Me,le.getContext("2d").drawImage(I,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Me+")."),le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,R,V,K,ee=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=R;if(R===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8)),R===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),R===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8)),R===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),R===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),R===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),R===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),R===s.RGBA){let Me=ee?ro:ze.getTransfer(K);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=Me===et?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(I,R){let V;return I?R===null||R===Ti||R===ps?V=s.DEPTH24_STENCIL8:R===fn?V=s.DEPTH32F_STENCIL8:R===rr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ti||R===ps?V=s.DEPTH_COMPONENT24:R===fn?V=s.DEPTH_COMPONENT32F:R===rr&&(V=s.DEPTH_COMPONENT16),V}function M(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dt&&I.minFilter!==Vt?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function w(I){let R=I.target;R.removeEventListener("dispose",w),T(R),R.isVideoTexture&&h.delete(R)}function A(I){let R=I.target;R.removeEventListener("dispose",A),S(R)}function T(I){let R=n.get(I);if(R.__webglInit===void 0)return;let V=I.source,K=d.get(V);if(K){let ee=K[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(I),Object.keys(K).length===0&&d.delete(V)}n.remove(I)}function v(I){let R=n.get(I);s.deleteTexture(R.__webglTexture);let V=I.source,K=d.get(V);delete K[R.__cacheKey],a.memory.textures--}function S(I){let R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(R.__webglFramebuffer[K]))for(let ee=0;ee<R.__webglFramebuffer[K].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[K][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[K]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[K])}else{if(Array.isArray(R.__webglFramebuffer))for(let K=0;K<R.__webglFramebuffer.length;K++)s.deleteFramebuffer(R.__webglFramebuffer[K]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let K=0;K<R.__webglColorRenderbuffer.length;K++)R.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[K]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=I.textures;for(let K=0,ee=V.length;K<ee;K++){let Y=n.get(V[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(I)}let E=0;function k(){E=0}function D(){let I=E;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),E+=1,I}function L(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function H(I,R){let V=n.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(V,I,R);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+R)}function U(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){N(V,I,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+R)}function $(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){N(V,I,R);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+R)}function G(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){q(V,I,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+R)}let ie={[Ei]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[sr]:s.MIRRORED_REPEAT},J={[Dt]:s.NEAREST,[Rl]:s.NEAREST_MIPMAP_NEAREST,[rs]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[Zs]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},oe={[sp]:s.NEVER,[hp]:s.ALWAYS,[rp]:s.LESS,[Id]:s.LEQUAL,[ap]:s.EQUAL,[lp]:s.GEQUAL,[op]:s.GREATER,[cp]:s.NOTEQUAL};function fe(I,R){if(R.type===fn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Vt||R.magFilter===Zs||R.magFilter===rs||R.magFilter===yn||R.minFilter===Vt||R.minFilter===Zs||R.minFilter===rs||R.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ie[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ie[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ie[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,J[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Dt||R.minFilter!==rs&&R.minFilter!==yn||R.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(I,R){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",w));let K=R.source,ee=d.get(K);ee===void 0&&(ee={},d.set(K,ee));let Y=L(R);if(Y!==I.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[Y].usedTimes++;let Me=ee[I.__cacheKey];Me!==void 0&&(ee[I.__cacheKey].usedTimes--,Me.usedTimes===0&&v(R)),I.__cacheKey=Y,I.__webglTexture=ee[Y].texture}return V}function N(I,R,V){let K=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(K=s.TEXTURE_3D);let ee=Oe(I,R),Y=R.source;t.bindTexture(K,I.__webglTexture,s.TEXTURE0+V);let Me=n.get(Y);if(Y.version!==Me.__version||ee===!0){t.activeTexture(s.TEXTURE0+V);let le=ze.getPrimaries(ze.workingColorSpace),pe=R.colorSpace===ei?null:ze.getPrimaries(R.colorSpace),je=R.colorSpace===ei||le===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let se=_(R.image,!1,i.maxTextureSize);se=ct(R,se);let me=r.convert(R.format,R.colorSpace),Ae=r.convert(R.type),Re=x(R.internalFormat,me,Ae,R.colorSpace,R.isVideoTexture);fe(K,R);let ge,We=R.mipmaps,Ne=R.isVideoTexture!==!0,st=Me.__version===void 0||ee===!0,O=Y.dataReady,ce=M(R,se);if(R.isDepthTexture)Re=b(R.format===ms,R.type),st&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,me,Ae,null));else if(R.isDataTexture)if(We.length>0){Ne&&st&&t.texStorage2D(s.TEXTURE_2D,ce,Re,We[0].width,We[0].height);for(let j=0,Z=We.length;j<Z;j++)ge=We[j],Ne?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,me,Ae,ge.data);R.generateMipmaps=!1}else Ne?(st&&t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,me,Ae,se.data)):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,me,Ae,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ne&&st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,We[0].width,We[0].height,se.depth);for(let j=0,Z=We.length;j<Z;j++)if(ge=We[j],R.format!==tn)if(me!==null)if(Ne){if(O)if(R.layerUpdates.size>0){let de=Wu(ge.width,ge.height,R.format,R.type);for(let he of R.layerUpdates){let Le=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,he,ge.width,ge.height,1,me,Le)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,se.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Re,ge.width,ge.height,se.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,se.depth,me,Ae,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Re,ge.width,ge.height,se.depth,0,me,Ae,ge.data)}else{Ne&&st&&t.texStorage2D(s.TEXTURE_2D,ce,Re,We[0].width,We[0].height);for(let j=0,Z=We.length;j<Z;j++)ge=We[j],R.format!==tn?me!==null?Ne?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(s.TEXTURE_2D,j,Re,ge.width,ge.height,0,me,Ae,ge.data)}else if(R.isDataArrayTexture)if(Ne){if(st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Re,se.width,se.height,se.depth),O)if(R.layerUpdates.size>0){let j=Wu(se.width,se.height,R.format,R.type);for(let Z of R.layerUpdates){let de=se.data.subarray(Z*j/se.data.BYTES_PER_ELEMENT,(Z+1)*j/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,me,Ae,de)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Ae,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,me,Ae,se.data);else if(R.isData3DTexture)Ne?(st&&t.texStorage3D(s.TEXTURE_3D,ce,Re,se.width,se.height,se.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Ae,se.data)):t.texImage3D(s.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,me,Ae,se.data);else if(R.isFramebufferTexture){if(st)if(Ne)t.texStorage2D(s.TEXTURE_2D,ce,Re,se.width,se.height);else{let j=se.width,Z=se.height;for(let de=0;de<ce;de++)t.texImage2D(s.TEXTURE_2D,de,Re,j,Z,0,me,Ae,null),j>>=1,Z>>=1}}else if(We.length>0){if(Ne&&st){let j=Ee(We[0]);t.texStorage2D(s.TEXTURE_2D,ce,Re,j.width,j.height)}for(let j=0,Z=We.length;j<Z;j++)ge=We[j],Ne?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,me,Ae,ge):t.texImage2D(s.TEXTURE_2D,j,Re,me,Ae,ge);R.generateMipmaps=!1}else if(Ne){if(st){let j=Ee(se);t.texStorage2D(s.TEXTURE_2D,ce,Re,j.width,j.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ae,se)}else t.texImage2D(s.TEXTURE_2D,0,Re,me,Ae,se);m(R)&&p(K),Me.__version=Y.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function q(I,R,V){if(R.image.length!==6)return;let K=Oe(I,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let Y=n.get(ee);if(ee.version!==Y.__version||K===!0){t.activeTexture(s.TEXTURE0+V);let Me=ze.getPrimaries(ze.workingColorSpace),le=R.colorSpace===ei?null:ze.getPrimaries(R.colorSpace),pe=R.colorSpace===ei||Me===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let je=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!je&&!se?me[Z]=_(R.image[Z],!0,i.maxCubemapSize):me[Z]=se?R.image[Z].image:R.image[Z],me[Z]=ct(R,me[Z]);let Ae=me[0],Re=r.convert(R.format,R.colorSpace),ge=r.convert(R.type),We=x(R.internalFormat,Re,ge,R.colorSpace),Ne=R.isVideoTexture!==!0,st=Y.__version===void 0||K===!0,O=ee.dataReady,ce=M(R,Ae);fe(s.TEXTURE_CUBE_MAP,R);let j;if(je){Ne&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,We,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){j=me[Z].mipmaps;for(let de=0;de<j.length;de++){let he=j[de];R.format!==tn?Re!==null?Ne?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Re,ge,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,We,he.width,he.height,0,Re,ge,he.data)}}}else{if(j=R.mipmaps,Ne&&st){j.length>0&&ce++;let Z=Ee(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){Ne?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,Re,ge,me[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,me[Z].width,me[Z].height,0,Re,ge,me[Z].data);for(let de=0;de<j.length;de++){let Le=j[de].image[Z].image;Ne?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Le.width,Le.height,Re,ge,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,We,Le.width,Le.height,0,Re,ge,Le.data)}}else{Ne?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,ge,me[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Re,ge,me[Z]);for(let de=0;de<j.length;de++){let he=j[de];Ne?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Re,ge,he.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,We,Re,ge,he.image[Z])}}}m(R)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Q(I,R,V,K,ee,Y){let Me=r.convert(V.format,V.colorSpace),le=r.convert(V.type),pe=x(V.internalFormat,Me,le,V.colorSpace),je=n.get(R),se=n.get(V);if(se.__renderTarget=R,!je.__hasExternalTextures){let me=Math.max(1,R.width>>Y),Ae=Math.max(1,R.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,pe,me,Ae,R.depth,0,Me,le,null):t.texImage2D(ee,Y,pe,me,Ae,0,Me,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Ge(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ee,se.__webglTexture,0,Ve(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ee,se.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(I,R,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){let K=R.depthTexture,ee=K&&K.isDepthTexture?K.type:null,Y=b(R.stencilBuffer,ee),Me=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=Ve(R);Ge(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Y,R.width,R.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Y,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Y,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,I)}else{let K=R.textures;for(let ee=0;ee<K.length;ee++){let Y=K[ee],Me=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),pe=x(Y.internalFormat,Me,le,Y.colorSpace),je=Ve(R);V&&Ge(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,je,pe,R.width,R.height):Ge(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(R.depthTexture);K.__renderTarget=R,(!K.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let ee=K.__webglTexture,Y=Ve(R);if(R.depthTexture.format===cs)Ge(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(R.depthTexture.format===ms)Ge(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(I){let R=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),K){let ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=K}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");_e(R.__webglFramebuffer,I)}else if(V){R.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[K]),R.__webglDepthbuffer[K]===void 0)R.__webglDepthbuffer[K]=s.createRenderbuffer(),te(R.__webglDepthbuffer[K],I,!1);else{let ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),te(R.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(I,R,V){let K=n.get(I);R!==void 0&&Q(K.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ie(I)}function dt(I){let R=I.texture,V=n.get(I),K=n.get(R);I.addEventListener("dispose",A);let ee=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=R.version,a.memory.textures++),Y){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let pe=0;pe<R.mipmaps.length;pe++)V.__webglFramebuffer[le][pe]=s.createFramebuffer()}else V.__webglFramebuffer[le]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)V.__webglFramebuffer[le]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Me)for(let le=0,pe=ee.length;le<pe;le++){let je=n.get(ee[le]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Ge(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let pe=ee[le];V.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[le]);let je=r.convert(pe.format,pe.colorSpace),se=r.convert(pe.type),me=x(pe.internalFormat,je,se,pe.colorSpace,I.isXRRenderTarget===!0),Ae=Ve(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,me,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,V.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),te(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),fe(s.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q(V.__webglFramebuffer[le][pe],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else Q(V.__webglFramebuffer[le],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let le=0,pe=ee.length;le<pe;le++){let je=ee[le],se=n.get(je);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),fe(s.TEXTURE_2D,je),Q(V.__webglFramebuffer,I,je,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,0),m(je)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),fe(le,R),R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Q(V.__webglFramebuffer[pe],I,R,s.COLOR_ATTACHMENT0,le,pe);else Q(V.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,le,0);m(R)&&p(le),t.unbindTexture()}I.depthBuffer&&Ie(I)}function qe(I){let R=I.textures;for(let V=0,K=R.length;V<K;V++){let ee=R[V];if(m(ee)){let Y=y(I),Me=n.get(ee).__webglTexture;t.bindTexture(Y,Me),p(Y),t.unbindTexture()}}}let gt=[],z=[];function Jt(I){if(I.samples>0){if(Ge(I)===!1){let R=I.textures,V=I.width,K=I.height,ee=s.COLOR_BUFFER_BIT,Y=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(I),le=R.length>1;if(le)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let je=n.get(R[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,je,0)}s.blitFramebuffer(0,0,V,K,0,0,V,K,ee,s.NEAREST),c===!0&&(gt.length=0,z.length=0,gt.push(s.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(gt.push(Y),z.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let je=n.get(R[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ve(I){return Math.min(i.maxSamples,I.samples)}function Ge(I){let R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Te(I){let R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function ct(I,R){let V=I.colorSpace,K=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Nt&&V!==ei&&(ze.getTransfer(V)===et?(K!==tn||ee!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Fe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ge}function g0(s,e){function t(n,i=ei){let r,a=ze.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return s.BYTE;if(n===vd)return s.SHORT;if(n===rr)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===wd)return s.ALPHA;if(n===Sd)return s.RGB;if(n===tn)return s.RGBA;if(n===Ed)return s.LUMINANCE;if(n===Td)return s.LUMINANCE_ALPHA;if(n===cs)return s.DEPTH_COMPONENT;if(n===ms)return s.DEPTH_STENCIL;if(n===Ll)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===Ad)return s.RG;if(n===Dl)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===_a||n===ba||n===xa||n===ya)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===_c||n===bc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===vc||n===Mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===vc)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===kc||n===Dc||n===Nc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===Oc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rd||n===Bc||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var nl=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x0=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Rt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:b0,fragmentShader:x0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new il,m=t.getContextAttributes(),p=null,y=null,x=[],b=[],M=new ne,w=null,A=new _t;A.viewport=new Xe;let T=new _t;T.viewport=new Xe;let v=[A,T],S=new nl,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=x[N];return q===void 0&&(q=new Qs,x[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=x[N];return q===void 0&&(q=new Qs,x[N]=q),q.getGripSpace()},this.getHand=function(N){let q=x[N];return q===void 0&&(q=new Qs,x[N]=q),q.getHandSpace()};function D(N){let q=b.indexOf(N.inputSource);if(q===-1)return;let Q=x[q];Q!==void 0&&(Q.update(N.inputSource,N.frame,l||a),Q.dispatchEvent({type:N.type,data:N.inputSource}))}function L(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",H);for(let N=0;N<x.length;N++){let q=b[N];q!==null&&(b[N]=null,x[N].disconnect(q))}E=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",L),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,Q=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?ms:cs,Q=m.stencil?ps:Ti);let _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:tn,type:Nn,depthTexture:new Pa(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(N){for(let q=0;q<N.removed.length;q++){let Q=N.removed[q],te=b.indexOf(Q);te>=0&&(b[te]=null,x[te].disconnect(Q))}for(let q=0;q<N.added.length;q++){let Q=N.added[q],te=b.indexOf(Q);if(te===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=b.length){b.push(Q),te=Ie;break}else if(b[Ie]===null){b[Ie]=Q,te=Ie;break}if(te===-1)break}let _e=x[te];_e&&_e.connect(Q)}}let U=new P,$=new P;function G(N,q,Q){U.setFromMatrixPosition(q.matrixWorld),$.setFromMatrixPosition(Q.matrixWorld);let te=U.distanceTo($),_e=q.projectionMatrix.elements,Ie=Q.projectionMatrix.elements,Fe=_e[14]/(_e[10]-1),dt=_e[14]/(_e[10]+1),qe=(_e[9]+1)/_e[5],gt=(_e[9]-1)/_e[5],z=(_e[8]-1)/_e[0],Jt=(Ie[8]+1)/Ie[0],Ve=Fe*z,Ge=Fe*Jt,Te=te/(-z+Jt),ct=Te*-z;if(q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ct),N.translateZ(Te),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),_e[10]===-1)N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ee=Fe+Te,I=dt+Te,R=Ve-ct,V=Ge+(te-ct),K=qe*dt/I*Ee,ee=gt*dt/I*Ee;N.projectionMatrix.makePerspective(R,V,K,ee,Ee,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ie(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let q=N.near,Q=N.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),S.near=T.near=A.near=q,S.far=T.far=A.far=Q,(E!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,k=S.far),A.layers.mask=N.layers.mask|2,T.layers.mask=N.layers.mask|4,S.layers.mask=A.layers.mask|T.layers.mask;let te=N.parent,_e=S.cameras;ie(S,te);for(let Ie=0;Ie<_e.length;Ie++)ie(_e[Ie],te);_e.length===2?G(S,A,T):S.projectionMatrix.copy(A.projectionMatrix),J(N,S,te)};function J(N,q,Q){Q===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(Q.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=bs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let oe=null;function fe(N,q){if(h=q.getViewerPose(l||a),g=q,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let te=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,te=!0);for(let Ie=0;Ie<Q.length;Ie++){let Fe=Q[Ie],dt=null;if(f!==null)dt=f.getViewport(Fe);else{let gt=u.getViewSubImage(d,Fe);dt=gt.viewport,Ie===0&&(e.setRenderTargetTextures(y,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(y))}let qe=v[Ie];qe===void 0&&(qe=new _t,qe.layers.enable(Ie),qe.viewport=new Xe,v[Ie]=qe),qe.matrix.fromArray(Fe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Fe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(dt.x,dt.y,dt.width,dt.height),Ie===0&&(S.matrix.copy(qe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),te===!0&&S.cameras.push(qe)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Ie=u.getDepthInformation(Q[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,i.renderState)}}for(let Q=0;Q<x.length;Q++){let te=b[Q],_e=x[Q];te!==null&&_e!==void 0&&_e.update(te,q,l||a)}oe&&oe(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Oe=new Nd;Oe.setAnimationLoop(fe),this.setAnimationLoop=function(N){oe=N},this.dispose=function(){}}},Mi=new Mn,y0=new Se;function v0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,b=y.envMapRotation;x&&(m.envMap.value=x,Mi.copy(b),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function M0(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let b=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],b=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,A=b.length;w<A;w++){let T=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,S=T.length;v<S;v++){let E=T[v];if(f(E,w,v,M)===!0){let k=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],L=0;for(let H=0;H<D.length;H++){let U=D[H],$=_(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,k+L,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,b,M){let w=y.value,A=x+"_"+b;if(M[A]===void 0)return typeof w=="number"||typeof w=="boolean"?M[A]=w:M[A]=w.clone(),!0;{let T=M[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){let x=y.uniforms,b=0,M=16;for(let A=0,T=x.length;A<T;A++){let v=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,E=v.length;S<E;S++){let k=v[S],D=Array.isArray(k.value)?k.value:[k.value];for(let L=0,H=D.length;L<H;L++){let U=D[L],$=_(U),G=b%M,ie=G%$.boundary,J=G+ie;b+=ie,J!==0&&M-J<$.storage&&(b+=M-J),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=$.storage}}}let w=b%M;return w>0&&(b+=M-w),y.__size=b,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ia=class{constructor(e={}){let{canvas:t=Ap(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nt,this.toneMapping=ri,this.toneMappingExposure=1;let b=this,M=!1,w=0,A=0,T=null,v=-1,S=null,E=new Xe,k=new Xe,D=null,L=new be(0),H=0,U=t.width,$=t.height,G=1,ie=null,J=null,oe=new Xe(0,0,U,$),fe=new Xe(0,0,U,$),Oe=!1,N=new cr,q=!1,Q=!1,te=new Se,_e=new Se,Ie=new P,Fe=new Xe,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function gt(){return T===null?G:1}let z=n;function Jt(C,F){return t.getContext(C,F)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${El}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),z===null){let F="webgl2";if(z=Jt(F,C),z===null)throw Jt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ve,Ge,Te,ct,Ee,I,R,V,K,ee,Y,Me,le,pe,je,se,me,Ae,Re,ge,We,Ne,st,O;function ce(){Ve=new F_(z),Ve.init(),Ne=new g0(z,Ve),Ge=new L_(z,Ve,e,Ne),Te=new f0(z,Ve),Ge.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),ct=new H_(z),Ee=new e0,I=new m0(z,Ve,Te,Ee,Ge,Ne,ct),R=new D_(b),V=new O_(b),K=new Yp(z),st=new P_(z,K),ee=new B_(z,K,ct,st),Y=new G_(z,ee,K,ct),Re=new V_(z,Ge,I),se=new k_(Ee),Me=new Qb(b,R,V,Ve,Ge,st,se),le=new v0(b,Ee),pe=new n0,je=new c0(Ve),Ae=new C_(b,R,V,Te,Y,f,c),me=new u0(b,Y,Ge),O=new M0(z,ct,Ge,Te),ge=new I_(z,Ve,ct),We=new z_(z,Ve,ct),ct.programs=Me.programs,b.capabilities=Ge,b.extensions=Ve,b.properties=Ee,b.renderLists=pe,b.shadowMap=me,b.state=Te,b.info=ct}ce();let j=new sl(b,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(U,$,!1))},this.getSize=function(C){return C.set(U,$)},this.setSize=function(C,F,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,$=F,t.width=Math.floor(C*G),t.height=Math.floor(F*G),W===!0&&(t.style.width=C+"px",t.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(U*G,$*G).floor()},this.setDrawingBufferSize=function(C,F,W){U=C,$=F,G=W,t.width=Math.floor(C*W),t.height=Math.floor(F*W),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,F,W,X){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,F,W,X),Te.viewport(E.copy(oe).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,F,W,X){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,F,W,X),Te.scissor(k.copy(fe).multiplyScalar(G).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(C){Te.setScissorTest(Oe=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(C=!0,F=!0,W=!0){let X=0;if(C){let B=!1;if(T!==null){let re=T.texture.format;B=re===Nl||re===Dl||re===kl}if(B){let re=T.texture.type,ue=re===Nn||re===Ti||re===rr||re===ps||re===Pl||re===Il,xe=Ae.getClearColor(),ye=Ae.getClearAlpha(),Ce=xe.r,ke=xe.g,ve=xe.b;ue?(g[0]=Ce,g[1]=ke,g[2]=ve,g[3]=ye,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Ce,_[1]=ke,_[2]=ve,_[3]=ye,z.clearBufferiv(z.COLOR,0,_))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),je.dispose(),Ee.dispose(),R.dispose(),V.dispose(),Y.dispose(),st.dispose(),O.dispose(),Me.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ch),j.removeEventListener("sessionend",Ph),ui.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=ct.autoReset,F=me.enabled,W=me.autoUpdate,X=me.needsUpdate,B=me.type;ce(),ct.autoReset=C,me.enabled=F,me.autoUpdate=W,me.needsUpdate=X,me.type=B}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Le(C){let F=C.target;F.removeEventListener("dispose",Le),pt(F)}function pt(C){It(C),Ee.remove(C)}function It(C){let F=Ee.get(C).programs;F!==void 0&&(F.forEach(function(W){Me.releaseProgram(W)}),C.isShaderMaterial&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,W,X,B,re){F===null&&(F=dt);let ue=B.isMesh&&B.matrixWorld.determinant()<0,xe=gf(C,F,W,X,B);Te.setMaterial(X,ue);let ye=W.index,Ce=1;if(X.wireframe===!0){if(ye=ee.getWireframeAttribute(W),ye===void 0)return;Ce=2}let ke=W.drawRange,ve=W.attributes.position,Ye=ke.start*Ce,rt=(ke.start+ke.count)*Ce;re!==null&&(Ye=Math.max(Ye,re.start*Ce),rt=Math.min(rt,(re.start+re.count)*Ce)),ye!==null?(Ye=Math.max(Ye,0),rt=Math.min(rt,ye.count)):ve!=null&&(Ye=Math.max(Ye,0),rt=Math.min(rt,ve.count));let lt=rt-Ye;if(lt<0||lt===1/0)return;st.setup(B,X,xe,W,ye);let Ht,Ke=ge;if(ye!==null&&(Ht=K.get(ye),Ke=We,Ke.setIndex(Ht)),B.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*gt()),Ke.setMode(z.LINES)):Ke.setMode(z.TRIANGLES);else if(B.isLine){let we=X.linewidth;we===void 0&&(we=1),Te.setLineWidth(we*gt()),B.isLineSegments?Ke.setMode(z.LINES):B.isLineLoop?Ke.setMode(z.LINE_LOOP):Ke.setMode(z.LINE_STRIP)}else B.isPoints?Ke.setMode(z.POINTS):B.isSprite&&Ke.setMode(z.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ke.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Ke.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let we=B._multiDrawStarts,Sn=B._multiDrawCounts,Ze=B._multiDrawCount,cn=ye?K.get(ye).bytesPerElement:1,Oi=Ee.get(X).currentProgram.getUniforms();for(let jt=0;jt<Ze;jt++)Oi.setValue(z,"_gl_DrawID",jt),Ke.render(we[jt]/cn,Sn[jt])}else if(B.isInstancedMesh)Ke.renderInstances(Ye,lt,B.count);else if(W.isInstancedBufferGeometry){let we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Sn=Math.min(W.instanceCount,we);Ke.renderInstances(Ye,lt,Sn)}else Ke.render(Ye,lt)};function $e(C,F,W){C.transparent===!0&&C.side===yt&&C.forceSinglePass===!1?(C.side=vt,C.needsUpdate=!0,Lr(C,F,W),C.side=vn,C.needsUpdate=!0,Lr(C,F,W),C.side=yt):Lr(C,F,W)}this.compile=function(C,F,W=null){W===null&&(W=C),p=je.get(W),p.init(F),x.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==W&&C.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let re=B.material;if(re)if(Array.isArray(re))for(let ue=0;ue<re.length;ue++){let xe=re[ue];$e(xe,W,B),X.add(xe)}else $e(re,W,B),X.add(re)}),x.pop(),p=null,X},this.compileAsync=function(C,F,W=null){let X=this.compile(C,F,W);return new Promise(B=>{function re(){if(X.forEach(function(ue){Ee.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){B(C);return}setTimeout(re,10)}Ve.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let on=null;function wn(C){on&&on(C)}function Ch(){ui.stop()}function Ph(){ui.start()}let ui=new Nd;ui.setAnimationLoop(wn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(C){on=C,j.setAnimationLoop(C),C===null?ui.stop():ui.start()},j.addEventListener("sessionstart",Ch),j.addEventListener("sessionend",Ph),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,F,T),p=je.get(C,x.length),p.init(F),x.push(p),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),N.setFromProjectionMatrix(_e),Q=this.localClippingEnabled,q=se.init(this.clippingPlanes,Q),m=pe.get(C,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){let re=b.xr.getDepthSensingMesh();re!==null&&yo(re,F,-1/0,b.sortObjects)}yo(C,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ie,J),qe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,qe&&Ae.addToRenderList(m,C),this.info.render.frame++,q===!0&&se.beginShadows();let W=p.state.shadowsArray;me.render(W,C,F),q===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let re=F.cameras;if(B.length>0)for(let ue=0,xe=re.length;ue<xe;ue++){let ye=re[ue];Lh(X,B,C,ye)}qe&&Ae.render(C);for(let ue=0,xe=re.length;ue<xe;ue++){let ye=re[ue];Ih(m,C,ye,ye.viewport)}}else B.length>0&&Lh(X,B,C,F),qe&&Ae.render(C),Ih(m,C,F);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(b,C,F),st.resetDefaultState(),v=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function yo(C,F,W,X){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||N.intersectsSprite(C)){X&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let ue=Y.update(C),xe=C.material;xe.visible&&m.push(C,ue,xe,W,Fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||N.intersectsObject(C))){let ue=Y.update(C),xe=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Fe.copy(ue.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(xe)){let ye=ue.groups;for(let Ce=0,ke=ye.length;Ce<ke;Ce++){let ve=ye[Ce],Ye=xe[ve.materialIndex];Ye&&Ye.visible&&m.push(C,ue,Ye,W,Fe.z,ve)}}else xe.visible&&m.push(C,ue,xe,W,Fe.z,null)}}let re=C.children;for(let ue=0,xe=re.length;ue<xe;ue++)yo(re[ue],F,W,X)}function Ih(C,F,W,X){let B=C.opaque,re=C.transmissive,ue=C.transparent;p.setupLightsView(W),q===!0&&se.setGlobalState(b.clippingPlanes,W),X&&Te.viewport(E.copy(X)),B.length>0&&Ir(B,F,W),re.length>0&&Ir(re,F,W),ue.length>0&&Ir(ue,F,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Lh(C,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new pn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Di:Nn,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let re=p.state.transmissionRenderTarget[X.id],ue=X.viewport||E;re.setSize(ue.z,ue.w);let xe=b.getRenderTarget();b.setRenderTarget(re),b.getClearColor(L),H=b.getClearAlpha(),H<1&&b.setClearColor(16777215,.5),b.clear(),qe&&Ae.render(W);let ye=b.toneMapping;b.toneMapping=ri;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),q===!0&&se.setGlobalState(b.clippingPlanes,X),Ir(C,W,X),I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ve=0,Ye=F.length;ve<Ye;ve++){let rt=F[ve],lt=rt.object,Ht=rt.geometry,Ke=rt.material,we=rt.group;if(Ke.side===yt&&lt.layers.test(X.layers)){let Sn=Ke.side;Ke.side=vt,Ke.needsUpdate=!0,kh(lt,W,X,Ht,Ke,we),Ke.side=Sn,Ke.needsUpdate=!0,ke=!0}}ke===!0&&(I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re))}b.setRenderTarget(xe),b.setClearColor(L,H),Ce!==void 0&&(X.viewport=Ce),b.toneMapping=ye}function Ir(C,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,re=C.length;B<re;B++){let ue=C[B],xe=ue.object,ye=ue.geometry,Ce=X===null?ue.material:X,ke=ue.group;xe.layers.test(W.layers)&&kh(xe,F,W,ye,Ce,ke)}}function kh(C,F,W,X,B,re){C.onBeforeRender(b,F,W,X,B,re),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(b,F,W,X,C,re),B.transparent===!0&&B.side===yt&&B.forceSinglePass===!1?(B.side=vt,B.needsUpdate=!0,b.renderBufferDirect(W,F,X,B,C,re),B.side=vn,B.needsUpdate=!0,b.renderBufferDirect(W,F,X,B,C,re),B.side=yt):b.renderBufferDirect(W,F,X,B,C,re),C.onAfterRender(b,F,W,X,B,re)}function Lr(C,F,W){F.isScene!==!0&&(F=dt);let X=Ee.get(C),B=p.state.lights,re=p.state.shadowsArray,ue=B.state.version,xe=Me.getParameters(C,B.state,re,F,W),ye=Me.getProgramCacheKey(xe),Ce=X.programs;X.environment=C.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(C.isMeshStandardMaterial?V:R).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",Le),Ce=new Map,X.programs=Ce);let ke=Ce.get(ye);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===ue)return Nh(C,xe),ke}else xe.uniforms=Me.getUniforms(C),C.onBeforeCompile(xe,b),ke=Me.acquireProgram(xe,ye),Ce.set(ye,ke),X.uniforms=xe.uniforms;let ve=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ve.clippingPlanes=se.uniform),Nh(C,xe),X.needsLights=bf(C),X.lightsStateVersion=ue,X.needsLights&&(ve.ambientLightColor.value=B.state.ambient,ve.lightProbe.value=B.state.probe,ve.directionalLights.value=B.state.directional,ve.directionalLightShadows.value=B.state.directionalShadow,ve.spotLights.value=B.state.spot,ve.spotLightShadows.value=B.state.spotShadow,ve.rectAreaLights.value=B.state.rectArea,ve.ltc_1.value=B.state.rectAreaLTC1,ve.ltc_2.value=B.state.rectAreaLTC2,ve.pointLights.value=B.state.point,ve.pointLightShadows.value=B.state.pointShadow,ve.hemisphereLights.value=B.state.hemi,ve.directionalShadowMap.value=B.state.directionalShadowMap,ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ve.spotShadowMap.value=B.state.spotShadowMap,ve.spotLightMatrix.value=B.state.spotLightMatrix,ve.spotLightMap.value=B.state.spotLightMap,ve.pointShadowMap.value=B.state.pointShadowMap,ve.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function Dh(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=hs.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Nh(C,F){let W=Ee.get(C);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function gf(C,F,W,X,B){F.isScene!==!0&&(F=dt),I.resetTextureUnits();let re=F.fog,ue=X.isMeshStandardMaterial?F.environment:null,xe=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Nt,ye=(X.isMeshStandardMaterial?V:R).get(X.envMap||ue),Ce=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ve=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color,lt=ri;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(lt=b.toneMapping);let Ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ke=Ht!==void 0?Ht.length:0,we=Ee.get(X),Sn=p.state.lights;if(q===!0&&(Q===!0||C!==S)){let Qt=C===S&&X.id===v;se.setState(X,C,Qt)}let Ze=!1;X.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Sn.state.version||we.outputColorSpace!==xe||B.isBatchedMesh&&we.batching===!1||!B.isBatchedMesh&&we.batching===!0||B.isBatchedMesh&&we.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&we.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&we.instancing===!1||!B.isInstancedMesh&&we.instancing===!0||B.isSkinnedMesh&&we.skinning===!1||!B.isSkinnedMesh&&we.skinning===!0||B.isInstancedMesh&&we.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&we.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&we.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&we.instancingMorph===!1&&B.morphTexture!==null||we.envMap!==ye||X.fog===!0&&we.fog!==re||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Ce||we.vertexTangents!==ke||we.morphTargets!==ve||we.morphNormals!==Ye||we.morphColors!==rt||we.toneMapping!==lt||we.morphTargetsCount!==Ke)&&(Ze=!0):(Ze=!0,we.__version=X.version);let cn=we.currentProgram;Ze===!0&&(cn=Lr(X,F,B));let Oi=!1,jt=!1,Ds=!1,ht=cn.getUniforms(),_n=we.uniforms;if(Te.useProgram(cn.program)&&(Oi=!0,jt=!0,Ds=!0),X.id!==v&&(v=X.id,jt=!0),Oi||S!==C){Te.buffers.depth.getReversed()?(te.copy(C.projectionMatrix),Cp(te),Pp(te),ht.setValue(z,"projectionMatrix",te)):ht.setValue(z,"projectionMatrix",C.projectionMatrix),ht.setValue(z,"viewMatrix",C.matrixWorldInverse);let Xn=ht.map.cameraPosition;Xn!==void 0&&Xn.setValue(z,Ie.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,jt=!0,Ds=!0)}if(B.isSkinnedMesh){ht.setOptional(z,B,"bindMatrix"),ht.setOptional(z,B,"bindMatrixInverse");let Qt=B.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),ht.setValue(z,"boneTexture",Qt.boneTexture,I))}B.isBatchedMesh&&(ht.setOptional(z,B,"batchingTexture"),ht.setValue(z,"batchingTexture",B._matricesTexture,I),ht.setOptional(z,B,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",B._indirectTexture,I),ht.setOptional(z,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",B._colorsTexture,I));let Ns=W.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Re.update(B,W,cn),(jt||we.receiveShadow!==B.receiveShadow)&&(we.receiveShadow=B.receiveShadow,ht.setValue(z,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_n.envMap.value=ye,_n.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),jt&&(ht.setValue(z,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&_f(_n,Ds),re&&X.fog===!0&&le.refreshFogUniforms(_n,re),le.refreshMaterialUniforms(_n,X,G,$,p.state.transmissionRenderTarget[C.id]),hs.upload(z,Dh(we),_n,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(hs.upload(z,Dh(we),_n,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(z,"center",B.center),ht.setValue(z,"modelViewMatrix",B.modelViewMatrix),ht.setValue(z,"normalMatrix",B.normalMatrix),ht.setValue(z,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Qt=X.uniformsGroups;for(let Xn=0,qn=Qt.length;Xn<qn;Xn++){let Uh=Qt[Xn];O.update(Uh,cn),O.bind(Uh,cn)}}return cn}function _f(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function bf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,F,W){Ee.get(C.texture).__webglTexture=F,Ee.get(C.depthTexture).__webglTexture=W;let X=Ee.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,F){let W=Ee.get(C);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,W=0){T=C,w=F,A=W;let X=!0,B=null,re=!1,ue=!1;if(C){let ye=Ee.get(C);if(ye.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(ye.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(ye.__hasExternalTextures)I.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ve=C.depthTexture;if(ye.__boundDepthTexture!==ve){if(ve!==null&&Ee.has(ve)&&(C.width!==ve.image.width||C.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ce=C.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ue=!0);let ke=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?B=ke[F][W]:B=ke[F],re=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?B=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[W]:B=ke,E.copy(C.viewport),k.copy(C.scissor),D=C.scissorTest}else E.copy(oe).multiplyScalar(G).floor(),k.copy(fe).multiplyScalar(G).floor(),D=Oe;if(Te.bindFramebuffer(z.FRAMEBUFFER,B)&&X&&Te.drawBuffers(C,B),Te.viewport(E),Te.scissor(k),Te.setScissorTest(D),re){let ye=Ee.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,W)}else if(ue){let ye=Ee.get(C.texture),Ce=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,W||0,Ce)}v=-1},this.readRenderTargetPixels=function(C,F,W,X,B,re,ue){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){Te.bindFramebuffer(z.FRAMEBUFFER,xe);try{let ye=C.texture,Ce=ye.format,ke=ye.type;if(!Ge.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-X&&W>=0&&W<=C.height-B&&z.readPixels(F,W,X,B,Ne.convert(Ce),Ne.convert(ke),re)}finally{let ye=T!==null?Ee.get(T).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(C,F,W,X,B,re,ue){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){let ye=C.texture,Ce=ye.format,ke=ye.type;if(!Ge.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=C.width-X&&W>=0&&W<=C.height-B){Te.bindFramebuffer(z.FRAMEBUFFER,xe);let ve=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ve),z.bufferData(z.PIXEL_PACK_BUFFER,re.byteLength,z.STREAM_READ),z.readPixels(F,W,X,B,Ne.convert(Ce),Ne.convert(ke),0);let Ye=T!==null?Ee.get(T).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Ye);let rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rp(z,rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ve),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,re),z.deleteBuffer(ve),z.deleteSync(rt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,F=null,W=0){C.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(C.image.width*X),re=Math.floor(C.image.height*X),ue=F!==null?F.x:0,xe=F!==null?F.y:0;I.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,ue,xe,B,re),Te.unbindTexture()},this.copyTextureToTexture=function(C,F,W=null,X=null,B=0){C.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],F=arguments[2],B=arguments[3]||0,W=null);let re,ue,xe,ye,Ce,ke,ve,Ye,rt,lt=C.isCompressedTexture?C.mipmaps[B]:C.image;W!==null?(re=W.max.x-W.min.x,ue=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,ye=W.min.x,Ce=W.min.y,ke=W.isBox3?W.min.z:0):(re=lt.width,ue=lt.height,xe=lt.depth||1,ye=0,Ce=0,ke=0),X!==null?(ve=X.x,Ye=X.y,rt=X.z):(ve=0,Ye=0,rt=0);let Ht=Ne.convert(F.format),Ke=Ne.convert(F.type),we;F.isData3DTexture?(I.setTexture3D(F,0),we=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),we=z.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),we=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Sn=z.getParameter(z.UNPACK_ROW_LENGTH),Ze=z.getParameter(z.UNPACK_IMAGE_HEIGHT),cn=z.getParameter(z.UNPACK_SKIP_PIXELS),Oi=z.getParameter(z.UNPACK_SKIP_ROWS),jt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,lt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ye),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ce),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ke);let Ds=C.isDataArrayTexture||C.isData3DTexture,ht=F.isDataArrayTexture||F.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let _n=Ee.get(C),Ns=Ee.get(F),Qt=Ee.get(_n.__renderTarget),Xn=Ee.get(Ns.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<xe;qn++)Ds&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,B,ke+qn),C.isDepthTexture?(ht&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,B,rt+qn),z.blitFramebuffer(ye,Ce,re,ue,ve,Ye,re,ue,z.DEPTH_BUFFER_BIT,z.NEAREST)):ht?z.copyTexSubImage3D(we,B,ve,Ye,rt+qn,ye,Ce,re,ue):z.copyTexSubImage2D(we,B,ve,Ye,rt+qn,ye,Ce,re,ue);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ht?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(we,B,ve,Ye,rt,re,ue,xe,Ht,Ke,lt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(we,B,ve,Ye,rt,re,ue,xe,Ht,lt.data):z.texSubImage3D(we,B,ve,Ye,rt,re,ue,xe,Ht,Ke,lt):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,ve,Ye,re,ue,Ht,Ke,lt.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,ve,Ye,lt.width,lt.height,Ht,lt.data):z.texSubImage2D(z.TEXTURE_2D,B,ve,Ye,re,ue,Ht,Ke,lt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Sn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze),z.pixelStorei(z.UNPACK_SKIP_PIXELS,cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Oi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,jt),B===0&&F.generateMipmaps&&z.generateMipmap(we),Te.unbindTexture()},this.copyTextureToTexture3D=function(C,F,W=null,X=null,B=0){return C.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],F=arguments[3],B=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,F,W,X,B)},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,Te.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}};var lr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ut=new P,Ai=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends Bt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,Hs=new P,ts=new P,ns=new P,is=new ne,Vs=new ne,zd=new Se,sa=new P,Gs=new P,ra=new P,Xu=new ne,$o=new ne,qu=new ne,hr=class extends ut{constructor(e=new ws){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new Ai(n,3,0,!1)),es.setAttribute("uv",new Ai(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;aa(sa.set(-.5,-.5,0),ns,a,ts,i,r),aa(Gs.set(.5,-.5,0),ns,a,ts,i,r),aa(ra.set(.5,.5,0),ns,a,ts,i,r),Xu.set(0,0),$o.set(1,0),qu.set(1,1);let o=e.ray.intersectTriangle(sa,Gs,ra,!1,Hs);if(o===null&&(aa(Gs.set(-.5,.5,0),ns,a,ts,i,r),$o.set(0,1),o=e.ray.intersectTriangle(sa,ra,Gs,!1,Hs),o===null))return;let c=e.ray.origin.distanceTo(Hs);c<e.near||c>e.far||t.push({distance:c,point:Hs.clone(),uv:ti.getInterpolation(Hs,sa,Gs,ra,Xu,$o,qu,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function aa(s,e,t,n,i,r){is.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Vs.x=r*is.x-i*is.y,Vs.y=i*is.x+r*is.y):Vs.copy(is),s.copy(e),s.x+=Vs.x,s.y+=Vs.y,s.applyMatrix4(zd)}var ju=new P,Yu=new Xe,Ku=new Xe,w0=new P,Zu=new Se,oa=new P,Jo=new $t,$u=new Se,Qo=new On,La=class extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingSphere.expandByPoint(oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1&&($u.copy(i).invert(),Qo.copy(e.ray).applyMatrix4($u),!(this.boundingBox!==null&&Qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Yu.fromBufferAttribute(i.attributes.skinIndex,e),Ku.fromBufferAttribute(i.attributes.skinWeight,e),ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ku.getComponent(r);if(a!==0){let o=Yu.getComponent(r);Zu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(w0.copy(ju).applyMatrix4(Zu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},ka=class extends Rt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Dt,h=Dt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ju=new Se,S0=new Se,Da=class s{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:S0;Ju.multiplyMatrices(o,t[r]),Ju.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ka(t,e,e,tn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ur),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ri=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new Se,Qu=new Se,ca=[],ed=new wt,E0=new Se,Ws=new Pe,Xs=new $t,Na=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,E0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),ed.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Xs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ss),Qu.multiplyMatrices(n,ss),Ws.matrixWorld=Qu,Ws.raycast(e,ca);for(let a=0,o=ca.length;a<o;a++){let c=ca[a];c.instanceId=r,c.object=this,t.push(c)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(i*this.count),i,this.count,Ll,fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var dr=class extends Bt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ua=new P,Oa=new P,td=new Se,qs=new On,la=new $t,ec=new P,nd=new P,Ss=class extends ut{constructor(e=new ot,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ua.fromBufferAttribute(t,i-1),Oa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(Oa);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;td.copy(i).invert(),qs.copy(e.ray).applyMatrix4(td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),y=h.getX(_+1),x=ha(this,e,qs,c,p,y);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=ha(this,e,qs,c,_,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=ha(this,e,qs,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=ha(this,e,qs,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ha(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Ua.fromBufferAttribute(a,i),Oa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ua,Oa,ec,nd)>n)return;ec.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:nd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var id=new P,sd=new P,Fa=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)id.fromBufferAttribute(t,i),sd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+id.distanceTo(sd);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ba=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fr=class extends Bt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rd=new Se,rl=new On,ua=new $t,da=new P,za=class extends ut{constructor(e=new ot,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;rd.copy(i).invert(),rl.copy(e.ray).applyMatrix4(rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);da.fromBufferAttribute(u,m),ad(da,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)da.fromBufferAttribute(u,g),ad(da,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ad(s,e,t,n,i,r,a){let o=rl.distanceSqToPoint(s);if(o<t){let c=new P;rl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mn=class extends Rt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ne:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,c=new Se;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(xt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends sn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends pr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var fa=new P,tc=new Bl,nc=new Bl,ic=new Bl,Es=class extends sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(fa.subVectors(i[0],i[1]).add(i[0]),l=fa);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(fa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),nc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),ic.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ic.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function T0(s,e){let t=1-s;return t*t*e}function A0(s,e){return 2*(1-s)*s*e}function R0(s,e){return s*s*e}function er(s,e,t,n){return T0(s,e)+A0(s,t)+R0(s,n)}function C0(s,e){let t=1-s;return t*t*t*e}function P0(s,e){let t=1-s;return 3*t*t*s*e}function I0(s,e){return 3*(1-s)*s*s*e}function L0(s,e){return s*s*s*e}function tr(s,e,t,n,i){return C0(s,e)+P0(s,t)+I0(s,n)+L0(s,i)}var Ha=class extends sn{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,i.x,r.x,a.x,o.x),tr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends sn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,i.x,r.x,a.x,o.x),tr(e,i.y,r.y,a.y,o.y),tr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends sn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends sn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends sn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(er(e,i.x,r.x,a.x),er(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends sn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(er(e,i.x,r.x,a.x),er(e,i.y,r.y,a.y),er(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(od(o,c.x,l.x,h.x,u.x),od(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ne().fromArray(i))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:Es,CubicBezierCurve:Ha,CubicBezierCurve3:ol,EllipseCurve:pr,LineCurve:Va,LineCurve3:cl,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),hl=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ll[i.type]().fromJSON(i))}return this}},Ts=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ga(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ha(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new pr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qa=class s extends ot{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=xt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new ne,f=new P,g=new P,_=new P,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){let x=n+y*h*i,b=Math.sin(x),M=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let A=c[3*w+0]*b,T=c[3*w+1],v=c[3*w+0]*M;l.push(A,T,v)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,M=b,w=b+e.length,A=b+e.length+1,T=b+1;r.push(M,w,T),r.push(A,T,w)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var mr=class extends Ts{constructor(e){super(e),this.uuid=nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ts().fromJSON(i))}return this}},k0={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Hd(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=F0(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return gr(r,a,t,o,c,f,0),a}};function Hd(s,e,t,n,i){let r,a;if(i===K0(s,e,t,n)>0)for(r=e;r<t;r+=n)a=cd(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=cd(r,s[r],s[r+1],a);return a&&oo(a,a.next)&&(br(a),a=a.next),a}function Ci(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||ft(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&G0(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?N0(s,n,i,r):D0(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),br(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=U0(Ci(s),e,t),gr(s,e,t,n,i,r,2)):a===2&&O0(s,e,t,n,i,r):gr(Ci(s),e,t,n,i,r,1);break}}}function D0(s){let e=s.prev,t=s,n=s.next;if(ft(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&os(i,o,r,c,a,l,g.x,g.y)&&ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(ft(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=ul(f,g,e,t,n),y=ul(_,m,e,t,n),x=s.prevZ,b=s.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&os(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&os(o,h,c,u,l,d,b.x,b.y)&&ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&os(o,h,c,u,l,d,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&os(o,h,c,u,l,d,b.x,b.y)&&ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function U0(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!oo(i,r)&&Vd(i,n,n.next,r)&&_r(i,r)&&_r(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),br(n),br(n.next),n=s=r),n=n.next}while(n!==s);return Ci(n)}function O0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q0(a,o)){let c=Gd(a,o);a=Ci(a,a.next),c=Ci(c,c.next),gr(a,e,t,n,i,r,0),gr(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function F0(s,e,t,n){let i=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Hd(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(X0(l));for(i.sort(B0),r=0;r<i.length;r++)t=z0(i[r],t);return t}function B0(s,e){return s.x-e.x}function z0(s,e){let t=H0(s,e);if(!t)return e;let n=Gd(t,s);return Ci(n,n.next),Ci(t,t.next)}function H0(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&os(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),_r(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&V0(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function V0(s,e){return ft(s.prev,s,e.prev)<0&&ft(e.next,s,s.next)<0}function G0(s,e,t,n){let i=s;do i.z===0&&(i.z=ul(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,W0(i)}function W0(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function ul(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function X0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function os(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function q0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!j0(s,e)&&(_r(s,e)&&_r(e,s)&&Y0(s,e)&&(ft(s.prev,s,e.prev)||ft(s,e.prev,e))||oo(s,e)&&ft(s.prev,s,s.next)>0&&ft(e.prev,e,e.next)>0)}function ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function oo(s,e){return s.x===e.x&&s.y===e.y}function Vd(s,e,t,n){let i=ma(ft(s,e,t)),r=ma(ft(s,e,n)),a=ma(ft(t,n,s)),o=ma(ft(t,n,e));return!!(i!==r&&a!==o||i===0&&pa(s,t,e)||r===0&&pa(s,n,e)||a===0&&pa(t,s,n)||o===0&&pa(t,e,n))}function pa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ma(s){return s>0?1:s<0?-1:0}function j0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Vd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function _r(s,e){return ft(s.prev,s,s.next)<0?ft(s,e,s.next)>=0&&ft(s,s.prev,e)>=0:ft(s,e,s.prev)<0||ft(s,s.next,e)<0}function Y0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Gd(s,e){let t=new dl(s.i,s.x,s.y),n=new dl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cd(s,e,t,n){let i=new dl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function K0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var nr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ld(e),hd(n,e);let a=e.length;t.forEach(ld);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,hd(n,t[c]);let o=k0.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ld(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ja=class s extends ot{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new P,g=new ne;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,x=y,b=y+n+1,M=y+n+2,w=y+1;o.push(x,b,w),o.push(b,M,w)}}this.setIndex(o),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ya=class s extends ot{constructor(e=new mr([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new He(i,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(a,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;nr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];nr.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=nr.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],x=y[0]+u,b=y[1]+u,M=y[2]+u;n.push(x,b,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Z0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Z0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ka=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(i+w*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+b,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],b=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(x,b,w),(p!==n-1||c<Math.PI)&&f.push(b,M,w)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xr=class s extends ot{constructor(e=new Wa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ne,h=new P,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),p()}function m(x){h=e.getPointAt(x/t,h);let b=a.normals[x],M=a.binormals[x];for(let w=0;w<=i;w++){let A=w/i*Math.PI*2,T=Math.sin(A),v=-Math.cos(A);c.x=v*b.x+T*M.x,c.y=v*b.y+T*M.y,c.z=v*b.z+T*M.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let b=1;b<=i;b++){let M=(i+1)*(x-1)+(b-1),w=(i+1)*x+(b-1),A=(i+1)*x+b,T=(i+1)*(x-1)+b;g.push(M,w,T),g.push(w,A,T)}}function y(){for(let x=0;x<=t;x++)for(let b=0;b<=i;b++)l.x=x/t,l.y=b/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Za=class extends Bt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ct=class extends Bt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pt=class extends Ct{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ga(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function $0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function J0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ud(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Wd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=e,o=2*t-n;break;case $h:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:a=e,c=2*n-t;break;case $h:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+y*a[l+M]+x*a[c+M]+b*a[u+M];return r}},pl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ml=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&$0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=_s;var oi=class extends rn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=gs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends rn{};$a.prototype.ValueTypeName="color";var Bn=class extends rn{};Bn.prototype.ValueTypeName="number";var gl=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Gt.slerpFlat(r,0,a,l-o,a,l,c);return r}},zn=class extends rn{InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};zn.prototype.ValueTypeName="quaternion";zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends rn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=gs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends rn{};Hn.prototype.ValueTypeName="vector";var Ja=class{constructor(e="",t=-1,n=[],i=ep){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ex(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=J0(c);c=ud(c,1,h),l=ud(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Bn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];Wd(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new Bn(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(Hn,f+".position",d,"pos",i),n(zn,f+".quaternion",d,"rot",i),n(Hn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Q0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bn;case"vector":case"vector2":case"vector3":case"vector4":return Hn;case"color":return $a;case"quaternion":return zn;case"bool":case"boolean":return oi;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ex(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Q0(s.type);if(s.times===void 0){let t=[],n=[];Wd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ni={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},_l=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},tx=new _l,Vn=class{constructor(e){this.manager=e!==void 0?e:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pn={},bl=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends Vn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pn[e]!==void 0){Pn[e].push({onLoad:t,onProgress:n,onError:i});return}Pn[e]=[],Pn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Pn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:b})=>{if(x)p.close();else{_+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,A=h.length;w<A;w++){let T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(b),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new bl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ni.add(e,l);let h=Pn[e];delete Pn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Pn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Pn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xl=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ar("img");function c(){h(),ni.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Qa=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new Rt,a=new xl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},As=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eo=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Se,dd=new P,fd=new P,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=class extends vr{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rs=class extends As{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pd=new Se,js=new P,rc=new P,vl=class extends vr{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),n.position.copy(js),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd)}},Pi=class extends As{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ml=class extends vr{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var li=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var to=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ni.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(e,c),r.manager.itemStart(e)}};var zl="\\[\\]\\.:\\/",nx=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",ix="[^"+zl.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Hl),rx=/(WCOD+)?/.source.replace("WCOD",ix),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),cx=new RegExp("^"+sx+rx+ax+ox+"$"),lx=["material","materials","bones","map"],wl=class{constructor(e,t,n){let i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=wl;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=new Float32Array(1);var md=new Se,Mr=class{constructor(e,t,n=0,i=1/0){this.ray=new On(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,n=[]){return Sl(e,this,n,t),n.sort(gd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Sl(e[i],this,n,t);return n.sort(gd),n}};function gd(s,e){return s.distance-e.distance}function Sl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Sl(r[a],e,t,!0)}}var wr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var no=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function Vl(s,e){if(e===Cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Er||e===so){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Er)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ls=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=li.extractUrlBase(e);a=li.resolveURL(l,this.path)}else a=li.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zd){try{a[Be.KHR_BINARY_GLTF]=new hh(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Be.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Be.KHR_MATERIALS_UNLIT:a[u]=new jl;break;case Be.KHR_DRACO_MESH_COMPRESSION:a[u]=new uh(r,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:a[u]=new dh;break;case Be.KHR_MESH_QUANTIZATION:a[u]=new fh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function hx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ql=class{constructor(e){this.parser=e,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Cs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pi(h),l.distance=u;break;case"spot":l=new Rs(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},jl=class{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let i=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Nt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,nt))}return Promise.all(i)}},Yl=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kl=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(o,o)}return Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Nt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,nt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(o[0],o[1],o[2],Nt),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(o[0],o[1],o[2],Nt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,nt)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ah=class{constructor(e){this.parser=e,this.name=Be.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},oh=class{constructor(e){this.parser=e,this.name=Be.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ch=class{constructor(e){this.name=Be.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},lh=class{constructor(e){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Se,m=new P,p=new Gt,y=new P(1,1,1),x=new Na(g.geometry,g.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,_.compose(m,p,y));for(let b in c)if(b==="_COLOR_0"){let M=c[b];x.instanceColor=new Ri(M.array,M.itemSize,M.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);ut.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Zd="glTF",Tr=12,qd={JSON:1313821514,BIN:5130562},hh=class{constructor(e){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Tr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Tr,r=new DataView(e,Tr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===qd.JSON){let l=new Uint8Array(e,Tr+a,o);this.content=n.decode(l)}else if(c===qd.BIN){let l=Tr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=mh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=mh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Is[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,Nt,d)})})}},dh=class{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fh=class{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}},co=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let b=0;b!==o;b++){let M=a[_+b+o],w=a[_+b+c]*h,A=a[g+b+o],T=a[g+b]*h;r[b]=y*M+x*w+m*A+p*T}return r}},ux=new Gt,ph=class extends co{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ux.fromArray(r).normalize().toArray(r),r}},an={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jd={9728:Dt,9729:Vt,9984:Rl,9985:Zs,9986:rs,9987:yn},Yd={33071:Ln,33648:sr,10497:Ei},Gl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dx={CUBICSPLINE:void 0,LINEAR:_s,STEP:gs},Wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function Ni(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function px(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function mx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gx(s){let e,t=s.extensions&&s.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=s.indices+":"+Xl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xl(s.targets[n]);return e}function Xl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _x(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bx=new Se,_h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Qa(this.options.manager):this.textureLoader=new to(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ni(r,o,i),Wn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(li.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Gl[i.type],o=Is[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new it(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Gl[i.type],l=Is[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(_=new l(o,p*f,i.count*f/h),x=new Ms(_,f/h),t.cache.add(y,x)),m=new Ai(x,c,d%f/h,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new it(_,c,g);if(i.sparse!==void 0){let p=Gl.SCALAR,y=Is[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,M=new y(a[1],x,i.sparse.count*p),w=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,T=M.length;A<T;A++){let v=M[A];if(m.setX(v,w[A*c]),c>=2&&m.setY(v,w[A*c+1]),c>=3&&m.setZ(v,w[A*c+2]),c>=4&&m.setW(v,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=jd[d.magFilter]||Vt,h.minFilter=jd[d.minFilter]||yn,h.wrapS=Yd[d.wrapS]||Ei,h.wrapT=Yd[d.wrapT]||Ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Vt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Rt(_);m.needsUpdate=!0,d(m)}),t.load(li.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Wn(u,a),u.userData.mimeType=a.mimeType||_x(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Be.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fr,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new dr,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Be.KHR_MATERIALS_UNLIT]){let u=i[Be.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Nt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yt);let h=r.alphaMode||Wl.OPAQUE;if(h===Wl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Wl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mt){let u=r.emissiveFactor;o.emissive=new be().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&a!==Mt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,nt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Wn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ni(i,u,r),u})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Kd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=gx(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Kd(new ot,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?fx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,y=l[f];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new La(_,y):new Pe(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?p.geometry=Vl(p.geometry,so):m.mode===an.TRIANGLE_FAN&&(p.geometry=Vl(p.geometry,Er));else if(m.mode===an.LINES)p=new Fa(_,y);else if(m.mode===an.LINE_STRIP)p=new Ss(_,y);else if(m.mode===an.LINE_LOOP)p=new Ba(_,y);else if(m.mode===an.POINTS)p=new za(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&mx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wn(p,r),m.extensions&&Ni(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ni(i,u[0],r),u[0];let d=new Ft;r.extensions&&Ni(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Gn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ys(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Se;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Da(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let b=d[y],M=f[y],w=g[y],A=_[y],T=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let v=n._createAnimationTracks(b,M,w,A,T);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new Ja(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,bx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ur:l.length>1?h=new Ft:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Wn(h,r),r.extensions&&Ni(n,h,r),r.matrix!==void 0){let u=new Se;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ft;n.name&&(r.name=i.createUniqueName(n.name)),Wn(r,n),n.extensions&&Ni(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Bt||d instanceof Rt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];hi[r.path]===hi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(hi[r.path]){case hi.weights:l=Bn;break;case hi.rotation:l=zn;break;case hi.position:case hi.scale:l=Hn;break;default:switch(n.itemSize){case 1:l=Bn;break;case 2:case 3:default:l=Hn;break}break}let h=i.interpolation!==void 0?dx[i.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+hi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zn?ph:co;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xx(s,e,t){let n=e.attributes,i=new wt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=gh(Is[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=gh(Is[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new $t;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Kd(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=mh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ze.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),Wn(s,e),xx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?px(s,e.targets,t):s})}var $d={type:"change"},xh={type:"start"},Qd={type:"end"},lo=new On,Jd=new Zt,yx=Math.cos(70*Gn.DEG2RAD),Tt=new P,Xt=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bh=1e-6,ho=class extends no{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Gt,this._lastTargetPosition=new P,this._quat=new Gt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new P,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new P,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mx.bind(this),this._onPointerDown=vx.bind(this),this._onPointerUp=wx.bind(this),this._onContextMenu=Px.bind(this),this._onMouseWheel=Tx.bind(this),this._onKeyDown=Ax.bind(this),this._onTouchStart=Rx.bind(this),this._onTouchMove=Cx.bind(this),this._onMouseDown=Sx.bind(this),this._onMouseMove=Ex.bind(this),this._interceptControlDown=Ix.bind(this),this._interceptControlUp=Lx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($d),this.update(),this.state=tt.NONE}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Xt:n>Math.PI&&(n-=Xt),i<-Math.PI?i+=Xt:i>Math.PI&&(i-=Xt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Tt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(lo.origin.copy(this.object.position),lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lo.direction))<yx?this.object.lookAt(this.target):(Jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),lo.intersectPlane(Jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bh||this._lastTargetPosition.distanceToSquared(this.target)>bh?(this.dispatchEvent($d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xt/60*this.autoRotateSpeed*e:Xt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Xt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Xt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Xt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Xt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Mx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function wx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qd),this.state=tt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Sx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=tt.DOLLY;break;case Ii.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tt.ROTATE}break;case Ii.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(xh)}function Ex(s){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Tx(s){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(s.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qd))}function Ax(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Rx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=tt.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=tt.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(xh)}function Cx(s){switch(this._trackPointer(s),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=tt.NONE}}function Px(s){this.enabled!==!1&&s.preventDefault()}function Ix(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var uo=function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);y[x]=b>96?b-97:b>64?b-39:b+4}for(var M=0,x=0;x<p.length;++x)y[M++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,M)}function c(p,y,x,b,M,w){var A=r.exports.sbrk,T=x+3&-4,v=A(T*b),S=A(M.length),E=new Uint8Array(r.exports.memory.buffer);E.set(M,S);var k=p(v,x,b,S,M.length);if(k==0&&w&&w(v,T,b),y.set(E.subarray(v,v+x*b)),A(v-A(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var b=x.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function g(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(x),M=0;M<p;++M)u[M]=f(b);URL.revokeObjectURL(b)}function _(p,y,x,b,M){for(var w=u[0],A=1;A<u.length;++A)u[A].pending<w.pending&&(w=u[A]);return new Promise(function(T,v){var S=new Uint8Array(x),E=d++;w.pending+=p,w.requests[E]={resolve:T,reject:v},w.object.postMessage({id:E,count:p,size:y,source:S,mode:b,filter:M},[S.buffer])})}function m(p){a.then(function(){var y=p.data;try{var x=new Uint8Array(y.count*y.size);c(r.exports[y.mode],x,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,x,b,M){c(r.exports.meshopt_decodeVertexBuffer,p,y,x,b,r.exports[l[M]])},decodeIndexBuffer:function(p,y,x,b){c(r.exports.meshopt_decodeIndexBuffer,p,y,x,b)},decodeIndexSequence:function(p,y,x,b){c(r.exports.meshopt_decodeIndexSequence,p,y,x,b)},decodeGltfBuffer:function(p,y,x,b,M,w){c(r.exports[h[M]],p,y,x,b,r.exports[l[w]])},decodeGltfBufferAsync:function(p,y,x,b,M){return u.length>0?_(p,y,x,h[b],l[M]):a.then(function(){var w=new Uint8Array(p*y);return c(r.exports[h[b]],w,p,y,x,r.exports[l[M]]),w})}}}();var Ar=class s extends Pe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new _t;let n=this,i=t.color!==void 0?new be(t.color):new be(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Zt,u=new P,d=new P,f=new P,g=new Se,_=new P(0,0,-1),m=new Xe,p=new P,y=new P,x=new Xe,b=new Se,M=this.camera,w=new pn(r,a,{samples:l,type:Di}),A=new Wt({name:c.name!==void 0?c.name:"unspecified",uniforms:Ol.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=w.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=b,this.material=A,this.onBeforeRender=function(T,v,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(S.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),y.subVectors(d,_),y.reflect(u).negate(),y.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(u),M.lookAt(y),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(M.projectionMatrix),b.multiply(M.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=M.projectionMatrix;x.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],x.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],x.z=-1,x.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(x)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-o,E.elements[14]=m.w,n.visible=!1;let k=T.getRenderTarget(),D=T.xr.enabled,L=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(v,M),T.xr.enabled=D,T.shadowMap.autoUpdate=L,T.setRenderTarget(k);let H=S.viewport;H!==void 0&&T.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Ar.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ef="d09GMgABAAAAAAlIABAAAAAAEgAAAAjtAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGigbh1IcegZgP1NUQVRaAGwRCAqPLI0dATYCJAOBFAtMAAQgBYQaByAMBxuND6OiejM/xV8k2Ma0Hr5oooMxFgYMaEvUMAjaMBrWFgNc9TjymT87inVQ1bLM6ulZ49+z+/33MlRC1kAh45C4kEVvmDx2ngoquKAIEhbANz98p75Lrrpr2AnJYFcIVceqOKcjlEKD9BeCj3tz3y90dykWKlX7eAULlVqIQ0cakAAGNFb66wITPPUx8X9rrfLBNzHg8cQSj9CoVhqlzMrJnNreIU1ckofI64R2og0xiZREpFEiIRNCwta/y1nOjFyGUsKTOBWb//7aCDQAwDhxkslJpyMDGoRA5RgxdOFCQgZ027Eb8mHAgUGVBwNOZSYNDIACUohIGQ12cs+gAfItfCeAEQAXrM8is1GUgml1N+gJgnL6oLEtH6LhQGYhpGbK/IwE1rgbFLiJYSaYAOFKlRETUQRj3sIEIUg4g/HDRGW+QsqfrAPML1DwV+FQqHC39AGkYN7cMCzdBSk53fKmv6pBCqrJ0CLY2pXSM4UE6XmWD3qarwzC2FoCFzfOFaDWiiZ6iTTqK4opeQMRSZaWo6BAUY0yDQpancfFE0gysfUuZRx5W8zxUwgYI2L+g0IdCB9MDYBUJ9IPzGBN36+whdR+fkxOje3PYF76ZUMIH+UKtUZrEivfR99YyNpNACZHkAF00FuXx5sXRXVFWrBDEg66zLXNSol5w6cDGRsNlXVjEL7XOvJ3uSLZDdJLzWqIRILBxVMVzCYqst6Ahi5GBx110lk3XXTVXQ89w+FbfEoBO1w/OK+CGiYMcaq6B/CGFOwZdbHBL5afcwRynMKf6OpiYjpchDFIj7g4pQPFiy0HEMDXYxBgFE2kEMA8IjiMcHHf6EAmgYcH2SYEAf037gWRWRBkZvWCAIvJyEAETcQwQGAsZgMwUV8ngVDXfnpARQSjESbjyJY3SA+FwGioUfq3OFJD7g6tDtU9pUFAhz92FUMvTAhlSA9gAwBXAMtAvwhzADcAjwAAIoFRmgxGdFOjDDkwGJeVkE3GUo6i1KFgHKnCB67NCKzgK97LeSSKRqNNJAdub+RcFta8luPcJLBhjqYmNt7QkGHLQzGVoKYZr3QNARQL8zdhFZdhWQhuxU0dsrNDUXI5ZnVFUxvib+8ashV8LQ3syuZ2xN+WkLgFfK2NTjvmxJSIAkfymhnbuqZSfsD81UP4GhoylEAB9dPBNY2MLWVnB4a8wOYVZ2DNvgxozP+SAHHigNmAhjL0LXF7KRVGT2NLKEDm4g9qsHe6Mzd29hUfC2ua8hJ8mNUN7BFYG1h1ezoRqmjYKuAt3lo5iJg+spnTs8G3kkTlRspuG9oRrIENWFm6Ly5GS4M4MbuZrd7NK+h2HKHhCDuQE8iIU4ILZRXBjaZ+O/wR+B5qI/Bwg/MunFDV0NXmY8El1GVPaHMY5b2qSIvopEW9qpjltDnUwic7qEazHLO8dxV5UUdyXp9y6t6WdW0M7qH+etMjGHGvo7tXR+uwW91U6n0bc/JUGQiW2bsOX3LV7zXsEUuPFdeX3Spftd7PrYxLqYI2HeyB4nsi8sf4ND/dOuXIi5OlIlLA1j8/Zsn48cPKenZ8/brnxy2sH98tSoBj69zGTQF2z5u30WVTndG4uQ7Zt2/+s2wOQB2DEBasAgkYD1bP+Azbs98zBVmGFRN8C1hJntL5HEFJYlwJt9xluHg93+e5nKs9bkybFKg87y7PW4498YK2slXhOUQw1RJTBLbAbHHmmjhucQZfULoj3sz1cCXL56V7WGmLnEXzeezq2RwrklZBMDoO3VN4ii7l5RzO85YfMffBJLQyZWxAbHOdbVdDwQzDYCWTfWEGMyYBy/IkzpCjU8tBEGa5r6mMhwn6CmJisr10boayTsTemqUWbl0rkidUj22uprGb3nk1U79FYjXTqfKdC92FC47kVzufNHvBIDoUW70ljXTl+MzhvieXbH77aYXhINlUFWNYGfDadwe4jAdYnzk6ae34FNc9l6OtqsT0pLGoxiMNyDhblErO5oBYGueeIswcUYgujFDxNiwRQMOQ+bFYtHdzyRBWAuhqn+V5TlmECRtL1RnUCE3vkrM2rfHgDZXHjd2YDuisJefye0ekU0vUSRuFFt+pnEQ1rpz18bwiFk9YsSFVpQIWu+exuEUb4rODnLLYZG9qaqKjfD6XWzY/yaE8SJK3IhZi7acVxiNkczXdFFjlte8K8JgPMeZsnaxmfKr7/vhTLfeOCOFgbNWmNPzqiZkjvE8u2dR74zxThJkji9BFEUr+2iUCoSQg5WxWKjmbAhJY+SnKN7O+569b90xoZj09th5YGSxgAWsg3GFxdFzxScqO4qfMPN4ow1mPxgOY8bLgGsrq5z2MjeGvw5/2DcKHdb737ZIn7xwsmCzbe7oHZLLeE5UPUUU3Vc5Q1RhVL1HNMGn17rnlfPb9SaNW3gQT1wDr6hfBGuODd3uD9H8HwB/AD+Nb9qTPlV2Q5argMQa5QaSAQ8RlwjU4gB2khDjc5XtKpvvCxTl2p9/a5a7ENqO8Y2e5ga1SekePLBwVWBnVbii8CgLcmVHihPbdftpbESIB4N+D0sVi/Lqp7p8xv7to/lPtCyD8jZsXbj05v9aVgJNt1LO0KD/D5Oo4e3zKae8/7IcB9NUHtnsr5TES9n0Lpf5QCBzkV69ppTEOt5ngI1yFPbAcbsAhuAY7BIdsgBLNbjhC7CKP1OAQ2qzSdz9tDtUbwbE4xQPFVpsFIMEGPqxsGAF0Ad7WFzmuigJ4DSgSWbRYYjo/JMFhR5e6UxId9VycWYxO/RAEmhgGyWhYTJJM0iXmSCaLDL5kFtEhJ7OzPlrDXFo6dgY5smQzYRhjlNEmYMiQTYUhloaJigFDCgOtXCqKvWc2swiXTcvAiGFQreEmOkZTjGz4LDm+8GZyIyhoqY3MwYIYyZQzxPLBw5kSJtacRiXrGi6fjME4I4yaaPep0qRLbC2diqXD84HNDLdzDi0Nxo2bHD/chAbbaCIFkWMOFYGjUtRWN8l0TNpwBZl8DOnU20FltHF2fiwT49OlBdBLRoOIa5sup9bzt0LFB70a";function fo(s,e){if(s.userData.gftIsl)return s.userData.gftIsl;let t=s.geometry,n=t.attributes.position,i=t.index,r=n.count,a=new Int32Array(r);for(let m=0;m<r;m++)a[m]=m;let o=m=>{for(;a[m]!==m;)a[m]=a[a[m]],m=a[m];return m},c=(m,p)=>{m=o(m),p=o(p),m!==p&&(a[m]=p)},l=new Map;for(let m=0;m<r;m++){let p=n.getX(m).toFixed(4)+","+n.getY(m).toFixed(4)+","+n.getZ(m).toFixed(4),y=l.get(p);y===void 0?l.set(p,m):c(m,y)}if(i)for(let m=0;m<i.count;m+=3)c(i.getX(m),i.getX(m+1)),c(i.getX(m),i.getX(m+2));let h=e.max.x-e.min.x,u=e.max.y-e.min.y,d=e.max.z-e.min.z,f=new P,g=new Float32Array(r*3),_=new Map;for(let m=0;m<r;m++){f.fromBufferAttribute(n,m).applyMatrix4(s.matrixWorld);let p=[(f.x-e.min.x)/h,(f.y-e.min.y)/u,(f.z-e.min.z)/d];g[m*3]=p[0],g[m*3+1]=p[1],g[m*3+2]=p[2];let y=o(m),x=_.get(y);x||_.set(y,x={n:0,lo:[9,9,9],hi:[-9,-9,-9]}),x.n++;for(let b=0;b<3;b++)p[b]<x.lo[b]&&(x.lo[b]=p[b]),p[b]>x.hi[b]&&(x.hi[b]=p[b])}return s.userData.gftIsl={of:m=>_.get(o(m)),F:g,list:[..._.values()]}}var qt=(s,e)=>s.lo[0]>=e[0]&&s.hi[0]<=e[1]&&s.lo[1]>=e[2]&&s.hi[1]<=e[3]&&s.lo[2]>=e[4]&&s.hi[2]<=e[5],po=s=>[s[0],s[1],s[2],s[3],1-s[5],1-s[4]];function nf(s,e,t){let n=s.geometry,i=n.index;if(!i)return null;let r=fo(s,e),a=r.F,o=[],c=[];for(let u=0;u<i.count;u+=3){let d=i.getX(u),f=i.getX(u+1),g=i.getX(u+2);(t(r.of(d),(a[d*3]+a[f*3]+a[g*3])/3,(a[d*3+1]+a[f*3+1]+a[g*3+1])/3,(a[d*3+2]+a[f*3+2]+a[g*3+2])/3)?c:o).push(d,f,g)}if(!c.length)return null;if(!o.length)return s;let l=new ot;for(let[u,d]of Object.entries(n.attributes))l.setAttribute(u,d);l.setIndex(c),l.boundingSphere=n.boundingSphere,l.boundingBox=n.boundingBox,n.setIndex(o);let h=new Pe(l,s.material);return h.name=(s.name||"part")+"_piece",h.castShadow=s.castShadow,h.receiveShadow=s.receiveShadow,h.visible=s.visible,h.userData.gftIsl=r,h.position.copy(s.position),h.quaternion.copy(s.quaternion),h.scale.copy(s.scale),s.parent.add(h),h.updateMatrixWorld(!0),h}var Ui=7,Rr=Math.PI*2/Ui,yh=16.5*Math.PI/180,tf=(s,e)=>{let t=1;for(;t<s.length-1&&e>s[t][0];)t++;let n=s[t-1],i=s[t],r=Math.max(0,Math.min(1,(e-n[0])/(i[0]-n[0])));return n[1]+(i[1]-n[1])*r},Cr=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},kx=[[.3,7],[.38,5.6],[.7,0],[.74,.3],[.93,8.2],[1,13],[1.05,17]],Dx=[[.3,9.7],[.4,8.6],[.6,6.6],[.76,7.2],[.8,9.2],[.84,12.2],[.9,14.5]];function sf(s,e){let t=Math.hypot(s,e),n=Math.atan2(e,s),i=Math.floor(((n-yh)/Rr%Ui+Ui)%Ui),r=yh+(i+.36)*Rr,a=(s*Math.cos(r)+e*Math.sin(r))/.97,o=a+(t-a)*Cr(.86,.97,t),c=tf(kx,o),l=0,h=0;for(let g=0;g<Ui;g++){let _=yh+g*Rr,m=Math.cos(_),p=Math.sin(_),y=s*m+e*p,x=-s*p+e*m;if(y<.1||y>.95||x>.06||x<-.26)continue;let b=.195-.035*Math.max(0,Math.min(1,(y-.4)/.45)),M=b/2,w=(.885-.2)/2,A=.022,T=Math.abs(y-(.2+w))-(w-A),v=Math.abs(x+M)-(M-A),S=Math.hypot(Math.max(T,0),Math.max(v,0))+Math.min(Math.max(T,v),0)-A;if(S>.016)continue;let E=1-Cr(-.001,.014,S),k=tf(Dx,t);if(k>c&&(c+=(k-c)*E),l=Math.max(l,E),g===2){let D=Math.abs(y-.8)-.032,L=Math.abs(x+M)-.026,H=Math.hypot(Math.max(D,0),Math.max(L,0))+Math.min(Math.max(D,L),0)-.012,U=1-Cr(-.006,.006,H);U>0&&(c+=9*U,h=Math.max(h,U))}}let u=1-Cr(.325,.35,t);u>0&&(c+=(9.7-c)*u,l=Math.max(l,u));let d=-1;for(let g=0;g<Ui;g++){let _=Math.PI/2+Rr/2+g*Rr;d=Math.max(d,s*Math.cos(_)+e*Math.sin(_))}let f=1-Cr(.172,.192,d);return f>0&&(c+=(5.2-c)*f),[c,l,h]}var vh=null;function Nx(){if(vh)return vh;let s=768,e=new Float32Array(s*s),t=new Float32Array(s*s),n=document.createElement("canvas"),i=document.createElement("canvas");n.width=n.height=i.width=i.height=s;let r=n.getContext("2d"),a=i.getContext("2d"),o=r.createImageData(s,s),c=a.createImageData(s,s),l=o.data,h=c.data;for(let m=0;m<s;m++)for(let p=0;p<s;p++){let y=sf((p+.5)/s*2-1,1-(m+.5)/s*2);e[m*s+p]=y[0],t[m*s+p]=(1-.1*y[1])*(1-.93*y[2])}let u=s/2/264.5,d=.64,f=.77;for(let m=0;m<s;m++)for(let p=0;p<s;p++){let y=e[m*s+Math.max(0,p-1)],x=e[m*s+Math.min(s-1,p+1)],b=e[Math.max(0,m-1)*s+p],M=e[Math.min(s-1,m+1)*s+p],w=(m*s+p)*4,A=(x-y)/2*u,T=(b-M)/2*u,v=A*4,S=T*4,E=1/Math.hypot(v,S,1),k=Math.max(0,S*E*d+E*f),D=Math.round(255*Math.max(.2,Math.min(1,(.8+1.2*(k-f))*t[m*s+p])));h[w]=h[w+1]=h[w+2]=D,h[w+3]=255;let L=A*1.5,H=T*1.5,U=1/Math.hypot(L,H,1);l[w]=Math.round((L*U*.5+.5)*255),l[w+1]=Math.round((H*U*.5+.5)*255),l[w+2]=Math.round((U*.5+.5)*255),l[w+3]=255}r.putImageData(o,0,0),a.putImageData(c,0,0);let g=new mn(n),_=new mn(i);return _.colorSpace=nt,g.anisotropy=_.anisotropy=8,vh={normal:g,shade:_}}var Mh=null;function Ux(){if(Mh)return Mh;let s=40,e=Ui*20,t=[],n=[],i=[],r=[];for(let o=0;o<=s;o++)for(let c=0;c<e;c++){let l=o/s,h=c/e*Math.PI*2,u=l*Math.cos(h),d=l*Math.sin(h);t.push(u,d,(13-sf(u,d)[0])/264.5),n.push(u/2+.5,d/2+.5),i.push(0,0,1)}for(let o=0;o<s;o++)for(let c=0;c<e;c++){let l=o*e+c,h=o*e+(c+1)%e,u=l+e,d=h+e;o&&r.push(l,h,u),r.push(h,d,u)}let a=new ot;return a.setAttribute("position",new He(t,3)),a.setAttribute("uv",new He(n,2)),a.setAttribute("normal",new He(i,3)),a.setIndex(r),Mh=a}function rf(s,e,t){let n=new Ft,i=Nx(),r=new Ct({color:10658987,map:i.shade,normalMap:i.normal,normalScale:new ne(.8,.8),roughness:.66,metalness:0,envMapIntensity:.75,side:yt}),a=new Pe(Ux(),r);a.scale.set(s,s,s),n.add(a);let o=t||new Ct({color:4342338,roughness:.9,side:yt});if(e>s){let c=new Pe(new qa([[s*.99,-.004],[(s+e)/2,.002],[e,-.012]].map(l=>new ne(l[0],l[1])),72),o);c.rotation.x=Math.PI/2,n.add(c)}return n.traverse(c=>{c.isMesh&&(c.castShadow=!1,c.receiveShadow=!0)}),n}function af(s,e){let t=new Ft,n=new Ct({color:1842464,roughness:.8,side:yt}),i=new Ct({color:1316119,roughness:.92,side:vt}),r=(f,g,_)=>{let m=new mr,p=-f/2,y=-g/2;return m.moveTo(p+_,y),m.lineTo(p+f-_,y),m.quadraticCurveTo(p+f,y,p+f,y+_),m.lineTo(p+f,y+g-_),m.quadraticCurveTo(p+f,y+g,p+f-_,y+g),m.lineTo(p+_,y+g),m.quadraticCurveTo(p,y+g,p,y+g-_),m.lineTo(p,y+_),m.quadraticCurveTo(p,y,p+_,y),m},a=s*.52,o=e*.62,c=s*.06,l=.26,h=r(s,e,.09);h.holes.push(new Ts(r(a,o,.07).getPoints(8).map(f=>new ne(f.x+c,f.y))));let u=new Pe(new Ya(h,8),n);u.rotation.x=-Math.PI/2,t.add(u);let d=new Pe(new Fn(a,l,o),i);return d.position.set(c,-l/2-.002,0),t.add(d),t.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!0)}),t}function of(s,e){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d"),a=18,o=(b,M,w,A,T)=>{r.beginPath(),r.moveTo(b+T,M),r.arcTo(b+w,M,b+w,M+A,T),r.arcTo(b+w,M+A,b,M+A,T),r.arcTo(b,M+A,b,M,T),r.arcTo(b,M,b+w,M,T),r.closePath()};r.fillStyle="#f7f7f5",o(0,0,1040,220,a),r.fill();let c=26;if(e){r.save(),o(0,0,1040,220,a),r.clip(),r.fillStyle="#0b3aa8",r.fillRect(0,0,92,220),r.restore(),r.fillStyle="#ffd400";for(let M=0;M<12;M++){let w=M*Math.PI/6;r.beginPath(),r.arc(92/2+Math.cos(w)*24,62+Math.sin(w)*24,3.4,0,Math.PI*2),r.fill()}r.fillStyle="#fff",r.font='700 56px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',r.textAlign="center",r.textBaseline="alphabetic",r.fillText(String(e).toUpperCase().slice(0,3),92/2,186),c=112}r.lineWidth=6,r.strokeStyle="#111",o(3,3,1034,214,a-2),r.stroke();let l=/^d$/i.test(e||""),h=String(s||"").toUpperCase().replace(/-/g," ").trim();l&&(h=h.replace(/([A-ZÄÖÜ])(\d)/g,"$1 $2"));let u=h.split(/\s+/).filter(Boolean),d=l&&u.length>1;r.fillStyle="#111",r.textAlign="left",r.textBaseline="middle";let f=b=>`700 ${b}px "Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif`,g=b=>b*.22,_=b=>b*.42,m=b=>(r.font=f(b),u.reduce((M,w)=>M+r.measureText(w).width,0)+g(b)*Math.max(0,u.length-1)+(d?_(b):0)),p=176,y=1040-c-26;for(;p>60&&m(p)>y;)p-=4;r.font=f(p);let x=c+(y-m(p))/2;return u.forEach((b,M)=>{if(r.fillStyle="#111",r.fillText(b,x,220/2+p*.04),x+=r.measureText(b).width,M!==u.length-1){if(M===0&&d){let w=x+g(p)*.5+_(p)/2,A=_(p)*.46;r.fillStyle="#c9ccd1",r.beginPath(),r.arc(w,220/2-A*1.12,A,0,Math.PI*2),r.fill(),r.fillStyle="#7fb069",r.beginPath(),r.arc(w,220/2+A*1.12,A,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0,0,0,.35)",r.lineWidth=2;for(let T of[-1.12,1.12])r.beginPath(),r.arc(w,220/2+A*T,A,0,Math.PI*2),r.stroke();x+=_(p)}x+=g(p)}}),i}var Ox={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uStrength:{value:.5},uBlur:{value:.45},uTexel:{value:new ne(1/1024,1/1024)},uSize:{value:new ne(5.8,3.4)}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vLocal; varying vec3 vWorld;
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
    }`};function mo(s,e=256){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);s.forEach(([a,o])=>i.addColorStop(a,o)),n.fillStyle=i,n.fillRect(0,0,e,e);let r=new mn(t);return r.colorSpace=nt,r}function Fx(s){let e=new lr,t=(a,o=1)=>new Mt({color:new be(a).multiplyScalar(o),side:vt}),n=new Pe(new Ka(20,32,16),t(s?10132898:4540236));e.add(n);let i=new Pe(new zt(60,60),new Mt({color:s?9079952:1842207}));i.rotation.x=-Math.PI/2,i.position.y=-1.2,e.add(i);let r=(a,o,c,l,h,u,d,f)=>{let g=new Pe(new zt(a,o),new Mt({color:new be(1,1,1).multiplyScalar(c),side:yt}));g.position.set(l,h,u),g.rotation.set(d,f,0),e.add(g)};return r(14,2.2,1,0,9,0,Math.PI/2,0),r(18,.9,3.2,0,2.6,-9,0,0),r(18,.9,3.2,0,2.6,9,0,Math.PI),r(.9,6,2.2,11,3,0,0,-Math.PI/2),r(.9,6,1.6,-11,3,0,0,Math.PI/2),e}var Bx=`
float gftTrunk(vec3 f) {
  float zl = f.y >= .66 ? .12 : (f.y >= .6 ? .11 : mix(.25, .15, clamp((f.y - .44) / .16, 0., 1.)));
  return min(min(min(f.z - zl, 1. - zl - f.z), min(f.y - .44, .95 - f.y)), .19 - f.x);
}`,go=class{constructor(e,t,n={}){this.canvas=e,this.modelUrl=t,this.opts=n,this.G={ready:!1,fx:{},glows:{},anchors:{},t0:performance.now()},this.state={charging:!1,plugged:!1,climate:!1,dark:!0,paint:{hex:"#eef0f2",m:.05,r:.32}},this.bottomInset=0,this.leftInset=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;try{this.renderer=new Ia({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.failed=!0;return}let i=this.renderer;i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.outputColorSpace=nt,i.toneMapping=Al,i.shadowMap.enabled=!0,i.shadowMap.type=Tl,i.shadowMap.autoUpdate=!1;let r=this.scene=new lr;this.camera=new _t(28,1,.5,60),this.HOME={dir:new P(.72,.27,-.64).normalize(),target:new P(0,.62,0),dist:9};let a=new vs(i);this._envDark=a.fromScene(Fx(!1),.04).texture,r.environment=this._envDark,this.hemi=new eo(16777215,4473924,.6),r.add(this.hemi);let o=this.sun=new Cs(16777215,1.6);o.position.set(1.5,8,-2.5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.bias=-5e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.add(o);let c=this.G,l=matchMedia("(pointer: coarse)").matches;c.reflBase=l?.7:1.4,c.reflQ=c.reflBase,c.lastMove=0,c.reflNeed=3;let h=new Ar(new zt(12,7),{shader:Ox,textureWidth:1024,textureHeight:1024,clipBias:.003,color:16777215,multisample:l?0:4});h.rotation.x=-Math.PI/2,h.material.transparent=!0,h.material.depthWrite=!1,h.renderOrder=0,r.add(h),c.refl=h;let u=h.onBeforeRender;h.onBeforeRender=(..._)=>{if(c.reflNeed>0||c.moving||c.animating){let m=c.ftext,p=m&&m.visible;m&&(m.visible=!1),u.apply(h,_),m&&(m.visible=p),c.reflNeed>0&&c.reflNeed--}};let d=c.ground=new Pe(new zt(40,40),new Za({opacity:.28}));d.rotation.x=-Math.PI/2,d.position.y=.001,d.receiveShadow=!0,d.renderOrder=1,r.add(d);let f=c.blob=new Pe(new zt(1,1),new Mt({map:mo([[0,"rgba(0,0,0,.55)"],[.55,"rgba(0,0,0,.22)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.002,f.renderOrder=2,r.add(f);let g=this.controls=new ho(this.camera,e);g.enableDamping=!0,g.dampingFactor=.07,g.enablePan=!1,g.rotateSpeed=.6,g.minPolarAngle=.55,g.maxPolarAngle=1.48,g.target.copy(this.HOME.target),g.addEventListener("start",()=>{c.userAt=performance.now(),c.dragging=!0,c.homing=!1}),g.addEventListener("end",()=>{c.userAt=performance.now(),c.dragging=!1}),this._tmp=new P,this._camDir=new P,this._lastCam=new Se,this.load()}load(){let e=new Ls;if(e.setMeshoptDecoder(uo),this.opts.buffer){e.parse(this.opts.buffer,"",t=>this._onModel(t),t=>{this.failed=!0,console.error("Garage for Tesla: model",t)});return}e.load(this.modelUrl,t=>this._onModel(t),void 0,t=>{this.failed=!0,console.error("Garage for Tesla: model",t),this.opts.onError&&this.opts.onError(t)})}_onModel(e){let t=this.G,n=this.scene,i=e.scene,r=new wt().setFromObject(i),a=r.getSize(new P);i.scale.setScalar((this.opts.length||4.72)/Math.max(a.x,a.z)),i.updateMatrixWorld(!0),r=new wt().setFromObject(i);let o=r.getCenter(new P);i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),r=new wt().setFromObject(i),t.box=r,t.car=i;let c={};i.traverse(N=>{if(!N.isMesh)return;N.castShadow=!0,N.receiveShadow=!0;let q=N.material.name;q===(this.opts.paintName||"Paint")&&(N.material=this.paintMat=this.paintMat||new Pt({name:"Paint",clearcoat:1,clearcoatRoughness:.06})),/glass|sub31Mtl/i.test(q)&&(N.castShadow=!1),(c[N.material.name]||=[]).push(N)}),t.mats=c;let l=(N,q)=>(c[N]||[]).forEach(Q=>{Q.material=Q.material.clone(),Q.material.emissive=new be(q),Q.material.emissiveIntensity=0,(t.lightMats||={})[N]=(t.lightMats[N]||[]).concat(Q.material)});l("HeadLight",16774364),l("TailLight",16719904),l("RearLightBar",16722458),this._handles(r,c),this._applyInterior(),this._heatParts(r,c),this._seatRims(c),this._regions(r,c);try{this.opts.trim==="standard"&&this._trimStandard(r,c),this._plates(r,c),this.opts.parts&&this._openParts(r,c)}catch(N){console.error("Garage for Tesla: model pieces",N)}n.add(i);let h=r.max.x-r.min.x,u=r.max.z-r.min.z,d=r.max.y-r.min.y;t.blob.scale.set(h*1.25,u*1.6,1);let f=(N,q,Q)=>new P(r.min.x+N*h,r.min.y+q*d,r.min.z+Q*u);t.anchors={lock:{p:f(.47,1,.5),n:new P(0,1,0)},frunk:{p:f(.9,.62,.5),n:new P(.4,1,0)},trunk:{p:f(.07,.82,.5),n:new P(-.4,1,0)},port:{p:f(.062,.655,.03),n:new P(-.4,0,-1)}};for(let[N,q]of Object.entries(this.opts.anchors||{}))t.anchors[N]&&(t.anchors[N].p=f(...q));let g=N=>{let q=c[N];if(!q||!q.length)return null;let Q=new wt;return q.forEach(te=>Q.expandByObject(te)),Q},_=g("HeadLight"),m=g("TailLight"),p=_?(_.min.y+_.max.y)/2:r.min.y+.55*d,y=_?_.max.x:r.max.x-.05,x=m?(m.min.y+m.max.y)/2:r.min.y+.7*d,b=m?m.min.x:r.min.x+.05,M=[r.min.z+.17*u,r.max.z-.17*u],w=[r.min.z+.14*u,r.max.z-.14*u],A=(N,q)=>{let Q=new hr(new ws({map:mo([[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]),color:N,transparent:!0,opacity:0,depthWrite:!1,blending:Ma}));return Q.scale.setScalar(q),n.add(Q),Q};t.glows.head=M.map(N=>{let q=A(16773846,.9);return q.position.set(y,p,N),q}),t.glows.headHalo=M.map(N=>{let q=A(16773328,1.5);return q.position.set(y+.05,p,N),q}),t.glows.tail=w.map(N=>{let q=A(16722474,.7);return q.position.set(b,x,N),q}),t.glows.headN=M.map(N=>new P(1,0,Math.sign(N)*1.2).normalize()),t.glows.tailN=w.map(N=>new P(-1,0,Math.sign(N)*1.2).normalize());let T=mo([[0,"rgba(0,0,0,.9)"],[.45,"rgba(0,0,0,.45)"],[1,"rgba(0,0,0,0)"]]),v=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],S=new P;(c.Tyre||[]).forEach(N=>{let q=N.geometry.attributes.position;for(let Q=0;Q<q.count;Q+=2){if(S.fromBufferAttribute(q,Q).applyMatrix4(N.matrixWorld),S.y>.12)continue;let te=(S.x>0?1:0)+(S.z>0?2:0);v[te][0]+=S.x,v[te][1]+=S.z,v[te][2]++}});let E=["rl","fl","rr","fr"];t.wheels={},t.contacts=v.map((N,q)=>{if(N[2]<=10)return null;let Q=new Pe(new zt(1,1),new Mt({map:T,transparent:!0,depthWrite:!1,opacity:.6}));return Q.rotation.x=-Math.PI/2,Q.scale.set(.62,.36,1),Q.position.set(N[0]/N[2],.003,N[1]/N[2]),Q.renderOrder=3,n.add(Q),t.wheels[E[q]]={pos:Q.position.clone()},Q}).filter(Boolean);let k=document.createElement("canvas");k.width=512,k.height=256;let D=k.getContext("2d"),L=(N,q,Q,te,_e)=>{D.beginPath(),D.moveTo(N+_e,q),D.arcTo(N+Q,q,N+Q,q+te,_e),D.arcTo(N+Q,q+te,N,q+te,_e),D.arcTo(N,q+te,N,q,_e),D.arcTo(N,q,N+Q,q,_e),D.closePath(),D.fill()},H=512/1.5,U=256/2.1,$=(512-H)/2,G=(256-U)/2;D.fillStyle="#fff",D.globalAlpha=.35,D.filter="blur(26px)",L($,G,H,U,40),D.globalAlpha=1,D.filter="blur(9px)",L($+6,G+4,H-12,U-8,34);let ie=new mn(k);ie.colorSpace=nt;let J=t.under=new Pe(new zt(1,1),new Mt({map:ie,color:2872947,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0,blending:Sr,blendEquation:xn,blendSrc:ki,blendDst:ki,blendSrcAlpha:ki,blendDstAlpha:ki}));J.rotation.x=-Math.PI/2,J.position.set((r.min.x+r.max.x)/2,.005,(r.min.z+r.max.z)/2),J.scale.set(h*1.5,u*2.1,1),J.renderOrder=4,n.add(J),t.cabin=new Pi(3117040,0,2.2,2),t.cabin.position.set((r.min.x+r.max.x)/2-.1,r.min.y+.75*d,0),n.add(t.cabin),t.beam=new Rs(16774364,0,9,.5,.6,1.2),t.beam.position.set(y-.2,p,0),t.beam.target.position.set(y+4,0,0),n.add(t.beam,t.beam.target),t.ring=new Pe(new ja(.9,1,64),new Mt({color:5932799,transparent:!0,opacity:0,depthWrite:!1,side:yt})),t.ring.rotation.x=-Math.PI/2,t.ring.position.set(r.max.x-.35,.01,0),n.add(t.ring),this._sentryFloor(r),this._floorTextInit(r);let oe=t.portDot=new hr(new ws({map:mo([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.9)"],[.6,"rgba(255,255,255,.3)"],[1,"rgba(255,255,255,0)"]]),color:16747008,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,toneMapped:!1})),fe=null;(c.TailLight||[]).forEach(N=>{let q=N.geometry.attributes.position,Q=new P;for(let te=0;te<q.count;te++)Q.fromBufferAttribute(q,te).applyMatrix4(N.matrixWorld),(!fe||Q.z<fe.z)&&(fe=Q.clone())}),fe&&t.anchors.port.p.copy(fe).add(new P(-.015,0,.012)),oe.scale.setScalar(.08),oe.position.copy(t.anchors.port.p),oe.renderOrder=7,n.add(oe);let Oe=t.trunkDot=oe.clone();Oe.material=oe.material.clone(),Oe.position.copy(t.anchors.trunk.p),n.add(Oe),this._applyPaint(),this._applyTheme(),t.wcRoot&&this._wcPlace(),t.scRoot&&this._scPlace(),this.renderer.shadowMap.needsUpdate=!0,t.ready=!0,t.intro=performance.now(),this.opts.onReady&&this.opts.onReady()}_handles(e,t){let n=t[this.opts.trimName===void 0?"Geodoorl2sub11Mtl":this.opts.trimName];if(!n||!n.length)return;let i=e.max.x-e.min.x,r=e.max.z-e.min.z,a=e.max.y-e.min.y,o={},c=new P,l=new P,h=new P;for(let d of n){let f=d.geometry,g=f.attributes.position,_=f.index;if(_)for(let m=0;m<_.count;m+=3){c.fromBufferAttribute(g,_.getX(m)).applyMatrix4(d.matrixWorld),l.fromBufferAttribute(g,_.getX(m+1)).applyMatrix4(d.matrixWorld),h.fromBufferAttribute(g,_.getX(m+2)).applyMatrix4(d.matrixWorld);let p=((c.x+l.x+h.x)/3-e.min.x)/i,y=((c.y+l.y+h.y)/3-e.min.y)/a,x=((c.z+l.z+h.z)/3-e.min.z)/r;if(y<.56||y>.632||x>.14&&x<.86)continue;let b=p>.455&&p<.535,M=p>.245&&p<.315&&y<.617;if(!b&&!M)continue;let w=(x<.5?"L":"R")+(M?"r":"f");(o[w]||=[]).push(c.x,c.y,c.z,l.x,l.y,l.z,h.x,h.y,h.z)}}let u=this.handleMat=new Pt({color:4869717,metalness:.85,roughness:.32,clearcoat:.6});for(let[d,f]of Object.entries(o)){if(f.length<27)continue;let g=[],_=[];for(let E=0;E<f.length;E+=9)g.push((f[E]+f[E+3]+f[E+6])/3),_.push((f[E+1]+f[E+4]+f[E+7])/3);let m=E=>{let k=[...E].sort((D,L)=>D-L);return k[k.length>>1]},p=m(g),y=m(_),x=[];for(let E=0;E<g.length;E++)Math.abs(g[E]-p)<.15&&Math.abs(_[E]-y)<.03&&x.push(...f.slice(E*9,E*9+9));if(x.length<27)continue;let b=0,M=0,w=0,A=x.length/3;for(let E=0;E<x.length;E+=3)b+=x[E],M+=x[E+1],w+=x[E+2];b/=A,M/=A,w/=A;let T=d[0]==="L"?-1:1;for(let E=0;E<x.length;E+=3)x[E]=b+(x[E]-b)*1.18,x[E+1]=M+(x[E+1]-M)*1.35,x[E+2]=w+(x[E+2]-w)*1.18+T*.004;let v=new ot;v.setAttribute("position",new He(x,3)),v.computeVertexNormals();let S=new Pe(v,u);S.castShadow=!1,this.scene.add(S)}}_hideUnderHood(e,t){let n=e.max.x-e.min.x,i=e.max.y-e.min.y,r=e.max.z-e.min.z,a=new P;(t[this.opts.trimName||"Geodoorl2sub11Mtl"]||[]).forEach(o=>{let c=o.geometry,l=c.attributes.position,h=c.index;if(!h)return;let u=f=>{a.fromBufferAttribute(l,f).applyMatrix4(o.matrixWorld);let g=(a.x-e.min.x)/n,_=(a.y-e.min.y)/i,m=(a.z-e.min.z)/r;return g>.68&&_>.5&&_<.75&&m>.2&&m<.8},d=[];for(let f=0;f<h.count;f+=3){let g=h.getX(f),_=h.getX(f+1),m=h.getX(f+2);u(g)&&u(_)&&u(m)||d.push(g,_,m)}d.length!==h.count&&(o.geometry=c.clone(),o.geometry.setIndex(d))})}_heatParts(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=new P;n.heat={seats:{fl:[],fr:[],rl:[],rr:[]},steer:[]};let c=f=>{let g=f.geometry,_=g.attributes.position,m=g.index,p=_.count,y=new Int32Array(p);for(let T=0;T<p;T++)y[T]=T;let x=T=>{for(;y[T]!==T;)y[T]=y[y[T]],T=y[T];return T},b=(T,v)=>{T=x(T),v=x(v),T!==v&&(y[T]=v)},M=new Map,w=new Float32Array(p*3);for(let T=0;T<p;T++){let v=_.getX(T).toFixed(4)+","+_.getY(T).toFixed(4)+","+_.getZ(T).toFixed(4),S=M.get(v);S===void 0?M.set(v,T):b(T,S),o.fromBufferAttribute(_,T).applyMatrix4(f.matrixWorld),w[T*3]=(o.x-e.min.x)/i,w[T*3+1]=(o.y-e.min.y)/r,w[T*3+2]=(o.z-e.min.z)/a}for(let T=0;T<m.count;T+=3)b(m.getX(T),m.getX(T+1)),b(m.getX(T),m.getX(T+2));let A=new Map;for(let T=0;T<p;T++){let v=x(T),S=A.get(v);S||A.set(v,S={lo:[9,9,9],hi:[-9,-9,-9],t:0});for(let E=0;E<3;E++)S.lo[E]=Math.min(S.lo[E],w[T*3+E]),S.hi[E]=Math.max(S.hi[E],w[T*3+E])}for(let T=0;T<m.count;T+=3)A.get(x(m.getX(T))).t++;return{find:x,F:w,comp:A}},l=(f,g)=>{let _=f.geometry,m=_.index,p={},y=[];for(let M=0;M<m.count;M+=3){let w=m.getX(M),A=m.getX(M+1),T=m.getX(M+2),v=g(w,A,T);v?(p[v]||=[]).push(w,A,T):y.push(w,A,T)}let x={};if(!Object.keys(p).length)return x;let b=f.geometry=_.clone();b.setIndex(y);for(let[M,w]of Object.entries(p)){let A=new ot;for(let[v,S]of Object.entries(b.attributes))A.setAttribute(v,S);A.setIndex(w);let T=new Pe(A,f.material.clone());T.position.copy(f.position),T.quaternion.copy(f.quaternion),T.scale.copy(f.scale),T.castShadow=f.castShadow,T.receiveShadow=f.receiveShadow,f.parent.add(T),T.updateMatrixWorld(!0),x[M]=T}return x},h=t.Seats?"Seats":this.opts.seatName||"Ln7Mtl",u=this.opts.seatSplit||.37;for(let f of[...t[h]||[]]){if(!f.geometry.index)continue;let{find:g,F:_,comp:m}=c(f),p=l(f,(y,x,b)=>{let M=(_[y*3]+_[x*3]+_[b*3])/3,w=(_[y*3+1]+_[x*3+1]+_[b*3+1])/3,A=(_[y*3+2]+_[x*3+2]+_[b*3+2])/3;if(M<.14||M>.84||w<.2)return null;let T=m.get(g(y)),v=(T.lo[0]+T.hi[0])/2>u,S=v?.04:.08;return A<.5-S?v?"fl":"rl":A>.5+S?v?"fr":"rr":null});for(let[y,x]of Object.entries(p))h==="Seats"&&(x.userData.seatMat=x.material),n.heat.seats[y].push(x),t[h].push(x)}let d=Object.assign({mat:"Georimblurlfsub01Mtl",box:[.55,.7,.45,.72,.22,.45],min:50},this.opts.steer);for(let f of[...t[d.mat]||[]]){if(!f.geometry.index)continue;let{find:g,comp:_}=c(f),m=d.box,p=new Set;for(let[x,b]of _){let M=(b.lo[0]+b.hi[0])/2,w=(b.lo[1]+b.hi[1])/2,A=(b.lo[2]+b.hi[2])/2;b.t>=d.min&&M>m[0]&&M<m[1]&&w>m[2]&&w<m[3]&&A>m[4]&&A<m[5]&&p.add(x)}let y=l(f,x=>p.has(g(x))?"steer":null);y.steer&&n.heat.steer.push(y.steer)}}_seatRims(e){let t=Object.keys(e).filter(u=>/rim/i.test(u)).flatMap(u=>e[u]),n=e.Tyre||[];if(!t.length||!n.length)return;let i=new P,r=(u,d)=>(u>0?"f":"r")+(d>0?"R":"L"),a=u=>{let d={};return u.forEach(f=>{let g=f.geometry.attributes.position;for(let _=0;_<g.count;_++){if(i.fromBufferAttribute(g,_).applyMatrix4(f.matrixWorld),!c(i.x,i.y,i.z))continue;let m=r(i.x,i.z);d[m]=Math.max(d[m]||0,Math.abs(i.z))}}),d},o={};n.forEach(u=>{let d=u.geometry.attributes.position;for(let f=0;f<d.count;f++){i.fromBufferAttribute(d,f).applyMatrix4(u.matrixWorld);let g=r(i.x,i.z),_=o[g]||={x:0,y:0,n:0};_.x+=i.x,_.y+=i.y,_.n++}});for(let u of Object.values(o))u.x/=u.n,u.y/=u.n;let c=(u,d,f)=>{let g=o[r(u,f)];return g&&Math.hypot(u-g.x,d-g.y)<.42},l=a(n),h=a(t);t.forEach(u=>{let d=u.geometry=u.geometry.clone(),f=d.attributes.position,g=new Float32Array(f.count*3);for(let p=0;p<f.count;p++)g[p*3]=f.getX(p),g[p*3+1]=f.getY(p),g[p*3+2]=f.getZ(p);d.setAttribute("position",new it(g,3));let _=d.attributes.position,m=new Se().copy(u.matrixWorld).invert();for(let p=0;p<_.count;p++){if(i.fromBufferAttribute(_,p).applyMatrix4(u.matrixWorld),!c(i.x,i.y,i.z))continue;let y=r(i.x,i.z),x=(h[y]||0)-(l[y]||0)+.004;x<=0||(i.z-=Math.sign(i.z)*x,i.applyMatrix4(m),_.setXYZ(p,i.x,i.y,i.z))}_.needsUpdate=!0,d.computeBoundingSphere(),d.computeBoundingBox()})}_regions(e,t){this._regionOn={value:new Array(11).fill(0)},this._regionPulse={value:0};let n=e.max.x-e.min.x,i=e.max.z-e.min.z,r=e.max.y-e.min.y,a=new P,o=Object.assign({door:[.23,.452,.7],frunkX:.72,trunkX:.17,doorMin:500,hoodY:.4},this.opts.regions?{}:{front:.81,rear:.2},this.opts.regions);if(o.front===void 0){let h=[[0,0],[0,0]];(t.Tyre||[]).forEach(u=>{let d=u.geometry.attributes.position;for(let f=0;f<d.count;f+=3){a.fromBufferAttribute(d,f).applyMatrix4(u.matrixWorld);let g=(a.x-e.min.x)/n,_=g>.5?0:1;h[_][0]+=g,h[_][1]++}}),o.front=h[0][1]?h[0][0]/h[0][1]:.81,o.rear=h[1][1]?h[1][0]/h[1][1]:.2}let c=(h,u,d)=>u>.5?0:Math.abs(h-o.front)<.09?d<.5?7:8:Math.abs(h-o.rear)<.09?d<.5?9:10:0,l=(h,u)=>(h||[]).forEach(d=>{let f=d.geometry.attributes.position,g=new Float32Array(f.count);for(let _=0;_<f.count;_++)a.fromBufferAttribute(f,_).applyMatrix4(d.matrixWorld),g[_]=u((a.x-e.min.x)/n,(a.y-e.min.y)/r,(a.z-e.min.z)/i);d.geometry.setAttribute("aRegion",new it(g,1)),this._patchRegion(d.material)});(t[this.opts.paintName||"Paint"]||[]).forEach(h=>{let u=h.geometry,d=u.attributes.position,f=u.index,g=d.count;if(/^HoodPatch/.test(h.name)){u.setAttribute("aRegion",new it(new Float32Array(g).fill(1),1)),u.setAttribute("aTrunk",new it(new Float32Array(g),1)),this._patchRegion(h.material);return}let _=new Int32Array(g);for(let E=0;E<g;E++)_[E]=E;let m=E=>{for(;_[E]!==E;)_[E]=_[_[E]],E=_[E];return E},p=(E,k)=>{E=m(E),k=m(k),E!==k&&(_[E]=k)},y=new Map;for(let E=0;E<g;E++){let k=d.getX(E).toFixed(4)+","+d.getY(E).toFixed(4)+","+d.getZ(E).toFixed(4),D=y.get(k);D===void 0?y.set(k,E):p(E,D)}if(f)for(let E=0;E<f.count;E+=3)p(f.getX(E),f.getX(E+1)),p(f.getX(E),f.getX(E+2));let x=new Float32Array(g*3),b=new Map;for(let E=0;E<g;E++){a.fromBufferAttribute(d,E).applyMatrix4(h.matrixWorld);let k=(a.x-e.min.x)/n,D=(a.y-e.min.y)/r,L=(a.z-e.min.z)/i;x[E*3]=k,x[E*3+1]=D,x[E*3+2]=L;let H=m(E),U=b.get(H);U||b.set(H,U={n:0,x:0,y:0,z:0,x0:9,x1:-9}),U.n++,U.x+=k,U.y+=D,U.z+=L,U.x0=Math.min(U.x0,k),U.x1=Math.max(U.x1,k)}let M=new Map,w=null,A=0;for(let[E,k]of b){let D=k.x/k.n,L=k.y/k.n,H=k.z/k.n;k.n<g*.4&&D>o.frunkX&&L>o.hoodY&&H>.2&&H<.8&&k.n>A&&(w=E,A=k.n)}for(let[E,k]of b){let D=k.x/k.n,L=k.y/k.n,H=k.z/k.n;if(k.n>g*.4)M.set(E,"body");else if(o.frunkBox&&D>o.frunkBox[0]&&D<o.frunkBox[1]&&L>o.frunkBox[2]&&L<o.frunkBox[3]&&H>o.frunkBox[4]&&H<o.frunkBox[5])M.set(E,"frunk");else if(k.n<300&&L<.62&&(Math.abs(D-o.door[1])<.025||Math.abs(D-o.door[2])<.025))M.set(E,"latch");else if(E!==w&&k.n<2e3&&D>o.frunkX&&L>.5&&H>.2&&H<.8)M.set(E,"latch");else if(E===w||k.n>200&&D>o.frunkX&&L>o.hoodY&&H>.2&&H<.8)M.set(E,"frunk");else if(k.n>o.doorMin&&(H<.2||H>.8)&&L>.3&&L<.6&&D>o.door[0]&&D<o.door[2]){let U=H<.5?"L":"R";M.set(E,k.x0<o.door[1]-.03&&k.x1>o.door[1]+.03?"door"+U:(D>o.door[1]?"front":"rear")+U)}else M.set(E,"")}let T=null;if(o.doorSplit==="mesh"&&f){let E=new Int32Array(g);for(let L=0;L<g;L++)E[L]=L;let k=L=>{for(;E[L]!==L;)E[L]=E[E[L]],L=E[L];return L};for(let L=0;L<f.count;L+=3){let H=k(f.getX(L)),U=k(f.getX(L+1)),$=k(f.getX(L+2));H!==U&&(E[H]=U);let G=k(U),ie=k($);G!==ie&&(E[G]=ie)}let D=new Map;for(let L=0;L<g;L++){let H=k(L),U=D.get(H)||D.set(H,[0,0]).get(H);U[0]+=x[L*3],U[1]++}T=new Float32Array(g);for(let L=0;L<g;L++){let H=D.get(k(L));T[L]=H[0]/H[1]}}let v=new Float32Array(g);for(let E=0;E<g;E++){let k=T?T[E]:x[E*3],D=M.get(m(E)),L=o.frunkVtxBox;if(L&&(D==="body"||D==="")&&x[E*3]>L[0]&&x[E*3]<L[1]&&x[E*3+1]>L[2]&&x[E*3+1]<L[3]&&x[E*3+2]>L[4]&&x[E*3+2]<L[5]){v[E]=1;continue}v[E]=D==="frunk"?1:D==="frontL"?3:D==="rearL"?4:D==="frontR"?5:D==="rearR"?6:D==="doorL"?k>o.door[1]?3:4:D==="doorR"?k>o.door[1]?5:6:0}u.setAttribute("aRegion",new it(v,1));let S=new Float32Array(g);for(let E=0;E<g;E++){let k=M.get(m(E));S[E]=k==="body"||k===""?1:0}if(u.setAttribute("aTrunk",new it(S,1)),f){let E=[];for(let k=0;k<f.count;k+=3)M.get(m(f.getX(k)))!=="latch"&&E.push(f.getX(k),f.getX(k+1),f.getX(k+2));u.setIndex(E)}this._patchRegion(h.material)}),l(t.Tyre,c),Object.keys(t).filter(h=>/rim/i.test(h)).forEach(h=>l(t[h],c))}_pieces(e,t,n,i){let r=[];return(e[n]||[]).slice().forEach(a=>{let o=nf(a,t,i);o&&(o!==a&&e[n].push(o),r.push(o))}),r}_trimStandard(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=y=>y.forEach(x=>{x.visible=!1}),c=[.95,1.01,.42,.5,.24,.76];o(this._pieces(t,e,"HeadLight",y=>qt(y,c))),o(this._pieces(t,e,"black_base",y=>qt(y,c))),this._pieces(t,e,"GlassLamp",y=>qt(y,c)).forEach(y=>{y.material=this.paintMat,y.castShadow=!0});let l=[.88,.975,.355,.425,.07,.215];for(let y of[l,po(l)]){for(let x of["black_base","chrome","HeadLight"])o(this._pieces(t,e,x,b=>qt(b,y)));this._pieces(t,e,"GlassLamp",x=>qt(x,y)).forEach(x=>{x.material=this.paintMat,x.castShadow=!0})}let h=[-.01,.1,.57,.71,.1,.9],u=y=>y>.27&&y<.73,d=.655;o(this._pieces(t,e,"TailLight",(y,x,b,M)=>u(M)));let f=new Pt({name:"RearStrip",color:328966,roughness:.3,metalness:0,clearcoat:.4,clearcoatRoughness:.2,envMapIntensity:.22}),g=new Ct({name:"RearBand",color:1776671,roughness:.62,metalness:0,envMapIntensity:.3}),_=this._pieces(t,e,"GlassLamp",(y,x,b,M)=>qt(y,h)&&u(M)&&b>=d);_.forEach(y=>{y.material=f});let m=this._rearLetters(e,_);if(m){let y=(m[0]+(m[1]-m[0])*.56-e.min.y)/r;this._pieces(t,e,"GlassLamp",(x,b,M,w)=>qt(x,h)&&u(w)&&M>=d&&M<y).forEach(x=>{x.material=g})}this._pieces(t,e,"GlassLamp",(y,x,b,M)=>qt(y,h)&&u(M)&&b<d).forEach(y=>{y.material=this.paintMat,y.castShadow=!0}),this._rearLamps(e,t),o(this._pieces(t,e,"chrome",y=>qt(y,[.02,.07,.62,.66,.3,.7]))),o(this._pieces(t,e,"chrome",y=>qt(y,[-.01,.05,.46,.51,.6,.8]))),o(t.black222||[]),o(this._pieces(t,e,"Rim",y=>y.n<300&&y.hi[1]<.5));let p=new Set;(t.Rim||[]).forEach(y=>fo(y,e).list.forEach(x=>{if(p.has(x)||x.n<300||x.hi[1]>.5||x.lo[2]>.25&&x.hi[2]<.75)return;p.add(x);let b=x.hi[2]<.5,M=(x.hi[1]-x.lo[1])*r/2,w=e.min.x+(x.lo[0]+x.hi[0])/2*i,A=e.min.y+(x.lo[1]+x.hi[1])/2*r,T=e.min.z+(b?x.lo[2]:x.hi[2])*a+(b?-.006:.006),v=(t.Tyre||[])[0],S=v?new wt().setFromObject(v):null,E=S?(S.max.y-S.min.y)/2*.718:M*.9,k=rf(E,Math.max(E,M*1.05),v&&v.material);k.userData.gft={cr:E,rad:M,tyreR:S?(S.max.y-S.min.y)/2:0},k.position.set(w,A,T),b&&(k.rotation.y=Math.PI),this.scene.add(k),(n.covers||=[]).push(k)}))}_rearLamps(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z,o=new Mr;if(!n.car||!(t.GlassLamp||[]).length)return;n.car.updateMatrixWorld(!0);for(let m of["RearLightBar","TailLight"])(t[m]||[]).forEach(p=>{p.visible=!1});let c=m=>{for(;m;m=m.parent)if(!m.visible)return!1;return!0},l=(m,p)=>{o.set(new P(e.min.x-1,m,p),new P(1,0,0));let y=o.intersectObject(n.car,!0).find(x=>x.object.isMesh&&c(x.object));return y&&y.point.x<e.min.x+.09*i?y.point.x:null},h=(m,p,y)=>{let x=m.map((M,w)=>[M-m[0],p[w]]).filter(M=>M[1]!=null),b=null;for(let M=0;M<3&&x.length>=4;M++){let w=0,A=0,T=0,v=0,S=0,E=0,k=0,D=x.length;for(let[J,oe]of x){let fe=J*J;w+=J,A+=fe,T+=fe*J,v+=fe*fe,S+=oe,E+=oe*J,k+=oe*fe}let L=y?[[D,w,0,S],[w,A,0,E],[0,0,1,0]]:[[D,w,A,S],[w,A,T,E],[A,T,v,k]];for(let J=0;J<3;J++){let oe=J;for(let fe=J+1;fe<3;fe++)Math.abs(L[fe][J])>Math.abs(L[oe][J])&&(oe=fe);if([L[J],L[oe]]=[L[oe],L[J]],Math.abs(L[J][J])<1e-12)return b;for(let fe=0;fe<3;fe++)if(fe!==J){let Oe=L[fe][J]/L[J][J];for(let N=J;N<4;N++)L[fe][N]-=Oe*L[J][N]}}let H=L[0][3]/L[0][0],U=L[1][3]/L[1][1],$=L[2][3]/L[2][2],G=m[0];b=J=>H+U*(J-G)+$*(J-G)*(J-G);let ie=x.filter(([J,oe])=>Math.abs(oe-(H+U*J+$*J*J))<.012);if(ie.length===x.length)break;x=ie}return b},u=new Ct({name:"TailBand",color:13112347,roughness:.3,metalness:0,emissive:new be(16719904),emissiveIntensity:0,side:yt});(n.lightMats||={}).TailLight=(n.lightMats.TailLight||[]).concat(u),n.tailBands=[];let d=12,f=.006,g=m=>e.min.y+m*r,_=m=>{let p=m.filter(y=>y!=null&&isFinite(y)).sort((y,x)=>y-x);return p.length?p[p.length>>1]:0};for(let m of[0,1]){let p=N=>e.min.z+(m?1-N:N)*a,y=[],x=[],b=(N,q)=>{let Q=y.length/3;for(let te=0;te<N.length;te++)y.push(...N[te],...q[te]);for(let te=0;te+1<N.length;te++){let _e=Q+te*2;x.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}},E=Array.from({length:d+1},(N,q)=>g(.598+.0635*q/d)),k=Array.from({length:d+1},(N,q)=>p(.141+(.214-.141)*q/d)),D=p(.141),L=.0105*a,H=g(.65),U=.0115*r,$=h(E,E.map(N=>l(N,D))),G=_(E.map(N=>{let q=l(N,D-L),Q=l(N,D+L);return q!=null&&Q!=null?(Q-q)/(2*L):null}));$&&b(E.map(N=>[$(N)-G*L-f,N,D-L]),E.map(N=>[$(N)+G*L-f,N,D+L]));let ie=h(k,k.map(N=>l(H,N)),!0),J=_(k.map(N=>{let q=l(H-U,N),Q=l(H+U,N);return q!=null&&Q!=null?(Q-q)/(2*U):null})),oe=Math.max(-.3,Math.min(.3,J));if(ie&&b(k.map(N=>[ie(N)-oe*U-f-.012,H-U,N]),k.map(N=>[ie(N)+oe*U-f-.012,H+U,N])),!x.length)continue;let fe=new ot;fe.setAttribute("position",new He(y,3)),fe.setIndex(x),fe.computeVertexNormals();let Oe=new Pe(fe,u);Oe.castShadow=!1,Oe.renderOrder=2,this.scene.add(Oe),n.tailBands.push(Oe)}}_rearLetters(e,t){if(!t.length)return null;let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=(e.min.z+e.max.z)/2,o=new Mr;t.forEach(M=>M.updateMatrixWorld(!0));let c=M=>(o.set(new P(e.min.x-1,M,a),new P(1,0,0)),o.intersectObjects(t,!1)[0]),l=null,h=null;for(let M=0;M<=80;M++){let w=e.min.y+(.55+.2*M/80)*r;c(w)&&(l==null&&(l=w),h=w)}if(l==null||h-l<.012)return null;let u=c(l+(h-l)*.78);if(!u||!u.face)return[l,h];let d=u.face.normal.clone().transformDirection(u.object.matrixWorld);d.x>0&&d.negate();let f=document.createElement("canvas");f.width=1024,f.height=64;let g=f.getContext("2d");g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle",g.font='600 58px "Helvetica Neue", Helvetica, Arial, sans-serif',"TESLA".split("").forEach((M,w)=>g.fillText(M,80+w*216,35));let _=new mn(f);_.colorSpace=nt,_.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let m=.34*i/4.79,p=Math.min(m/16,(h-l)*.4),y=new Pe(new zt(m,p),new Ct({name:"RearLetters",map:_,transparent:!0,color:11843518,roughness:.4,metalness:.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),x=new P(0,0,1),b=new P().crossVectors(d,x).normalize();return y.quaternion.setFromRotationMatrix(new Se().makeBasis(x,b,d)),y.position.copy(u.point).addScaledVector(d,.003),y.castShadow=!1,y.renderOrder=2,this.scene.add(y),n.rearText=y,[l,h]}_plates(e,t){let n=this.G,i=e.max.x-e.min.x,r=e.max.y-e.min.y,a=e.max.z-e.min.z;n.plates=[],(t["04_-_Default"]||[]).forEach(o=>{let c=fo(o,e),l=c.F;c.list.forEach(h=>{let u=h.lo[0]>.9,d=h.hi[0]<.1;if(!u&&!d||h.hi[2]-h.lo[2]<.15||h.hi[1]-h.lo[1]>.15)return;let f=0,g=0,_=0,m=0,p=0;for(let U=0;U<l.length/3;U++){if(c.of(U)!==h)continue;let $=l[U*3],G=l[U*3+1];f++,_+=$,g+=G,m+=G*G,p+=$*G}let y=f*m-g*g,x=Math.abs(y)>1e-9?(f*p-_*g)/y:0,b=(_-x*g)/f,M=0;for(let U=0;U<l.length/3;U++){if(c.of(U)!==h)continue;let $=(l[U*3]-(b+x*l[U*3+1]))*(u?1:-1);$>M&&(M=$)}let w=(u?1:-1)*(M*i+.012),A=U=>e.min.x+(b+x*U)*i+w,T=U=>e.min.y+U*r,v=U=>e.min.z+U*a,S=h.lo[1],E=h.hi[1],k=u?h.hi[2]:h.lo[2],D=u?h.lo[2]:h.hi[2],L=new ot;L.setAttribute("position",new He([A(S),T(S),v(k),A(S),T(S),v(D),A(E),T(E),v(D),A(E),T(E),v(k)],3)),L.setAttribute("uv",new He([0,0,1,0,1,1,0,1],2)),L.setIndex(u?[0,1,2,0,2,3]:[0,2,1,0,3,2]),L.computeVertexNormals();let H=new Pe(L,this._plateMat||=new Ct({roughness:.5,metalness:0,side:yt}));H.visible=!1,H.castShadow=!1,this.scene.add(H),n.plates.push(H)})}),this._plateDraw()}setPlate(e,t){let n=(e||"")+"|"+(t||"");n!==this._plateKey&&(this._plateKey=n,this._plateText=e||"",this._plateCountry=t||"",this._plateDraw())}_plateDraw(){let e=this.G;if(!e.plates||!this._plateMat)return;let t=!!(this._plateText&&String(this._plateText).trim());if(t){let n=new mn(of(this._plateText,this._plateCountry));n.colorSpace=nt,n.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this._plateMat.map&&this._plateMat.map.dispose(),this._plateMat.map=n,this._plateMat.needsUpdate=!0}e.plates.forEach(n=>{n.visible=t}),e.reflNeed=3}_openParts(e,t){let n=this.G,i=this.opts.parts,r=e.max.x-e.min.x,a=e.max.y-e.min.y,o=e.max.z-e.min.z,c=this.opts.paintName||"Paint",l=new Ct({name:"PanelInside",color:1710877,roughness:.85,side:vt}),h=this._hoodInside=new Ct({name:"HoodInside",color:13619668,roughness:.55,side:vt}),u=(g,_,m,p)=>!g||(!g.x||_>g.x[0]&&_<g.x[1])&&(!g.y||m>g.y[0]&&m<g.y[1])&&(!g.z||p>g.z[0]&&p<g.z[1]),d=(g,_,m)=>new P(e.min.x+g*r,e.min.y+_*a,e.min.z+m*o);n.parts=[];let f=(g,_,m,p,y)=>{if(!_)return;for(let[M,w]of _.hide||[])this._pieces(t,e,M,A=>qt(A,w)).forEach(A=>{A.visible=!1});let x=new Ft;x.name="hinge_"+g,m?x.position.set(e.min.x+_.hinge[0]*r,0,e.min.z+(m>0?1-_.hinge[1]:_.hinge[1])*o):x.position.set(e.min.x+_.hinge[0]*r,e.min.y+_.hinge[1]*a,(e.min.z+e.max.z)/2),this.scene.add(x),x.updateMatrixWorld(!0);let b=0;for(let[M,w,A]of _.pick){let T=m>0?po(w):w;this._pieces(t,e,M,(v,S,E,k)=>(qt(v,T)||!m&&qt(v,po(T)))&&u(A,S,E,m>0?1-k:k)).forEach(v=>{if(x.attach(v),b++,M!==c||v.material!==this.paintMat)return;let S=new Pe(v.geometry,g==="frunk"?h:l);S.castShadow=!1,S.receiveShadow=!0,v.add(S);let E=v.geometry.attributes.aRegion,k=v.geometry.index;if(p&&E&&k){for(let D=0;D<k.count;D++)E.array[k.getX(D)]=p;E.needsUpdate=!0}})}if(!b){this.scene.remove(x);return}g==="trunk"&&n.rearText&&x.attach(n.rearText),n.parts.push({key:g,pivot:x,axis:m?"y":"z",max:Gn.degToRad(_.angle)*(m||_.dir||1),cur:0,light:y})};if(f("frunk",i.hood,0,1,d(.86,.62,.5)),f("trunk",i.gate,0,2,d(.13,.66,.5)),f("df",i.door_f,-1,3,d(.56,.68,.34)),f("dr",i.door_r,-1,4,d(.36,.68,.34)),f("pf",i.door_f,1,5,d(.56,.68,.66)),f("pr",i.door_r,1,6,d(.36,.68,.66)),n.gatePart=n.parts.some(g=>g.key==="trunk"),n.parts.length&&(n.courtesy=new Pi(16774116,0,3.4,1.4),n.courtesy.position.copy(d(.45,.68,.5)),this.scene.add(n.courtesy)),i.hood&&i.hood.tub&&n.parts.some(g=>g.key==="frunk")){let[g,_,m,p,y,x]=i.hood.tub,b=d(g,_,.5),M=d(m,p,.5),w=af(b.distanceTo(M),(x-y)*o);w.position.copy(b).add(M).multiplyScalar(.5),w.rotation.z=Math.atan2(M.y-b.y,M.x-b.x),this.scene.add(w),n.tub=w}n.gatePart&&(t[c]||[]).forEach(g=>{let _=g.geometry.attributes.aTrunk;_&&(_.array.fill(0),_.needsUpdate=!0)})}_partsFrame(e){let t=this.G,n=this.state.open||{};if(!t.parts||!t.parts.length)return!1;let i=Math.min(.1,(e-(this._partsAt||e))/1e3);this._partsAt=e;let r=!1,a=0,o=0,c=this._lightAt||=new P;c.set(0,0,0);for(let l of t.parts){let h=n[l.key]?1:0;l.cur!==h&&(l.cur+=Math.sign(h-l.cur)*Math.min(Math.abs(h-l.cur),i/.8),l.pivot.rotation[l.axis]=l.max*l.cur*l.cur*(3-2*l.cur),r=!0),a=Math.max(a,l.cur*(l.key==="frunk"?.45:1)),l.light&&l.cur>0&&(c.addScaledVector(l.light,l.cur),o+=l.cur)}return r&&(this.renderer.shadowMap.needsUpdate=!0,t.reflNeed=3,t.courtesy&&(o>0&&t.courtesy.position.copy(c).multiplyScalar(1/o),t.courtesy.intensity=Math.min(1,o)*(this.state.dark?2.6:1.8)),this._openK=a*a*(3-2*a),!t.userAt&&!t.homing&&!t.intro&&this.goHome(!0)),r}_patchRegion(e){if(!e||e.userData.regionPatched)return;e.userData.regionPatched=!0;let t=this._regionOn,n=this._regionPulse,i=this.G.box,r={value:i.min.clone()},a={value:i.getSize(new P)};e.onBeforeCompile=o=>{o.uniforms.uRegionOn=t,o.uniforms.uRegionPulse=n,o.uniforms.uBoxMin=r,o.uniforms.uBoxSize=a,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
`+Bx).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ int rg = int(vRegion + .5); if ((rg > 0 && rg < 11 && uRegionOn[rg] > .5) || (uRegionOn[2] > .5 && vTrunk > .5 && gftTrunk(vF) > 0.0)) { gftHL = 1.0; totalEmissiveRadiance += vec3(1.0, .36, .0) * uRegionPulse * .5; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, .42, .02), uRegionPulse * .6); } }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, .5, .08), gftHL * uRegionPulse * .55);`).replace("void main() {",`void main() {
float gftHL = 0.0;`)},e.customProgramCacheKey=()=>"gft-region",e.needsUpdate=!0}setInterior(e){this.state.interior!==e&&(this.state.interior=e,this._applyInterior())}_applyInterior(){let e=this.G;if(!e.mats||!e.box)return;if(e.mats.Seats){let c=this.state.interior!=="black";e.mats.Seats.forEach(l=>{l.userData.seatMat||(l.material=l.userData.seatMat=l.material.clone()),l.material.color.set(c?14210510:1776413),l.material.roughness=c?.55:.5,l.material.userData.heatBase=l.material.color.getHex(),l.material.userData.heatLit=!0});return}let t=this.state.interior==="black",n=e.box,i=n.max.x-n.min.x,r=n.max.y-n.min.y,a=new P,o=(c,l)=>(e.mats[c]||[]).forEach(h=>{let u=h.geometry,d=u.attributes.position;if(!h.userData.cabin){let y=new Float32Array(d.count);for(let x=0;x<d.count;x++){a.fromBufferAttribute(d,x).applyMatrix4(h.matrixWorld);let b=(a.x-n.min.x)/i,M=(a.y-n.min.y)/r;y[x]=b>.14&&b<.84&&M>.2?1:0}h.userData.cabin=y,h.material=h.material.clone()}let f=h.material.color,g=new be(l),_=new Float32Array(d.count*3),m=h.userData.cabin,p=[Math.min(1,g.r/Math.max(f.r,.001)),Math.min(1,g.g/Math.max(f.g,.001)),Math.min(1,g.b/Math.max(f.b,.001))];for(let y=0;y<d.count;y++){let x=t&&m[y];_[y*3]=x?p[0]:1,_[y*3+1]=x?p[1]:1,_[y*3+2]=x?p[2]:1}u.setAttribute("color",new it(_,3)),h.material.vertexColors=!0,h.material.needsUpdate=!0});o("Ln7Mtl",1842206),o("Geodoorl2intsub651Mtl",2500394),e.reflNeed=3}setPaint(e){this.state.paint!==e&&(this.state.paint=e,this._applyPaint())}_applyPaint(){if(!this.paintMat)return;let e=this.state.paint;this.paintMat.color.set(e.hex),this.paintMat.metalness=e.m,this.paintMat.roughness=e.r,this.paintMat.envMapIntensity=e.light?1:1.25,this.paintMat.clearcoat=1,this.paintMat.clearcoatRoughness=.04,this.paintMat.needsUpdate=!0,this._hoodInside&&this._hoodInside.color.set(e.hex).multiplyScalar(.82),this.G.reflNeed=3}setTheme(e){this.state.dark===e&&this._themed||(this._themed=!!this.G.ground&&!!this.G.box,this.state.dark=e,this._applyTheme())}_applyTheme(){this._floorTextDraw();let e=this.G,t=this.state.dark;e.ground&&(this._applyPaint(),e.ground.material.opacity=t?.5:.22,e.blob.material.opacity=t?1:.7,this.hemi.intensity=t?.35:.7,this.sun.intensity=t?1.2:1.7,this.renderer.toneMappingExposure=t?.9:1,e.refl.material.uniforms.uStrength.value=t?.6:.38,(e.contacts||[]).forEach(n=>n.material.opacity=t?.85:.55),this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3)}_sentryFloor(e){let t=this.G,n=t.wheels&&t.wheels.fl,i=t.wheels&&t.wheels.fr;if(!n||!i)return;let r=(n.pos.x+i.pos.x)/2,a=Math.abs(n.pos.z-i.pos.z)-.34,o=Math.min(r+.55,e.max.x-.5),c=(n.pos.z+i.pos.z)/2,l=new zt(2,a),h=new Wt({uniforms:{uLight:{value:new ne(o,c)},uDir:{value:1},uOn:{value:0},uDark:{value:1},uH:{value:.3}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Sr,blendEquation:xn,blendSrc:ki,blendDst:ir,vertexShader:`#include <common>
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
        }`}),u=t.sentry=new Pe(l,h);u.rotation.x=-Math.PI/2,u.position.set(o,.006,c),u.renderOrder=5,this.scene.add(u),t.sentryZ=[c-a/2+.28,c+a/2-.28],t.sentryAxleX=r;let d=t.under.material,f=this._underMask={value:0},g={value:o};d.onBeforeCompile=_=>{_.uniforms.uMask=f,_.uniforms.uMaskX=g,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying float vWX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWX = (modelMatrix * vec4(transformed, 1.0)).x;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform float uMask; uniform float uMaskX; varying float vWX;`).replace("#include <premultiplied_alpha_fragment>",`#include <premultiplied_alpha_fragment>
gl_FragColor *= mix(1.0, smoothstep(.75, 1.15, abs(vWX - uMaskX)), uMask);`)},d.customProgramCacheKey=()=>"gft-under-mask",d.needsUpdate=!0}setCarState(e){Object.assign(this.state,e)}setWallConnector(e){let t=this.state.wc||{};this.state.wc=e,e.show&&!this.G.wcReq&&this._loadWC(),(t.show!==e.show||t.connected!==e.connected)&&this._wcApply()}_loadWC(){let e=this.G;e.wcReq=!0;let t=new Ls;t.setMeshoptDecoder(uo);let n=a=>{e.wcRoot=a.scene,this._wcPlace()},i=a=>console.error("Garage for Tesla: wall connector",a),r=typeof window<"u"&&window.GFT_WC_GLB_B64;r?t.parse(Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer,"",n,i):this.opts.wcUrl&&t.load(this.opts.wcUrl,n,void 0,i)}_wcPortSpot(){let e=this.G,t=e.box,n=t.max.x-t.min.x,i=t.max.y-t.min.y,r=t.max.z-t.min.z,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P,d=new P,f=0,g=this.opts.wcPortMat||"TailLight",_=this.opts.wcPortMat?0:.075;if((e.mats[g]||[]).forEach(x=>{let b=x.geometry.attributes.position,M=x.geometry.index,w=M?M.count:b.count,A=T=>M?M.getX(T):T;for(let T=0;T+2<w;T+=3){a.fromBufferAttribute(b,A(T)).applyMatrix4(x.matrixWorld),o.fromBufferAttribute(b,A(T+1)).applyMatrix4(x.matrixWorld),c.fromBufferAttribute(b,A(T+2)).applyMatrix4(x.matrixWorld),l.subVectors(o,a).cross(c.clone().sub(a));let v=l.length()/2;if(!v)continue;l.normalize(),h.copy(a).add(o).add(c).divideScalar(3);let S=(h.x-t.min.x)/n,E=(h.y-t.min.y)/i;(h.z-t.min.z)/r<.5&&S<.2&&S>_&&E>.5&&l.z<-.85&&(u.addScaledVector(h,v),d.addScaledVector(l,v),f+=v)}}),!f)return{p:e.anchors.port.p.clone(),n:e.anchors.port.n.clone().setY(0).normalize()};let m=d.setY(0).normalize(),p=u.divideScalar(f),y=this.opts.wcPort;if(y){let x=new P(-m.z,0,m.x);x.x<0&&x.negate(),p.addScaledVector(x,y[0]),p.y+=y[1]}return{p:p.addScaledVector(m,.002),n:m}}_wcPlace(){let e=this.G,t=e.wcRoot;if(!t||!e.box||e.wc)return;let n=e.box,i=y=>t.getObjectByName(y),r=i("wallConnector"),a=i("handle"),o=i("coil"),c=i("led"),l=i("handleBody"),h=i("wcFace");if(!r||!a||!o||!c||!l||!h){console.error("Garage for Tesla: wall connector model incomplete");return}t.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),t.position.set(n.min.x+.12,0,n.min.z-.42),t.rotation.y=Math.atan2(.88,.47),this.scene.add(t),t.updateMatrixWorld(!0);let u=y=>{let x=y.geometry;return x.boundingBox||x.computeBoundingBox(),x.boundingBox.clone().applyMatrix4(y.matrix)},d=u(c),f=(d.min.x+d.max.x)/2,g=d.max.y-d.min.y,_=[];for(let y=0;y<7;y++){let x=new Pe(new Fn(.0045,g/7*.82,.002),new Mt({color:2764595,toneMapped:!1}));x.position.set(f,d.max.y-(y+.5)*g/7,d.max.z+4e-4),r.add(x),_.push(x)}c.visible=!1;let m=u(h),p=u(l);e.wc={R:t,wc:r,handle:a,coil:o,leds:_,cin:new P(0,m.min.y+.004,.05),cout:new P(0,p.min.y,0),home:{parent:a.parent,p:a.position.clone(),q:a.quaternion.clone(),s:a.scale.clone()},port:e.portSpot||=this._wcPortSpot(),mat:o.material},this._wcApply()}_wcApply(){let e=this.G,t=e.wc,n=this.state.wc||{};if(!t)return;t.R.visible=!!n.show;let i=!!(n.show&&n.connected),r=t.handle;if(t.tube&&(this.scene.remove(t.tube),t.tube.geometry.dispose(),t.tube=null),i){let a=t.port.n.clone().add(new P(0,-.06,0)).normalize();this.scene.attach(r),r.scale.copy(t.home.s),r.position.copy(t.port.p).addScaledVector(a,-.05),r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().negate()),r.updateMatrixWorld(!0),t.R.updateMatrixWorld(!0);let o=t.wc.localToWorld(t.cin.clone()),c=r.localToWorld(t.cout.clone()),l=.0115,h=c.clone().sub(o).setY(0).normalize(),u=new P(-h.z,0,h.x),d=t.port.n,f=o.clone().add(c).multiplyScalar(.5),g=(p,y,x)=>new P(p,y,x),_=[o,o.clone().add(g(0,-.22,0)),g(o.x,.18,o.z).addScaledVector(h,.05),g(o.x,l,o.z).addScaledVector(h,.22),g(f.x,l,f.z).addScaledVector(u,.12),g(c.x,l,c.z).addScaledVector(d,.3).addScaledVector(u,-.05),g(c.x,.25,c.z).addScaledVector(d,.17),c.clone().addScaledVector(a,.12).add(g(0,-.1,0)),c.clone().addScaledVector(a,.06),c],m=t.tube=new Pe(new xr(new Es(_,!1,"centripetal"),220,.0105,8,!1),t.mat);m.castShadow=!0,m.receiveShadow=!0,this.scene.add(m)}else r.parent!==t.home.parent&&(t.home.parent.add(r),r.position.copy(t.home.p),r.quaternion.copy(t.home.q),r.scale.copy(t.home.s));t.coil.visible=!i,this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3}setSupercharger(e){let t=this.state.sc||{};this.state.sc=e,e.show&&!this.G.scReq&&this._loadSC(),t.show!==e.show&&this._scApply()}_loadSC(){let e=this.G;e.scReq=!0;let t=new Ls;t.setMeshoptDecoder(uo);let n=a=>{e.scRoot=a.scene,this._scPlace()},i=a=>console.error("Garage for Tesla: supercharger",a),r=typeof window<"u"&&window.GFT_SC_GLB_B64;r?t.parse(Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer,"",n,i):this.opts.scUrl&&t.load(this.opts.scUrl,n,void 0,i)}_scPlace(){let e=this.G,t=e.scRoot;if(!t||!e.box||e.sc)return;let n=e.box,i=m=>t.getObjectByName(m),r=i("scHandle"),a=i("scHandleBody"),o=i("scCable"),c=i("scExit");if(!r||!a||!o||!c){console.error("Garage for Tesla: supercharger model incomplete");return}t.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)});let l=this.opts.scSpot||[.05,.8,62];t.position.set(n.min.x+l[0],0,n.min.z-l[1]),t.rotation.y=l[2]*Math.PI/180,t.scale.x=1,this.scene.add(t),t.updateMatrixWorld(!0);let h=e.portSpot||=this._wcPortSpot(),u=c.getWorldPosition(new P),d=t.worldToLocal(u.clone());if(d.x=-d.x,t.localToWorld(d),d.distanceTo(h.p)<u.distanceTo(h.p)){t.scale.x=-1;let m=i("scLogo");m&&(m.scale.x=-m.scale.x),t.updateMatrixWorld(!0)}let f=a.geometry;f.boundingBox||f.computeBoundingBox();let g=f.boundingBox.clone().applyMatrix4(a.matrix),_=new wt().setFromObject(c);e.sc={R:t,handle:r,cable:o,exit:c,top:new P((_.min.x+_.max.x)/2,_.min.y+.02,(_.min.z+_.max.z)/2),cout:new P(0,g.min.y,0),home:{parent:r.parent,p:r.position.clone(),q:r.quaternion.clone(),s:r.scale.clone()},port:h,mat:o.material},this._scApply()}_scApply(){let e=this.G,t=e.sc,n=this.state.sc||{};if(!t)return;t.R.visible=!!n.show;let i=t.handle;if(t.tube&&(this.scene.remove(t.tube),t.tube.geometry.dispose(),t.tube=null),n.show){let r=t.port.n.clone().add(new P(0,-.06,0)).normalize(),a=i.getWorldScale(new P);this.scene.attach(i),i.scale.set(Math.abs(a.x),Math.abs(a.y),Math.abs(a.z)),i.position.copy(t.port.p).addScaledVector(r,-.05),i.quaternion.setFromUnitVectors(new P(0,1,0),r.clone().negate()),i.updateMatrixWorld(!0);let o=t.top,c=i.localToWorld(t.cout.clone()),l=(_,m,p)=>new P(_,m,p),h=o.clone().sub(t.R.position).setY(0).normalize(),u=o.clone().add(c).multiplyScalar(.5),d=Math.min(o.y,c.y)-.5,f=[o,o.clone().addScaledVector(h,.07).add(l(0,-.08,0)),o.clone().addScaledVector(h,.12).add(l(0,-.45,0)),l(u.x,d,u.z).addScaledVector(h,.1),c.clone().addScaledVector(r,.18).add(l(0,-.16,0)),c.clone().addScaledVector(r,.07),c],g=t.tube=new Pe(new xr(new Es(f,!1,"centripetal"),200,.018,10,!1),t.mat);g.castShadow=!0,g.receiveShadow=!0,this.scene.add(g)}else i.parent!==t.home.parent&&(t.home.parent.add(i),i.position.copy(t.home.p),i.quaternion.copy(t.home.q),i.scale.copy(t.home.s));t.cable.visible=!n.show,this.renderer.shadowMap.needsUpdate=!0,e.reflNeed=3}_wcLeds(e){let t=this.G.wc,n=this.state.wc;if(!t||!n||!n.show)return!1;let i=n.led||"standby",r=[.16,.18,.2],a=[.24,.9,.5],o=[.23,.55,1],c=[1,.23,.19],l=Math.floor(e*2)%2===0;return t.leds.forEach((h,u)=>{let d=r,f=1;i==="standby"?u===0&&(d=a):i==="blue"?u===3&&(d=o):i==="error"?u===0&&l&&(d=c):(d=a,f=.3+.7*Math.max(0,Math.cos(2*Math.PI*(u/7-e%1.4/1.4)))),h.material.color.setRGB(d[0]*f,d[1]*f,d[2]*f)}),i==="charge"||i==="error"}_floorTextInit(e){let t=this.G,n=e.max.x-e.min.x,i=e.max.z-e.min.z,r=document.createElement("canvas");r.width=2048,r.height=512;let a=new mn(r);a.colorSpace=nt,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let o=3,c=o*r.height/r.width,l=t.ftext=new Pe(new zt(o,c),new Mt({map:a,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));if(l.rotation.order="YXZ",l.rotation.x=-Math.PI/2,l.renderOrder=6,l.visible=!1,t.ftCv=r,t.ftTex=a,t.ftX=(e.min.x+e.max.x)/2,t.ftZ0=i/2+.2,t.ftH=c,t.ftPlace="",t.ftFade=0,t.ftText="",this.scene.add(l),!t.ftFont){t.ftFont="pending";try{let h=Uint8Array.from(atob(ef),d=>d.charCodeAt(0));new FontFace("GFT Inter",h.buffer,{weight:"300"}).load().then(d=>{document.fonts.add(d),t.ftFont="ok",this._floorTextDraw(!0)},()=>{t.ftFont="fail",this._floorTextDraw(!0)})}catch{t.ftFont="fail"}}}setFloorText(e){this.state.floorText=e||"",this._floorTextDraw()}setFloorVivid(e){this.state.vivid=!!e,this._floorTextDraw()}_floorTextDraw(e){let t=this.G;if(!t.ftCv)return;let n=this.state.floorText||"",i=this.state.dark||!!this.state.vivid;if(!e&&n===t.ftText&&i===t.ftWhite)return;t.ftText=n,t.ftWhite=i;let r=t.ftCv,a=r.getContext("2d");a.clearRect(0,0,r.width,r.height),n&&(a.font=`300 300px ${t.ftFont==="ok"?'"GFT Inter", ':""}-apple-system, "Segoe UI", Roboto, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillStyle=i?"#ffffff":"#000000",a.fillText(n,r.width/2,r.height/2+10,r.width-40)),t.ftTex.needsUpdate=!0}_floorTextFrame(){let e=this.G,t=e.ftext;if(!t)return;let n=performance.now(),i=Math.min(.1,(n-(e.ftT||n))/1e3);e.ftT=n;let r=this.state.floorText?1:0,a=this.camera.position.x-this.controls.target.x,o=this.camera.position.z-this.controls.target.z,l=e.ftPlace==="l"||e.ftPlace==="r"||!e.ftPlace?.45:.75,h=Math.abs(o)>Math.abs(a)*l?o<0?"l":"r":a>0?"f":"b";h!==e.ftPlace?e.ftFade>.02&&e.ftPlace?e.ftFade=Math.max(0,e.ftFade-i/.15):e.ftPlace=h:e.ftFade=r?Math.min(1,e.ftFade+i/.35):Math.max(0,e.ftFade-i/.35);let u={l:[0,-1],r:[0,1],f:[1,0],b:[-1,0]}[e.ftPlace||"l"],d=this.narrow?1.2:1,f=e.box,g=e.ftH*.5*d;t.scale.set(d,d,1),t.rotation.y=Math.atan2(u[0],u[1]),u[1]?t.position.set(e.ftX,.007,u[1]*(e.ftZ0+g)):t.position.set(u[0]>0?f.max.x+.2+g:f.min.x-.2-g,.007,(f.min.z+f.max.z)/2),t.material.opacity=e.ftFade*(this.state.dark?.62:this.state.vivid?.72:.5),t.visible=t.material.opacity>.003,(e.ftFade!==r||h!==e.ftPlace)&&(e.animating=!0)}fx(e){this.G.fx[e]=performance.now()}setInsets(e,t,n,i,r){this.bottomInset=e||0,this.topInset=t||0,this.narrow=!!n,this.rightInset=i||0,this.fit=r||null,this.canvas.style.touchAction="none";let a=this.controls;a&&(a.minPolarAngle=.55,a.maxPolarAngle=1.48),this.resize()}resize(){if(!this.renderer)return;let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1);let n=this.camera;n.aspect=e/t,n.setViewOffset(e,t,Math.round((this.rightInset||0)*.5),Math.round((this.bottomInset-this.topInset)*.48),e,t),n.updateProjectionMatrix();let i=e-(this.rightInset||0),r=t-this.bottomInset-this.topInset,a=Math.tan(Gn.degToRad(n.fov/2)),o=this.fit&&this.fit.w||(this.narrow?.9:.7),c=this.fit&&this.fit.h||(this.narrow?.62:.56),l=4.6/(2*o*a*n.aspect*(i/e)),h=2/(2*c*a*(r/t));this.HOME.dist=Gn.clamp(Math.max(l,h),5,22),this.controls.minDistance=this.HOME.dist*.7,this.controls.maxDistance=this.HOME.dist*1.5,this._sizeRefl(),!this.G.homing&&!this.G.userAt&&this.goHome(!0)}_sizeRefl(){let e=this.G;if(!e.refl)return;let t=this.renderer.getPixelRatio(),n=e.reflQ,i=Math.max(256,Math.round(this.canvas.clientWidth*t*n)),r=Math.max(256,Math.round(this.canvas.clientHeight*t*n));e.refl.getRenderTarget().setSize(i,r),e.refl.material.uniforms.uTexel.value.set(1/i,1/r),e.reflNeed=3}_homeDist(){return this.HOME.dist*(1+.16*(this._openK||0))}goHome(e){let t=this.HOME;e?(this.camera.position.copy(t.target).addScaledVector(t.dir,this._homeDist()),this.controls.target.copy(t.target),this.controls.update()):this.G.homing=!0}start(){this.renderer&&!this.running&&(this.running=!0,this.renderer.setAnimationLoop(e=>this._frame(e)))}stop(){this.renderer&&this.running&&(this.running=!1,this.renderer.setAnimationLoop(null))}project(e){let t=this.G,n=e.startsWith("wheel_")?t.wheels&&t.wheels[e.slice(6)]&&{p:t.wheels[e.slice(6)].pos}:t.anchors[e];if(!n)return null;let i=this.canvas.clientWidth,r=this.canvas.clientHeight,a=this._tmp.copy(n.p).project(this.camera),o=!0;return n.n&&(this.camera.getWorldDirection(this._camDir),o=n.n.clone().normalize().dot(this._camDir)<.15),{x:(a.x*.5+.5)*i,y:(-a.y*.5+.5)*r,visible:o&&a.z<1}}_frame(e){let t=this.G,n=this.camera,i=this.controls,r=this.HOME;if(!(this.maxFps>0&&!t.intro&&!t.dragging&&!t.homing&&!(t.userAt&&e-t.userAt<9e3)&&e-(this._lastDraw||0)<1e3/this.maxFps-2)){if(this._lastDraw=e,t.intro){(t.introFrames=(t.introFrames||0)+1)<=2&&(t.intro=e);let a=Math.min(1,(e-t.intro)/1600),o=1-Math.pow(1-a,3);if(a<1&&!t.userAt&&!this.reduced){let c=r.dir.clone().applyAxisAngle(new P(0,1,0),(1-o)*.55);n.position.copy(r.target).addScaledVector(c,this._homeDist()*(1+(1-o)*.35))}else a>=1&&(t.intro=0,t.userAt||this.goHome(!0))}if(t.userAt&&!t.dragging&&e-t.userAt>8e3&&(t.homing=!0),t.homing){let a=r.target.clone().addScaledVector(r.dir,this._homeDist());n.position.lerp(a,.06),i.target.lerp(r.target,.08),n.position.distanceTo(a)<.01&&(t.homing=!1,t.userAt=0)}i.update(),t.ready&&(this._fx(e,(e-t.t0)/1e3),this._reflQuality(e)),this.renderer.render(this.scene,n),this.opts.onFrame&&this.opts.onFrame()}}_reflQuality(e){let t=this.G;this.camera.updateMatrixWorld(),this._lastCam.equals(this.camera.matrixWorld)||(t.lastMove=e,this._lastCam.copy(this.camera.matrixWorld)),t.moving=e-t.lastMove<250;let n=t.moving?t.reflBase*.5:t.reflBase;n!==t.reflQ&&(t.reflQ=n,this._sizeRefl())}_setLights(e,t){(this.G.lightMats&&this.G.lightMats[e]||[]).forEach(n=>n.emissiveIntensity=t)}_fx(e,t){let n=this.G,i=n.fx,r=this.state,a=0,o=0;if(i.flash){let b=(e-i.flash)/1e3;b>2.7?i.flash=0:a=o=Math.max(0,Math.sin(b*Math.PI/.9))**.6}if(i.lock){let b=(e-i.lock)/1e3;if(b>.9)i.lock=0;else{let M=Math.max(0,Math.sin(b/.45*Math.PI));a=Math.max(a,M),o=Math.max(o,M)}}this._setLights("HeadLight",a*4),this._setLights("TailLight",o*5),this._setLights("RearLightBar",o*5),this.camera.getWorldDirection(this._camDir);let c=b=>Gn.clamp(-b.dot(this._camDir)*2.2+.2,0,1);n.glows.head.forEach((b,M)=>b.material.opacity=a*.9*c(n.glows.headN[M])),n.glows.headHalo.forEach((b,M)=>b.material.opacity=a*.2*c(n.glows.headN[M])),n.glows.tail.forEach((b,M)=>b.material.opacity=o*.75*c(n.glows.tailN[M])),n.beam.intensity=a*3;let l=.5-.5*Math.cos(t*Math.PI*2/1.6),h=r.charging?.5+.5*l:r.plugged?.45:0,u=r.charging?2872947:3900150,d=!1;if(n.heat){let b=(.5-.5*Math.cos(t*Math.PI*2/1.2))*(r.dark?.8:.9),M=this._heatRed||=new be(1,.01,.01),w=this._coolBlue||=new be(.02,.35,1),A=(T,v,S=M)=>{let E=T.material;typeof E.userData.heatBase!="number"&&(E.userData.heatBase=E.color.getHex()),!(!v&&!E.userData.heatLit)&&(E.userData.heatLit=v,E.color.setHex(E.userData.heatBase),v&&E.color.lerp(S,b),E.emissive.copy(S),E.emissiveIntensity=v?b*2.2:0)};for(let[T,v]of Object.entries(n.heat.seats)){let S=!!(r.seatHeat&&r.seatHeat[T]),E=!S&&!!(r.seatCool&&r.seatCool[T]);d||=(S||E)&&v.length>0,v.forEach(k=>A(k,S||E,E?w:M))}n.heat.steer.forEach(T=>A(T,!!r.steerHeat)),d||=!!r.steerHeat&&n.heat.steer.length>0}n.under.material.color.set(u),n.under.material.opacity=h*(r.dark?.9:.6),n.under.userData.dark!==r.dark&&(n.under.userData.dark=r.dark,n.under.material.blending=r.dark?Sr:si,n.under.material.premultipliedAlpha=r.dark,n.under.material.needsUpdate=!0);let f=r.climate?1.4+.35*Math.sin(t*1.6):0,g=(f-n.cabin.intensity)*.05;n.cabin.intensity+=g;let _=this._regionOn,m=r.open||{},p=r.tpmsWarn||{},y=[0,m.frunk,n.gatePart?m.trunk:0,m.df,m.dr,m.pf,m.pr,p.fl,p.fr,p.rl,p.rr],x=!1;for(let b=0;b<y.length;b++)_.value[b]=y[b]?1:0,x||=!!y[b];if(this._regionPulse.value=x?(.5-.5*Math.cos(t*Math.PI*2/1.2))*(r.dark?.8:.9):0,n.animating=a>0||o>0||h>0||Math.abs(g)>.002||f>0||!!i.honk||x||d||!!r.sentry,this._partsFrame(e)&&(n.animating=!0),n.portDot){let b=!!(r.open&&r.open.port);n.portDot.material.opacity=b?.35+.65*(.5-.5*Math.cos(t*Math.PI*2/1.2)):0,this.camera.getWorldDirection(this._camDir),n.portDot.visible=n.anchors.port.n.clone().normalize().dot(this._camDir)<.15;let M=!!(r.open&&r.open.trunk)&&!n.gatePart;n.trunkDot.material.opacity=M?n.portDot.material.opacity||.35+.65*(.5-.5*Math.cos(t*Math.PI*2/1.2)):0,n.trunkDot.visible=n.anchors.trunk.n.clone().normalize().dot(this._camDir)<.15,M&&(n.animating=!0),b&&(n.animating=!0)}if(n.sentry){let b=r.sentry?1:0,M=n.sentry.material.uniforms;M.uOn.value+=(b-M.uOn.value)*.08,M.uDark.value=r.dark?1:0;let w=t/1.4%2,A=w<1?w:2-w,T=n.sentryZ[0]+(n.sentryZ[1]-n.sentryZ[0])*A;M.uLight.value.y=T,M.uDir.value=w<1?1:-1,this._underMask.value=M.uOn.value}if(this._wcLeds(t)&&(n.animating=!0),this._floorTextFrame(),i.honk){let b=(e-i.honk)/1e3;if(b>1.8)i.honk=0,n.ring.material.opacity=0;else{let M=b%.9/.9;n.ring.scale.setScalar(.4+M*2.4),n.ring.material.opacity=(1-M)*.8}}}dispose(){this.stop();try{this.controls.dispose(),this.renderer.dispose()}catch{}}};var wh="https://github.com/AHEMOH/garage-for-tesla-ro";function cf(s=navigator.userAgent){let e=/iPhone/.test(s)?"iPhone":/iPad/.test(s)?"iPad":/Android/.test(s)?"Android":/Windows/.test(s)?"Windows":/Mac OS X|Macintosh/.test(s)?"macOS":/CrOS/.test(s)?"ChromeOS":/Linux/.test(s)?"Linux":"",t,n="Browser";return/Home ?Assistant/i.test(s)?n="Home Assistant app":(t=s.match(/Edg\w*\/(\d+)/))?n="Edge "+t[1]:(t=s.match(/(?:Firefox|FxiOS)\/(\d+)/))?n="Firefox "+t[1]:(t=s.match(/(?:Chrome|CriOS)\/(\d+)/))?n="Chrome "+t[1]:(t=s.match(/Version\/(\d+).*Safari/))&&(n="Safari "+t[1]),e?n+" \xB7 "+e:n}function zx(s){return[["Card",s.version],["3D model",s.model],["Integration",s.integration],["Home Assistant",s.ha],["Opened in",s.client]].map(([e,t])=>`${e}: ${t||"unknown"}`).join(`
`)}function lf(s,e){let t=new URLSearchParams(s==="bug"?{template:"problem.yml",info:zx(e)}:{template:"suggestion.yml",info:"Card: "+e.version});return`${wh}/issues/new?${t.toString().replace(/\+/g,"%20")}`}var _o=class{constructor(){this.data=null,this._at=0,this._key="",this._busy=!1}poll(e,t,n,i,r){if(!e||typeof e.callWS!="function"||!t)return;let a=[t,n||"",i||""].join("|");a!==this._key&&(this._key=a,this.data=null,this._at=0);let o=Date.now();if(this._busy||o-this._at<6e5)return;this._busy=!0,this._at=o;let c=new Date,l=new Date(c.getFullYear(),c.getMonth(),c.getDate()).getTime(),h=new Date(c.getFullYear(),c.getMonth(),1).getTime(),u=l-29*864e5,d=2*36e5;e.callWS({type:"recorder/statistics_during_period",start_time:new Date(Math.min(h,u)).toISOString(),statistic_ids:[t,n].filter(Boolean),period:"day",types:["change"],units:{energy:"kWh",distance:i==="mi"?"mi":"km"}}).then(f=>{if(a!==this._key)return;let g=p=>f&&p&&Array.isArray(f[p])?f[p]:[],_=p=>typeof p.start=="number"?p.start:Date.parse(p.start),m=(p,y)=>g(p).reduce((x,b)=>x+(_(b)>=y-d&&b.change>0?b.change:0),0);if(!g(t).length){this.data=null;return}this.data={today:m(t,l),month:m(t,h),kwh30:m(t,u),dist30:m(n,u),distUnit:i==="mi"?"mi":"km"},r&&r()}).catch(()=>{}).finally(()=>{this._busy=!1})}};function hf(s,e){let t=s instanceof Uint8Array?s:new Uint8Array(s),n=new DataView(t.buffer,t.byteOffset,t.byteLength),i=new TextDecoder,r=0,a=()=>{let g=0,_=1,m;do m=t[r++],g+=(m&127)*_,_*=128;while(m>=128&&r<=t.length);return g},o=g=>{if(g===0)a();else if(g===1)r+=8;else if(g===2){let _=a();r+=_}else if(g===5)r+=4;else throw new Error("vector tile: wire type "+g)},c=g=>g%2?-(g+1)/2:g/2,l=g=>{let _=null;for(;r<g;){let m=a(),p=m>>3,y=m&7;if(p===1&&y===2){let x=a();_=i.decode(t.subarray(r,r+x)),r+=x}else p===2&&y===5?(_=n.getFloat32(r,!0),r+=4):p===3&&y===1?(_=n.getFloat64(r,!0),r+=8):(p===4||p===5)&&y===0?_=a():p===6&&y===0?_=c(a()):p===7&&y===0?_=a()!==0:o(y)}return _},h=g=>{let _=[],m=0,p=0,y=null;for(;r<g;){let x=a(),b=x&7,M=x>>3;if(b===1||b===2)for(let w=0;w<M&&r<g;w++)m+=c(a()),p+=c(a()),b===1?_.push(y=[m,p]):y&&y.push(m,p);else b===7&&y&&y.push(y[0],y[1])}return _},u=(g,_,m)=>{let p={type:0,props:{},geom:[]},y=null;for(;r<g;){let x=a(),b=x>>3,M=x&7;if(b===2&&M===2){let w=a(),A=r+w;for(y=[];r<A;)y.push(a());r=A}else if(b===3&&M===0)p.type=a();else if(b===4&&M===2){let w=a(),A=r+w;p.geom=h(A),r=A}else o(M)}if(y)for(let x=0;x+1<y.length;x+=2)p.props[_[y[x]]]=m[y[x+1]];return p},d=g=>{let _="",m=4096,p=[],y=[],x=[];for(;r<g;){let M=a(),w=M>>3,A=M&7;if(A!==2){w===5&&A===0?m=a():o(A);continue}let T=a(),v=r+T;w===1?_=i.decode(t.subarray(r,v)):w===2?x.push(r,v):w===3?p.push(i.decode(t.subarray(r,v))):w===4&&y.push(l(v)),r=v}if(e&&!e.has(_))return null;let b=[];for(let M=0;M<x.length;M+=2)r=x[M],b.push(u(x[M+1],p,y));return r=g,{name:_,extent:m,features:b}},f={};for(;r<t.length;){let g=a(),_=g>>3,m=g&7;if(_===3&&m===2){let p=a(),y=r+p,x=d(y);x&&(f[x.name]=x),r=y}else o(m)}return f}var Hx=40075016686e-3,uf=14,Vx=new Set(["ocean","water_polygons","water_lines","land","sites","buildings","streets","street_polygons","street_labels","addresses","place_labels"]),Gx=/^(footway|path|cycleway|steps|track|bridleway|pedestrian)$/,Sh=6e4,Wx=16,df={footway:[0,1],path:[0,1],cycleway:[0,1],steps:[0,1],bridleway:[0,1],track:[0,1.6],service:[1,2.2],pedestrian:[1,3],busway:[2,3],bus_guideway:[2,3],unclassified:[2,4],residential:[2,4],living_street:[2,4],tertiary:[3,5],secondary:[4,5.5],primary:[5,6],trunk:[6,6.5],motorway:[6,7]},Xx=[.6,.7,.8,1,1.25,1.6,2.1],Eh={rail:[1.4,[7,5]],narrow_gauge:[1.4,[7,5]],tram:[1,[4,4]],light_rail:[1,[4,4]],funicular:[1,[4,4]],monorail:[1,[4,4]]},ff=/^(runway|taxiway|subway)$/,qx=/^(forest|wood|park|grass|grassland|meadow|garden|village_green|recreation_ground|playground|golf_course|orchard|vineyard|allotments|cemetery|grave_yard|scrub|heath)$/,ks=(s,e)=>`rgba(${s},${e})`,jx=s=>{let e=s?"236,238,246":"26,28,36",t=s?1:.8;return{green:s?"rgba(96,190,130,.12)":"rgba(52,150,84,.16)",water:s?"rgba(96,150,225,.28)":"rgba(64,128,214,.24)",area:ks(e,.11*t),parking:ks(e,.05*t),building:ks(e,s?.085:.07),rail:ks(e,.34*t),tram:ks(e,.24*t),street:[.15,.2,.3,.38,.42,.46,.5].map(n=>ks(e,n*t)),line:s?"rgba(64,156,255,.6)":"rgba(0,112,240,.55)"}},pf=(s,e)=>{let t=s*Math.PI/180;return[(e+180)/360,(1-Math.log(Math.tan(t)+1/Math.cos(t))/Math.PI)/2]},bo=class{constructor(e){this.canvas=e,this.tiles=new Map,this.loading=new Map,this.key="",this.shown=!1,this.off=!1,this.offUntil=0,this.draws=0,this.address="",this.place="",this.marks=null}update(e,t,n){if(!(!!e&&typeof e.fetchWithAuth=="function"&&t.w>20&&t.h>20&&!this.off&&Date.now()>=this.offUntil)){this._show(!1,n),this.key="";return}if(!(isFinite(t.lat)&&isFinite(t.lon))||Math.abs(t.lat)>85||t.lat===0&&t.lon===0){(t.w!==this.dw||t.h!==this.dh)&&(this._show(!1,n),this.key="");return}let r=t.dest&&isFinite(t.dest.lat)&&isFinite(t.dest.lon)&&Math.abs(t.dest.lat)<85?t.dest:null,a=this._view(t,r),o=[a.z,t.span,t.dark?1:0,t.w,t.h,a.dpr,t.ax,t.ay,t.rx,t.ry,t.driving?1:0,t.numberFirst?1:0,r?r.lat.toFixed(4)+","+r.lon.toFixed(4):""].join("|");if(o===this.key&&this.at&&Math.hypot(a.carT[0]-this.at[0],a.carT[1]-this.at[1])*a.ppt<2)return;this.key=o,this.at=a.carT;let c=this.job=(this.job||0)+1,l=()=>c!==this.job||!this.key;this._tile(e,a.z,a.need[0][0],a.need[0][1],!0).then(h=>h&&!l()?Promise.all(a.need.map(u=>this._tile(e,a.z,u[0],u[1]))):null).then(h=>{if(!l()){if(!h){this._show(!1,n),this.key="";return}this._draw(a,t,h),this.dw=t.w,this.dh=t.h,this.marks={car:a.car,dest:a.dest};try{this.address=a.z===uf?this._address(a,t,h):""}catch{this.address=""}try{this.place=a.dest?this._place(a,h):""}catch{this.place=""}this.shown=!0,n&&n(!0)}}).catch(()=>{l()||(this.key="",this.offUntil=Date.now()+Sh,this._show(!1,n))})}_view(e,t){let n=pf(e.lat,e.lon),i=Hx*Math.cos(e.lat*Math.PI/180),r=e.span/300,a=n[0],o=n[1],c=null;if(t){c=pf(t.lat,t.lon);let T=c[0]-n[0];T>.5?T-=1:T<-.5&&(T+=1),c=[n[0]+T,c[1]];let v=c[1]-n[1],S=e.fit||[e.rx*e.w*.46,e.ry*e.h*.46];r=Math.max(r,Math.abs(T)/2*i/S[0],Math.abs(v)/2*i/S[1]),a=n[0]+T/2,o=n[1]+v/2}let l=Math.max(1,Math.min(uf,Math.floor(Math.log2(i/(r*256))))),h=2**l,u=a*h,d=o*h,f=i/h,g=f/r,_=u-e.ax*e.w/g,m=u+(1-e.ax)*e.w/g,p=d-e.ay*e.h/g,y=d+(1-e.ay)*e.h/g,x=[],b=Math.floor(u),M=Math.floor(d),w=T=>(T%h+h)%h;x.push([w(b),M,b]);for(let T=Math.floor(p);T<=Math.floor(y);T++)for(let v=Math.floor(_);v<=Math.floor(m);v++)T>=0&&T<h&&x.length<9&&!(v===b&&T===M)&&x.push([w(v),T,v]);let A=T=>[e.ax*e.w+(T[0]*h-u)*g,e.ay*e.h+(T[1]*h-d)*g];return{z:l,n:h,tx:u,ty:d,cx:b,cy:M,ppt:g,mpp:r,tileM:f,need:x,carT:[n[0]*h,n[1]*h],destT:c&&[c[0]*h,c[1]*h],car:A(n),dest:c&&A(c),dpr:Math.min(2,window.devicePixelRatio||1)}}_tile(e,t,n,i,r){let a=t+"/"+n+"/"+i,o=this.tiles.get(a);if(o)return this.tiles.delete(a),this.tiles.set(a,o),Promise.resolve(o);if(this.loading.has(a))return this.loading.get(a);let c=h=>{for(this.tiles.set(a,h);this.tiles.size>Wx;)this.tiles.delete(this.tiles.keys().next().value);return h},l=e.fetchWithAuth(`/api/map_tiles/vector/${a}.mvt`).then(h=>{if(h&&h.ok)return Yx(h).then(d=>c(hf(d,Vx)));let u=h?h.status:0;if(u===401||u===403||u===404&&r)this.off=!0;else{if(u===404||u===204)return c({});r&&(this.offUntil=Date.now()+Sh)}return null}).catch(()=>(r&&(this.offUntil=Date.now()+Sh),null)).finally(()=>this.loading.delete(a));return this.loading.set(a,l),l}_show(e,t){e||(this.address="",this.place="",this.marks=null),e!==this.shown&&(this.shown=e,t&&t(e))}clear(){this.key="",this.shown=!1,this.address="",this.place="",this.marks=null}_place(e,t){let n=e.tileM,i=Math.hypot(e.destT[0]-e.carT[0],e.destT[1]-e.carT[1])*n,r=null;return e.need.forEach((a,o)=>{let c=t[o]&&t[o].place_labels;if(c)for(let l of c.features){let h=l.props.name;if(!(l.type!==1||!h))for(let u of l.geom){let d=Math.hypot(a[2]+u[0]/c.extent-e.destT[0],a[1]+u[1]/c.extent-e.destT[1])*n;d<Math.max(3e3,i/4)&&(!r||d<r.d)&&(r={d,name:String(h)})}}}),r?r.name:""}_address(e,t,n){let i=e.tileM,r=(h,u,d)=>e.need.forEach((f,g)=>{let _=n[g]&&n[g][h];if(!_)return;let m=i/_.extent,p=(f[2]-e.carT[0])*i,y=(f[1]-e.carT[1])*i;for(let x of _.features)x.type===u&&d(x,m,p,y)}),a=null,o=null;t.driving||r("addresses",1,(h,u,d,f)=>{let g=h.props.housenumber;if(!(g==null||g===""))for(let _ of h.geom){let m=d+_[0]*u,p=f+_[1]*u,y=Math.hypot(m,p);y<40&&(!a||y<a.d)&&(a={d:y,x:m,y:p,n:String(g)})}});let c=a?a.x:0,l=a?a.y:0;return r("street_labels",2,(h,u,d,f)=>{let g=h.props.name;if(!g)return;let _=String(h.props.kind||""),m=Gx.test(_)?30:_==="service"?15:0;for(let p of h.geom)for(let y=0;y+3<p.length;y+=2){let x=d+p[y]*u,b=f+p[y+1]*u,M=d+p[y+2]*u-x,w=f+p[y+3]*u-b,A=M*M+w*w,T=A?Math.max(0,Math.min(1,((c-x)*M+(l-b)*w)/A)):0,v=Math.hypot(c-x-T*M,l-b-T*w);v<90&&(!o||v+m<o.s)&&(o={s:v+m,name:String(g)})}}),o?a?t.numberFirst?a.n+" "+o.name:o.name+" "+a.n:o.name:""}_draw(e,t,n){let i=this.canvas,r=e.dpr,a=Math.round(t.w*r),o=Math.round(t.h*r);(i.width!==a||i.height!==o)&&(i.width=a,i.height=o);let c=this.g||(this.g=i.getContext("2d",{willReadFrequently:!0})),l=jx(t.dark),h=e.mpp<3,u=Math.pow(1.5/e.mpp,.8),d=Math.max(1,Math.round(e.ppt*r)),f=Math.round(t.ax*a-(e.tx-e.cx)*d),g=Math.round(t.ay*o-(e.ty-e.cy)*d);c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,0,a,o),c.lineCap="round",c.lineJoin="round";let _=(v,S)=>e.need.forEach((E,k)=>{let D=n[k]&&n[k][v];if(!D||!D.features.length)return;let L=d/D.extent;c.save(),c.setTransform(L,0,0,L,f+(E[2]-e.cx)*d,g+(E[1]-e.cy)*d),c.beginPath(),c.rect(0,0,D.extent,D.extent),c.clip(),S(D.features,L),c.restore()}),m=(v,S,E)=>{let k=0;c.beginPath();for(let D of v)if(D.type===S&&(!E||E(D.props))){k++;for(let L of D.geom){c.moveTo(L[0],L[1]);for(let H=2;H<L.length;H+=2)c.lineTo(L[H],L[H+1])}}return k},p=(v,S,E)=>_(v,k=>{m(k,3,E)&&(c.fillStyle=S,c.fill())}),y=(v,S,E,k,D)=>_(v,(L,H)=>{m(L,2,k)&&(c.lineWidth=Math.max(.6,E)*r/H,c.setLineDash(D?D.map(U=>U*r/H):[]),D||(c.globalCompositeOperation="destination-out",c.strokeStyle="#000",c.stroke(),c.globalCompositeOperation="source-over"),c.strokeStyle=S,c.stroke())}),x=v=>!!v.tunnel,b=v=>String(v.kind||""),M=v=>!v.rail&&!Eh[b(v)]&&!ff.test(b(v));p("land",l.green,v=>qx.test(b(v))),p("sites",l.parking,v=>b(v)==="parking"),p("ocean",l.water),p("water_polygons",l.water),y("water_lines",l.water,1.2*u,v=>!x(v)&&!/^(river|canal)$/.test(b(v))),y("water_lines",l.water,3*u,v=>!x(v)&&/^(river|canal)$/.test(b(v))),p("street_polygons",l.area),h&&p("buildings",l.building);for(let v of[!0,!1]){for(let[S,E]of Object.entries(df)){if(!h&&E[0]===0)continue;let k=Math.max(Xx[E[0]],E[1]*u),D=l.street[v?Math.max(0,E[0]-2):E[0]];y("streets",D,k*.7,L=>M(L)&&x(L)===v&&b(L)===S&&!!L.link),y("streets",D,k,L=>M(L)&&x(L)===v&&b(L)===S&&!L.link)}y("streets",l.street[v?0:1],2.2*u,S=>M(S)&&x(S)===v&&!df[b(S)])}for(let[v,S]of Object.entries(Eh))y("streets",v==="rail"||v==="narrow_gauge"?l.rail:l.tram,S[0]*Math.max(.8,u),E=>b(E)===v&&!x(E),S[1]);y("streets",l.rail,1.4*Math.max(.8,u),v=>!!v.rail&&!Eh[b(v)]&&!ff.test(b(v))&&!x(v),[7,5]),e.dest&&(c.setTransform(1,0,0,1,0,0),c.beginPath(),c.moveTo(e.car[0]*r,e.car[1]*r),c.lineTo(e.dest[0]*r,e.dest[1]*r),c.setLineDash([.1,7*r]),c.lineCap="round",c.lineWidth=2.6*r,c.strokeStyle=l.line,c.stroke(),c.setLineDash([]));let w=(t.rx||.7)*a,A=(t.ry||.7)*o,T=c.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(.3,"rgba(0,0,0,1)"),T.addColorStop(.55,"rgba(0,0,0,.6)"),T.addColorStop(.8,"rgba(0,0,0,.2)"),T.addColorStop(1,"rgba(0,0,0,0)"),c.setTransform(w,0,0,A,t.ax*a,t.ay*o),c.globalCompositeOperation="destination-in",c.fillStyle=T,c.fillRect(-20,-20,40,40),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",this.draws++}};function Yx(s){return s.arrayBuffer().then(e=>{let t=new Uint8Array(e);return t.length>2&&t[0]===31&&t[1]===139&&typeof DecompressionStream=="function"?new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer().then(n=>new Uint8Array(n)):t})}var Ah="1.6.0-ro.5",Pr="garage-for-tesla-ro-card",xo=s=>fi[s]||fi[Vh],Th=s=>new URL("./"+s.file,import.meta.url).href,gn=new Set(["unavailable","unknown","",null,void 0]),Qe=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function mf(s,e,t){let n=a=>[1,3,5].map(o=>parseInt(a.slice(o,o+2),16)),i=n(s),r=n(e);return"#"+i.map((a,o)=>Math.round(a+(r[o]-a)*t).toString(16).padStart(2,"0")).join("")}function Kx(s){let e=parseInt(s.slice(1,3),16)/255,t=parseInt(s.slice(3,5),16)/255,n=parseInt(s.slice(5,7),16)/255,i=Math.max(e,t,n),r=Math.min(e,t,n),a=(i+r)/2,o=0,c=0;if(i!==r){let l=i-r;c=a>.5?l/(2-i-r):l/(i+r),o=i===e?(t-n)/l+(t<n?6:0):i===t?(n-e)/l+2:(e-t)/l+4,o*=60}return[o,c]}function Zx(s,e){if(e)return s.vivid?{center:mf(s.hex,"#1a1a1c",.38),mid:mf(s.hex,"#0e0e10",.72),edge:"#09090a"}:{center:"#2e2f33",mid:"#1c1d20",edge:"#0e0e10"};if(!s.vivid)return{center:"#f7f8fa",mid:"#e8eaed",edge:"#d3d6db"};let[t,n]=Kx(s.hex),i=Math.min(54,Math.round(n*100));return{center:`hsl(${t} ${i}% 42%)`,mid:`hsl(${t} ${i-4}% 33%)`,edge:`hsl(${t} ${i-8}% 22%)`,vivid:!0}}var $x='<svg viewBox="0 0 34 70" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="24" height="64" rx="11"/><path d="M8 22h18M8 50h18" opacity=".6"/><rect x="1" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="1" y="48" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="48" width="4" height="10" rx="2" fill="currentColor"/></svg>',Rh=class extends HTMLElement{static getConfigElement(){return document.createElement(Pr+"-editor")}static getStubConfig(e){let t=mi(e);return t?{device_id:t,color:"pearl_white"}:{color:"pearl_white"}}constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._busy=new Set,this._optim={},this._seatMode={},this._infoEls=[],this._stats=new _o}setConfig(e){if(!e)throw new Error("Invalid configuration");let t=i=>i?[i.car_model,i.model_url,i.model_buffer&&i.model_buffer.byteLength].join("|"):"",n=this._built&&t(this._config)!==t(e);this._config=Object.assign({color:"pearl_white",theme:"auto"},e),this._structKey=null,this._readonly()&&(clearTimeout(this._tempT),this._pendTemp=null,this._pending=null,this._optim={},this._busy.clear(),this.$&&this.$.scrim.classList.remove("show")),n&&this._reloadModel(),this._hass&&this._render()}getCardSize(){return 12}getGridOptions(){return{columns:"full",rows:"auto",min_rows:8}}set hass(e){this._hass=e,this._config&&(this._built||this._build(),this._render())}get hass(){return this._hass}connectedCallback(){clearInterval(this._tick),this._tick=setInterval(()=>{this._built&&this._hass&&this._config&&this._render()},6e4),this._scene&&this._scene.start(),this._onWin&&(addEventListener("resize",this._onWin),window.visualViewport&&visualViewport.addEventListener("resize",this._onWin),this._layout())}disconnectedCallback(){clearInterval(this._tick),this._scene&&this._scene.stop(),this._onWin&&(removeEventListener("resize",this._onWin),window.visualViewport&&visualViewport.removeEventListener("resize",this._onWin))}_build(){this._built=!0;let e=this.shadowRoot;e.innerHTML=`<style>${Oh}</style>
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
      </div></ha-card>`;let t=n=>e.querySelector(n);this._mini=new bo(t(".mmap canvas")),this.$={root:t(".root"),stage:t(".stage"),canvas:t(".stage > canvas"),mmap:t(".mmap"),mdot:t(".mdot"),mdest:t(".mdest"),maddr:t(".maddr"),loading:t(".loading"),name:t(".name"),batt:t(".batt"),fill:t(".fill"),pct:t(".pct"),rng:t(".rng"),status:t(".status"),temps:t(".temps"),alerts:t(".alerts"),tags:t(".tags"),odo:t(".odo"),shortcuts:t(".shortcuts"),tyres:t(".tyres"),menu:t(".menu"),scrim:t(".scrim"),toast:t(".toast"),foot:t(".foot"),scredit:t(".scredit"),info:t(".info"),hdr:t(".hdr")},this.$.scrim.querySelector(".no").onclick=()=>this._closeConfirm(!1),this.$.scrim.querySelector(".yes").onclick=()=>this._closeConfirm(!0),this.$.scrim.onclick=n=>{n.target===this.$.scrim&&this._closeConfirm(!1)},this.$.scrim.addEventListener("keydown",n=>{n.key==="Escape"&&this._closeConfirm(!1)}),e.querySelector(".menubtn").onclick=()=>this._menu(!0),e.querySelector(".mscrim").onclick=()=>this._menu(!1),this._initScene(),this._ro=new ResizeObserver(()=>this._layout()),this._ro.observe(this.$.root),this._ro.observe(this.$.info),this._onWin=()=>this._layout()}_reloadModel(){this._scene&&(this._scene.dispose(),this._scene=null);let e=document.createElement("canvas");e.setAttribute("aria-label","3D"),this.$.canvas.replaceWith(e),this.$.canvas=e,this.$.loading.classList.remove("done"),this.$.tags.classList.remove("show"),this._initScene()}_initScene(){try{let e=xo(this._config.car_model);if(this._scene=new go(this.$.canvas,this._config.model_url||Th(e),{...e.scene||{},paintName:e.paint,length:e.length,buffer:this._config.model_buffer,wcUrl:Th({file:"garage-for-tesla-wallconnector.glb"}),scUrl:Th({file:"garage-for-tesla-supercharger.glb"}),onReady:()=>{this.$.loading.classList.add("done"),this.$.tags.classList.add("show"),this._syncScene()},onError:()=>{this.$.loading.textContent="Model failed to load"},onFrame:()=>this._placeTags()}),this._scene.failed){this.$.loading.textContent="WebGL not available";return}this._layout(),this._syncScene(),this.isConnected&&this._scene.start()}catch(e){console.error("Garage for Tesla",e),this.$.loading.textContent=String(e.message||e)}}_layout(){let e=this.$.root,t=e.clientWidth,n=this._config||{},i=!!this._infoOn,r=Math.max(1,this._infoEls.filter(m=>m.html).length),a=t>0&&t<(i?640:860),o=i&&!a&&(n.info_position==="side"||n.info_position!=="bottom"&&t>=1100),c=i&&!o,l=c&&!a;if(e.classList.toggle("narrow",a),a||e.classList.remove("menu-open"),a!==this._narrow&&(this._narrow=a,this._infoOn&&this._hass&&this._renderInfo()),e.classList.toggle("has-info",i),e.classList.toggle("info-side",o),e.classList.toggle("info-strip",c),i){let m=o?r>2?2:1:Math.min(a?2:4,r);e.style.setProperty("--info-cols",m),e.style.setProperty("--info-w",m*214+16+"px");let p=this._infoEls.filter(x=>x.html),y={security:1.2,charging:1.3,climate:1,vehicle:.9};e.style.setProperty("--info-tpl",l&&m===p.length?p.map(x=>`minmax(0,${y[x.s]||1}fr)`).join(" "):`repeat(${m},minmax(0,1fr))`)}n.height?e.style.setProperty("--gft-h",n.height):a&&e.style.setProperty("--gft-fit",this._fitHeight()||"");let h=this._readonly(),u=h&&o?Math.max(1,Math.min(t/1280,e.clientHeight/720,1.6)):1,d=this._ui=+n.scale>0?Math.max(.7,Math.min(2,+n.scale)):Math.round(u*100)/100;e.style.setProperty("--ui",d);let f=h?n.tags:null;this._quietTags=f==="alerts"||h&&a&&f!=="always",this.$.tags.style.display=f==="none"?"none":"";let g=l?this.$.info.offsetHeight+12:0;e.style.setProperty("--info-h",g+"px");for(let m of this._tagEls||[])m.el.style.setProperty("--h",(c?m.hc:m.h)+"px");let _=a?0:o?this.$.info.offsetWidth*d+16:i||this._noMenu?0:this.$.menu.offsetWidth+16;if(this._scene){let m=this.$.hdr,p=a?m.offsetHeight+(this._quietTags||f==="none"?14:40):l?Math.round(m.offsetHeight*.45):0;this._scene.setInsets(this.$.foot.offsetHeight+8+g,p,a,_,l?{w:.88,h:.72}:null)}this._placeMap(o,g,_)}_mapOn(){return this._config.map===!0}_placeMap(e,t,n){let i=this.$.stage,r=i.clientWidth,a=i.clientHeight,o=this.$.mmap,c=String(this._config.map_position||"bottom-right");if(!this._mapOn()||r<200||a<200){this._mapBox=null,this._mini.clear(),o.classList.remove("on"),this.$.mdot.classList.remove("on"),this.$.mdest.classList.remove("on"),this.$.maddr.classList.remove("on");return}let l=c.includes("right"),h=c.includes("bottom"),u=this.$.info,d=this._ui||1,f=n||0,g=e?a-(u.offsetTop+u.offsetHeight*d):0,_=h&&!this.$.foot.classList.contains("empty")?this.$.foot.offsetHeight:0,m;if(e&&l&&h&&g>=120){let b=Math.min(r,f+170),M=Math.min(a,g+70);m={x:r-b,y:a-M,w:b,h:M,ax:(b-f/2-8)/b,ay:(M-g/2)/M,rx:.62,ry:.8,ext:0,top:M-g}}else{let b=r-(l?f:0),M=Math.round(Math.min(300,Math.max(150,b*.44),(a-t-_)*.7)),w=h&&!_?Math.min(t,70):0,A=M+w;m={x:l?r-f-M:0,y:h?a-t-_-M:0,w:M,h:A,ax:l?.68:.32,ay:(h?.72:.3)*M/A,rx:.72,ry:.72*M/A,ext:w}}this._mapBox=m,o.style.left=m.x+"px",o.style.top=m.y+"px",o.style.width=m.w+"px",o.style.height=m.h+"px";let p=o.querySelector(".mosm"),y=this.$.maddr,x=(m.ext||0)+6;p.style.left=l?"":"10px",p.style.right=l?"10px":"",p.style.top=h?"":"6px",p.style.bottom=h?x+"px":"",y.style.left=l?"":m.x+10+"px",y.style.right=l?r-m.x-m.w+10+"px":"",y.style.textAlign=l?"right":"left",y.style.top=h?"":m.y+6+Math.round(14*d)+"px",y.style.bottom=h?a-m.y-m.h+x+Math.round(14*d)+"px":"",y.style.maxWidth=Math.max(120,m.w-20)+"px",this._mapMarks(),this._renderMap()}_renderMap(){let e=this._mapBox,t=this._hass;if(!e||!t||!this._map)return;let n=this._ok("location"),i=n&&n.attributes||{},r=parseFloat(i.latitude),a=parseFloat(i.longitude),o=this._ok("shift"),c=!!o&&/^[drn]$/i.test(o.state),l=+this._config.map_span>0?+this._config.map_span:c?1500:400,h=this._dark()||this.$.stage.classList.contains("vivid"),u=this._config.map_destination===!1?null:this._nav(),d=u&&u.lat!=null?{lat:u.lat,lon:u.lon}:null,f=this._ui||1,g=String(this._config.map_position||""),_=!/left/.test(g),m=22*f,p=(e.top||0)+(/top/.test(g)?m:0),y=e.h-(e.ext||0)-(/top/.test(g)?0:m),x=e.top?Math.min(.2,110/e.w):.36,b=_?x*e.w:0,M=_?e.w:(1-x)*e.w,w=d?{ax:(b+M)/2/e.w,ay:(p+y)/2/e.h,rx:.66*(M-b)/e.w,ry:.62*(y-p)/e.h,fit:[Math.max(30,(M-b)/2-22*f),Math.max(24,(y-p)/2-34*f)]}:{ax:e.ax,ay:e.ay,rx:e.rx,ry:e.ry};this._mini.update(t,{lat:r,lon:a,span:l,dark:h,w:e.w,h:e.h,...w,driving:c,dest:d,numberFirst:Nr(t,this._config.language)==="en"},A=>{this.$.mmap.classList.toggle("on",A),this._mapMarks(),this._mapAddr()}),this._mapAddr()}_mapMarks(){let e=this._mapBox,t=this._mini.shown?this._mini.marks:null,n=this.$.mdot,i=this.$.mdest;if(!e)return;let r=t?t.car:[e.ax*e.w,e.ay*e.h];n.style.left=e.x+r[0]+"px",n.style.top=e.y+r[1]+"px",n.classList.toggle("on",!!t),t&&t.dest&&(i.style.left=e.x+t.dest[0]+"px",i.style.top=e.y+t.dest[1]+"px"),i.classList.toggle("on",!!(t&&t.dest))}_nav(){let e=this._ok("dest"),t=e&&e.attributes||{},n=parseFloat(t.latitude),i=parseFloat(t.longitude),r=isFinite(n)&&isFinite(i)&&!(n===0&&i===0),a=this._ok("eta"),o=this._num("dist_left"),c=this._ok("dest_name"),l=null,h=null;if(a){let u=parseFloat(a.state);if(a.attributes&&a.attributes.device_class==="timestamp"||/^\d{4}-\d\d-\d\dT/.test(a.state)){let d=new Date(a.state);isNaN(d)||(l=d,h=Math.round((d-Date.now())/6e4))}else isNaN(u)||(h=Math.round(/^h/i.test(this._unit("eta"))?u*60:u),l=new Date(Date.now()+h*6e4));h!=null&&h<-10&&(l=null,h=null)}return!r&&!l&&o==null?null:{lat:r?n:null,lon:r?i:null,name:c?String(c.state):"",at:l,mins:h,dist:o,distU:this._unit("dist_left")||"km",batt:this._num("arrival_batt"),delay:this._num("traffic")}}_mapAddr(){let e=this.$.maddr,t=this._ok("address"),n=!!this._mapBox&&this._mini.shown,i=this._config.map_address===!1||!n?"":t?String(t.state):this._mini.address,r=n&&this._config.map_destination!==!1?this._nav():null,a=r?["\u279C "+(r.name||this._mini.place||this._t("i_dest")),r.at?this._time(r.at):"",r.dist!=null?this._fmt(r.dist,r.dist<10?1:0)+" "+r.distU:""].filter(Boolean).join(" \xB7 "):"",o=(a?`<span class="mnav">${Qe(a)}</span>`:"")+(i?`<span class="mad">${Qe(i)}</span>`:"");e.innerHTML!==o&&(e.innerHTML=o),e.classList.toggle("on",!!o)}_setNoMenu(e){this._noMenu=!!e;let t=this.$.root;t.classList.toggle("no-menu",this._noMenu),this._noMenu&&t.classList.remove("menu-open"),this.$.scredit.innerHTML=this._noMenu?this._creditHtml(" \xB7 "):""}_fitHeight(){let e=window.visualViewport&&visualViewport.height||innerHeight,t=this.$.root.getBoundingClientRect().top+(scrollY||0);if(!(t>=0&&t<e*.5))return null;this._safe||(this._safe=document.createElement("div"),this._safe.style.cssText="position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none",document.body.appendChild(this._safe));let n=Math.floor(e-t-this._safe.offsetHeight-8);return n>=480?n+"px":null}_readonly(){return!!(this._config&&this._config.readonly)}_ent(e){return this._config.entities&&this._config.entities[e]||this._map[e]}_st(e){let t=this._ent(e),n=t?this._hass.states[t]:void 0,i=this._optim[e];return n&&(e==="frunk"||e==="trunk")&&n.state==="open"&&this._noData()?{...n,state:"unknown"}:!i||!n?n:(i.on?n.state!=="off"&&!gn.has(n.state):n.state==="off")||Date.now()>i.until?(delete this._optim[e],n):{...n,state:i.state}}_ok(e){let t=this._st(e);return t&&!gn.has(t.state)?t:null}_noData(){let e=this._ent("lock"),t=e&&this._hass.states[e];return!!t&&gn.has(t.state)}_num(e){let t=this._ok(e),n=t?parseFloat(t.state):NaN;return isNaN(n)?null:n}_unit(e){let t=this._st(e);return t&&t.attributes.unit_of_measurement||""}_locale(){let e=this._config.language;return e&&e!=="auto"?e:this._hass.locale&&this._hass.locale.language||"en"}_fmt(e,t=0){try{return new Intl.NumberFormat(this._locale(),{minimumFractionDigits:t,maximumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}_fs(e){try{return this._hass.formatEntityState?this._hass.formatEntityState(e):e.state}catch{return e.state}}_t(e){return Ur(this._hass,e,this._config.language)}_time(e){try{let t=e.toDateString()===new Date().toDateString();return new Intl.DateTimeFormat(this._locale(),t?{hour:"2-digit",minute:"2-digit"}:{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}).format(e)}catch{return e.toLocaleString()}}_targetTemp(){let e=this._ok("climate"),t=e&&e.attributes.temperature;return t!=null&&!isNaN(+t)?+t:this._num("temp_set")}_dataAge(){let e=0;for(let[t,n]of Object.entries(this._map||{})){if(t==="online"||!/^(sensor|binary_sensor)\./.test(n))continue;let i=this._hass.states[n];if(!i||gn.has(i.state))continue;let r=Date.parse(i.last_updated||i.last_changed||"");r>e&&(e=r)}return e?new Date(e):null}_dark(){let e=this._config.theme;return e==="dark"?!0:e==="light"?!1:!!(this._hass.themes&&this._hass.themes.darkMode)}_paint(){let e=xo(this._config.car_model).colors||Object.keys(Fi);return Fi[e.includes(this._config.color)?this._config.color:e[0]]||Fi.pearl_white}_render(){let e=this._hass,t=this._config;this._device=t.device_id||mi(e),this._map=Bi(e,this._device);let n=t.teslamate_device_id;if(n&&n!==this._device&&Dr(e,n)==="TeslaMate"){let d=Bi(e,n);for(let f of Object.keys(d))mt[f].kind==="info"&&(this._map[f]=d[f])}let i=this._dark(),r=this._paint(),a=Zx(r,i),o=this.$.root;if(o.classList.toggle("dark",i),o.classList.toggle("light",!i),o.classList.toggle("ro",this._readonly()),o.style.setProperty("--center",a.center),o.style.setProperty("--mid",a.mid),o.style.setProperty("--edge",a.edge),this.$.stage.classList.toggle("vivid",!!a.vivid),this._scene&&!this._scene.failed&&(this._scene.setTheme(i),this._scene.setPaint(r),this._scene.setInterior(t.interior==="black"?"black":"white"),this._scene.setFloorVivid&&this._scene.setFloorVivid(!i&&!!a.vivid)),!this._device||!Object.keys(this._map).length){this._structKey!=="empty"&&(this._structKey="empty",this._setNoMenu(!1),this._infoOn=!1,this._infoEls=[],this.$.info.innerHTML="",this._layout(),this.$.menu.innerHTML=`<div class="empty">${Qe(this._t("no_car"))}</div>`,this._feedback(this.$.menu)),this.$.name.textContent=t.name||"Tesla";return}let c=JSON.stringify([this._device,this._map,t.menu,t.shortcuts,t.entities,Nr(e,t.language),!!t.readonly,t.info,t.info_position,t.map,t.map_position]),l=c!==this._structKey;l&&(this._structKey=c,this._buildMenu(),this._buildShortcuts(),this._buildTags(),this._buildInfo()),this._renderHeader();let h=this._renderFoot();this._rows.forEach(d=>d.update()),this._scs.forEach(d=>d.update()),this._tagEls.forEach(d=>{d.update();let f=d.el.querySelector(".pill");d.pw=f?f.offsetWidth*(this._ui||1):0});let u=this._renderInfo();l||h||u?this._layout():this._renderMap(),this._syncScene()}_syncScene(){if(!this._scene||this._scene.failed||!this._map)return;this._scene.maxFps=+this._config.fps>0?Math.max(5,+this._config.fps):0,this._scene.setPlate(this._config.plate,this._config.plate_country);let{charging:e,plugged:t}=this._chargeInfo(),n=(b,M)=>this._ent(b)?this._ok(b):this._ok(M),i=n("climate","ro_climate"),r=b=>{let M=this._ok("tpms_warn_"+b);return!!(M&&M.state==="on")},a={frunk:"ro_frunk",trunk:"ro_trunk",charge_port:"ro_port"},o=b=>{let M=a[b]?n(b,a[b]):this._ok(b);return!!(M&&(M.state==="open"||M.state==="on"))},c=n("sentry","ro_sentry"),l={off:0,low:1,medium:2,med:2,high:3,0:0,1:1,2:2,3:3,"heat low":1,"heat medium":2,"heat high":3},h=b=>{let M=this._ok(b);return M&&l[String(M.state).toLowerCase()]||0},u=b=>{let M=this._ok(b),w=this._ok(b+"_cool");return!!(M&&/^cool /i.test(M.state)||w&&String(w.state).toLowerCase()!=="off")},d=this._ok("steering_heat"),f=this._ok("steering_level"),g=!!(d&&d.state==="on"||f&&h("steering_level")>0);this._scene.setCarState({sentry:!!(c&&c.state==="on"),charging:e,plugged:!!t,climate:!!(i&&i.state!=="off"),tpmsWarn:{fl:r("fl"),fr:r("fr"),rl:r("rl"),rr:r("rr")},seatHeat:{fl:h("seat_fl"),fr:h("seat_fr"),rl:h("seat_rl"),rr:h("seat_rr")},seatCool:{fl:u("seat_fl"),fr:u("seat_fr")},steerHeat:g,open:{port:o("charge_port"),frunk:o("frunk"),trunk:o("trunk"),df:o("door_df"),dr:o("door_dr"),pf:o("door_pf"),pr:o("door_pr")}});let _=this._num("energy_added");this._scene.setFloorText&&this._scene.setFloorText(t&&_!=null?"+"+this._fmt(_,1)+" "+(this._unit("energy_added")||"kWh"):"");let m=this._config.charger||"plugged",p=t&&this._fastCharge(e),y=this._ok("wall_connector"),x=!!(y&&/error|fault|falha/i.test(y.state));this._scene.setWallConnector&&this._scene.setWallConnector({show:m==="always"?!p:m==="off"?!1:!!t&&!p,connected:!!t&&!p,led:x?"error":!t||p?"standby":e?"charge":"blue"}),this._scene.setSupercharger&&this._scene.setSupercharger({show:m!=="off"&&p})}_fastCharge(e){let t=this._ok("fast_charger");if(t)return t.state==="on";let n=this._ok("cable"),i=n&&n.attributes||{};if(i.fast_charger_present===!0)return!0;let r=this._ok("charger_type"),a=String(r?r.state:i.fast_charger_type||"");if(/supercharger|ccs|chademo|combo/i.test(a))return!0;if(/singlewirecan/i.test(a)||!e)return!1;let o=this._ok("charge_power"),c=this._unit("charge_power"),l=this._num("charge_power");l!=null&&/^w$/i.test(c)&&(l/=1e3);let h=this._num("charger_current")??(o&&o.attributes.charger_amps_actual!=null?parseFloat(o.attributes.charger_amps_actual):null);return h!=null&&!isNaN(h)&&l!=null&&h<=1&&l>3?!0:l!=null&&l>22}_chargeInfo(){let e=this._ok("charging"),t=this._ok("cable"),n=e?e.state:t&&t.attributes.charging_state,i=n?String(n).toLowerCase():"",r=i==="charging"||i==="starting",a=r||(t?t.state==="on":!!(i&&i!=="disconnected")),o=this._minsToFull();return{st:i,charging:r,plugged:a,complete:i==="complete",mins:o,power:this._num("charge_power"),powerU:this._unit("charge_power")||"kW"}}_minsToFull(){let e=this._ok("time_to_full");if(!e)return null;let t=String(e.state).trim();if(e.attributes.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}[T ]/.test(t)){let i=Date.parse(t);return isNaN(i)?null:Math.max(0,(i-Date.now())/6e4)}let n=parseFloat(t);return isNaN(n)?null:(/^h/.test(this._unit("time_to_full"))&&(n*=60),n)}_dur(e){if(e==null)return"";e=Math.round(e);let t=Math.floor(e/60),n=e%60;return t?`${t} h ${String(n).padStart(2,"0")} min`:`${n} min`}_renderHeader(){let e=this.$,t=this._config,n=this._hass.devices&&this._hass.devices[this._device];e.name.textContent=t.name||n&&(n.name_by_user||n.name)||"Tesla";let i=this._num("battery"),r=this._num("range"),a=this._chargeInfo();e.fill.style.width=(i==null?0:Math.max(4,Math.min(100,i)))+"%",e.pct.textContent=i==null?"\u2014":this._fmt(i)+" %",e.rng.textContent=r==null?"":"\xB7 "+this._fmt(r)+" "+this._unit("range"),e.batt.classList.toggle("charging",a.charging),e.batt.classList.toggle("low",i!=null&&i<=15&&!a.charging);let o=[],c=this._ok("shift"),l=c?c.state.toLowerCase():"",h=this._ok("online"),u=this._ok("ro_state");if(/^[drn]$/.test(l)){let M=this._num("speed");o.push(this._t("driving")+(M!=null?" \xB7 "+this._fmt(M)+" "+this._unit("speed"):""))}else a.charging?o.push(this._t("charging_s")+(a.mins!=null?" \xB7 "+this._dur(a.mins)+" "+this._t("until")+" "+((this._num("charge_limit")??this._num("ro_limit"))!=null?this._fmt(this._num("charge_limit")??this._num("ro_limit"))+" %":"100 %"):"")):a.complete&&a.plugged?o.push(this._t("complete")):a.plugged?o.push(this._t("plugged")):h&&h.state==="off"||u&&/^asleep$/i.test(u.state)?o.push(this._t("asleep")):u&&/^offline$/i.test(u.state)?o.push(this._t("offline")):o.push(this._t("parked"));let d=!this._ent("lock")&&this._ok("ro_locked");d&&d.state==="off"&&o.push(this._t("locked"));let f=this._ok("location");f&&o.push(f.state==="home"?this._t("home"):f.state==="not_home"?this._t("away"):this._fs(f)),e.status.innerHTML=`<ha-icon icon="${a.charging?"mdi:ev-station":f?"mdi:map-marker-outline":"mdi:car-outline"}"></ha-icon><span>${o.map(Qe).join(' <span class="dotsep">\xB7</span> ')}</span>`;let g=this._num("inside_temp"),_=this._num("outside_temp");e.temps.innerHTML=g==null&&_==null?"":`<ha-icon icon="mdi:thermometer"></ha-icon><span>${[g!=null?this._t("inside")+" "+this._fmt(g)+"\xB0":"",_!=null?this._t("outside")+" "+this._fmt(_)+"\xB0":""].filter(Boolean).join(' <span class="dotsep">\xB7</span> ')}</span>`;let m=[];d&&d.state==="on"&&m.push(`<span class="alert"><ha-icon icon="mdi:lock-open-variant"></ha-icon>${Qe(this._t("unlocked"))}</span>`);let p={df:"seat_fl",pf:"seat_fr",dr:"seat_rl",pr:"seat_rr"},y=0;for(let M of Object.keys(p)){let w=this._ok("door_"+M);w&&w.state==="on"&&y++}let x=this._infoOn?this._infoSecs():[];y&&!x.includes("security")&&m.push(`<span class="alert"><ha-icon icon="mdi:car-door"></ha-icon>${y} ${Qe(this._t(y>1?"doors_open":"door_open"))}</span>`);for(let M of["fl","fr","rl","rr"]){let w=this._ok("tpms_warn_"+M);if(w&&w.state==="on"){m.push(`<span class="alert"><ha-icon icon="mdi:car-tire-alert"></ha-icon>${Qe(this._t("tyres"))}</span>`);break}}let b=this._ok("update");b&&b.state==="on"&&!x.includes("vehicle")&&m.push(`<span class="alert info"><ha-icon icon="mdi:update"></ha-icon>${Qe(this._t("update"))}</span>`),e.alerts.innerHTML=m.join("")}_renderFoot(){let e=this.$,t=this._num("odometer"),n=this._infoOn&&this._infoSecs().includes("vehicle");e.odo.innerHTML=t==null||n?"":`<span class="cap">${Qe(this._t("odometer"))}</span><span class="v">${this._fmt(t)} ${Qe(this._unit("odometer"))}</span>`;let i=o=>this._num("tpms_"+o);if(["fl","fr","rl","rr"].every(o=>i(o)==null))e.tyres.innerHTML="";else{let o=this._unit("tpms_fl"),c=/psi/i.test(o)?0:1,l=h=>{let u=i(h),d=this._ok("tpms_warn_"+h);return`<span class="${d&&d.state==="on"?"w":""}">${u==null?"\u2014":this._fmt(u,c)}</span>`};e.tyres.innerHTML=`<span class="cap">${Qe(this._t("tyres"))} \xB7 ${Qe(o)}</span><div class="tv">${l("fl")}${$x}${l("fr")}${l("rl")}${l("rr")}</div>`}let r=!e.odo.innerHTML&&!e.tyres.innerHTML&&!(this._scs&&this._scs.length),a=e.foot.classList.contains("empty");return e.foot.classList.toggle("empty",r),r!==a}_infoSecs(){if(!this._readonly())return[];let e=this._config.info;return e===!1?[]:(Array.isArray(e)?e:jn).filter((t,n,i)=>jn.includes(t)&&i.indexOf(t)===n)}_buildInfo(){let e=this.$.info,t=this._infoSecs();e.innerHTML="",this._infoEls=[];for(let n of t){let i=document.createElement("section");i.className="isec isec-"+n,i.innerHTML=`<div class="it">${Qe(this._t(Or[n]))}</div><div class="ib"></div>`,e.appendChild(i),this._infoEls.push({s:n,el:i,body:i.querySelector(".ib"),html:null})}if(this._infoOn=t.length>0,this._infoOn){let n=document.createElement("div");n.className="credit",n.innerHTML=this._creditHtml(" \xB7 "),e.appendChild(n)}}_renderInfo(){if(!this._infoOn)return!1;this._infoEls.some(t=>t.s==="charging")&&this._stats.poll(this._hass,this._ent("energy_added"),this._ent("odometer"),/^mi/i.test(this._unit("odometer"))?"mi":"km",()=>{this._built&&this._hass&&this._render()});let e=!1;for(let t of this._infoEls){let n=Wh(this,t.s);n!==t.html&&(!n!=!t.html&&(e=!0),t.html=n,t.body.innerHTML=n,t.el.hidden=!n)}return e}_chargeStats(){return this._stats.data}_buildTags(){let e=this.$.tags;e.innerHTML="",this._tagEls=[];let t=this._readonly(),n=(a,o,c)=>{if(!this._ent(o))return;let l=document.createElement("div");l.className="tag"+(c.round?" round":""),l.style.setProperty("--h",(c.h||34)+"px");let h=t?"div":"button";l.innerHTML=`<span class="stem"></span><span class="dot"></span><${h} class="pill"><ha-icon></ha-icon>${c.round?"":'<span class="t"><b></b><small></small></span>'}</${h}>`,t||(l.querySelector(".pill").onclick=()=>this._act(o)),e.appendChild(l);let u={el:l,anchor:a,h:c.h||34,hc:c.hc||Math.round((c.h||34)*.65),update:()=>c.update(l,this._st(o))};return this._tagEls.push(u),u};n("lock","lock",{round:!t,h:30,hc:22,update:(a,o)=>{let c=!!o&&!gn.has(o.state),l=c&&o.state==="locked";a.querySelector("ha-icon").setAttribute("icon",l||!c?"mdi:lock":"mdi:lock-open-variant"),a.classList.toggle("warn",c&&!l);let h=c?this._t(l?"locked":"unlocked"):"";a.querySelector(".pill").setAttribute("aria-label",this._t("lock")+(h?": "+h:""));let u=a.querySelector("b");u&&(u.textContent=this._t("i_lock"),a.querySelector("small").textContent=h)}});let i=(a,o,c)=>(l,h)=>{let u=h&&h.state==="open",d=!!h&&!gn.has(h.state);l.querySelector("ha-icon").setAttribute("icon",c),l.querySelector("b").textContent=this._t(o),l.querySelector("small").textContent=d?this._t(u?"open":"closed"):"",l.classList.toggle("warn",u)};n("frunk","frunk",{h:46,hc:30,update:i("frunk","frunk","mdi:car-select")}),n("trunk","trunk",{h:112,hc:48,update:i("trunk","trunk","mdi:car-back")});let r=this._ent("charge_port")?"charge_port":this._ent("charging")?"charging":null;r&&n("port",r,{h:40,hc:28,update:a=>{let o=this._chargeInfo();a.querySelector("ha-icon").setAttribute("icon",o.charging?"mdi:lightning-bolt":(o.plugged,"mdi:ev-plug-type2")),a.classList.toggle("charging",o.charging),a.classList.toggle("plugged",o.plugged&&!o.charging);let c=this._ok("charge_port"),l=!this._ent("charge_port")&&this._ok("ro_port");a.classList.toggle("warn",!o.charging&&!o.plugged&&(!!c&&c.state==="open"||!!l&&l.state==="on"));let h=a.querySelector("b"),u=a.querySelector("small");if(o.charging)h.textContent=o.power!=null?this._fmt(o.power,o.power<10?1:0)+" "+o.powerU:this._t("charging_s"),u.textContent="";else if(o.plugged)h.textContent=this._t(o.complete?"complete":"plugged"),u.textContent=this._t("charge_port");else if(this._ent("charge_port")){let d=this._ok("charge_port");h.textContent=this._t("charge_port"),u.textContent=this._t(d&&d.state==="open"?"open":"closed")}else{let d=this._ok("ro_port");h.textContent=this._t("charge_port"),u.textContent=this._t(d&&d.state==="on"?"open":"closed")}}})}_placeTags(){if(!this._tagEls||!this._scene)return;let e=this._quietTags,t=this.$.stage.clientWidth;for(let n of this._tagEls){let i=this._scene.project(n.anchor);if(!i){n.el.classList.add("hide");continue}n.el.classList.toggle("hide",!i.visible||e&&!/(^| )(warn|charging|plugged)( |$)/.test(n.el.className)),n.el.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`;let r=(n.pw||0)/2,a=r?Math.round(Math.max(8+r-i.x,Math.min(0,t-8-r-i.x))):0;a!==n.dx&&(n.dx=a,n.el.style.setProperty("--dx",a+"px"))}}_shortcutKeys(){return this._readonly()?[]:(this._config.shortcuts||Us).filter(e=>this._ent(e)&&mt[e]&&mt[e].kind==="action"&&!di.includes(e)).slice(0,6)}_buildShortcuts(){let e=this.$.shortcuts;e.innerHTML="",this._scs=[];let t=this._shortcutKeys();for(let n of t){let i=document.createElement("button");i.className="sc",i.innerHTML=`<span class="c"><ha-icon icon="${mt[n].icon}"></ha-icon></span><span class="l"></span>`,i.onclick=()=>this._act(n),e.appendChild(i),this._scs.push({update:()=>{let r=this._st(n);i.classList.toggle("on",this._isOn(n,r)),i.classList.toggle("busy",this._busy.has(n));let a=["climate","windows"].includes(n)?this._t("sc_"+n):this._t(n);n==="climate"&&r&&r.state!=="off"&&r.attributes.temperature!=null&&(a=this._fmt(r.attributes.temperature,1)+"\xB0"),n==="lock"&&(a=this._t(r&&r.state==="locked"?"locked":"unlocked"),i.querySelector("ha-icon").setAttribute("icon",r&&r.state==="locked"?"mdi:lock":"mdi:lock-open-variant")),i.querySelector(".l").textContent=a,i.setAttribute("aria-label",this._t(n))}})}}_isOn(e,t){if(!t)return!1;let n=mt[e].d;return n==="switch"?t.state==="on":n==="climate"?t.state!=="off"&&!gn.has(t.state):n==="cover"?t.state==="open":n==="lock"?t.state==="unlocked":!1}_menuKeys(){if(this._readonly())return[];let e=this._config,t=this._shortcutKeys();return(Array.isArray(e.menu)?e.menu.filter(i=>mt[i]&&this._ent(i)):Object.keys(mt).filter(i=>mt[i].kind==="action"&&this._ent(i)&&!this._hiddenByDefault(i))).filter(i=>!di.includes(i)&&(i==="climate"||!t.includes(i)))}_buildMenu(){let e=this.$.menu;this._rows=[];let t=this._menuKeys();this._setNoMenu(!t.length);let n=this._t("menu_title");e.innerHTML=`<span class="grab"></span><div class="mh"><h2>${Qe(n)}</h2><button class="x" aria-label="${Qe(this._t("close"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>`,e.querySelector(".x").onclick=()=>this._menu(!1),this.shadowRoot.querySelector(".menubtn span").textContent=n;for(let r of Hh){let a=t.filter(l=>mt[l].sec===r);if(!a.length)continue;let o=document.createElement("div");o.className="sec sec-"+r,o.innerHTML=`<div class="st">${Qe(this._t("sec_"+r))}</div><div class="grp"></div>`;let c=o.querySelector(".grp");a.forEach(l=>this._rows.push(this._row(c,l))),e.appendChild(o)}this._feedback(e);let i=document.createElement("div");i.className="credit",i.innerHTML=this._creditHtml("<br>"),e.appendChild(i)}_creditHtml(e){let t=xo(this._config.car_model).credit;return`Garage for Tesla ${Ah} \xB7 ${Qe(this._t("not_affiliated"))}${e}${Qe(this._t("model_credit"))}: <a href="${Qe(t.url)}" target="_blank" rel="noopener">\u201C${Qe(t.title)}\u201D</a> \xB7 ${Qe(t.author)} \xB7 <a href="${Qe(t.licenseUrl)}" target="_blank" rel="noopener">${Qe(t.license)}</a>${t.changed?" \xB7 "+Qe(this._t("model_changed")):""}${this._mapOn()?` \xB7 ${Qe(this._t("map_credit"))}: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap</a>`:""}`}_feedback(e){if(this._config.feedback===!1)return;let t=this._hass,n=document.createElement("div");n.className="fb";let i=[...new Set(Object.keys(mt).map(a=>this._ent(a)).map(a=>a&&t.entities&&t.entities[a]&&t.entities[a].platform).filter(Boolean))],r={version:Ah,model:xo(this._config.car_model).name,integration:i.join(", "),ha:t.config&&t.config.version,client:cf()};n.innerHTML=[["idea","mdi:lightbulb-outline"],["bug","mdi:bug-outline"]].map(([a,o])=>`<a data-fb="${a}" href="${Qe(lf(a,r))}" target="_blank" rel="noopener"><ha-icon icon="${o}"></ha-icon>${Qe(this._t("fb_"+a))}</a>`).join(""),e.appendChild(n)}_row(e,t){let n=mt[t],i=document.createElement("div");i.className="row";let r=t==="climate"&&this._shortcutKeys().includes("climate");i.innerHTML=`<span class="ic"><ha-icon icon="${r?"mdi:thermometer":n.icon||"mdi:car"}"></ha-icon></span><div class="top"><div class="tt"><b>${Qe(this._t(r?"temp":t))}</b><small></small></div></div>`,e.appendChild(i);let a=i.querySelector(".top"),o=i.querySelector("small"),c=()=>this._ent(t),l=()=>{};if(["switch","lock"].includes(n.d)||n.d==="climate"){let h=document.createElement("button");h.className="sw",h.setAttribute("role","switch"),r||a.appendChild(h),h.onclick=()=>this._act(t);let u;if(n.d==="climate"){u=document.createElement("div"),u.className="stp",u.innerHTML='<button class="m" aria-label="\u2212">\u2212</button><span class="v"></span><button class="p" aria-label="+">+</button>',a.appendChild(u);let d=f=>{let g=this._st(t);if(!g)return;let _=g.attributes,m=parseFloat(this._pendTemp!=null?this._pendTemp:_.temperature)||21,p=_.target_temp_step||.5,y=Math.min(_.max_temp||28,Math.max(_.min_temp||15,Math.round((m+f*p)/p)*p));this._pendTemp=y,u.querySelector(".v").textContent=this._fmt(y,1)+"\xB0",clearTimeout(this._tempT),this._tempT=setTimeout(()=>{this._call("climate","set_temperature",{entity_id:c(),temperature:y},t),this._pendTemp=null},700)};u.querySelector(".m").onclick=()=>d(-1),u.querySelector(".p").onclick=()=>d(1)}l=()=>{let d=this._st(t),f=n.d==="lock"?d&&d.state==="locked":this._isOn(t,d);h.classList.toggle("on",!!f),i.classList.toggle("on",!!f&&!r),h.classList.toggle("busy",this._busy.has(t)),h.setAttribute("aria-checked",f?"true":"false"),i.classList.toggle("off-line",!d||gn.has(d.state)),n.d==="lock"?o.textContent=this._t(f?"locked":"unlocked"):n.d==="climate"?(o.style.display="none",u&&this._pendTemp==null&&d&&(u.querySelector(".v").textContent=d.attributes.temperature!=null?this._fmt(d.attributes.temperature,1)+"\xB0":"\u2014")):o.style.display="none"}}else if(n.d==="cover"||n.d==="button"){let h=document.createElement("button");h.className="cta",a.appendChild(h),h.onclick=()=>this._act(t),l=()=>{let u=this._st(t);if(h.classList.toggle("busy",this._busy.has(t)),i.classList.toggle("off-line",!u||gn.has(u.state)&&n.d!=="button"),n.d==="button"){h.textContent=this._t("press"),o.textContent="",o.style.display="none";return}let d=u&&u.state==="open";o.textContent=t==="windows"?d?this._t("vented"):this._t("closed"):d?this._t("open"):this._t("closed"),h.textContent=d?this._t("s_close"):t==="windows"?this._t("s_vent"):this._t("s_open")}}else if(n.d==="select"){let h=document.createElement("div");h.className="seg",i.appendChild(h),o.style.display="none";let u=null,d=null,f=!1,g=i.querySelector(".ic"),_=w=>/^cool /i.test(w),m=w=>/^heat /i.test(w),p={seat_fl:"seat_fl_cool",seat_fr:"seat_fr_cool"}[t],y=()=>p?this._ok(p):null,x=w=>!!w&&!gn.has(w.state)&&String(w.state).toLowerCase()!=="off",b=()=>this._seatMode[t]||"heat",M=w=>{let A=w.attributes.options||[],T=A.some(_),v=y(),S=T||!!v;if(g.classList.toggle("pick",S),g.setAttribute("role",S?"button":""),g.setAttribute("aria-label",S?this._t("seat_mode"):""),S&&g.querySelector("ha-icon").setAttribute("icon",b()==="cool"?"mdi:car-seat-cooler":"mdi:car-seat-heater"),h.innerHTML="",S&&f){for(let[L,H]of[["heat","mdi:car-seat-heater"],["cool","mdi:car-seat-cooler"]]){let U=document.createElement("button");U.className="mode"+(b()===L?" on":""),U.innerHTML=`<ha-icon icon="${H}"></ha-icon>${Qe(this._t("seat_"+L))}`,U.onclick=()=>{this._seatMode[t]=L,f=!1,u=null,l()},h.appendChild(U)}return}let E=!T&&v&&b()==="cool"?p:t,k=E===t?A:v.attributes.options||[],D=T?k.filter(L=>b()==="cool"?!m(L):!_(L)):k.slice();D.sort((L,H)=>(/^auto$/i.test(L)?1:0)-(/^auto$/i.test(H)?1:0)),D.forEach((L,H)=>{let U=document.createElement("button");U.dataset.v=L,U.dataset.k=E,U.textContent=this._segLabel(L,H,D),U.onclick=()=>{this._call("select","select_option",{entity_id:this._ent(E),option:L},t);let $=v&&!T?E===t?p:t:null,G=$&&this._ok($);String(L).toLowerCase()!=="off"&&x(G)&&this._call("select","select_option",{entity_id:this._ent($),option:(G.attributes.options||[]).find(ie=>/^off$/i.test(ie))||"off"},t)},h.appendChild(U)})};g.onclick=()=>{g.classList.contains("pick")&&(f=!f,u=null,l())},l=()=>{let w=this._st(t);if(!w)return;let A=y(),T=JSON.stringify([w.state,A&&A.state]);T!==d&&(d=T,_(w.state)||x(A)?this._seatMode[t]="cool":(m(w.state)||A&&x(w))&&(this._seatMode[t]="heat"),u=null);let v=JSON.stringify([w.attributes.options,A&&A.attributes.options,b(),f]);v!==u&&(u=v,M(w)),h.querySelectorAll("button[data-v]").forEach(S=>{let E=this._ok(S.dataset.k);S.classList.toggle("on",!!E&&S.dataset.v===E.state)})}}else if(n.d==="number"){let h=document.createElement("span");h.className="val",a.appendChild(h),o.style.display="none";let u=document.createElement("div");u.className="sl",u.innerHTML='<input type="range">',i.appendChild(u);let d=u.querySelector("input"),f=!1,g=()=>{let _=(d.value-d.min)/(d.max-d.min||1)*100;d.style.setProperty("--p",_+"%"),h.textContent=this._fmt(+d.value)+" "+this._unit(t)};d.oninput=()=>{f=!0,g()},d.onchange=()=>{f=!1,this._call("number","set_value",{entity_id:c(),value:+d.value},t)},l=()=>{let _=this._st(t);if(!_||f)return;let m=_.attributes;d.min=m.min!=null?m.min:0,d.max=m.max!=null?m.max:100,d.step=m.step||1,gn.has(_.state)||(d.value=_.state),g()}}return{update:l}}_hiddenByDefault(e){return kr.includes(e)&&!(e==="steering_level"&&!this._ent("steering_heat"))}_segLabel(e,t,n){let i=String(e).toLowerCase().replace(/^(heat|cool) /,"");return i==="off"?this._t("off_short"):{low:"1",medium:"2",high:n&&!n.some(o=>/medium$/i.test(String(o)))?"2":"3",1:"1",2:"2",3:"3",auto:"Auto"}[i]||String(e)}_act(e){if(this._readonly())return;let t=mt[e],n=this._st(e),i=this._ent(e);if(!t||!i)return;let r=()=>{switch(t.d){case"lock":{let o=n&&n.state==="locked";this._call("lock",o?"unlock":"lock",{entity_id:i},e),this._scene&&this._scene.fx("lock");break}case"switch":this._call("switch",n&&n.state==="on"?"turn_off":"turn_on",{entity_id:i},e);break;case"climate":this._climate(n,i,e);break;case"cover":{let o=n&&n.state==="open",c=n&&n.attributes.supported_features;if(o&&c!=null&&!(+c&2)){this._toast(this._t(e==="frunk"?"m_frunk":e==="trunk"?"hand_trunk":"failed"));break}this._call("cover",o?"close_cover":"open_cover",{entity_id:i},e);break}case"button":this._call("button","press",{entity_id:i},e),e==="flash"&&this._scene&&this._scene.fx("flash"),e==="honk"&&this._scene&&this._scene.fx("honk");break;default:break}},a=null;e==="lock"&&n&&n.state==="locked"?a={t:"c_lock",m:"m_lock",v:"v_unlock",i:"mdi:lock-open-variant"}:(e==="frunk"||e==="trunk")&&!(n&&n.state==="open")?a={t:"c_"+e,m:"m_"+e,v:"v_open",i:t.icon}:e==="valet"?a={t:"c_valet",m:"",v:"v_ok",i:t.icon}:e==="keyless"&&(a={t:"c_keyless",m:"",v:"v_enable",i:t.icon}),a&&this._config.confirm!==!1?this._confirm(a,r):r()}async _climate(e,t,n){if(this._readonly())return;let i=!!e&&e.state!=="off",r=e&&e.attributes||{},a=+r.supported_features||0,o=r.hvac_modes||[],c=["heat_cool","auto","cool","heat"].find(h=>o.includes(h))||o.find(h=>h!=="off")||"heat_cool";this._optim[n]={on:!i,state:i?"off":c,until:Date.now()+12*6e4},(a&(i?256:128)?await this._call("climate",i?"turn_off":"turn_on",{entity_id:t},n):await this._call("climate","set_hvac_mode",{entity_id:t,hvac_mode:i?"off":c},n))||(delete this._optim[n],this._render())}async _call(e,t,n,i){if(this._readonly())return!1;i&&(this._busy.add(i),this._render());try{return await this._hass.callService(e,t,n),!0}catch(r){return this._toast(this._t("failed")+(r&&r.message?": "+r.message:"")),!1}finally{i&&(this._busy.delete(i),this._render())}}_confirm(e,t){if(this._readonly())return;let n=this.$.scrim,i=e.m?this._t(e.m):"";n.querySelector("b").textContent=this._t(e.t),n.querySelector("p").textContent=i,n.querySelector("p").style.display=i?"":"none",n.querySelector(".sic ha-icon").setAttribute("icon",e.i||"mdi:help"),n.querySelector(".no").textContent=this._t("cancel"),n.querySelector(".yes").textContent=this._t(e.v),this._pending=t,n.classList.add("show")}_closeConfirm(e){let t=this._pending;this._pending=null,this.$.scrim.classList.remove("show"),e&&t&&t()}_menu(e){this.$.root.classList.toggle("menu-open",!!e)}_toast(e){let t=this.$.toast;t.textContent=e,t.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>t.classList.remove("show"),2800)}};customElements.get(Pr)||customElements.define(Pr,Rh);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===Pr)||window.customCards.push({type:Pr,name:"Garage for Tesla RO",description:"3D dashboard for your Tesla with a read-only mode and an info panel (fork of Garage for Tesla).",preview:!1,documentationURL:wh});console.info(`%c GARAGE FOR TESLA RO %c ${Ah} `,"background:#111;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px","background:#e31937;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px");export{Ah as VERSION};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
