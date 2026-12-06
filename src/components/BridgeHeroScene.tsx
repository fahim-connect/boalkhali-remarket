"use client";

import { useEffect, useId, useMemo, useRef } from "react";

/* Hero animation: afternoon book exchange under the Boalkhali bridge.
   CSS is scoped under .bhs and SVG ids are unique per instance (useId),
   so rendering this component twice (mobile + desktop) is safe. */

const CSS = `.bhs text{font-family:var(--font-hind-siliguri),"Hind Siliguri",sans-serif;font-weight:600}
.bhs [data-d]{transition:transform .35s ease-out}
.bhs .bus{animation:bhs-bus 12s linear infinite}
@keyframes bhs-bus{from{transform:translateX(-90px)}to{transform:translateX(720px)}}
.bhs .boat{animation:bhs-boat 28s linear infinite}
@keyframes bhs-boat{from{transform:translateX(-90px)}to{transform:translateX(720px)}}
.bhs .bird{animation:bhs-bird 16s linear infinite}
@keyframes bhs-bird{from{transform:translateX(-60px)}to{transform:translateX(700px)}}
.bhs .cloud{animation:bhs-bird 70s linear infinite}
.bhs .sun{animation:bhs-sun 6s ease-in-out infinite alternate}
@keyframes bhs-sun{to{transform:translateY(6px)}}
.bhs .wave{animation:bhs-wave 4s ease-in-out infinite alternate}
@keyframes bhs-wave{to{transform:translateX(18px)}}
.bhs .fr{transform-box:fill-box;transform-origin:0 100%;animation:bhs-fr 3.5s ease-in-out infinite alternate}
@keyframes bhs-fr{to{transform:rotate(4deg)}}
.bhs .leg{transform-box:view-box;transform-origin:0 0;animation:bhs-leg .55s ease-in-out infinite alternate}
.bhs .leg.b{animation-direction:alternate-reverse}
@keyframes bhs-leg{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.bhs .mv{animation:bhs-mv 24s step-end infinite}
@keyframes bhs-mv{0%{opacity:1}36%{opacity:0}80%{opacity:1}}
.bhs .st{opacity:0;animation:bhs-st 24s step-end infinite}
@keyframes bhs-st{0%{opacity:0}36%{opacity:1}80%{opacity:0}}
.bhs .girl{animation:bhs-walk 24s ease-in-out infinite}
@keyframes bhs-walk{0%{transform:translateX(-50px)}36%,80%{transform:translateX(412px)}100%{transform:translateX(-60px)}}
.bhs .face{animation:bhs-face 24s step-end infinite}
@keyframes bhs-face{0%{transform:scaleX(1)}80%{transform:scaleX(-1)}}
.bhs .hr{animation:bhs-hr 24s step-end infinite}
@keyframes bhs-hr{0%{opacity:1}64%{opacity:0}}
.bhs .hb{display:none}
.bhs .b1,.bhs .b2,.bhs .b3,.bhs .b4,.bhs .b5{opacity:0}
.bhs .b1{animation:bhs-b1 20s infinite}
@keyframes bhs-b1{0%,36%{opacity:0}38%,42%{opacity:1}44%,100%{opacity:0}}
.bhs .b2{animation:bhs-b2 20s infinite}
@keyframes bhs-b2{0%,43%{opacity:0}45%,49%{opacity:1}51%,100%{opacity:0}}
.bhs .b3{animation:bhs-b3 20s infinite}
@keyframes bhs-b3{0%,50%{opacity:0}52%,57%{opacity:1}59%,100%{opacity:0}}
.bhs .b4{animation:bhs-b4 20s infinite}
@keyframes bhs-b4{0%,57%{opacity:0}59%,63%{opacity:1}65%,100%{opacity:0}}
.bhs .b5{animation:bhs-b5 20s infinite}
@keyframes bhs-b5{0%,66%{opacity:0}68%,73%{opacity:1}75%,100%{opacity:0}}
.bhs .fr1,.bhs .fb1{opacity:0}
.bhs .fr1{animation:bhs-fr1 20s ease-in-out infinite}
@keyframes bhs-fr1{0%,59%{opacity:0;transform:translate(0,0)}60%{opacity:1;transform:translate(0,0)}66%{opacity:1;transform:translate(130px,10px)}67%,100%{opacity:0;transform:translate(130px,10px)}}
.bhs .fb1{animation:bhs-fb1 20s ease-in-out infinite}
@keyframes bhs-fb1{0%,60%{opacity:0;transform:translate(0,0)}61%{opacity:1;transform:translate(0,0)}67%{opacity:1;transform:translate(-133px,0px)}68%,100%{opacity:0;transform:translate(-133px,0px)}}
.bhs .sell{transform-box:fill-box;transform-origin:50% 100%;animation:bhs-sell 20s ease-in-out infinite}
@keyframes bhs-sell{0%,58%{transform:rotate(0)}62%{transform:rotate(-7deg)}66%,100%{transform:rotate(0)}}
.bhs .lamp{transform-box:fill-box;transform-origin:50% 0;animation:bhs-lamp 3s ease-in-out infinite alternate}
@keyframes bhs-lamp{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.bhs *{animation:none!important;transition:none!important}
.bhs .b1{opacity:1}}
.bhs .graze{transform-box:fill-box;transform-origin:100% 50%;animation:bhs-graze 4s ease-in-out infinite}
@keyframes bhs-graze{50%{transform:rotate(18deg)}}
.bhs .duck{animation:bhs-duck 10s ease-in-out infinite alternate}
@keyframes bhs-duck{to{transform:translateX(70px)}}
.bhs .kash{transform-box:fill-box;transform-origin:50% 100%;animation:bhs-kash 3s ease-in-out infinite alternate}
@keyframes bhs-kash{to{transform:rotate(6deg)}}
.bhs .fa{animation:bhs-step .9s linear infinite}
.bhs .fb{animation:bhs-step .9s linear -.45s infinite}
@keyframes bhs-step{0%{transform:translate(6px,0)}60%{transform:translate(-6px,0)}80%{transform:translate(0,-4px)}100%{transform:translate(6px,0)}}
.bhs .arm{transform-box:view-box;transform-origin:-9px -37px;animation:bhs-arm 20s ease-in-out infinite}
@keyframes bhs-arm{0%,57%{transform:rotate(0)}61%,65%{transform:rotate(38deg)}69%,100%{transform:rotate(0)}}
.bhs .wk{animation:bhs-wk 18s linear infinite}
@keyframes bhs-wk{from{transform:translateX(-80px)}to{transform:translateX(720px)}}
.bhs .boy{animation:bhs-boy 24s ease-in-out infinite}
@keyframes bhs-boy{0%,8%{transform:translate(609px,-179px)}30%{transform:translate(525px,0)}42%,74%{transform:translate(434px,0)}87%{transform:translate(525px,0)}100%{transform:translate(609px,-179px)}}
.bhs .bface{animation:bhs-bface 24s step-end infinite}
@keyframes bhs-bface{0%{transform:scaleX(-1)}74%{transform:scaleX(1)}}
.bhs .bmv{animation:bhs-bmv 24s step-end infinite}
@keyframes bhs-bmv{0%{opacity:0}8%{opacity:1}42%{opacity:0}74%{opacity:1}}
.bhs .bst{animation:bhs-bst 24s step-end infinite}
@keyframes bhs-bst{0%{opacity:1}8%{opacity:0}42%{opacity:1}74%{opacity:0}}
.bhs .bhold{opacity:0;animation:bhs-bhold 24s step-end infinite}
@keyframes bhs-bhold{0%{opacity:0}66%{opacity:1}}
.bhs .fly{opacity:0;animation:bhs-fly 24s ease-in-out infinite}
@keyframes bhs-fly{0%,59%{opacity:0;transform:translate(0,0)}60%{opacity:1;transform:translate(0,0)}63%{opacity:1;transform:translate(16px,-8px)}66%{opacity:1;transform:translate(32px,0)}67%,100%{opacity:0;transform:translate(32px,0)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 24s infinite}
@keyframes bhs-nb0{0%,41.9%{opacity:0}42%,47.5%{opacity:1}48.0%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 24s infinite}
@keyframes bhs-nb1{0%,47.9%{opacity:0}48%,53.5%{opacity:1}54.0%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 24s infinite}
@keyframes bhs-nb2{0%,53.9%{opacity:0}54%,59%{opacity:1}59.5%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 24s infinite}
@keyframes bhs-nb3{0%,59.4%{opacity:0}59.5%,64.5%{opacity:1}65.0%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 24s infinite}
@keyframes bhs-nb4{0%,66.4%{opacity:0}66.5%,71.5%{opacity:1}72.0%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 24s infinite}
@keyframes bhs-nb5{0%,72.4%{opacity:0}72.5%,77.5%{opacity:1}78.0%,100%{opacity:0}}
.bhs .idle{animation:bhs-idle 2.6s ease-in-out infinite alternate}
@keyframes bhs-idle{to{transform:translateY(-.8px)}}
.bhs .pA{animation:bhs-pA 24s step-end infinite}
@keyframes bhs-pA{0%{opacity:1}7%{opacity:0}13%{opacity:1}20%{opacity:0}26%{opacity:1}34%{opacity:0}96%{opacity:1}}
.bhs .pB{opacity:0;animation:bhs-pB 24s step-end infinite}
@keyframes bhs-pB{0%{opacity:0}7%{opacity:1}13%{opacity:0}20%{opacity:1}26%{opacity:0}}
.bhs .pC{opacity:0;animation:bhs-pC 24s step-end infinite}
@keyframes bhs-pC{0%{opacity:0}34%{opacity:1}96%{opacity:0}}
.bhs .bhold{opacity:0;animation:bhs-bhold2 24s step-end infinite}
@keyframes bhs-bhold2{0%{opacity:0}66%{opacity:1}92%{opacity:0}}
.bhs .sk{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-sk 3.6s ease-out infinite}
@keyframes bhs-sk{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.55}100%{opacity:0;transform:translate(9px,-30px) scale(2.4)}}
.bhs .ex1,.bhs .ex2{transform-box:fill-box;transform-origin:center;opacity:0}
.bhs .ex1{animation:bhs-ex1 24s infinite}
.bhs .ex2{animation:bhs-ex2 24s infinite}
@keyframes bhs-ex1{0%,13%{opacity:0;transform:translate(0,0) scale(.5)}14%{opacity:.7}20%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
@keyframes bhs-ex2{0%,26%{opacity:0;transform:translate(0,0) scale(.5)}27%{opacity:.7}33%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .drop{opacity:0;animation:bhs-drop 24s infinite}
@keyframes bhs-drop{0%,33.5%{opacity:0;transform:translate(0,0)}34%{opacity:1;transform:translate(0,0)}36%,38%{opacity:1;transform:translate(3px,26px)}39%,100%{opacity:0;transform:translate(3px,26px)}}
.bhs .rise{animation:bhs-rise 24s ease-in-out infinite}
@keyframes bhs-rise{0%,38%{transform:translateY(4px)}40%{transform:translateY(-3px)}43%,96%{transform:translateY(0)}99%,100%{transform:translateY(4px)}}
.bhs .legS{animation:bhs-legS 24s step-end infinite}
@keyframes bhs-legS{0%{opacity:1}41%{opacity:0}98%{opacity:1}}
.bhs .legT{opacity:0;animation:bhs-legT 24s step-end infinite}
@keyframes bhs-legT{0%{opacity:0}41%{opacity:1}98%{opacity:0}}
.bhs .drop{opacity:0;animation:bhs-drop 24s infinite}
@keyframes bhs-drop{0%,33.4%{opacity:0;transform:translate(0,0)}34%{opacity:1;transform:translate(0,4px)}35.2%{opacity:1;transform:translate(-18px,-6px)}36.5%,38.5%{opacity:1;transform:translate(-40px,28px)}39.5%,100%{opacity:0;transform:translate(-40px,28px)}}
@keyframes bhs-bhold2{0%{opacity:0}70%{opacity:1}92%{opacity:0}}
@keyframes bhs-fly{0%,63%{opacity:0;transform:translate(0,0)}64%{opacity:1;transform:translate(0,0)}67%{opacity:1;transform:translate(18px,-8px)}70%{opacity:1;transform:translate(36px,0)}71%,100%{opacity:0;transform:translate(36px,0)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 24s infinite}
@keyframes bhs-nb0{0%,40.9%{opacity:0}41%,46.5%{opacity:1}47.0%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 24s infinite}
@keyframes bhs-nb1{0%,46.9%{opacity:0}47%,52%{opacity:1}52.5%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 24s infinite}
@keyframes bhs-nb2{0%,52.4%{opacity:0}52.5%,57.5%{opacity:1}58.0%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 24s infinite}
@keyframes bhs-nb3{0%,57.9%{opacity:0}58%,63.5%{opacity:1}64.0%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 24s infinite}
@keyframes bhs-nb4{0%,63.9%{opacity:0}64%,69%{opacity:1}69.5%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 24s infinite}
@keyframes bhs-nb5{0%,69.9%{opacity:0}70%,75%{opacity:1}75.5%,100%{opacity:0}}
.bhs .nb6{opacity:0;animation:bhs-nb6 24s infinite}
@keyframes bhs-nb6{0%,75.4%{opacity:0}75.5%,80%{opacity:1}80.5%,100%{opacity:0}}
.bhs .pA{animation:bhs-pA 52s step-end infinite}
@keyframes bhs-pA{0.00%{opacity:1}4.81%{opacity:0}8.65%{opacity:1}12.50%{opacity:0}16.35%{opacity:1}39.04%{opacity:0}42.31%{opacity:1}51.92%{opacity:0}97.12%{opacity:1}}
.bhs .pB{animation:bhs-pB 52s step-end infinite}
@keyframes bhs-pB{0.00%{opacity:0}4.81%{opacity:1}8.65%{opacity:0}12.50%{opacity:1}16.35%{opacity:0}39.04%{opacity:1}42.31%{opacity:0}}
.bhs .pC{animation:bhs-pC 52s step-end infinite}
@keyframes bhs-pC{0.00%{opacity:0}51.92%{opacity:1}97.12%{opacity:0}}
.bhs .legS{animation:bhs-legS 52s step-end infinite}
@keyframes bhs-legS{0.00%{opacity:1}54.62%{opacity:0}98.08%{opacity:1}}
.bhs .legT{animation:bhs-legT 52s step-end infinite}
@keyframes bhs-legT{0.00%{opacity:0}54.62%{opacity:1}98.08%{opacity:0}}
.bhs .bb{animation:bhs-bb 52s step-end infinite}
@keyframes bhs-bb{0.00%{opacity:1}60.96%{opacity:0}}
.bhs .bhB{animation:bhs-bhB 52s step-end infinite}
@keyframes bhs-bhB{0.00%{opacity:0}60.96%{opacity:1}63.46%{opacity:0}}
.bhs .bhR{animation:bhs-bhR 52s step-end infinite}
@keyframes bhs-bhR{0.00%{opacity:0}72.12%{opacity:1}94.23%{opacity:0}}
.bhs .hr{animation:bhs-hr 52s step-end infinite}
@keyframes bhs-hr{0.00%{opacity:1}69.23%{opacity:0}}
.bhs .hb{animation:bhs-hb 52s step-end infinite}
@keyframes bhs-hb{0.00%{opacity:0}67.31%{opacity:1}}
.bhs .mv{animation:bhs-mv 52s step-end infinite}
@keyframes bhs-mv{0.00%{opacity:1}17.31%{opacity:0}90.77%{opacity:1}}
.bhs .st{animation:bhs-st 52s step-end infinite}
@keyframes bhs-st{0.00%{opacity:0}17.31%{opacity:1}90.77%{opacity:0}}
.bhs .bhB,.bhs .bhR,.bhs .hb,.bhs .pB,.bhs .pC,.bhs .legT,.bhs .st{opacity:0}
.bhs .girl{animation:bhs-walk 52s ease-in-out infinite}
@keyframes bhs-walk{0%{transform:translateX(-50px)}17.31%,90.77%{transform:translateX(412px)}100%{transform:translateX(-60px)}}
.bhs .face{animation:bhs-face 52s step-end infinite}
@keyframes bhs-face{0%{transform:scaleX(1)}90.77%{transform:scaleX(-1)}}
.bhs .rise{animation:bhs-rise 52s ease-in-out infinite}
@keyframes bhs-rise{0%,53.65%{transform:translateY(4px)}54.62%{transform:translateY(-3px)}55.77%,96.92%{transform:translateY(0)}98.46%,100%{transform:translateY(4px)}}
.bhs .drop{opacity:0;animation:bhs-drop 52s infinite}
@keyframes bhs-drop{0%,51.73%{opacity:0;transform:translate(0,0)}51.92%{opacity:1;transform:translate(0,4px)}53.27%{opacity:1;transform:translate(-18px,-6px)}54.81%,57.69%{opacity:1;transform:translate(-40px,28px)}59.23%,100%{opacity:0;transform:translate(-40px,28px)}}
.bhs .ex1{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex1 52s infinite}
@keyframes bhs-ex1{0%,8.65%{opacity:0;transform:translate(0,0) scale(.5)}9.42%{opacity:.7}13.46%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .ex2{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex2 52s infinite}
@keyframes bhs-ex2{0%,16.35%{opacity:0;transform:translate(0,0) scale(.5)}17.12%{opacity:.7}21.15%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .ex3{transform-box:fill-box;transform-origin:center;opacity:0;animation:bhs-ex3 52s infinite}
@keyframes bhs-ex3{0%,42.31%{opacity:0;transform:translate(0,0) scale(.5)}43.08%{opacity:.7}47.12%,100%{opacity:0;transform:translate(10px,-20px) scale(2.2)}}
.bhs .flyB{opacity:0;animation:bhs-flyB 52s ease-in-out infinite}
@keyframes bhs-flyB{0%,63.27%{opacity:0;transform:translate(0,0)}63.46%{opacity:1;transform:translate(0,0)}65.38%{opacity:1;transform:translate(-14.5px,-10px)}67.31%{opacity:1;transform:translate(-29px,7px)}67.50%,100%{opacity:0;transform:translate(-29px,7px)}}
.bhs .flyR{opacity:0;animation:bhs-flyR 52s ease-in-out infinite}
@keyframes bhs-flyR{0%,69.04%{opacity:0;transform:translate(0,0)}69.23%{opacity:1;transform:translate(0,0)}71.15%{opacity:1;transform:translate(14.5px,-10px)}73.08%{opacity:1;transform:translate(29px,-7px)}73.27%,100%{opacity:0;transform:translate(29px,-7px)}}
.bhs .nb0{opacity:0;animation:bhs-nb0 52s infinite}
@keyframes bhs-nb0{0%,18.08%{opacity:0}18.27%,22.12%{opacity:1}22.69%,100%{opacity:0}}
.bhs .nb1{opacity:0;animation:bhs-nb1 52s infinite}
@keyframes bhs-nb1{0%,22.50%{opacity:0}22.69%,26.54%{opacity:1}27.12%,100%{opacity:0}}
.bhs .nb2{opacity:0;animation:bhs-nb2 52s infinite}
@keyframes bhs-nb2{0%,26.92%{opacity:0}27.12%,30.58%{opacity:1}31.15%,100%{opacity:0}}
.bhs .nb3{opacity:0;animation:bhs-nb3 52s infinite}
@keyframes bhs-nb3{0%,30.96%{opacity:0}31.15%,34.62%{opacity:1}35.19%,100%{opacity:0}}
.bhs .nb4{opacity:0;animation:bhs-nb4 52s infinite}
@keyframes bhs-nb4{0%,35.00%{opacity:0}35.19%,38.46%{opacity:1}39.04%,100%{opacity:0}}
.bhs .nb5{opacity:0;animation:bhs-nb5 52s infinite}
@keyframes bhs-nb5{0%,38.85%{opacity:0}39.04%,42.31%{opacity:1}42.88%,100%{opacity:0}}
.bhs .nb6{opacity:0;animation:bhs-nb6 52s infinite}
@keyframes bhs-nb6{0%,42.69%{opacity:0}42.88%,48.65%{opacity:1}49.23%,100%{opacity:0}}
.bhs .nb7{opacity:0;animation:bhs-nb7 52s infinite}
@keyframes bhs-nb7{0%,49.04%{opacity:0}49.23%,53.46%{opacity:1}54.04%,100%{opacity:0}}
.bhs .nb8{opacity:0;animation:bhs-nb8 52s infinite}
@keyframes bhs-nb8{0%,53.85%{opacity:0}54.04%,60.38%{opacity:1}60.96%,100%{opacity:0}}
.bhs .nb9{opacity:0;animation:bhs-nb9 52s infinite}
@keyframes bhs-nb9{0%,60.77%{opacity:0}60.96%,65.77%{opacity:1}66.35%,100%{opacity:0}}
.bhs .nb10{opacity:0;animation:bhs-nb10 52s infinite}
@keyframes bhs-nb10{0%,66.15%{opacity:0}66.35%,70.58%{opacity:1}71.15%,100%{opacity:0}}
.bhs .nb11{opacity:0;animation:bhs-nb11 52s infinite}
@keyframes bhs-nb11{0%,70.96%{opacity:0}71.15%,76.54%{opacity:1}77.12%,100%{opacity:0}}
.bhs .nb12{opacity:0;animation:bhs-nb12 52s infinite}
@keyframes bhs-nb12{0%,76.92%{opacity:0}77.12%,82.31%{opacity:1}82.88%,100%{opacity:0}}
.bhs .nb13{opacity:0;animation:bhs-nb13 52s infinite}
@keyframes bhs-nb13{0%,82.69%{opacity:0}82.88%,87.31%{opacity:1}87.88%,100%{opacity:0}}
.bhs .nb14{opacity:0;animation:bhs-nb14 52s infinite}
@keyframes bhs-nb14{0%,87.69%{opacity:0}87.88%,90.77%{opacity:1}91.35%,100%{opacity:0}}
.bhs svg{display:block;width:100%;height:auto}
.bhs.bhs-paused *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.bhs .girl{transform:translateX(412px)!important}.bhs .st{opacity:1!important}.bhs .mv{display:none!important}.bhs .nb0{opacity:1!important}}`;

const SVG = `<svg style="display:block;width:100%;height:auto" viewBox="0 0 640 420" role="img" aria-label="বোয়ালখালীর ব্রিজের নিচে প্রথমবার দেখা হওয়া দুজন, একজন আরেকজনকে বই দিচ্ছে">
<defs>
<linearGradient id="bhs-sky-__UID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8dc"/><stop offset=".55" stop-color="#f6c98a"/><stop offset="1" stop-color="#ffe9bf"/></linearGradient>
<pattern id="bhs-truss-__UID__" width="36" height="40" patternUnits="userSpaceOnUse"><path d="M0 0L36 40M36 0L0 40" stroke="#c0392b" stroke-width="3"/></pattern>
<filter id="bhs-rough-__UID__"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter><filter id="bhs-grain-__UID__"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2"/><feColorMatrix type="saturate" values="0"/></filter><linearGradient id="bhs-dusk-__UID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ea6d8"/><stop offset="1" stop-color="#ffc27a"/></linearGradient></defs>
<g data-d="4"><rect x="-40" width="720" height="420" fill="url(#bhs-sky-__UID__)"/>
<circle class="sun" cx="520" cy="92" r="42" fill="#ffd27a" opacity=".35"/><circle class="sun" cx="520" cy="92" r="26" fill="#ffc94d"/>
<g class="cloud"><ellipse cx="120" cy="70" rx="52" ry="11" fill="#fff1de" opacity=".9"/><ellipse cx="170" cy="62" rx="32" ry="8" fill="#ffe4cc" opacity=".9"/></g>
<g class="bird"><path d="M200 90q6-8 12 0q6-8 12 0M240 104q5-6 10 0q5-6 10 0" stroke="#3b3b3b" fill="none" stroke-width="2"/></g></g>
<g data-d="10" filter="url(#bhs-rough-__UID__)">
<rect x="-40" y="238" width="720" height="112" fill="#86c1ba"/><g class="wave" opacity=".75"><path d="M486 246h56M478 256h72M492 266h48M470 278h86M488 292h52M476 306h74" stroke="#fff2c4" stroke-width="3" stroke-linecap="round"/></g><g><ellipse cx="110" cy="305" rx="12" ry="4" fill="#4f9a5a"/><circle cx="110" cy="302" r="4" fill="#f48fb1"/><ellipse cx="150" cy="318" rx="12" ry="4" fill="#4f9a5a"/><circle cx="150" cy="315" r="4" fill="#f48fb1"/><ellipse cx="90" cy="322" rx="10" ry="3" fill="#4f9a5a"/></g><g class="duck"><g transform="translate(430 306)"><ellipse cx="0" cy="0" rx="10" ry="6" fill="#fff"/><circle cx="9" cy="-6" r="4" fill="#fff"/><path d="M12-6l5 2l-5 1z" fill="#f39c12"/></g><g transform="translate(406 312)"><ellipse rx="6" ry="3.5" fill="#ffe08a"/><circle cx="5" cy="-3" r="2.5" fill="#ffe08a"/></g><g transform="translate(392 314)"><ellipse rx="6" ry="3.5" fill="#ffe08a"/><circle cx="5" cy="-3" r="2.5" fill="#ffe08a"/></g></g>
<rect x="-40" y="226" width="720" height="14" fill="#7fb85a"/><path d="M-40 231h720M-40 236h720" stroke="#a6cf6a" stroke-width="2"/>
<g transform="translate(262 206)"><rect y="8" width="26" height="14" fill="#a67c52"/><path d="M-4 10L13-6L30 10z" fill="#d9b25f"/><rect x="10" y="13" width="6" height="9" fill="#5a3b22"/></g><g fill="#3f7d46"><circle cx="30" cy="224" r="14"/><circle cx="70" cy="222" r="12"/><circle cx="210" cy="224" r="15"/><circle cx="330" cy="222" r="12"/><circle cx="470" cy="223" r="14"/><circle cx="610" cy="224" r="13"/></g>
<g class="wave" opacity=".6"><path d="M20 268h70M200 300h90M400 262h80M540 305h70" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
<g class="boat"><g transform="translate(0 276)"><path d="M0 0h56l-9 11h-38z" fill="#5b3a1e"/><path d="M14 0q14-20 28 0z" fill="#d9b77a"/><circle cx="48" cy="-14" r="5" fill="#e0ac69"/><path d="M42-9h12l-2 9h-8z" fill="#c0392b"/><path d="M40-17h16l-8-7z" fill="#d9b77a"/><path d="M14 0q14-20 28 0" stroke="#8a6a3a" fill="none" stroke-width="2"/></g></g>
<g fill="#7a2a22"><rect x="50" y="176" width="14" height="172"/><rect x="170" y="176" width="14" height="172"/><rect x="290" y="176" width="14" height="172"/><rect x="410" y="176" width="14" height="172"/><rect x="530" y="176" width="14" height="172"/></g>
<rect x="-40" y="128" width="720" height="40" fill="url(#bhs-truss-__UID__)"/>
<rect x="-40" y="124" width="720" height="6" fill="#c0392b"/><rect x="-40" y="166" width="720" height="12" fill="#a93226"/>
<g class="bus"><rect y="146" width="48" height="20" rx="4" fill="#1f5fa8"/><rect x="6" y="150" width="34" height="7" fill="#d6ecff"/><circle cx="11" cy="167" r="4" fill="#222"/><circle cx="38" cy="167" r="4" fill="#222"/></g><g style="animation:bhs-bus 18s linear -8s infinite"><rect y="144" width="40" height="22" rx="2" fill="#e67e22"/><rect y="144" width="40" height="5" fill="#c0392b"/><rect x="40" y="152" width="16" height="14" rx="2" fill="#2e8b57"/><rect x="45" y="155" width="8" height="5" fill="#d6ecff"/><circle cx="10" cy="167" r="4" fill="#222"/><circle cx="46" cy="167" r="4" fill="#222"/></g><g style="animation:bhs-bus 9s linear -3s infinite reverse"><rect y="155" width="24" height="11" rx="4" fill="#1f9d55"/><path d="M3 155q9-8 18 0z" fill="#157a41"/><circle cx="6" cy="167" r="3" fill="#222"/><circle cx="19" cy="167" r="3" fill="#222"/></g><g style="animation:bhs-bus 26s linear -12s infinite reverse"><path d="M4 160q8-14 18-2z" fill="#e84393"/><rect x="6" y="158" width="14" height="6" fill="#f5c542"/><circle cx="5" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="22" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="13" cy="153" r="3" fill="#e0ac69"/></g>
</g>
<g data-d="22" filter="url(#bhs-rough-__UID__)">
<rect x="-40" y="345" width="720" height="80" fill="#8fbf5a"/><path d="M-40 360q300-14 720 0v60h-720z" fill="#c9b27c"/>
<path d="M20 350l3-10l3 10M140 352l3-9l3 9M330 351l3-10l3 10M470 353l3-9l3 9" stroke="#5f9d3f" stroke-width="2" fill="none"/><g transform="translate(160 346)"><ellipse cx="22" cy="4" rx="26" ry="3" fill="#000" opacity=".15"/><rect x="8" y="-30" width="36" height="20" rx="9" fill="#f4ecdc"/><path d="M14-28q6 2 4 10q-6 0-4-10M30-30q8 0 8 8q-8 2-8-8" fill="#8a5a33"/><g fill="#e8dcc4"><rect x="12" y="-14" width="4" height="14"/><rect x="38" y="-14" width="4" height="14"/></g><path d="M44-24q8 4 6 14" stroke="#8a5a33" stroke-width="2" fill="none"/><g class="graze"><rect x="-6" y="-32" width="16" height="12" rx="5" fill="#f4ecdc"/><circle cx="-4" cy="-26" r="1.5" fill="#222"/><path d="M0-34l-3-5M6-34l3-5" stroke="#6b4423" stroke-width="2"/></g></g><g transform="translate(298 346)"><g class="kash"><path d="M0 0V-34" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-40" rx="5" ry="12" fill="#fff" opacity=".9"/></g></g><g transform="translate(310 346)"><g class="kash"><path d="M0 0V-42" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-48" rx="5" ry="13" fill="#fff" opacity=".9"/></g></g><g transform="translate(322 346)"><g class="kash"><path d="M0 0V-30" stroke="#9aa86a" stroke-width="2"/><ellipse cy="-36" rx="4" ry="10" fill="#fff" opacity=".9"/></g></g><!-- palms -->
<path d="M36 348Q50 280 30 205" stroke="#7a5230" stroke-width="7" fill="none"/>
<g transform="translate(30 205)" stroke="#2f8a4a" stroke-width="6" stroke-linecap="round" fill="none"><g class="fr"><path d="M0 0Q-28-14-52 8"/><path d="M0 0Q-14-26-40-22"/><path d="M0 0Q22-26 48-14"/><path d="M0 0Q30-6 50 14"/></g></g>
<path d="M112 348Q100 292 120 232" stroke="#7a5230" stroke-width="6" fill="none"/>
<g transform="translate(120 232)" stroke="#2f8a4a" stroke-width="5" stroke-linecap="round" fill="none"><g class="fr"><path d="M0 0Q-26-12-44 8"/><path d="M0 0Q-8-26-32-22"/><path d="M0 0Q22-22 42-10"/><path d="M0 0Q26-2 40 14"/></g></g>
<!-- banana plant -->
<g transform="translate(250 346)" fill="#58a64f"><rect x="-3" y="-34" width="6" height="34" fill="#8dbb5a"/><path d="M0-34Q-30-40-34-14Q-14-24 0-34M0-34Q30-44 36-16Q14-26 0-34M0-34Q-4-62-20-60Q-8-48 0-34"/></g>
<path d="M590 178H628L543 346H505Z" fill="#c9b27c"/><path d="M590 178L505 346" stroke="#8a6a3a" stroke-width="2"/><path d="M583 192H621" stroke="#a88d5a" stroke-width="2"/><path d="M576 206H614" stroke="#a88d5a" stroke-width="2"/><path d="M569 220H607" stroke="#a88d5a" stroke-width="2"/><path d="M562 234H600" stroke="#a88d5a" stroke-width="2"/><path d="M555 248H593" stroke="#a88d5a" stroke-width="2"/><path d="M547 262H585" stroke="#a88d5a" stroke-width="2"/><path d="M540 276H578" stroke="#a88d5a" stroke-width="2"/><path d="M533 290H571" stroke="#a88d5a" stroke-width="2"/><path d="M526 304H564" stroke="#a88d5a" stroke-width="2"/><path d="M519 318H557" stroke="#a88d5a" stroke-width="2"/><path d="M512 332H550" stroke="#a88d5a" stroke-width="2"/><path d="M590 164v12" stroke="#6b4423" stroke-width="2.5"/><path d="M576 192v12" stroke="#6b4423" stroke-width="2.5"/><path d="M562 220v12" stroke="#6b4423" stroke-width="2.5"/><path d="M547 248v12" stroke="#6b4423" stroke-width="2.5"/><path d="M533 276v12" stroke="#6b4423" stroke-width="2.5"/><path d="M519 304v12" stroke="#6b4423" stroke-width="2.5"/><path d="M590 164L505 332" stroke="#6b4423" stroke-width="2.5"/><rect x="560" y="268" width="4" height="78" fill="#4a3a2a"/><circle cx="562" cy="266" r="5" fill="#cfc7b4"/><g transform="translate(458 346)"><rect x="36" y="-34" width="3" height="20" fill="#6b4423"/><g class="bb"><rect x="22" y="-34" width="12" height="14" rx="1.5" fill="#2b6cb0"/><rect x="24" y="-30" width="7" height="1.6" fill="#fff"/></g><rect y="-20" width="40" height="4" fill="#8a5a33"/><rect y="-26" width="40" height="3" fill="#8a5a33"/><rect x="3" y="-16" width="3" height="16" fill="#6b4423"/><rect x="34" y="-16" width="3" height="16" fill="#6b4423"/></g></g><g data-d="22"><g style="animation:bhs-wk 19s linear -4s infinite"><g transform="translate(0 410) scale(0.75 0.75)"><g transform="translate(-2 -24)"><g class="leg"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#37474f"/></g></g><g transform="translate(2 -24)"><g class="leg b"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#37474f"/></g></g><rect x="-8" y="-50" width="16" height="28" rx="6" fill="#8d6e63"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><ellipse cx="-4" cy="-52" rx="10" ry="7" fill="#c9a36a"/></g></g><g style="animation:bhs-wk 26s linear -12s infinite"><g transform="translate(0 408) scale(-0.72 0.72)"><path d="M-9-48L-12-6H12L9-48Z" fill="#e67e22"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><ellipse cx="1" cy="-70" rx="9" ry="3" fill="#b9843e"/></g></g><g style="animation:bhs-wk 15s linear -8s infinite"><g transform="translate(0 413) scale(0.6 0.6)"><g transform="translate(-2 -24)"><g class="leg"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#263238"/></g></g><g transform="translate(2 -24)"><g class="leg b"><rect x="-2.5" width="5" height="24" rx="2.5" fill="#263238"/></g></g><rect x="-8" y="-50" width="16" height="28" rx="6" fill="#43a047"/><circle cx="1" cy="-58" r="8.5" fill="#d9a066"/><path d="M-7-60Q-6-69 2-68Q9-67 9-60Q4-64-7-60Z" fill="#2b1b12"/><rect x="-13" y="-48" width="8" height="14" rx="2" fill="#e84393"/></g></g><g style="animation:bhs-wk 16s linear -3s infinite"><g transform="translate(0 123) scale(1.7)"><path d="M4 160q8-14 18-2z" fill="#e84393"/><rect x="6" y="158" width="14" height="6" fill="#f5c542"/><circle cx="5" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="22" cy="167" r="4" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="13" cy="153" r="3" fill="#e0ac69"/></g></g><g transform="translate(0 350)"><g class="girl"><ellipse cx="-22" cy="350" rx="30" ry="3.5" fill="#000" opacity=".16"/><g class="face">
<g class="mv"><g class="fa"><ellipse cx="1" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g><g class="fb"><ellipse cx="1" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g></g>
<g class="st"><ellipse cx="-3" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/><ellipse cx="5" cy="-1.5" rx="7" ry="3" fill="#f6f1e7" stroke="#d6cdbb" stroke-width=".8"/></g>
<path d="M-10-44Q-22-38-20-14L-13-16Q-13-28-5-38z" fill="#8a5a30"/>
<path d="M-11-44Q-17-26-17-6L14-6Q10-26 9-44Z" fill="#f1ebe0"/><path d="M-3-40Q-4-22-3-6" stroke="#ddd2bd" stroke-width="1" fill="none"/>
<path d="M-4-43Q8-41 15-31L11-27Q5-35-5-37z" fill="#f1ebe0" stroke="#e3d9c6" stroke-width=".5"/>
<g transform="translate(12 -38)"><g class="hr"><rect width="14" height="18" rx="2" fill="#c0392b"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><g class="hb"><rect width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g></g>
<ellipse cx="14" cy="-28" rx="3" ry="3.2" fill="#f2b995"/>
<ellipse cx="-2" cy="-63" rx="18" ry="24" fill="#a8703c"/>
<path d="M-17-50Q-21-38-15-34L8-34Q12-40 9-48Z" fill="#a8703c"/>
<ellipse cx="4" cy="-61" rx="13" ry="15" fill="#f2b995"/>
<path d="M-7-67Q3-78 15-67Q4-72-7-67Z" fill="#f7f4ee"/>
<ellipse cx="8.5" cy="-59" rx="2.9" ry="3.4" fill="#fff"/><ellipse cx="14.3" cy="-59" rx="1.7" ry="3" fill="#fff"/>
<circle cx="9" cy="-58.7" r="2.2" fill="#5f8a4c"/><circle cx="14.6" cy="-58.8" r="1.4" fill="#5f8a4c"/>
<circle cx="9" cy="-58.7" r="1.2" fill="#16241a"/><circle cx="14.7" cy="-58.8" r=".8" fill="#16241a"/>
<circle cx="9.8" cy="-60" r=".7" fill="#fff"/>
<path d="M5.5-60.5Q8.5-64.5 12-60.5M13-61Q14.8-62.5 16-61" stroke="#3b2a20" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path d="M5.5-65.5Q8.5-67.5 12-66M13-66Q14.8-67 16-66" stroke="#8a5a30" stroke-width=".9" fill="none" stroke-linecap="round"/>
<g fill="#fff" fill-opacity=".2" stroke="#2b2b3a" stroke-width="1"><ellipse cx="8.8" cy="-59" rx="4.5" ry="4.8"/><ellipse cx="14.5" cy="-59" rx="2.5" ry="4.2"/></g><path d="M4.3-60L-6-61.5" stroke="#2b2b3a" stroke-width="1" fill="none"/><path d="M16.5-58Q19.5-56 17.5-54.2" stroke="#d99a78" stroke-width="1" fill="#f2b995" stroke-linecap="round"/>
<path d="M11-50.5Q14.5-48.5 17-50.8" stroke="#c0675c" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<ellipse cx="8.5" cy="-52.5" rx="3" ry="2.2" fill="#f08a7a" opacity=".5"/>
<path d="M-6-47Q6-40 15-47L12-40Q3-34-6-40Z" fill="#9a6535"/>
</g>



</g></g>


<g transform="translate(478 345)"><ellipse cx="-28" cy="0" rx="32" ry="3.5" fill="#000" opacity=".16"/><g transform="scale(-1 1)">
<g class="legT"><rect x="-5" y="-26" width="6" height="24" rx="3" fill="#2f3e5c"/><rect x="0" y="-26" width="6" height="24" rx="3" fill="#2f3e5c"/><ellipse cx="-2" cy="-1.5" rx="5.5" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/><ellipse cx="4" cy="-1.5" rx="5.5" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/></g><g class="legS"><rect x="2" y="-25" width="18" height="6" rx="3" fill="#26334d"/><rect x="15" y="-24" width="6" height="22" rx="3" fill="#26334d"/><ellipse cx="19" cy="-1.5" rx="6" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/><rect x="-2" y="-26" width="18" height="6" rx="3" fill="#2f3e5c"/><rect x="11" y="-25" width="6" height="23" rx="3" fill="#2f3e5c"/><ellipse cx="15" cy="-1.5" rx="6" ry="2.8" fill="#e9e3d4" stroke="#cfc6b2" stroke-width=".7"/></g>
<g class="rise"><g class="idle">
<path d="M-9-46Q-11-34-10-24H10Q11-34 9-46Z" fill="#5aa0d8"/><rect x="-3" y="-51" width="8" height="7" fill="#e0ac69"/>
<g class="pA"><path d="M-3-44Q9-42 15-33L11-29Q5-36-4-39z" fill="#4a8cc4"/><rect x="14" y="-34" width="1.7" height="6.5" fill="#f4f1e8"/><circle cx="14.9" cy="-27.2" r=".9" fill="#ff5a2a"/><ellipse cx="13.5" cy="-30.5" rx="3" ry="3.2" fill="#e0ac69"/><circle class="sk" style="animation-delay:0s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:1.2s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:2.4s" cx="14.9" cy="-28" r="2.2" fill="#e8e4dc"/></g>
<g class="pB"><path d="M-2-43L7-37L13-49" stroke="#4a8cc4" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="14" cy="-50.5" rx="2.8" ry="3" fill="#e0ac69"/><rect x="15.5" y="-53.8" width="6.5" height="1.7" rx=".6" fill="#f4f1e8" transform="rotate(-12 15.5 -53)"/><circle cx="22" cy="-55" r=".9" fill="#ff5a2a"/><circle class="sk" style="animation-delay:0.4s" cx="22" cy="-56" r="2.2" fill="#e8e4dc"/><circle class="sk" style="animation-delay:1.8s" cx="22" cy="-56" r="2.2" fill="#e8e4dc"/></g>
<g class="pC"><path d="M-3-44Q9-42 15-33L11-29Q5-36-4-39z" fill="#4a8cc4"/><g class="bhB" transform="translate(11 -40)"><rect width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><g class="bhR" transform="translate(11 -40)"><rect width="14" height="18" rx="2" fill="#c0392b"/><rect x="3" y="4" width="8" height="2" fill="#fff"/></g><ellipse cx="13.5" cy="-30.5" rx="3" ry="3.2" fill="#e0ac69"/></g>
<ellipse cx="-6" cy="-60" rx="2" ry="3" fill="#c99356"/><ellipse cx="3" cy="-62" rx="12" ry="13.5" fill="#e0ac69"/>
<path d="M5-52Q10-47 16-52" stroke="#6b4a2b" stroke-width="2.2" opacity=".35" fill="none"/>
<path d="M-10-62Q-12-79 3-79Q17-79 15-66Q9-72 2-71Q-4-71-10-62Z" fill="#2b1b12"/>
<ellipse cx="8.5" cy="-60" rx="2.7" ry="3.2" fill="#fff"/><ellipse cx="14" cy="-60" rx="1.6" ry="2.8" fill="#fff"/>
<circle cx="9" cy="-59.7" r="2" fill="#4a3322"/><circle cx="14.2" cy="-59.8" r="1.3" fill="#4a3322"/><circle cx="9" cy="-59.7" r="1" fill="#120b07"/><circle cx="9.7" cy="-61" r=".6" fill="#fff"/>
<path d="M5.5-65.5Q8.5-67.5 12-66M13-66Q14.8-67 16-66" stroke="#2b1b12" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M15-60Q18.5-57.5 16-55.5" stroke="#b9824a" stroke-width="1" fill="#e0ac69" stroke-linecap="round"/>
<path d="M10-52Q13.5-50.5 16-52" stroke="#8b2f2f" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle class="ex1" cx="17" cy="-51" r="3" fill="#e8e4dc"/><circle class="ex2" cx="17" cy="-51" r="3" fill="#e8e4dc"/><circle class="ex3" cx="17" cy="-51" r="3" fill="#e8e4dc"/>
</g></g>
<g class="drop"><rect x="14" y="-30" width="1.7" height="6.5" fill="#f4f1e8"/><circle cx="14.9" cy="-23.7" r=".9" fill="#ff5a2a"/></g>
</g></g>
<g class="flyB"><rect x="453" y="305" width="14" height="18" rx="2" fill="#2b6cb0"/><rect x="456" y="309" width="8" height="2" fill="#fff"/></g><g class="flyR"><rect x="424" y="312" width="14" height="18" rx="2" fill="#c0392b"/><rect x="427" y="316" width="8" height="2" fill="#fff"/></g>
<g class="nb0"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="312" y="216" width="208" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Excuse me! Are you Parvez?</text></g><g class="nb1"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="374" y="216" width="201" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes, I am. Are you Runa?</text></g><g class="nb2"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="328" y="216" width="175" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes! Nice to meet you.</text></g><g class="nb3"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="391" y="216" width="168" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Nice to meet you too.</text></g><g class="nb4"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="338" y="216" width="155" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Oh, you’re smoking!</text></g><g class="nb5"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="388" y="216" width="175" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Yes, just a cigarette.</text></g><g class="nb6"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="243" y="216" width="346" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Please don’t smoke. It’s harmful to your health.</text></g><g class="nb7"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="361" y="216" width="228" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">You’re right. I’ll put it out.</text></g><g class="nb8"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="223" y="216" width="386" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thank you. Anyway, I’ve brought the book for exchange.</text></g><g class="nb9"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="318" y="216" width="313" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Great! I’ve brought yours too. Here you go.</text></g><g class="nb10"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="318" y="216" width="195" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thanks! Here’s your book.</text></g><g class="nb11"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="332" y="216" width="287" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Thank you! I hope you enjoy reading it.</text></g><g class="nb12"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="279" y="216" width="274" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Same to you. It was nice meeting you.</text></g><g class="nb13"><path d="M469 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="361" y="216" width="228" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="475" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Nice meeting you too. Goodbye!</text></g><g class="nb14"><path d="M410 245l6 11l6-11z" fill="#fff" stroke="#143d2e"/><rect x="375" y="216" width="82" height="30" rx="14" fill="#fff" stroke="#143d2e"/><text x="416" y="236" text-anchor="middle" font-size="14" fill="#143d2e">Goodbye!</text></g></g>
<rect x="-40" width="720" height="420" filter="url(#bhs-grain-__UID__)" opacity=".1" style="mix-blend-mode:multiply;pointer-events:none"/><rect x="-40" width="720" height="420" fill="url(#bhs-dusk-__UID__)" opacity=".14" style="mix-blend-mode:multiply;pointer-events:none"/></svg>`;

export default function BridgeHeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const html = useMemo(() => SVG.split("__UID__").join(uid), [uid]);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const layers = Array.from(box.querySelectorAll<SVGGElement>("[data-d]"));

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const x = (e.clientX - r.left) / r.width - 0.5;
      layers.forEach((g) => {
        g.style.transform = `translate(${-x * Number(g.dataset.d)}px,0)`;
      });
    };
    const onLeave = () => layers.forEach((g) => (g.style.transform = ""));
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      ([entry]) => box.classList.toggle("bhs-paused", !entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(box);

    return () => {
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="bhs"
      style={{
        width: "100%",
        aspectRatio: "640 / 420",
        overflow: "hidden",
        borderRadius: 24,
        boxShadow: "0 10px 30px rgba(20,61,46,.2)",
        userSelect: "none",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}