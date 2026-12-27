(function(){var e=document.createElement(`style`);e.textContent=`:root{--pk-color-white: #fff;--pk-color-black: #000;--pk-color-link: #2563eb;--pk-color-error: #d81f23;--pk-color-success: var(--pk-color-teal-700);--pk-color-warning: var(--pk-color-amber-700);--pk-color-gray-50: hsl(212, 60%, 97%);--pk-color-gray-100: hsl(212, 50%, 93%);--pk-color-gray-150: hsl(212, 40%, 89%);--pk-color-gray-200: hsl(212, 30%, 85%);--pk-color-gray-250: hsl(211, 20%, 75%);--pk-color-gray-300: hsl(211, 13%, 65%);--pk-color-gray-350: hsl(211, 11%, 59%);--pk-color-gray-400: hsl(210, 10%, 53%);--pk-color-gray-500: hsl(211, 12%, 43%);--pk-color-gray-550: hsl(210, 13%, 40%);--pk-color-gray-600: hsl(209, 14%, 37%);--pk-color-gray-700: hsl(209, 18%, 30%);--pk-color-gray-800: hsl(209, 20%, 25%);--pk-color-gray-900: hsl(210, 24%, 16%);--pk-color-gray-1000: hsl(210, 24%, 10%);--pk-color-slate-50: rgba(96, 125, 159, .05);--pk-color-slate-100: rgba(96, 125, 159, .1);--pk-color-slate-150: rgba(96, 125, 159, .15);--pk-color-slate-200: rgba(96, 125, 159, .2);--pk-color-slate-250: rgba(96, 125, 159, .25);--pk-color-slate-300: rgba(96, 125, 159, .3);--pk-color-slate-350: rgba(96, 125, 159, .35);--pk-color-slate-400: rgba(96, 125, 159, .4);--pk-color-slate-500: rgba(96, 125, 159, .5);--pk-color-slate-550: rgba(96, 125, 159, .55);--pk-color-slate-600: rgba(96, 125, 159, .6);--pk-color-slate-700: rgba(96, 125, 159, .7);--pk-color-slate-800: rgba(96, 125, 159, .8);--pk-color-slate-900: rgba(96, 125, 159, .9);--pk-color-slate-1000: rgba(96, 125, 159, 1);--pk-color-red-50: #fef2f2;--pk-color-red-100: #fee2e2;--pk-color-red-200: #fecaca;--pk-color-red-300: #fca5a5;--pk-color-red-400: #f87171;--pk-color-red-500: #ef4444;--pk-color-red-600: #dc2626;--pk-color-red-700: #b91c1c;--pk-color-red-800: #991b1b;--pk-color-red-900: #7f1d1d;--pk-color-red-950: #450a0a;--pk-color-orange-50: #fff7ed;--pk-color-orange-100: #ffedd5;--pk-color-orange-200: #fed7aa;--pk-color-orange-300: #fdba74;--pk-color-orange-400: #fb923c;--pk-color-orange-500: #f97316;--pk-color-orange-600: #ea580c;--pk-color-orange-700: #c2410c;--pk-color-orange-800: #9a3412;--pk-color-orange-900: #7c2d12;--pk-color-orange-950: #431407;--pk-color-amber-50: #fffbeb;--pk-color-amber-100: #fef3c7;--pk-color-amber-200: #fde68a;--pk-color-amber-300: #fcd34d;--pk-color-amber-400: #fbbf24;--pk-color-amber-500: #f59e0b;--pk-color-amber-600: #d97706;--pk-color-amber-700: #b45309;--pk-color-amber-800: #92400e;--pk-color-amber-900: #78350f;--pk-color-amber-950: #451a03;--pk-color-yellow-50: #fefce8;--pk-color-yellow-100: #fef9c3;--pk-color-yellow-200: #fef08a;--pk-color-yellow-300: #fde047;--pk-color-yellow-400: #facc15;--pk-color-yellow-500: #eab308;--pk-color-yellow-600: #ca8a04;--pk-color-yellow-700: #a16207;--pk-color-yellow-750: #93580b;--pk-color-yellow-800: #854d0e;--pk-color-yellow-900: #713f12;--pk-color-yellow-950: #422006;--pk-color-lime-50: #f7fee7;--pk-color-lime-100: #ecfccb;--pk-color-lime-200: #d9f99d;--pk-color-lime-300: #bef264;--pk-color-lime-400: #a3e635;--pk-color-lime-500: #84cc16;--pk-color-lime-600: #65a30d;--pk-color-lime-700: #4d7c0f;--pk-color-lime-800: #3f6212;--pk-color-lime-900: #365314;--pk-color-lime-950: #1a2e05;--pk-color-green-050: #f0fdf4;--pk-color-green-100: #dcfce7;--pk-color-green-200: #bbf7d0;--pk-color-green-300: #86efac;--pk-color-green-400: #4ade80;--pk-color-green-500: #22c55e;--pk-color-green-600: #16a34a;--pk-color-green-700: #15803d;--pk-color-green-800: #166534;--pk-color-green-900: #14532d;--pk-color-green-950: #052e16;--pk-color-emerald-50: #ecfdf5;--pk-color-emerald-100: #d1fae5;--pk-color-emerald-200: #a7f3d0;--pk-color-emerald-300: #6ee7b7;--pk-color-emerald-400: #34d399;--pk-color-emerald-500: #10b981;--pk-color-emerald-600: #059669;--pk-color-emerald-700: #047857;--pk-color-emerald-800: #065f46;--pk-color-emerald-900: #064e3b;--pk-color-emerald-950: #022c22;--pk-color-teal-50: #f0fdfa;--pk-color-teal-100: #ccfbf1;--pk-color-teal-200: #99f6e4;--pk-color-teal-300: #5eead4;--pk-color-teal-400: #2dd4bf;--pk-color-teal-500: #14b8a6;--pk-color-teal-550: #11a697;--pk-color-teal-600: #0d9488;--pk-color-teal-700: #0f766e;--pk-color-teal-800: #115e59;--pk-color-teal-900: #134e4a;--pk-color-teal-950: #042f2e;--pk-color-teal-550-border: #008779;--pk-color-cyan-50: #ecfeff;--pk-color-cyan-100: #cffafe;--pk-color-cyan-200: #a5f3fc;--pk-color-cyan-300: #67e8f9;--pk-color-cyan-400: #22d3ee;--pk-color-cyan-500: #06b6d4;--pk-color-cyan-600: #0891b2;--pk-color-cyan-700: #0e7490;--pk-color-cyan-800: #155e75;--pk-color-cyan-900: #164e63;--pk-color-cyan-950: #083344;--pk-color-sky-50: #f0f9ff;--pk-color-sky-100: #e0f2fe;--pk-color-sky-200: #bae6fd;--pk-color-sky-300: #7dd3fc;--pk-color-sky-400: #38bdf8;--pk-color-sky-500: #0ea5e9;--pk-color-sky-600: #0284c7;--pk-color-sky-700: #0369a1;--pk-color-sky-800: #075985;--pk-color-sky-900: #0c4a6e;--pk-color-sky-950: #082f49;--pk-color-blue-50: #eff6ff;--pk-color-blue-100: #dbeafe;--pk-color-blue-200: #bfdbfe;--pk-color-blue-300: #93c5fd;--pk-color-blue-400: #60a5fa;--pk-color-blue-500: #3b82f6;--pk-color-blue-600: #2563eb;--pk-color-blue-700: #1d4ed8;--pk-color-blue-800: #1e40af;--pk-color-blue-900: #1e3a8a;--pk-color-blue-950: #172554;--pk-color-indigo-50: #eef2ff;--pk-color-indigo-100: #e0e7ff;--pk-color-indigo-200: #c7d2fe;--pk-color-indigo-300: #a5b4fc;--pk-color-indigo-400: #818cf8;--pk-color-indigo-500: #6366f1;--pk-color-indigo-600: #4f46e5;--pk-color-indigo-700: #4338ca;--pk-color-indigo-800: #3730a3;--pk-color-indigo-900: #312e81;--pk-color-indigo-950: #1e1b4b;--pk-color-violet-50: #f5f3ff;--pk-color-violet-100: #ede9fe;--pk-color-violet-200: #ddd6fe;--pk-color-violet-300: #c4b5fd;--pk-color-violet-400: #a78bfa;--pk-color-violet-500: #8b5cf6;--pk-color-violet-600: #7c3aed;--pk-color-violet-700: #6d28d9;--pk-color-violet-800: #5b21b6;--pk-color-violet-900: #4c1d95;--pk-color-violet-950: #2e1065;--pk-color-purple-50: #faf5ff;--pk-color-purple-100: #f3e8ff;--pk-color-purple-200: #e9d5ff;--pk-color-purple-300: #d8b4fe;--pk-color-purple-400: #c084fc;--pk-color-purple-500: #a855f7;--pk-color-purple-600: #9333ea;--pk-color-purple-700: #7e22ce;--pk-color-purple-800: #6b21a8;--pk-color-purple-900: #581c87;--pk-color-purple-950: #3b0764;--pk-color-fuchsia-50: #fdf4ff;--pk-color-fuchsia-100: #fae8ff;--pk-color-fuchsia-200: #f5d0fe;--pk-color-fuchsia-300: #f0abfc;--pk-color-fuchsia-400: #e879f9;--pk-color-fuchsia-500: #d946ef;--pk-color-fuchsia-600: #c026d3;--pk-color-fuchsia-700: #a21caf;--pk-color-fuchsia-800: #86198f;--pk-color-fuchsia-900: #701a75;--pk-color-fuchsia-950: #4a044e;--pk-color-pink-50: #fdf2f8;--pk-color-pink-100: #fce7f3;--pk-color-pink-200: #fbcfe8;--pk-color-pink-300: #f9a8d4;--pk-color-pink-400: #f472b6;--pk-color-pink-500: #ec4899;--pk-color-pink-600: #db2777;--pk-color-pink-700: #be185d;--pk-color-pink-800: #9d174d;--pk-color-pink-900: #831843;--pk-color-pink-950: #500724;--pk-color-rose-50: #fff1f2;--pk-color-rose-100: #ffe4e6;--pk-color-rose-200: #fecdd3;--pk-color-rose-300: #fda4af;--pk-color-rose-400: #fb7185;--pk-color-rose-500: #f43f5e;--pk-color-rose-600: #e11d48;--pk-color-rose-700: #be123c;--pk-color-rose-800: #9f1239;--pk-color-rose-900: #881337;--pk-color-rose-950: #4c0519;--pk-radius-xs: 2px;--pk-radius-sm: 3px;--pk-radius-md: 4px;--pk-radius-lg: 5px;--pk-shadow-focus: 0 0 0 2px var(--pk-color-sky-600), 0 0 5px 1px hsl(from var(--pk-color-sky-600) h s l / .7);--pk-shadow-focus-inset: 0 0 0 1px #fff, 0 0 0 3px var(--pk-color-sky-600), 0 0 5px 1px hsl(from var(--pk-color-sky-600) h s l / .7);--pk-shadow-popup: 0 0 0 1px rgba(31, 41, 51, .1), 0 5px 20px rgba(31, 41, 51, .25);--pk-shadow-popover: 0 0 0 1px hsl(from hsl(210, 10%, 53%) h s l / 25%), 0 25px 100px hsl(from hsl(210, 24%, 16%) h s l / 50%);--pk-shadow-modal: 0 0 0 1px color-mix(in oklab, var(--pk-color-gray-400) 25%, transparent), 0 25px 100px color-mix(in oklab, var(--pk-color-gray-900) 50%, transparent);--pk-font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--pk-font-family-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;--pk-font-size-mono: .9em;--pk-line-height-mono: 1.5;--pk-font-size-sm: 13px;--pk-font-size-base: 14px;--pk-line-height: 1.4;--pk-checkbox-size: 1rem;--pk-radio-size: 1rem;--pk-input-height: var(--pk-btn-height-default);--pk-input-control-line-height: 1.25rem;--pk-input-border-color: var(--pk-color-slate-400);--pk-input-border: 1px solid var(--pk-input-border-color);--pk-input-border-radius: var(--pk-radius-sm);--pk-input-bg: rgb(251, 252, 254);--pk-input-placeholder-color: var(--pk-color-gray-400);--pk-input-focus-shadow: 0 0 0 1px var(--pk-color-sky-600), 0 0 4px 0 hsl(from var(--pk-color-sky-600) h s l / .7);--pk-input-invalid-focus-shadow: 0 0 0 1px var(--pk-color-rose-600), 0 0 4px 0 hsl(from var(--pk-color-rose-600) h s l / .7);--pk-input-mono-font-family: var(--pk-font-family-mono);--pk-input-mono-font-size: var(--pk-font-size-mono);--pk-input-mono-line-height: var(--pk-line-height-mono);--pk-textarea-border-radius: var(--pk-radius-md);--pk-checkbox-border-color: #c0cbd9;--pk-control-label-gap: .35rem;--pk-btn-icon-gap-xxs: 4px;--pk-btn-icon-gap-xs: 4px;--pk-btn-icon-gap-sm: 5px;--pk-btn-icon-gap-default: 6px;--pk-btn-icon-gap-lg: 7px;--pk-btn-icon-gap-xl: 8px;--pk-btn-icon-gap: var(--pk-btn-icon-gap-default);--pk-btn-caret-size-xxs: 10px;--pk-btn-caret-size-xs: 11px;--pk-btn-caret-size-sm: 11px;--pk-btn-caret-size-default: 12px;--pk-btn-caret-size-lg: 13px;--pk-btn-caret-size-xl: 14px;--pk-control-height-xxs: 24px;--pk-control-height-xs: 26px;--pk-control-height-sm: 30px;--pk-control-height-default: 34px;--pk-control-height-lg: 38px;--pk-control-height-xl: 42px;--pk-btn-height-xxs: var(--pk-control-height-xxs);--pk-btn-height-xs: var(--pk-control-height-xs);--pk-btn-height-sm: var(--pk-control-height-sm);--pk-btn-height-default: var(--pk-control-height-default);--pk-btn-height-lg: var(--pk-control-height-lg);--pk-btn-height-xl: var(--pk-control-height-xl);--pk-control-font-xxs: 11px;--pk-control-font-xs: 12px;--pk-control-font-sm: 13px;--pk-control-font-default: var(--pk-font-size-base);--pk-control-font-lg: var(--pk-font-size-base);--pk-control-font-xl: 1rem;--pk-btn-font-xxs: var(--pk-control-font-xxs);--pk-btn-font-xs: var(--pk-control-font-xs);--pk-btn-font-sm: var(--pk-control-font-sm);--pk-btn-font-default: var(--pk-control-font-default);--pk-btn-font-lg: var(--pk-control-font-lg);--pk-btn-font-xl: var(--pk-control-font-xl);--pk-btn-padding-inline-xxs: 5px;--pk-btn-padding-inline-xs: 7px;--pk-btn-padding-inline-sm: 8px;--pk-btn-padding-inline-default: 9px;--pk-btn-padding-inline-lg: 12px;--pk-btn-padding-inline-xl: 15px;--pk-btn-icon-size-xxs: 10px;--pk-btn-icon-size-xs: 11px;--pk-btn-icon-size-sm: 13px;--pk-btn-icon-size-default: 14px;--pk-btn-icon-size-lg: 14px;--pk-btn-icon-size-xl: 16px;--pk-btn-radius-xxs: var(--pk-radius-sm);--pk-btn-radius-xs: var(--pk-radius-sm);--pk-btn-radius-sm: var(--pk-radius-md);--pk-btn-radius-default: var(--pk-radius-lg);--pk-btn-radius-lg: var(--pk-radius-lg);--pk-btn-radius-xl: var(--pk-radius-lg);--pk-action-fill: var(--pk-color-slate-250);--pk-action-fill-hover: var(--pk-color-slate-300);--pk-action-fill-active: var(--pk-color-slate-400);--pk-action-on: var(--pk-color-gray-700);--pk-action-primary-fill: var(--pk-color-red-600);--pk-action-primary-fill-hover: var(--pk-color-red-700);--pk-action-primary-fill-active: var(--pk-color-red-800);--pk-action-primary-on: var(--pk-color-white);--pk-chart-series-1: var(--pk-color-blue-600);--pk-chart-series-2: var(--pk-color-orange-600);--pk-chart-series-3: var(--pk-color-teal-600);--pk-chart-series-4: var(--pk-color-amber-600);--pk-chart-series-5: var(--pk-color-pink-600);--pk-chart-series-6: var(--pk-color-green-700);--pk-chart-series-7: var(--pk-color-violet-600);--pk-chart-series-8: var(--pk-color-red-600);--pk-chart-other: var(--pk-color-gray-300);--pk-chart-comparison: var(--pk-color-gray-350);--pk-chart-ordinal-1: var(--pk-color-blue-400);--pk-chart-ordinal-2: var(--pk-color-blue-500);--pk-chart-ordinal-3: var(--pk-color-blue-600);--pk-chart-ordinal-4: var(--pk-color-blue-800);--pk-chart-surface: var(--pk-color-white);--pk-chart-text: var(--pk-color-gray-900);--pk-chart-text-secondary: var(--pk-color-gray-600);--pk-chart-text-muted: var(--pk-color-gray-500);--pk-chart-grid: var(--pk-color-gray-100);--pk-chart-axis: var(--pk-color-gray-200);--pk-chart-crosshair: var(--pk-color-gray-300);--pk-chart-border: var(--pk-color-slate-200);--pk-chart-tooltip-background: var(--pk-color-white);--pk-chart-tooltip-shadow: var(--pk-shadow-popup);--pk-chart-toggle-background: var(--pk-color-slate-100);--pk-chart-table-head-background: var(--pk-color-gray-50);--pk-chart-positive: var(--pk-color-teal-700);--pk-chart-positive-background: color-mix(in srgb, var(--pk-color-teal-500) 12%, transparent);--pk-chart-negative: var(--pk-color-red-700);--pk-chart-negative-background: color-mix(in srgb, var(--pk-color-red-500) 12%, transparent);--pk-chart-meter-ok: var(--pk-color-blue-600);--pk-chart-meter-warning: var(--pk-color-amber-600);--pk-chart-meter-danger: var(--pk-color-red-600)}html.pk-scroll-lock{--pk-scroll-lock: 1}@layer pk-utilities{:is(pk-alert,pk-state-panel,pk-spinner,pk-icon,pk-avatar,pk-badge,pk-browser-frame,pk-button,pk-checkbox,pk-checkbox-select,pk-choice-cards,pk-choice-card,pk-color-input,pk-code-block,pk-code-editor,pk-input,pk-input-group,pk-input-group-addon,pk-input-group-button,pk-input-group-input,pk-input-group-text,pk-input-group-textarea,pk-textarea,pk-tiptap-editor,pk-tiptap-input,pk-tiptap-content,pk-field,pk-separator,pk-status,pk-status-label,pk-toggle,pk-toggle-group,pk-lightswitch,pk-button-group,pk-button-group-separator,pk-button-group-text,pk-dropdown-label,pk-dropdown-item,pk-dropdown-separator,pk-radio,pk-radio-group,pk-tab,pk-tab-heading,pk-tab-panel,pk-tabs,pk-wizard,pk-wizard-step,pk-setup-checklist,pk-setup-step,pk-scroll-area,pk-option,pk-option-group,pk-select,pk-calendar,pk-date-picker,pk-combobox,pk-autocomplete,pk-image-browser,pk-time-picker,pk-copy-button,pk-connect,pk-connect-oauth,pk-data-table,pk-data-table-toolbar,pk-editable-table,pk-element-select,pk-line-chart,pk-bar-chart,pk-donut-chart,pk-funnel-chart,pk-sparkline,pk-meter):not(:defined){animation:2s step-end pk-fouce}:is(pk-dialog,pk-popup):not(:defined){display:none}:is(pk-dropdown-menu,pk-popover,pk-tooltip):not(:defined)>:not([slot=trigger]){display:none}:is(pk-select,pk-combobox,pk-time-picker,pk-checkbox-select):not(:defined)>:not([slot]){display:none}.pk-cloak:has(:not(:defined)){animation:2s step-end pk-fouce}@keyframes pk-fouce{0%{visibility:hidden}}}.pk-dialog__header{position:relative;display:flex;flex-shrink:0;flex-direction:column;gap:.25rem;padding:1rem;border-bottom:1px solid var(--pk-color-gray-150);border-radius:var(--pk-radius-lg) var(--pk-radius-lg) 0 0;background:#f3f7fb;text-align:left}.pk-dialog__title{margin:0;font-size:.9375rem;font-weight:600;line-height:1.2;color:var(--pk-color-gray-700)}.pk-dialog__body{padding:1rem;font-size:var(--pk-font-size-sm);line-height:1.5;color:var(--pk-color-gray-600)}.pk-dialog__footer{display:flex;flex-direction:row;justify-content:flex-end;gap:.5rem;padding:.625rem 1rem;border-top:1px solid var(--pk-color-gray-150);border-radius:0 0 var(--pk-radius-lg) var(--pk-radius-lg);background:#e4edf6}.pk-dialog__close{--pk-dialog-close-focus-padding: .25rem;position:absolute;top:calc(1rem - var(--pk-dialog-close-focus-padding));right:calc(1rem - var(--pk-dialog-close-focus-padding));opacity:.7;line-height:1;--pk-btn-padding-inline: var(--pk-dialog-close-focus-padding);--pk-btn-height: calc(1.125rem + 2 * var(--pk-dialog-close-focus-padding));--pk-btn-font: 1.125rem;--pk-btn-radius: var(--pk-radius-sm)}.pk-dialog__close:hover{opacity:1}.pk-dialog__close:focus-visible{opacity:1}
/*$vite$:1*/`,document.head.appendChild(e);var En=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)En(n,r,{get:e[r],enumerable:!0});return t&1||En(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},i={width:448,height:512,path:`M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z`},a={width:448,height:512,path:`M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z`},o={width:448,height:512,path:`M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z`},s={width:448,height:512,path:`M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z`},c={width:384,height:512,path:`M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z`},l={width:512,height:512,path:`M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z`},u={width:512,height:512,path:`M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z`},d={width:512,height:512,path:`M256 64c-56.8 0-107.9 24.7-143.1 64l47.1 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 192c-17.7 0-32-14.3-32-32L0 32C0 14.3 14.3 0 32 0S64 14.3 64 32l0 54.7C110.9 33.6 179.5 0 256 0 397.4 0 512 114.6 512 256S397.4 512 256 512c-87 0-163.9-43.4-210.1-109.7-10.1-14.5-6.6-34.4 7.9-44.6s34.4-6.6 44.6 7.9c34.8 49.8 92.4 82.3 157.6 82.3 106 0 192-86 192-192S362 64 256 64z`},f={width:512,height:512,path:`M436.7 74.7L448 85.4 448 32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 128c0 17.7-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l47.9 0-7.6-7.2c-.2-.2-.4-.4-.6-.6-75-75-196.5-75-271.5 0s-75 196.5 0 271.5 196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c99.9-99.9 261.7-100 361.7-.3z`},p={width:384,height:512,path:`M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z`},m={width:512,height:512,path:`M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z`},h={width:448,height:512,path:`M224 0c17.7 0 32 14.3 32 32l0 168.6 144-83.1c15.3-8.8 34.9-3.6 43.7 11.7s3.6 34.9-11.7 43.7L288 256 432 339.1c15.3 8.8 20.6 28.4 11.7 43.7s-28.4 20.6-43.7 11.7L256 311.4 256 480c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-168.6-144 83.1c-15.3 8.8-34.9 3.6-43.7-11.7S.7 348 16 339.1L160 256 16 172.9C.7 164-4.5 144.5 4.3 129.1S32.7 108.6 48 117.4L192 200.6 192 32c0-17.7 14.3-32 32-32z`},g={width:384,height:512,path:`M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z`},_={width:576,height:512,path:`M416 32l-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c17.7 0 32 14.3 32 32l0 37.5c0 25.5 10.1 49.9 28.1 67.9l22.6 22.6-22.6 22.6c-18 18-28.1 42.4-28.1 67.9l0 37.5c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c53 0 96-43 96-96l0-37.5c0-8.5 3.4-16.6 9.4-22.6l45.3-45.3c12.5-12.5 12.5-32.8 0-45.3l-45.3-45.3c-6-6-9.4-14.1-9.4-22.6l0-37.5c0-53-43-96-96-96zM160 32c-53 0-96 43-96 96l0 37.5c0 8.5-3.4 16.6-9.4 22.6L9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l45.3 45.3c6 6 9.4 14.1 9.4 22.6L64 384c0 53 43 96 96 96l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-17.7 0-32-14.3-32-32l0-37.5c0-25.5-10.1-49.9-28.1-67.9L77.3 256 99.9 233.4c18-18 28.1-42.4 28.1-67.9l0-37.5c0-17.7 14.3-32 32-32l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0z`},v={width:448,height:512,path:`M128 0C110.3 0 96 14.3 96 32l0 32-32 0C28.7 64 0 92.7 0 128l0 48 448 0 0-48c0-35.3-28.7-64-64-64l-32 0 0-32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 32-128 0 0-32c0-17.7-14.3-32-32-32zM0 224L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-192-448 0z`},y={width:320,height:512,path:`M140.3 376.8c12.6 10.2 31.1 9.5 42.8-2.2l128-128c9.2-9.2 11.9-22.9 6.9-34.9S301.4 192 288.5 192l-256 0c-12.9 0-24.6 7.8-29.6 19.8S.7 237.5 9.9 246.6l128 128 2.4 2.2z`},b={width:320,height:512,path:`M140.3 135.2c12.6-10.3 31.1-9.5 42.8 2.2l128 128c9.2 9.2 11.9 22.9 6.9 34.9S301.4 320 288.5 320l-256 0c-12.9 0-24.6-7.8-29.6-19.8S.7 274.5 9.9 265.4l128-128 2.4-2.2z`},x={width:448,height:512,path:`M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z`},ee={width:448,height:512,path:`M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z`},S={width:320,height:512,path:`M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z`},te={width:320,height:512,path:`M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z`},ne={width:448,height:512,path:`M201.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L224 173.3 54.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z`},re={width:512,height:512,path:`M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z`},ie={width:512,height:512,path:`M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z`},ae={width:512,height:512,path:`M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zm0-192a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.6 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z`},oe={width:512,height:512,path:`M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z`},se={width:384,height:512,path:`M320 32l-8.6 0C300.4 12.9 279.7 0 256 0L128 0C104.3 0 83.6 12.9 72.6 32L64 32C28.7 32 0 60.7 0 96L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-352c0-35.3-28.7-64-64-64zM136 112c-13.3 0-24-10.7-24-24s10.7-24 24-24l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0z`},ce={width:512,height:512,path:`M256 0a256 256 0 1 1 0 512 256 256 0 1 1 0-512zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z`},le={width:512,height:512,path:`M288 448l-224 0 0-224 48 0 0-64-48 0c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l224 0c35.3 0 64-28.7 64-64l0-48-64 0 0 48zm-64-96l224 0c35.3 0 64-28.7 64-64l0-224c0-35.3-28.7-64-64-64L224 0c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64z`},ue={width:576,height:512,path:`M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z`},de={width:448,height:512,path:`M192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-200.6c0-17.4-7.1-34.1-19.7-46.2L370.6 17.8C358.7 6.4 342.8 0 326.3 0L192 0zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-64 0 0 16-192 0 0-256 16 0 0-64-16 0z`},fe={width:448,height:512,path:`M256 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 210.7-41.4-41.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 242.7 256 32zM64 320c-35.3 0-64 28.7-64 64l0 32c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-32c0-35.3-28.7-64-64-64l-46.9 0-56.6 56.6c-31.2 31.2-81.9 31.2-113.1 0L110.9 320 64 320zm304 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z`},pe={width:448,height:512,path:`M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z`},me={width:512,height:512,path:`M502.6 54.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L413 53.8C369.6 20.1 315.2 0 256 0 114.6 0 0 114.6 0 256 0 315.2 20.1 369.6 53.8 413L9.4 457.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L99 458.2c43.3 33.7 97.8 53.8 157 53.8 141.4 0 256-114.6 256-256 0-59.2-20.1-113.6-53.8-157l44.4-44.4zM367.2 99.5L99.5 367.2C77.1 335.9 64 297.5 64 256 64 150 150 64 256 64 297.5 64 335.9 77.1 367.2 99.5zm-222.5 313L412.5 144.8c22.4 31.4 35.5 69.8 35.5 111.2 0 106-86 192-192 192-41.5 0-79.9-13.1-111.2-35.5z`},he={width:576,height:512,path:`M288 32c-80.8 0-145.5 36.8-192.6 80.6-46.8 43.5-78.1 95.4-93 131.1-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64-11.5 0-22.3-3-31.7-8.4-1 10.9-.1 22.1 2.9 33.2 13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-12.2-45.7-55.5-74.8-101.1-70.8 5.3 9.3 8.4 20.1 8.4 31.7z`},ge={width:576,height:512,path:`M272 48L160 48c-8.8 0-16 7.2-16 16l0 176-48 0 0-176c0-35.3 28.7-64 64-64L293.5 0c17 0 33.3 6.7 45.3 18.7L461.3 141.3c12 12 18.7 28.3 18.7 45.3l0 53.5-48 0 0-32-88 0c-39.8 0-72-32.2-72-72l0-88zM96 384l48 0 0 64c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16l0-64 48 0 0 64c0 35.3-28.7 64-64 64l-256 0c-35.3 0-64-28.7-64-64l0-64zM412.1 160L320 67.9 320 136c0 13.3 10.7 24 24 24l68.1 0zM24 288l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L24 336c-13.3 0-24-10.7-24-24s10.7-24 24-24zm208 0l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm208 0l112 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-112 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z`},_e={width:448,height:512,path:`M32 0C49.7 0 64 14.3 64 32l0 16 69-17.2c38.1-9.5 78.3-5.1 113.5 12.5 46.3 23.2 100.8 23.2 147.1 0l9.6-4.8C423.8 28.1 448 43.1 448 66.1l0 279.7c0 13.3-8.3 25.3-20.8 30l-34.7 13c-46.2 17.3-97.6 14.6-141.7-7.4-37.9-19-81.4-23.7-122.5-13.4L64 384 64 480c0 17.7-14.3 32-32 32S0 497.7 0 480L0 32C0 14.3 14.3 0 32 0zM64 187.1l64-13.9 0 65.5-64 13.9 0 65.5 48.8-12.2c5.1-1.3 10.1-2.4 15.2-3.3l0-63.9 38.9-8.4c8.3-1.8 16.7-2.5 25.1-2.1l0-64c13.6 .4 27.2 2.6 40.4 6.4l23.6 6.9 0 66.7-41.7-12.3c-7.3-2.1-14.8-3.4-22.3-3.8l0 71.4c21.8 1.9 43.3 6.7 64 14.4l0-69.8 22.7 6.7c13.5 4 27.3 6.4 41.3 7.4l0-64.2c-7.8-.8-15.6-2.3-23.2-4.5l-40.8-12 0-62c-13-3.8-25.8-8.8-38.2-15-8.2-4.1-16.9-7-25.8-8.8l0 72.4c-13-.4-26 .8-38.7 3.6l-25.3 5.5 0-75.2-64 16 0 73.1zM320 335.7c16.8 1.5 33.9-.7 50-6.8l14-5.2 0-71.7-7.9 1.8c-18.4 4.3-37.3 5.7-56.1 4.5l0 77.4zm64-149.4l0-70.8c-20.9 6.1-42.4 9.1-64 9.1l0 69.4c13.9 1.4 28 .5 41.7-2.6l22.3-5.2z`},ve={width:448,height:512,path:`M71.3 295.6c-21.9-21.9-21.9-57.3 0-79.2s57.3-21.9 79.2 0 21.9 57.3 0 79.2s-57.4 21.9-79.2 0zM184.4 182.5c-21.9-21.9-21.9-57.3 0-79.2s57.3-21.9 79.2 0 21.9 57.3 0 79.2-57.3 21.8-79.2 0zm0 147c21.9-21.9 57.3-21.9 79.2 0s21.9 57.3 0 79.2s-57.3 21.9-79.2 0c-21.9-21.8-21.9-57.3 0-79.2zM297.5 216.4c21.9-21.9 57.3-21.9 79.2 0s21.9 57.3 0 79.2s-57.3 21.9-79.2 0c-21.8-21.9-21.8-57.3 0-79.2z`},ye={width:512,height:512,path:`M64 224a64 64 0 1 1 0-128 64 64 0 1 1 0 128zM256 96a64 64 0 1 1 0 128 64 64 0 1 1 0-128zm192 0a64 64 0 1 1 0 128 64 64 0 1 1 0-128zm0 192a64 64 0 1 1 0 128 64 64 0 1 1 0-128zM256 416a64 64 0 1 1 0-128 64 64 0 1 1 0 128zM64 288a64 64 0 1 1 0 128 64 64 0 1 1 0-128z`},be={width:320,height:512,path:`M128 64A64 64 0 1 0 0 64 64 64 0 1 0 128 64zm0 192a64 64 0 1 0 -128 0 64 64 0 1 0 128 0zM0 448c0 35.3 28.7 64 64 64s64-28.7 64-64-28.7-64-64-64-64 28.7-64 64zM320 64a64 64 0 1 0 -128 0 64 64 0 1 0 128 0zM192 256a64 64 0 1 0 128 0 64 64 0 1 0 -128 0zM320 448c0-35.3-28.7-64-64-64s-64 28.7-64 64 28.7 64 64 64 64-28.7 64-64z`},xe={width:512,height:512,path:`M448 96c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-64 32c-15.8 7.9-22.2 27.1-14.3 42.9s27.1 22.2 42.9 14.3l17.7-8.8 0 236.2-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0 0-288zM64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 128 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-128 0 0-128z`},Se={width:576,height:512,path:`M96 96c0-17.7-14.3-32-32-32S32 78.3 32 96l0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 96 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-96 0 0-128zM368 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l81.1 0c21.5 0 38.9 17.4 38.9 38.9 0 13.9-7.5 26.8-19.6 33.8l-76.3 43.6C347.5 269.7 320 317.1 320 368.5l0 47.5c0 17.7 14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-128 0 0-15.5c0-28.4 15.2-54.6 39.9-68.7l76.3-43.6C532.2 237.9 552 203.8 552 166.9 552 110.1 505.9 64 449.1 64L368 64z`},Ce={width:576,height:512,path:`M96 96c0-17.7-14.3-32-32-32S32 78.3 32 96l0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 96 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-96 0 0-128zM352 256c0 17.7 14.3 32 32 32l56 0c26.5 0 48 21.5 48 48s-21.5 48-48 48l-88 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c61.9 0 112-50.1 112-112 0-31.3-12.9-59.7-33.6-80 20.7-20.3 33.6-48.7 33.6-80 0-61.9-50.1-112-112-112l-88 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c26.5 0 48 21.5 48 48s-21.5 48-48 48l-56 0c-17.7 0-32 14.3-32 32z`},we={width:512,height:512,path:`M64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 96 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-96 0 0-128zm288 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 112c0 44.2 35.8 80 80 80l80 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-80 0c-8.8 0-16-7.2-16-16l0-112z`},Te={width:576,height:512,path:`M96 96c0-17.7-14.3-32-32-32S32 78.3 32 96l0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 96 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 128-96 0 0-128zM352 64c-17.7 0-32 14.3-32 32l0 144c0 17.7 14.3 32 32 32l80 0c30.9 0 56 25.1 56 56s-25.1 56-56 56l-80 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l80 0c66.3 0 120-53.7 120-120S498.3 208 432 208l-48 0 0-80 120 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L352 64z`},Ee={width:512,height:512,path:`M32 64c17.7 0 32 14.3 32 32l0 128 96 0 0-128c0-17.7 14.3-32 32-32s32 14.3 32 32l0 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-128-96 0 0 128c0 17.7-14.3 32-32 32S0 433.7 0 416L0 96C0 78.3 14.3 64 32 64zm352 64c-17.7 0-32 14.3-32 32l0 53.5c10-3.5 20.8-5.5 32-5.5l32 0c53 0 96 43 96 96l0 48c0 53-43 96-96 96l-32 0c-53 0-96-43-96-96l0-192c0-53 43-96 96-96l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0zM352 304l0 48c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-48c0-17.7-14.3-32-32-32l-32 0c-17.7 0-32 14.3-32 32z`},et={width:576,height:512,path:`M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z`},tt={width:512,height:512,path:`M277.8 8.6c-12.3-11.4-31.3-11.4-43.5 0l-224 208c-9.6 9-12.8 22.9-8 35.1S18.8 272 32 272l16 0 0 176c0 35.3 28.7 64 64 64l288 0c35.3 0 64-28.7 64-64l0-176 16 0c13.2 0 25-8.1 29.8-20.3s1.6-26.2-8-35.1l-224-208zM240 320l32 0c26.5 0 48 21.5 48 48l0 96-128 0 0-96c0-26.5 21.5-48 48-48z`},nt={width:384,height:512,path:`M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z`},rt={width:384,height:512,path:`M292.9 384c7.3-22.3 21.9-42.5 38.4-59.9 32.7-34.4 52.7-80.9 52.7-132.1 0-106-86-192-192-192S0 86 0 192c0 51.2 20 97.7 52.7 132.1 16.5 17.4 31.2 37.6 38.4 59.9l201.7 0zM288 432l-192 0 0 16c0 44.2 35.8 80 80 80l32 0c44.2 0 80-35.8 80-80l0-16zM184 112c-39.8 0-72 32.2-72 72 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-66.3 53.7-120 120-120 13.3 0 24 10.7 24 24s-10.7 24-24 24z`},it={width:576,height:512,path:`M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z`},at={width:384,height:512,path:`M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z`},ot={width:512,height:512,path:`M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z`},st={width:512,height:512,path:`M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z`},ct={width:512,height:512,path:`M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z`},lt={width:448,height:512,path:`M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z`},ut={width:448,height:512,path:`M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z`},dt={width:448,height:512,path:`M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z`},ft={width:512,height:512,path:`M352.9 21.2L308 66.1 445.9 204 490.8 159.1C504.4 145.6 512 127.2 512 108s-7.6-37.6-21.2-51.1L455.1 21.2C441.6 7.6 423.2 0 404 0s-37.6 7.6-51.1 21.2zM274.1 100L58.9 315.1c-10.7 10.7-18.5 24.1-22.6 38.7L.9 481.6c-2.3 8.3 0 17.3 6.2 23.4s15.1 8.5 23.4 6.2l127.8-35.5c14.6-4.1 27.9-11.8 38.7-22.6L412 237.9 274.1 100z`},pt={width:448,height:512,path:`M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z`},mt={width:512,height:512,path:`M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z`},ht={width:448,height:512,path:`M448 296c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 136zm-256 0c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 136z`},gt={width:512,height:512,path:`M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1zm443.5 64c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-53 0-101-21.5-135.8-56.2-.2-.2-.4-.4-.6-.6l-7.6-7.2 47.9 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 320c-8.5 0-16.7 3.4-22.7 9.5S-.1 343.7 0 352.3l1 127c.1 17.7 14.6 31.9 32.3 31.7S65.2 496.4 65 478.7l-.4-51.5 10.7 10.1c46.3 46.1 110.2 74.7 180.7 74.7 129 0 235.7-95.4 253.4-219.5z`},_t={width:512,height:512,path:`M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z`},vt={width:512,height:512,path:`M307.8 18.4c-12 5-19.8 16.6-19.8 29.6l0 80-112 0c-97.2 0-176 78.8-176 176 0 113.3 81.5 163.9 100.2 174.1 2.5 1.4 5.3 1.9 8.1 1.9 10.9 0 19.7-8.9 19.7-19.7 0-7.5-4.3-14.4-9.8-19.5-9.4-8.8-22.2-26.4-22.2-56.7 0-53 43-96 96-96l96 0 0 80c0 12.9 7.8 24.6 19.8 29.6s25.7 2.2 34.9-6.9l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-9.2-9.2-22.9-11.9-34.9-6.9z`},yt={width:576,height:512,path:`M32 448L160 64h64l128 384h-64l-32-96H128l-32 96H32zm117.3-160h85.3L192 160l-42.7 128zM336 448l80-240h48l80 240h-48l-16-48h-80l-16 48h-48zm80-96h48l-24-72-24 72z`},bt={width:512,height:512,path:`M32 64C14.3 64 0 78.3 0 96s14.3 32 32 32l86.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 128c17.7 0 32-14.3 32-32s-14.3-32-32-32L265.3 64C253 35.7 224.8 16 192 16s-61 19.7-73.3 48L32 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l246.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48l54.7 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-54.7 0c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48L32 224zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l54.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-246.7 0c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48L32 384z`},xt={width:512,height:512,path:`M0 416c0 8.8 7.2 16 16 16l65.6 0c7.4 36.5 39.7 64 78.4 64s71-27.5 78.4-64L496 432c8.8 0 16-7.2 16-16s-7.2-16-16-16l-257.6 0c-7.4-36.5-39.7-64-78.4-64s-71 27.5-78.4 64L16 400c-8.8 0-16 7.2-16 16zm112 0a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM304 256a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm48-80c-38.7 0-71 27.5-78.4 64L16 240c-8.8 0-16 7.2-16 16s7.2 16 16 16l257.6 0c7.4 36.5 39.7 64 78.4 64s71-27.5 78.4-64l65.6 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-65.6 0c-7.4-36.5-39.7-64-78.4-64zM192 144a48 48 0 1 1 0-96 48 48 0 1 1 0 96zm78.4-64C263 43.5 230.7 16 192 16s-71 27.5-78.4 64L16 80C7.2 80 0 87.2 0 96s7.2 16 16 16l97.6 0c7.4 36.5 39.7 64 78.4 64s71-27.5 78.4-64L496 112c8.8 0 16-7.2 16-16s-7.2-16-16-16L270.4 80z`},St={width:448,height:512,path:`M434.9 410.7L288 218.6V32h26c3.3 0 6-2.7 6-6V6c0-3.3-2.7-6-6-6H134c-3.3 0-6 2.7-6 6v20c0 3.3 2.7 6 6 6h26v186.6L13.1 410.7C-18.6 452.2 11 512 63.1 512h321.8c52.2 0 81.7-59.8 50-101.3zm-50 69.3H63.1c-25.7 0-40.3-29.4-24.6-49.8l150.2-196.5c2.1-2.8 3.3-6.2 3.3-9.7V32h64v192c0 3.5 1.2 6.9 3.3 9.7l150.2 196.5c15.6 20.4 1.2 49.8-24.6 49.8z`},Ct={width:576,height:512,path:`M413.5 237.5c-28.2 4.8-58.2-3.6-80-25.4l-38.1-38.1C280.4 159 272 138.8 272 117.6l0-12.1L192.3 62c-5.3-2.9-8.6-8.6-8.3-14.7s3.9-11.5 9.5-14l47.2-21C259.1 4.2 279 0 299.2 0l18.1 0c36.7 0 72 14 98.7 39.1l44.6 42c24.2 22.8 33.2 55.7 26.6 86L503 183l8-8c9.4-9.4 24.6-9.4 33.9 0l24 24c9.4 9.4 9.4 24.6 0 33.9l-88 88c-9.4 9.4-24.6 9.4-33.9 0l-24-24c-9.4-9.4-9.4-24.6 0-33.9l8-8-17.5-17.5zM27.4 377.1L260.9 182.6c3.5 4.9 7.5 9.6 11.8 14l38.1 38.1c6 6 12.4 11.2 19.2 15.7L134.9 484.6c-14.5 17.4-36 27.4-58.6 27.4C34.1 512 0 477.8 0 435.7c0-22.6 10.1-44.1 27.4-58.6z`},wt={width:512,height:512,path:`M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z`},Tt={width:576,height:512,path:`M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z`},Et={width:576,height:512,path:`M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z`},en={width:448,height:512,path:`M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z`},tn={width:576,height:512,path:`M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z`},nn={width:512,height:512,path:`M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z`},rn={width:384,height:512,path:`M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z`},an={width:384,height:512,path:`M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z`},on={width:128,height:512,path:`M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z`},sn={width:512,height:512,path:`M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z`},cn={width:512,height:512,path:`M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L368 46.1 465.9 144 490.3 119.6c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L432 177.9 334.1 80 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z`},ln={width:448,height:512,path:`M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z`},un={alignCenter:i,alignJustify:a,alignLeft:o,alignRight:s,arrowDown:c,arrowLeft:l,arrowRight:u,arrowRotateLeft:d,arrowRotateRight:f,arrowUp:p,arrowUpRightFromSquare:m,asterisk:h,bold:g,bracketsCurly:_,calendar:v,caretDown:y,caretUp:b,check:x,chevronDown:ee,chevronLeft:S,chevronRight:te,chevronUp:ne,circle:re,circleCheck:ie,circleExclamation:ae,circleInfo:oe,clipboard:se,clock:ce,clone:le,code:ue,copy:de,download:fe,ellipsis:pe,ellipsisVertical:on,emptySet:me,eye:he,fileDashedLine:ge,flagCheckered:_e,gear:sn,gripDots:ye,gripDotsVertical:be,gripMove:ve,h1:xe,h2:Se,h3:Ce,h4:we,h5:Te,h6:Ee,heading:ut,highlighter:et,house:tt,italic:nt,lightbulb:rt,link:it,lock:at,list:ot,listOl:st,listUl:ct,minus:lt,paragraph:dt,pen:ft,penToSquare:cn,plus:pt,circlePlus:mt,quoteRight:ht,arrowsRotate:gt,magnifyingGlass:_t,share:vt,smallCaps:yt,sliders:bt,slidersOutline:xt,flaskOutline:St,hammer:Ct,strikethrough:wt,subscript:Tt,superscript:Et,table:en,textSlash:tn,trash:ln,triangleExclamation:nn,underline:rn,xmark:an},dn=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),fn=e=>{let t=e.trim();return t&&(/[A-Z]/.test(t)?dn(t):t.toLowerCase())},pn=`__PK_ICON_REGISTRY__`,mn=`__PK_ICON_REGISTRY_LISTENERS__`,hn=()=>{let e=globalThis;return e[pn]||(e[pn]={}),e[pn]},gn=()=>{let e=globalThis;return e[mn]||(e[mn]=new Set),e[mn]},_n=()=>{for(let e of gn())try{e()}catch{}},vn=e=>{let t=gn();return t.add(e),()=>{t.delete(e)}},yn=()=>Object.keys(hn()).sort(),bn=e=>{if(!e)return;let t=hn();return t[fn(e)]??t[e]},xn=(e,t)=>{let n=fn(e);if(!n)throw Error(`registerIcon: name must be a non-empty string`);if(!t?.path||!t.width||!t.height)throw Error(`registerIcon: icon "${n}" must include width, height, and path`);hn()[n]=t,_n()},Sn=e=>{let t=!1;for(let[n,r]of Object.entries(e)){let e=fn(n);if(!e)throw Error(`registerIcon: name must be a non-empty string`);if(!r?.path||!r.width||!r.height)throw Error(`registerIcon: icon "${e}" must include width, height, and path`);hn()[e]=r,t=!0}t&&_n()},Cn=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),wn=e=>{let{width:t,height:n}=e;if(t===n)return`0 0 ${t} ${n}`;let r=Math.max(t,n);return`${(t-r)/2} ${(n-r)/2} ${r} ${r}`},Tn=(e,t={})=>{let{title:n,className:r,attributes:i={}}=t,a={xmlns:`http://www.w3.org/2000/svg`,viewBox:wn(e),overflow:`visible`,...i};return r&&(a.class=r),n?(a.role=`img`,a[`aria-label`]=n):(a[`aria-hidden`]=`true`,a.focusable=`false`),`<svg ${Object.entries(a).map(([e,t])=>`${e}="${Cn(t)}"`).join(` `)}><path fill="currentColor" d="${Cn(e.path)}"/></svg>`},r=n({alignCenter:()=>i,alignJustify:()=>a,alignLeft:()=>o,alignRight:()=>s,arrowDown:()=>c,arrowLeft:()=>l,arrowRight:()=>u,arrowRotateLeft:()=>d,arrowRotateRight:()=>f,arrowUp:()=>p,arrowUpRightFromSquare:()=>m,arrowsRotate:()=>gt,asterisk:()=>h,bold:()=>g,bracketsCurly:()=>_,calendar:()=>v,caretDown:()=>y,caretUp:()=>b,check:()=>x,chevronDown:()=>ee,chevronLeft:()=>S,chevronRight:()=>te,chevronUp:()=>ne,circle:()=>re,circleCheck:()=>ie,circleExclamation:()=>ae,circleInfo:()=>oe,circlePlus:()=>mt,clipboard:()=>se,clock:()=>ce,clone:()=>le,code:()=>ue,copy:()=>de,download:()=>fe,ellipsis:()=>pe,ellipsisVertical:()=>on,emptySet:()=>me,eye:()=>he,fileDashedLine:()=>ge,flagCheckered:()=>_e,flaskOutline:()=>St,gear:()=>sn,getIcon:()=>bn,getIconNames:()=>yn,gripDots:()=>ye,gripDotsVertical:()=>be,gripMove:()=>ve,h1:()=>xe,h2:()=>Se,h3:()=>Ce,h4:()=>we,h5:()=>Te,h6:()=>Ee,hammer:()=>Ct,heading:()=>ut,highlighter:()=>et,house:()=>tt,iconToSvg:()=>Tn,iconViewBox:()=>wn,icons:()=>un,italic:()=>nt,lightbulb:()=>rt,link:()=>it,list:()=>ot,listOl:()=>st,listUl:()=>ct,lock:()=>at,magnifyingGlass:()=>_t,minus:()=>lt,normalizeIconName:()=>fn,paragraph:()=>dt,pen:()=>ft,penToSquare:()=>cn,plus:()=>pt,quoteRight:()=>ht,registerIcon:()=>xn,registerIcons:()=>Sn,share:()=>vt,sliders:()=>bt,slidersOutline:()=>xt,smallCaps:()=>yt,strikethrough:()=>wt,subscribeIconRegistry:()=>vn,subscript:()=>Tt,superscript:()=>Et,table:()=>en,textSlash:()=>tn,trash:()=>ln,triangleExclamation:()=>nn,underline:()=>rn,xmark:()=>an}),C=(e,t={})=>Tn(e,{title:t.title}),er=(e,t={})=>{let n=document.createElement(`template`);n.innerHTML=C(e,t);let r=n.content.firstElementChild;if(!(r instanceof SVGSVGElement))throw Error(`Icon render did not produce an SVG element.`);return r},tr=Object.defineProperty,nr=Object.getOwnPropertyDescriptor,rr=Object.getOwnPropertyNames,ir=Object.prototype.hasOwnProperty,ar=(e,t)=>{let n={};for(var r in e)tr(n,r,{get:e[r],enumerable:!0});return t||tr(n,Symbol.toStringTag,{value:`Module`}),n},or=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var i=rr(t),a=0,o=i.length,s;a<o;a++)s=i[a],!ir.call(e,s)&&s!==n&&tr(e,s,{get:(e=>t[e]).bind(null,s),enumerable:!(r=nr(t,s))||r.enumerable});return e},sr=(e,t,n)=>(or(e,t,`default`),n&&or(n,t,`default`)),cr=`M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l208 0 32 0 16 0 256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L320 64l-16 0-32 0L64 64zm512 48c8.8 0 16 7.2 16 16l0 256c0 8.8-7.2 16-16 16l-256 0 0-288 256 0zM178.3 175.9l64 144c4.5 10.1-.1 21.9-10.2 26.4s-21.9-.1-26.4-10.2L196.8 316l-73.6 0-8.9 20.1c-4.5 10.1-16.3 14.6-26.4 10.2s-14.6-16.3-10.2-26.4l64-144c3.2-7.2 10.4-11.9 18.3-11.9s15.1 4.7 18.3 11.9zM179 276l-19-42.8L141 276l38 0zM456 164c-11 0-20 9-20 20l0 4-52 0c-11 0-20 9-20 20s9 20 20 20l72 0 35.1 0c-7.3 16.7-17.4 31.9-29.8 45l-.5-.5-14.6-14.6c-7.8-7.8-20.5-7.8-28.3 0s-7.8 20.5 0 28.3L430 298.3c-5.9 3.6-12.1 6.9-18.5 9.8l-3.6 1.6c-10.1 4.5-14.6 16.3-10.2 26.4s16.3 14.6 26.4 10.2l3.6-1.6c12-5.3 23.4-11.8 34-19.4c4.3 3 8.6 5.8 13.1 8.5l18.9 11.3c9.5 5.7 21.8 2.6 27.4-6.9s2.6-21.8-6.9-27.4l-18.9-11.3c-.9-.5-1.8-1.1-2.7-1.6c17.2-18.8 30.7-40.9 39.6-65.4L534 228l2 0c11 0 20-9 20-20s-9-20-20-20l-16 0-44 0 0-4c0-11-9-20-20-20z`,lr=()=>{let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),e.setAttribute(`viewBox`,`0 0 640 512`);let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return t.setAttribute(`d`,cr),e.append(t),e},w=ar({createIconElement:()=>er,createTranslationIconElement:()=>lr,renderIconHtml:()=>C});sr(w,r);var ur=globalThis,dr=ur.ShadowRoot&&(ur.ShadyCSS===void 0||ur.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,fr=Symbol(),pr=new WeakMap,mr=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==fr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(dr&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=pr.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pr.set(t,e))}return e}toString(){return this.cssText}},hr=e=>new mr(typeof e==`string`?e:e+``,void 0,fr),T=(e,...t)=>new mr(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,fr),gr=(e,t)=>{if(dr)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ur.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},_r=dr?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return hr(t)})(e):e,{is:vr,defineProperty:yr,getOwnPropertyDescriptor:br,getOwnPropertyNames:xr,getOwnPropertySymbols:Sr,getPrototypeOf:Cr}=Object,wr=globalThis,Tr=wr.trustedTypes,Er=Tr?Tr.emptyScript:``,ei=wr.reactiveElementPolyfillSupport,ti=(e,t)=>e,ni={toAttribute(e,t){switch(t){case Boolean:e=e?Er:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ri=(e,t)=>!vr(e,t),ii={attribute:!0,type:String,converter:ni,reflect:!1,useDefault:!1,hasChanged:ri};Symbol.metadata??=Symbol(`metadata`),wr.litPropertyMetadata??=new WeakMap;var ai=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ii){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&yr(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=br(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ii}static _$Ei(){if(this.hasOwnProperty(ti(`elementProperties`)))return;let e=Cr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ti(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ti(`properties`))){let e=this.properties,t=[...xr(e),...Sr(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(_r(e))}else e!==void 0&&t.push(_r(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return gr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ni:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ni:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ri)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ai.elementStyles=[],ai.shadowRootOptions={mode:`open`},ai[ti(`elementProperties`)]=new Map,ai[ti(`finalized`)]=new Map,ei?.({ReactiveElement:ai}),(wr.reactiveElementVersions??=[]).push(`2.1.2`);var oi=globalThis,si=e=>e,ci=oi.trustedTypes,li=ci?ci.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ui=`$lit$`,di=`lit$${Math.random().toFixed(9).slice(2)}$`,fi=`?`+di,pi=`<${fi}>`,mi=document,hi=()=>mi.createComment(``),gi=e=>e===null||typeof e!=`object`&&typeof e!=`function`,_i=Array.isArray,vi=e=>_i(e)||typeof e?.[Symbol.iterator]==`function`,yi=`[ 	
\f\r]`,bi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xi=/-->/g,Si=/>/g,Ci=RegExp(`>|${yi}(?:([^\\s"'>=/]+)(${yi}*=${yi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),wi=/'/g,Ti=/"/g,Ei=/^(?:script|style|textarea|title)$/i,E=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),D=Symbol.for(`lit-noChange`),O=Symbol.for(`lit-nothing`),ea=new WeakMap,ta=mi.createTreeWalker(mi,129);function na(e,t){if(!_i(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return li===void 0?t:li.createHTML(t)}var ra=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=bi;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===bi?c[1]===`!--`?o=xi:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Ci):(Ei.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Ci):o=Si:o===Ci?c[0]===`>`?(o=i??bi,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Ci:c[3]===`"`?Ti:wi):o===Ti||o===wi?o=Ci:o===xi||o===Si?o=bi:(o=Ci,i=void 0);let d=o===Ci&&e[t+1].startsWith(`/>`)?` `:``;a+=o===bi?n+pi:l>=0?(r.push(s),n.slice(0,l)+ui+n.slice(l)+di+d):n+di+(l===-2?t:d)}return[na(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ia=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ra(t,n);if(this.el=e.createElement(l,r),ta.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=ta.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ui)){let t=u[o++],n=i.getAttribute(e).split(di),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?la:r[1]===`?`?ua:r[1]===`@`?da:ca}),i.removeAttribute(e)}else e.startsWith(di)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ei.test(i.tagName)){let e=i.textContent.split(di),t=e.length-1;if(t>0){i.textContent=ci?ci.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],hi()),ta.nextNode(),c.push({type:2,index:++a});i.append(e[t],hi())}}}else if(i.nodeType===8){if(i.data===fi)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(di,e+1))!==-1;)c.push({type:7,index:a}),e+=di.length-1}}a++}}static createElement(e,t){let n=mi.createElement(`template`);return n.innerHTML=e,n}};function aa(e,t,n=e,r){if(t===D)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=gi(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=aa(e,i._$AS(e,t.values),i,r)),t}var oa=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??mi).importNode(t,!0);ta.currentNode=r;let i=ta.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new sa(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new fa(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=ta.nextNode(),a++)}return ta.currentNode=mi,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},sa=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=O,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=aa(this,e,t),gi(e)?e===O||e==null||e===``?(this._$AH!==O&&this._$AR(),this._$AH=O):e!==this._$AH&&e!==D&&this._(e):e._$litType$===void 0?e.nodeType===void 0?vi(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==O&&gi(this._$AH)?this._$AA.nextSibling.data=e:this.T(mi.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ia.createElement(na(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new oa(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ea.get(e.strings);return t===void 0&&ea.set(e.strings,t=new ia(e)),t}k(t){_i(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(hi()),this.O(hi()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=si(e).nextSibling;si(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ca=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=O,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=O}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=aa(this,e,t,0),(a=!gi(e)||e!==this._$AH&&e!==D)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=aa(this,r[n+o],t,o))===D&&(s=this._$AH[o]),a||=!gi(s)||s!==this._$AH[o],s===O?e=O:e!==O&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===O?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},la=class extends ca{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===O?void 0:e}},ua=class extends ca{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==O)}},da=class extends ca{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=aa(this,e,t,0)??O)===D)return;let n=this._$AH,r=e===O&&n!==O||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==O&&(n===O||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},fa=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){aa(this,e)}},pa={M:ui,P:di,A:fi,C:1,L:ra,R:oa,D:vi,V:aa,I:sa,H:ca,N:ua,U:da,B:la,F:fa};(0,oi.litHtmlPolyfillSupport)?.(ia,sa),(oi.litHtmlVersions??=[]).push(`3.3.3`);var ma=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new sa(t.insertBefore(hi(),e),e,void 0,n??{})}return i._$AI(e),i},ha=globalThis,ga=class extends ai{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ma(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};ga._$litElement$=!0,ga.finalized=!0,ha.litElementHydrateSupport?.({LitElement:ga}),(0,ha.litElementPolyfillSupport)?.({LitElement:ga}),(ha.litElementVersions??=[]).push(`4.2.2`);var k=e=>(t,n)=>{let r=()=>{customElements.get(e)||customElements.define(e,t)};n===void 0?r():n.addInitializer(r)},_a=new Map;function va(e,t,n){let r=t.flatMap(e=>Array.isArray(e)?e:[e]).map(e=>`cssText`in e&&typeof e.cssText==`string`?e.cssText:hr(e).cssText).join(`
`);if(!(`adoptedStyleSheets`in Document.prototype)||typeof CSSStyleSheet>`u`){let i=n??String(t.length);if(!e.querySelector(`style[data-pk-adopted-styles="${i}"]`)){let t=document.createElement(`style`);t.dataset.pkAdoptedStyles=i,t.textContent=r,e.prepend(t)}return}let i=n??r,a=_a.get(i);a||((a=new CSSStyleSheet).replaceSync(r),_a.set(i,a)),e.adoptedStyleSheets=[...e.adoptedStyleSheets,a]}var ya=T`
    @layer pk-component {
        :host {
            display: inline-block;
            vertical-align: middle;
        }
    }
`;T`
    .pk-focus-ring:focus {
        outline: none;
    }

    .pk-focus-ring:focus-visible {
        box-shadow: var(--pk-shadow-focus);
    }
`;var ba=T`
    @layer pk-reset {
        :host {
            box-sizing: border-box;
        }

        :host *,
        :host *::before,
        :host *::after {
            box-sizing: border-box;
        }

        :host(:not([hidden])) {
            /* Prevent UA / CP margin on unstyled custom element hosts in light DOM. */
            margin: 0;
        }

        /* Forced colors removes box-shadow, which is how these components show focus.
         * The browser gives a transparent outline a visible color in this mode.
         * Controls without padding set the offset, so it doesn't cover their text. */
        @media (forced-colors: active) {
            :focus-visible {
                outline: 2px solid transparent !important;
                outline-offset: var(--_focus-outline-offset, -2px) !important;
            }
        }
    }
`,A=class extends ga{constructor(...e){super(...e),this.pkRenderFailed=!1}static{this.shadowRootOptions={mode:`open`,delegatesFocus:!0}}connectedCallback(){super.connectedCallback(),this.hasAttribute(`data-pk`)||this.setAttribute(`data-pk`,``)}createRenderRoot(){let e=super.createRenderRoot();return va(e,[ba],`pk-shadow-reset`),e}performUpdate(){if(!this.pkRenderFailed)try{let e=super.performUpdate();e instanceof Promise&&e.catch(e=>{this.handleRenderFailure(e)})}catch(e){this.handleRenderFailure(e)}}handleRenderFailure(e){let t=e instanceof Error?e:Error(String(e));this.pkRenderFailed=!0,this.dispatchEvent(new CustomEvent(`pk-error`,{detail:{tagName:this.localName||this.tagName.toLowerCase(),message:t.message,stack:t.stack},bubbles:!0,composed:!0}));try{let e=this.renderRoot;if(e){e.textContent=``;let t=document.createElement(`div`);t.setAttribute(`part`,`error`),t.setAttribute(`role`,`alert`),t.textContent=`This control failed to load.`,e.appendChild(t)}}catch{}}};function j(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var xa={attribute:!0,type:String,converter:ni,reflect:!1,hasChanged:ri},Sa=(e=xa,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function M(e){return(t,n)=>typeof n==`object`?Sa(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function N(e){return M({...e,state:!0,attribute:!1})}var Ca=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function P(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ca(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return Ca(n,r,{get(){return a(this)}})}}var wa=class{constructor(e,...t){this.host=e,this.boundSlots=new Set,this.lastHasContent=new Map,this.handleSlotChange=()=>{let e=!1;for(let t of this.slotNames){let n=this.test(t);this.lastHasContent.get(t)!==n&&(this.lastHasContent.set(t,n),e=!0)}e&&this.host.requestUpdate()},this.slotNames=t,e.addController(this)}hostConnected(){this.bindSlotListeners()}hostUpdated(){this.bindSlotListeners()}hostDisconnected(){for(let e of this.boundSlots)e.removeEventListener(`slotchange`,this.handleSlotChange);this.boundSlots.clear()}bindSlotListeners(){for(let e of this.slotNames){let t=this.findSlot(e);t&&!this.boundSlots.has(t)&&(this.boundSlots.add(t),t.addEventListener(`slotchange`,this.handleSlotChange),this.lastHasContent.has(e)||this.lastHasContent.set(e,this.test(e)))}}findSlot(e){return this.host.shadowRoot?e?this.host.shadowRoot.querySelector(`slot[name="${e}"]`):this.host.shadowRoot.querySelector(`slot:not([name])`):null}test(e,t=!1){if(t||this.hasLightDomSlotContent(e))return!0;let n=this.findSlot(e);return n?n.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.TEXT_NODE?!!e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE):!1}hasLightDomSlotContent(e){return[...this.host.children].some(t=>t.getAttribute(`slot`)===e)}},Ta=class extends Event{constructor(e){super(`pk-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail={value:e}}},Ea=class extends Event{constructor(){super(`pk-copy-error`,{bubbles:!0,cancelable:!1,composed:!0})}};async function eo(e){await navigator.clipboard.writeText(e)}function to(e,t,n){if(!t)return n||null;let r=t.includes(`.`),i=t.includes(`[`)&&t.includes(`]`),a=t,o=``;r?[a,o]=t.trim().split(`.`):i&&([a,o]=t.trim().replace(/\]$/,``).split(`[`));let s=`getElementById`in e?e.getElementById(a):null;if(!s)return null;if(i)return s.getAttribute(o)??``;if(r){let e=s[o];return e==null?``:String(e)}return s.textContent??``}function no(e=`default`){return e===`xxs`||e===`xs`?`xxs`:e===`lg`||e===`xl`?`sm`:`xs`}function ro(e=`default`,t){return t||(e===`primary`||e===`secondary`||e===`dashed`||e===`outline`||e===`transparent`?e:`default`)}var io=[ya,T`
        @layer pk-component {
            :host {
                display: block;
                box-sizing: border-box;
            }

            :host([centered]) {
                position: absolute;
                top: 50%;
                left: 50%;
                display: block;
                width: fit-content;
                height: fit-content;
                margin: 0;
                transform: translate(-50%, -50%);
            }

            .spinner {
                display: block;
                box-sizing: border-box;
                margin-inline: auto;
                border-style: solid;
                border-bottom-color: transparent;
                border-left-color: transparent;
                border-radius: 50%;
                animation: pk-spinner-spin 0.5s linear infinite;
            }

            /* Sizes */
            :host([size='xxs']) .spinner {
                width: 0.75rem;
                height: 0.75rem;
                border-width: 1px;
            }

            :host([size='xs']) .spinner {
                width: 1rem;
                height: 1rem;
                border-width: 2px;
            }

            :host([size='sm']) .spinner,
            :host(:not([size])) .spinner {
                width: 1.5rem;
                height: 1.5rem;
                border-width: 2px;
            }

            :host([size='md']) .spinner {
                width: 2rem;
                height: 2rem;
                border-width: 2px;
            }

            :host([size='lg']) .spinner {
                width: 3rem;
                height: 3rem;
                border-width: 2px;
            }

            :host([size='xl']) .spinner {
                width: 4rem;
                height: 4rem;
                border-width: 2px;
            }

            /* Variants — matched to button loading contrast */
            :host([variant='default']:not([tone])) .spinner {
                border-top-color: var(--pk-color-red-500);
                border-right-color: var(--pk-color-red-500);
            }

            :host([variant='primary']:not([tone])) .spinner,
            :host([variant='secondary']:not([tone])) .spinner {
                border-top-color: var(--pk-color-white);
                border-right-color: var(--pk-color-white);
            }

            :host([variant='dashed']:not([tone])) .spinner,
            :host([variant='outline']:not([tone])) .spinner,
            :host([variant='transparent']:not([tone])) .spinner {
                border-top-color: var(--pk-color-gray-700);
                border-right-color: var(--pk-color-gray-700);
            }

            /* Standalone tone overrides */
            :host([tone='sky']) .spinner {
                border-top-color: var(--pk-color-sky-600);
                border-right-color: var(--pk-color-sky-600);
            }

            :host([tone='emerald']) .spinner {
                border-top-color: var(--pk-color-emerald-600);
                border-right-color: var(--pk-color-emerald-600);
            }

            :host([tone='violet']) .spinner {
                border-top-color: var(--pk-color-violet-600);
                border-right-color: var(--pk-color-violet-600);
            }

            :host([tone='amber']) .spinner {
                border-top-color: var(--pk-color-amber-500);
                border-right-color: var(--pk-color-amber-500);
            }

            @keyframes pk-spinner-spin {
                to {
                    transform: rotate(360deg);
                }
            }
        }
    `],ao=class extends A{constructor(...e){super(...e),this.variant=`default`,this.size=`sm`,this.centered=!1}static{this.styles=io}render(){return E`
            <div part="base" class="spinner" aria-hidden="true"></div>
        `}};j([M({reflect:!0})],ao.prototype,`variant`,void 0),j([M({reflect:!0})],ao.prototype,`size`,void 0),j([M({reflect:!0})],ao.prototype,`tone`,void 0),j([M({type:Boolean,reflect:!0})],ao.prototype,`centered`,void 0),ao=j([k(`pk-spinner`)],ao);var oo=T`
    @layer pk-component {
        slot[name='start']::slotted(svg),
        slot[name='end']::slotted(svg) {
            display: block;
            width: 1em;
            height: 1em;
            flex-shrink: 0;
            pointer-events: none;
            vertical-align: middle;
            overflow: visible;
        }
    }
`;function so(e,t=`var(--pk-btn-radius, var(--pk-radius-lg))`){let n=hr(e),r=hr(t);return T`
        ${n} {
            border-top-left-radius: var(--pk-bg-start-start-radius, ${r});
            border-top-right-radius: var(--pk-bg-start-end-radius, ${r});
            border-bottom-left-radius: var(--pk-bg-end-start-radius, ${r});
            border-bottom-right-radius: var(--pk-bg-end-end-radius, ${r});
        }
    `}function co(){return T`
        :host([data-pk-group-orientation='horizontal']:not([data-pk-group-item-first]):not([data-pk-group-item-last])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-item-first]:not([data-pk-group-item-last])) {
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-item-last]:not([data-pk-group-item-first])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-end-start-radius: 0;
        }

        :host([data-pk-group-orientation='vertical']:not([data-pk-group-item-first]):not([data-pk-group-item-last])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-item-first]:not([data-pk-group-item-last])) {
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-item-last]:not([data-pk-group-item-first])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
        }
    `}function lo(e){let t=hr(e);return T`
        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])) ${t} {
            border-left-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])) ${t} {
            border-top-width: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider]:not([variant='outline']):not([variant='dashed'])) ${t} {
            border-left-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]:not([variant='outline']):not([variant='dashed'])) ${t} {
            border-top-width: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='outline']) ${t},
        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='dashed']) ${t} {
            border-right-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='outline']) ${t},
        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='dashed']) ${t} {
            border-bottom-width: 0;
        }
    `}var uo={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},fo=e=>(...t)=>({_$litDirective$:e,values:t}),po=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},mo=class extends po{constructor(e){if(super(e),this.it=O,e.type!==uo.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===O||e==null)return this._t=void 0,this.it=e;if(e===D)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};mo.directiveName=`unsafeHTML`,mo.resultType=1;var ho=fo(mo),go=class extends mo{};go.directiveName=`unsafeSVG`,go.resultType=2;var F=fo(go),I=fo(class extends po{constructor(e){if(super(e),e.type!==uo.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return D}}),_o=[ya,oo,co(),so(`.button`),T`
        :host([data-pk-group-orientation='horizontal'][data-pk-group-join][variant='outline']),
        :host([data-pk-group-orientation='horizontal'][data-pk-group-join][variant='dashed']) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
            margin-block-start: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join][variant='outline']),
        :host([data-pk-group-orientation='vertical'][data-pk-group-join][variant='dashed']) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
            margin-inline-start: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([variant='outline']):not([variant='dashed']):not([variant='link']):not([variant='none'])) {
            margin-inline-start: var(--pk-bg-horizontal-indent, 0);
            margin-block-start: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([variant='outline']):not([variant='dashed']):not([variant='link']):not([variant='none'])) {
            margin-block-start: var(--pk-bg-vertical-indent, 0);
            margin-inline-start: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join][variant='primary']),
        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join][variant='secondary']),
        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join][variant='default']) {
            margin-inline-start: 0;
            margin-block-start: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join][variant='primary']),
        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join][variant='secondary']),
        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join][variant='default']) {
            margin-block-start: 0;
            margin-inline-start: 0;
        }

        /* Filled variants — Craft margin gap; parent background shows through.
         * !important: outer preflight/utilities beat non-important :host margin
         * (revert-layer cannot restore shadow host values — it still specifies outer 0).
         */
        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='primary']),
        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='secondary']),
        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='default']) {
            margin-inline-end: var(--pk-btn-group-gap, 1px) !important;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='primary']),
        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='secondary']),
        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='default']) {
            margin-block-end: var(--pk-btn-group-gap, 1px) !important;
        }
    `,lo(`.button`),T`
        @layer pk-component {
            :host {
                font-family: var(--pk-font-family);
                cursor: pointer;
                --pk-btn-height: var(--pk-btn-height-default);
                --pk-btn-font: var(--pk-btn-font-default);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-default);
                --pk-btn-icon-size: var(--pk-btn-icon-size-default);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-default);
                --pk-btn-caret-size: var(--pk-btn-caret-size-default);
                --pk-btn-radius: var(--pk-btn-radius-default);
                /*
                 * Slotted labels inherit from the host — pin the size-token font
                 * (and button line-height) so Craft CP / Tailwind hosts match.
                 */
                font-size: var(--pk-btn-font);
                line-height: 1.2;
            }

            :host([disabled]) {
                cursor: not-allowed;
                pointer-events: none;
            }

            :host([loading]):not([disabled]) {
                pointer-events: none;
            }

            .button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: var(--pk-btn-icon-gap);
                box-sizing: border-box;
                width: auto;
                margin: 0;
                /* Every button carries a 1px border (transparent for fill/plain variants) so the box
                 * model is identical across variants and states. Prevents width shift when swapping a
                 * button between filled and outline/dashed, or toggling states. Matches Bootstrap
                 * (transparent baseline) and  (border always present, only color changes).
                 */
                border: 1px solid transparent;
                border-radius: var(--pk-btn-radius);
                font: inherit;
                font-size: var(--pk-btn-font);
                font-weight: 400;
                line-height: 1.2;
                text-decoration: none;
                white-space: nowrap;
                /* Inherit host cursor so className/style (e.g. cursor-move) pierce shadow. */
                cursor: inherit;
                user-select: none;
                vertical-align: middle;
                appearance: none;
                background: var(--pk-btn-fill, var(--pk-action-fill));
                color: var(--pk-btn-on, var(--pk-action-on));
                height: var(--pk-btn-height);
                min-height: var(--pk-btn-height);
                /* Block padding defaults to 0 (height tokens center content). Override for nav rows. */
                padding-block: var(--pk-btn-padding-block, 0);
                padding-inline: var(--pk-btn-padding-inline);
                transition: background-color 0.12s ease, box-shadow 0.12s ease, color 0.12s ease;
            }

            .button:disabled {
                opacity: 0.5;
            }

            .icon-slot {
                display: none;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                line-height: 0;
            }

            .icon-slot--has-content {
                display: inline-flex;
            }

            /* Fixed token sizes for all icons (labeled or icon-only) — matches plugin-kit-react Button. */
            .icon-slot slot::slotted(svg),
            slot[name='start']::slotted(svg),
            slot[name='end']::slotted(svg) {
                display: block;
                width: var(--pk-btn-icon-size);
                height: var(--pk-btn-icon-size);
                flex-shrink: 0;
                pointer-events: none;
            }

            .icon-slot slot::slotted(img),
            slot[name='start']::slotted(img),
            slot[name='end']::slotted(img) {
                display: block;
                width: var(--pk-btn-icon-size);
                height: var(--pk-btn-icon-size);
                object-fit: contain;
                flex-shrink: 0;
                pointer-events: none;
            }

            /* pk-icon sizes itself from font-size (1em), so scale it to the
             * icon token. This keeps the idiomatic slotted pk-icon usage in
             * sync with raw slotted svg. Set width/height explicitly — %/size-full
             * collapses when the icon-slot has no definite box.
             */
            .icon-slot slot::slotted(pk-icon),
            slot[name='start']::slotted(pk-icon),
            slot[name='end']::slotted(pk-icon) {
                font-size: var(--pk-btn-icon-size);
                width: var(--pk-btn-icon-size);
                height: var(--pk-btn-icon-size);
                /* Kill pk-icon's text-baseline nudge (-0.125em) — flex slots center optically. */
                vertical-align: 0;
                flex-shrink: 0;
                pointer-events: none;
            }

            .label {
                display: inline-flex;
                align-items: center;
                min-width: 0;
                line-height: 1.2;
            }

            /* Trailing slot (status): grow + clip the label so end sits at the far edge
             * and long titles truncate instead of colliding with the indicator.
             */
            .button:has(.icon-slot--end.icon-slot--has-content) .label:not(.is-empty) {
                flex: 1 1 auto;
                overflow: hidden;
            }

            .label.is-empty {
                display: none;
            }

            /* Icon-only (no label): square hit box = size height. Button owns the target;
             * glyph size comes from --pk-btn-icon-size. Do not Tailwind-size the Icon.
             * Opt out with icon (compact), size=none, or group-trigger (narrow disclosure cap).
             */
            :host(:not([icon]):not([size='none']):not([group-trigger])) .button:not(.has-label) {
                width: var(--pk-btn-height);
                min-width: var(--pk-btn-height);
                padding-inline: 0;
            }

            /* Compact density (icon attr): padless box that hugs the glyph.
             * size still drives --pk-btn-icon-size; height/width tiers do not apply.
             * Use for dense x / ellipsis in cells — not for table action rows (prefer square above).
             * line-height: 0 collapses whitespace flex-struts so the glyph sits dead-center.
             */
            :host([icon]) {
                display: inline-flex;
                line-height: 0;
                vertical-align: middle;
            }

            :host([icon]) .button {
                display: flex;
                width: auto;
                min-width: 0;
                height: auto;
                min-height: 0;
                padding-inline: 0.25rem;
                padding-block: 0;
                line-height: 0;
                align-items: center;
                justify-content: center;
            }

            /* Keep label space while loading even before slotchange runs. */
            .button.loading .label.is-empty {
                display: inline-flex;
                visibility: hidden;
            }

            /* Sizes — token-driven scale (see tokens.css) */
            :host([size='xxs']) {
                --pk-btn-height: var(--pk-btn-height-xxs);
                --pk-btn-font: var(--pk-btn-font-xxs);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-xxs);
                --pk-btn-icon-size: var(--pk-btn-icon-size-xxs);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-xxs);
                --pk-btn-caret-size: var(--pk-btn-caret-size-xxs);
                --pk-btn-radius: var(--pk-btn-radius-xxs);
            }

            :host([size='xs']) {
                --pk-btn-height: var(--pk-btn-height-xs);
                --pk-btn-font: var(--pk-btn-font-xs);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-xs);
                --pk-btn-icon-size: var(--pk-btn-icon-size-xs);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-xs);
                --pk-btn-caret-size: var(--pk-btn-caret-size-xs);
                --pk-btn-radius: var(--pk-btn-radius-xs);
            }

            :host([size='sm']) {
                --pk-btn-height: var(--pk-btn-height-sm);
                --pk-btn-font: var(--pk-btn-font-sm);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-sm);
                --pk-btn-icon-size: var(--pk-btn-icon-size-sm);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-sm);
                --pk-btn-caret-size: var(--pk-btn-caret-size-sm);
                --pk-btn-radius: var(--pk-btn-radius-sm);
            }

            :host([size='default']) {
                --pk-btn-height: var(--pk-btn-height-default);
                --pk-btn-font: var(--pk-btn-font-default);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-default);
                --pk-btn-icon-size: var(--pk-btn-icon-size-default);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-default);
                --pk-btn-caret-size: var(--pk-btn-caret-size-default);
                --pk-btn-radius: var(--pk-btn-radius-default);
            }

            :host([size='lg']) {
                --pk-btn-height: var(--pk-btn-height-lg);
                --pk-btn-font: var(--pk-btn-font-lg);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-lg);
                --pk-btn-icon-size: var(--pk-btn-icon-size-lg);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-lg);
                --pk-btn-caret-size: var(--pk-btn-caret-size-lg);
                --pk-btn-radius: var(--pk-btn-radius-lg);
            }

            :host([size='xl']) {
                --pk-btn-height: var(--pk-btn-height-xl);
                --pk-btn-font: var(--pk-btn-font-xl);
                --pk-btn-padding-inline: var(--pk-btn-padding-inline-xl);
                --pk-btn-icon-size: var(--pk-btn-icon-size-xl);
                --pk-btn-icon-gap: var(--pk-btn-icon-gap-xl);
                --pk-btn-caret-size: var(--pk-btn-caret-size-xl);
                --pk-btn-radius: var(--pk-btn-radius-xl);
            }

            /* No preset scale — size to content or set --pk-btn-* on the host for one-off dimensions
             * (height, padding, font, icon, radius) without fighting a named size tier.
             * Pair with icon for a padless glyph host, or set --pk-btn-padding-inline / --pk-btn-height yourself.
             */
            :host([size='none']) {
                --pk-btn-height: auto;
                --pk-btn-font: inherit;
                --pk-btn-padding-inline: 0px;
                --pk-btn-padding-block: 0px;
                --pk-btn-icon-size: 1em;
                --pk-btn-icon-gap: 0px;
                --pk-btn-caret-size: 1em;
                --pk-btn-radius: 0px;
            }

            :host([size='none']) .button {
                height: auto;
                min-height: auto;
                width: 100%;
            }

            /* Variants */
            :host([variant='default']) {
                --pk-btn-fill: var(--pk-action-fill);
                --pk-btn-fill-hover: var(--pk-action-fill-hover);
                --pk-btn-fill-active: var(--pk-action-fill-active);
                --pk-btn-on: var(--pk-action-on);
            }

            :host([variant='primary']) {
                --pk-btn-fill: var(--pk-action-primary-fill);
                --pk-btn-fill-hover: var(--pk-action-primary-fill-hover);
                --pk-btn-fill-active: var(--pk-action-primary-fill-active);
                --pk-btn-on: var(--pk-action-primary-on);
            }

            :host([variant='primary']) .button,
            :host([variant='secondary']) .button {
                -moz-osx-font-smoothing: grayscale;
                -webkit-font-smoothing: antialiased;
            }

            :host([variant='secondary']) {
                --pk-btn-fill: var(--pk-color-gray-500);
                --pk-btn-fill-hover: var(--pk-color-gray-550);
                --pk-btn-fill-active: var(--pk-color-gray-600);
                --pk-btn-on: var(--pk-color-white);
            }

            :host([variant='outline']) .button {
                background: transparent;
                border-color: var(--pk-color-slate-400);
                color: var(--pk-color-gray-700);
            }

            :host([variant='transparent']) .button {
                background: transparent;
                color: var(--pk-color-gray-700);
            }

            /* link/none opt out of the shared transparent 1px border: they never render a border, so
             * carrying one only pads the box by 2px inline (and 2px block at size='none', where height
             * is auto). These are the "inline text" / "no chrome" variants — content-sized is the point,
             * and neither participates in button-group border joins. Other variants keep the stable box.
             */
            /*
             * Craft CP sets --link-color on :root (inherits into shadow). Prefer that,
             * then kit --pk-color-link — not sky-700 (reads as a different “CP blue”).
             * Color on :host so consumer utilities (e.g. text-[var(--link-color)]) can override.
             * Height must be content-sized — default --pk-btn-height (34px) bloated table rows.
             */
            :host([variant='link']) {
                color: var(--link-color, var(--pk-color-link));
                --pk-btn-height: auto;
                --pk-btn-padding-inline: 0;
                --pk-btn-padding-block: 0;
            }

            :host([variant='link']) .button {
                background: transparent;
                border-width: 0;
                border-radius: 0;
                color: inherit;
                width: auto;
                height: auto;
                min-height: 0;
                padding: 0;
                text-underline-offset: 2px;
            }

            :host([variant='dashed']) .button {
                background: transparent;
                border-style: dashed;
                border-color: var(--pk-color-slate-500);
                color: var(--pk-color-gray-700);
            }

            :host([variant='none']) .button {
                border-width: 0;
                border-radius: 0;
                background: transparent;
                color: inherit;
            }

            /* Interaction — pseudo-classes only; playground matrices use dev/pk-button-demo-states.css */
            .button:hover:not(:disabled) {
                background: var(--pk-btn-fill-hover, var(--pk-btn-fill));
            }

            :host([variant='outline']) .button:hover:not(:disabled),
            :host([variant='transparent']) .button:hover:not(:disabled),
            :host([variant='dashed']) .button:hover:not(:disabled) {
                background: var(--pk-color-slate-150);
            }

            :host([variant='link']) .button:hover:not(:disabled) {
                background: transparent;
                text-decoration: underline;
            }

            :host([variant='none']) .button:hover:not(:disabled) {
                background: transparent;
            }

            .button:active:not(:disabled) {
                background: var(--pk-btn-fill-active, var(--pk-btn-fill-hover, var(--pk-btn-fill)));
            }

            :host([variant='outline']) .button:active:not(:disabled),
            :host([variant='transparent']) .button:active:not(:disabled),
            :host([variant='dashed']) .button:active:not(:disabled) {
                background: var(--pk-color-slate-200);
            }

            :host([variant='link']) .button:active:not(:disabled),
            :host([variant='none']) .button:active:not(:disabled) {
                background: transparent;
            }

            .button:focus {
                outline: none;
            }

            .button:focus-visible {
                box-shadow: var(--pk-shadow-focus);
            }

            /* Bordered variants: fold the button's own border into the focus ring by recoloring it to
             * the accent (and solidifying dashed) so focus reads as one cohesive ring instead of a
             * doubled border. The ring is thinned to 1px here because the recolored 1px border already
             * supplies the other half — total 2px, matching the filled variants' ring weight.
             */
            :host([variant='outline']) .button:focus-visible,
            :host([variant='dashed']) .button:focus-visible {
                border-color: var(--pk-color-sky-600);
                box-shadow: 0 0 0 1px var(--pk-color-sky-600), 0 0 5px 1px hsl(from var(--pk-color-sky-600) h s l / 0.7);
            }

            :host([variant='dashed']) .button:focus-visible {
                border-style: solid;
            }

            :host(.pk-dialog__close) .button:focus-visible {
                box-shadow: 0 0 0 2px var(--pk-color-gray-600);
            }

            :host-context(pk-button-group) {
                position: relative;
            }

            :host-context(pk-button-group[orientation='vertical']) {
                display: block;
                width: 100%;
                max-width: 100%;
                box-sizing: border-box;
            }

            :host-context(pk-button-group[orientation='vertical']) .button {
                width: 100%;
                box-sizing: border-box;
            }

            :host-context(pk-button-group:focus-visible) {
                z-index: 2;
            }

            /* Bordered variants — matching border divider (filled uses margin gap via buttonGroupIndentStyles) */

            :host([variant='primary']) .button:focus-visible,
            :host([variant='secondary']) .button:focus-visible {
                box-shadow: var(--pk-shadow-focus-inset);
            }

            :host-context(pk-button-group[exclusive]):host([aria-pressed='true']) .button {
                background: var(--pk-color-gray-500);
                color: var(--pk-color-white);
            }

            :host-context(pk-button-group[exclusive]):host([aria-pressed='true']) .button:hover:not(:disabled) {
                background: var(--pk-color-gray-550);
            }

            :host-context(pk-button-group[exclusive]):host([aria-pressed='true']) .button:active:not(:disabled) {
                background: var(--pk-color-gray-600);
            }

            :host-context(pk-button-group[exclusive]):host([aria-pressed='true']) .button:focus-visible {
                box-shadow: var(--pk-shadow-focus);
            }

            :host([variant='link']) .button:focus-visible {
                --_focus-outline-offset: 1px;
                box-shadow: none;
                text-decoration: underline;
            }

            .button.loading {
                position: relative;
                cursor: default;
                pointer-events: none;
            }

            .label.loading {
                visibility: hidden;
            }

            .button.loading .icon-slot,
            .button.loading slot[name='start']::slotted(*),
            .button.loading slot[name='end']::slotted(*) {
                visibility: hidden;
            }

            .button.caret .icon-slot--end.icon-slot--has-content {
                display: none;
            }

            /* Scope to the caret span — the button host also gets class caret when
               with-caret is set; an unscoped .caret rule was adding 2px margin
               to the whole button and shifting dropdown anchors left. */
            .button > .caret {
                display: inline-flex;
                align-self: center;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                line-height: 0;
                /* Sits slightly further from the label than the flex gap alone. */
                margin-inline-start: 2px;
            }

            /* Caret has its own per-size token (--pk-btn-caret-size), kept deliberately smaller than
             * --pk-btn-icon-size so it reads as a subordinate dropdown affordance next to real icons.
             */
            .button > .caret svg {
                display: block;
                width: var(--pk-btn-caret-size);
                height: var(--pk-btn-caret-size);
            }

            :host([group-trigger]) .button {
                padding-inline: 6px;
            }

            /* Compact disclosure cap — hide content, keep only the shared SVG caret (centered). */
            :host([group-trigger]) .label,
            :host([group-trigger]) .icon-slot {
                display: none;
            }

            :host([group-trigger]) .button > .caret {
                margin-inline-start: 0;
            }

            :host([size='sm'][group-trigger]) .button,
            :host([size='xs'][group-trigger]) .button,
            :host([size='xxs'][group-trigger]) .button {
                padding-inline: 6px;
            }

            :host([size='lg'][group-trigger]) .button {
                padding-inline: 10px;
            }

            :host([size='xl'][group-trigger]) .button {
                padding-inline: 12px;
            }

            :host-context(pk-button-group[orientation='horizontal']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='outline']) .button,
            :host-context(pk-button-group[orientation='horizontal']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='dashed']) .button,
            :host-context(pk-button-group[orientation='horizontal']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='transparent']) .button {
                border-left-width: 0;
            }

            :host-context(pk-button-group[orientation='vertical']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='outline']) .button,
            :host-context(pk-button-group[orientation='vertical']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='dashed']) .button,
            :host-context(pk-button-group[orientation='vertical']):host([data-pk-group-join]:not([data-pk-group-divider])[variant='transparent']) .button {
                border-top-width: 0;
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])[variant='outline']) .button,
            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])[variant='dashed']) .button,
            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])[variant='transparent']) .button {
                border-left-width: 0;
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])[variant='outline']) .button,
            :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])[variant='dashed']) .button,
            :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])[variant='transparent']) .button {
                border-top-width: 0;
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][variant='outline']) .button {
                box-shadow: none;
                border-left-width: 1px;
                border-left-style: solid;
                border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-color-slate-400));
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-divider][variant='outline']) .button {
                box-shadow: none;
                border-top-width: 1px;
                border-top-style: solid;
                border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-color-slate-400));
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][variant='dashed']) .button {
                box-shadow: none;
                border-left-width: 1px;
                border-left-style: dashed;
                border-left-color: var(--pk-btn-group-divider-color-dashed, var(--pk-color-slate-500));
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-divider][variant='dashed']) .button {
                box-shadow: none;
                border-top-width: 1px;
                border-top-style: dashed;
                border-top-color: var(--pk-btn-group-divider-color-dashed, var(--pk-color-slate-500));
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][variant='outline']) .button:focus-visible,
            :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][variant='dashed']) .button:focus-visible {
                box-shadow: var(--pk-shadow-focus);
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-divider][variant='outline']) .button:focus-visible,
            :host([data-pk-group-orientation='vertical'][data-pk-group-divider][variant='dashed']) .button:focus-visible {
                box-shadow: var(--pk-shadow-focus);
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='outline']) .button,
            :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail][variant='dashed']) .button {
                border-right-width: 0;
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='outline']) .button,
            :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail][variant='dashed']) .button {
                border-bottom-width: 0;
            }
        }
    `],vo=Tn(ee),L=class extends A{constructor(...e){super(...e),this.variant=`default`,this.size=`default`,this.disabled=!1,this.loading=!1,this.withCaret=!1,this.groupTrigger=!1,this.icon=!1,this.title=``,this.ariaLabel=null,this.ariaPressed=null,this.ariaExpanded=null,this.ariaHasPopup=null,this.type=`button`,this.hasDefaultSlotContent=!1,this.hasStartSlotContent=!1,this.hasEndSlotContent=!1,this.startSlotChanged=e=>{this.iconSlotChanged(e,`start`)},this.endSlotChanged=e=>{this.iconSlotChanged(e,`end`)},this.handleHostClick=e=>{if(this.disabled||this.loading||this.href||this.type!==`submit`&&this.type!==`reset`)return;let t=this.resolveAssociatedForm();t&&(e.preventDefault(),e.stopPropagation(),this.type===`reset`?t.reset():typeof t.requestSubmit==`function`?t.requestSubmit():t.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0})))}}static{this.shadowRootOptions={mode:`open`,delegatesFocus:!0}}static{this.styles=_o}defaultSlotChanged(e){let t=e.target;this.hasDefaultSlotContent=t.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.TEXT_NODE?e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE)}iconSlotChanged(e,t){let n=e.target.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.TEXT_NODE?e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE);t===`start`?this.hasStartSlotContent=n:this.hasEndSlotContent=n}buttonClasses(){return I({button:!0,"has-label":this.hasDefaultSlotContent,loading:this.loading,caret:this.withCaret,"group-trigger":this.groupTrigger})}connectedCallback(){super.connectedCallback(),this.setAttribute(`data-slot`,`button`),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}resolveAssociatedForm(){let e=(this.form||this.getAttribute(`form`)||``).trim();if(e){let t=this.ownerDocument?.getElementById(e);if(t instanceof HTMLFormElement&&t.id!==`main`)return t}let t=this.closest(`form`);return t&&t.id!==`main`?t:null}render(){let e=this.spinnerSize||no(this.size),t=ro(this.variant,this.spinnerVariant),n=!!this.href,r=this.ariaLabel||this.title||``;return E`
            ${n?E`
                    <a
                        part="base"
                        class=${this.buttonClasses()}
                        href=${this.href}
                        target=${this.target??O}
                        rel=${this.rel??O}
                        aria-label=${r||O}
                        aria-pressed=${this.ariaPressed??O}
                        aria-expanded=${this.ariaExpanded??O}
                        aria-haspopup=${this.ariaHasPopup??O}
                    >
                        ${this.renderInner(e,t)}
                    </a>
                `:E`
                    <button
                        part="base"
                        class=${this.buttonClasses()}
                        type=${this.type}
                        ?disabled=${this.disabled}
                        aria-disabled=${this.disabled?`true`:O}
                        aria-busy=${this.loading?`true`:O}
                        aria-label=${r||O}
                        aria-pressed=${this.ariaPressed??O}
                        aria-expanded=${this.ariaExpanded??O}
                        aria-haspopup=${this.ariaHasPopup??O}
                        name=${this.name??O}
                        value=${this.value??O}
                    >
                        ${this.renderInner(e,t)}
                    </button>
                `}
        `}renderInner(e,t){return E`
            <span
                class=${I({"icon-slot":!0,"icon-slot--start":!0,"icon-slot--has-content":this.hasStartSlotContent})}
            >
                <slot name="start" @slotchange=${this.startSlotChanged}></slot>
            </span>
            ${this.loading?E`
                    <pk-spinner
                        variant=${t}
                        size=${e}
                        tone=${this.spinnerTone??O}
                        centered
                    ></pk-spinner>
                `:O}
            <span
                class=${I({label:!0,"is-empty":!this.hasDefaultSlotContent,loading:this.loading})}
            >
                <slot @slotchange=${this.defaultSlotChanged}></slot>
            </span>
            <span
                class=${I({"icon-slot":!0,"icon-slot--end":!0,"icon-slot--has-content":this.hasEndSlotContent})}
            >
                <slot name="end" @slotchange=${this.endSlotChanged}></slot>
            </span>
            ${this.withCaret||this.groupTrigger?E`<span part="caret" class="caret">${F(vo)}</span>`:O}
        `}};j([M({reflect:!0})],L.prototype,`variant`,void 0),j([M({reflect:!0})],L.prototype,`size`,void 0),j([M({type:Boolean,reflect:!0})],L.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],L.prototype,`loading`,void 0),j([M({reflect:!0,attribute:`spinner-size`})],L.prototype,`spinnerSize`,void 0),j([M({reflect:!0,attribute:`spinner-variant`})],L.prototype,`spinnerVariant`,void 0),j([M({reflect:!0,attribute:`spinner-tone`})],L.prototype,`spinnerTone`,void 0),j([M({type:Boolean,reflect:!0,attribute:`with-caret`})],L.prototype,`withCaret`,void 0),j([M({type:Boolean,reflect:!0,attribute:`group-trigger`})],L.prototype,`groupTrigger`,void 0),j([M({type:Boolean,reflect:!0})],L.prototype,`icon`,void 0),j([M()],L.prototype,`href`,void 0),j([M()],L.prototype,`target`,void 0),j([M()],L.prototype,`rel`,void 0),j([M()],L.prototype,`name`,void 0),j([M()],L.prototype,`value`,void 0),j([M()],L.prototype,`title`,void 0),j([M({attribute:`aria-label`})],L.prototype,`ariaLabel`,void 0),j([M({attribute:`aria-pressed`})],L.prototype,`ariaPressed`,void 0),j([M({attribute:`aria-expanded`})],L.prototype,`ariaExpanded`,void 0),j([M({attribute:`aria-haspopup`})],L.prototype,`ariaHasPopup`,void 0),j([M()],L.prototype,`type`,void 0),j([M({reflect:!0})],L.prototype,`form`,void 0),j([N()],L.prototype,`hasDefaultSlotContent`,void 0),j([N()],L.prototype,`hasStartSlotContent`,void 0),j([N()],L.prototype,`hasEndSlotContent`,void 0),L=j([k(`pk-button`)],L);var yo=T`
    @layer pk-component {
        :host {
            display: inline-block;
        }

        /* Match React CopyButton size="icon" — square, no horizontal padding. */
        pk-button::part(base) {
            padding-inline: 0;
            width: var(--pk-btn-height-default);
            min-width: var(--pk-btn-height-default);
            border-color: var(--pk-copy-button-border-color);
            border-radius: var(--pk-copy-button-radius);
            background: var(--pk-copy-button-background);
            color: var(--pk-copy-button-color);
        }

        pk-button::part(base):hover:not(:disabled) {
            border-color: var(
                --pk-copy-button-hover-border-color,
                var(--pk-copy-button-border-color)
            );
            background: var(--pk-copy-button-hover-background);
            color: var(--pk-copy-button-hover-color, var(--pk-copy-button-color));
        }

        /*
         * In-control trailing action (slot=end on pk-input, etc.): same family as
         * combobox expand/clear and image-browser clear — flex-reserved hit box
         * flush to the field edge, glyph sized via --pk-input-decoration-size.
         */
        :host([slot='end']) {
            display: inline-flex;
            align-self: stretch;
            height: auto;
            /* size=none buttons resolve --pk-btn-icon-size: 1em against this. */
            font-size: var(--pk-input-decoration-size, 0.75rem);
        }

        :host([slot='end']) pk-button {
            display: flex;
            height: 100%;
        }

        :host([slot='end']) pk-button::part(base) {
            box-sizing: border-box;
            width: calc(
                var(--pk-input-decoration-size, 0.75rem) + var(--pk-input-padding-inline, 8px)
            );
            min-width: calc(
                var(--pk-input-decoration-size, 0.75rem) + var(--pk-input-padding-inline, 8px)
            );
            height: 100%;
            min-height: 100%;
            padding: 0;
            border-width: 0;
            border-radius: 0;
            background: transparent;
            color: var(--pk-color-gray-600);
        }

        :host([slot='end']) pk-button::part(base):hover:not(:disabled) {
            color: var(--pk-color-gray-800);
        }
    }
`,bo=C(w.check).replace(`<svg`,`<svg slot="start" part="success-icon"`),xo=C(w.copy).replace(`<svg`,`<svg slot="start" part="copy-icon"`),So=2e3,Co=class extends A{constructor(...e){super(...e),this.hasSlotController=new wa(this,`icon`),this.value=``,this.from=``,this.disabled=!1,this.variant=`transparent`,this.ariaLabel=`Copy`,this.copiedLabel=`Copied`,this.copied=!1,this.resetCopied=()=>{this.copied=!1}}static{this.styles=yo}disconnectedCallback(){window.clearTimeout(this.resetTimer),super.disconnectedCallback()}scheduleReset(){window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(this.resetCopied,So)}async copy(){if(this.disabled)return;let e=to(this.getRootNode(),this.from,this.value);if(e==null||e===``)this.dispatchEvent(new Ea);else try{await eo(e),this.copied=!0,this.scheduleReset(),this.dispatchEvent(new Ta(e))}catch{this.dispatchEvent(new Ea)}}render(){let e=this.getAttribute(`slot`)===`end`;return E`
            <pk-button
                part="button"
                variant=${e?`none`:this.variant}
                size=${e?`none`:`default`}
                ?icon=${e}
                aria-label=${this.copied?this.copiedLabel:this.ariaLabel}
                ?disabled=${this.disabled}
                @click=${this.copy}
            >
                ${this.copied?ho(bo):this.hasSlotController.test(`icon`)?E`<slot name="icon" slot="start"></slot>`:ho(xo)}
            </pk-button>
        `}};j([M()],Co.prototype,`value`,void 0),j([M()],Co.prototype,`from`,void 0),j([M({type:Boolean,reflect:!0})],Co.prototype,`disabled`,void 0),j([M({reflect:!0})],Co.prototype,`variant`,void 0),j([M({attribute:`aria-label`})],Co.prototype,`ariaLabel`,void 0),j([M({attribute:`copied-label`})],Co.prototype,`copiedLabel`,void 0),j([N()],Co.prototype,`copied`,void 0),Co=j([k(`pk-copy-button`)],Co);var wo=class extends Event{constructor(){super(`pk-dismiss`,{bubbles:!0,cancelable:!0,composed:!0})}},To=T`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
            color: var(--pk-alert-color);
            font-family: var(--pk-font-family);
            font-size: var(--_pk-alert-font-size);
            line-height: var(--pk-line-height);
            --pk-alert-accent: var(--pk-color-sky-600);
            --pk-alert-background: var(--pk-color-sky-50);
            --pk-alert-border: var(--pk-color-sky-300);
            --pk-alert-color: var(--pk-color-sky-800);
            --_pk-alert-font-size: var(--pk-font-size-sm);
            --_pk-alert-padding: 0.625rem 0.75rem;
            --_pk-alert-radius: var(--pk-radius-md);
            --_pk-alert-gap: 0.5rem;
            --_pk-alert-icon-size: 1.125rem;
            --_pk-alert-title-size: var(--pk-font-size-base);
            --_pk-alert-dismiss-size: 1.5rem;
            --_pk-alert-dismiss-padding: 0.375rem;
            --_pk-alert-dismiss-margin: -0.125rem -0.1875rem -0.125rem 0;
            --_pk-alert-section-margin-top: 0.625rem;
            --_pk-alert-details-padding-top: 0.5rem;
            --_pk-alert-details-content-margin-top: 0.625rem;
            --_pk-alert-details-pre-padding: 0.625rem;
            --_pk-alert-details-pre-radius: var(--pk-radius-md);
            --_pk-alert-details-pre-font-size: 0.6875rem;
            --_pk-alert-copy-button-size: var(--pk-btn-height-xs);
            --_pk-alert-copy-icon-size: var(--pk-btn-icon-size-xs);
            --_pk-alert-copy-inset: 0.375rem;
            --_pk-alert-copy-radius: var(--pk-radius-md);
            --_pk-alert-copy-status-size: 0.6875rem;
            --_pk-alert-action-height: var(--pk-btn-height-sm);
            --_pk-alert-action-font: var(--pk-btn-font-sm);
            --_pk-alert-action-padding-inline: var(--pk-btn-padding-inline-sm);
            --_pk-alert-action-icon-size: var(--pk-btn-icon-size-sm);
            --_pk-alert-action-icon-gap: var(--pk-btn-icon-gap-sm);
            --_pk-alert-action-caret-size: var(--pk-btn-caret-size-sm);
            --_pk-alert-action-radius: var(--pk-btn-radius-sm);
        }

        :host([hidden]) {
            display: none;
        }

        :host([size='sm']) {
            --_pk-alert-font-size: var(--pk-btn-font-xs);
            --_pk-alert-padding: 0.5rem 0.625rem;
            --_pk-alert-radius: var(--pk-radius-sm);
            --_pk-alert-gap: 0.4375rem;
            --_pk-alert-icon-size: 1rem;
            --_pk-alert-title-size: var(--pk-font-size-sm);
            --_pk-alert-dismiss-size: 1.375rem;
            --_pk-alert-dismiss-padding: 0.3125rem;
            --_pk-alert-dismiss-margin: -0.125rem -0.125rem -0.125rem 0;
            --_pk-alert-section-margin-top: 0.5rem;
            --_pk-alert-details-padding-top: 0.375rem;
            --_pk-alert-details-content-margin-top: 0.5rem;
            --_pk-alert-details-pre-padding: 0.5rem;
            --_pk-alert-details-pre-radius: var(--pk-radius-sm);
            --_pk-alert-details-pre-font-size: 0.6875rem;
            --_pk-alert-copy-button-size: var(--pk-btn-height-xxs);
            --_pk-alert-copy-icon-size: var(--pk-btn-icon-size-xxs);
            --_pk-alert-copy-inset: 0.3125rem;
            --_pk-alert-copy-radius: var(--pk-radius-sm);
            --_pk-alert-copy-status-size: 0.6875rem;
            --_pk-alert-action-height: var(--pk-btn-height-xs);
            --_pk-alert-action-font: var(--pk-btn-font-xs);
            --_pk-alert-action-padding-inline: var(--pk-btn-padding-inline-xs);
            --_pk-alert-action-icon-size: var(--pk-btn-icon-size-xs);
            --_pk-alert-action-icon-gap: var(--pk-btn-icon-gap-xs);
            --_pk-alert-action-caret-size: var(--pk-btn-caret-size-xs);
            --_pk-alert-action-radius: var(--pk-btn-radius-xs);
        }

        :host([size='lg']) {
            --_pk-alert-font-size: var(--pk-font-size-base);
            --_pk-alert-padding: 0.875rem 1rem;
            --_pk-alert-radius: var(--pk-radius-lg);
            --_pk-alert-gap: 0.75rem;
            --_pk-alert-icon-size: 1.375rem;
            --_pk-alert-title-size: 0.9375rem;
            --_pk-alert-dismiss-size: 1.75rem;
            --_pk-alert-dismiss-padding: 0.4375rem;
            --_pk-alert-dismiss-margin: -0.1875rem -0.25rem -0.1875rem 0;
            --_pk-alert-section-margin-top: 0.75rem;
            --_pk-alert-details-padding-top: 0.625rem;
            --_pk-alert-details-content-margin-top: 0.75rem;
            --_pk-alert-details-pre-padding: 0.75rem;
            --_pk-alert-details-pre-radius: var(--pk-radius-lg);
            --_pk-alert-details-pre-font-size: 0.75rem;
            --_pk-alert-copy-button-size: var(--pk-btn-height-sm);
            --_pk-alert-copy-icon-size: var(--pk-btn-icon-size-sm);
            --_pk-alert-copy-inset: 0.5rem;
            --_pk-alert-copy-radius: var(--pk-radius-lg);
            --_pk-alert-copy-status-size: 0.75rem;
            --_pk-alert-action-height: 2.125rem;
            --_pk-alert-action-font: var(--pk-font-size-base);
            --_pk-alert-action-padding-inline: 9px;
            --_pk-alert-action-icon-size: 14px;
            --_pk-alert-action-icon-gap: 6px;
            --_pk-alert-action-caret-size: 12px;
            --_pk-alert-action-radius: var(--pk-radius-lg);
        }

        .alert {
            box-sizing: border-box;
            width: 100%;
            padding: var(--pk-alert-padding, var(--_pk-alert-padding));
            border: 1px solid var(--pk-alert-border);
            border-inline-start: 4px solid var(--pk-alert-accent);
            border-radius: var(--pk-alert-radius, var(--_pk-alert-radius));
            background: var(--pk-alert-background);
        }

        :host([variant='success']) {
            --pk-alert-accent: var(--pk-color-teal-600);
            --pk-alert-background: var(--pk-color-teal-50);
            --pk-alert-border: var(--pk-color-teal-400);
            --pk-alert-color: var(--pk-color-teal-800);
        }

        :host([variant='neutral']) {
            --pk-alert-accent: var(--pk-color-gray-600);
            --pk-alert-background: var(--pk-color-gray-50);
            --pk-alert-border: var(--pk-color-gray-300);
            --pk-alert-color: var(--pk-color-gray-800);
        }

        :host([variant='warning']) {
            --pk-alert-accent: var(--pk-color-amber-600);
            --pk-alert-background: var(--pk-color-amber-50);
            --pk-alert-border: var(--pk-color-amber-300);
            --pk-alert-color: var(--pk-color-amber-800);
        }

        :host([variant='error']) {
            --pk-alert-accent: var(--pk-color-red-600);
            --pk-alert-background: var(--pk-color-red-50);
            --pk-alert-border: var(--pk-color-red-300);
            --pk-alert-color: var(--pk-color-red-800);
        }

        :host([appearance='filled-outlined']) .alert {
            border-inline-start-width: 1px;
            border-inline-start-color: var(--pk-alert-border);
        }

        :host([appearance='filled']) .alert {
            border-color: transparent;
            border-inline-start-width: 1px;
        }

        :host([appearance='outlined']) .alert {
            border-color: var(--pk-alert-accent);
            border-inline-start-width: 1px;
            background: transparent;
        }

        :host([appearance='plain']) .alert {
            border-color: transparent;
            border-inline-start-width: 1px;
            background: transparent;
        }

        /* For tinted surfaces, such as a control panel page: a raised white card with a whisper of the variant
           colour, so the alert keeps its edge where a pale tint would blend in. Only the edge, icon and title
           carry colour. */
        :host([appearance='raised']) {
            --pk-alert-title-color: var(--pk-alert-color);
            --pk-alert-body-color: var(--pk-color-gray-700);
        }

        /* The outline is a real border, not a ring shadow, so the accent edge replaces it on the leading side
           instead of sitting inside it. */
        :host([appearance='raised']) .alert {
            border-color: color-mix(in oklab, var(--pk-color-gray-400) 45%, transparent);
            border-inline-start-color: var(--pk-alert-accent);
            background: color-mix(in srgb, var(--pk-alert-accent) 5%, var(--pk-color-white, #fff));
            background-clip: padding-box;
            box-shadow: var(
                --pk-alert-raised-shadow,
                0 2px 8px -2px color-mix(in oklab, var(--pk-color-gray-900) 12%, transparent)
            );
        }


        .notice {
            display: flex;
            align-items: flex-start;
            gap: var(--_pk-alert-gap);
            min-width: 0;
        }

        .icon {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: var(--_pk-alert-icon-size);
            height: var(--_pk-alert-icon-size);
            margin-top: 0.0625rem;
            color: var(--pk-alert-accent);
        }

        .icon svg,
        .dismiss svg {
            display: block;
            width: 100%;
            height: 100%;
            fill: currentColor;
        }

        .content {
            min-width: 0;
            flex: 1 1 auto;
        }

        .title {
            display: block;
            margin: 0 0 0.125rem;
            color: var(--pk-alert-title-color, var(--pk-alert-accent));
            font-size: var(--pk-alert-title-size, var(--_pk-alert-title-size));
            font-weight: 700;
            line-height: 1.4;
        }

        .body {
            color: var(
                --pk-alert-body-color,
                var(--pk-alert-title-color, var(--pk-alert-accent))
            );
        }

        .body ::slotted(*) {
            /* Host document styles outrank normal shadow rules for slotted elements. */
            margin-block: 0 !important;
        }

        .dismiss {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: var(--_pk-alert-dismiss-size);
            height: var(--_pk-alert-dismiss-size);
            margin: var(--_pk-alert-dismiss-margin);
            padding: var(--_pk-alert-dismiss-padding);
            border: 0;
            border-radius: var(--pk-radius-md);
            background: transparent;
            color: var(--pk-alert-accent);
            cursor: pointer;
        }

        .dismiss:hover {
            background: color-mix(
                in srgb,
                var(--pk-alert-accent) 10%,
                transparent
            );
        }

        .dismiss:focus-visible,
        .copy:focus-visible,
        summary:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        .actions,
        .details {
            margin-inline-start: calc(var(--_pk-alert-icon-size) + var(--_pk-alert-gap));
        }

        :host([hide-icon]) .actions,
        :host([hide-icon]) .details {
            margin-inline-start: 0;
        }

        .actions {
            margin-top: var(--_pk-alert-section-margin-top);
        }

        .actions slot::slotted(pk-button) {
            --pk-btn-height-default: var(--_pk-alert-action-height);
            --pk-btn-font-default: var(--_pk-alert-action-font);
            --pk-btn-padding-inline-default: var(--_pk-alert-action-padding-inline);
            --pk-btn-icon-size-default: var(--_pk-alert-action-icon-size);
            --pk-btn-icon-gap-default: var(--_pk-alert-action-icon-gap);
            --pk-btn-caret-size-default: var(--_pk-alert-action-caret-size);
            --pk-btn-radius-default: var(--_pk-alert-action-radius);
        }

        .details {
            margin-top: var(--_pk-alert-section-margin-top);
            padding-top: var(--_pk-alert-details-padding-top);
            border-top: 1px solid var(--pk-alert-border);
            color: var(--pk-color-gray-800);
        }

        summary {
            width: fit-content;
            border-radius: var(--pk-radius-sm);
            font-weight: 600;
            cursor: pointer;
        }

        .details-content {
            position: relative;
            margin-top: var(--_pk-alert-details-content-margin-top);
        }

        .details-scroll {
            min-width: 0;
        }

        .details-content ::slotted(pre) {
            box-sizing: border-box;
            max-height: var(--pk-alert-details-max-height, 16rem);
            margin: 0;
            padding: var(--_pk-alert-details-pre-padding);
            overflow: auto;
            border: 1px solid var(--pk-color-gray-200);
            border-radius: var(--_pk-alert-details-pre-radius);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-800);
            /* Keep host pre resets from changing diagnostic typography. */
            font:
                var(--_pk-alert-details-pre-font-size)/1.5 ui-monospace,
                SFMono-Regular,
                Consolas,
                'Liberation Mono',
                monospace !important;
            overflow-wrap: anywhere;
            user-select: text;
            white-space: pre-wrap;
        }

        :host([copyable]) .details-content ::slotted(pre) {
            max-height: none;
            padding-inline-end: calc(
                var(--_pk-alert-details-pre-padding) + var(--_pk-alert-copy-button-size) +
                    var(--_pk-alert-copy-inset)
            );
            overflow: visible;
            border: 0;
            border-radius: 0;
            background: transparent;
        }

        :host([copyable]) .details-content {
            overflow: hidden;
            border: 1px solid var(--pk-color-gray-200);
            border-radius: var(--_pk-alert-details-pre-radius);
            background: var(--pk-color-white);
        }

        :host([copyable]) .details-scroll {
            position: relative;
            max-height: var(--pk-alert-details-max-height, 16rem);
            overflow: auto;
        }

        .copy-overlay {
            position: sticky;
            z-index: 1;
            top: 0;
            display: flex;
            justify-content: flex-end;
            height: 0;
            pointer-events: none;
        }

        .copy {
            flex: none;
            margin-block-start: var(--_pk-alert-copy-inset);
            margin-inline-end: var(--_pk-alert-copy-inset);
            pointer-events: auto;
            --pk-btn-height-default: var(--_pk-alert-copy-button-size);
            --pk-btn-icon-size-default: var(--_pk-alert-copy-icon-size);
            --pk-btn-radius-default: var(--_pk-alert-copy-radius);
            --pk-copy-button-background: var(--pk-color-white);
            --pk-copy-button-border-color: transparent;
            --pk-copy-button-hover-border-color: transparent;
            --pk-copy-button-color: var(--pk-color-gray-300);
            --pk-copy-button-hover-color: var(--pk-color-gray-500);
            --pk-copy-button-hover-background: color-mix(
                in srgb,
                var(--pk-color-gray-300) 6%,
                var(--pk-color-white)
            );
        }

        .copy-status {
            display: block;
            margin-top: 0.375rem;
            color: var(--pk-color-red-700);
            font-size: var(--_pk-alert-copy-status-size);
        }

        .copy-status:not([data-error]) {
            position: absolute;
            width: 1px;
            height: 1px;
            margin: -1px;
            padding: 0;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        @media (max-width: 480px) {
            .actions,
            .details {
                margin-inline-start: 0;
            }
        }
    }
`,Eo=3e3,es={neutral:w.circleInfo,info:w.circleInfo,success:w.circleCheck,warning:w.triangleExclamation,error:w.circleExclamation},R=class extends A{constructor(...e){super(...e),this.hasSlotController=new wa(this,`title`,`icon`,`actions`,`details`),this.variant=`info`,this.size=`default`,this.appearance=`accent`,this.heading=``,this.hideIcon=!1,this.dismissible=!1,this.announce=`off`,this.detailsLabel=`Details`,this.detailsOpen=!1,this.copyable=!1,this.copyLabel=`Copy details`,this.copiedLabel=`Details copied.`,this.copyErrorLabel=`Copy failed. Select the details and copy them manually.`,this.dismissLabel=`Dismiss`,this.copyStatus=``,this.copyFailed=!1}static{this.styles=To}disconnectedCallback(){window.clearTimeout(this.copyStatusResetTimer),super.disconnectedCallback()}hasTitle(){return!!this.heading||this.hasSlotController.test(`title`)}hasDetails(){return this.hasSlotController.test(`details`)}get detailsValue(){return(this.detailsSlot?.assignedNodes({flatten:!0})??[]).map(e=>e.textContent??``).join(``).trim()}resetCopyStatusLater(){window.clearTimeout(this.copyStatusResetTimer),this.copyStatusResetTimer=window.setTimeout(()=>{this.copyStatus=``,this.copyFailed=!1},Eo)}showCopySuccess(){this.copyFailed=!1,this.copyStatus=this.copiedLabel,this.resetCopyStatusLater()}showCopyError(){this.copyFailed=!0,this.copyStatus=this.copyErrorLabel,this.resetCopyStatusLater()}handleCopySuccess(){this.showCopySuccess()}handleCopyError(){this.showCopyError(),this.selectDetails()}selectDetails(){let e=this.detailsSlot?.assignedNodes({flatten:!0})??[],t=e[0],n=e[e.length-1];if(!t||!n)return;this.detailsOpen=!0;let r=document.createRange();r.setStartBefore(t),r.setEndAfter(n);let i=window.getSelection();i?.removeAllRanges(),i?.addRange(r)}async copyDetails(){let e=this.detailsValue;if(!e)this.showCopyError(),this.dispatchEvent(new Ea);else if(this.copyButton)this.copyButton.value=e,await this.copyButton.copy();else try{await eo(e),this.showCopySuccess();let t=new Ta(e);this.dispatchEvent(t)}catch{this.showCopyError(),this.selectDetails(),this.dispatchEvent(new Ea)}}dismiss(){this.dispatchEvent(new wo)&&(this.hidden=!0)}show(){this.hidden=!1}handleDetailsToggle(e){this.detailsOpen=e.currentTarget.open}renderIcon(){return this.hideIcon?O:E`<span part="icon" class="icon" aria-hidden="true">${this.hasSlotController.test(`icon`)?E`<slot name="icon"></slot>`:F(C(es[this.variant]??es.info))}</span>`}render(){let e=this.announce===`assertive`?`alert`:this.announce===`polite`?`status`:O,t=this.announce===`off`?O:this.announce,n=this.hasSlotController.test(`actions`),r=this.hasDetails();return E`
            <div
                part="base"
                class="alert"
                role=${e}
                aria-live=${t}
                aria-atomic=${this.announce===`off`?O:`true`}
            >
                <div part="notice" class="notice">
                    ${this.renderIcon()}

                    <div part="content" class="content">
                        ${this.hasTitle()?E`
                                <strong part="title" class="title">
                                    ${this.hasSlotController.test(`title`)?E`<slot name="title"></slot>`:this.heading}
                                </strong>
                            `:O}

                        <div part="body" class="body"><slot></slot></div>
                    </div>

                    ${this.dismissible?E`
                            <button
                                part="dismiss-button"
                                class="dismiss"
                                type="button"
                                aria-label=${this.dismissLabel}
                                @click=${this.dismiss}
                            >
                                ${F(C(w.xmark))}
                            </button>
                        `:O}
                </div>

                ${n?E`<div part="actions" class="actions"><slot name="actions"></slot></div>`:O}

                ${r?E`
                        <details
                            part="details"
                            class="details"
                            ?open=${this.detailsOpen}
                            @toggle=${this.handleDetailsToggle}
                        >
                            <summary part="details-summary">${this.detailsLabel}</summary>
                            <div part="details-content" class="details-content">
                                <div class="details-scroll">
                                    ${this.copyable?E`
                                            <div class="copy-overlay">
                                                <pk-copy-button
                                                    part="copy-button"
                                                    class="copy"
                                                    variant="transparent"
                                                    aria-label=${this.copyLabel}
                                                    .copiedLabel=${this.copiedLabel}
                                                    .value=${this.detailsValue}
                                                    @pk-copy=${this.handleCopySuccess}
                                                    @pk-copy-error=${this.handleCopyError}
                                                ></pk-copy-button>
                                            </div>
                                        `:O}
                                    <slot name="details"></slot>
                                </div>
                            </div>

                            ${this.copyable?E`
                                    <span
                                        part="copy-status"
                                        class="copy-status"
                                        data-error=${this.copyFailed?``:O}
                                        role="status"
                                        aria-live="polite"
                                    >${this.copyStatus}</span>
                                `:O}
                        </details>
                    `:O}
            </div>
        `}};j([M({reflect:!0})],R.prototype,`variant`,void 0),j([M({reflect:!0})],R.prototype,`size`,void 0),j([M({reflect:!0})],R.prototype,`appearance`,void 0),j([M()],R.prototype,`heading`,void 0),j([M({type:Boolean,attribute:`hide-icon`,reflect:!0})],R.prototype,`hideIcon`,void 0),j([M({type:Boolean,reflect:!0})],R.prototype,`dismissible`,void 0),j([M({reflect:!0})],R.prototype,`announce`,void 0),j([M({attribute:`details-label`})],R.prototype,`detailsLabel`,void 0),j([M({type:Boolean,attribute:`details-open`,reflect:!0})],R.prototype,`detailsOpen`,void 0),j([M({type:Boolean,reflect:!0})],R.prototype,`copyable`,void 0),j([M({attribute:`copy-label`})],R.prototype,`copyLabel`,void 0),j([M({attribute:`copied-label`})],R.prototype,`copiedLabel`,void 0),j([M({attribute:`copy-error-label`})],R.prototype,`copyErrorLabel`,void 0),j([M({attribute:`dismiss-label`})],R.prototype,`dismissLabel`,void 0),j([P(`slot[name="details"]`)],R.prototype,`detailsSlot`,void 0),j([P(`pk-copy-button.copy`)],R.prototype,`copyButton`,void 0),j([N()],R.prototype,`copyStatus`,void 0),j([N()],R.prototype,`copyFailed`,void 0),R=j([k(`pk-alert`)],R);var ts=[`aria-labelledby`,`aria-describedby`,`aria-invalid`,`aria-errormessage`,`aria-required`,`aria-label`];function ns(e){return e.hasAttribute(`aria-labelledby`)||e.hasAttribute(`aria-describedby`)||e.hasAttribute(`aria-errormessage`)}function rs(e,t){for(let n of ts){let r=e.getAttribute(n);r===null?t.removeAttribute(n):t.setAttribute(n,r)}}function is({control:e,labelId:t,instructionsId:n,hasLabel:r,hasInstructions:i,required:a=!1,invalid:o=!1}){r&&t?e.setAttribute(`aria-labelledby`,t):e.removeAttribute(`aria-labelledby`),i&&n?e.setAttribute(`aria-describedby`,n):e.removeAttribute(`aria-describedby`),a?e.setAttribute(`aria-required`,`true`):e.removeAttribute(`aria-required`),o?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-errormessage`)}var as=class{constructor(e,t,n){this.host=e,this.getTarget=t,this.onSync=n}connect(){this.sync(),this.observer=new MutationObserver(()=>{this.sync()}),this.observer.observe(this.host,{attributes:!0,attributeFilter:[...ts]})}disconnect(){this.observer?.disconnect(),this.observer=void 0}sync(){if(!ns(this.host)){this.onSync?.();return}let e=this.getTarget();e&&rs(this.host,e)}},os=class extends Event{constructor(){super(`pk-invalid`,{bubbles:!0,cancelable:!1,composed:!0})}};function ss(){return{observedAttributes:[`custom-error`],checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys.push(`customError`)),t}}}var cs=class extends A{static{this.formAssociated=!0}static get validators(){return[ss()]}static get observedAttributes(){let e=new Set(super.observedAttributes??[]);for(let t of this.validators)for(let n of t.observedAttributes??[])e.add(n);return[...e]}constructor(){super(),this.internals=this.attachInternals(),this.assumeInteractionOn=[`input`],this.validators=[],this.name=null,this.disabled=!1,this.required=!1,this.customError=null,this.valueHasChanged=!1,this.hasInteracted=!1,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new os))},this.handleInteraction=e=>{this.emittedEvents.includes(e.type)||this.emittedEvents.push(e.type),this.emittedEvents.length>=this.assumeInteractionOn.length&&(this.hasInteracted=!0,this.updateValidity())},this.addEventListener(`invalid`,this.emitInvalid)}connectedCallback(){super.connectedCallback();for(let e of this.assumeInteractionOn)this.addEventListener(e,this.handleInteraction);this.updateValidity()}disconnectedCallback(){this.hostAriaMirror?.disconnect(),this.hostAriaMirror=void 0;for(let e of this.assumeInteractionOn)this.removeEventListener(e,this.handleInteraction);this.removeEventListener(`invalid`,this.emitInvalid),super.disconnectedCallback()}updated(e){e.has(`customError`)&&this.setCustomValidity(this.customError??``),e.has(`disabled`)&&this.setState(`disabled`,!!this.disabled),(e.has(`value`)||e.has(`checked`)||e.has(`disabled`)||e.has(`required`)||e.has(`name`))&&this.syncFormValue(),this.updateValidity(),super.updated(e),this.syncHostAriaMirror()}firstUpdated(e){super.firstUpdated(e),this.connectHostAriaMirror()}getAriaMirrorTarget(){return this.input??null}syncStandaloneAria(){}connectHostAriaMirror(){this.hostAriaMirror?.disconnect(),this.hostAriaMirror=new as(this,()=>this.getAriaMirrorTarget(),()=>this.syncStandaloneAria()),this.hostAriaMirror.connect()}syncHostAriaMirror(){this.hostAriaMirror?.sync()}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.resetToDefaultValue(),this.syncFormValue(),this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.name&&(this.restoreFormState(e),this.syncFormValue(),this.updateValidity())}set form(e){e?this.setAttribute(`form`,e):this.removeAttribute(`form`)}get form(){return this.internals.form}get labels(){return this.internals.labels}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}getForm(){return this.internals.form}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}resetValidity(){this.setCustomValidity(``),this.internals.setValidity({}),this.syncCustomStates()}setCustomValidity(e){if(!e){this.customError=null,this.internals.setValidity({}),this.syncCustomStates();return}this.customError=e;let t=this.validationTarget;t instanceof HTMLElement?this.internals.setValidity({customError:!0},e,t):this.internals.setValidity({customError:!0},e),this.syncCustomStates()}get validationTarget(){return this.input}get allValidators(){return[...this.constructor.validators??[],...this.validators??[]]}setFormValue(e,t){this.internals.setFormValue(e,t??e)}setValue(e,t){this.setFormValue(e,t??e)}updateValidity(){if(this.disabled||this.hasAttribute(`disabled`)||!this.willValidate){this.internals.setValidity({}),this.syncCustomStates();return}let e=this.allValidators;if(!e.length)return;let t={customError:!!this.customError},n=``,r=this.validationTarget;for(let r of e){let{isValid:e,message:i,invalidKeys:a}=r.checkValidity(this);if(!e){n||=i;for(let e of a)t[e]=!0}}n||=this.validationMessage,r instanceof HTMLElement?this.internals.setValidity(t,n,r):this.internals.setValidity(t,n),this.syncCustomStates()}syncCustomStates(){let e=this.internals.validity.valid;this.setState(`required`,this.required),this.setState(`optional`,!this.required),this.setState(`invalid`,!e),this.setState(`valid`,e),this.setState(`user-invalid`,!e&&this.hasInteracted),this.setState(`user-valid`,e&&this.hasInteracted)}setState(e,t){let n=this.internals.states;n&&(t?n.add(e):n.delete(e))}syncFormValue(){}resetToDefaultValue(){}restoreFormState(e){}};j([M({reflect:!0})],cs.prototype,`name`,void 0),j([M({type:Boolean,reflect:!0})],cs.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],cs.prototype,`required`,void 0),j([M({attribute:`custom-error`,reflect:!0})],cs.prototype,`customError`,void 0),j([M({attribute:!1,state:!0})],cs.prototype,`valueHasChanged`,void 0),j([M({attribute:!1,state:!0})],cs.prototype,`hasInteracted`,void 0);function ls(e={}){let{validationElement:t,validationProperty:n}=e;!t&&typeof document<`u`&&(t=Object.assign(document.createElement(`input`),{required:!0})),n||=`value`;let r={observedAttributes:[`required`],message:t?.validationMessage??`Please fill out this field.`,checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]};if(!e.required)return t;let i=e[n];return i!=null&&i!==!1&&i!==``||(t.isValid=!1,t.message=typeof r.message==`function`?r.message(e):r.message??``,t.invalidKeys.push(`valueMissing`)),t}};return r}function us(){return E`
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" viewBox="0 0 640 640">
            <path
                fill="currentColor"
                d="M557.5 192L534.9 214.6L278.9 470.6C266.4 483.1 246.1 483.1 233.6 470.6L105.6 342.6L83 320L128.3 274.7C129.6 276 172.3 318.7 256.3 402.7L489.7 169.3L512.3 146.7L557.6 192z"
            />
        </svg>
    `}function ds(){return E`
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" viewBox="0 0 640 640">
            <path fill="currentColor" d="M96 352V288H544V352H96z" />
        </svg>
    `}var fs=[T`
    @layer pk-component {
        .control {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            justify-content: center;
            position: relative;
            box-sizing: border-box;
            width: var(--pk-checkbox-size);
            height: var(--pk-checkbox-size);
            border: 1px solid var(--pk-checkbox-border-color, #c0cbd9);
            border-radius: var(--pk-radius-sm);
            background: var(--pk-color-white);
            cursor: pointer;
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        :host([disabled]) .control {
            cursor: not-allowed;
        }

        .input:focus-visible + .control {
            /* The transparent outline remains visible in forced-colors mode. */
            outline: 2px solid transparent;
            outline-offset: 1px;
            border-color: var(--pk-color-sky-600);
            box-shadow: 0 0 0 1px var(--pk-color-sky-600), 0 0 4px 0 hsl(from var(--pk-color-sky-600) h s l / 0.7);
        }

        :host([invalid]) .control,
        .input[aria-invalid='true'] + .control {
            border-color: var(--pk-color-rose-600);
        }

        :host([invalid]) .input:focus-visible + .control,
        .input[aria-invalid='true']:focus-visible + .control {
            border-color: var(--pk-color-rose-600);
            box-shadow: 0 0 0 1px var(--pk-color-rose-600), 0 0 4px 0 hsl(from var(--pk-color-rose-600) h s l / 0.7);
        }

        .indicator {
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--pk-color-gray-900);
        }

        .icon-check,
        .icon-indeterminate {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
        }

        .icon-check svg {
            width: 14px;
            height: 14px;
            transform: translateY(1px) scale(1.2);
        }

        .icon-indeterminate svg {
            width: 12px;
            height: 12px;
        }

        :host([checked]) .icon-check,
        .input:checked + .control .icon-check {
            opacity: 1;
        }

        :host([indeterminate]) .icon-check,
        .input:indeterminate + .control .icon-check {
            opacity: 0;
        }

        :host([indeterminate]) .icon-indeterminate,
        .input:indeterminate + .control .icon-indeterminate {
            opacity: 1;
        }
    }
`,T`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            /* Hit target is the content-sized .root label (Craft checkbox-select), not the host. */
            cursor: default;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        :host([disabled]) {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .root {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            justify-content: flex-start;
            gap: var(--pk-control-label-gap);
            /* Content-sized like Craft's <label> beside the checkbox — not full-row. */
            width: fit-content;
            max-width: 100%;
            margin: 0;
            min-height: 0;
            cursor: pointer;
            user-select: none;
            position: relative;
        }

        :host([disabled]) .root {
            cursor: not-allowed;
        }

        .root--with-hint {
            align-items: flex-start;
        }

        .input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
            opacity: 0;
            appearance: none;
        }

        .text {
            display: flex;
            flex-direction: column;
            gap: 0.125rem;
            min-width: 0;
        }

        .label {
            line-height: max(1rem, var(--pk-checkbox-size));
            /* Match form-control / Craft body labels (gray-700), not gray-900. */
            color: var(--pk-color-gray-700);
            cursor: pointer;
        }

        :host([disabled]) .label {
            cursor: not-allowed;
        }

        :host(.all-option) .label {
            font-weight: 700;
        }

        .hint {
            margin: 0;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-font-size-sm);
            line-height: var(--pk-line-height);
        }

        .hint:empty {
            display: none;
        }
    }
`],ps=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`change`],this.hasSlotController=new wa(this,`hint`),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.invalid=!1,this.checkboxValue=`on`,this.defaultChecked=!1,this.ariaLabel=null,this.hint=``,this.withHint=!1,this.hasDefaultSlotContent=!1}static{this.shadowRootOptions={mode:`open`,delegatesFocus:!0}}static{this.styles=fs}static get validators(){return[...super.validators,ls({validationProperty:`checked`})]}get validationTarget(){return this.input}syncFormValue(){this.setFormValue(this.checked?this.checkboxValue:null,this.checked?`on`:`off`)}resetToDefaultValue(){this.checked=this.defaultChecked,this.indeterminate=!1}restoreFormState(e){this.checked=e===`on`||e===this.checkboxValue}updated(e){this.input&&(e.has(`checkboxValue`)&&this.syncFormValue(),e.has(`indeterminate`)||e.has(`checked`))&&(this.input.indeterminate=this.indeterminate,this.input.checked=this.checked),super.updated(e)}defaultSlotChanged(e){let t=e.target;this.hasDefaultSlotContent=t.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.TEXT_NODE?e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE)}handleChange(e){let t=e.target;this.checked=t.checked,this.indeterminate=!1,this.dispatchEvent(new CustomEvent(`pk-change`,{detail:{checked:this.checked},bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}render(){let e=this.hasDefaultSlotContent,t=!!this.hint||this.hasSlotController.test(`hint`,this.withHint);return E`
            <label
                part="base"
                class=${I({root:!0,"root--with-hint":t})}
            >
                <input
                    part="input"
                    class="input"
                    type="checkbox"
                    .checked=${this.checked}
                    ?disabled=${this.disabled}
                    ?required=${this.required}
                    name=${this.name??O}
                    value=${this.checkboxValue}
                    aria-labelledby=${e?`label`:O}
                    aria-describedby=${t?`hint`:O}
                    aria-label=${e?O:this.ariaLabel??O}
                    aria-invalid=${this.invalid?`true`:O}
                    @change=${this.handleChange}
                />
                <span part="control" class="control">
                    <span part="checked-icon" class="icon-check">${us()}</span>
                    <span part="indeterminate-icon" class="icon-indeterminate">${ds()}</span>
                </span>
                ${e||t?E`
                        <span class="text">
                            ${e?E`
                                    <span part="label" class="label" id="label">
                                        <slot @slotchange=${this.defaultSlotChanged}></slot>
                                    </span>
                                `:E`<slot @slotchange=${this.defaultSlotChanged} hidden></slot>`}
                            ${t?E`
                                    <span part="hint" class="hint" id="hint">
                                        <slot name="hint">${this.hint}</slot>
                                    </span>
                                `:O}
                        </span>
                    `:E`<slot @slotchange=${this.defaultSlotChanged} hidden></slot>`}
            </label>
        `}};j([M({type:Boolean,reflect:!0})],ps.prototype,`checked`,void 0),j([M({type:Boolean,reflect:!0})],ps.prototype,`indeterminate`,void 0),j([M({type:Boolean,reflect:!0})],ps.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],ps.prototype,`invalid`,void 0),j([M()],ps.prototype,`checkboxValue`,void 0),j([M({attribute:`default-checked`,type:Boolean})],ps.prototype,`defaultChecked`,void 0),j([M({attribute:`aria-label`})],ps.prototype,`ariaLabel`,void 0),j([M()],ps.prototype,`hint`,void 0),j([M({type:Boolean,attribute:`with-hint`})],ps.prototype,`withHint`,void 0),j([P(`.input`)],ps.prototype,`input`,void 0),j([N()],ps.prototype,`hasDefaultSlotContent`,void 0),ps=j([k(`pk-checkbox`)],ps);var ms=globalThis.__PK_DISMISSIBLE_STACK__??=[];function hs(){for(let e=ms.length-1;e>=0;--e){let t=ms[e];t instanceof Node&&!t.isConnected&&ms.splice(e,1)}}function gs(e){_s(e),ms.push(e)}function _s(e){for(let t=ms.length-1;t>=0;--t)if(ms[t]===e){ms.splice(t,1);break}}function vs(e){return ys()===e}function ys(){return hs(),ms[ms.length-1]}function bs(e){let t=ms.lastIndexOf(e);return t===-1?[]:ms.slice(t+1)}var xs=class extends Event{constructor(){super(`pk-show`,{bubbles:!0,cancelable:!1,composed:!0})}},Ss=class extends Event{constructor(){super(`pk-after-show`,{bubbles:!0,cancelable:!1,composed:!0})}},Cs=class extends Event{constructor(e=`unknown`){super(`pk-hide`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail={source:e}}},ws=class extends Event{constructor(){super(`pk-after-hide`,{bubbles:!0,cancelable:!1,composed:!0})}};function Ts(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}var Es=new Set,ec=new Set,tc=null,nc=new Set([` `,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`PageUp`,`PageDown`,`Home`,`End`]);function rc(e){if([...Es].every(e=>ec.has(e)))return!0;for(let t of e.composedPath())if(t instanceof HTMLElement&&Es.has(t))return!0;return!1}function ic(e){if(!(e instanceof HTMLElement))return!1;if(e.isContentEditable)return!0;let t=e.tagName;return t===`INPUT`||t===`TEXTAREA`||t===`SELECT`}function ac(){let e=document.body,t=e.style.overflow;e.style.setProperty(`overflow`,`hidden`,`important`);let n=e=>{rc(e)||e.preventDefault()},r=e=>{rc(e)||e.preventDefault()},i=e=>{nc.has(e.key)&&(rc(e)||ic(e.target)||e.preventDefault())};return window.addEventListener(`wheel`,n,{passive:!1,capture:!0}),window.addEventListener(`touchmove`,r,{passive:!1,capture:!0}),window.addEventListener(`keydown`,i,{capture:!0}),()=>{window.removeEventListener(`wheel`,n,{capture:!0}),window.removeEventListener(`touchmove`,r,{capture:!0}),window.removeEventListener(`keydown`,i,{capture:!0}),e.style.removeProperty(`overflow`),t&&(e.style.overflow=t)}}function oc(e){ec.delete(e),Es.has(e)||(Es.add(e),Es.size===1&&(document.documentElement.classList.add(`pk-scroll-lock`),document.documentElement.style.setProperty(`--pk-scroll-lock-size`,`0px`),tc=ac()))}function sc(e){Es.has(e)&&ec.add(e)}function cc(e){Es.delete(e),ec.delete(e),Es.size===0&&(tc?.(),tc=null,document.documentElement.classList.remove(`pk-scroll-lock`),document.documentElement.style.removeProperty(`--pk-scroll-lock-size`),document.documentElement.style.removeProperty(`--pk-scroll-lock-gutter`))}function lc(e,t,n=`vertical`,r=`smooth`){let i=Ts(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,l=t.scrollTop,u=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<l?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>u&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}function uc(e,t,n=500){return new Promise(r=>{let i=new AbortController,{signal:a}=i;if(e.classList.contains(t)){r();return}e.classList.add(t);let o=!1,s=()=>{o||(o=!0,e.classList.remove(t),window.clearTimeout(c),r(),i.abort())};e.addEventListener(`animationend`,s,{once:!0,signal:a}),e.addEventListener(`animationcancel`,s,{once:!0,signal:a});let c=window.setTimeout(s,n);requestAnimationFrame(()=>{!o&&e.getAnimations().length===0&&s()})})}var dc=`.modal-shade, .modal`,fc=e=>{let t=getComputedStyle(e);return t.display!==`none`&&t.visibility!==`hidden`&&Number.parseFloat(t.opacity||`1`)>0},pc=e=>Array.from(e.querySelectorAll(dc)).filter(e=>e instanceof HTMLElement&&!e.closest(`pk-dialog`)&&fc(e));function mc(e,t={}){let n=t.getDocument?.()??document,r=t.root??n.body,i=new Set(t.ignoreExisting?pc(n):[]),a=()=>pc(n).some(e=>!i.has(e)),o=a(),s=()=>{let t=a();t!==o&&(o=t,e(t))},c=new MutationObserver(()=>{s()});c.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`class`,`style`,`hidden`]});let l=window.setInterval(s,250);return{disconnect:()=>{c.disconnect(),window.clearInterval(l)}}}var hc=()=>{let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement?e:null},gc=e=>e.isContentEditable?`${e.querySelectorAll(`*`).length}:${e.textContent}`:String(e.value??``),_c=e=>{if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let{selectionStart:t,selectionEnd:n,selectionDirection:r}=e;return t===null?null:()=>e.setSelectionRange(t,n,r??void 0)}let t=document.getSelection();if(!e.isContentEditable||!t?.anchorNode||!t.focusNode)return null;let{anchorNode:n,anchorOffset:r,focusNode:i,focusOffset:a}=t;return()=>{e.contains(n)&&e.contains(i)&&document.getSelection()?.setBaseAndExtent(n,r,i,a)}},vc=e=>{let t=gc(e),n=_c(e),r=()=>gc(e)===t;return{control:e,isCurrent:r,restore:()=>!e.isConnected||e===document.body||(e.focus({preventScroll:!0}),hc()!==e)?!1:(r()&&n?.(),!0)}},yc=T`
    @layer pk-component {
        :host {
            /* Not display:contents — that flattens the trigger slot into flex parents
               (e.g. playground cards) and stretches pk-button full width, same class of
               bug as the dropdown host. Dialog host is display none/block, not contents. */
            display: inline-block;
            width: fit-content;
            max-width: 100%;
            align-self: flex-start;
            flex: none;
            vertical-align: middle;
        }

        /*
         * Controlled dialogs (no slot="trigger") — panel is top-layer / fixed while
         * yielding. An inline-block host still sizes to the open <dialog> box in some
         * engines and expands parents (Formie nested field cards grow a blank gap).
         *
         * Zero box ≠ gone from the tree: Tailwind space-y-* uses :not(:last-child) on
         * DOM siblings, so an in-tree host still steals last-child and margins the
         * previous sibling. Prefer flex/grid gap-* (skips out-of-flow children), or
         * mount overlays outside the spaced stack. True light-DOM portal would also fix it.
         */
        :host(:not([data-has-trigger])) {
            position: absolute;
            width: 0;
            height: 0;
            max-width: none;
            margin: 0;
            padding: 0;
            overflow: visible;
            vertical-align: unset;
        }

        .dialog {
            display: flex;
            flex-direction: column;
            width: min(100%, var(--pk-dialog-width, var(--pk-dialog-max-width, 32rem)));
            min-width: var(--pk-dialog-min-width, 0);
            /* Keep UA :modal inset (0) — that + margin:auto centers the panel. Do not
             * unset inset; it breaks centering (field edit landed top-left). */
            height: var(--pk-dialog-height, fit-content);
            min-height: var(--pk-dialog-min-height, 0);
            max-height: var(--pk-dialog-max-height, calc(100vh - 2rem));
            margin: auto;
            padding: 0;
            /* v1 DialogContent: no CSS border — edge is the 1px ring inside --pk-shadow-modal. */
            border: 0;
            border-radius: var(--pk-radius-lg);
            background: var(--pk-color-white);
            box-shadow: var(--pk-shadow-modal);
            color: var(--pk-color-gray-900);
            overflow: hidden;
            opacity: 1;
            transform: scale(1);
        }

        .dialog:focus,
        .dialog:focus-visible {
            outline: none;
        }

        .dialog:not([open]) {
            display: none;
        }

        .dialog--wide {
            --pk-dialog-max-width: 42rem;
        }

        /* motion only via animateWithClass — never auto-animate on [open] alone. */
        .dialog.show {
            animation: pk-dialog-in 0.15s ease;
        }

        .dialog.hide {
            animation: pk-dialog-out 0.15s ease forwards;
        }

        .dialog.pulse {
            animation: pk-dialog-pulse 0.25s ease;
        }

        @keyframes pk-dialog-in {
            from {
                opacity: 0;
                transform: scale(0.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes pk-dialog-out {
            from {
                opacity: 1;
                transform: scale(1);
            }

            to {
                opacity: 0;
                transform: scale(0.95);
            }
        }

        @keyframes pk-dialog-pulse {
            0%, 100% {
                transform: scale(1);
            }

            50% {
                transform: scale(0.98);
            }
        }

        .dialog.show::backdrop {
            animation: pk-dialog-backdrop-in 0.15s ease;
        }

        .dialog.hide::backdrop {
            animation: pk-dialog-backdrop-in 0.15s ease reverse;
        }

        .dialog::backdrop {
            background: hsl(from var(--pk-color-gray-900) h s l / 0.2);
            opacity: 1;
        }

        @keyframes pk-dialog-backdrop-in {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        .header {
            position: relative;
            display: flex;
            flex-shrink: 0;
            flex-direction: column;
            gap: 0.2rem;
            padding: 1rem;
            border-bottom: 1px solid var(--pk-color-gray-150);
            border-radius: var(--pk-radius-lg) var(--pk-radius-lg) 0 0;
            background: #f3f7fb;
            text-align: left;
        }

        .title {
            margin: 0;
            padding-inline-end: 2rem;
            font-size: 0.9375rem;
            font-weight: 600;
            line-height: 1.2;
            color: var(--pk-color-gray-900);
        }

        .description {
            margin: 0;
            padding-inline-end: 2rem;
            font-size: 0.75rem;
            font-weight: 400;
            line-height: 1.4;
            color: var(--pk-color-gray-500);
        }

        .close {
            --pk-dialog-close-focus-padding: 0.25rem;
            position: absolute;
            top: calc(1rem - var(--pk-dialog-close-focus-padding));
            right: calc(1rem - var(--pk-dialog-close-focus-padding));
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: calc(1.125rem + 2 * var(--pk-dialog-close-focus-padding));
            height: calc(1.125rem + 2 * var(--pk-dialog-close-focus-padding));
            margin: 0;
            padding: var(--pk-dialog-close-focus-padding);
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-600);
            cursor: pointer;
            line-height: 0;
            opacity: 0.7;
            transition: opacity 0.12s ease;
            box-sizing: border-box;
        }

        .close-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            line-height: 0;
        }

        .close-icon svg {
            display: block;
            width: 1.125rem;
            height: 1.125rem;
        }

        .close:hover {
            opacity: 1;
            background: transparent;
        }

        .close:focus-visible {
            opacity: 1;
            box-shadow: 0 0 0 2px var(--pk-color-gray-600);
        }

        .body {
            flex: 1 1 auto;
            min-height: 0;
            overflow: auto;
            padding: 0;
            /* v1 DialogContent inherited CP text defaults (14px / gray-700) — do not
             * downshift body copy to sm/gray-600 or slotted content reads smaller than v1. */
            font-size: var(--pk-font-size-base);
            line-height: 1.5;
            color: var(--pk-color-gray-700);
        }

        .body--padded {
            padding: 1rem;
        }

        .footer {
            display: flex;
            flex-shrink: 0;
            flex-direction: row;
            justify-content: flex-end;
            gap: 0.5rem;
            padding: 0.625rem 1rem;
            border-top: 1px solid var(--pk-color-gray-150);
            border-radius: 0 0 var(--pk-radius-lg) var(--pk-radius-lg);
            background: #e4edf6;
        }
    }
`,bc,xc=C(w.xmark),Sc=(e,t)=>{let n=t;for(;n;){if(n===e)return!0;n=n.parentNode??(n instanceof ShadowRoot?n.host:null)}return!1},Cc=e=>e instanceof HTMLElement&&e.localName===`pk-dropdown-menu`,wc=e=>{let t=e;for(;t;){if(Cc(t))return t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null)}let n=ys();return Cc(n)?n:null},Tc=()=>{let e=hc(),t=wc(e)?.getTrigger();return t&&!(e&&Sc(t,e))?t:e},Ec=class extends A{static{bc=this}constructor(...e){super(...e),this.open=!1,this.label=``,this.description=``,this.disablePointerDismissal=!1,this.withoutHeader=!1,this.withoutBodyPadding=!1,this.disableScrollLock=!1,this.size=`default`,this.triggerElement=null,this.previouslyFocused=[],this.yieldingToHostModal=!1,this.yieldedFocus=null,this.hostModalObserver=null,this.yieldBox=null,this.pressBelowOverlay=null,this.handleWindowPointerDown=e=>{this.pressBelowOverlay=vs(this)?null:e},this.handleDocumentKeyDown=e=>{this.yieldingToHostModal||e.isComposing||e.keyCode===229||e.key===`Escape`&&this.open&&vs(this)&&!this.isInOpenMenu(e)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(`escape`))},this.onHostModalPresenceChange=e=>{e?this.yieldToHostModal():this.restoreFromHostModal()},this.showing=!1,this.isClosing=!1,this.transitionId=0,this.handleDialogCancel=e=>{e.preventDefault(),!this.dialogElement.classList.contains(`hide`)&&vs(this)&&this.requestClose(`escape`)},this.handleDialogClick=e=>{e.composedPath().some(e=>e instanceof Element&&e.matches(`[data-dialog="close"], [data-dialog-close]`))&&(e.stopPropagation(),this.requestClose(`close-button`))},this.handleDialogPointerDown=async e=>{e.target===this.dialogElement&&e!==this.pressBelowOverlay&&vs(this)&&(this.disablePointerDismissal?await uc(this.dialogElement,`pulse`):this.requestClose(`pointer-dismiss`))},this.onTriggerClick=e=>{e.preventDefault(),this.open=!0},this.onFooterSlotChange=()=>{this.requestUpdate()}}static{this.styles=yc}hasCustomHeaderSlot(){return this.querySelector(`:scope > [slot="header"]`)!==null}isInOpenMenu(e){let t=e.composedPath();return t.slice(0,Math.max(t.indexOf(this),0)).some(e=>Cc(e)&&e.open)}applyYieldPosition(e){let t=this.dialogElement;t.style.position=`fixed`,t.style.top=`${e.top}px`,t.style.left=`${e.left}px`,t.style.width=`${e.width}px`,t.style.height=`${e.height}px`,t.style.margin=`0`,t.style.maxHeight=`none`,t.style.zIndex=`99`,t.toggleAttribute(`data-yielding`,!0)}clearYieldPosition(){let e=this.dialogElement;e&&(e.style.position=``,e.style.top=``,e.style.left=``,e.style.width=``,e.style.height=``,e.style.margin=``,e.style.maxHeight=``,e.style.zIndex=``,e.removeAttribute(`data-yielding`),this.yieldBox=null)}yieldToHostModal(){if(this.yieldingToHostModal||!this.open||!this.dialogElement?.open)return;let e=this.dialogElement.getBoundingClientRect();this.yieldBox={top:e.top,left:e.left,width:e.width,height:e.height},this.yieldingToHostModal=!0;let t=hc(),n=t&&vc(t);try{this.dialogElement.close(),this.dialogElement.show(),this.applyYieldPosition(this.yieldBox),sc(this),this.keepFocus(n),this.rememberYieldedFocus(n)}catch{this.yieldingToHostModal=!1,this.clearYieldPosition()}}keepFocus(...e){e.some(e=>e?.restore())||this.dialogElement.focus({preventScroll:!0})}rememberYieldedFocus(e){this.yieldedFocus=e&&Sc(this,e.control)?e:null,this.yieldedFocus?.control.addEventListener(`blur`,()=>{e&&this.yieldedFocus===e&&(this.yieldedFocus=vc(e.control))},{once:!0})}returningFocus(){let e=hc(),t=this.yieldedFocus;return!e||e===this.dialogElement||!Sc(this,e)||t?.control===e&&t.isCurrent()?t:vc(e)}restoreFromHostModal(){if(!this.yieldingToHostModal||(this.yieldingToHostModal=!1,this.clearYieldPosition(),!this.open||!this.dialogElement))return;this.disableScrollLock||oc(this);let e=bs(this).filter(e=>e instanceof bc),t=e.length?hc():null,n=this.returningFocus(),r=this.yieldedFocus;this.yieldedFocus=null,e.filter(e=>e.yieldingToHostModal).forEach(e=>{e.yieldedFocus=e.returningFocus()});try{this.dialogElement.open&&this.dialogElement.close(),this.dialogElement.showModal()}catch{}e.forEach(e=>e.reenterTopLayer()),t?.isConnected&&e.some(e=>Sc(e,t))?t.focus({preventScroll:!0}):this.keepFocus(n,r)}reenterTopLayer(){if(this.open&&!this.isClosing&&!this.yieldingToHostModal&&this.dialogElement?.matches(`:modal`))try{this.dialogElement.close(),this.dialogElement.showModal()}catch{}}firstUpdated(){this.open&&this.show()}disconnectedCallback(){this.transitionId++,this.showing=!1,this.isClosing=!1,this.disableScrollLock||cc(this),this.removeOpenListeners(),super.disconnectedCallback()}updated(e){super.updated(e),e.has(`open`)&&this.hasUpdated&&this.handleOpenChange()}handleOpenChange(){this.open&&(!this.dialogElement.open||this.isClosing)?this.show():!this.open&&this.dialogElement.open&&!this.isClosing&&this.requestClose(`api`)}async show(e=`api`){if(this.showing||this.dialogElement?.open&&!this.isClosing)return;let t=++this.transitionId;this.isClosing=!1,this.showing=!0,this.dialogElement.classList.remove(`hide`);try{let e=new xs;if(!this.dispatchEvent(e)){this.open=!1;return}if(this.dialogElement.open||(this.previouslyFocused=[Tc(),document.activeElement]),this.addOpenListeners(),this.open=!0,this.dialogElement.open||this.dialogElement.showModal(),this.disableScrollLock||oc(this),requestAnimationFrame(()=>{if(t!==this.transitionId||!this.isConnected)return;let e=this.querySelector(`[autofocus]`);e?(e.shadowRoot?.querySelector(`input, textarea, select, button`)??e).focus({preventScroll:!0}):this.dialogElement.focus({preventScroll:!0})}),await uc(this.dialogElement,`show`),t!==this.transitionId||!this.isConnected)return;this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0})),this.dispatchEvent(new Ss)}finally{t===this.transitionId&&(this.showing=!1)}}async hide(e=`unknown`){await this.requestClose(e)}closeDialog(){this.requestClose(`close-button`)}async requestClose(e=`unknown`){if(this.isClosing||!this.dialogElement?.open)return;let t=new Cs(typeof e==`string`?e:`close-button`);if(!this.dispatchEvent(t)){this.open=!0,await uc(this.dialogElement,`pulse`);return}let n=++this.transitionId;if(this.isClosing=!0,this.showing=!1,this.open=!1,this.dialogElement.classList.remove(`show`),this.removeOpenListeners(),await uc(this.dialogElement,`hide`),n!==this.transitionId||!this.isConnected)return;this.isClosing=!1,this.dialogElement.close(),this.disableScrollLock||cc(this);let r=this.previouslyFocused;this.previouslyFocused=[],window.setTimeout(()=>{n===this.transitionId&&!this.open&&r.some(e=>(e?.focus({preventScroll:!0}),e?.matches(`:focus-within`)))},0),this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0}))}forceOverlayReset(){if(this.transitionId++,this.showing=!1,this.isClosing=!1,this.open=!1,this.yieldingToHostModal=!1,this.clearYieldPosition(),this.removeOpenListeners(),this.dialogElement?.open)try{this.dialogElement.close()}catch{}this.dialogElement?.classList.remove(`hide`,`show`,`pulse`),this.disableScrollLock||cc(this)}addOpenListeners(){document.addEventListener(`keydown`,this.handleDocumentKeyDown),window.addEventListener(`pointerdown`,this.handleWindowPointerDown,!0),gs(this),this.hostModalObserver?.disconnect(),this.hostModalObserver=mc(this.onHostModalPresenceChange,{ignoreExisting:!0})}removeOpenListeners(){document.removeEventListener(`keydown`,this.handleDocumentKeyDown),window.removeEventListener(`pointerdown`,this.handleWindowPointerDown,!0),this.pressBelowOverlay=null,_s(this),this.hostModalObserver?.disconnect(),this.hostModalObserver=null,this.yieldingToHostModal=!1,this.yieldedFocus=null,this.clearYieldPosition()}syncHasTriggerAttribute(){this.toggleAttribute(`data-has-trigger`,!!this.triggerElement)}onTriggerSlotChange(e){let[t]=e.target.assignedElements({flatten:!0});this.triggerElement&&this.triggerElement.removeEventListener(`click`,this.onTriggerClick),this.triggerElement=t??null,this.syncHasTriggerAttribute(),this.triggerElement&&this.triggerElement.addEventListener(`click`,this.onTriggerClick)}render(){let e=!this.hasCustomHeaderSlot()&&!this.withoutHeader&&!!this.label,t=e&&!this.withoutBodyPadding,n=this.querySelector(`:scope > [slot="footer"]`)!==null;return E`
            <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
            <dialog
                part="panel"
                aria-label=${this.label||O}
                class=${I({dialog:!0,open:this.open,"dialog--wide":this.size===`wide`})}
                tabindex="-1"
                @cancel=${this.handleDialogCancel}
                @click=${this.handleDialogClick}
                @pointerdown=${this.handleDialogPointerDown}
            >
                <slot name="header">
                    ${e?E`
                            <header part="header" class="header">
                                <h2 part="title" class="title">
                                    <slot name="label">${this.label}</slot>
                                </h2>
                                ${this.description?E`
                                        <p part="description" class="description">
                                            <slot name="description">${this.description}</slot>
                                        </p>
                                    `:E`<slot name="description" hidden></slot>`}
                                <button type="button" class="close" data-dialog="close" aria-label="Close">
                                    <span class="close-icon" aria-hidden="true">${F(xc)}</span>
                                </button>
                            </header>
                        `:O}
                </slot>
                <div
                    part="body"
                    class=${I({body:!0,"body--padded":t})}
                >
                    <slot></slot>
                </div>
                ${n?E`
                        <footer part="footer" class="footer">
                            <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
                        </footer>
                    `:E`<slot name="footer" @slotchange=${this.onFooterSlotChange} hidden></slot>`}
            </dialog>
        `}};j([M({type:Boolean,reflect:!0})],Ec.prototype,`open`,void 0),j([M()],Ec.prototype,`label`,void 0),j([M()],Ec.prototype,`description`,void 0),j([M({attribute:`disable-pointer-dismissal`,type:Boolean,reflect:!0})],Ec.prototype,`disablePointerDismissal`,void 0),j([M({attribute:`without-header`,type:Boolean,reflect:!0})],Ec.prototype,`withoutHeader`,void 0),j([M({attribute:`without-body-padding`,type:Boolean,reflect:!0})],Ec.prototype,`withoutBodyPadding`,void 0),j([M({attribute:`disable-scroll-lock`,type:Boolean,reflect:!0})],Ec.prototype,`disableScrollLock`,void 0),j([M({reflect:!0})],Ec.prototype,`size`,void 0),j([P(`dialog`)],Ec.prototype,`dialogElement`,void 0),j([N()],Ec.prototype,`triggerElement`,void 0),Ec=bc=j([k(`pk-dialog`)],Ec);var el=T`
    @layer pk-component {
        .form-control {
            display: flex;
            flex-direction: column;
            gap: 0.375rem;
            width: 100%;
        }

        .form-control__header {
            display: flex;
            flex-direction: column;
            gap: 0.125rem;
            min-width: 0;
        }

        .form-control__label {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            margin: 0;
            color: var(--pk-color-gray-700);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            font-weight: 700;
            line-height: var(--pk-line-height);
        }

        .form-control__instructions,
        .form-control__hint {
            margin: 0;
            color: var(--pk-color-gray-500);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .form-control__instructions:empty,
        .form-control__hint:empty {
            display: none;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .form-control__input {
            display: flex;
            align-items: stretch;
            position: relative;
            width: 100%;
        }

        .form-control__start,
        .form-control__end {
            display: inline-flex;
            align-items: center;
            flex-shrink: 0;
        }

        .form-control__start {
            margin-inline-end: 6px;
        }

        .form-control__end {
            margin-inline-start: 6px;
        }

        .icon-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin: 0;
            padding: 0;
            border: 0;
            background: transparent;
            color: var(--pk-color-gray-500);
            cursor: pointer;
            line-height: 0;
        }

        .icon-button:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
            border-radius: var(--pk-radius-sm);
        }

        .icon-button:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }
    }
`;function tl(){return{checkValidity(e){let t=e.input,n={message:``,isValid:!0,invalidKeys:[]};if(!t)return n;let r=!0;if(`checkValidity`in t&&typeof t.checkValidity==`function`&&(r=t.checkValidity()),r)return n;if(n.isValid=!1,`validationMessage`in t&&typeof t.validationMessage==`string`&&(n.message=t.validationMessage),!(`validity`in t)||!t.validity)return n.invalidKeys.push(`customError`),n;for(let e of Object.keys(t.validity)){if(e===`valid`)continue;let r=e;t.validity[r]&&n.invalidKeys.push(r)}return n}}}function*nl(e=document.activeElement){e!=null&&(yield e,`shadowRoot`in e&&e.shadowRoot&&e.shadowRoot.mode!==`closed`&&(yield*nl(e.shadowRoot.activeElement)))}var rl=0;function il(e=`pk`){return rl+=1,`${e}-${rl}`}var al=class{constructor(e=`polite`){this.element=document.createElement(`div`),this.element.setAttribute(`aria-live`,e),this.element.setAttribute(`aria-atomic`,`true`),this.element.className=`pk-visually-hidden`,this.element.style.cssText=`position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;`,document.body.append(this.element)}announce(e){this.element.textContent=``,requestAnimationFrame(()=>{this.element.textContent=e})}destroy(){this.element.remove()}},ol=class extends Event{constructor(){super(`pk-clear`,{bubbles:!0,cancelable:!1,composed:!0})}};function sl(e,t){return t||(e.getAttribute(`hint`)??``)}function cl(e,t,n=!1){return!!t||e(`instructions`,n)||e(`hint`)}var ll=e=>e??O,{I:ul}=pa,dl=e=>e,fl=e=>e===null||typeof e!=`object`&&typeof e!=`function`,pl=e=>e.strings===void 0,ml=()=>document.createComment(``),hl=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new ul(r.insertBefore(ml(),i),r.insertBefore(ml(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=dl(e).nextSibling;dl(r).insertBefore(e,i),e=t}}}return n},gl=(e,t,n=e)=>(e._$AI(t,n),e),_l={},vl=(e,t=_l)=>e._$AH=t,yl=e=>e._$AH,bl=e=>{e._$AR(),e._$AA.remove()},xl=fo(class extends po{constructor(e){if(super(e),e.type!==uo.PROPERTY&&e.type!==uo.ATTRIBUTE&&e.type!==uo.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!pl(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===D||t===O)return t;let n=e.element,r=e.name;if(e.type===uo.PROPERTY){if(t===n[r])return D}else if(e.type===uo.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return D}else if(e.type===uo.ATTRIBUTE&&n.getAttribute(r)===t+``)return D;return vl(e),t}}),Sl=new Set([`button`,`submit`,`reset`,`checkbox`,`radio`,`file`,`image`,`hidden`]),Cl=(e,t)=>{if(e.key!==`Enter`||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return!1;let n=(t||`text`).toLowerCase();return!Sl.has(n)},wl=e=>{let t=e.closest?.(`pk-dialog`);if(t){let e=t.querySelector(`form`);if(e)return e}let n=e.form;return n&&n.id===`main-form`?e.closest?.(`form`)===n?null:e.closest(`form`):n},Tl=(e,t,n)=>{if(e.disabled||e.readonly||!Cl(t,n))return!1;let r=wl(e);return!r||r.dispatchEvent(new CustomEvent(`pk-implicit-submit`,{bubbles:!1,cancelable:!0}))?!1:(t.preventDefault(),t.stopPropagation(),!0)},El=T`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
            font-family: var(--pk-font-family);
            font-size: var(--pk-control-font-default);
            line-height: var(--pk-line-height);
            /*
             * Control chrome tokens — inherit into light-DOM in-control actions
             * (e.g. pk-copy-button[slot=end]) the same way combobox/image-browser
             * size their trailing clear/expand hit targets.
             */
            --pk-input-padding-block: calc((var(--pk-control-height-default) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 8px;
            --pk-input-control-gap: 6px;
            --pk-input-decoration-size: 0.75rem;
        }

        :host([data-pk-group-orientation]) {
            display: flex;
            flex-direction: column;
            width: auto;
            flex: 0 1 auto;
            align-self: stretch;
        }

        :host([data-pk-group-orientation]) .form-control {
            gap: 0;
            height: 100%;
        }

        :host([data-pk-group-orientation]) .form-control__input {
            min-height: var(--pk-btn-height-default);
            height: 100%;
        }

        :host([data-pk-group-orientation]) .form-control__start,
        :host([data-pk-group-orientation]) .form-control__end {
            display: none;
        }

        :host([data-pk-group-orientation]) .form-control__input {
            width: 100%;
        }

        :host([data-pk-group-orientation]) .input {
            width: 100%;
        }

        :host([data-pk-group-orientation]) .input {
            min-height: var(--pk-btn-height-default);
            height: 100%;
        }

        :host([data-pk-group-orientation='vertical']) {
            width: 100%;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join]) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join]) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider]) .form-control__input {
            border-left-width: 1px;
            border-left-style: solid;
            border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
            box-shadow: none;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input {
            border-top-width: 1px;
            border-top-style: solid;
            border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
            box-shadow: none;
        }

        :host([data-pk-group-divider]) .form-control__input:focus-within,
        :host([data-pk-group-divider][data-state='focus-visible']) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input:focus-within,
        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-state='focus-visible']) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        /* Chrome lives on the flex shell (part=base) so slot=start/end adornments sit
         * inside the border — same visual contract as pk-input-group / v1 InputGroup.
         * Height is content-sized (v1): padding-block + --pk-input-control-line-height + border.
         * Trailing actions (clear, pk-copy-button[slot=end]) stay in flex flow so long
         * values never paint under the button — mirror combobox / image-browser.
         */
        .form-control__input {
            align-items: center;
            gap: var(--pk-input-control-gap);
            padding-inline: var(--pk-input-padding-inline);
            border: var(--pk-input-border);
            border-radius: var(--pk-input-border-radius, var(--pk-radius-sm));
            background: var(--pk-input-bg);
            background-clip: padding-box;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        .form-control__start,
        .form-control__end {
            margin: 0;
            color: var(--pk-color-gray-400);
            line-height: 0;
            align-self: stretch;
            align-items: center;
        }

        /* Decorative glyphs only — interactive in-control actions opt out below. */
        .form-control__start ::slotted(*),
        .form-control__end ::slotted(*) {
            display: block;
            max-width: 1.25rem;
            max-height: 1.25rem;
        }

        /* Copy (and similar) inside the field: flex-reserved space, not absolute overlay. */
        .form-control__end.has-action {
            align-items: stretch;
        }

        .form-control__end ::slotted(pk-copy-button) {
            display: inline-flex;
            align-self: stretch;
            align-items: stretch;
            max-width: none;
            max-height: none;
            /*
             * Pull into trailing padding like combobox expand/clear, but leave a
             * small inset so the glyph is not tight against the field border.
             */
            margin-inline-end: calc(-1 * var(--pk-input-padding-inline) + 4px);
            margin-block: calc(-1 * var(--pk-input-padding-block));
        }

        .input {
            display: block;
            width: 100%;
            margin: 0;
            /* v1 Input default: py-1.5 + text-sm (14px / 1.25rem lh) → 34px with border. */
            padding-block: var(--pk-input-padding-block);
            padding-inline: 0;
            border: 0;
            border-radius: 0;
            background: transparent;
            /* Craft CP body / field value text. */
            color: var(--pk-color-gray-700);
            font: inherit;
            line-height: var(--pk-input-control-line-height, 1.25rem);
            appearance: none;
            box-sizing: border-box;
            outline: none;
        }

        .form-control__input .input {
            flex: 1 1 auto;
            min-width: 0;
        }

        /* The focus outline is drawn inside the input, so make room for it beside the text without moving the text. */
        @media (forced-colors: active) {
            .input:focus-visible {
                margin-inline: -4px;
                padding-inline: 4px;
            }
        }

        /* Keep the browser from adding a second clear control. */
        .input[data-custom-clear]::-webkit-search-cancel-button {
            -webkit-appearance: none;
            display: none;
        }

        .input::placeholder {
            color: var(--pk-input-placeholder-color, var(--pk-color-gray-400));
        }

        /*
         * Craft text:focus-visible only sets box-shadow (--focus-ring); resting border stays.
         * Do not also set border-color — --pk-input-focus-shadow already includes 0 0 0 1px,
         * so border-color + that ring reads as a double focus treatment.
         */
        :host(:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        .form-control__input:has(.input:disabled) {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .input:disabled {
            cursor: not-allowed;
        }

        :host([invalid]) .form-control__input,
        :host(:state(user-invalid)) .form-control__input {
            border-color: var(--pk-color-rose-600);
        }

        /* Invalid + focus: rose ring (same token as select/combobox), not sky over rose border. */
        :host([invalid]) .form-control__input:focus-within,
        :host([invalid][data-state='focus-visible']) .form-control__input,
        :host(:state(user-invalid)) .form-control__input:focus-within {
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        :host([size='xxs']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xxs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 6px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.625rem;
        }

        :host([size='xs']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 6px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.625rem;
        }

        :host([size='xxs']) .input {
            font-size: var(--pk-control-font-xxs);
        }

        :host([size='xs']) .input {
            font-size: var(--pk-control-font-xs);
        }

        :host([size='sm']) {
            --pk-input-padding-block: calc((var(--pk-control-height-sm) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 8px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.6875rem;
        }

        :host([size='sm']) .input {
            font-size: var(--pk-control-font-sm);
        }

        :host([size='lg']) {
            --pk-input-padding-block: calc((var(--pk-control-height-lg) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 12px;
            --pk-input-control-gap: 8px;
            --pk-input-decoration-size: 0.875rem;
        }

        :host([size='lg']) .input {
            font-size: var(--pk-control-font-lg);
        }

        :host([size='xl']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xl) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 16px;
            --pk-input-control-gap: 8px;
            --pk-input-decoration-size: 1rem;
        }

        :host([size='xl']) .input {
            font-size: var(--pk-control-font-xl);
        }

        /* Optical font sizing must not change the control height. */
        :host([mono]) .input {
            font-family: var(--pk-input-mono-font-family);
            font-size: calc(var(--pk-control-font-default) * 0.9);
            line-height: var(--pk-input-control-line-height, 1.25rem);
        }

        :host([mono][size='xxs']) .input {
            font-size: calc(var(--pk-control-font-xxs) * 0.9);
        }

        :host([mono][size='xs']) .input {
            font-size: calc(var(--pk-control-font-xs) * 0.9);
        }

        :host([mono][size='sm']) .input {
            font-size: calc(var(--pk-control-font-sm) * 0.9);
        }

        :host([mono][size='lg']) .input {
            font-size: calc(var(--pk-control-font-lg) * 0.9);
        }

        :host([mono][size='xl']) .input {
            font-size: calc(var(--pk-control-font-xl) * 0.9);
        }

        /* Editable-table cells (v1): flush into the row — no chrome border/radius.
         * Prefer reflected fit-cell (Lit property); data-editable-table-input is a legacy alias.
         * Fill host → form-control → input so the control spans the full td.
         */
        :host([fit-cell]),
        :host([data-editable-table-input]) {
            display: block;
            height: 100%;
            min-height: 100%;
            box-sizing: border-box;
        }

        :host([fit-cell]) .form-control,
        :host([data-editable-table-input]) .form-control {
            height: 100%;
            min-height: 100%;
            gap: 0;
        }

        :host([fit-cell]) .form-control__input,
        :host([data-editable-table-input]) .form-control__input {
            height: 100%;
            min-height: 100%;
            flex: 1 1 auto;
            padding-inline: 0;
            border: none;
            border-radius: 0;
            background: transparent;
            box-shadow: none;
        }

        :host([fit-cell]) .input,
        :host([data-editable-table-input]) .input {
            height: 100%;
            min-height: 100%;
        }

        :host([fit-cell]:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([fit-cell][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input,
        :host([data-editable-table-input]:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([data-editable-table-input][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([fit-cell][invalid]) .form-control__input,
        :host([fit-cell]:state(user-invalid)) .form-control__input,
        :host([data-editable-table-input][invalid]) .form-control__input,
        :host([data-editable-table-input]:state(user-invalid)) .form-control__input {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }

        :host([fit-cell][invalid]) .form-control__input:focus-within,
        :host([fit-cell][invalid][data-state='focus-visible']) .form-control__input,
        :host([fit-cell]:state(user-invalid)) .form-control__input:focus-within,
        :host([data-editable-table-input][invalid]) .form-control__input:focus-within,
        :host([data-editable-table-input][invalid][data-state='focus-visible']) .form-control__input,
        :host([data-editable-table-input]:state(user-invalid)) .form-control__input:focus-within {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])) .form-control__input {
            border-left-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])) .form-control__input {
            border-top-width: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider]) .form-control__input {
            border-left-width: 1px;
            border-left-style: solid;
            border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input {
            border-top-width: 1px;
            border-top-style: solid;
            border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail]) .form-control__input {
            border-right-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail]) .form-control__input {
            border-bottom-width: 0;
        }

        /*
         * Clear is a flex trailing action (not absolute). Reserves width in the
         * control so values cannot scroll under the glyph — same contract as
         * combobox clear/expand and image-browser clear.
         */
        .clear-button {
            display: inline-flex;
            flex-shrink: 0;
            align-self: stretch;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: calc(var(--pk-input-decoration-size) + var(--pk-input-padding-inline));
            margin-block: calc(-1 * var(--pk-input-padding-block));
            /* Match pk-copy-button[slot=end]: pull into padding but leave a 4px glyph inset. */
            margin-inline-end: calc(-1 * var(--pk-input-padding-inline) + 4px);
            font-size: var(--pk-input-decoration-size);
            line-height: 1;
        }
    }
`,z=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new wa(this,`instructions`,`hint`,`label`,`start`,`end`),this.inputId=il(`pk-input`),this.type=`text`,this._value=null,this.defaultValue=null,this.size=`default`,this.label=``,this.ariaLabel=null,this.instructions=``,this.withClear=!1,this.clearLabel=`Clear`,this.placeholder=``,this.readonly=!1,this.invalid=!1,this.fitCell=!1,this.mono=!1,this.autofocus=!1,this.withLabel=!1,this.withInstructions=!1}static{this.styles=[el,co(),so(`.input`,`var(--pk-input-border-radius, var(--pk-radius-sm))`),lo(`.input`),El]}static get validators(){return[...super.validators,tl(),ls()]}get value(){return this.valueHasChanged?this._value??``:this._value??this.defaultValue??``}set value(e){let t=e??``;this._value!==t&&(this.valueHasChanged=!0,this._value=t)}connectedCallback(){this.instructions=sl(this,this.instructions),this.hasAttribute(`with-hint`)&&(this.withInstructions=!0),super.connectedCallback()}syncFormValue(){this.setValue(this.value||``)}resetToDefaultValue(){this.valueHasChanged=!1,this._value=null}restoreFormState(e){typeof e==`string`&&(this.value=e)}formResetCallback(){this.valueHasChanged=!1,this._value=null,this.input&&(this.input.value=this.defaultValue??``),super.formResetCallback()}updated(e){(e.has(`value`)||e.has(`defaultValue`))&&this.setState(`blank`,!this.value),super.updated(e)}syncStandaloneAria(){if(!this.input)return;let e=!!this.label||this.hasSlotController.test(`label`,this.withLabel),t=cl((e,t)=>this.hasSlotController.test(e,t),this.instructions,this.withInstructions);is({control:this.input,labelId:`${this.inputId}-label`,instructionsId:`${this.inputId}-instructions`,hasLabel:e,hasInstructions:t,required:this.required,invalid:this.invalid||!this.internals.validity.valid})}hasLabelContent(){return!!this.label||this.hasSlotController.test(`label`,this.withLabel)}hasInstructionsContent(){return cl((e,t)=>this.hasSlotController.test(e,t),this.instructions,this.withInstructions)}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}select(){this.input?.select()}handleInput(){this.value=this.input.value,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))}handleChange(e){this.value=this.input.value,e.stopPropagation(),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}handleKeyDown(e){Tl(this,e,this.type)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.dispatchEvent(new ol),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.input.focus())}endHasAction(){return[...this.children].some(e=>e.getAttribute(`slot`)===`end`&&e.localName===`pk-copy-button`)}handleEndSlotChange(){this.requestUpdate()}render(){let e=this.hasLabelContent(),t=this.hasInstructionsContent(),n=this.withClear&&!this.disabled&&!this.readonly&&this.value.length>0,r=this.hasSlotController.test(`start`),i=this.hasSlotController.test(`end`);return E`
            <div part="form-control" class="form-control">
                ${e||t?E`
                        <div part="header" class="form-control__header">
                            ${e?E`
                                    <label
                                        part="label"
                                        class="form-control__label"
                                        id=${`${this.inputId}-label`}
                                        for=${`${this.inputId}-control`}
                                    >
                                        <slot name="label">${this.label}</slot>
                                    </label>
                                `:O}

                            ${t?E`
                                    <p
                                        part="instructions"
                                        class="form-control__instructions"
                                        id=${`${this.inputId}-instructions`}
                                    >
                                        <slot name="instructions">${this.instructions}</slot>
                                        <slot name="hint"></slot>
                                    </p>
                                `:O}
                        </div>
                    `:O}

                <div part="base" class="form-control__input">
                    ${r?E`
                            <span part="start" class="form-control__start">
                                <slot name="start"></slot>
                            </span>
                        `:E`<slot name="start" hidden></slot>`}

                    <input
                        part="input"
                        class="input"
                        ?data-custom-clear=${this.withClear}
                        id=${e?`${this.inputId}-control`:O}
                        type=${this.type}
                        aria-label=${this.ariaLabel??O}
                        .value=${xl(this.value)}
                        placeholder=${this.placeholder||O}
                        pattern=${ll(this.pattern)}
                        minlength=${ll(this.minlength)}
                        maxlength=${ll(this.maxlength)}
                        min=${ll(this.min)}
                        max=${ll(this.max)}
                        step=${ll(this.step)}
                        autocomplete=${ll(this.autocomplete)}
                        ?disabled=${this.disabled}
                        ?readonly=${this.readonly}
                        ?required=${this.required}
                        ?autofocus=${this.autofocus}
                        @input=${this.handleInput}
                        @change=${this.handleChange}
                        @keydown=${this.handleKeyDown}
                        @focus=${()=>this.dispatchEvent(new Event(`focus`,{bubbles:!0,composed:!0}))}
                        @blur=${()=>this.dispatchEvent(new Event(`blur`,{bubbles:!0,composed:!0}))}
                    />

                    ${n?E`
                            <button
                                part="clear-button"
                                class="icon-button clear-button"
                                type="button"
                                aria-label=${this.clearLabel}
                                @click=${this.handleClearClick}
                            >
                                <slot name="clear-icon">×</slot>
                            </button>
                        `:O}

                    ${i?E`
                            <span part="end" class=${this.endHasAction()?`form-control__end has-action`:`form-control__end`}>
                                <slot name="end" @slotchange=${this.handleEndSlotChange}></slot>
                            </span>
                        `:E`<slot name="end" hidden></slot>`}
                </div>
            </div>
        `}};j([P(`input`)],z.prototype,`input`,void 0),j([M({reflect:!0})],z.prototype,`type`,void 0),j([N()],z.prototype,`value`,null),j([M({attribute:`value`,reflect:!0})],z.prototype,`defaultValue`,void 0),j([M({reflect:!0})],z.prototype,`size`,void 0),j([M()],z.prototype,`label`,void 0),j([M({attribute:`aria-label`})],z.prototype,`ariaLabel`,void 0),j([M()],z.prototype,`instructions`,void 0),j([M({attribute:`with-clear`,type:Boolean})],z.prototype,`withClear`,void 0),j([M({attribute:`clear-label`})],z.prototype,`clearLabel`,void 0),j([M()],z.prototype,`placeholder`,void 0),j([M({type:Boolean,reflect:!0})],z.prototype,`readonly`,void 0),j([M({type:Boolean,reflect:!0})],z.prototype,`invalid`,void 0),j([M({type:Boolean,reflect:!0,attribute:`fit-cell`})],z.prototype,`fitCell`,void 0),j([M({type:Boolean,reflect:!0})],z.prototype,`mono`,void 0),j([M()],z.prototype,`pattern`,void 0),j([M({type:Number})],z.prototype,`minlength`,void 0),j([M({type:Number})],z.prototype,`maxlength`,void 0),j([M()],z.prototype,`min`,void 0),j([M()],z.prototype,`max`,void 0),j([M()],z.prototype,`step`,void 0),j([M()],z.prototype,`autocomplete`,void 0),j([M({type:Boolean,reflect:!0})],z.prototype,`autofocus`,void 0),j([M({attribute:`with-label`,type:Boolean})],z.prototype,`withLabel`,void 0),j([M({attribute:`with-instructions`,type:Boolean})],z.prototype,`withInstructions`,void 0),z=j([k(`pk-input`)],z);var eu=T`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        :host([disabled]) {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .item {
            display: inline-flex;
            align-items: center;
            cursor: pointer;
            user-select: none;
            position: relative;
            margin: 0;
        }

        :host([disabled]) .item {
            cursor: not-allowed;
        }

        /* The control sits beside the first line, so a label that wraps or carries a description below it
           doesn't pull the control down to its middle. The offset centres it on that first line. */
        .item--with-label {
            align-items: flex-start;
            gap: 0.5rem;
        }

        .item--with-label .control {
            margin-block-start: calc((var(--pk-line-height) * 1em - 1rem) / 2);
        }

        .control {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            justify-content: center;
            width: 1rem;
            height: 1rem;
            border: 1px solid var(--pk-color-slate-400);
            border-radius: 9999px;
            background: var(--pk-color-white);
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        .item:focus-visible .control,
        :host([data-focus-visible]) .control {
            border-color: var(--pk-color-sky-600);
            box-shadow: 0 0 0 1px var(--pk-color-sky-600), 0 0 4px 0 hsl(from var(--pk-color-sky-600) h s l / 0.7);
        }

        :host([invalid]) .control {
            border-color: var(--pk-color-rose-600);
        }

        :host([invalid]:focus-visible) .control,
        :host([invalid][data-focus-visible]) .control {
            box-shadow: 0 0 0 1px var(--pk-color-rose-600), 0 0 4px 0 hsl(from var(--pk-color-rose-600) h s l / 0.7);
        }

        :host([checked]) .control {
            background: var(--pk-color-gray-50);
            color: #1f2933;
        }

        .indicator {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            color: currentcolor;
        }

        .indicator-dot {
            width: 0.5rem;
            height: 0.5rem;
            border-radius: 9999px;
            background: currentcolor;
            transition: opacity 0.12s ease, transform 0.12s ease;
        }

        :host(:not([checked])) .indicator-dot {
            opacity: 0;
            transform: scale(0);
        }

        .input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
            opacity: 0;
            appearance: none;
        }

        .label {
            line-height: var(--pk-line-height);
            /* Match checkbox / form-control labels (gray-700). */
            color: var(--pk-color-gray-700);
        }

        .label.is-empty {
            display: none;
        }
    }
`,tu=class extends A{constructor(...e){super(...e),this.value=``,this.checked=!1,this.disabled=!1,this.invalid=!1,this.required=!1,this.tabIndex=-1,this.ariaLabel=null,this.forceDisabled=!1,this.hasDefaultSlotContent=!1}static{this.styles=eu}updated(e){this.input&&e.has(`checked`)&&(this.input.checked=this.checked),this.input&&e.has(`tabIndex`)&&(this.input.tabIndex=this.tabIndex)}focusControl(e){this.input.focus(e)}defaultSlotChanged(e){let t=e.target;this.hasDefaultSlotContent=t.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.TEXT_NODE?e.textContent?.trim():e.nodeType===Node.ELEMENT_NODE)}handleChange(e){e.stopPropagation();let t=e.target;this.disabled||this.forceDisabled||!t.checked||this.dispatchEvent(new CustomEvent(`pk-radio-select`,{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){let e=this.disabled||this.forceDisabled;return E`
            <label
                part="base"
                class=${I({item:!0,"pk-radio-group__item":!0,"item--with-label":this.hasDefaultSlotContent})}
                data-state=${this.checked?`checked`:O}
                ?data-disabled=${e}
                aria-disabled=${e?`true`:O}
            >
                <span part="control" class="control pk-radio-group__control">
                    <span part="indicator" class="indicator pk-radio-group__indicator">
                        <span class="indicator-dot pk-radio-group__indicator-dot"></span>
                    </span>
                </span>
                <input
                    part="input"
                    class="input"
                    type="radio"
                    .checked=${this.checked}
                    ?disabled=${e}
                    ?required=${this.required}
                    value=${this.value}
                    tabindex=${this.tabIndex}
                    aria-label=${this.ariaLabel??O}
                    aria-invalid=${this.invalid?`true`:O}
                    aria-checked=${this.checked?`true`:`false`}
                    @change=${this.handleChange}
                />
                <span
                    class=${I({label:!0,"is-empty":!this.hasDefaultSlotContent})}
                >
                    <slot @slotchange=${this.defaultSlotChanged}></slot>
                </span>
            </label>
        `}};j([M()],tu.prototype,`value`,void 0),j([M({type:Boolean,reflect:!0})],tu.prototype,`checked`,void 0),j([M({type:Boolean,reflect:!0})],tu.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],tu.prototype,`invalid`,void 0),j([M({type:Boolean,reflect:!0})],tu.prototype,`required`,void 0),j([M({type:Number})],tu.prototype,`tabIndex`,void 0),j([M({attribute:`aria-label`})],tu.prototype,`ariaLabel`,void 0),j([M({type:Boolean,attribute:!1})],tu.prototype,`forceDisabled`,void 0),j([P(`.input`)],tu.prototype,`input`,void 0),j([N()],tu.prototype,`hasDefaultSlotContent`,void 0),tu=j([k(`pk-radio`)],tu);var nu=T`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .group {
            display: grid;
            gap: 0.375rem;
        }

        .group--horizontal {
            grid-auto-flow: column;
            grid-auto-columns: max-content;
            align-items: center;
        }
    }
`,ru=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`change`],this.hasSlotController=new wa(this,`instructions`,`hint`,`label`),this._value=null,this.defaultValue=``,this.orientation=`vertical`,this.invalid=!1,this.label=``,this.instructions=``,this.ariaLabel=null,this.items=[],this.syncItems=()=>{this.items=this.getAllRadios(),this.applySelection()},this.handleRadioClick=e=>{let t=e.target.closest(`pk-radio`);if(!t||t.disabled||t.forceDisabled||this.disabled)return;let n=this.value;this.value=t.value,this.applySelection(),this.value!==n&&this.emitValueChange()},this.handleKeyDown=e=>{if(![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `,`Home`,`End`].includes(e.key)||this.disabled)return;let t=this.getEnabledItems();if(t.length===0)return;e.preventDefault();let n=this.value,r=t.find(e=>e.checked)??t[0],i=t.indexOf(r);if(e.key!==` `){if(e.key===`Home`)i=0;else if(e.key===`End`)i=t.length-1;else{let n=[`ArrowUp`,`ArrowLeft`].includes(e.key)?-1:1;(i+=n)<0&&(i=t.length-1),i>=t.length&&(i=0)}}this.value=t[i].value,this.applySelection(),t[i].focusControl(),this.value!==n&&this.emitValueChange()}}static{this.shadowRootOptions={mode:`open`,delegatesFocus:!0}}static{this.styles=[el,nu]}static get validators(){return[...super.validators,ls()]}get value(){return this.valueHasChanged?this._value??``:this._value??this.defaultValue??``}set value(e){this._value=e==null?null:String(e),this.valueHasChanged=!0}syncFormValue(){this.setFormValue(this.value||null)}resetToDefaultValue(){this._value=null,this.applySelection()}restoreFormState(e){typeof e==`string`&&(this.value=e,this.applySelection())}get validationTarget(){return this.getAllRadios().find(e=>!e.disabled)??this.getAllRadios()[0]}connectedCallback(){this.instructions=sl(this,this.instructions),super.connectedCallback(),this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`click`,this.handleRadioClick)}disconnectedCallback(){this.removeEventListener(`keydown`,this.handleKeyDown),this.removeEventListener(`click`,this.handleRadioClick),super.disconnectedCallback()}updated(e){(e.has(`value`)||e.has(`disabled`)||e.has(`invalid`)||e.has(`name`))&&this.applySelection(),super.updated(e)}formResetCallback(){this._value=null,super.formResetCallback(),this.applySelection()}focus(e){if(this.disabled)return;let t=this.getEnabledItems();(t.find(e=>e.checked)??t[0])?.focusControl(e)}getAllRadios(){return[...this.querySelectorAll(`pk-radio`)]}getEnabledItems(){return this.items.filter(e=>!e.disabled&&!this.disabled)}applySelection(){let e=this.getAllRadios();this.items=e;let t=this.getEnabledItems(),n=t.find(e=>e.value===this.value);for(let t of e){let e=t.value===this.value,n=t.hasAttribute(`disabled`)||t.disabled&&!t.forceDisabled;t.checked=e,t.disabled=this.disabled||n,t.invalid=this.invalid,t.required=this.required,t.forceDisabled=this.disabled}if(this.disabled)for(let t of e)t.tabIndex=-1;else{if(n)for(let e of t)e.tabIndex=e.checked?0:-1;else t.length>0&&t.forEach((e,t)=>{e.tabIndex=t===0?0:-1});for(let t of e.filter(e=>e.disabled))t.tabIndex=-1}}emitValueChange(){this.dispatchEvent(new CustomEvent(`pk-change`,{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}render(){let e=this.hasSlotController.test(`label`),t=cl((e,t)=>this.hasSlotController.test(e,t),this.instructions),n=!!this.label||e;return E`
            <div part="form-control" class="form-control">
                ${n?E`
                        <div part="label" class="form-control__label" id="label">
                            <slot name="label">${this.label}</slot>
                        </div>
                    `:O}

                ${t?E`
                        <div part="instructions" class="form-control__instructions" id="instructions">
                            <slot name="instructions">${this.instructions}</slot>
                            <slot name="hint"></slot>
                        </div>
                    `:O}

                <div
                    part="radios"
                    class=${I({group:!0,"pk-radio-group":!0,"group--horizontal":this.orientation===`horizontal`,"pk-radio-group--horizontal":this.orientation===`horizontal`})}
                    role="radiogroup"
                    aria-labelledby=${n?`label`:O}
                    aria-label=${n?O:this.ariaLabel??O}
                    aria-describedby=${t?`instructions`:O}
                    aria-invalid=${this.invalid?`true`:O}
                    aria-required=${this.required?`true`:O}
                >
                    <slot @slotchange=${this.syncItems}></slot>
                </div>
            </div>
        `}};j([N()],ru.prototype,`value`,null),j([M({attribute:`value`,reflect:!0})],ru.prototype,`defaultValue`,void 0),j([M({reflect:!0})],ru.prototype,`orientation`,void 0),j([M({type:Boolean,reflect:!0})],ru.prototype,`invalid`,void 0),j([M()],ru.prototype,`label`,void 0),j([M()],ru.prototype,`instructions`,void 0),j([M({attribute:`aria-label`})],ru.prototype,`ariaLabel`,void 0),j([P(`slot:not([name])`)],ru.prototype,`defaultSlot`,void 0),j([N()],ru.prototype,`items`,void 0),ru=j([k(`pk-radio-group`)],ru);var iu=class extends A{constructor(...e){super(...e),this.icon=``,this.name=``,this.unsubscribeRegistry=null}static{this.styles=T`
        :host {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex: none;
            /* Square em box + slight baseline nudge for inline text. Flex
             * parents (e.g. button slots) should zero vertical-align. */
            width: 1em;
            height: 1em;
            line-height: 1;
            vertical-align: -0.125em;
        }

        svg {
            display: block;
            width: 100%;
            height: 100%;
            fill: currentColor;
            /* Allow intentional path overhang past the icon canvas. */
            overflow: visible;
        }
    `}connectedCallback(){super.connectedCallback(),this.unsubscribeRegistry=vn(()=>{this.requestUpdate()})}disconnectedCallback(){this.unsubscribeRegistry?.(),this.unsubscribeRegistry=null,super.disconnectedCallback()}render(){let e=bn(this.icon||this.name);return e?E`${F(Tn(e,{title:this.label}))}`:O}};j([M()],iu.prototype,`icon`,void 0),j([M()],iu.prototype,`name`,void 0),j([M()],iu.prototype,`label`,void 0),iu=j([k(`pk-icon`)],iu);var au=T`
    @layer pk-component {
        :host {
            display: flex;
            flex: 1 1 auto;
            box-sizing: border-box;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-height: var(--pk-state-panel-min-height, var(--_pk-state-panel-min-height));
            padding: var(--pk-state-panel-padding, var(--_pk-state-panel-padding));
            color: var(--pk-state-panel-body-color, var(--pk-color-gray-500));
            font-family: var(--pk-font-family);
            font-size: var(--_pk-state-panel-font-size);
            line-height: var(--pk-line-height);
            text-align: center;
            --pk-state-panel-accent: var(--pk-color-slate-500);
            --pk-state-panel-icon-background: color-mix(
                in srgb,
                var(--pk-color-slate-200) 55%,
                transparent
            );
            --_pk-state-panel-font-size: var(--pk-font-size-sm);
            --_pk-state-panel-title-size: var(--pk-font-size-base);
            --_pk-state-panel-content-width: 32rem;
            --_pk-state-panel-min-height: 11rem;
            --_pk-state-panel-padding: 2rem 0.875rem;
            --_pk-state-panel-icon-shell-size: 2.125rem;
            --_pk-state-panel-icon-size: 1.0625rem;
            --_pk-state-panel-icon-radius: var(--pk-radius-lg);
            --_pk-state-panel-icon-margin-bottom: 0.625rem;
            --_pk-state-panel-body-margin-top: 0.375rem;
            --_pk-state-panel-details-margin-top: 0.75rem;
            --_pk-state-panel-details-font-size: 0.75rem;
            --_pk-state-panel-details-content-margin-top: 0.625rem;
            --_pk-state-panel-details-max-height: 14rem;
            --_pk-state-panel-details-pre-padding: 0.625rem;
            --_pk-state-panel-details-pre-radius: var(--pk-radius-md);
            --_pk-state-panel-details-pre-font-size: 0.6875rem;
            --_pk-state-panel-copy-button-size: var(--pk-btn-height-xs);
            --_pk-state-panel-copy-icon-size: var(--pk-btn-icon-size-xs);
            --_pk-state-panel-copy-inset: 0.375rem;
            --_pk-state-panel-copy-radius: var(--pk-radius-md);
            --_pk-state-panel-copy-status-size: 0.6875rem;
            --_pk-state-panel-actions-gap: 0.4375rem;
            --_pk-state-panel-actions-margin-top: 1rem;
            --_pk-state-panel-action-height: var(--pk-btn-height-sm);
            --_pk-state-panel-action-font: var(--pk-btn-font-sm);
            --_pk-state-panel-action-padding-inline: var(--pk-btn-padding-inline-sm);
            --_pk-state-panel-action-icon-size: var(--pk-btn-icon-size-sm);
            --_pk-state-panel-action-icon-gap: var(--pk-btn-icon-gap-sm);
            --_pk-state-panel-action-caret-size: var(--pk-btn-caret-size-sm);
            --_pk-state-panel-action-radius: var(--pk-btn-radius-sm);
        }

        :host([size='sm']) {
            --_pk-state-panel-font-size: var(--pk-btn-font-xs);
            --_pk-state-panel-title-size: var(--pk-font-size-sm);
            --_pk-state-panel-content-width: 28rem;
            --_pk-state-panel-min-height: 8rem;
            --_pk-state-panel-padding: 1.25rem 0.75rem;
            --_pk-state-panel-icon-shell-size: 1.75rem;
            --_pk-state-panel-icon-size: 0.875rem;
            --_pk-state-panel-icon-radius: var(--pk-radius-md);
            --_pk-state-panel-icon-margin-bottom: 0.5rem;
            --_pk-state-panel-body-margin-top: 0.25rem;
            --_pk-state-panel-details-margin-top: 0.625rem;
            --_pk-state-panel-details-font-size: 0.6875rem;
            --_pk-state-panel-details-content-margin-top: 0.5rem;
            --_pk-state-panel-details-max-height: 10rem;
            --_pk-state-panel-details-pre-padding: 0.5rem;
            --_pk-state-panel-details-pre-radius: var(--pk-radius-sm);
            --_pk-state-panel-details-pre-font-size: 0.6875rem;
            --_pk-state-panel-copy-button-size: var(--pk-btn-height-xxs);
            --_pk-state-panel-copy-icon-size: var(--pk-btn-icon-size-xxs);
            --_pk-state-panel-copy-inset: 0.3125rem;
            --_pk-state-panel-copy-radius: var(--pk-radius-sm);
            --_pk-state-panel-copy-status-size: 0.6875rem;
            --_pk-state-panel-actions-gap: 0.375rem;
            --_pk-state-panel-actions-margin-top: 0.75rem;
            --_pk-state-panel-action-height: var(--pk-btn-height-xs);
            --_pk-state-panel-action-font: var(--pk-btn-font-xs);
            --_pk-state-panel-action-padding-inline: var(--pk-btn-padding-inline-xs);
            --_pk-state-panel-action-icon-size: var(--pk-btn-icon-size-xs);
            --_pk-state-panel-action-icon-gap: var(--pk-btn-icon-gap-xs);
            --_pk-state-panel-action-caret-size: var(--pk-btn-caret-size-xs);
            --_pk-state-panel-action-radius: var(--pk-btn-radius-xs);
        }

        :host([size='lg']) {
            --_pk-state-panel-font-size: var(--pk-font-size-base);
            --_pk-state-panel-title-size: 1rem;
            --_pk-state-panel-content-width: 35rem;
            --_pk-state-panel-min-height: 14rem;
            --_pk-state-panel-padding: 2.5rem 1rem;
            --_pk-state-panel-icon-shell-size: 2.5rem;
            --_pk-state-panel-icon-size: 1.25rem;
            --_pk-state-panel-icon-radius: 0.625rem;
            --_pk-state-panel-icon-margin-bottom: 0.75rem;
            --_pk-state-panel-body-margin-top: 0.5rem;
            --_pk-state-panel-details-margin-top: 1rem;
            --_pk-state-panel-details-font-size: 0.8125rem;
            --_pk-state-panel-details-content-margin-top: 0.75rem;
            --_pk-state-panel-details-max-height: 18rem;
            --_pk-state-panel-details-pre-padding: 0.75rem;
            --_pk-state-panel-details-pre-radius: var(--pk-radius-lg);
            --_pk-state-panel-details-pre-font-size: 0.75rem;
            --_pk-state-panel-copy-button-size: var(--pk-btn-height-sm);
            --_pk-state-panel-copy-icon-size: var(--pk-btn-icon-size-sm);
            --_pk-state-panel-copy-inset: 0.5rem;
            --_pk-state-panel-copy-radius: var(--pk-radius-lg);
            --_pk-state-panel-copy-status-size: 0.75rem;
            --_pk-state-panel-actions-gap: 0.5rem;
            --_pk-state-panel-actions-margin-top: 1.25rem;
            --_pk-state-panel-action-height: 2.125rem;
            --_pk-state-panel-action-font: var(--pk-font-size-base);
            --_pk-state-panel-action-padding-inline: 9px;
            --_pk-state-panel-action-icon-size: 14px;
            --_pk-state-panel-action-icon-gap: 6px;
            --_pk-state-panel-action-caret-size: 12px;
            --_pk-state-panel-action-radius: var(--pk-radius-lg);
        }

        :host([variant='info']) {
            --pk-state-panel-accent: var(--pk-color-sky-600);
            --pk-state-panel-icon-background: var(--pk-color-sky-50);
        }

        :host([variant='success']) {
            --pk-state-panel-accent: var(--pk-color-teal-600);
            --pk-state-panel-icon-background: var(--pk-color-teal-50);
        }

        :host([variant='warning']) {
            --pk-state-panel-accent: var(--pk-color-amber-600);
            --pk-state-panel-icon-background: var(--pk-color-amber-50);
        }

        :host([variant='error']) {
            --pk-state-panel-accent: var(--pk-color-rose-600);
            --pk-state-panel-icon-background: color-mix(
                in srgb,
                var(--pk-color-rose-500) 12%,
                transparent
            );
        }

        /* A page-level state has nothing around it, so it gets more presence: a larger icon, or a plugin's own spot
           illustration in the icon slot, centred in concentric rings that fade outward. The icon sits straight on
           the page, without a shell. After the size and variant rules, so its scale wins. */
        :host([layout='page']) {
            overflow: hidden;
            --pk-state-panel-icon-background: transparent;
            --_pk-state-panel-font-size: var(--pk-font-size-base);
            --_pk-state-panel-title-size: 1.125rem;
            --_pk-state-panel-content-width: 30rem;
            --_pk-state-panel-min-height: 22rem;
            /* The top leaves room for the filled rings, three gaps out from the icon's centre, so none is cut off. */
            --_pk-state-panel-padding: calc(var(--_pk-state-panel-ring-gap) * 3 - 2rem) 1rem 4rem;
            --_pk-state-panel-icon-shell-size: 4rem;
            --_pk-state-panel-icon-size: 2rem;
            --_pk-state-panel-icon-radius: 0;
            --_pk-state-panel-icon-margin-bottom: 1.75rem;
            --_pk-state-panel-body-margin-top: 0.5rem;
            --_pk-state-panel-ring-gap: 3rem;
        }

        /* Slotted art fills the whole icon area, keeping its own proportions. */
        :host([layout='page']) .icon:has(slot[name='icon']) {
            width: 100%;
            height: 100%;
        }

        /* The panel holds the rings' stacking, so they paint under the shell's background and over nothing outside. */
        :host([layout='page']) .panel {
            position: relative;
            z-index: 0;
        }

        :host([layout='page']) .icon-shell {
            position: relative;
        }

        /* Absolutely positioned, so the rings never change the panel's size. The first ring clears the icon. Each
           ring's band is filled, whitest at the centre and stepping down outward, under the ring lines. */
        :host([layout='page']) .icon-shell::before {
            --_pk-state-panel-ring-fill: var(--pk-state-panel-ring-fill, var(--pk-color-white));
            content: '';
            position: absolute;
            z-index: -1;
            top: 50%;
            left: 50%;
            width: 24rem;
            height: 24rem;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            background:
                repeating-radial-gradient(
                    circle,
                    transparent 0 calc(var(--_pk-state-panel-ring-gap) - 1px),
                    var(--pk-state-panel-ring-color, var(--pk-color-gray-200))
                        calc(var(--_pk-state-panel-ring-gap) - 1px) var(--_pk-state-panel-ring-gap)
                ),
                radial-gradient(
                    circle,
                    color-mix(in srgb, var(--_pk-state-panel-ring-fill) 90%, transparent) 0
                        var(--_pk-state-panel-ring-gap),
                    color-mix(in srgb, var(--_pk-state-panel-ring-fill) 50%, transparent)
                        var(--_pk-state-panel-ring-gap) calc(var(--_pk-state-panel-ring-gap) * 2),
                    color-mix(in srgb, var(--_pk-state-panel-ring-fill) 25%, transparent)
                        calc(var(--_pk-state-panel-ring-gap) * 2) calc(var(--_pk-state-panel-ring-gap) * 3),
                    transparent calc(var(--_pk-state-panel-ring-gap) * 3)
                );
            mask-image: radial-gradient(circle closest-side, #000 15%, transparent 100%);
            pointer-events: none;
        }

        .panel {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: min(
                100%,
                var(--pk-state-panel-content-width, var(--_pk-state-panel-content-width))
            );
            min-width: 0;
        }

        .icon-shell {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: var(--pk-state-panel-icon-shell-size, var(--_pk-state-panel-icon-shell-size));
            height: var(--pk-state-panel-icon-shell-size, var(--_pk-state-panel-icon-shell-size));
            margin-bottom: var(--_pk-state-panel-icon-margin-bottom);
            border-radius: var(--pk-state-panel-icon-radius, var(--_pk-state-panel-icon-radius));
            background: var(--pk-state-panel-icon-background);
            color: var(--pk-state-panel-accent);
        }

        .icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: var(--pk-state-panel-icon-size, var(--_pk-state-panel-icon-size));
            height: var(--pk-state-panel-icon-size, var(--_pk-state-panel-icon-size));
            font-size: var(--pk-state-panel-icon-size, var(--_pk-state-panel-icon-size));
        }

        .icon svg,
        .icon pk-icon,
        .icon ::slotted(*) {
            display: block;
            width: 100%;
            height: 100%;
            fill: currentColor;
        }

        .title {
            margin: 0;
            color: var(--pk-state-panel-title-color, var(--pk-color-gray-900));
            font-size: var(--pk-state-panel-title-size, var(--_pk-state-panel-title-size));
            font-weight: 600;
            line-height: 1.4;
        }

        .title ::slotted(*) {
            margin: 0;
            color: inherit;
            font: inherit;
        }

        .body {
            max-width: 100%;
            margin-top: var(--_pk-state-panel-body-margin-top);
        }

        .body ::slotted(*) {
            margin-block: 0;
        }

        .details {
            width: 100%;
            margin-top: var(--_pk-state-panel-details-margin-top);
            color: var(--pk-state-panel-accent);
            font-size: var(--_pk-state-panel-details-font-size);
        }

        summary {
            width: fit-content;
            margin-inline: auto;
            border-radius: var(--pk-radius-sm);
            cursor: pointer;
        }

        summary:focus-visible,
        .copy:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        .details-content {
            position: relative;
            margin-top: var(--_pk-state-panel-details-content-margin-top);
            color: var(--pk-color-gray-800);
            text-align: start;
        }

        .details-scroll {
            min-width: 0;
        }

        .details-content ::slotted(pre) {
            box-sizing: border-box;
            max-height: var(
                --pk-state-panel-details-max-height,
                var(--_pk-state-panel-details-max-height)
            );
            margin: 0;
            padding: var(--_pk-state-panel-details-pre-padding);
            overflow: auto;
            border: 1px solid var(--pk-color-gray-200);
            border-radius: var(--_pk-state-panel-details-pre-radius);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-800);
            font:
                var(--_pk-state-panel-details-pre-font-size)/1.5 ui-monospace,
                SFMono-Regular,
                Consolas,
                'Liberation Mono',
                monospace;
            overflow-wrap: anywhere;
            user-select: text;
            white-space: pre-wrap;
        }

        :host([copyable]) .details-content ::slotted(pre) {
            max-height: none;
            padding-inline-end: calc(
                var(--_pk-state-panel-details-pre-padding) +
                    var(--_pk-state-panel-copy-button-size) +
                    var(--_pk-state-panel-copy-inset)
            );
            overflow: visible;
            border: 0;
            border-radius: 0;
            background: transparent;
        }

        :host([copyable]) .details-content {
            overflow: hidden;
            border: 1px solid var(--pk-color-gray-200);
            border-radius: var(--_pk-state-panel-details-pre-radius);
            background: var(--pk-color-white);
        }

        :host([copyable]) .details-scroll {
            position: relative;
            max-height: var(
                --pk-state-panel-details-max-height,
                var(--_pk-state-panel-details-max-height)
            );
            overflow: auto;
        }

        .copy-overlay {
            position: sticky;
            z-index: 1;
            top: 0;
            display: flex;
            justify-content: flex-end;
            height: 0;
            pointer-events: none;
        }

        .copy {
            flex: none;
            margin-block-start: var(--_pk-state-panel-copy-inset);
            margin-inline-end: var(--_pk-state-panel-copy-inset);
            pointer-events: auto;
            --pk-btn-height-default: var(--_pk-state-panel-copy-button-size);
            --pk-btn-icon-size-default: var(--_pk-state-panel-copy-icon-size);
            --pk-btn-radius-default: var(--_pk-state-panel-copy-radius);
            --pk-copy-button-background: var(--pk-color-white);
            --pk-copy-button-border-color: transparent;
            --pk-copy-button-hover-border-color: transparent;
            --pk-copy-button-color: var(--pk-color-gray-300);
            --pk-copy-button-hover-color: var(--pk-color-gray-500);
            --pk-copy-button-hover-background: color-mix(
                in srgb,
                var(--pk-color-gray-300) 6%,
                var(--pk-color-white)
            );
        }

        .copy-status {
            display: block;
            margin-top: 0.375rem;
            color: var(--pk-color-red-700);
            font-size: var(--_pk-state-panel-copy-status-size);
            text-align: start;
        }

        .copy-status:not([data-error]) {
            position: absolute;
            width: 1px;
            height: 1px;
            margin: -1px;
            padding: 0;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: var(--_pk-state-panel-actions-gap);
            margin-top: var(--_pk-state-panel-actions-margin-top);
        }

        .actions slot::slotted(pk-button) {
            --pk-btn-height-default: var(--_pk-state-panel-action-height);
            --pk-btn-font-default: var(--_pk-state-panel-action-font);
            --pk-btn-padding-inline-default: var(--_pk-state-panel-action-padding-inline);
            --pk-btn-icon-size-default: var(--_pk-state-panel-action-icon-size);
            --pk-btn-icon-gap-default: var(--_pk-state-panel-action-icon-gap);
            --pk-btn-caret-size-default: var(--_pk-state-panel-action-caret-size);
            --pk-btn-radius-default: var(--_pk-state-panel-action-radius);
        }
    }
`,ou=3e3,su={empty:w.emptySet,info:w.circleInfo,success:w.circleCheck,warning:w.triangleExclamation,error:w.triangleExclamation},B=class extends A{constructor(...e){super(...e),this.hasSlotController=new wa(this,`title`,`icon`,`details`,`actions`),this.variant=`empty`,this.size=`default`,this.layout=`region`,this.heading=``,this.headingLevel=2,this.icon=``,this.hideIcon=!1,this.announce=`off`,this.detailsLabel=`Details`,this.detailsOpen=!1,this.copyable=!1,this.copyLabel=`Copy details`,this.copiedLabel=`Details copied.`,this.copyErrorLabel=`Copy failed. Select the details and copy them manually.`,this.copyStatus=``,this.copyFailed=!1}static{this.styles=au}disconnectedCallback(){window.clearTimeout(this.copyStatusResetTimer),super.disconnectedCallback()}hasTitle(){return!!this.heading||this.hasSlotController.test(`title`)}get detailsValue(){return(this.detailsSlot?.assignedNodes({flatten:!0})??[]).map(e=>e.textContent??``).join(``).trim()}resetCopyStatusLater(){window.clearTimeout(this.copyStatusResetTimer),this.copyStatusResetTimer=window.setTimeout(()=>{this.copyStatus=``,this.copyFailed=!1},ou)}showCopySuccess(){this.copyFailed=!1,this.copyStatus=this.copiedLabel,this.resetCopyStatusLater()}showCopyError(){this.copyFailed=!0,this.copyStatus=this.copyErrorLabel,this.resetCopyStatusLater()}handleCopySuccess(){this.showCopySuccess()}handleCopyError(){this.showCopyError(),this.selectDetails()}selectDetails(){let e=this.detailsSlot?.assignedNodes({flatten:!0})??[],t=e[0],n=e[e.length-1];if(!t||!n)return;this.detailsOpen=!0;let r=document.createRange();r.setStartBefore(t),r.setEndAfter(n);let i=window.getSelection();i?.removeAllRanges(),i?.addRange(r)}async copyDetails(){let e=this.detailsValue;if(!e)this.showCopyError(),this.dispatchEvent(new Ea);else if(this.copyButton)this.copyButton.value=e,await this.copyButton.copy();else try{await eo(e),this.showCopySuccess();let t=new Ta(e);this.dispatchEvent(t)}catch{this.showCopyError(),this.selectDetails(),this.dispatchEvent(new Ea)}}handleDetailsToggle(e){this.detailsOpen=e.currentTarget.open}renderIcon(){if(this.hideIcon)return O;let e;return e=this.hasSlotController.test(`icon`)?E`<slot name="icon"></slot>`:this.icon?E`<pk-icon .icon=${this.icon}></pk-icon>`:F(C(su[this.variant]??su.empty)),E`
            <span part="icon-shell" class="icon-shell" aria-hidden="true">
                <span part="icon" class="icon">${e}</span>
            </span>
        `}render(){let e=this.announce===`assertive`?`alert`:this.announce===`polite`?`status`:O,t=this.announce===`off`?O:this.announce,n=this.hasSlotController.test(`details`),r=this.hasSlotController.test(`actions`);return E`
            <div
                part="base"
                class="panel"
                role=${e}
                aria-live=${t}
                aria-atomic=${this.announce===`off`?O:`true`}
            >
                ${this.renderIcon()}

                ${this.hasTitle()?E`
                        <div
                            part="title"
                            class="title"
                            role="heading"
                            aria-level=${this.headingLevel}
                        >
                            ${this.hasSlotController.test(`title`)?E`<slot name="title"></slot>`:this.heading}
                        </div>
                    `:O}

                <div part="body" class="body"><slot></slot></div>

                ${n?E`
                        <details
                            part="details"
                            class="details"
                            ?open=${this.detailsOpen}
                            @toggle=${this.handleDetailsToggle}
                        >
                            <summary part="details-summary">${this.detailsLabel}</summary>
                            <div part="details-content" class="details-content">
                                <div class="details-scroll">
                                    ${this.copyable?E`
                                            <div class="copy-overlay">
                                                <pk-copy-button
                                                    part="copy-button"
                                                    class="copy"
                                                    variant="transparent"
                                                    aria-label=${this.copyLabel}
                                                    .copiedLabel=${this.copiedLabel}
                                                    .value=${this.detailsValue}
                                                    @pk-copy=${this.handleCopySuccess}
                                                    @pk-copy-error=${this.handleCopyError}
                                                ></pk-copy-button>
                                            </div>
                                        `:O}
                                    <slot name="details"></slot>
                                </div>
                            </div>

                            ${this.copyable?E`
                                    <span
                                        part="copy-status"
                                        class="copy-status"
                                        data-error=${this.copyFailed?``:O}
                                        role="status"
                                        aria-live="polite"
                                    >${this.copyStatus}</span>
                                `:O}
                        </details>
                    `:O}

                ${r?E`<div part="actions" class="actions"><slot name="actions"></slot></div>`:O}
            </div>
        `}};j([M({reflect:!0})],B.prototype,`variant`,void 0),j([M({reflect:!0})],B.prototype,`size`,void 0),j([M({reflect:!0})],B.prototype,`layout`,void 0),j([M()],B.prototype,`heading`,void 0),j([M({type:Number,attribute:`heading-level`})],B.prototype,`headingLevel`,void 0),j([M()],B.prototype,`icon`,void 0),j([M({type:Boolean,attribute:`hide-icon`,reflect:!0})],B.prototype,`hideIcon`,void 0),j([M({reflect:!0})],B.prototype,`announce`,void 0),j([M({attribute:`details-label`})],B.prototype,`detailsLabel`,void 0),j([M({type:Boolean,attribute:`details-open`,reflect:!0})],B.prototype,`detailsOpen`,void 0),j([M({type:Boolean,reflect:!0})],B.prototype,`copyable`,void 0),j([M({attribute:`copy-label`})],B.prototype,`copyLabel`,void 0),j([M({attribute:`copied-label`})],B.prototype,`copiedLabel`,void 0),j([M({attribute:`copy-error-label`})],B.prototype,`copyErrorLabel`,void 0),j([P(`slot[name="details"]`)],B.prototype,`detailsSlot`,void 0),j([P(`pk-copy-button.copy`)],B.prototype,`copyButton`,void 0),j([N()],B.prototype,`copyStatus`,void 0),j([N()],B.prototype,`copyFailed`,void 0),B=j([k(`pk-state-panel`)],B);var cu=T`
    @layer pk-component {
        :host {
            display: block;
        }

        :host(:not([active])) {
            display: none;
        }
    }
`,lu=class extends A{constructor(...e){super(...e),this.value=``,this.label=``,this.summary=``,this.state=``,this.nextLabel=``,this.disabled=!1,this.active=!1}static{this.styles=cu}updated(e){(e.has(`label`)||e.has(`summary`)||e.has(`state`)||e.has(`nextLabel`)||e.has(`disabled`))&&this.dispatchEvent(new Event(`pk-wizard-step-update`,{bubbles:!0,composed:!1}))}render(){return E`<slot></slot>`}};j([M({reflect:!0})],lu.prototype,`value`,void 0),j([M()],lu.prototype,`label`,void 0),j([M()],lu.prototype,`summary`,void 0),j([M({reflect:!0})],lu.prototype,`state`,void 0),j([M({attribute:`next-label`})],lu.prototype,`nextLabel`,void 0),j([M({type:Boolean,reflect:!0})],lu.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],lu.prototype,`active`,void 0),lu=j([k(`pk-wizard-step`)],lu);var uu=class extends Event{constructor(e){super(`pk-step-change`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}},du=class extends Event{constructor(e){super(`pk-wizard-finish`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail={step:e}}},fu=class extends Event{constructor(e){super(`pk-wizard-cancel`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail={step:e}}},pu=T`
    @layer pk-component {
        :host {
            display: block;
            container-type: inline-size;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            font-weight: 400;
            line-height: var(--pk-line-height);
            color: var(--pk-color-gray-800);
            --pk-wizard-accent: var(--pk-color-gray-800);
            --pk-wizard-done: var(--pk-color-emerald-600);
            --pk-wizard-error: var(--pk-color-red-700);
            --pk-wizard-padding: 1.5rem;
            --pk-wizard-rail-width: 15rem;
            --pk-wizard-footer-background: var(--pk-color-gray-50);
            --_line: var(--pk-color-gray-200);
            --_muted: var(--pk-color-gray-500);
            --_marker: 1.625rem;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .base {
            display: flex;
            flex-direction: column;
        }

        .steps {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .step-target {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0;
            padding: 0;
            border: 0;
            background: none;
            font: inherit;
            color: inherit;
            text-align: inherit;
        }

        button.step-target {
            cursor: pointer;
            border-radius: var(--pk-radius-sm);
        }

        button.step-target:hover .label {
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        button.step-target:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        .marker {
            display: inline-grid;
            place-items: center;
            flex: none;
            width: var(--_marker);
            height: var(--_marker);
            border-radius: 50%;
            background: var(--pk-color-white, #fff);
            box-shadow: inset 0 0 0 2px var(--_line);
            color: var(--_muted);
            font-size: 12px;
            font-weight: 600;
            position: relative;
            z-index: 1;
        }

        .marker svg {
            width: 0.75rem;
            height: 0.75rem;
            fill: none;
            stroke: currentColor;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .label {
            color: var(--_muted);
        }

        [data-view='current'] .marker {
            background: var(--pk-wizard-accent);
            box-shadow: none;
            color: #fff;
        }

        [data-view='current'] .marker[data-error] {
            background: var(--pk-wizard-error);
        }

        [data-view='current'] .label {
            color: var(--pk-color-gray-900);
            font-weight: 600;
        }

        [data-view='done'] .marker {
            background: var(--pk-wizard-done);
            box-shadow: none;
            color: #fff;
        }

        [data-view='done'] .label {
            color: var(--pk-color-gray-700);
        }

        [data-view='error'] .marker {
            background: var(--pk-wizard-error);
            box-shadow: none;
            color: #fff;
        }

        [data-view='error'] .label,
        [data-view='error'] .summary {
            color: var(--pk-wizard-error);
        }

        [data-view='skipped'] .label {
            text-decoration: line-through;
        }

        .heading {
            font-size: 1.0625rem;
            font-weight: 650;
            color: var(--pk-color-gray-900);
        }

        .progress-text {
            font-size: var(--pk-font-size-sm);
            color: var(--_muted);
        }

        .panel {
            display: block;
            padding: var(--pk-wizard-padding);
            outline: none;
        }

        .footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem var(--pk-wizard-padding);
            border-top: 1px solid var(--pk-color-gray-150);
            background: var(--pk-wizard-footer-background);
            position: sticky;
            bottom: 0;
            z-index: 2;
        }

        .footer {
            justify-content: space-between;
        }

        .footer-start,
        .footer-end {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }

        .footer-end {
            margin-left: auto;
        }

        /* Stepper: connected markers across the top. */
        .stepper {
            padding: 1.125rem var(--pk-wizard-padding) 1rem;
            border-bottom: 1px solid var(--pk-color-gray-150);
        }

        .stepper .steps {
            display: flex;
        }

        .stepper .step {
            flex: 1;
            position: relative;
            display: flex;
            justify-content: center;
        }

        .stepper .step::before {
            content: '';
            position: absolute;
            top: calc(var(--_marker) / 2 - 1px);
            left: -50%;
            right: 50%;
            height: 2px;
            background: var(--_line);
        }

        .stepper .step:first-child::before {
            display: none;
        }

        .stepper .step:is([data-view='done'], [data-view='current'], [data-view='error'])::before {
            background: var(--pk-wizard-done);
        }

        .stepper .step-target {
            flex-direction: column;
            gap: 0.375rem;
            text-align: center;
            font-size: var(--pk-font-size-sm);
        }

        @container (max-width: 34rem) {
            .stepper .step:not([data-view='current']) .label {
                position: absolute;
                width: 1px;
                height: 1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
            }
        }

        /* Rail: steps down the side with summaries of finished steps. */
        :host([layout='rail']) .base {
            display: grid;
            grid-template-columns: var(--pk-wizard-rail-width) minmax(0, 1fr);
        }

        .rail {
            border-right: 1px solid var(--pk-color-gray-150);
            background: var(--pk-color-gray-50);
            padding: 1rem 0;
        }

        .rail .step {
            position: relative;
        }

        .rail .step:not(:last-child)::after {
            content: '';
            position: absolute;
            left: calc(1.125rem + var(--_marker) / 2 - 1px);
            top: calc(0.625rem + var(--_marker));
            bottom: calc(-0.625rem + 2px);
            width: 2px;
            background: var(--_line);
        }

        .rail .step[data-view='done']:not(:last-child)::after {
            background: var(--pk-wizard-done);
        }

        .rail .step-target {
            width: 100%;
            align-items: flex-start;
            gap: 0.625rem;
            padding: 0.625rem 1.125rem;
        }

        .rail .step[data-view='current'] {
            background: var(--pk-color-white, #fff);
            box-shadow: inset 3px 0 0 var(--pk-wizard-accent);
        }

        .rail .label {
            font-weight: 600;
        }

        .rail [data-view='upcoming'] .label {
            font-weight: 500;
        }

        .rail .text {
            display: grid;
            gap: 0.125rem;
            min-width: 0;
            padding-top: 0.1875rem;
        }

        .rail .summary {
            font-size: 12px;
            color: var(--_muted);
            overflow-wrap: anywhere;
        }

        .main {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .main .panel {
            flex: 1;
        }

        .main .header {
            display: grid;
            gap: 0.125rem;
            padding: 1.25rem var(--pk-wizard-padding) 0;
        }

        @container (max-width: 30rem) {
            :host([layout='rail']) .base {
                grid-template-columns: minmax(0, 1fr);
            }

            .rail {
                border-right: 0;
                border-bottom: 1px solid var(--pk-color-gray-150);
                padding: 0.5rem;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .rail .steps {
                display: flex;
                gap: 0.25rem;
            }

            .rail .step::after,
            .rail .summary {
                display: none;
            }

            .rail .step[data-view='current'] {
                box-shadow: inset 0 -2px 0 var(--pk-wizard-accent);
            }

            .rail .step-target {
                white-space: nowrap;
                padding: 0.5rem 0.625rem;
            }
        }

        /* Compact: a heading, progress text and a segmented bar, for dialogs. */
        :host([layout='compact']) .header {
            display: grid;
            gap: 0.625rem;
            padding: 1.125rem var(--pk-wizard-padding) 0.25rem;
        }

        .header-row {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 0.25rem 0.75rem;
        }

        .header-row .heading {
            margin-right: auto;
        }

        .progress {
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: 1fr;
            gap: 0.25rem;
        }

        .progress i {
            height: 4px;
            border-radius: 2px;
            background: var(--_line);
        }

        .progress i[data-view='done'] {
            background: var(--pk-wizard-done);
        }

        .progress i[data-view='current'] {
            background: var(--pk-wizard-accent);
        }

        .progress i[data-view='error'] {
            background: var(--pk-wizard-error);
        }

        :host([layout='compact']) .panel {
            padding-top: 0.75rem;
        }
    }
`,mu=E`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`,V=class extends A{constructor(...e){super(...e),this.hasSlotController=new wa(this,`footer-start`),this.baseId=il(`pk-wizard`),this.layout=`stepper`,this.value=``,this.navigation=`linear`,this.heading=``,this.headingLevel=2,this.submit=!1,this.form=``,this.actionName=`wizard`,this.hideFooter=!1,this.loading=!1,this.backLabel=`Back`,this.nextLabel=`Continue`,this.finishLabel=`Finish`,this.cancelLabel=``,this.progressLabel=`Step {current} of {total}`,this.doneLabel=`Completed`,this.errorLabel=`Needs attention`,this.skippedLabel=`Skipped`,this.steps=[],this.focusPanelAfterUpdate=!1,this.handleStepUpdate=()=>{this.requestUpdate()}}static{this.styles=pu}connectedCallback(){super.connectedCallback(),this.addEventListener(`pk-wizard-step-update`,this.handleStepUpdate),this.collectSteps()}disconnectedCallback(){this.removeEventListener(`pk-wizard-step-update`,this.handleStepUpdate),super.disconnectedCallback()}collectSteps(){this.steps=[...this.children].filter(e=>e instanceof lu)}handleSlotChange(){this.collectSteps()}stepValue(e,t){return e.value||String(t+1)}isSkipped(e){return e.state===`skipped`||e.disabled}get currentIndex(){let e=this.steps.findIndex((e,t)=>this.stepValue(e,t)===this.value);if(e!==-1)return e;let t=this.steps.findIndex(e=>!this.isSkipped(e));return t===-1?0:t}get currentStep(){let e=this.steps[this.currentIndex];return e?this.stepValue(e,this.currentIndex):``}view(e){let t=this.steps[e],n=this.currentIndex;return e===n?`current`:t.state===`error`||t.state===`skipped`?t.state:e<n?`done`:`upcoming`}canOpen(e){let t=this.steps[e];return!t||e===this.currentIndex||this.isSkipped(t)?!1:this.navigation===`free`||e<this.currentIndex}findOpen(e,t){for(let n=e+t;n>=0&&n<this.steps.length;n+=t)if(!this.isSkipped(this.steps[n]))return n;return-1}get isLast(){return this.findOpen(this.currentIndex,1)===-1}get isFirst(){return this.findOpen(this.currentIndex,-1)===-1}next(){let e=this.findOpen(this.currentIndex,1);e===-1?this.finish():this.move(e,`next`)}back(){let e=this.findOpen(this.currentIndex,-1);e!==-1&&this.move(e,`back`)}goTo(e){let t=this.steps.findIndex((t,n)=>this.stepValue(t,n)===e);t!==-1&&this.canOpen(t)&&this.move(t,`jump`)}move(e,t){let n=this.currentStep,r=this.stepValue(this.steps[e],e),i=new uu({from:n,to:r,direction:t});this.dispatchEvent(i),i.defaultPrevented||(this.submit?this.postForm(t,r):(this.value=r,this.focusPanelAfterUpdate=!0))}finish(){let e=new du(this.currentStep);this.dispatchEvent(e),!e.defaultPrevented&&this.submit&&this.postForm(`finish`,this.currentStep)}cancel(){this.dispatchEvent(new fu(this.currentStep))}resolveForm(){if(this.form){let e=this.ownerDocument.getElementById(this.form);return e instanceof HTMLFormElement?e:null}return this.closest(`form`)}setHiddenInput(e,t,n){let r=e.querySelector(`input[type="hidden"][name="${CSS.escape(t)}"]`);r||(r=this.ownerDocument.createElement(`input`),r.type=`hidden`,r.name=t,e.append(r)),r.value=n}postForm(e,t){let n=this.resolveForm();if(!n){console.warn("pk-wizard: `submit` is set but no form was found.");return}this.setHiddenInput(n,`${this.actionName}[direction]`,e),this.setHiddenInput(n,`${this.actionName}[step]`,t);let r=n.noValidate;(e===`back`||e===`jump`)&&(n.noValidate=!0),typeof n.requestSubmit==`function`?n.requestSubmit():n.submit(),n.noValidate=r}willUpdate(){let e=this.currentIndex;this.steps.forEach((t,n)=>{t.active=n===e})}updated(){let e=this.renderRoot.querySelector(`.rail`),t=e?.querySelector(`.step[data-view="current"]`);if(e&&t&&e.scrollWidth>e.clientWidth){let n=t.getBoundingClientRect().left-e.getBoundingClientRect().left+e.scrollLeft;e.scrollLeft=Math.max(0,n-(e.clientWidth-t.offsetWidth)/2)}this.focusPanelAfterUpdate&&(this.focusPanelAfterUpdate=!1,this.panel?.focus({preventScroll:!1}))}progressText(){let e=this.steps[this.currentIndex],t=this.steps.filter(e=>!this.isSkipped(e)),n=t.indexOf(e)+1;return this.progressLabel.replace(`{current}`,String(n||1)).replace(`{total}`,String(t.length)).replace(`{label}`,e?.label??``)}stateText(e){return e===`done`?this.doneLabel:e===`error`?this.errorLabel:e===`skipped`?this.skippedLabel:``}renderMarker(e,t){let n=e===`done`?mu:e===`error`?`!`:e===`skipped`?`–`:t+1;return E`<span part="marker" class="marker" ?data-error=${e===`current`&&this.steps[t]?.state===`error`} aria-hidden="true">${n}</span>`}renderStepItem(e,t){let n=this.view(t),r=this.canOpen(t),i=this.stateText(n),a=this.layout===`rail`&&(n===`done`||n===`error`)&&e.summary,o=E`
            ${this.renderMarker(n,t)}
            <span class="text">
                <span class="label">${e.label}</span>
                ${a?E`<span part="summary" class="summary">${e.summary}</span>`:O}
            </span>
            ${i?E`<span class="sr-only">, ${i}</span>`:O}
        `;return E`
            <li
                part="step"
                class="step"
                data-view=${n}
                aria-current=${n===`current`?`step`:O}
            >
                ${r?E`<button type="button" class="step-target" @click=${()=>this.goTo(this.stepValue(e,t))}>${o}</button>`:E`<span class="step-target">${o}</span>`}
            </li>
        `}renderStepList(){return E`
            <ol part="steps" class="steps" aria-label=${this.heading||O}>
                ${this.steps.map((e,t)=>this.renderStepItem(e,t))}
            </ol>
        `}renderHeading(e,t){return E`<div part="heading" class="heading" role="heading" aria-level=${this.headingLevel} id=${t??O}>${e}</div>`}renderFooter(){if(this.hideFooter)return O;let e=this.steps[this.currentIndex]?.nextLabel||(this.isLast?this.finishLabel:this.nextLabel);return E`
            <div part="footer" class="footer">
                <div class="footer-start">
                    ${this.isFirst?O:E`<pk-button class="back" @click=${()=>this.back()}>${this.backLabel}</pk-button>`}
                    ${this.hasSlotController.test(`footer-start`)?E`<slot name="footer-start"></slot>`:O}
                </div>
                <div class="footer-end">
                    ${this.cancelLabel?E`<pk-button class="cancel" variant="transparent" @click=${()=>this.cancel()}>${this.cancelLabel}</pk-button>`:O}
                    <pk-button class="next" variant="primary" ?loading=${this.loading} @click=${()=>this.next()}>${e}</pk-button>
                </div>
            </div>
        `}renderPanel(e){return E`
            <div part="panel" class="panel" role="group" tabindex="-1" aria-labelledby=${e}>
                <slot @slotchange=${this.handleSlotChange}></slot>
            </div>
        `}render(){let e=this.steps[this.currentIndex],t=`${this.baseId}-heading`;return this.layout===`compact`?E`
                <div part="base" class="base">
                    <div part="header" class="header">
                        <div class="header-row">
                            ${this.renderHeading(this.heading||e?.label||``,t)}
                            <span class="progress-text" aria-live="polite">${this.progressText()}${this.heading&&e?E` · ${e.label}`:O}</span>
                        </div>
                        <div part="progress" class="progress" aria-hidden="true">
                            ${this.steps.filter(e=>!this.isSkipped(e)).map(e=>E`<i data-view=${this.view(this.steps.indexOf(e))}></i>`)}
                        </div>
                    </div>
                    ${this.renderPanel(t)}
                    ${this.renderFooter()}
                </div>
            `:this.layout===`rail`?E`
                <div part="base" class="base">
                    <nav class="rail">${this.renderStepList()}</nav>
                    <div class="main">
                        <div part="header" class="header">
                            <span class="progress-text">${this.progressText()}</span>
                            ${this.renderHeading(e?.label??``,t)}
                        </div>
                        ${this.renderPanel(t)}
                        ${this.renderFooter()}
                    </div>
                </div>
            `:E`
            <div part="base" class="base">
                <nav class="stepper">${this.renderStepList()}</nav>
                <span class="sr-only" id=${t}>${e?.label??``}, ${this.progressText()}</span>
                ${this.renderPanel(t)}
                ${this.renderFooter()}
            </div>
        `}};j([M({reflect:!0})],V.prototype,`layout`,void 0),j([M({reflect:!0})],V.prototype,`value`,void 0),j([M({reflect:!0})],V.prototype,`navigation`,void 0),j([M()],V.prototype,`heading`,void 0),j([M({type:Number,attribute:`heading-level`})],V.prototype,`headingLevel`,void 0),j([M({type:Boolean,reflect:!0})],V.prototype,`submit`,void 0),j([M()],V.prototype,`form`,void 0),j([M({attribute:`action-name`})],V.prototype,`actionName`,void 0),j([M({type:Boolean,attribute:`hide-footer`,reflect:!0})],V.prototype,`hideFooter`,void 0),j([M({type:Boolean,reflect:!0})],V.prototype,`loading`,void 0),j([M({attribute:`back-label`})],V.prototype,`backLabel`,void 0),j([M({attribute:`next-label`})],V.prototype,`nextLabel`,void 0),j([M({attribute:`finish-label`})],V.prototype,`finishLabel`,void 0),j([M({attribute:`cancel-label`})],V.prototype,`cancelLabel`,void 0),j([M({attribute:`progress-label`})],V.prototype,`progressLabel`,void 0),j([M({attribute:`done-label`})],V.prototype,`doneLabel`,void 0),j([M({attribute:`error-label`})],V.prototype,`errorLabel`,void 0),j([M({attribute:`skipped-label`})],V.prototype,`skippedLabel`,void 0),j([N()],V.prototype,`steps`,void 0),j([P(`.panel`)],V.prototype,`panel`,void 0),V=j([k(`pk-wizard`)],V);var hu=new Set(`and.as.autoescape.block.do.else.elseif.embed.endautoescape.endblock.endembed.endfor.endif.endmacro.endpaginate.endset.endwith.extends.for.from.if.import.in.include.is.macro.not.only.or.paginate.set.with`.split(`.`)),gu=new Set([`true`,`false`,`null`,`none`]),_u=e=>{let t=/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(\s+)|(\?\?|[^\s\w'"])|([\s\S])/gy,n=[],r;for(;r=t.exec(e);)n.push(r);let i=(e,t)=>{let r=e+t;for(;n[r]?.[4];)r+=t;return n[r]?.[0]};return n.map((e,t)=>{let[n,r,a,o,s]=e;if(r)return[i(t,1)===`:`?`property`:`string`,n];if(a)return[`number`,n];if(s)return[``,n];if(o){let e=i(t,-1),r=i(t,1);return gu.has(o)?[`number`,n]:hu.has(o)&&e!==`.`?[`keyword`,n]:r===`:`?[`property`,n]:e===`|`||r===`(`?[`function`,n]:[``,n]}return[e[6]?``:`punctuation`,n]})},vu=(e,t={inTag:!1,quote:``})=>{let n=[],r=/(<!--[\s\S]*?-->)|(<\/?|<!)([\w-]+)|(\/?>)|([\w:@.-]+)(?==)|("[^"]*"|'[^']*'|["'])|(=)|(\s+|[^<>="'\s]+|[\s\S])/gy,i;if(t.quote){let i=e.indexOf(t.quote);if(i===-1)return[[`string`,e]];n.push([`string`,e.slice(0,i+1)]),t.quote=``,r.lastIndex=i+1}for(;i=r.exec(e);){let[r,a,o,s,c,l,u,d]=i;if(a)n.push([`comment`,r]);else if(o)n.push([`delimiter`,o],[`keyword`,s]),t.inTag=!0;else if(c&&t.inTag)n.push([`delimiter`,c]),t.inTag=!1;else if(l&&t.inTag)n.push([`property`,l]);else if(u&&t.inTag){if(u.length===1){n.push([`string`,e.slice(i.index)]),t.quote=u;break}n.push([`string`,u])}else d&&t.inTag?n.push([`punctuation`,d]):n.push([``,r])}return n},yu={twig:e=>{let t=[],n={inTag:!1,quote:``},r=/\{#[\s\S]*?#\}|(\{[{%][-~]?)([\s\S]*?)([-~]?[}%]\})/g,i=0,a;for(;a=r.exec(e);)t.push(...vu(e.slice(i,a.index),n)),a[0].startsWith(`{#`)?t.push([`comment`,a[0]]):t.push([`delimiter`,a[1]],..._u(a[2]),[`delimiter`,a[3]]),i=r.lastIndex;return t.push(...vu(e.slice(i),n)),t},html:e=>vu(e),json:_u,shell:e=>{let t=[],n=/(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\n)|([ \t]+)|(&&|\|\||[|;])|(--?[\w-]+)|([^\s"'|;&#]+|[\s\S])/gy,r=!0,i;for(;i=n.exec(e);){let[e,n,a,o,s,c,l]=i;n&&(t.length===0||/\s$/.test(t[t.length-1][1]))?t.push([`comment`,e]):a?(t.push([`string`,e]),r=!1):o||s?(t.push([``,e]),r||=!!o):c?(t.push([`punctuation`,e]),r=!0):l&&!r?t.push([`property`,e]):(t.push([r?`keyword`:``,e]),r=!1)}return t},http:e=>{let t=e.indexOf(`
`),n=t===-1?e:e.slice(0,t),r=t===-1?``:e.slice(t),i=/^(\s*)([A-Z]+)(\s+)(\S*)([\s\S]*)$/.exec(n);if(!i)return[[``,e]];let[,a,o,s,c,l]=i,[u,d]=c.split(/\?(.*)/s),f=[[``,a],[`keyword`,o],[``,s],[``,u]];return d!==void 0&&(f.push([`punctuation`,`?`]),d.split(`&`).forEach((e,t)=>{t>0&&f.push([`punctuation`,`&`]);let n=e.indexOf(`=`);n===-1?f.push([`property`,e]):f.push([`property`,e.slice(0,n)],[`punctuation`,`=`],[`string`,e.slice(n+1)])})),f.push([``,l+r]),f},text:e=>[[``,e]]};function bu(e,t){return(yu[t]??yu.text)(e.replace(/\r\n?/g,`
`)).filter(([,e])=>e!==``)}function xu(e,t){let n=[[]];for(let[r,i]of bu(e,t))i.split(`
`).forEach((e,t)=>{t>0&&n.push([]),e&&n[n.length-1].push([r,e])});return n.map(e=>({indent:[.../^[ \t]*/.exec(e.map(([,e])=>e).join(``))?.[0]??``].reduce((e,t)=>e+(t===`	`?4:1),0),tokens:e}))}var Su=T`
    @layer pk-component {
        /*
         * Dark is the default in both control panel themes, so generated code always reads as a code sample. Each
         * appearance sets its own syntax colours on the host, where page CSS on the element can override them.
         */
        :host {
            --pk-code-block-background: var(--pk-color-gray-900, hsl(210, 24%, 16%));
            --pk-code-block-color: #dfe6ee;
            --pk-code-block-border-color: transparent;
            --pk-code-block-radius: 6px;
            --pk-code-block-header-background: hsl(210, 24%, 13%);
            --pk-code-block-header-color: #9fb0c2;
            --pk-code-block-header-rule: rgba(255, 255, 255, 0.08);
            --pk-code-block-scrollbar: rgba(255, 255, 255, 0.22);
            --pk-code-block-copy-tint: hsl(211, 35%, 62%);
            --pk-code-block-focus: #7dd3fc;
            --pk-syntax-keyword: #c4b5fd;
            --pk-syntax-string: #86efac;
            --pk-syntax-property: #93c5fd;
            --pk-syntax-number: #fcd34d;
            --pk-syntax-function: #7dd3fc;
            --pk-syntax-delimiter: #fda4af;
            --pk-syntax-punctuation: #94a3b8;
            --pk-syntax-comment: #8b9bb0;

            display: block;
            min-width: 0;
            font-size: var(--pk-font-size-base, 14px);
        }

        :host([appearance='light']) {
            --pk-code-block-background: var(--pk-color-white, #fff);
            --pk-code-block-color: var(--pk-color-gray-800, hsl(209, 20%, 25%));
            --pk-code-block-border-color: var(--pk-color-gray-200, hsl(212, 30%, 85%));
            --pk-code-block-header-background: var(--pk-color-gray-50, hsl(212, 60%, 97%));
            --pk-code-block-header-color: var(--pk-color-gray-600, hsl(209, 14%, 37%));
            --pk-code-block-header-rule: var(--pk-color-gray-200, hsl(212, 30%, 85%));
            --pk-code-block-scrollbar: rgba(31, 41, 51, 0.25);
            --pk-code-block-focus: var(--pk-color-sky-600, #0284c7);
            --pk-syntax-keyword: #6d28d9;
            --pk-syntax-string: #15803d;
            --pk-syntax-property: #1d4ed8;
            --pk-syntax-number: #b45309;
            --pk-syntax-function: #0e7490;
            --pk-syntax-delimiter: #be123c;
            --pk-syntax-punctuation: #64748b;
            --pk-syntax-comment: #6b7785;
        }

        :host([hidden]) {
            display: none;
        }

        .base {
            position: relative;
            border-radius: var(--pk-code-block-radius);
            background: var(--pk-code-block-background);
            box-shadow: inset 0 0 0 1px var(--pk-code-block-border-color);
            color: var(--pk-code-block-color);
        }

        .header {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-sizing: border-box;
            height: 34px;
            padding: 0 5px 0 14px;
            border-bottom: 1px solid var(--pk-code-block-header-rule);
            border-radius: var(--pk-code-block-radius) var(--pk-code-block-radius) 0 0;
            background: var(--pk-code-block-header-background);
            color: var(--pk-code-block-header-color);
            font: 12px/1 var(--pk-font-family-mono);
        }

        .label {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .scroll {
            max-height: var(--pk-code-block-max-height, none);
            overflow: auto;
            border-radius: var(--pk-code-block-radius);
            scrollbar-width: thin;
            scrollbar-color: var(--pk-code-block-scrollbar) transparent;
        }

        .has-header .scroll {
            border-radius: 0 0 var(--pk-code-block-radius) var(--pk-code-block-radius);
        }

        .scroll:focus-visible {
            outline: 2px solid var(--pk-code-block-focus);
            outline-offset: 2px;
        }

        /* Inline-block grows to the longest line, so the right padding still shows at the end of a scroll. */
        .code {
            display: inline-block;
            box-sizing: border-box;
            min-width: 100%;
            margin: 0;
            padding: 10px 14px;
            font-family: var(--pk-font-family-mono);
            font-size: var(--pk-font-size-mono);
            line-height: 1.55;
            white-space: pre;
            tab-size: 4;
            vertical-align: top;
        }

        /* Room for the corner copy button at the end of the first line. */
        .code.has-copy {
            padding-inline-end: 46px;
        }

        .line {
            display: block;
            min-height: 1.55em;
        }

        /*
         * Wrapped lines hang 2ch past their own indent, so a wrapped line doesn't read as a new one. A float keeps the
         * first lines clear of the corner button, rather than narrowing every line.
         */
        :host([wrap]) .code {
            display: block;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        :host([wrap]) .code.has-copy {
            padding-inline-end: 14px;
        }

        :host([wrap]) .code.has-copy::before {
            content: '';
            float: inline-end;
            width: 34px;
            height: 26px;
        }

        :host([wrap]) .line {
            padding-inline-start: calc(var(--pk-code-block-indent, 0ch) + 2ch);
            text-indent: calc(-1 * (var(--pk-code-block-indent, 0ch) + 2ch));
        }

        /* Fades code under the copy button while there's more to scroll, and hides at the end. */
        .fade {
            position: absolute;
            inset-block: 0;
            inset-inline-end: 0;
            width: 56px;
            border-start-end-radius: var(--pk-code-block-radius);
            border-end-end-radius: var(--pk-code-block-radius);
            background: linear-gradient(to right, transparent, var(--pk-code-block-background) 80%);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.15s;
        }

        .has-header .fade {
            inset-block-start: 34px;
            border-start-end-radius: 0;
        }

        .has-more .fade {
            opacity: 1;
        }

        .copy {
            position: absolute;
            z-index: 1;
            inset-block-start: 5px;
            inset-inline-end: 5px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            box-sizing: border-box;
            height: 28px;
            min-width: 28px;
            margin: 0;
            padding: 0 6px;
            border: 1px solid color-mix(in srgb, var(--pk-code-block-background) 70%, var(--pk-code-block-copy-tint));
            border-radius: 5px;
            background: color-mix(in srgb, var(--pk-code-block-background) 90%, var(--pk-code-block-copy-tint));
            color: #b4c2d1;
            font: 600 12px/1 var(--pk-font-family);
            cursor: pointer;
            transition:
                background-color 0.12s,
                border-color 0.12s,
                color 0.12s;
        }

        .header .copy {
            position: static;
        }

        .copy svg {
            flex: none;
            width: 14px;
            height: 14px;
            fill: currentColor;
        }

        .copy:hover {
            border-color: color-mix(in srgb, var(--pk-code-block-background) 55%, var(--pk-code-block-copy-tint));
            background: color-mix(in srgb, var(--pk-code-block-background) 80%, var(--pk-code-block-copy-tint));
            color: #e6edf5;
        }

        .copy:focus-visible {
            outline: 2px solid var(--pk-code-block-focus);
            outline-offset: 1px;
        }

        .copy--copied,
        .copy--copied:hover {
            padding: 0 8px 0 7px;
            border-color: rgba(134, 239, 172, 0.4);
            background: color-mix(in srgb, var(--pk-code-block-background) 84%, #86efac);
            color: #a7f3c4;
        }

        .copy--failed,
        .copy--failed:hover {
            padding: 0 8px 0 7px;
            border-color: rgba(253, 164, 175, 0.45);
            background: color-mix(in srgb, var(--pk-code-block-background) 84%, #fda4af);
            color: #fecdd3;
        }

        .header .copy {
            padding: 0 8px 0 7px;
        }

        .copy-text {
            white-space: nowrap;
        }

        :host([appearance='light']) .copy {
            border-color: var(--pk-color-gray-200);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-600);
        }

        :host([appearance='light']) .copy:hover {
            border-color: var(--pk-color-gray-300);
            background: var(--pk-color-gray-50);
            color: var(--pk-color-gray-900);
        }

        :host([appearance='light']) .copy--copied,
        :host([appearance='light']) .copy--copied:hover {
            border-color: #86efac;
            background: #f0fdf4;
            color: #15803d;
        }

        :host([appearance='light']) .copy--failed,
        :host([appearance='light']) .copy--failed:hover {
            border-color: #fda4af;
            background: #fff1f2;
            color: #be123c;
        }

        .t-keyword {
            color: var(--pk-syntax-keyword);
        }

        .t-string {
            color: var(--pk-syntax-string);
        }

        .t-property {
            color: var(--pk-syntax-property);
        }

        .t-number {
            color: var(--pk-syntax-number);
        }

        .t-function {
            color: var(--pk-syntax-function);
        }

        .t-delimiter {
            color: var(--pk-syntax-delimiter);
        }

        .t-punctuation {
            color: var(--pk-syntax-punctuation);
        }

        .t-comment {
            color: var(--pk-syntax-comment);
            font-style: italic;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }

        @media (prefers-reduced-motion: reduce) {
            .fade,
            .copy {
                transition: none;
            }
        }
    }
`,Cu={idle:C(w.copy),copied:C(w.check),failed:C(w.circleExclamation)},wu=2e3;function Tu(){let e=navigator.userAgentData?.platform??navigator.platform??``;return/mac|iphone|ipad|ipod/i.test(e)?`⌘C`:`Ctrl+C`}function Eu(e){let t=e.replace(/\r\n?/g,`
`).replace(/^(?:[ \t]*\n)+/,``).replace(/\s+$/,``).split(`
`),n=t.filter(e=>e.trim()).map(e=>/^[ \t]*/.exec(e)?.[0].length??0),r=n.length?Math.min(...n):0;return t.map(e=>e.slice(Math.min(r,/^[ \t]*/.exec(e)?.[0].length??0))).join(`
`)}var H=class extends A{constructor(...e){super(...e),this.code=``,this.language=`text`,this.appearance=`dark`,this.wrap=!1,this.label=``,this.maxHeight=``,this.hideCopy=!1,this.regionLabel=`Code`,this.copyLabel=`Copy`,this.copiedLabel=`Copied`,this.copyFailedLabel=``,this.copyState=`idle`,this.textContentCode=``,this.hasMore=!1,this.lines=[],this.linesKey=``,this.textObserver=new MutationObserver(()=>this.readTextContent()),this.resizeObserver=new ResizeObserver(()=>this.updateOverflow()),this.updateOverflow=()=>{let e=this.scrollRegion;this.hasMore=!!(e&&!this.wrap&&e.scrollLeft+e.clientWidth<e.scrollWidth-1)}}static{this.styles=Su}get value(){return this.code||this.textContentCode}connectedCallback(){super.connectedCallback(),this.readTextContent(),this.textObserver.observe(this,{characterData:!0,childList:!0,subtree:!0})}disconnectedCallback(){this.textObserver.disconnect(),this.resizeObserver.disconnect(),window.clearTimeout(this.resultTimer),super.disconnectedCallback()}firstUpdated(){let e=this.scrollRegion;e&&this.resizeObserver.observe(e)}updated(e){(e.has(`code`)||e.has(`wrap`)||e.has(`language`)||e.has(`textContentCode`))&&this.updateOverflow()}async copy(){let e=this.value;window.clearTimeout(this.resultTimer);try{if(!e)throw Error(`Nothing to copy.`);await eo(e),this.copyState=`copied`,this.dispatchEvent(new Ta(e))}catch{this.copyState=`failed`,this.selectCode(),this.dispatchEvent(new Ea)}this.resultTimer=window.setTimeout(()=>{this.copyState=`idle`},wu)}get scrollRegion(){return this.renderRoot.querySelector(`.scroll`)}readTextContent(){this.textContentCode=Eu(this.textContent??``)}selectCode(){let e=this.renderRoot.querySelector(`code`),t=window.getSelection();if(!e||!t)return;let n=document.createRange();n.selectNodeContents(e),t.removeAllRanges(),t.addRange(n)}get highlightedLines(){let e=`${this.language}\0${this.value}`;return e!==this.linesKey&&(this.linesKey=e,this.lines=xu(this.value,this.language)),this.lines}renderCopyButton(){if(this.hideCopy)return O;let e=this.copyFailedLabel||`Press ${Tu()}`,t=(this.copyState===`copied`?this.copiedLabel:this.copyState===`failed`?e:``)||(this.label?this.copyLabel:``);return E`<button
            part="copy-button"
            class="copy copy--${this.copyState}"
            type="button"
            aria-label=${this.copyLabel}
            title=${this.copyLabel}
            @click=${this.copy}
        >${ho(Cu[this.copyState])}${t?E`<span class="copy-text" aria-hidden="true">${t}</span>`:O}</button>`}render(){let e=this.copyState===`copied`?this.copiedLabel:this.copyState===`failed`?this.copyFailedLabel||`Press ${Tu()}`:``,t=!!this.label,n=this.maxHeight?`max-height: ${this.maxHeight}`:O;return E`<div part="base" class="base ${t?`has-header`:``} ${this.hasMore?`has-more`:``}">
            ${t?E`<div part="header" class="header"><span part="label" class="label">${this.label}</span>${this.renderCopyButton()}</div>`:O}
            <div
                part="scroll"
                class="scroll"
                tabindex="0"
                role="region"
                aria-label=${this.label||this.regionLabel}
                style=${n}
                @scroll=${this.updateOverflow}
            ><pre part="code" class="code ${t||this.hideCopy?``:`has-copy`}"><code>${this.highlightedLines.map(e=>E`<span class="line" style="--pk-code-block-indent: ${e.indent}ch">${e.tokens.map(([e,t])=>e?E`<span class="t-${e}">${t}</span>`:t)}</span>`)}</code></pre></div>
            ${t?O:this.renderCopyButton()}
            <div class="fade" aria-hidden="true"></div>
            <span class="sr-only" role="status">${e}</span>
        </div>`}};j([M()],H.prototype,`code`,void 0),j([M({reflect:!0})],H.prototype,`language`,void 0),j([M({reflect:!0})],H.prototype,`appearance`,void 0),j([M({type:Boolean,reflect:!0})],H.prototype,`wrap`,void 0),j([M()],H.prototype,`label`,void 0),j([M({attribute:`max-height`})],H.prototype,`maxHeight`,void 0),j([M({type:Boolean,attribute:`hide-copy`,reflect:!0})],H.prototype,`hideCopy`,void 0),j([M({attribute:`region-label`})],H.prototype,`regionLabel`,void 0),j([M({attribute:`copy-label`})],H.prototype,`copyLabel`,void 0),j([M({attribute:`copied-label`})],H.prototype,`copiedLabel`,void 0),j([M({attribute:`copy-failed-label`})],H.prototype,`copyFailedLabel`,void 0),j([N()],H.prototype,`copyState`,void 0),j([N()],H.prototype,`textContentCode`,void 0),j([N()],H.prototype,`hasMore`,void 0),H=j([k(`pk-code-block`)],H);function ed(e){let t=e.split(`-`)[0];return t===`inline-start`?`left`:t===`inline-end`?`right`:t===`top`||t===`bottom`||t===`left`||t===`right`?t:`bottom`}function td(e,t,n,r,i){let a=ed(e),o=t.x+t.width/2-n.x,s=t.y+t.height/2-n.y;return Math.abs(i?.y??0)>r&&(a===`top`||a===`bottom`)?`${o}px ${t.y+t.height/2-n.y}px`:{top:`${o}px calc(100% + ${r}px)`,bottom:`${o}px ${-r}px`,left:`calc(100% + ${r}px) ${s}px`,right:`${-r}px ${s}px`}[a]}function nd(e,t){t?e.setAttribute(`data-side`,ed(t)):e.removeAttribute(`data-side`)}function rd(e,t,n=100,r){let i=()=>e.getAttribute(`data-current-placement`)??t;return!r?.requireEvent&&e.hasAttribute(`data-current-placement`)?Promise.resolve(i()):new Promise(t=>{let a=!1,o=()=>{a||(a=!0,t(i()))};e.addEventListener(`pk-reposition`,o,{once:!0}),r?.requireEvent||requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.hasAttribute(`data-current-placement`)&&o()})}),window.setTimeout(o,n)})}var id=globalThis.HTMLElement!==void 0&&Object.prototype.hasOwnProperty.call(globalThis.HTMLElement.prototype,`popover`),ad=Math.min,od=Math.max,sd=Math.round,cd=Math.floor,ld=e=>({x:e,y:e}),ud={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function dd(e,t,n){return od(e,ad(t,n))}function fd(e,t){return typeof e==`function`?e(t):e}function pd(e){return e.split(`-`)[0]}function md(e){return e.split(`-`)[1]}function hd(e){return e===`x`?`y`:`x`}function gd(e){return e===`y`?`height`:`width`}function _d(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function vd(e){return hd(_d(e))}function yd(e,t,n){n===void 0&&(n=!1);let r=md(e),i=vd(e),a=gd(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=tf(o)),[o,tf(o)]}function bd(e){let t=tf(e);return[xd(e),t,xd(t)]}function xd(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var Sd=[`left`,`right`],Cd=[`right`,`left`],wd=[`top`,`bottom`],Td=[`bottom`,`top`];function Ed(e,t,n){switch(e){case`top`:case`bottom`:return n?t?Cd:Sd:t?Sd:Cd;case`left`:case`right`:return t?wd:Td;default:return[]}}function ef(e,t,n,r){let i=md(e),a=Ed(pd(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(xd)))),a}function tf(e){let t=pd(e);return ud[t]+e.slice(t.length)}function nf(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function rf(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:nf(e)}function af(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function of(e,t,n){let{reference:r,floating:i}=e,a=_d(t),o=vd(t),s=gd(o),c=pd(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=md(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function sf(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=fd(t,e),p=rf(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=af(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=af(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var cf=50,lf=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:sf},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=of(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<cf&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=of(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},uf=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=fd(e,t)||{};if(l==null)return{};let d=rf(u),f={x:n,y:r},p=vd(i),m=gd(p),h=await o.getDimensions(l),g=p===`y`,_=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,b=a.reference[m]+a.reference[p]-f[p]-a.floating[m],x=f[p]-a.reference[p],ee=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),S=ee?ee[y]:0;S&&await(o.isElement==null?void 0:o.isElement(ee))||(S=s.floating[y]||a.floating[m]);let te=b/2-x/2,ne=S/2-h[m]/2-1,re=ad(d[_],ne),ie=ad(d[v],ne),ae=S-h[m]-ie,oe=S/2-h[m]/2+te,se=dd(re,oe,ae),ce=!c.arrow&&md(i)!=null&&oe!==se&&a.reference[m]/2-(oe<re?re:ie)-h[m]/2<0,le=ce?oe<re?oe-re:oe-ae:0;return{[p]:f[p]+le,data:{[p]:se,centerOffset:oe-se-le,...ce&&{alignmentOffset:le}},reset:ce}}}),df=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=fd(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=pd(r),_=_d(o),v=pd(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[tf(o)]:bd(o)),x=p!==`none`;!d&&x&&b.push(...ef(o,m,p,y));let ee=[o,...b],S=await s.detectOverflow(t,h),te=[],ne=i.flip?.overflows||[];if(l&&te.push(S[g]),u){let e=yd(r,a,y);te.push(S[e[0]],S[e[1]])}if(ne=[...ne,{placement:r,overflows:te}],!te.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=ee[e];if(t&&(u!==`alignment`||_===_d(t)||ne.every(e=>_d(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:ne},reset:{placement:t}};let n=ne.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=ne.filter(e=>{if(x){let t=_d(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},ff=new Set([`left`,`top`]);async function pf(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=pd(n),s=md(n),c=_d(n)===`y`,l=ff.has(o)?-1:1,u=a&&c?-1:1,d=fd(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var mf=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await pf(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},hf=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=fd(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=_d(i),p=hd(f),m=u[p],h=u[f],g=(e,t)=>dd(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}},gf=function(e){return e===void 0&&(e={}),{name:`size`,options:e,async fn(t){let{placement:n,rects:r,platform:i,elements:a}=t,{apply:o=()=>{},...s}=fd(e,t),c=await i.detectOverflow(t,s),l=pd(n),u=md(n),d=_d(n)===`y`,{width:f,height:p}=r.floating,m,h;l===`top`||l===`bottom`?(m=l,h=u===(await(i.isRTL==null?void 0:i.isRTL(a.floating))?`start`:`end`)?`left`:`right`):(h=l,m=u===`end`?`top`:`bottom`);let g=p-c.top-c.bottom,_=f-c.left-c.right,v=ad(p-c[m],g),y=ad(f-c[h],_),b=t.middlewareData.shift,x=!b,ee=v,S=y;b!=null&&b.enabled.x&&(S=_),b!=null&&b.enabled.y&&(ee=g),x&&!u&&(d?S=f-2*od(c.left,c.right):ee=p-2*od(c.top,c.bottom)),await o({...t,availableWidth:S,availableHeight:ee});let te=await i.getDimensions(a.floating);return f!==te.width||p!==te.height?{reset:{rects:!0}}:{}}}};function _f(){return typeof window<`u`}function vf(e){return xf(e)?(e.nodeName||``).toLowerCase():`#document`}function yf(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function bf(e){return((xf(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function xf(e){return _f()?e instanceof Node||e instanceof yf(e).Node:!1}function Sf(e){return _f()?e instanceof Element||e instanceof yf(e).Element:!1}function Cf(e){return _f()?e instanceof HTMLElement||e instanceof yf(e).HTMLElement:!1}function wf(e){return!_f()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof yf(e).ShadowRoot}function Tf(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=lp(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Ef(e){return/^(table|td|th)$/.test(vf(e))}function ep(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var tp=/transform|translate|scale|rotate|perspective|filter/,np=/paint|layout|strict|content/,rp=e=>!!e&&e!==`none`,ip;function ap(e){let t=Sf(e)?lp(e):e;return rp(t.transform)||rp(t.translate)||rp(t.scale)||rp(t.rotate)||rp(t.perspective)||!sp()&&(rp(t.backdropFilter)||rp(t.filter))||tp.test(t.willChange||``)||np.test(t.contain||``)}function op(e){let t=dp(e);for(;Cf(t)&&!cp(t);){if(ap(t))return t;if(ep(t))return null;t=dp(t)}return null}function sp(){return ip??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`)}function cp(e){return/^(html|body|#document)$/.test(vf(e))}function lp(e){return yf(e).getComputedStyle(e)}function up(e){return Sf(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function dp(e){if(vf(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||wf(e)&&e.host||bf(e);return wf(t)?t.host:t}function fp(e){let t=dp(e);return cp(t)?(e.ownerDocument||e).body:Cf(t)&&Tf(t)?t:fp(t)}function pp(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=fp(e),i=r===e.ownerDocument?.body,a=yf(r);if(i){let e=mp(a);return t.concat(a,a.visualViewport||[],Tf(r)?r:[],e&&n?pp(e):[])}return t.concat(r,pp(r,[],n))}function mp(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function hp(e){let t=lp(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=Cf(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=sd(n)!==a||sd(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function gp(e){return Sf(e)?e:e.contextElement}function _p(e){let t=gp(e);if(!Cf(t))return ld(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=hp(t),o=(a?sd(n.width):n.width)/r,s=(a?sd(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var vp=ld(0);function yp(e){let t=yf(e);return!sp()||!t.visualViewport?vp:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function bp(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===yf(e)}function xp(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=gp(e),o=ld(1);t&&(r?Sf(r)&&(o=_p(r)):o=_p(e));let s=bp(a,n,r)?yp(a):ld(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=yf(a),t=Sf(r)?yf(r):r,n=e,i=mp(n);for(;i&&t!==n;){let e=_p(i),t=i.getBoundingClientRect(),r=lp(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=yf(i),i=mp(n)}}return af({width:u,height:d,x:c,y:l})}function Sp(e,t){let n=up(e).scrollLeft;return t?t.left+n:xp(bf(e)).left+n}function Cp(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-Sp(e,n),y:n.top+t.scrollTop}}function wp(e){let t=up(e),n=e.ownerDocument.body,r=od(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=od(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+Sp(e),o=-t.scrollTop;return lp(n).direction===`rtl`&&(a+=od(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}function Tp(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=yf(e),a=bf(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!sp()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(Sp(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=25&&(s-=o)}return{width:s,height:c,x:l,y:u}}function Ep(e,t){let n=xp(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=_p(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function em(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=Tp(e,n,t);else if(t===`document`)r=wp(bf(e));else if(Sf(t))r=Ep(t,n);else{let n=yp(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return af(r)}function tm(e,t){let n=t.get(e);if(n)return n;let r=pp(e,[],!1).filter(e=>Sf(e)&&vf(e)!==`body`),i=null,a=lp(e).position===`fixed`,o=a?dp(e):e;for(;Sf(o)&&!cp(o);){let e=lp(o),t=ap(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=dp(o)}return t.set(e,r),r}function nm(e,t,n){let r=Cf(t),i=bf(t),a=n===`fixed`,o=xp(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=ld(0);if((r||!a)&&((vf(t)!==`body`||Tf(i))&&(s=up(t)),r)){let e=xp(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=Sp(i));let l=i&&!r&&!a?Cp(i,s):ld(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function rm(e){return lp(e).position===`static`}function im(e,t){if(!Cf(e)||lp(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return bf(e)===n&&(n=n.ownerDocument.body),n}function am(e,t){let n=yf(e);if(ep(e))return n;if(!Cf(e)){let t=dp(e);for(;t&&!cp(t);){if(Sf(t)&&!rm(t))return t;t=dp(t)}return n}let r=im(e,t);for(;r&&Ef(r)&&rm(r);)r=im(r,t);return r&&cp(r)&&rm(r)&&!ap(r)?n:r||op(e)||n}var om={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=bf(r),s=t?ep(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=ld(1),u=ld(0),d=Cf(r);if((d||!a)&&((vf(r)!==`body`||Tf(o))&&(c=up(r)),d)){let e=xp(r);l=_p(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?Cp(o,c):ld(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}},getDocumentElement:bf,getClippingRect:function(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?ep(t)?[]:tm(t,this._c):[].concat(n),r],o=em(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=em(t,a[e],i);s=od(n.top,s),c=ad(n.right,c),l=ad(n.bottom,l),u=od(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}},getOffsetParent:am,getElementRects:async function(e){let t=this.getOffsetParent||am,n=await(0,this.getDimensions)(e.floating);return{reference:nm(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(e){return e.getClientRects?Array.from(e.getClientRects()):[]},getDimensions:function(e){let{width:t,height:n}=hp(e);return{width:t,height:n}},getScale:_p,isElement:Sf,isRTL:function(e){return lp(e).direction===`rtl`}};function sm(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function cm(e,t,n){let r=null,i,a=bf(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=cd(d),h=cd(a.clientWidth-(u+f)),g=cd(a.clientHeight-(d+p)),_=cd(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:od(0,ad(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!sm(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=yf(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function lm(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=gp(e),u=i||a?[...l?pp(l):[],...t?pp(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?cm(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?xp(e):null;function g(){let t=xp(e);h&&!sm(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return c&&g(),n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var um=mf,dm=hf,fm=df,pm=gf,mm=uf,hm=(e,t,n)=>{let r=new Map,i=n??{},a={...om,...i.platform,_c:r};return lf(e,t,{...i,platform:a})};function gm(e){return vm(e)}function _m(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function vm(e){for(let t=e;t;t=_m(t))if(t instanceof Element&&getComputedStyle(t).display===`none`)return null;for(let t=_m(e);t;t=_m(t)){if(!(t instanceof Element))continue;let e=getComputedStyle(t);if(e.display!==`contents`&&(e.position!==`static`||ap(e)||t.tagName===`BODY`))return t}return null}function ym(e,t){if(!t)return null;let n=e.getRootNode();if(n instanceof Document||n instanceof ShadowRoot){let e=n.getElementById(t);if(e)return e}return e.ownerDocument.getElementById(t)}var bm=class extends Event{constructor(){super(`pk-reposition`,{bubbles:!0,cancelable:!1,composed:!0})}},xm=T`
    @layer pk-component {
        :host {
            display: contents;
        }

        .popup {
            position: absolute;
            isolation: isolate;
            width: max-content;
            z-index: var(--pk-popup-z-index, 1000);
            /* Never transition coordinates — flip would animate the jump. */
            transition: none;

            /* Reset UA styles for [popover] — see  pk-popup. */
            inset: unset;
            padding: unset;
            margin: unset;
            height: unset;
            color: unset;
            background: unset;
            border: unset;
            overflow: unset;
        }

        .popup-fixed {
            position: fixed;
        }

        .popup:not(.active) {
            display: none;
        }

        /* Prefer visibility over opacity so enter animations are not fighting a
         * 0→1 fade. Matches base-ui isPositioned / hide-until-placed.
         */
        .popup.active:not(.positioned) {
            visibility: hidden;
            pointer-events: none;
        }

        .popup.show {
            animation: pk-popup-surface-in 100ms ease-out;
        }

        .popup.hide {
            animation: pk-popup-surface-out 100ms ease-in forwards;
        }

        @keyframes pk-popup-surface-in {
            from {
                opacity: 0;
                transform: scale(0.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes pk-popup-surface-out {
            from {
                opacity: 1;
                transform: scale(1);
            }

            to {
                opacity: 0;
                transform: scale(0.95);
            }
        }

        .arrow {
            position: absolute;
            width: var(--pk-popup-arrow-size, 6px);
            height: var(--pk-popup-arrow-size, 6px);
            rotate: 45deg;
            background: var(--pk-popup-arrow-color, var(--pk-color-white));
            z-index: 1;
        }

        .hover-bridge {
            position: fixed;
            z-index: calc(var(--pk-popup-z-index, 1000) - 1);
            inset: 0;
            clip-path: polygon(
                var(--pk-hover-bridge-top-left-x, 0) var(--pk-hover-bridge-top-left-y, 0),
                var(--pk-hover-bridge-top-right-x, 0) var(--pk-hover-bridge-top-right-y, 0),
                var(--pk-hover-bridge-bottom-right-x, 0) var(--pk-hover-bridge-bottom-right-y, 0),
                var(--pk-hover-bridge-bottom-left-x, 0) var(--pk-hover-bridge-bottom-left-y, 0)
            );
            pointer-events: auto;
        }

        .hover-bridge:not(.hover-bridge-visible) {
            display: none;
        }
    }
`;function Sm(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e}function Cm(e){return e||(id?`absolute`:`fixed`)}function wm(e,t){if(id&&!Sm(e)&&t===`scroll`)return pp(e).filter(e=>e instanceof Element)}var U=class extends A{constructor(...e){super(...e),this.anchor=``,this.active=!1,this.boundary=`viewport`,this.placement=`bottom-start`,this.distance=4,this.skidding=0,this.flip=!0,this.flipFallbackPlacements=``,this.flipFallbackStrategy=`best-fit`,this.flipPadding=8,this.shift=!0,this.shiftPadding=8,this.arrow=!1,this.arrowPlacement=`anchor`,this.arrowPadding=10,this.autoSizePadding=8,this.anchorTracking=!0,this.hoverBridge=!1,this.anchorElement=null,this.settlingInitialPosition=!1,this.settleGeneration=0,this.positionedHeight=0}static{this.styles=xm}disconnectedCallback(){this.stop(),super.disconnectedCallback()}updated(e){super.updated(e),e.has(`active`)&&(this.active?(this.resolveAnchor(),this.start()):this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&!e.has(`active`)&&this.reposition()}reposition(){this.settlingInitialPosition||this.repositionAsync()}async repositionAsync(e=!0){let t=this.popupElement,n=this.arrow?this.arrowElement:null;if(!this.active||!this.anchorElement||!t)return!1;t.offsetHeight!==this.positionedHeight&&t.style.removeProperty(`--pk-popup-available-height`);let r=wm(this.anchorElement,this.boundary),i=[um({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?i.push(pm({apply:({rects:e})=>{let n=this.sync===`width`||this.sync===`both`,r=this.sync===`height`||this.sync===`both`;t.style.width=n?`${e.reference.width}px`:``,t.style.height=r?`${e.reference.height}px`:``}})):(t.style.width=``,t.style.height=``),this.flip&&i.push(fm({boundary:r,fallbackPlacements:this.flipFallbackPlacements?this.flipFallbackPlacements.split(` `).map(e=>e.trim()).filter(Boolean):void 0,fallbackStrategy:this.flipFallbackStrategy===`best-fit`?`bestFit`:`initialPlacement`,padding:this.flipPadding})),this.shift&&i.push(dm({boundary:r,padding:this.shiftPadding})),this.autoSize?i.push(pm({boundary:r,padding:this.autoSizePadding,apply:({availableHeight:e,availableWidth:n})=>{let r=this.autoSize===`horizontal`||this.autoSize===`both`,i=this.autoSize===`vertical`||this.autoSize===`both`;r?t.style.setProperty(`--pk-popup-available-width`,`${Math.max(0,Math.floor(n))}px`):t.style.removeProperty(`--pk-popup-available-width`),i?t.style.setProperty(`--pk-popup-available-height`,`${Math.max(0,Math.floor(e))}px`):t.style.removeProperty(`--pk-popup-available-height`)}})):(t.style.removeProperty(`--pk-popup-available-width`),t.style.removeProperty(`--pk-popup-available-height`)),this.arrow&&n&&i.push(mm({element:n,padding:this.arrowPadding}));let a=Cm(this.positionMethod),o=a===`fixed`;t.classList.toggle(`popup-fixed`,o);let s=id?e=>om.getOffsetParent(e,gm):om.getOffsetParent,{x:c,y:l,middlewareData:u,placement:d}=await hm(this.anchorElement,t,{placement:this.placement,middleware:i,strategy:a,platform:{...om,getOffsetParent:s}});if(!this.active||!t.isConnected)return!1;let f={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[d.split(`-`)[0]];if(this.setAttribute(`data-current-placement`,d),Object.assign(t.style,{left:`${c}px`,top:`${l}px`,...o?{position:`fixed`}:{position:``}}),this.positionedHeight=t.offsetHeight,this.anchorElement){let e=this.anchorElement.getBoundingClientRect(),n=t.getBoundingClientRect();t.style.setProperty(`--pk-anchor-width`,`${e.width}px`),t.style.setProperty(`--pk-anchor-height`,`${e.height}px`);let r=td(d,e,n,this.distance,u.shift);t.style.setProperty(`--pk-transform-origin`,r)}if(this.arrow&&n){let e=u.arrow?.x,t=u.arrow?.y,r=``,i=``,a=``,o=``;if(this.arrowPlacement===`start`){let n=typeof e==`number`?`${this.arrowPadding}px`:``;r=typeof t==`number`?`${this.arrowPadding}px`:``,o=n}else this.arrowPlacement===`end`?(i=typeof e==`number`?`${this.arrowPadding}px`:``,a=typeof t==`number`?`${this.arrowPadding}px`:``):this.arrowPlacement===`center`?(o=typeof e==`number`?`50%`:``,r=typeof t==`number`?`50%`:``):(o=typeof e==`number`?`${e}px`:``,r=typeof t==`number`?`${t}px`:``);Object.assign(n.style,{top:r,right:i,bottom:a,left:o,transform:``,[f]:`calc(-1 * var(--pk-popup-arrow-size, 6px) / 2)`})}return requestAnimationFrame(()=>this.updateHoverBridge()),e&&this.dispatchEvent(new bm),!0}frames(e){return new Promise(t=>{let n=e=>{e<=0?t():requestAnimationFrame(()=>n(e-1))};n(e)})}async settleInitialPosition(){let e=++this.settleGeneration,t=this.popupElement;t?(await this.frames(2),this.active&&e===this.settleGeneration&&(await this.repositionAsync(!1),t.offsetHeight,await this.frames(1),this.active&&e===this.settleGeneration&&(await this.repositionAsync(!1),this.active&&e===this.settleGeneration&&(t.classList.add(`positioned`),this.settlingInitialPosition=!1,requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new bm))))):this.settlingInitialPosition=!1}resolveAnchor(){if(typeof this.anchor==`string`&&this.anchor){this.anchorElement=ym(this,this.anchor);return}if(this.anchor instanceof Element||Sm(this.anchor)){this.anchorElement=this.anchor;return}let e=this.querySelector(`[slot="anchor"]`);e instanceof HTMLSlotElement&&(e=e.assignedElements({flatten:!0})[0]??null),this.anchorElement=e}async handleAnchorChange(){await this.stop(),this.resolveAnchor(),this.anchorElement&&this.active&&this.start()}usesPopoverTopLayer(){return id&&this.positionMethod!==`fixed`}stop(){return new Promise(e=>{let t=this.popupElement;this.trackingFrame!==void 0&&cancelAnimationFrame(this.trackingFrame),this.trackingFrame=void 0,this.settleGeneration+=1,this.settlingInitialPosition=!1,this.positionedHeight=0,t?.classList.remove(`positioned`),this.usesPopoverTopLayer()&&t?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,t?.style.removeProperty(`--pk-transform-origin`),requestAnimationFrame(()=>e())):e(),this.removeAttribute(`data-current-placement`)})}releasePositioning(){this.cleanup&&=(this.cleanup(),void 0)}async awaitHidden(){await this.stop()}start(){this.anchorElement&&this.active&&this.isConnected&&this.popupElement&&(this.popupElement.classList.remove(`positioned`),this.settlingInitialPosition=!0,this.usesPopoverTopLayer()&&this.popupElement.showPopover?.(),this.anchorTracking&&(this.cleanup=lm(this.anchorElement,this.popupElement,()=>{this.settlingInitialPosition||(this.trackingFrame!==void 0&&cancelAnimationFrame(this.trackingFrame),this.trackingFrame=requestAnimationFrame(()=>{this.trackingFrame=void 0,this.reposition()}))})),this.settleInitialPosition())}getContentElement(){let e=((this.shadowRoot?.querySelector(`slot:not([name])`))?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement);if(e)return e;for(let e of this.childNodes)if(e instanceof HTMLElement&&e.getAttribute(`slot`)!==`anchor`)return e;return null}updateHoverBridge(){let e=this.popupElement;if(!this.hoverBridge||!this.anchorElement||!e)return;let t=this.anchorElement.getBoundingClientRect(),n=e.getBoundingClientRect(),r=this.placement.includes(`top`)||this.placement.includes(`bottom`),i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0;r?t.top<n.top?(i=t.left,a=t.bottom,o=t.right,s=t.bottom,c=n.left,l=n.top,u=n.right,d=n.top):(i=n.left,a=n.bottom,o=n.right,s=n.bottom,c=t.left,l=t.top,u=t.right,d=t.top):t.left<n.left?(i=t.right,a=t.top,o=n.left,s=n.top,c=t.right,l=t.bottom,u=n.left,d=n.bottom):(i=n.right,a=n.top,o=t.left,s=t.top,c=n.right,l=n.bottom,u=t.left,d=t.bottom),this.style.setProperty(`--pk-hover-bridge-top-left-x`,`${i}px`),this.style.setProperty(`--pk-hover-bridge-top-left-y`,`${a}px`),this.style.setProperty(`--pk-hover-bridge-top-right-x`,`${o}px`),this.style.setProperty(`--pk-hover-bridge-top-right-y`,`${s}px`),this.style.setProperty(`--pk-hover-bridge-bottom-left-x`,`${c}px`),this.style.setProperty(`--pk-hover-bridge-bottom-left-y`,`${l}px`),this.style.setProperty(`--pk-hover-bridge-bottom-right-x`,`${u}px`),this.style.setProperty(`--pk-hover-bridge-bottom-right-y`,`${d}px`)}render(){let e=!id||this.positionMethod===`fixed`,t=this.usesPopoverTopLayer();return E`
            <slot name="anchor" @slotchange=${()=>{this.handleAnchorChange()}}></slot>
            ${this.hoverBridge?E`
                <div
                    part="hover-bridge"
                    class=${I({"hover-bridge":!0,"hover-bridge-visible":this.active})}
                    aria-hidden="true"
                ></div>
            `:O}
            <div
                popover=${t?`manual`:O}
                part="popup"
                class=${I({popup:!0,active:this.active,"popup-fixed":e})}
            >
                ${this.arrow?E`<div part="arrow" class="arrow"></div>`:O}
                <slot></slot>
            </div>
        `}};j([M()],U.prototype,`anchor`,void 0),j([M({type:Boolean,reflect:!0})],U.prototype,`active`,void 0),j([M({attribute:`position-method`})],U.prototype,`positionMethod`,void 0),j([M({reflect:!0})],U.prototype,`boundary`,void 0),j([M({reflect:!0})],U.prototype,`placement`,void 0),j([M({type:Number})],U.prototype,`distance`,void 0),j([M({type:Number})],U.prototype,`skidding`,void 0),j([M({type:Boolean})],U.prototype,`flip`,void 0),j([M({attribute:`flip-fallback-placements`})],U.prototype,`flipFallbackPlacements`,void 0),j([M({attribute:`flip-fallback-strategy`})],U.prototype,`flipFallbackStrategy`,void 0),j([M({attribute:`flip-padding`,type:Number})],U.prototype,`flipPadding`,void 0),j([M({type:Boolean})],U.prototype,`shift`,void 0),j([M({attribute:`shift-padding`,type:Number})],U.prototype,`shiftPadding`,void 0),j([M({type:Boolean})],U.prototype,`arrow`,void 0),j([M({attribute:`arrow-placement`})],U.prototype,`arrowPlacement`,void 0),j([M({attribute:`arrow-padding`,type:Number})],U.prototype,`arrowPadding`,void 0),j([M()],U.prototype,`sync`,void 0),j([M({attribute:`auto-size`})],U.prototype,`autoSize`,void 0),j([M({attribute:`auto-size-padding`,type:Number})],U.prototype,`autoSizePadding`,void 0),j([M({attribute:`anchor-tracking`,type:Boolean})],U.prototype,`anchorTracking`,void 0),j([M({attribute:`hover-bridge`,type:Boolean})],U.prototype,`hoverBridge`,void 0),j([P(`.popup`)],U.prototype,`popupElement`,void 0),j([P(`.arrow`)],U.prototype,`arrowElement`,void 0),U=j([k(`pk-popup`)],U);function Tm(e){if(e.panel instanceof Element){let t=e.panel.closest(`pk-popup`);if(t)return t;let n=e.panel.getRootNode();if(n instanceof ShadowRoot&&n.host.localName===`pk-popup`)return n.host}return e.host instanceof HTMLElement?e.host.shadowRoot?.querySelector(`pk-popup`)??e.host.querySelector(`:scope > pk-popup`)??e.host.querySelector(`pk-popup`):null}function Em(e,t={}){let n=e.composedPath();if(t.host&&n.includes(t.host)||t.anchor&&n.includes(t.anchor)||t.panel&&n.includes(t.panel))return!0;let r=Tm(t);return r&&n.includes(r)?!0:n.some(e=>e instanceof HTMLElement?r&&e.classList.contains(`popup`)&&(e===r||r.contains(e))?!0:t.extraMatches?.(e)??!1:!1)}function eh(e,t={}){return Em(e,t)}var th=T`
    @layer pk-component {
        .pk-popup-content {
            transform-origin: var(--pk-transform-origin, top);
        }

        .pk-popup-content[data-open] {
            animation: pk-popup-content-in 100ms ease-out;
        }

        .pk-popup-content[data-open][data-side='bottom'] {
            animation-name: pk-popup-content-in-bottom;
        }

        .pk-popup-content[data-open][data-side='top'] {
            animation-name: pk-popup-content-in-top;
        }

        .pk-popup-content[data-open][data-side='left'] {
            animation-name: pk-popup-content-in-left;
        }

        .pk-popup-content[data-open][data-side='right'] {
            animation-name: pk-popup-content-in-right;
        }

        /* Exit: fade + zoom only — matches tw-animate animate-out / tooltip motion. */
        .pk-popup-content.closing {
            animation: pk-popup-content-out 100ms ease-in forwards;
        }
    }

    @keyframes pk-popup-content-in {
        from {
            opacity: 0;
            transform: scale(0.95);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes pk-popup-content-out {
        from {
            opacity: 1;
            transform: scale(1);
        }

        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }

    @keyframes pk-popup-content-in-bottom {
        from {
            opacity: 0;
            transform: scale(0.95) translateY(-0.5rem);
        }

        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    @keyframes pk-popup-content-in-top {
        from {
            opacity: 0;
            transform: scale(0.95) translateY(0.5rem);
        }

        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    @keyframes pk-popup-content-in-left {
        from {
            opacity: 0;
            transform: scale(0.95) translateX(0.5rem);
        }

        to {
            opacity: 1;
            transform: scale(1) translateX(0);
        }
    }

    @keyframes pk-popup-content-in-right {
        from {
            opacity: 0;
            transform: scale(0.95) translateX(-0.5rem);
        }

        to {
            opacity: 1;
            transform: scale(1) translateX(0);
        }
    }
`,nh=new Set([`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`,`Home`,`End`,`Enter`,` `,`Escape`]);function rh(e){return e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey}function ih(e){return e.filter(e=>!e.hasAttribute(`disabled`)&&!e.hasAttribute(`hidden`)&&e.getAttribute(`aria-disabled`)!==`true`&&e.getAttribute(`aria-hidden`)!==`true`)}function ah(e,t,n){if(n){n(t);return}let r=e[t];r instanceof HTMLElement&&`focusControl`in r&&typeof r.focusControl==`function`?r.focusControl():r?.focus()}function oh(e){e?.click()}function sh(e,t){let n=ih(t.items),r=t.loop===!0;if(n.length===0)return t.currentIndex;let i=Math.max(0,t.currentIndex),a=n[i]??n[0];switch((i=n.indexOf(a))<0&&(i=0),e.key){case`ArrowDown`:case`ArrowRight`:return e.preventDefault(),i=r&&i>=n.length-1?0:Math.min(i+1,n.length-1),ah(n,i,t.focusItem),t.onSelect(i),i;case`ArrowUp`:case`ArrowLeft`:return e.preventDefault(),i=r&&i<=0?n.length-1:Math.max(i-1,0),ah(n,i,t.focusItem),t.onSelect(i),i;case`Home`:return e.preventDefault(),i=0,ah(n,i,t.focusItem),t.onSelect(i),i;case`End`:return e.preventDefault(),i=n.length-1,ah(n,i,t.focusItem),t.onSelect(i),i;case`Enter`:case` `:return t.multiselect||(e.preventDefault(),oh(n[i])),i;case`Escape`:return e.preventDefault(),t.onClose?.(),i;default:return i}}function ch(e,t){let n=``,r=0,i=()=>{n=``,window.clearTimeout(r)},a=t=>ih(e).findIndex(e=>(e.textContent??``).replace(/\s+/g,` `).trim().toLowerCase().startsWith(t));return{handleKey:e=>{if(e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey)return;n+=e.key.toLowerCase(),window.clearTimeout(r),r=window.setTimeout(i,750);let o=a(n);o!==-1&&(t(o),e.preventDefault())},continuesMatch:e=>n!==``&&a(n+e.toLowerCase())!==-1,reset:i}}var lh=e=>e.hidden||e.hasAttribute(`data-pk-filter-empty`),uh=e=>{let t=[...e.querySelectorAll(`:scope > pk-option, :scope > pk-option-group, :scope > pk-separator`)],n=(e,n)=>{for(let r=e+n;n<0?r>=0:r<t.length;r+=n){let e=t[r];if(e&&e.localName!==`pk-separator`)return e}return null};for(let e=0;e<t.length;e+=1){let r=t[e];if(!r||r.localName!==`pk-separator`)continue;let i=n(e,-1),a=n(e,1);r.hidden=!i||!a||lh(i)||lh(a)}},dh=[th,T`
    ${oo}
    @layer pk-component {
        :host {
            display: inline-block;
            position: relative;
            width: fit-content;
            max-width: 100%;
            align-self: flex-start;
            flex: none;
            color: var(--pk-color-gray-700);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
            --pk-select-trigger-border-width: 1px;
            --pk-select-trigger-min-height: var(--pk-control-height-default);
            --pk-select-item-min-height: var(--pk-input-height);
            --pk-select-item-padding-block: calc((var(--pk-control-height-default) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 10px;
            --pk-select-item-padding-inline-end: 2rem;
            --pk-select-item-font-size: var(--pk-control-font-default);
            --pk-select-item-line-height: var(--pk-input-control-line-height, 1.25rem);
            --pk-select-item-indicator-size: 0.75rem;
            --pk-select-item-indicator-inset: 0.5rem;
            /* v1 SelectLabel default: text-xs → 12px */
            --pk-select-group-label-font-size: 12px;
            --pk-select-decoration-size: 0.875rem;
        }

        :host([width='full']) {
            display: block;
            width: 100%;
        }

        :host([width='full']) .control {
            width: 100%;
        }

        :host([width='full']) button.control .icon {
            margin-inline-start: auto;
        }

        .control {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            /* Fill the host when consumers set min-width/width on :host. */
            width: 100%;
            max-width: 100%;
            min-width: 0;
            min-height: var(--pk-select-trigger-min-height);
            margin: 0;
            padding: var(--pk-select-item-padding-block) var(--pk-select-item-padding-inline);
            border: var(--pk-select-trigger-border-width) solid transparent;
            border-radius: var(--pk-radius-lg);
            --pk-select-fill: var(--pk-color-slate-250);
            --pk-select-fill-hover: var(--pk-color-slate-300);
            background: var(--pk-select-fill);
            color: var(--pk-color-gray-700);
            font: inherit;
            font-size: var(--pk-select-item-font-size);
            line-height: var(--pk-input-control-line-height, 1.25rem);
            white-space: nowrap;
            cursor: pointer;
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
        }

        button.control {
            appearance: none;
            -webkit-appearance: none;
            text-align: left;
            background-color: var(--pk-select-fill);
            border: var(--pk-select-trigger-border-width) solid transparent;
        }

        :host(:not([disabled])) .control:hover:not(.is-disabled):not(:disabled),
        :host(:not([disabled])) button.control:hover:not(.is-disabled):not(:disabled) {
            background: var(--pk-select-fill-hover);
        }

        :host(:not([disabled])) button.control:hover:not(.is-disabled):not(:disabled) {
            background-color: var(--pk-select-fill-hover);
        }

        :host(:not([invalid]):not(:state(user-invalid))) button.control:focus-visible,
        :host(:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) button.control {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
        }

        .control.is-disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .trigger {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex: 0 0 auto;
            min-width: 0;
            padding: 0;
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            cursor: inherit;
            outline: none;
        }

        .control > .trigger:not(.trigger--icon) {
            flex: 0 1 auto;
            justify-content: flex-start;
        }

        .trigger--icon {
            width: 1.25rem;
        }

        .trigger-start {
            display: none;
            flex: 0 0 auto;
            align-items: center;
            /* Decorations must not reserve inline text descender space. */
            line-height: 0;
        }

        .trigger-start.has-decoration {
            display: inline-flex;
        }

        .control-start,
        .control-end {
            display: inline-flex;
            align-items: center;
            flex-shrink: 0;
            line-height: 0;
            color: var(--pk-color-gray-600);
        }

        slot[name='start']::slotted(svg),
        slot[name='end']::slotted(svg) {
            width: var(--pk-select-decoration-size);
            height: var(--pk-select-decoration-size);
        }

        .value {
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            text-align: left;
        }

        .icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            line-height: 0;
            pointer-events: none;
            color: var(--pk-color-gray-600);
        }

        /* Extra space before the expand chevron (control gap stays for start icon ↔ label). */
        .control > .icon,
        .control > .trigger--icon {
            margin-inline-start: 0.25rem;
        }

        .icon svg {
            display: block;
            width: 0.75rem;
            height: 0.75rem;
        }

        .tags {
            display: flex;
            flex: 0 1 auto;
            flex-wrap: wrap;
            gap: 0.25rem;
            min-width: 0;
        }

        .tag {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            max-width: 10ch;
            padding: 0.125rem 0.375rem;
            border-radius: var(--pk-radius-sm);
            background: var(--pk-color-gray-200);
            color: var(--pk-color-gray-800);
            font-size: 12px;
            line-height: 1.3;
        }

        .tag-label {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .tag-remove {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 0.875rem;
            height: 0.875rem;
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-600);
            cursor: pointer;
        }

        .tag-remove:hover {
            background: rgb(0 0 0 / 8%);
        }

        .clear-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.25rem;
            height: 1.25rem;
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-600);
            cursor: pointer;
            flex-shrink: 0;
        }

        .clear-button:hover {
            background: rgb(0 0 0 / 6%);
            color: var(--pk-color-gray-800);
        }

        .value-input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .panel ::slotted(pk-separator) {
            margin: 4px 0;
        }

        .panel {
            width: max-content;
            min-width: var(--pk-select-anchor-width, 8rem);
            max-height: 16rem;
            overflow: auto;
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-md);
            background: var(--pk-color-white);
            box-shadow: var(--pk-shadow-popup);
            color: var(--pk-color-gray-700);
            outline: none;
        }

        .panel[hidden] {
            display: none !important;
        }

        :host([invalid]) .control,
        :host(:state(user-invalid)) .control {
            border-color: var(--pk-color-rose-600);
        }

        :host([invalid]) button.control:focus-visible,
        :host([invalid][data-state='focus-visible']) button.control,
        :host(:state(user-invalid)) button.control:focus-visible,
        :host(:state(user-invalid)[data-state='focus-visible']) button.control {
            border-color: var(--pk-color-rose-600);
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        :host([size='xxs']) {
            --pk-select-trigger-min-height: var(--pk-control-height-xxs);
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: calc((var(--pk-control-height-xxs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xxs);
            --pk-select-item-line-height: var(--pk-input-control-line-height, 1.25rem);
            /* v1 SelectLabel xs: text-[11px] */
            --pk-select-group-label-font-size: 11px;
            --pk-select-decoration-size: 0.625rem;
        }

        :host([size='xs']) {
            --pk-select-trigger-min-height: var(--pk-control-height-xs);
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: calc((var(--pk-control-height-xs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xs);
            --pk-select-item-line-height: var(--pk-input-control-line-height, 1.25rem);
            /* v1 SelectLabel xs: text-[11px] */
            --pk-select-group-label-font-size: 11px;
            --pk-select-decoration-size: 0.625rem;
        }

        :host([size='xxs']) .control {
            border-radius: var(--pk-radius-sm);
            /* Keep the trigger line box consistent with the shared control scale. */
            line-height: var(--pk-select-item-line-height, 1.25);
        }

        :host([size='xs']) .control {
            border-radius: var(--pk-radius-sm);
            /* Keep the trigger line box consistent with the shared control scale. */
            line-height: var(--pk-select-item-line-height, 1.25);
        }

        :host([size='xxs']) .icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        :host([size='xs']) .icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        /* Options live in light DOM; ::slotted pushes size tokens onto each pk-option
         * host so the open listbox matches the trigger (inheritance alone is flaky when
         * the panel is promoted to the popover top layer). */
        :host([size='xxs']) ::slotted(pk-option) {
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: calc((var(--pk-control-height-xxs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xxs);
            --pk-select-item-line-height: var(--pk-input-control-line-height, 1.25rem);
            --pk-select-item-indicator-size: 0.625rem;
        }

        :host([size='xs']) ::slotted(pk-option) {
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: calc((var(--pk-control-height-xs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xs);
            --pk-select-item-line-height: var(--pk-input-control-line-height, 1.25rem);
            --pk-select-item-indicator-size: 0.625rem;
        }

        :host([size='xxs']) .panel {
            max-height: 12rem;
        }

        :host([size='xs']) .panel {
            max-height: 12rem;
        }

        /* Editable-table cells only (class set by pk-editable-table) — compact chip + menu. */
        :host(.cell-pk-control) {
            --pk-select-trigger-min-height: 0;
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 5px;
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.5rem;
            --pk-select-item-font-size: 11px;
            --pk-select-item-line-height: 1.2;
            /* Compact table chip — match xxs label size. */
            --pk-select-group-label-font-size: 11px;
            --pk-select-decoration-size: 0.625rem;
            --pk-select-item-indicator-size: 0.625rem;
        }

        :host(.cell-pk-control) .control {
            border-radius: var(--pk-radius-sm);
            line-height: var(--pk-select-item-line-height, 1.2);
        }

        :host(.cell-pk-control) ::slotted(pk-option) {
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 5px;
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.5rem;
            --pk-select-item-font-size: 11px;
            --pk-select-item-line-height: 1.2;
            --pk-select-item-indicator-size: 0.625rem;
        }

        :host(.cell-pk-control) .panel {
            max-height: 11rem;
        }

        :host([size='sm']) {
            --pk-select-trigger-min-height: var(--pk-control-height-sm);
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: calc((var(--pk-control-height-sm) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 10px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-sm);
            --pk-select-item-indicator-inset: 0.625rem;
            /* v1 SelectLabel sm: text-[12px] */
            --pk-select-group-label-font-size: 12px;
            --pk-select-decoration-size: 0.6875rem;
        }

        :host([size='sm']) .control {
            border-radius: var(--pk-radius-md);
        }

        :host([size='sm']) .icon svg {
            width: 0.6875rem;
            height: 0.6875rem;
        }

        :host([size='lg']) {
            --pk-select-trigger-min-height: var(--pk-control-height-lg);
            --pk-select-item-padding-block: calc((var(--pk-control-height-lg) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 12px;
            --pk-select-item-font-size: var(--pk-control-font-lg);
            --pk-select-item-indicator-inset: 0.75rem;
            /* v1 SelectLabel lg: text-sm → 14px */
            --pk-select-group-label-font-size: 14px;
            --pk-select-decoration-size: 1rem;
        }

        :host([size='xl']) {
            --pk-select-trigger-min-height: var(--pk-control-height-xl);
            --pk-select-item-padding-block: calc((var(--pk-control-height-xl) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-select-item-padding-inline: 14px;
            --pk-select-item-padding-inline-end: 2.25rem;
            --pk-select-item-font-size: var(--pk-control-font-xl);
            --pk-select-item-indicator-inset: 0.875rem;
            /* v1 SelectLabel xl: text-base → 16px */
            --pk-select-group-label-font-size: 16px;
            --pk-select-decoration-size: 1.125rem;
        }

        :host([size='xl']) .icon svg {
            width: 0.875rem;
            height: 0.875rem;
        }
    }
`],fh=C(w.chevronDown),W=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`blur`,`input`],this.open=!1,this.multiple=!1,this.placement=`bottom-start`,this.sideOffset=4,this.clearable=!1,this.withClear=!1,this.invalid=!1,this.size=`default`,this.placeholder=``,this.value=``,this.defaultValue=``,this.values=[],this.defaultValues=[],this.ariaLabel=null,this.loopFocus=!1,this.hasSlotController=new wa(this,`start`,`end`),this.listboxId=il(`pk-select-listbox`),this.triggerId=il(`pk-select-trigger`),this.options=[],this.highlightedIndex=0,this.dismissRegistered=!1,this.panelEventTarget=null,this.typeToSelect=ch([],()=>{}),this.closing=!1,this.panelAnimated=!1,this.handleOptionsMutation=(e={})=>{let t=this.getOptionElements(),n=t.length!==this.options.length||t.some((e,t)=>e!==this.options[t]);this.options=t,n&&this.open&&this.observeOptionSizes(),this.applySelection(),this.updateTypeToSelect(),e.render!==!1&&n&&this.requestUpdate()},this.syncOptions=()=>{this.handleOptionsMutation({render:!0})},this.handlePopupReposition=()=>{this.fitPanelToOptions(!this.panelAnimated)},this.togglePanel=e=>{e?.preventDefault(),e?.stopPropagation(),this.disabled||this.closing||(this.open?this.closePanel(`api`):this.openPanel())},this.onDocumentPointerDown=e=>{this.isPointerInside(e)||this.closePanel(`light-dismiss`)},this.onDocumentKeyDown=e=>{if(this.open){if(e.key===`Escape`){if(!vs(this))return;e.preventDefault(),e.stopPropagation(),this.closePanel(`escape`)}else(nh.has(e.key)||rh(e)||e.key===`Tab`)&&Em(e,{anchor:this.getPopupAnchor(),panel:this.panelElement})&&(e.key===`Tab`?this.closePanel(`light-dismiss`,!1):(e.preventDefault(),e.stopPropagation(),this.onListboxKeyDown(e)))}},this.handleOptionSelect=e=>{let{value:t}=e.detail;this.multiple?this.values=this.values.includes(t)?this.values.filter(e=>e!==t):[...this.values,t]:(this.value=t,this.closePanel(`api`)),this.applySelection(),this.emitValueChange()},this.handleOptionHighlight=e=>{if(!this.open)return;let t=this.getEnabledVisibleOptions().findIndex(t=>t.value===e.detail.value);t!==-1&&t!==this.highlightedIndex&&(this.highlightedIndex=t,this.syncHighlight(!1))},this.onKeyDown=e=>{this.open?this.onListboxKeyDown(e):(e.key===`ArrowDown`||e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.openPanel())},this.handleListboxKeyDownEvent=e=>{this.open&&this.onListboxKeyDown(e.detail.keyboardEvent)}}static{this.styles=dh}static get validators(){return[...super.validators,tl(),{observedAttributes:[`required`],checkValidity:e=>{let t={message:`Please select an item in the list.`,isValid:!0,invalidKeys:[]};return!e.required||!(e.multiple?e.values.length===0:!e.value)||(t.isValid=!1,t.invalidKeys.push(`valueMissing`)),t}}]}focus(e){this.triggerButton?.focus(e)}get panelElement(){return this.popupElement?.getContentElement()??null}connectedCallback(){this.refreshOptions(),super.connectedCallback(),this.addEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),this.addEventListener(`keydown`,this.onKeyDown),this.optionsObserver=new MutationObserver(()=>{this.handleOptionsMutation({render:!0})}),this.optionsObserver.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){this.unbindPanelEvents(),this.removeEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),this.removeEventListener(`keydown`,this.onKeyDown),this.optionsObserver?.disconnect(),this.optionResizeObserver?.disconnect(),cancelAnimationFrame(this.optionResizeFrame??0),this.optionResizeFrame=void 0,this.closePanel(`api`),super.disconnectedCallback()}updated(e){(e.has(`value`)||e.has(`values`)||e.has(`multiple`))&&this.applySelection(),(e.has(`values`)||e.has(`multiple`))&&this.syncFormValue(),super.updated(e)}getOptionElements(){let e=this.popupElement?.getContentElement()?.querySelectorAll(`pk-option`);return e&&e.length>0?[...e]:[...this.querySelectorAll(`pk-option`)]}refreshOptions(){this.handleOptionsMutation({render:!1})}bindPanelEvents(){let e=this.panelElement;e&&e!==this.panelEventTarget&&(this.unbindPanelEvents(),this.panelEventTarget=e,e.addEventListener(`pk-option-select`,this.handleOptionSelect),e.addEventListener(`pk-option-highlight`,this.handleOptionHighlight),e.addEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent))}unbindPanelEvents(){this.panelEventTarget&&=(this.panelEventTarget.removeEventListener(`pk-option-select`,this.handleOptionSelect),this.panelEventTarget.removeEventListener(`pk-option-highlight`,this.handleOptionHighlight),this.panelEventTarget.removeEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),null)}get validationTarget(){return this.input??this.triggerButton??this.controlElement}getAriaMirrorTarget(){return this.triggerButton??this.controlElement??null}syncFormValue(){if(!this.name)this.setFormValue(null);else if(this.multiple){let e=new FormData;for(let t of this.values)e.append(this.name,t);this.setFormValue(e)}else this.setFormValue(this.value||``)}resetToDefaultValue(){this.multiple?this.values=[...this.defaultValues]:this.value=this.defaultValue,this.applySelection()}restoreFormState(e){e instanceof FormData&&this.name?this.values=e.getAll(this.name).map(String):typeof e==`string`&&(this.value=e)}isOptionInHiddenGroup(e){return!!e.closest(`pk-option-group`)?.hidden}getVisibleOptions(){return this.options.filter(e=>!this.isOptionInHiddenGroup(e))}getEnabledVisibleOptions(){return this.getVisibleOptions().filter(e=>!e.disabled)}isSelected(e){return this.multiple?this.values.includes(e):this.value===e}applySelection(){let e=this.getVisibleOptions();for(let t of this.options)t.selected=this.isSelected(t.value),t.hidden=!e.includes(t),t.optionId=`${this.listboxId}-option-${t.value}`;for(let e of this.querySelectorAll(`pk-option-group`)){let t=[...e.querySelectorAll(`pk-option`)];e.hidden=t.length>0&&t.every(e=>e.hidden)}uh(this),this.syncValueInput(),this.syncTriggerDecorations(),this.open&&this.syncHighlight()}syncValueInput(){this.input&&(this.multiple?this.input.value=this.values.join(`,`):this.input.value=this.value,this.input.required=this.required)}getDisplayValue(){if(this.multiple){let e=this.getSelectedOptions().map(e=>e.getLabel());return e.length>0?e.join(`, `):this.placeholder}return this.options.find(e=>e.value===this.value)?.getLabel()||this.placeholder}getSelectedOptions(){return this.options.filter(e=>this.isSelected(e.value))}syncTriggerDecorations(){let e=this.triggerStartElement;if(!e||this.multiple)return;e.replaceChildren(),e.classList.remove(`has-decoration`);let t=this.options.find(e=>e.value===this.value);if(t){for(let n of t.getStartElements())e.append(n.cloneNode(!0));e.classList.toggle(`has-decoration`,e.childElementCount>0)}}hasSelection(){return this.multiple?this.values.length>0:this.options.some(e=>e.value===this.value)||!!this.value}syncHighlightedIndexToSelection(){if(this.multiple)return;let e=this.getEnabledVisibleOptions();if(e.length===0)return;let t=e.findIndex(e=>e.value===this.value);t>=0&&(this.highlightedIndex=t)}observeOptionSizes(){this.optionResizeObserver?.disconnect(),cancelAnimationFrame(this.optionResizeFrame??0),this.optionResizeFrame=void 0,this.optionResizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.optionResizeFrame??0),this.optionResizeFrame=requestAnimationFrame(()=>{this.optionResizeFrame=void 0,this.fitPanelToOptions()})});for(let e of this.options)this.optionResizeObserver.observe(e)}fitPanelToOptions(e=!1){let t=this.panelElement;if(!this.open||this.closing||!t||!t.offsetHeight)return;let n=getComputedStyle(t),r=Number.parseFloat(n.maxHeight),i=Number.parseFloat(n.getPropertyValue(`--pk-popup-available-height`)),a=Math.min(Number.isFinite(r)?r:1/0,Number.isFinite(i)?i:1/0),o=Number.parseFloat(n.borderTopWidth)||0,s=Number.parseFloat(n.borderBottomWidth)||0,c=Number.parseFloat(n.paddingTop)||0,l=Number.parseFloat(n.paddingBottom)||0,u=t.getBoundingClientRect(),d=u.height/t.offsetHeight,f=this.options.filter(e=>e.getClientRects().length>0).map(e=>{let n=e.getBoundingClientRect();return{option:e,top:(n.top-u.top)/d+t.scrollTop-o,bottom:(n.bottom-u.top)/d+t.scrollTop-o}});if(!f.length){t.style.removeProperty(`height`);return}let p=Math.max(0,a-o-s),m=0;if(e){let e=this.getEnabledVisibleOptions()[this.highlightedIndex],t=f.findIndex(t=>t.option===e);for(;m<t&&f[t].bottom-(m?f[m].top-c:0)+l>p;)m++}else{let e=f.findIndex(e=>e.bottom>t.scrollTop+c+.5);m=Math.max(0,e)}let h=m?f[m].top-c:0,g=0;for(let e=m;e<f.length;e++){let t=f[e].bottom-h+l;if(t>p+.5)break;g=t}g=Math.min(a,(g||p)+o+s);let _=`${Math.max(0,Math.round(g*100)/100)}px`;t.style.height!==_&&(t.style.height=_),e&&(t.scrollTop=h)}syncHighlight(e=!0){let t=this.getEnabledVisibleOptions();for(let e of this.options)e.highlighted=!1,e.focusIndex=-1;if(t.length===0){this.highlightedIndex=0;return}this.highlightedIndex>=t.length&&(this.highlightedIndex=0);let n=t[this.highlightedIndex];n&&this.panelElement&&(n.highlighted=!0,n.focusIndex=0,e&&lc(n,this.panelElement,`vertical`,`auto`))}updateTypeToSelect(){this.typeToSelect=ch(this.getEnabledVisibleOptions(),e=>{this.highlightedIndex=e,this.syncHighlight(),this.getEnabledVisibleOptions()[e]?.focusControl()})}getPopupAnchor(){return this.controlElement??null}getActiveDescendantId(){return this.getEnabledVisibleOptions()[this.highlightedIndex]?.optionId||null}async show(){this.open||this.closing||this.disabled||await this.openPanel()}async hide(e=`api`){this.open&&!this.closing&&await this.closePanel(e)}openPanel(){let e=this.getPopupAnchor();if(!e||this.closing)return Promise.resolve();this.dispatchEvent(new xs),this.closing=!1,this.panelAnimated=!1,this.open=!0,this.popupElement.active=!0,this.applySelection(),this.syncHighlightedIndexToSelection(),this.panelElement&&(this.panelElement.style.removeProperty(`height`),this.panelElement.hidden=!1,nd(this.panelElement,this.placement));let t=e.getBoundingClientRect().width;return this.style.setProperty(`--pk-select-anchor-width`,`${t}px`),this.registerDismissHandlers(),this.syncHighlight(),this.updateTypeToSelect(),this.updateComplete.then(async()=>{let e=await rd(this.popupElement,this.placement,300,{requireEvent:!0});this.open&&!this.closing&&(this.panelElement&&nd(this.panelElement,e),this.fitPanelToOptions(!0),this.observeOptionSizes(),this.panelAnimated=!0,this.bindPanelEvents(),this.refreshOptions(),this.getEnabledVisibleOptions()[this.highlightedIndex]?.focusControl(),this.dispatchEvent(new Ss),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0})))})}async closePanel(e=`unknown`,t=!0){if(!this.open||this.closing)return;let n=new Cs(e);this.dispatchEvent(n)&&(this.typeToSelect.reset(),this.optionResizeObserver?.disconnect(),cancelAnimationFrame(this.optionResizeFrame??0),this.optionResizeFrame=void 0,this.unbindPanelEvents(),this.unregisterDismissHandlers(),this.closing=!0,this.panelAnimated=!1,await this.waitForExitAnimation(),this.open=!1,this.closing=!1,this.panelAnimated=!1,this.panelElement&&(this.panelElement.hidden=!0,this.panelElement.removeAttribute(`data-side`)),this.popupElement.active=!1,this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0})),t&&(this.shouldReturnFocusToTrigger(e)?this.triggerButton?.focus({preventScroll:!0}):this.triggerButton?.blur()))}waitForExitAnimation(){let e=this.panelElement;return e?new Promise(t=>{let n=!1,r=()=>{n||(n=!0,e.removeEventListener(`animationend`,i),window.clearTimeout(a),e.classList.remove(`closing`),t())},i=t=>{t.target===e&&t.animationName.startsWith(`pk-popup-content-out`)&&r()};e.classList.add(`closing`),e.addEventListener(`animationend`,i);let a=window.setTimeout(r,150)}):Promise.resolve()}shouldReturnFocusToTrigger(e){return e!==`light-dismiss`&&e!==`pointer-dismiss`}registerDismissHandlers(){gs(this),this.dismissRegistered=!0,document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`keydown`,this.onDocumentKeyDown,!0)}unregisterDismissHandlers(){this.dismissRegistered&&=(_s(this),!1),document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`keydown`,this.onDocumentKeyDown,!0)}isPointerInside(e){return eh(e,{anchor:this.getPopupAnchor(),panel:this.panelElement})}removeTag(e,t){t.preventDefault(),t.stopPropagation(),this.values=this.values.filter(t=>t!==e),this.applySelection(),this.emitValueChange()}handleClear(e){e.preventDefault(),e.stopPropagation(),this.multiple?this.values=[]:this.value=``,this.applySelection(),this.dispatchEvent(new ol),this.emitValueChange(),this.triggerButton?.focus()}emitValueChange(){this.dispatchEvent(new CustomEvent(`pk-change`,{detail:{value:this.multiple?[...this.values]:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}onListboxKeyDown(e){if(e.key===` `&&rh(e)&&this.typeToSelect.continuesMatch(e.key)){this.typeToSelect.handleKey(e);return}e.key!==` `&&nh.has(e.key)&&this.typeToSelect.reset();let t=this.getEnabledVisibleOptions();this.highlightedIndex=sh(e,{items:t,currentIndex:this.highlightedIndex,multiselect:this.multiple,loop:this.loopFocus,onSelect:e=>{this.highlightedIndex=e,this.syncHighlight()},focusItem:e=>{t[e]?.focusControl()},onClose:()=>{this.closePanel(`escape`)}}),e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||this.typeToSelect.handleKey(e)}renderTags(){return this.getSelectedOptions().map(e=>E`
            <span class="tag" part="tag">
                <span class="tag-label">${e.getLabel()}</span>
                <button
                    type="button"
                    class="tag-remove"
                    part="tag-remove"
                    aria-label=${`Remove ${e.getLabel()}`}
                    @click=${t=>this.removeTag(e.value,t)}
                >
                    ×
                </button>
            </span>
        `)}renderChevronIcon(){return E`
            <span class="icon" aria-hidden="true">${F(fh)}</span>
        `}renderHostDecorationSlot(e){return this.hasSlotController.test(e)?E`
            <span part=${e} class=${e===`start`?`control-start`:`control-end`}>
                <slot name=${e}></slot>
            </span>
        `:E`<slot name=${e} hidden></slot>`}render(){let e=this.getDisplayValue(),t=!this.hasSelection(),n=(this.clearable||this.withClear)&&this.hasSelection()&&!this.disabled;return E`
            <input
                class="value-input"
                part="value-input"
                tabindex="-1"
                aria-hidden="true"
                .value=${this.multiple?this.values.join(`,`):this.value}
                ?required=${this.required}
                @input=${()=>this.updateValidity()}
            />
            ${this.multiple?E`
                    <div
                        part="control"
                        class=${I({control:!0,"is-disabled":this.disabled})}
                    >
                        ${this.renderHostDecorationSlot(`start`)}
                        ${this.hasSelection()?E`
                                <div class="tags" part="tags">${this.renderTags()}</div>
                                ${n?E`
                                        <button
                                            type="button"
                                            class="clear-button"
                                            part="clear-button"
                                            aria-label="Clear selection"
                                            @click=${this.handleClear}
                                        >
                                            ×
                                        </button>
                                    `:O}
                            `:E`
                                <button
                                    part="trigger"
                                    type="button"
                                    class="trigger"
                                    id=${this.triggerId}
                                    ?disabled=${this.disabled}
                                    role=${this.ariaLabel?`combobox`:O}
                                    aria-label=${this.ariaLabel??O}
                                    aria-haspopup="listbox"
                                    aria-expanded=${this.open?`true`:`false`}
                                    aria-controls=${this.listboxId}
                                    @click=${this.togglePanel}
                                >
                                    <span class="value is-placeholder">${this.placeholder}</span>
                                </button>
                            `}
                        ${this.renderHostDecorationSlot(`end`)}
                        <button
                            type="button"
                            class="trigger trigger--icon"
                            part="trigger expand-button"
                            aria-label="Toggle options"
                            ?disabled=${this.disabled}
                            @click=${this.togglePanel}
                        >
                            ${this.renderChevronIcon()}
                        </button>
                    </div>
                `:E`
                    <button
                        part="control"
                        type="button"
                        class=${I({control:!0,"is-disabled":this.disabled})}
                        id=${this.triggerId}
                        ?disabled=${this.disabled}
                        role=${this.ariaLabel?`combobox`:O}
                        aria-label=${this.ariaLabel??O}
                        aria-haspopup="listbox"
                        aria-expanded=${this.open?`true`:`false`}
                        aria-controls=${this.listboxId}
                        @click=${this.togglePanel}
                    >
                        ${this.renderHostDecorationSlot(`start`)}
                        <span part="trigger-start" class="trigger-start"></span>
                        <span
                            class=${I({value:!0,"is-placeholder":t})}
                        >${e}</span>
                        ${n?E`
                                <span
                                    class="clear-button"
                                    part="clear-button"
                                    role="button"
                                    tabindex="-1"
                                    aria-label="Clear selection"
                                    @click=${this.handleClear}
                                >
                                    ×
                                </span>
                            `:O}
                        ${this.renderHostDecorationSlot(`end`)}
                        ${this.renderChevronIcon()}
                    </button>
                `}
            <pk-popup
                .anchor=${this.getPopupAnchor()??``}
                .placement=${this.placement}
                .distance=${this.sideOffset}
                .sync=${`width`}
                auto-size="vertical"
                @pk-reposition=${this.handlePopupReposition}
                flip
                shift
            >
                <div
                    part="panel"
                    class=${I({panel:!0,"pk-popup-content":!0,closing:this.closing})}
                    id=${this.listboxId}
                    role="listbox"
                    aria-multiselectable=${this.multiple?`true`:`false`}
                    tabindex="-1"
                    ?hidden=${!this.open&&!this.closing}
                    data-open=${this.panelAnimated&&!this.closing?``:O}
                    @slotchange=${this.syncOptions}
                >
                    <slot></slot>
                </div>
            </pk-popup>
        `}};j([M({type:Boolean,reflect:!0})],W.prototype,`open`,void 0),j([M({type:Boolean,reflect:!0})],W.prototype,`multiple`,void 0),j([M({reflect:!0})],W.prototype,`placement`,void 0),j([M({attribute:`side-offset`,type:Number})],W.prototype,`sideOffset`,void 0),j([M({type:Boolean,reflect:!0})],W.prototype,`clearable`,void 0),j([M({attribute:`with-clear`,type:Boolean})],W.prototype,`withClear`,void 0),j([M({type:Boolean,reflect:!0})],W.prototype,`invalid`,void 0),j([M({reflect:!0})],W.prototype,`size`,void 0),j([M({reflect:!0})],W.prototype,`width`,void 0),j([M()],W.prototype,`placeholder`,void 0),j([M()],W.prototype,`value`,void 0),j([M({attribute:`default-value`})],W.prototype,`defaultValue`,void 0),j([M({type:Array,attribute:!1})],W.prototype,`values`,void 0),j([M({attribute:!1})],W.prototype,`defaultValues`,void 0),j([M({attribute:`aria-label`})],W.prototype,`ariaLabel`,void 0),j([M({attribute:`loop-focus`,type:Boolean})],W.prototype,`loopFocus`,void 0),j([P(`.trigger-start`)],W.prototype,`triggerStartElement`,void 0),j([P(`pk-popup`)],W.prototype,`popupElement`,void 0),j([P(`.control`)],W.prototype,`controlElement`,void 0),j([P(`button.control, .control > button.trigger`)],W.prototype,`triggerButton`,void 0),j([P(`.value-input`)],W.prototype,`input`,void 0),j([N()],W.prototype,`highlightedIndex`,void 0),j([N()],W.prototype,`closing`,void 0),j([N()],W.prototype,`panelAnimated`,void 0),W=j([k(`pk-select`)],W);function ph(e,t){let n=String(e??``),r=String(t??``).trim();if(!r)return[{text:n,match:!1}];let i=n.toLowerCase(),a=r.toLowerCase(),o=[],s=0,c=i.indexOf(a);for(;c!==-1;)c>s&&o.push({text:n.slice(s,c),match:!1}),o.push({text:n.slice(c,c+r.length),match:!0}),s=c+r.length,c=i.indexOf(a,s);return s<n.length&&o.push({text:n.slice(s),match:!1}),o.length>0?o:[{text:n,match:!1}]}var mh=T`
    @layer pk-component {
        :host {
            display: block;
            /*
             * Slotted option labels inherit type metrics from this host (same
             * Craft-vs-Tailwind trap as pk-dropdown-item). Size tokens arrive via
             * pk-select ::slotted(pk-option) custom properties.
             */
            font-family: var(--pk-font-family);
            font-size: var(--pk-select-item-font-size, var(--pk-font-size-base));
            line-height: var(--pk-select-item-line-height, 1.4);
            color: var(--pk-color-gray-700);
            outline: none;
        }

        .option {
            position: relative;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            width: 100%;
            margin: 0;
            min-height: var(--pk-select-item-min-height, var(--pk-input-height));
            padding-block: var(--pk-select-item-padding-block, 6px);
            padding-inline-start: var(--pk-select-item-padding-inline, 10px);
            padding-inline-end: var(--pk-select-item-padding-inline-end, 2rem);
            border: var(--pk-select-trigger-border-width, 1px) solid transparent;
            background: transparent;
            color: inherit;
            font: inherit;
            font-family: var(--pk-font-family);
            font-size: var(--pk-select-item-font-size, var(--pk-font-size-base));
            line-height: var(--pk-select-item-line-height, 1.4);
            text-align: left;
            white-space: nowrap;
            cursor: default;
            user-select: none;
            outline: none;
            box-sizing: border-box;
        }

        .start {
            display: none;
            flex: 0 0 auto;
            align-items: center;
            /* Decorations must not reserve inline text descender space. */
            line-height: 0;
        }

        :host([data-has-start]) .start {
            display: inline-flex;
        }

        :host([hidden]) {
            display: none !important;
        }

        :host(:focus-visible) .option,
        :host([highlighted]) .option {
            background: var(--pk-color-slate-100);
        }

        :host([disabled]) {
            pointer-events: none;
        }

        :host([disabled]) .option {
            opacity: 0.5;
        }

        .check {
            position: absolute;
            inset-inline-end: var(--pk-select-item-indicator-inset, 0.5rem);
            top: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            width: var(--pk-select-item-indicator-size, 0.75rem);
            height: var(--pk-select-item-indicator-size, 0.75rem);
            color: var(--pk-color-gray-700);
            pointer-events: none;
            transform: translateY(-50%);
            line-height: 0;
        }

        :host([selected]) .check {
            display: inline-flex;
        }

        .check svg {
            display: block;
            width: var(--pk-select-item-indicator-size, 0.75rem);
            height: var(--pk-select-item-indicator-size, 0.75rem);
            flex-shrink: 0;
            pointer-events: none;
        }

        .label {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            /* Allow custom multi-line option layouts (title + subtitle) to stack. */
            white-space: normal;
        }

        .match {
            padding: 0;
            border-radius: 2px;
            background: var(--pk-color-blue-100);
            color: inherit;
        }
    }
`,hh=C(w.check),gh=class extends A{static{this.shadowRootOptions={mode:`open`,delegatesFocus:!1}}static{this.styles=mh}constructor(){super(),this.value=``,this.label=``,this.disabled=!1,this.selected=!1,this.highlighted=!1,this.hidden=!1,this.focusIndex=-1,this.optionId=``,this.matchQuery=``,this.handleClick=()=>{this.disabled||this.dispatchEvent(new CustomEvent(`pk-option-select`,{detail:{value:this.value},bubbles:!0,composed:!0}))},this.handleMouseDown=e=>{this.focusIndex<0&&e.preventDefault()},this.handleMouseEnter=()=>{this.disabled||this.hidden||this.dispatchEvent(new CustomEvent(`pk-option-highlight`,{detail:{value:this.value},bubbles:!0,composed:!0}))},this.handleKeyDown=e=>{if(!new Set([`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`,`Home`,`End`,`Enter`,` `,`Escape`]).has(e.key))return;let t=this.closest(`pk-select, pk-combobox, pk-autocomplete`),n=t?null:this.closest(`[role="listbox"]`);if(!t&&!n)return;e.preventDefault(),e.stopPropagation();let r=new CustomEvent(`pk-listbox-keydown`,{detail:{keyboardEvent:e},bubbles:!0});t?t.dispatchEvent(r):n.dispatchEvent(r)},this.addEventListener(`click`,this.handleClick),this.addEventListener(`mousedown`,this.handleMouseDown),this.addEventListener(`mouseenter`,this.handleMouseEnter),this.addEventListener(`keydown`,this.handleKeyDown)}focusControl(e=!0){this.tabIndex=this.focusIndex,this.focus({preventScroll:e})}getLabel(){return this.label.trim()?this.label.trim():this.getDefaultSlotText()}getSearchText(){return this.getDefaultSlotText()||this.getLabel()}getDefaultSlotText(){return[...this.childNodes].filter(e=>e.nodeType===Node.TEXT_NODE||e instanceof Element&&!e.getAttribute(`slot`)).map(e=>(e.textContent??``).trim()).filter(Boolean).join(` `)}hasRichLabelContent(){return[...this.children].some(e=>e instanceof HTMLElement?!e.slot||e.slot===``:!1)}getStartElements(){return[...this.querySelectorAll(`:scope > [slot="start"]`)].filter(e=>e instanceof HTMLElement)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`)}willUpdate(e){e.has(`focusIndex`)&&(this.tabIndex=this.focusIndex),e.has(`selected`)&&this.setAttribute(`aria-selected`,this.selected?`true`:`false`),e.has(`disabled`)&&(this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`))}firstUpdated(){(this.shadowRoot?.querySelector(`slot[name="start"]`))?.addEventListener(`slotchange`,()=>this.syncStartDecoration()),this.syncStartDecoration()}syncStartDecoration(){this.toggleAttribute(`data-has-start`,this.getStartElements().length>0)}renderLabel(){let e=this.matchQuery.trim();return!e||this.hasRichLabelContent()?E`
                <span part="label" class="label">
                    <slot></slot>
                </span>
            `:E`
            <span part="label" class="label">
                ${ph(this.getLabel(),e).map(e=>e.match?E`<mark class="match">${e.text}</mark>`:E`<span>${e.text}</span>`)}
            </span>
        `}render(){return E`
            <div part="option" class="option" id=${this.optionId||O}>
                <span part="start" class="start">
                    <slot name="start"></slot>
                </span>
                ${this.renderLabel()}
                <span part="check" class="check" aria-hidden="true">${F(hh)}</span>
            </div>
        `}};j([M()],gh.prototype,`value`,void 0),j([M()],gh.prototype,`label`,void 0),j([M({type:Boolean,reflect:!0})],gh.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],gh.prototype,`selected`,void 0),j([M({type:Boolean,reflect:!0})],gh.prototype,`highlighted`,void 0),j([M({type:Boolean,reflect:!0})],gh.prototype,`hidden`,void 0),j([M({type:Number,attribute:`focus-index`})],gh.prototype,`focusIndex`,void 0),j([M()],gh.prototype,`optionId`,void 0),j([M({attribute:!1})],gh.prototype,`matchQuery`,void 0),gh=j([k(`pk-option`)],gh);function _h(e,t=150){return e?new Promise(n=>{let r=!1,i=()=>{r||(r=!0,e.removeEventListener(`animationend`,a),window.clearTimeout(o),e.classList.remove(`closing`),n())},a=t=>{t.target===e&&t.animationName.startsWith(`pk-popup-content-out`)&&i()};e.classList.add(`closing`),e.addEventListener(`animationend`,a);let o=window.setTimeout(i,t)}):Promise.resolve()}function vh(e){let{host:t,options:n,visible:r,listboxId:i,filterQuery:a,isSelected:o}=e;for(let e of n)e.selected=o(e.value),e.hidden=!r.includes(e),e.optionId=`${i}-option-${e.value}`,e.matchQuery=a;for(let e of t.querySelectorAll(`pk-option-group`)){let t=[...e.querySelectorAll(`pk-option`)],n=t.length>0&&t.every(e=>e.hidden);e.toggleAttribute(`data-pk-filter-empty`,n)}uh(t)}var yh=typeof Element<`u`&&`ariaActiveDescendantElement`in Element.prototype;function bh(e,t){e&&(yh?e.ariaActiveDescendantElement!==t&&(e.ariaActiveDescendantElement=t):t?.id&&t.getRootNode()===e.getRootNode()?e.setAttribute(`aria-activedescendant`,t.id):e.removeAttribute(`aria-activedescendant`))}var xh=class{constructor(e,t){this.getHandler=e,this.timer=null,this.requestId=0,this.abortController=null,this.callbacks=t,this.debounceMs=t.debounceMs??200,this.errorLabel=t.errorLabel??`options`}schedule(e){this.timer!==null&&window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>{this.timer=null,this.run(e)},this.debounceMs)}cancel(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null),this.abortController?.abort(),this.abortController=null}async run(e){let t=this.getHandler();if(!t)return;let n=++this.requestId;if(this.abortController?.abort(),this.abortController=new AbortController,!e)this.callbacks.onEmptyQuery?.();else{this.callbacks.onLoading?.();try{let r=await t(e,this.abortController.signal);if(n!==this.requestId)return;this.callbacks.onResults(r)}catch(e){if(this.abortController?.signal.aborted||n!==this.requestId||e instanceof DOMException&&e.name===`AbortError`)return;console.error(`Failed to load ${this.errorLabel}:`,e),this.callbacks.onError?.(`Failed to load options. Please try again.`),this.callbacks.onResults([])}finally{n===this.requestId&&this.callbacks.onSettled?.()}}}};function Sh(e,t){let n=e.getLabel().toLowerCase(),r=e.value.toLowerCase(),i=(e.getSearchText?.()??n).toLowerCase();return n.includes(t)||r.includes(t)||i.includes(t)}function Ch(e,t,n){return n?n(e,t):Sh(e,t)}var wh=class extends Event{constructor(e){super(`pk-create`,{bubbles:!0,cancelable:!0,composed:!0}),this.inputValue=e}},Th=[th,T`
    ${oo}
    @layer pk-component {
        :host {
            display: inline-block;
            position: relative;
            width: fit-content;
            max-width: 100%;
            align-self: flex-start;
            flex: none;
            color: var(--pk-color-gray-700);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
            --pk-combobox-min-height: 0;
            --pk-combobox-trigger-min-height: var(--pk-btn-height-default);
            --pk-combobox-padding-block: calc((var(--pk-control-height-default) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 10px;
            --pk-combobox-font-size: var(--pk-control-font-default);
            --pk-combobox-line-height: var(--pk-input-control-line-height, 1.25rem);
            --pk-combobox-decoration-size: 0.875rem;
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 6px;
            --pk-select-item-padding-inline: 10px;
            --pk-select-item-padding-inline-end: 2rem;
            --pk-select-item-font-size: 14px;
            --pk-select-item-line-height: 1.4;
            --pk-select-item-indicator-size: 0.75rem;
            --pk-select-item-indicator-inset: 0.5rem;
            /* v1 ComboboxLabel default: text-xs → 12px (was 11px). */
            --pk-select-group-label-font-size: 12px;
        }

        :host([width='full']) {
            display: block;
            width: 100%;
        }

        :host([width='full']) .control {
            width: 100%;
        }

        .control {
            display: inline-flex;
            align-items: center;
            --pk-combobox-control-gap: 0.5rem;
            gap: var(--pk-combobox-control-gap);
            /* Fill the host — consumers set min-width/width on :host; fit-content here
               left a dead hit strip beside the painted field (same class of bug as dropdown). */
            width: 100%;
            max-width: 100%;
            min-width: 0;
            min-height: var(--pk-combobox-min-height);
            margin: 0;
            padding: var(--pk-combobox-padding-block) var(--pk-combobox-padding-inline);
            border: 1px solid transparent;
            border-radius: var(--pk-radius-lg);
            --pk-combobox-fill: var(--pk-color-slate-250);
            --pk-combobox-fill-hover: var(--pk-color-slate-300);
            background: var(--pk-combobox-fill);
            color: var(--pk-color-gray-700);
            font: inherit;
            font-size: var(--pk-combobox-font-size);
            line-height: var(--pk-input-control-line-height, 1.25rem);
            white-space: nowrap;
            cursor: text;
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
        }

        .control[data-popup-open] {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-color-white);
        }

        :host(:not([disabled])) .control:hover:not(.is-disabled) {
            background: var(--pk-combobox-fill-hover);
        }

        :host(:not([disabled])) .control[data-popup-open]:hover:not(.is-disabled),
        :host(:not([disabled])) .control[data-popup-open]:focus-within:not(.is-disabled) {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-color-white);
        }

        :host(:not([invalid]):not(:state(user-invalid))) .control:focus-within,
        :host(:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) .control {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-color-white);
        }

        .control.is-disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .control-start,
        .control-end {
            display: inline-flex;
            align-items: center;
            flex-shrink: 0;
            line-height: 0;
            color: var(--pk-color-gray-600);
        }

        slot[name='start']::slotted(svg),
        slot[name='end']::slotted(svg) {
            width: var(--pk-combobox-decoration-size);
            height: var(--pk-combobox-decoration-size);
        }

        .combobox-input {
            --_focus-outline-offset: 1px;
            flex: 1 1 auto;
            width: 100%;
            min-width: 0;
            margin: 0;
            padding: 0;
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            line-height: var(--pk-input-control-line-height, 1.25rem);
            outline: none;
        }

        .combobox-input::placeholder {
            color: currentColor;
        }

        :host([data-has-value]) .combobox-input::placeholder,
        .control[data-popup-open] .combobox-input::placeholder,
        .control:focus-within .combobox-input::placeholder {
            color: var(--pk-color-gray-400);
        }

        /* Expand/clear: the button box IS the hit target. Negative margins cancel the
           control padding / half-gap in layout, while matching extra width/height keeps
           the painted (and clickable) box flush to the field edge — so flex centering
           places the glyph in the middle of the real hit area. */
        .icon-button,
        .clear-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            align-self: stretch;
            box-sizing: border-box;
            width: calc(var(--pk-combobox-decoration-size) + var(--pk-combobox-control-gap));
            height: auto;
            min-height: var(--pk-combobox-decoration-size);
            margin-block: calc(-1 * var(--pk-combobox-padding-block));
            margin-inline: calc(-0.5 * var(--pk-combobox-control-gap));
            padding: 0;
            border: 0;
            border-radius: 0;
            background: transparent;
            color: var(--pk-color-gray-600);
            cursor: pointer;
            outline: none;
        }

        /* Trailing control absorbs the control's inline-end padding into its hit box,
           with the same 4px glyph inset as pk-copy-button[slot=end]. */
        .control > .expand-button,
        .control > .clear-button:last-child {
            width: calc(
                var(--pk-combobox-decoration-size) + (0.5 * var(--pk-combobox-control-gap)) +
                    var(--pk-combobox-padding-inline)
            );
            margin-inline-start: calc(-0.5 * var(--pk-combobox-control-gap));
            margin-inline-end: calc(-1 * var(--pk-combobox-padding-inline) + 4px);
        }

        .icon-button:disabled,
        .clear-button:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            line-height: 0;
            pointer-events: none;
            color: var(--pk-color-gray-600);
        }

        .icon svg {
            display: block;
            width: 0.75rem;
            height: 0.75rem;
        }

        .clear-button-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            line-height: 0;
            pointer-events: none;
        }

        .clear-button-icon svg {
            display: block;
            width: 0.75rem;
            height: 0.75rem;
        }

        .control--multiple {
            --pk-combobox-control-gap: 0.25rem;
            /* Chips wrap inside their own row; trailing decorations keep their reserved space. */
            flex-wrap: nowrap;
            align-items: center;
            align-content: center;
            width: 100%;
            max-width: 100%;
            height: auto;
            min-height: 0;
            padding: var(--pk-combobox-padding-block) var(--pk-combobox-padding-inline);
            gap: var(--pk-combobox-control-gap);
            border: var(--pk-input-border);
            border-radius: var(--pk-input-border-radius);
            background: var(--pk-input-bg);
            cursor: text;
        }

        :host([multiple][width='full']) .control--multiple {
            width: 100%;
        }

        :host([multiple]) .control:hover:not(.is-disabled) {
            background: var(--pk-input-bg);
        }

        :host([multiple]:not([invalid]):not(:state(user-invalid))) .control[data-popup-open],
        :host([multiple]:not([invalid]):not(:state(user-invalid))) .control:focus-within,
        :host([multiple]:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) .control {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-input-bg);
        }

        .chips {
            display: flex;
            flex: 1 1 auto;
            flex-wrap: wrap;
            gap: 0.25rem;
            align-items: center;
            min-width: 0;
        }

        .tag {
            /* v1 ComboboxChip: text-xs + py-[2px] → 20px; face color gray-700. */
            --pk-combobox-tag-height: 20px;
            --pk-combobox-tag-padding-inline-start: 6px;
            --pk-combobox-tag-remove-width: 1.25rem;
            display: inline-flex;
            box-sizing: border-box;
            align-items: center;
            justify-content: center;
            gap: 0.125rem;
            max-width: 100%;
            height: var(--pk-combobox-tag-height);
            padding-block: 0;
            padding-inline: var(--pk-combobox-tag-padding-inline-start) 0;
            border-radius: var(--pk-radius-sm);
            background: var(--pk-color-slate-200);
            color: var(--pk-color-gray-700);
            font-size: 12px;
            font-weight: 500;
            line-height: 1rem;
            white-space: nowrap;
        }

        .tag-label {
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Chip remove: fill the chip end so the glyph centers in the real target. */
        .tag-remove {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            align-self: stretch;
            box-sizing: border-box;
            width: var(--pk-combobox-tag-remove-width);
            height: auto;
            min-height: 0;
            margin: 0;
            padding: 0;
            border: 0;
            border-radius: 0;
            background: transparent;
            color: inherit;
            cursor: pointer;
            opacity: 0.5;
            outline: none;
        }

        .tag-remove:hover {
            opacity: 1;
        }

        .tag-remove-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            line-height: 0;
            pointer-events: none;
        }

        .tag-remove-icon svg {
            display: block;
            width: 0.625rem;
            height: 0.625rem;
        }

        .combobox-input--inline {
            flex: 1 1 4rem;
            width: auto;
            min-width: 4rem;
            padding: 0;
        }

        :host([multiple]) .control:not([data-popup-open]):not(:focus-within) {
            background: var(--pk-input-bg);
        }

        :host([multiple]) .combobox-input::placeholder {
            color: var(--pk-color-gray-400);
        }

        .create-option {
            display: flex;
            align-items: center;
            width: 100%;
            margin: 0;
            min-height: var(--pk-select-item-min-height);
            padding-block: var(--pk-select-item-padding-block);
            padding-inline: var(--pk-select-item-padding-inline);
            border: 0;
            background: transparent;
            color: var(--pk-color-gray-700);
            font: inherit;
            font-size: var(--pk-select-item-font-size);
            line-height: var(--pk-select-item-line-height);
            text-align: left;
            cursor: pointer;
            outline: none;
            box-sizing: border-box;
        }

        .create-option:hover,
        .create-option.is-highlighted {
            background: var(--pk-color-slate-100);
        }

        .value-input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .panel ::slotted(pk-separator) {
            margin: 4px 0;
        }

        .panel {
            width: max-content;
            min-width: var(--pk-combobox-anchor-width, 8rem);
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-md);
            background: var(--pk-color-white);
            box-shadow: var(--pk-shadow-popup);
            color: var(--pk-color-gray-700);
            outline: none;
        }

        .panel-body {
            max-height: 16rem;
            overflow: auto;
        }

        .panel--popup {
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .panel--popup .panel-body {
            flex: 1 1 auto;
            min-height: 0;
        }

        :host([popup-mode]) .control--popup {
            display: inline-flex;
            width: 100%;
            max-width: 100%;
            min-height: 0;
            padding: 0;
            border: 0;
            border-radius: 0;
            background: transparent;
            gap: 0;
            cursor: default;
        }

        :host([popup-mode]) .control--popup:hover:not(.is-disabled) {
            background: transparent;
        }

        /* Popup mode paints chrome on the trigger / panel input — do not keep the
           shared .control[data-popup-open] focus ring around the closed-state button. */
        :host([popup-mode]) .control--popup[data-popup-open],
        :host([popup-mode]) .control--popup[data-popup-open]:hover:not(.is-disabled),
        :host([popup-mode]) .control--popup[data-popup-open]:focus-within:not(.is-disabled),
        :host([popup-mode]:not([invalid]):not(:state(user-invalid))) .control--popup:focus-within,
        :host([popup-mode]:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) .control--popup {
            border: 0;
            box-shadow: none;
            background: transparent;
        }

        .popup-trigger {
            display: inline-flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            width: 100%;
            min-width: 12rem;
            max-width: 100%;
            min-height: var(--pk-combobox-trigger-min-height);
            margin: 0;
            padding: var(--pk-combobox-padding-block) var(--pk-combobox-padding-inline);
            border: 1px solid transparent;
            border-radius: var(--pk-input-border-radius);
            /* Match input-mode fill / v1 default Button — not a white outlined field. */
            background: var(--pk-combobox-fill, var(--pk-color-slate-250));
            color: var(--pk-color-gray-700);
            font: inherit;
            font-size: var(--pk-combobox-font-size);
            font-weight: 400;
            line-height: var(--pk-combobox-line-height);
            text-align: left;
            white-space: nowrap;
            cursor: pointer;
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
        }

        .popup-trigger:hover:not(:disabled) {
            background: var(--pk-combobox-fill-hover, var(--pk-color-slate-300));
        }

        .popup-trigger:active:not(:disabled),
        .control--popup[data-popup-open] .popup-trigger:not(:disabled) {
            background: var(--pk-combobox-fill-hover, var(--pk-color-slate-300));
        }

        .control--popup[data-popup-open] .popup-trigger:not(:disabled) {
            border-color: transparent;
            box-shadow: none;
        }

        .control--popup:not([data-popup-open]) .popup-trigger:focus-visible,
        :host([data-state='focus-visible']) .control--popup:not([data-popup-open]) .popup-trigger {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-color-white);
        }

        .popup-trigger:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .popup-trigger-value {
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .popup-trigger-value.is-placeholder {
            /* Trigger label is button text, not an input placeholder — keep it readable. */
            color: var(--pk-color-gray-700);
        }

        .popup-trigger-icon {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            line-height: 0;
        }

        .popup-trigger-icon svg {
            display: block;
            width: 0.75rem;
            height: 0.75rem;
        }

        .panel-search {
            flex: none;
            padding: 0.25rem;
        }

        .panel-input {
            display: block;
            width: 100%;
            min-width: 0;
            margin: 0;
            padding: 6px 8px;
            border: var(--pk-input-border);
            border-radius: var(--pk-input-border-radius);
            background: color-mix(in srgb, var(--pk-input-bg) 30%, transparent);
            color: var(--pk-color-gray-700);
            font: inherit;
            font-size: var(--pk-combobox-font-size);
            line-height: 1.4;
            outline: none;
            box-sizing: border-box;
        }

        .panel-input::placeholder {
            color: var(--pk-color-gray-400);
        }

        .panel-input:focus {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
            background: var(--pk-color-white);
        }

        :host([popup-mode][size='xxs']) .popup-trigger-icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        :host([popup-mode][size='xs']) .popup-trigger-icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        :host([popup-mode][size='xxs']) .panel-input {
            padding: 4px 8px;
            font-size: var(--pk-control-font-xxs);
        }

        :host([popup-mode][size='xs']) .panel-input {
            padding: 4px 8px;
            font-size: var(--pk-control-font-xs);
        }

        :host([popup-mode][size='sm']) .panel-input {
            font-size: var(--pk-control-font-sm);
        }

        :host([popup-mode][size='lg']) .panel-input {
            padding-block: 8px;
            padding-inline: 12px;
        }

        :host([popup-mode][width='full']) .popup-trigger {
            width: 100%;
        }

        .panel:not([data-open]):not(.closing) {
            opacity: 0;
            pointer-events: none;
        }

        .panel[data-open]:not(.closing) {
            opacity: 1;
            pointer-events: auto;
        }

        .panel[hidden] {
            display: none !important;
        }

        .empty {
            display: flex;
            align-items: center;
            margin: 0;
            min-height: var(--pk-select-item-min-height, var(--pk-input-height));
            padding-block: var(--pk-select-item-padding-block);
            padding-inline: var(--pk-select-item-padding-inline);
            border: var(--pk-select-trigger-border-width, 1px) solid transparent;
            box-sizing: border-box;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-control-font-lg);
            line-height: var(--pk-select-item-line-height);
        }

        .async-status {
            display: flex;
            align-items: center;
            margin: 0;
            min-height: var(--pk-select-item-min-height, var(--pk-input-height));
            padding-block: var(--pk-select-item-padding-block);
            padding-inline: var(--pk-select-item-padding-inline);
            border: var(--pk-select-trigger-border-width, 1px) solid transparent;
            box-sizing: border-box;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-select-item-font-size);
            line-height: var(--pk-select-item-line-height);
        }

        :host([invalid]) .control,
        :host(:state(user-invalid)) .control {
            border-color: var(--pk-color-rose-600);
        }

        :host([multiple][invalid]) .control,
        :host([multiple]:state(user-invalid)) .control {
            border-color: var(--pk-color-rose-600);
        }

        :host([invalid]) .control:focus-within,
        :host([invalid][data-state='focus-visible']) .control,
        :host(:state(user-invalid)) .control:focus-within,
        :host(:state(user-invalid)[data-state='focus-visible']) .control {
            border-color: var(--pk-color-rose-600);
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        :host([size='xxs']) {
            --pk-combobox-min-height: 0;
            --pk-combobox-trigger-min-height: var(--pk-control-height-xxs);
            --pk-combobox-padding-block: calc((var(--pk-control-height-xxs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 8px;
            --pk-combobox-font-size: var(--pk-control-font-xxs);
            --pk-combobox-decoration-size: 0.625rem;
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 4px;
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xxs);
            --pk-select-item-indicator-size: 0.75rem;
            --pk-select-item-indicator-inset: 0.5rem;
            /* v1 ComboboxLabel xs: text-[11px] */
            --pk-select-group-label-font-size: 11px;
        }

        :host([size='xs']) {
            --pk-combobox-min-height: 0;
            --pk-combobox-trigger-min-height: var(--pk-btn-height-xs);
            --pk-combobox-padding-block: calc((var(--pk-control-height-xs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 8px;
            --pk-combobox-font-size: var(--pk-control-font-xs);
            --pk-combobox-decoration-size: 0.625rem;
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 4px;
            --pk-select-item-padding-inline: 8px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-xs);
            --pk-select-item-indicator-size: 0.75rem;
            --pk-select-item-indicator-inset: 0.5rem;
            /* v1 ComboboxLabel xs: text-[11px] */
            --pk-select-group-label-font-size: 11px;
        }

        :host([size='xxs']) .control {
            border-radius: var(--pk-radius-sm);
        }

        :host([size='xs']) .control {
            border-radius: var(--pk-radius-sm);
        }

        :host([size='xxs']) .icon svg,
        :host([size='xxs']) .clear-button-icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        :host([size='xs']) .icon svg,
        :host([size='xs']) .clear-button-icon svg {
            width: 0.625rem;
            height: 0.625rem;
        }

        :host([size='sm']) {
            --pk-combobox-min-height: 0;
            --pk-combobox-trigger-min-height: var(--pk-btn-height-sm);
            --pk-combobox-padding-block: calc((var(--pk-control-height-sm) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 10px;
            --pk-combobox-font-size: var(--pk-control-font-sm);
            --pk-combobox-decoration-size: 0.6875rem;
            --pk-select-item-min-height: 0;
            --pk-select-item-padding-block: 6px;
            --pk-select-item-padding-inline: 10px;
            --pk-select-item-padding-inline-end: 1.75rem;
            --pk-select-item-font-size: var(--pk-control-font-sm);
            --pk-select-item-indicator-inset: 0.625rem;
            /* v1 ComboboxLabel sm: text-[12px] — empty dropzone field picker uses sm. */
            --pk-select-group-label-font-size: 12px;
        }

        :host([size='sm']) .control {
            border-radius: var(--pk-radius-md);
        }

        :host([size='sm']) .popup-trigger {
            border-radius: var(--pk-radius-md);
        }

        :host([size='sm']) .icon svg,
        :host([size='sm']) .clear-button-icon svg {
            width: 0.6875rem;
            height: 0.6875rem;
        }

        :host([size='lg']) {
            --pk-combobox-trigger-min-height: var(--pk-btn-height-lg);
            --pk-combobox-padding-block: calc((var(--pk-control-height-lg) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 12px;
            --pk-combobox-font-size: var(--pk-control-font-lg);
            --pk-combobox-decoration-size: 1rem;
            --pk-select-item-padding-block: 8px;
            --pk-select-item-padding-inline: 12px;
            --pk-select-item-font-size: var(--pk-control-font-lg);
            --pk-select-item-indicator-inset: 0.75rem;
            /* v1 ComboboxLabel lg: text-sm → 14px */
            --pk-select-group-label-font-size: 14px;
        }

        :host([size='xl']) {
            --pk-combobox-trigger-min-height: var(--pk-btn-height-xl);
            --pk-combobox-padding-block: calc((var(--pk-control-height-xl) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-combobox-padding-inline: 14px;
            --pk-combobox-font-size: var(--pk-control-font-xl);
            --pk-combobox-decoration-size: 1.125rem;
            --pk-select-item-padding-block: 10px;
            --pk-select-item-padding-inline: 14px;
            --pk-select-item-padding-inline-end: 2.25rem;
            --pk-select-item-font-size: var(--pk-control-font-xl);
            --pk-select-item-indicator-inset: 0.875rem;
            /* v1 ComboboxLabel xl: text-base → 16px */
            --pk-select-group-label-font-size: 16px;
        }

        :host([size='xl']) .icon svg,
        :host([size='xl']) .clear-button-icon svg {
            width: 0.875rem;
            height: 0.875rem;
        }
    }
`],Eh=C(w.chevronDown),eg=C(w.xmark),G=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`blur`,`input`],this.open=!1,this.multiple=!1,this.placement=`bottom-start`,this.sideOffset=6,this.clearable=!1,this.withClear=!1,this.allowCreate=!1,this.allowCustomValue=!1,this.autoHighlight=!1,this.popupMode=!1,this.searchPlaceholder=`Search`,this.invalid=!1,this.size=`default`,this.placeholder=``,this.emptyMessage=`No options found.`,this.value=``,this.defaultValue=``,this.values=[],this.defaultValues=[],this.label=``,this.instructions=``,this.ariaLabel=null,this.loopFocus=!0,this.filter=null,this.async=!1,this.loadingMessage=`Searching…`,this.startTypingMessage=`Start typing to search…`,this.fetchOptions=null,this.hasSlotController=new wa(this,`start`,`end`),this.listboxId=il(`pk-combobox-listbox`),this.inputId=il(`pk-combobox-input`),this.createOptionId=il(`pk-combobox-create`),this.options=[],this.inputValue=``,this.hasInputSinceOpening=!1,this.highlightedIndex=-1,this.createOptionHighlighted=!1,this.closing=!1,this.panelAnimated=!1,this.dismissRegistered=!1,this.panelEventTarget=null,this.selectedOptionMeta=null,this.asyncFetcher=null,this.asyncLoading=!1,this.asyncError=null,this.handleOptionsMutation=(e={})=>{let t=this.getOptionElements(),n=t.length!==this.options.length||t.some((e,t)=>e!==this.options[t]);this.options=t,this.applySelection(),e.render!==!1&&n&&this.requestUpdate()},this.syncOptions=()=>{this.handleOptionsMutation({render:!0})},this.togglePanel=e=>{e?.preventDefault(),e?.stopPropagation(),this.disabled||(this.open||this.closing?this.closePanel(`api`):this.openPanel())},this.onDocumentPointerDown=e=>{this.isPointerInside(e)||this.closePanel(`light-dismiss`)},this.onDocumentKeyDown=e=>{if(!this.open)return;if(e.key===`Escape`){if(!vs(this))return;e.preventDefault(),e.stopPropagation(),this.closePanel(`escape`);return}let t=this.panelInput;if(t&&e.composedPath().includes(t)||!(nh.has(e.key)||rh(e)))return;let n=this.panelElement,r=e.composedPath();n&&r.includes(n)&&Em(e,{anchor:this.controlElement,panel:n})&&(e.preventDefault(),e.stopPropagation(),this.onListboxKeyDown(e))},this.handleOptionSelect=e=>{let{value:t}=e.detail;this.multiple?(this.values=this.values.includes(t)?this.values.filter(e=>e!==t):[...this.values,t],this.inputValue=``,this.applySelection(),this.emitValueChange(),this.activeInput?.focus({preventScroll:!0})):(this.value=t,this.syncSelectedOptionMeta(),this.applySelection(),this.closePanel(`api`),this.emitValueChange())},this.handleOptionHighlight=e=>{if(!this.open)return;let t=this.getEnabledVisibleOptions().findIndex(t=>t.value===e.detail.value);t!==-1&&t!==this.highlightedIndex&&(this.highlightedIndex=t,this.syncHighlight())},this.handleControlMouseDown=e=>{if(this.disabled||this.usesPopupMode||e.composedPath().some(e=>e instanceof HTMLElement?e.classList.contains(`icon-button`)||e.classList.contains(`clear-button`)||e.classList.contains(`tag-remove`):!1))return;let t=e.target===this.activeInput;!this.open&&!this.closing?(t||e.preventDefault(),this.activeInput?.focus({preventScroll:!0}),this.openPanel()):t||(e.preventDefault(),this.activeInput?.focus({preventScroll:!0}))},this.handleTriggerKeyDown=e=>{this.disabled||(e.key===`Enter`||e.key===` `?(e.preventDefault(),this.togglePanel(e)):e.key===`ArrowDown`&&!this.open&&(e.preventDefault(),this.openPanel()))},this.handleListboxKeyDownEvent=e=>{this.open&&this.onListboxKeyDown(e.detail.keyboardEvent)},this.handleCreateMouseEnter=()=>{if(!this.open)return;let e=this.getEnabledVisibleOptions();this.highlightedIndex=e.length,this.syncHighlight()},this.handleCreateKeyDown=e=>{e.preventDefault(),e.stopPropagation(),this.onListboxKeyDown(e)}}static{this.styles=Th}static get validators(){return[...super.validators,tl(),{observedAttributes:[`required`],checkValidity:e=>{let t={message:`Please select an item in the list.`,isValid:!0,invalidKeys:[]};return!e.required||!(e.multiple?e.values.length===0:!e.value)||(t.isValid=!1,t.invalidKeys.push(`valueMissing`)),t}}]}get panelElement(){return this.popupElement?.getContentElement()??null}get panelInput(){return this.panelElement?.querySelector(`.panel-input`)}get panelBodyElement(){return this.panelElement?.querySelector(`.panel-body`)}get usesPopupMode(){return this.popupMode&&!this.multiple}focus(e){(this.usesPopupMode?this.popupTrigger:this.controlInput)?.focus(e)}get activeInput(){return this.usesPopupMode?this.panelInput:this.controlInput}keepsFocusOnInput(){return!!this.activeInput}maintainInputFocus(){this.activeInput?.focus({preventScroll:!0})}get listScrollContainer(){return this.panelBodyElement??this.panelElement??this}connectedCallback(){this.instructions=this.getAttribute(`hint`)??this.instructions,this.refreshOptions(),super.connectedCallback(),this.syncHasValueAttribute(),this.addEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),this.optionsObserver=new MutationObserver(()=>{this.handleOptionsMutation({render:!0})}),this.optionsObserver.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){this.unbindPanelEvents(),this.removeEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),this.optionsObserver?.disconnect(),this.liveRegion?.destroy(),this.liveRegion=void 0,this.asyncFetcher?.cancel(),this.closePanel(`api`),super.disconnectedCallback()}updated(e){(e.has(`value`)||e.has(`values`)||e.has(`multiple`))&&(this.syncHasValueAttribute(),this.syncSelectedOptionMeta(),this.applySelection()),(e.has(`values`)||e.has(`multiple`))&&this.syncFormValue(),bh(this.activeInput,this.open?this.getActiveDescendant():null),super.updated(e)}get validationTarget(){return this.activeInput??this.popupTrigger??this.controlElement}getAriaMirrorTarget(){return this.activeInput??this.popupTrigger??this.controlElement??null}syncFormValue(){if(!this.name)this.setFormValue(null);else if(this.multiple){let e=new FormData;for(let t of this.values)e.append(this.name,t);this.setFormValue(e)}else this.setFormValue(this.value||``)}resetToDefaultValue(){this.multiple?this.values=[...this.defaultValues]:this.value=this.defaultValue,this.inputValue=``,this.applySelection()}restoreFormState(e){e instanceof FormData&&this.name?this.values=e.getAll(this.name).map(String):typeof e==`string`&&(this.value=e)}syncHasValueAttribute(){this.toggleAttribute(`data-has-value`,this.hasSelection())}getOptionElements(){let e=this.popupElement?.getContentElement()?.querySelectorAll(`pk-option`);return e&&e.length>0?[...e]:[...this.querySelectorAll(`pk-option`)]}refreshOptions(){this.handleOptionsMutation({render:!1})}bindPanelEvents(){let e=this.panelElement;e&&e!==this.panelEventTarget&&(this.unbindPanelEvents(),this.panelEventTarget=e,e.addEventListener(`pk-option-select`,this.handleOptionSelect),e.addEventListener(`pk-option-highlight`,this.handleOptionHighlight),e.addEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent))}unbindPanelEvents(){this.panelEventTarget&&=(this.panelEventTarget.removeEventListener(`pk-option-select`,this.handleOptionSelect),this.panelEventTarget.removeEventListener(`pk-option-highlight`,this.handleOptionHighlight),this.panelEventTarget.removeEventListener(`pk-listbox-keydown`,this.handleListboxKeyDownEvent),null)}isOptionInHiddenGroup(e){return!!e.closest(`pk-option-group`)?.hidden}matchesFilter(e,t){return Ch(e,t,this.filter)}getFilterQuery(){return!this.open||!this.multiple&&!this.hasInputSinceOpening&&!this.usesPopupMode?``:this.inputValue.trim().toLowerCase()}getVisibleOptions(){if(this.usesAsyncSearch)return this.options.filter(e=>!this.isOptionInHiddenGroup(e));let e=this.getFilterQuery();return this.options.filter(t=>this.isOptionInHiddenGroup(t)?!1:!e||this.matchesFilter(t,e))}getEnabledVisibleOptions(){return this.getVisibleOptions().filter(e=>!e.disabled)}getSelectedOptions(){if(this.multiple){let e=new Map(this.options.map(e=>[e.value,e]));return this.values.map(t=>e.get(t)).filter(e=>e!==void 0)}let e=this.options.find(e=>e.value===this.value);return e?[e]:[]}getSelectedOption(){return this.options.find(e=>e.value===this.value)}get usesAsyncSearch(){return this.async&&!!this.fetchOptions&&!this.multiple&&!this.usesPopupMode}getSelectedLabel(){return this.getSelectedOption()?.getLabel()??this.selectedOptionMeta?.label??this.value}clearAsyncOptionNodes(){this.querySelectorAll(`:scope > pk-option, :scope > pk-option-group, :scope > pk-separator`).forEach(e=>e.remove())}renderAsyncOptionNodes(e){let t=this.mergeAsyncItems(e);this.clearAsyncOptionNodes();for(let e of t){let t=document.createElement(`pk-option`);t.value=e.value,t.textContent=e.label,this.append(t)}this.handleOptionsMutation({render:!0})}mergeAsyncItems(e){if(!this.value)return e;let t=this.selectedOptionMeta??{value:this.value,label:this.getSelectedOption()?.getLabel()??this.value};return e.some(e=>e.value===t.value)?e:[...e,t]}syncSelectedOptionMeta(){if(!this.value){this.selectedOptionMeta=null;return}let e=this.getSelectedOption();e&&(this.selectedOptionMeta={value:e.value,label:e.getLabel()})}scheduleAsyncFetch(e){this.ensureAsyncFetcher().schedule(e)}ensureAsyncFetcher(){return this.asyncFetcher||=new xh(()=>this.fetchOptions,{errorLabel:`combobox options`,onLoading:()=>{this.asyncLoading=!0,this.asyncError=null},onResults:e=>{this.renderAsyncOptionNodes(e)},onError:e=>{this.asyncError=e},onSettled:()=>{this.asyncLoading=!1},onEmptyQuery:()=>{this.asyncLoading=!1,this.asyncError=null,this.renderAsyncOptionNodes(this.value&&this.selectedOptionMeta?[this.selectedOptionMeta]:[])}}),this.asyncFetcher}getAsyncStatusMessage(){if(!this.usesAsyncSearch||!this.open)return null;if(this.asyncLoading)return this.loadingMessage;if(this.asyncError)return this.asyncError;let e=this.inputValue.trim();return e?this.getEnabledVisibleOptions().length===0&&!this.shouldShowCreateOption()?`No matches for "${e}".`:null:this.value?null:this.startTypingMessage}isSelected(e){return this.multiple?this.values.includes(e):this.value===e}getDisplayInputValue(){return this.usesPopupMode||this.multiple||this.open?this.inputValue:this.hasSelection()?this.getSelectedLabel():``}getTriggerDisplayValue(){return this.hasSelection()?this.getSelectedLabel():this.placeholder}isTriggerPlaceholder(){return!this.hasSelection()}hasSelection(){return this.multiple?this.values.length>0:!!(this.getSelectedOption()||this.selectedOptionMeta||this.value)}shouldShowCreateOption(){if(!this.allowCreate||!this.open||!this.multiple&&!this.hasInputSinceOpening)return!1;let e=this.inputValue.trim();if(!e)return!1;let t=e.toLowerCase();return!this.options.some(e=>e.getLabel().toLowerCase()===t||e.value.toLowerCase()===t)}getListboxNavItems(){let e=this.getEnabledVisibleOptions();return this.shouldShowCreateOption()&&this.createOptionElement?[...e,this.createOptionElement]:e}applySelection(){let e=this.getVisibleOptions(),t=this.open?this.getFilterQuery():``;vh({host:this,options:this.options,visible:e,listboxId:this.listboxId,filterQuery:t,isSelected:e=>this.isSelected(e)}),this.syncValueInput(),this.open&&(this.syncHighlight(),this.announceFilterResults())}syncValueInput(){this.input&&(this.input.value=this.multiple?this.values.join(`,`):this.value,this.input.required=this.required)}syncHighlightedIndexToSelection(){if(this.multiple)return;let e=this.getEnabledVisibleOptions();if(!this.value||e.length===0)return;let t=e.findIndex(e=>e.value===this.value);t>=0&&(this.highlightedIndex=t)}resetHighlightedIndexOnOpen(){if(this.autoHighlight){if(this.value){this.syncHighlightedIndexToSelection();return}this.highlightedIndex=0}else this.highlightedIndex=-1}syncHighlight(){let e=this.getEnabledVisibleOptions(),t=this.shouldShowCreateOption(),n=e.length+ +!!t;for(let e of this.options)e.highlighted=!1,e.focusIndex=-1;if(this.createOptionHighlighted=!1,n===0||this.highlightedIndex<0)return;if(this.highlightedIndex>=n&&(this.highlightedIndex=n-1),t&&this.highlightedIndex===e.length){this.createOptionHighlighted=!0,this.keepsFocusOnInput()||this.createOptionElement?.focus({preventScroll:!0}),lc(this.createOptionElement,this.listScrollContainer,`vertical`,`auto`),this.keepsFocusOnInput()&&this.maintainInputFocus();return}let r=e[this.highlightedIndex];r&&(r.highlighted=!0,r.focusIndex=this.keepsFocusOnInput()?-1:0,lc(r,this.listScrollContainer,`vertical`,`auto`),this.keepsFocusOnInput()&&this.maintainInputFocus())}getActiveDescendant(){let e=this.getEnabledVisibleOptions();return this.shouldShowCreateOption()&&this.highlightedIndex===e.length?this.createOptionElement??null:e[this.highlightedIndex]??null}announceFilterResults(){this.liveRegion||=new al(`polite`);let e=this.getEnabledVisibleOptions().length,t=this.getFilterQuery();t&&(this.shouldShowCreateOption()?this.liveRegion.announce(`Create ${t}`):this.liveRegion.announce(e===0?`${this.emptyMessage}`:`${e} ${e===1?`result`:`results`} available`))}async show(){this.open||this.closing||this.disabled||await this.openPanel()}async hide(e=`api`){this.open&&!this.closing&&await this.closePanel(e)}openPanel(){let e=this.controlElement;if(!e)return Promise.resolve();if(this.open)return this.activeInput?.focus({preventScroll:!0}),Promise.resolve();if(this.closing)return Promise.resolve();this.dispatchEvent(new xs),this.closing=!1,this.panelAnimated=!1,this.open=!0,this.hasInputSinceOpening=!1,this.inputValue=this.usesPopupMode?``:!this.multiple&&this.hasSelection()?this.getSelectedLabel():``,this.applySelection(),this.resetHighlightedIndexOnOpen(),this.usesAsyncSearch&&(this.syncSelectedOptionMeta(),this.asyncError=null,this.asyncLoading=!1,this.renderAsyncOptionNodes(this.selectedOptionMeta?[this.selectedOptionMeta]:[]));let t=e.getBoundingClientRect().width;return this.style.setProperty(`--pk-combobox-anchor-width`,`${t}px`),this.popupElement.active=!0,this.panelElement&&(this.panelElement.hidden=!1,nd(this.panelElement,this.placement)),this.registerDismissHandlers(),this.syncHighlight(),this.usesPopupMode?this.popupTrigger?.blur():this.activeInput?.focus({preventScroll:!0}),this.updateComplete.then(async()=>{let e=await rd(this.popupElement,this.placement,300,{requireEvent:!0});if(this.panelElement&&nd(this.panelElement,e),this.panelAnimated=!0,this.bindPanelEvents(),this.refreshOptions(),this.activeInput?.focus({preventScroll:!0}),this.highlightedIndex>=0&&!this.keepsFocusOnInput()){let e=this.getEnabledVisibleOptions(),t=this.highlightedIndex;this.shouldShowCreateOption()&&t===e.length?this.createOptionElement?.focus({preventScroll:!0}):e[t]?.focusControl()}this.dispatchEvent(new Ss),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0}))})}commitCustomValueIfAllowed(){if(this.multiple||!this.allowCustomValue)return!1;let e=this.inputValue.trim();if(!e)return!1;let t=this.options.find(t=>t.getLabel().toLowerCase()===e.toLowerCase()||t.value.toLowerCase()===e.toLowerCase())?.value??e;return this.value!==t&&(this.value=t,!0)}commitInputOnClose(e){return this.multiple||this.usesPopupMode?!1:this.hasInputSinceOpening?this.inputValue.trim()?this.shouldCommitCustomValueOnClose(e)?this.commitCustomValueIfAllowed():!1:this.value?(this.value=``,!0):!1:this.shouldCommitCustomValueOnClose(e)?this.commitCustomValueIfAllowed():!1}shouldCommitCustomValueOnClose(e){return e===`light-dismiss`||e===`pointer-dismiss`}async closePanel(e=`unknown`){if(!this.open||this.closing)return;let t=new Cs(e);if(!this.dispatchEvent(t))return;let n=this.commitInputOnClose(e);this.unbindPanelEvents(),this.closing=!0,this.panelAnimated=!1,await _h(this.panelElement),this.open=!1,this.closing=!1,this.panelAnimated=!1,this.hasInputSinceOpening=!1,this.inputValue=``,this.panelElement&&(this.panelElement.hidden=!0,this.panelElement.removeAttribute(`data-side`)),this.popupElement.active=!1,this.unregisterDismissHandlers(),this.applySelection(),this.usesAsyncSearch&&(this.asyncFetcher?.cancel(),this.asyncLoading=!1,this.asyncError=null,this.renderAsyncOptionNodes(this.selectedOptionMeta?[this.selectedOptionMeta]:[])),n&&(this.syncHasValueAttribute(),this.emitValueChange()),this.shouldReturnFocusToInput(e)?this.usesPopupMode?this.popupTrigger?.focus({preventScroll:!0}):this.activeInput?.focus({preventScroll:!0}):(this.activeInput?.blur(),this.popupTrigger?.blur()),this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0}))}shouldReturnFocusToInput(e){return e!==`light-dismiss`&&e!==`pointer-dismiss`}registerDismissHandlers(){gs(this),this.dismissRegistered=!0,document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`keydown`,this.onDocumentKeyDown,!0)}unregisterDismissHandlers(){this.dismissRegistered&&=(_s(this),!1),document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`keydown`,this.onDocumentKeyDown,!0)}isPointerInside(e){return eh(e,{anchor:this.controlElement,panel:this.panelElement})}handleCreateOption(){let e=this.inputValue.trim();if(!e)return;let t=new wh(e);if(!this.dispatchEvent(t))return;let n=document.createElement(`pk-option`);n.value=e,n.textContent=e,this.append(n),this.multiple?(this.values.includes(e)||(this.values=[...this.values,e]),this.inputValue=``,this.applySelection(),this.emitValueChange(),this.activeInput?.focus({preventScroll:!0})):(this.value=e,this.applySelection(),this.closePanel(`api`),this.emitValueChange())}removeTag(e,t){t.preventDefault(),t.stopPropagation(),this.values=this.values.filter(t=>t!==e),this.applySelection(),this.emitValueChange(),this.activeInput?.focus({preventScroll:!0})}handleClear(e){e.preventDefault(),e.stopPropagation(),this.multiple?this.values=[]:this.value=``,this.inputValue=``,this.selectedOptionMeta=null,this.usesAsyncSearch&&this.renderAsyncOptionNodes([]),this.applySelection(),this.dispatchEvent(new ol),this.emitValueChange(),this.activeInput?.focus()}emitValueChange(){this.dispatchEvent(new CustomEvent(`pk-change`,{detail:{value:this.multiple?[...this.values]:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}handleInput(e){this.hasInputSinceOpening=!0,this.inputValue=e.target.value,this.highlightedIndex=this.autoHighlight?0:-1,this.applySelection(),this.usesAsyncSearch&&(this.asyncError=null,this.scheduleAsyncFetch(this.inputValue.trim())),this.open||this.openPanel()}handleInputKeyDown(e){if(e.key===`Backspace`&&this.multiple&&!this.inputValue&&this.values.length>0)e.preventDefault(),this.values=this.values.slice(0,-1),this.applySelection(),this.emitValueChange();else if(e.key===`Escape`&&this.open){if(e.preventDefault(),this.hasInputSinceOpening&&this.inputValue){this.hasInputSinceOpening=!1,this.inputValue=this.usesPopupMode?``:!this.multiple&&this.hasSelection()?this.getSelectedLabel():``,this.highlightedIndex=this.autoHighlight?0:-1,this.applySelection();return}this.closePanel(`escape`)}else if(e.key===`ArrowDown`&&!this.open)e.preventDefault(),this.openPanel();else if(e.key===`Tab`&&this.open){let e=!1;this.multiple||(e=this.commitCustomValueIfAllowed()),this.closePanel(`api`),e&&(this.syncHasValueAttribute(),this.emitValueChange())}else if(this.open&&e.key===`Enter`&&!this.multiple&&this.getEnabledVisibleOptions().length===0&&this.allowCustomValue&&this.inputValue.trim()&&!this.shouldShowCreateOption()){e.preventDefault();let t=this.commitCustomValueIfAllowed();this.closePanel(`api`),t&&(this.syncHasValueAttribute(),this.emitValueChange())}else this.open&&this.onListboxKeyDown(e)}onListboxKeyDown(e){let t=this.getListboxNavItems(),n=this.getEnabledVisibleOptions();if(this.highlightedIndex<0){if(e.key===`ArrowDown`||e.key===`ArrowRight`){(n.length>0||this.shouldShowCreateOption())&&(e.preventDefault(),this.highlightedIndex=0,this.syncHighlight());return}if(e.key===`ArrowUp`||e.key===`ArrowLeft`){(n.length>0||this.shouldShowCreateOption())&&(e.preventDefault(),this.highlightedIndex=this.shouldShowCreateOption()?n.length:Math.max(n.length-1,0),this.syncHighlight());return}if(e.key===`Enter`||e.key===` `)return}if(e.key===`Enter`&&this.shouldShowCreateOption()&&this.highlightedIndex===n.length)e.preventDefault(),this.handleCreateOption();else if(this.multiple&&(e.key===`Enter`||e.key===` `)){let t=n[this.highlightedIndex];t&&(e.preventDefault(),t.dispatchEvent(new CustomEvent(`pk-option-select`,{detail:{value:t.value},bubbles:!0,composed:!0})))}else this.highlightedIndex=sh(e,{items:t,currentIndex:this.highlightedIndex,multiselect:this.multiple,loop:this.loopFocus,onSelect:e=>{this.highlightedIndex=e,this.syncHighlight()},focusItem:e=>{this.keepsFocusOnInput()||(this.shouldShowCreateOption()&&e===n.length?this.createOptionElement?.focus({preventScroll:!0}):n[e]?.focusControl())},onClose:()=>{this.closePanel(`escape`)}})}renderHostDecorationSlot(e){return this.hasSlotController.test(e)?E`
            <span part=${e} class=${e===`start`?`control-start`:`control-end`}>
                <slot name=${e}></slot>
            </span>
        `:E`<slot name=${e} hidden></slot>`}renderChevronButton(){return E`
            <button
                type="button"
                class="icon-button expand-button"
                part="expand-button"
                aria-label="Toggle options"
                ?disabled=${this.disabled}
                @click=${this.togglePanel}
            >
                <span class="icon" aria-hidden="true">${F(Eh)}</span>
            </button>
        `}renderTags(){return this.getSelectedOptions().map(e=>E`
            <span class="tag" part="tag">
                <span class="tag-label">${e.getLabel()}</span>
                <button
                    type="button"
                    class="tag-remove"
                    part="tag-remove"
                    aria-label=${`Remove ${e.getLabel()}`}
                    ?disabled=${this.disabled}
                    @click=${t=>this.removeTag(e.value,t)}
                >
                    <span class="tag-remove-icon" aria-hidden="true">${F(eg)}</span>
                </button>
            </span>
        `)}shouldShowPlaceholder(){return!this.inputValue.trim()&&!this.hasSelection()}renderInput(){let e=this.shouldShowPlaceholder();return E`
            <input
                part="input"
                class=${I({"combobox-input":!0,"control-input":!0,"combobox-input--inline":this.multiple})}
                type="text"
                role="combobox"
                id=${this.inputId}
                .value=${this.getDisplayInputValue()}
                placeholder=${e?this.placeholder:O}
                ?disabled=${this.disabled}
                aria-label=${this.ariaLabel??O}
                aria-expanded=${this.open?`true`:`false`}
                aria-controls=${this.listboxId}
                aria-autocomplete="list"
                @input=${this.handleInput}
                @keydown=${this.handleInputKeyDown}
            />
        `}renderPanelInput(){return E`
            <div part="panel-search" class="panel-search">
                <input
                    part="panel-input"
                    class="combobox-input panel-input"
                    type="text"
                    role="combobox"
                    id=${this.inputId}
                    .value=${this.inputValue}
                    placeholder=${this.searchPlaceholder}
                    ?disabled=${this.disabled}
                    aria-label=${this.ariaLabel??this.searchPlaceholder}
                    aria-expanded="true"
                    aria-controls=${this.listboxId}
                    aria-autocomplete="list"
                    @input=${this.handleInput}
                    @keydown=${this.handleInputKeyDown}
                />
            </div>
        `}renderPopupTrigger(){return E`
            <button
                type="button"
                part="trigger"
                class="popup-trigger"
                ?disabled=${this.disabled}
                aria-label=${this.ariaLabel??O}
                aria-haspopup="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-controls=${this.listboxId}
                @click=${this.togglePanel}
                @keydown=${this.handleTriggerKeyDown}
            >
                <span
                    class=${I({"popup-trigger-value":!0,"is-placeholder":this.isTriggerPlaceholder()})}
                >
                    ${this.getTriggerDisplayValue()}
                </span>
                <span class="icon popup-trigger-icon" aria-hidden="true">${F(Eh)}</span>
            </button>
        `}renderControlContent(){if(this.usesPopupMode)return this.renderPopupTrigger();let e=(this.clearable||this.withClear)&&this.hasSelection()&&!this.disabled;return this.multiple?E`
                ${this.renderHostDecorationSlot(`start`)}
                <div class="chips" part="tags">
                    ${this.renderTags()}
                    ${this.renderInput()}
                </div>
                ${this.renderHostDecorationSlot(`end`)}
                ${e?E`
                        <button
                            type="button"
                            class="clear-button"
                            part="clear-button"
                            aria-label="Clear selection"
                            ?disabled=${this.disabled}
                            @click=${this.handleClear}
                        >
                            <span class="clear-button-icon" aria-hidden="true">${F(eg)}</span>
                        </button>
                    `:O}
            `:E`
            ${this.renderHostDecorationSlot(`start`)}
            ${this.renderInput()}
            ${this.renderHostDecorationSlot(`end`)}
            ${e?E`
                    <button
                        type="button"
                        class="clear-button"
                        part="clear-button"
                        aria-label="Clear selection"
                        ?disabled=${this.disabled}
                        @click=${this.handleClear}
                    >
                        <span class="clear-button-icon" aria-hidden="true">${F(eg)}</span>
                    </button>
                `:O}
            ${this.renderChevronButton()}
        `}render(){let e=this.getEnabledVisibleOptions(),t=this.shouldShowCreateOption(),n=this.open&&!this.usesAsyncSearch&&e.length===0&&!t,r=this.getAsyncStatusMessage(),i=this.inputValue.trim();return E`
            <input
                class="value-input"
                part="value-input"
                tabindex="-1"
                aria-hidden="true"
                .value=${this.multiple?this.values.join(`,`):this.value}
                ?required=${this.required}
                @input=${()=>this.updateValidity()}
            />
            <div
                part="control"
                class=${I({control:!0,"is-disabled":this.disabled,"control--multiple":this.multiple,"control--popup":this.usesPopupMode})}
                data-popup-open=${this.open?``:O}
                @mousedown=${this.handleControlMouseDown}
            >
                ${this.renderControlContent()}
            </div>
            <pk-popup
                .active=${this.open||this.closing}
                .anchor=${this.controlElement??``}
                .placement=${this.placement}
                .distance=${this.sideOffset}
                .sync=${`width`}
                flip
                shift
            >
                <div
                    part="panel"
                    class=${I({panel:!0,"pk-popup-content":!0,closing:this.closing,"panel--popup":this.usesPopupMode})}
                    tabindex="-1"
                    ?hidden=${!this.open&&!this.closing}
                    data-open=${this.panelAnimated&&!this.closing?``:O}
                >
                    ${this.usesPopupMode?this.renderPanelInput():O}
                    <div part="panel-body" class="panel-body">
                        <!-- Messages sit beside the listbox, which may only own options. -->
                        <div
                            class="listbox"
                            id=${this.listboxId}
                            role="listbox"
                            aria-multiselectable=${this.multiple?`true`:`false`}
                            aria-busy=${this.usesAsyncSearch&&this.asyncLoading?`true`:O}
                            @slotchange=${this.syncOptions}
                        >
                            <slot></slot>
                            ${t?E`
                                    <button
                                        type="button"
                                        part="create-option"
                                        class=${I({"create-option":!0,"is-highlighted":this.createOptionHighlighted})}
                                        id=${this.createOptionId}
                                        role="option"
                                        aria-selected="false"
                                        tabindex="-1"
                                        @click=${this.handleCreateOption}
                                        @mouseenter=${this.handleCreateMouseEnter}
                                        @keydown=${this.handleCreateKeyDown}
                                    >
                                        Create "${i}"
                                    </button>
                                `:O}
                        </div>
                        ${r?E`
                                <div part="async-status" class="async-status" role="status">${r}</div>
                            `:O}
                        ${n?E`
                                <div part="empty" class="empty">${this.emptyMessage}</div>
                            `:O}
                    </div>
                </div>
            </pk-popup>
        `}};j([M({type:Boolean,reflect:!0})],G.prototype,`open`,void 0),j([M({type:Boolean,reflect:!0})],G.prototype,`multiple`,void 0),j([M({reflect:!0})],G.prototype,`placement`,void 0),j([M({attribute:`side-offset`,type:Number})],G.prototype,`sideOffset`,void 0),j([M({type:Boolean,reflect:!0})],G.prototype,`clearable`,void 0),j([M({attribute:`with-clear`,type:Boolean})],G.prototype,`withClear`,void 0),j([M({attribute:`allow-create`,type:Boolean})],G.prototype,`allowCreate`,void 0),j([M({attribute:`allow-custom-value`,type:Boolean})],G.prototype,`allowCustomValue`,void 0),j([M({attribute:`auto-highlight`,type:Boolean})],G.prototype,`autoHighlight`,void 0),j([M({attribute:`popup-mode`,type:Boolean,reflect:!0})],G.prototype,`popupMode`,void 0),j([M({attribute:`search-placeholder`})],G.prototype,`searchPlaceholder`,void 0),j([M({type:Boolean,reflect:!0})],G.prototype,`invalid`,void 0),j([M({reflect:!0})],G.prototype,`size`,void 0),j([M({reflect:!0})],G.prototype,`width`,void 0),j([M()],G.prototype,`placeholder`,void 0),j([M({attribute:`empty-message`})],G.prototype,`emptyMessage`,void 0),j([M()],G.prototype,`value`,void 0),j([M({attribute:`default-value`})],G.prototype,`defaultValue`,void 0),j([M({type:Array,attribute:!1})],G.prototype,`values`,void 0),j([M({attribute:!1})],G.prototype,`defaultValues`,void 0),j([M()],G.prototype,`label`,void 0),j([M()],G.prototype,`instructions`,void 0),j([M({attribute:`aria-label`})],G.prototype,`ariaLabel`,void 0),j([M({attribute:`loop-focus`,type:Boolean})],G.prototype,`loopFocus`,void 0),j([M({attribute:!1})],G.prototype,`filter`,void 0),j([M({type:Boolean,reflect:!0})],G.prototype,`async`,void 0),j([M({attribute:`loading-message`})],G.prototype,`loadingMessage`,void 0),j([M({attribute:`start-typing-message`})],G.prototype,`startTypingMessage`,void 0),j([M({attribute:!1})],G.prototype,`fetchOptions`,void 0),j([P(`pk-popup`)],G.prototype,`popupElement`,void 0),j([P(`.control`)],G.prototype,`controlElement`,void 0),j([P(`.control-input`)],G.prototype,`controlInput`,void 0),j([P(`.popup-trigger`)],G.prototype,`popupTrigger`,void 0),j([P(`.create-option`)],G.prototype,`createOptionElement`,void 0),j([P(`.value-input`)],G.prototype,`input`,void 0),j([N()],G.prototype,`inputValue`,void 0),j([N()],G.prototype,`highlightedIndex`,void 0),j([N()],G.prototype,`createOptionHighlighted`,void 0),j([N()],G.prototype,`closing`,void 0),j([N()],G.prototype,`panelAnimated`,void 0),j([N()],G.prototype,`asyncLoading`,void 0),j([N()],G.prototype,`asyncError`,void 0),G=j([k(`pk-combobox`)],G);var tg=[co(),th,T`
        @layer pk-component {
            :host {
                /* Flex column parents stretch cross-axis size — pin to content.
                   (inline-block + align-self; same class of fix as dialog / dropdown.) */
                display: inline-block;
                max-width: 100%;
                align-self: flex-start;
                flex: none;
                vertical-align: middle;
            }

            :host([data-pk-group-orientation]) {
                display: inline-flex;
                vertical-align: middle;
                flex: 0 0 auto;
                align-self: auto;
            }

            :host([data-pk-group-orientation]) ::slotted([slot='trigger']) {
                --pk-bg-start-start-radius: inherit;
                --pk-bg-start-end-radius: inherit;
                --pk-bg-end-start-radius: inherit;
                --pk-bg-end-end-radius: inherit;
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]) {
                margin-inline-start: var(--pk-bg-horizontal-indent, 0);
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-join]) {
                margin-block-start: var(--pk-bg-vertical-indent, 0);
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:has([slot='trigger'][variant='outline'], [slot='trigger'][variant='dashed'])) {
                margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-join]:has([slot='trigger'][variant='outline'], [slot='trigger'][variant='dashed'])) {
                margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
            }

            /* Match pk-popup's arrow fill to the panel surface when with-arrow is on. */
            :host([with-arrow]) {
                --pk-popup-arrow-color: var(--pk-color-white);
                --pk-popup-arrow-size: 8px;
            }

            .panel {
                box-sizing: border-box;
                width: 18rem;
                padding: 1rem;
                border-radius: var(--pk-radius-md);
                background: var(--pk-color-white);
                box-shadow: var(--pk-shadow-popover);
                /* Craft CP body text (~gray-700), not gray-900. */
                color: var(--pk-color-gray-700);
            }

            /* Flush panels for command/menu chrome that owns its own inset (variable picker, etc.).
               Match kit v1 PopoverContent min-w 260px / max-w 360px: without min-width,
               width max-content shrinks to short labels and looks narrower than the old picker. */
            :host([flush]) .panel {
                width: max-content;
                min-width: var(--pk-popover-flush-min-width, 16.25rem);
                max-width: min(var(--pk-popover-flush-max-width, 22.5rem), 100vw - 1rem);
                padding: 0;
            }

            .panel[hidden] {
                display: none !important;
            }
        }
    `],ng=class extends A{constructor(...e){super(...e),this.open=!1,this.label=``,this.placement=`bottom`,this.sideOffset=4,this.flush=!1,this.withArrow=!1,this.for=``,this.anchor=null,this.triggerElement=null,this.closing=!1,this.panelAnimated=!1,this.triggerId=il(`pk-popover-trigger`),this.dismissRegistered=!1,this.syncingOpenSideEffects=!1,this.exitAnimationPromise=null,this.handleToggleClick=e=>{e.preventDefault(),e.stopPropagation(),this.closing||(this.open=!this.open)},this.onDocumentPointerDown=e=>{this.isPointerInside(e)||this.closing||this.closePopover(`light-dismiss`)},this.onDocumentKeyDown=e=>{e.key===`Escape`&&vs(this)&&!this.closing&&(e.preventDefault(),e.stopPropagation(),this.closePopover(`escape`))}}static{this.styles=tg}get panelElement(){return this.popupElement?.getContentElement()??null}disconnectedCallback(){this.closePopover(`api`,!0),super.disconnectedCallback()}willUpdate(e){e.has(`open`)&&this.open===!1&&e.get(`open`)===!0&&!this.syncingOpenSideEffects&&!this.closing&&(this.closing=!0,this.panelAnimated=!1)}async updated(e){if(super.updated(e),!e.has(`open`)||this.syncingOpenSideEffects)return;let t=e.get(`open`);t!==this.open&&(t!==void 0||this.open!==!1)&&(this.open?await this.openPopover():await this.closePopover(`api`))}onTriggerSlotChange(e){let[t]=e.target.assignedElements({flatten:!0});this.unbindTrigger(this.triggerElement),this.triggerElement=t??null,this.bindTrigger(this.triggerElement)}bindTrigger(e){e&&(e.id||=this.triggerId,e.setAttribute(`aria-haspopup`,`dialog`),e.addEventListener(`click`,this.handleToggleClick),this.syncExpanded())}unbindTrigger(e){e?.removeEventListener(`click`,this.handleToggleClick)}async openPopover(){if(!this.getAnchor())return;if(this.exitAnimationPromise&&await this.exitAnimationPromise,this.dismissRegistered&&this.open){this.panelElement&&(this.panelElement.hidden=!1),this.syncExpanded();return}if(!this.dispatchEvent(new xs)){this.syncingOpenSideEffects=!0,this.open=!1,this.syncingOpenSideEffects=!1;return}this.syncingOpenSideEffects=!0,this.open=!0,this.syncingOpenSideEffects=!1,this.closing=!1,this.panelAnimated=!1,this.panelElement&&(this.panelElement.hidden=!1,nd(this.panelElement,this.placement)),this.syncExpanded(),this.registerDismissHandlers(),await this.updateComplete;let e=await rd(this.popupElement,this.placement,300,{requireEvent:!0});this.panelElement&&nd(this.panelElement,e),this.panelAnimated=!0,this.dispatchEvent(new Ss),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0}))}async closePopover(e=`unknown`,t=!1){if(this.exitAnimationPromise)return this.exitAnimationPromise;if(!this.dismissRegistered&&!this.closing&&!this.open)return;let n=new Cs(e);if(!this.dispatchEvent(n)){this.syncingOpenSideEffects=!0,this.open=!0,this.syncingOpenSideEffects=!1,this.closing=!1,this.panelAnimated=!0;return}this.unregisterDismissHandlers(),this.closing=!0,this.panelAnimated=!1,this.open&&(this.syncingOpenSideEffects=!0,this.open=!1,this.syncingOpenSideEffects=!1);let r=async()=>{t||(await this.updateComplete,await this.waitForExitAnimation());let n=!t&&e!==`light-dismiss`&&this.isConnected&&([...nl()].some(e=>this.contains(e)||this.panelElement?.contains(e))||(e===`close-button`||e===`escape`)&&document.activeElement===document.body);this.closing=!1,this.panelAnimated=!1,this.panelElement&&(this.panelElement.hidden=!0,this.panelElement.removeAttribute(`data-side`)),this.syncExpanded(),n&&this.getAnchorElement()?.focus({preventScroll:!0}),this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0}))};return this.exitAnimationPromise=r().finally(()=>{this.exitAnimationPromise=null}),this.exitAnimationPromise}waitForExitAnimation(){let e=this.panelElement;return e?new Promise(t=>{let n=!1,r=()=>{n||(n=!0,e.removeEventListener(`animationend`,i),window.clearTimeout(a),e.classList.remove(`closing`),t())},i=t=>{t.target===e&&t.animationName.startsWith(`pk-popup-content-out`)&&r()};e.classList.add(`closing`),e.addEventListener(`animationend`,i);let a=window.setTimeout(r,150)}):Promise.resolve()}getAnchor(){return this.anchor?this.anchor:this.for?ym(this,this.for):this.triggerElement?this.triggerElement:null}registerDismissHandlers(){this.dismissRegistered||(gs(this),this.dismissRegistered=!0,document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.addEventListener(`keydown`,this.onDocumentKeyDown,!0))}unregisterDismissHandlers(){this.dismissRegistered&&=(_s(this),!1),document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),document.removeEventListener(`keydown`,this.onDocumentKeyDown,!0)}isPointerInside(e){return eh(e,{host:this,anchor:this.getAnchorElement(),panel:this.panelElement})}getAnchorElement(){return this.anchor instanceof HTMLElement?this.anchor:this.triggerElement?this.triggerElement:this.for?ym(this,this.for):null}syncExpanded(){this.triggerElement?.setAttribute(`aria-expanded`,this.open?`true`:`false`)}render(){let e=this.getAnchor();return E`
            <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
            <pk-popup
                .active=${this.open||this.closing}
                .anchor=${e??``}
                .placement=${this.placement}
                .distance=${this.sideOffset}
                .arrow=${this.withArrow}
                flip
                shift
            >
                <div
                    part="panel"
                    role="dialog"
                    aria-label=${this.label||this.triggerElement?.getAttribute(`aria-label`)||this.triggerElement?.textContent?.trim()||O}
                    class=${I({panel:!0,"pk-popup-content":!0,closing:this.closing})}
                    ?hidden=${!this.open&&!this.closing}
                    data-open=${this.panelAnimated&&!this.closing?``:O}
                    tabindex=${this.open?`-1`:O}
                >
                    <slot></slot>
                </div>
            </pk-popup>
        `}};j([M({type:Boolean,reflect:!0})],ng.prototype,`open`,void 0),j([M()],ng.prototype,`label`,void 0),j([M({reflect:!0})],ng.prototype,`placement`,void 0),j([M({attribute:`side-offset`,type:Number})],ng.prototype,`sideOffset`,void 0),j([M({type:Boolean,reflect:!0})],ng.prototype,`flush`,void 0),j([M({attribute:`with-arrow`,type:Boolean,reflect:!0})],ng.prototype,`withArrow`,void 0),j([M({reflect:!0})],ng.prototype,`for`,void 0),j([M({attribute:!1})],ng.prototype,`anchor`,void 0),j([P(`pk-popup`)],ng.prototype,`popupElement`,void 0),j([N()],ng.prototype,`triggerElement`,void 0),j([N()],ng.prototype,`closing`,void 0),j([N()],ng.prototype,`panelAnimated`,void 0),ng=j([k(`pk-popover`)],ng);var rg=T`
    @layer pk-component {
        :host {
            display: inline-flex;
            width: fit-content;
            vertical-align: middle;
        }

        .group {
            display: flex;
            position: relative;
            isolation: isolate;
            flex-wrap: nowrap;
            gap: 0;
            width: fit-content;
            max-width: 100%;
            align-items: stretch;
        }

        :host([orientation='horizontal']) .group {
            flex-direction: row;
        }

        :host([orientation='vertical']) .group {
            flex-direction: column;
            align-items: stretch;
        }

        :host([orientation='vertical']) ::slotted(pk-button),
        :host([orientation='vertical']) ::slotted(pk-toggle),
        :host([orientation='vertical']) ::slotted(pk-input),
        :host([orientation='vertical']) ::slotted(pk-input-group),
        :host([orientation='vertical']) ::slotted(.button-group-text),
        :host([orientation='vertical']) ::slotted(select.button-group-select) {
            align-self: stretch;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
        }

        @media (hover: hover) {
            .group > :hover,
            ::slotted(:hover) {
                z-index: 1;
            }
        }

        .group > :focus-visible,
        ::slotted(:focus-visible),
        ::slotted(:focus-within),
        ::slotted([aria-checked='true']),
        ::slotted([checked]) {
            position: relative;
            z-index: 2;
        }

        /* Flush join: filled controls sit edge-to-edge; outlined controls overlap 1px to collapse borders */
        :host([orientation='horizontal']) {
            --pk-bg-horizontal-indent: 0;
            --pk-bg-horizontal-indent-outlined: -1px;
            --pk-btn-group-gap: 1px;
            --pk-btn-group-divider-color-outline: var(--pk-color-slate-400);
            --pk-btn-group-divider-color-dashed: var(--pk-color-slate-500);
        }

        :host([orientation='vertical']) {
            --pk-bg-vertical-indent: 0;
            --pk-bg-vertical-indent-outlined: -1px;
            --pk-btn-group-gap: 1px;
            --pk-btn-group-divider-color-outline: var(--pk-color-slate-400);
            --pk-btn-group-divider-color-dashed: var(--pk-color-slate-500);
        }

        :host([separators][orientation='horizontal']) {
            --pk-bg-horizontal-indent: 0;
        }

        :host([separators][orientation='vertical']) {
            --pk-bg-vertical-indent: 0;
        }

        ::slotted([data-pk-group-orientation='horizontal']:not([data-pk-group-item-first]):not([data-pk-group-item-last])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-item-first]:not([data-pk-group-item-last])) {
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-item-last]:not([data-pk-group-item-first])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-end-start-radius: 0;
        }

        ::slotted([data-pk-group-orientation='vertical']:not([data-pk-group-item-first]):not([data-pk-group-item-last])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        ::slotted([data-pk-group-orientation='vertical'][data-pk-group-item-first]:not([data-pk-group-item-last])) {
            --pk-bg-end-start-radius: 0;
            --pk-bg-end-end-radius: 0;
        }

        ::slotted([data-pk-group-orientation='vertical'][data-pk-group-item-last]:not([data-pk-group-item-first])) {
            --pk-bg-start-start-radius: 0;
            --pk-bg-start-end-radius: 0;
        }

        :host([exclusive]) ::slotted(pk-button[aria-pressed='true']) {
            --pk-btn-fill: var(--pk-color-gray-500);
            --pk-btn-fill-hover: var(--pk-color-gray-550);
            --pk-btn-fill-active: var(--pk-color-gray-600);
            --pk-btn-on: var(--pk-color-white);
        }

        :host([data-has-separator]) {
            --pk-btn-group-separator-color: transparent;
        }

        ::slotted(pk-input),
        ::slotted(pk-input-group) {
            width: auto;
            flex: 0 1 auto;
            align-self: stretch;
        }

        ::slotted(pk-popover),
        ::slotted(pk-dropdown-menu) {
            display: inline-flex;
            align-self: auto;
            flex: 0 0 auto;
        }

        ::slotted(.button-group-text) {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            min-height: var(--pk-btn-height-default);
            padding: 0 0.625rem;
            border-width: 1px;
            border-style: solid;
            border-color: var(--pk-color-slate-400);
            background: var(--pk-color-gray-100);
            color: var(--pk-color-gray-700);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-sm);
            font-weight: 500;
            line-height: var(--pk-line-height);
            box-sizing: border-box;
            white-space: nowrap;
            border-top-left-radius: var(--pk-bg-start-start-radius, var(--pk-radius-lg));
            border-top-right-radius: var(--pk-bg-start-end-radius, var(--pk-radius-lg));
            border-bottom-left-radius: var(--pk-bg-end-start-radius, var(--pk-radius-lg));
            border-bottom-right-radius: var(--pk-bg-end-end-radius, var(--pk-radius-lg));
        }

        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider]).button-group-text),
        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])select.button-group-select),
        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])pk-input-group) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
            border-left-width: 0;
        }

        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider]).button-group-text),
        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])select.button-group-select),
        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])pk-input-group) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
            border-top-width: 0;
        }

        ::slotted(select.button-group-select) {
            display: block;
            margin: 0;
            padding: 0 10px;
            border-width: 1px;
            border-style: solid;
            border-color: var(--pk-color-slate-400);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-900);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: 1.4;
            appearance: none;
            box-sizing: border-box;
            align-self: stretch;
            min-height: var(--pk-btn-height-default);
            height: var(--pk-btn-height-default);
            border-top-left-radius: var(--pk-bg-start-start-radius, var(--pk-radius-lg));
            border-top-right-radius: var(--pk-bg-start-end-radius, var(--pk-radius-lg));
            border-bottom-left-radius: var(--pk-bg-end-start-radius, var(--pk-radius-lg));
            border-bottom-right-radius: var(--pk-bg-end-end-radius, var(--pk-radius-lg));
        }

        ::slotted(pk-separator) {
            align-self: stretch;
        }

        ::slotted(pk-separator[orientation='vertical']),
        ::slotted(pk-button-group-separator) {
            height: auto;
            flex-shrink: 0;
        }

        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join].button-group-text),
        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join]select.button-group-select),
        :host([orientation='horizontal']) ::slotted([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join]pk-input-group) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
        }

        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join].button-group-text),
        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join]select.button-group-select),
        :host([orientation='vertical']) ::slotted([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join]pk-input-group) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
        }

        :host([orientation='horizontal']) ::slotted(.button-group-text[data-pk-group-divider]),
        :host([orientation='horizontal']) ::slotted(select.button-group-select[data-pk-group-divider]),
        :host([orientation='horizontal']) ::slotted(pk-input-group[data-pk-group-divider]) {
            border-left-width: 1px;
            border-left-style: solid;
            border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-color-slate-400));
            box-shadow: none;
        }

        :host([orientation='vertical']) ::slotted(.button-group-text[data-pk-group-divider]),
        :host([orientation='vertical']) ::slotted(select.button-group-select[data-pk-group-divider]),
        :host([orientation='vertical']) ::slotted(pk-input-group[data-pk-group-divider]) {
            border-top-width: 1px;
            border-top-style: solid;
            border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-color-slate-400));
            box-shadow: none;
        }

        :host([orientation='horizontal']) ::slotted([data-pk-group-internal-trail].button-group-text),
        :host([orientation='horizontal']) ::slotted([data-pk-group-internal-trail].button-group-select),
        :host([orientation='horizontal']) ::slotted([data-pk-group-internal-trail]select.button-group-select),
        :host([orientation='horizontal']) ::slotted([data-pk-group-internal-trail]pk-input-group) {
            border-right-width: 0;
        }

        :host([orientation='vertical']) ::slotted([data-pk-group-internal-trail].button-group-text),
        :host([orientation='vertical']) ::slotted([data-pk-group-internal-trail].button-group-select),
        :host([orientation='vertical']) ::slotted([data-pk-group-internal-trail]select.button-group-select),
        :host([orientation='vertical']) ::slotted([data-pk-group-internal-trail]pk-input-group) {
            border-bottom-width: 0;
        }
    }
`,ig=`data-pk-group-join`,ag=`data-pk-group-divider`,og=`data-pk-group-item-first`,sg=`data-pk-group-item-last`,cg=`data-pk-group-internal-trail`,lg=`data-pk-group-btn-last`,ug=`data-pk-group-orientation`,dg=new Set([`PK-SEPARATOR`,`PK-BUTTON-GROUP-SEPARATOR`]),fg=new Set([`PK-POPOVER`,`PK-DROPDOWN-MENU`]),pg={fromAttribute(e){return e===null||e!==`false`},toAttribute(e){return e?``:`false`}};function mg(e){return dg.has(e.tagName)}function hg(e){return fg.has(e.tagName)?e.querySelector(`[slot="trigger"]`)??e:e}function gg(e){if(fg.has(e.tagName)){let t=hg(e);return t===e?[e]:[e,t]}return[e]}function _g(e,t){return e===t?[e]:[e,t]}function vg(e){let t=hg(e);return[...new Set([...gg(e),..._g(e,t)])]}function yg(e){for(let t of vg(e))t.removeAttribute(ig),t.removeAttribute(ag),t.removeAttribute(og),t.removeAttribute(sg),t.removeAttribute(cg),t.removeAttribute(lg),t.removeAttribute(ug)}function bg(e){return hg(e).hasAttribute(`group-trigger`)||e.hasAttribute(`group-trigger`)}function xg(e){let t=[],n=[];for(let r of e)mg(r)?(n.length&&t.push(n),n=[]):n.push(r);return n.length&&t.push(n),t}var Sg=class extends A{constructor(...e){super(...e),this.orientation=`horizontal`,this.separators=!0,this.exclusive=!1,this.label=``}static{this.styles=rg}firstUpdated(){this.scheduleSyncGroupLayout()}updated(e){e.has(`orientation`)&&(this.setAttribute(`aria-orientation`,this.orientation),this.scheduleSyncGroupLayout()),e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):this.removeAttribute(`aria-label`)),(e.has(`separators`)||e.has(`exclusive`))&&this.scheduleSyncGroupLayout()}scheduleSyncGroupLayout(){this.syncGroupLayout(),queueMicrotask(()=>this.syncGroupLayout())}handleSlotChange(){this.scheduleSyncGroupLayout()}syncGroupLayout(){let e=this.defaultSlot?.assignedElements({flatten:!0})??[],t=xg(e);this.toggleAttribute(`data-has-separator`,e.some(e=>e.localName===`pk-button-group-separator`));for(let t of e)yg(t);for(let t of e)for(let e of vg(t))e.setAttribute(ug,this.orientation);for(let e=0;e<t.length;e++){let n=t[e],r=e===0,i=e===t.length-1;for(let e=0;e<n.length;e++){let t=n[e],a=hg(t),o=_g(t,a),s=n.length===1,c=e===0,l=e===n.length-1;for(let e of o)s?(r&&e.setAttribute(og,``),i&&e.setAttribute(sg,``)):(c&&e.setAttribute(og,``),l&&e.setAttribute(sg,``));if(c){if(this.separators&&!l)for(let e of gg(t))e.setAttribute(cg,``)}else{for(let e of gg(t))e.setAttribute(ig,``),this.separators&&e.setAttribute(ag,``);if(this.separators&&!l)for(let e of gg(t))e.setAttribute(cg,``);bg(t)&&a.setAttribute(lg,``)}}}}render(){return E`
            <div part="base" class="group" role="group" aria-label=${this.label||O}>
                <slot @slotchange=${this.handleSlotChange}></slot>
            </div>
        `}};j([M({reflect:!0})],Sg.prototype,`orientation`,void 0),j([M({type:Boolean,reflect:!0,converter:pg})],Sg.prototype,`separators`,void 0),j([M({type:Boolean,reflect:!0})],Sg.prototype,`exclusive`,void 0),j([M()],Sg.prototype,`label`,void 0),j([P(`slot:not([name])`)],Sg.prototype,`defaultSlot`,void 0),Sg=j([k(`pk-button-group`)],Sg);var Cg={default:T`
        --pk-dropdown-item-padding-block: 8px;
        --pk-dropdown-item-padding-inline: 12px;
        --pk-dropdown-item-gap: 0.625rem;
        --pk-dropdown-item-font-size: var(--pk-font-size-base);
        --pk-dropdown-item-line-height: 1.5;
        --pk-dropdown-item-icon-size: 12px;
        --pk-dropdown-label-padding-inline: 12px;
        --pk-dropdown-label-font-size: 13px;
        --pk-dropdown-details-font-size: var(--pk-font-size-sm);
    `,xs:T`
        --pk-dropdown-item-padding-block: 3px;
        --pk-dropdown-item-padding-inline: 8px;
        --pk-dropdown-item-gap: 0.375rem;
        --pk-dropdown-item-font-size: 12px;
        --pk-dropdown-item-line-height: 1.5;
        --pk-dropdown-item-icon-size: 10px;
        --pk-dropdown-label-padding-inline: 8px;
        --pk-dropdown-label-font-size: 11px;
        --pk-dropdown-details-font-size: 11px;
    `,sm:T`
        --pk-dropdown-item-padding-block: 4px;
        --pk-dropdown-item-padding-inline: 10px;
        --pk-dropdown-item-gap: 0.4375rem;
        --pk-dropdown-item-font-size: 13px;
        --pk-dropdown-item-line-height: 1.5;
        --pk-dropdown-item-icon-size: 12px;
        --pk-dropdown-label-padding-inline: 10px;
        --pk-dropdown-label-font-size: 11px;
        --pk-dropdown-details-font-size: 12px;
    `,lg:T`
        --pk-dropdown-item-padding-block: 10px;
        --pk-dropdown-item-padding-inline: 14px;
        --pk-dropdown-item-gap: 0.75rem;
        --pk-dropdown-item-font-size: 16px;
        --pk-dropdown-item-line-height: 1.5;
        --pk-dropdown-item-icon-size: 14px;
        --pk-dropdown-label-padding-inline: 14px;
        --pk-dropdown-label-font-size: 14px;
        --pk-dropdown-details-font-size: var(--pk-font-size-sm);
    `,xl:T`
        --pk-dropdown-item-padding-block: 12px;
        --pk-dropdown-item-padding-inline: 16px;
        --pk-dropdown-item-gap: 0.75rem;
        --pk-dropdown-item-font-size: 18px;
        --pk-dropdown-item-line-height: 1.5;
        --pk-dropdown-item-icon-size: 16px;
        --pk-dropdown-label-padding-inline: 16px;
        --pk-dropdown-label-font-size: 15px;
        --pk-dropdown-details-font-size: var(--pk-font-size-base);
    `},wg=T`
    @layer pk-component {
        :host {
            ${Cg.default}
        }

        :host([size='xs']) {
            ${Cg.xs}
        }

        :host([size='sm']) {
            ${Cg.sm}
        }

        :host([size='lg']) {
            ${Cg.lg}
        }

        :host([size='xl']) {
            ${Cg.xl}
        }
    }
`,Tg=T`
    @layer pk-component {
        .panel[data-size='default'],
        .submenu-panel[data-size='default'] {
            ${Cg.default}
        }

        .panel[data-size='xs'],
        .submenu-panel[data-size='xs'] {
            ${Cg.xs}
        }

        .panel[data-size='sm'],
        .submenu-panel[data-size='sm'] {
            ${Cg.sm}
        }

        .panel[data-size='lg'],
        .submenu-panel[data-size='lg'] {
            ${Cg.lg}
        }

        .panel[data-size='xl'],
        .submenu-panel[data-size='xl'] {
            ${Cg.xl}
        }
    }
`;T`
    ${wg}
    ${Tg}
`;var Eg=[th,Tg,T`
    @layer pk-component {
        :host {
            display: block;
            position: relative;
            /*
             * Slotted label text inherits from this host (light DOM), not from
             * shadow .item — pin size-token metrics so Craft CP / Tailwind /
             * bare hosts all get the same item rhythm.
             */
            font-size: var(--pk-dropdown-item-font-size, var(--pk-font-size-base));
            line-height: var(--pk-dropdown-item-line-height, 1.5);
            color: var(--text-color, var(--pk-color-gray-700));
        }

        .item {
            display: flex;
            align-items: center;
            gap: var(--pk-dropdown-item-gap, 0.625rem);
            width: 100%;
            margin: 0;
            padding: var(--pk-dropdown-item-padding-block, 8px) var(--pk-dropdown-item-padding-inline, 12px);
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: var(--pk-dropdown-item-font-size, var(--pk-font-size-base));
            /* Explicit — do not let font:inherit re-leak page line-height. */
            line-height: var(--pk-dropdown-item-line-height, 1.5);
            font-weight: normal;
            text-align: left;
            white-space: nowrap;
            cursor: default;
            user-select: none;
            outline: none;
            box-sizing: border-box;
        }

        .item:hover:not([disabled]):not([aria-disabled='true']),
        :host([data-highlighted]) .item,
        :host([submenu-open]) .item {
            background: var(--pk-color-slate-100);
        }

        .item:focus-visible {
            background: var(--pk-color-slate-100);
        }

        .item[aria-disabled='true'] {
            pointer-events: none;
            opacity: 0.5;
        }

        .label {
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .prefix {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: var(--pk-dropdown-item-icon-size, 12px);
            height: var(--pk-dropdown-item-icon-size, 12px);
            line-height: 0;
        }

        .prefix--empty {
            display: none;
        }

        .prefix ::slotted(*) {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: var(--pk-dropdown-item-icon-size, 12px);
            height: var(--pk-dropdown-item-icon-size, 12px);
            /* Kill pk-icon text-baseline nudge inside the padded flex row. */
            vertical-align: 0;
        }

        .prefix ::slotted(svg),
        .prefix ::slotted(*) svg,
        .prefix ::slotted(.pk-dropdown-item__prefix-icon) {
            display: block;
            width: var(--pk-dropdown-item-icon-size, 12px) !important;
            height: var(--pk-dropdown-item-icon-size, 12px) !important;
            max-width: var(--pk-dropdown-item-icon-size, 12px);
            max-height: var(--pk-dropdown-item-icon-size, 12px);
            flex-shrink: 0;
            pointer-events: none;
        }

        .details {
            margin-left: auto;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-dropdown-details-font-size, var(--pk-font-size-sm));
            letter-spacing: 0.04em;
        }

        .details:empty {
            display: none;
        }

        .check {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: 12px;
            height: 12px;
            color: var(--pk-color-gray-700);
        }

        .check svg {
            display: block;
            width: 12px;
            height: 12px;
            flex-shrink: 0;
            pointer-events: none;
        }

        .submenu-icon {
            display: inline-flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            width: 1rem;
            color: var(--pk-color-gray-700);
        }

        .submenu-icon svg {
            display: block;
            width: 1em;
            height: 1em;
            flex-shrink: 0;
            pointer-events: none;
        }

        .check {
            opacity: 0;
        }

        :host([checked]) .check {
            opacity: 1;
        }

        :host([type='checkbox']) .check,
        :host([type='radio']) .check {
            margin-left: auto;
        }

        :host([type='checkbox'][checked]) .check,
        :host([type='radio'][checked]) .check {
            opacity: 1;
        }

        .submenu-icon:empty {
            display: none;
        }

        :host([destructive]) .item {
            color: var(--pk-color-error);
        }

        :host([destructive]) .item:hover:not([disabled]):not([aria-disabled='true']),
        :host([destructive]) .item:focus-visible {
            color: var(--pk-color-error);
        }

        .submenu-panel {
            width: max-content;
            min-width: 8rem;
            max-height: var(--pk-popup-available-height, calc(100dvh - 20px));
            overflow: auto;
            overscroll-behavior: contain;
            padding: 4px 0;
            border-radius: var(--pk-radius-md);
            background: var(--pk-color-white);
            box-shadow: var(--pk-shadow-popup);
            /* Match root menu panel — Craft body text, not gray-900. */
            color: var(--text-color, var(--pk-color-gray-700));
        }

        .submenu-panel ::slotted(pk-dropdown-item),
        .submenu-panel ::slotted(pk-dropdown-separator),
        .submenu-panel ::slotted(pk-dropdown-label) {
            display: block;
        }

        .submenu-panel[hidden] {
            display: none !important;
        }
    }
`],e_,t_=C(x),n_=C(te),K=class extends A{static{e_=this}constructor(...e){super(...e),this.value=``,this.type=`normal`,this.radioGroup=``,this.disabled=!1,this.destructive=!1,this.checked=!1,this.submenuOpen=!1,this.active=!1,this.submenuAnimated=!1,this.hasSlotController=new wa(this,`submenu`,`details`,`start`,`prefix`),this.handleMouseEnter=()=>{this.hasSubmenu()&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)},this.handleHostClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}}static{this.styles=Eg}connectedCallback(){super.connectedCallback(),this.syncRole(),this.syncSubmenuAria(),this.addEventListener(`click`,this.handleHostClick),this.addEventListener(`mouseenter`,this.handleMouseEnter)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),this.removeEventListener(`mouseenter`,this.handleMouseEnter),this.closeSubmenu(),super.disconnectedCallback()}updated(e){(e.has(`type`)||e.has(`checked`))&&this.syncRole(),(e.has(`submenuOpen`)||e.size===0)&&this.syncSubmenuAria(),e.has(`submenuOpen`)&&(this.submenuOpen?this.ensureSubmenuSurface():this.submenuAnimated=!1)}hasSubmenu(){return this.hasSlotController.test(`submenu`)}syncSubmenuAria(){let e=this.hasSubmenu();e?this.setAttribute(`aria-haspopup`,`menu`):this.removeAttribute(`aria-haspopup`),this.setAttribute(`aria-expanded`,e&&this.submenuOpen?`true`:`false`)}focusControl(){this.shadowRoot?.querySelector(`.item`)?.focus({preventScroll:!0})}focus(e){let t=this.shadowRoot?.querySelector(`.item`);t?t.focus(e):super.focus(e)}get submenuElement(){return this.submenuPanelElement??null}closeSubmenu(){this.submenuAnimated=!1,this.submenuOpen=!1}openSubmenu(){this.hasSubmenu()&&!this.disabled&&this.isConnected&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}notifyParentOfOpening(){this.dispatchEvent(new CustomEvent(`pk-submenu-open`,{bubbles:!0,composed:!0,detail:{item:this}}));let e=this.parentElement;if(e)for(let t of e.children)t!==this&&t instanceof e_&&t.getAttribute(`slot`)===this.getAttribute(`slot`)&&t.submenuOpen&&(t.submenuOpen=!1)}ensureSubmenuSurface(){this.hasSubmenu()&&!this.disabled&&(this.submenuAnimated=!0,this.updateComplete.then(()=>{this.submenuOpen&&this.submenuPanelElement&&(this.submenuPanelElement.hidden=!1,nd(this.submenuPanelElement,`right-start`),rd(this.submenuPopupElement,`right-start`).then(e=>{nd(this.submenuPanelElement,e)}))}))}syncRole(){this.type===`checkbox`?(this.setAttribute(`role`,`menuitemcheckbox`),this.setAttribute(`aria-checked`,this.checked?`true`:`false`)):this.type===`radio`?(this.setAttribute(`role`,`menuitemradio`),this.setAttribute(`aria-checked`,this.checked?`true`:`false`)):(this.setAttribute(`role`,`menuitem`),this.removeAttribute(`aria-checked`))}handleClick(e){this.disabled?(e.preventDefault(),e.stopImmediatePropagation()):this.hasSubmenu()&&(e.preventDefault(),this.openSubmenu())}render(){let e=this.hasSubmenu(),t=this.type===`checkbox`||this.type===`radio`,n=this.hasSlotController.test(`start`)||this.hasSlotController.test(`prefix`);return E`
            <button
                part="item"
                type="button"
                class="item"
                ?disabled=${this.disabled}
                aria-disabled=${this.disabled?`true`:O}
                @click=${this.handleClick}
            >
                <span
                    part="prefix"
                    class=${n?`prefix`:`prefix prefix--empty`}
                >
                    <slot name="start"></slot>
                    <slot name="prefix"></slot>
                </span>
                <span part="label" class="label"><slot></slot></span>
                <span class="details"><slot name="details"></slot></span>
                ${t?E`<span part="check" class="check" aria-hidden="true">${F(t_)}</span>`:O}
                ${e?E`<span class="submenu-icon" aria-hidden="true">${F(n_)}</span>`:O}
            </button>
            ${e?E`
                <pk-popup
                    .active=${this.submenuOpen}
                    .anchor=${this}
                    placement="right-start"
                    .distance=${0}
                    .skidding=${-4}
                    flip
                    shift
                    auto-size="vertical"
                    .autoSizePadding=${10}
                    hover-bridge
                    style="--pk-popup-z-index: 1001"
                >
                    <div
                        part="submenu"
                        class="submenu-panel pk-popup-content"
                        role="menu"
                        data-size=${r_(this)}
                        ?hidden=${!this.submenuOpen}
                        data-open=${this.submenuAnimated?``:O}
                        aria-orientation="vertical"
                    >
                        <slot name="submenu"></slot>
                    </div>
                </pk-popup>
            `:O}
        `}};j([M()],K.prototype,`value`,void 0),j([M({reflect:!0})],K.prototype,`type`,void 0),j([M({attribute:`radio-group`})],K.prototype,`radioGroup`,void 0),j([M({type:Boolean,reflect:!0})],K.prototype,`disabled`,void 0),j([M({type:Boolean,reflect:!0})],K.prototype,`destructive`,void 0),j([M({type:Boolean,reflect:!0})],K.prototype,`checked`,void 0),j([M({attribute:`submenu-open`,type:Boolean,reflect:!0})],K.prototype,`submenuOpen`,void 0),j([M({type:Boolean})],K.prototype,`active`,void 0),j([N()],K.prototype,`submenuAnimated`,void 0),j([P(`.submenu-panel`)],K.prototype,`submenuPanelElement`,void 0),j([P(`pk-popup`)],K.prototype,`submenuPopupElement`,void 0),K=e_=j([k(`pk-dropdown-item`)],K);function r_(e){let t=e.parentElement?.getAttribute(`data-size`);if(t===`xs`||t===`sm`||t==="default"||t===`lg`||t===`xl`)return t;let n=e.closest(`pk-dropdown-menu`)?.getAttribute(`size`);return n===`xs`||n===`sm`||n===`lg`||n===`xl`?n:`default`}var i_=[co(),wg,Tg,T`
        @layer pk-component {
            /* Standalone: keep a real box so the trigger is not a flex-stretched
               child of the page (display:contents flattened pk-button to full card width).
               Button groups override below — same as legacy + React MenuButton inline-flex wrap. */
            :host {
                display: inline-block;
                position: relative;
                width: fit-content;
                max-width: 100%;
                align-self: flex-start;
                vertical-align: middle;
            }

            :host([data-pk-group-orientation]) {
                display: inline-flex;
                vertical-align: middle;
                flex: 0 0 auto;
                width: auto;
                max-width: none;
                align-self: auto;
            }

            /* Belt-and-suspenders if a parent still flattens layout onto the trigger. */
            ::slotted([slot='trigger']) {
                width: fit-content;
                max-width: 100%;
                flex: 0 0 auto;
                align-self: flex-start;
            }

            :host([data-pk-group-orientation]) ::slotted([slot='trigger']) {
                --pk-bg-start-start-radius: inherit;
                --pk-bg-start-end-radius: inherit;
                --pk-bg-end-start-radius: inherit;
                --pk-bg-end-end-radius: inherit;
                align-self: auto;
                max-width: none;
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]) {
                margin-inline-start: var(--pk-bg-horizontal-indent, 0);
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-join]) {
                margin-block-start: var(--pk-bg-vertical-indent, 0);
            }

            :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:has([slot='trigger'][variant='outline'], [slot='trigger'][variant='dashed'])) {
                margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
            }

            :host([data-pk-group-orientation='vertical'][data-pk-group-join]:has([slot='trigger'][variant='outline'], [slot='trigger'][variant='dashed'])) {
                margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
            }

            /* Menu panel — hug content; do not stretch to trigger/anchor width. */
            .panel {
                display: flex;
                flex-direction: column;
                width: max-content;
                min-width: 8rem;
                max-height: var(--pk-popup-available-height, calc(100dvh - 20px));
                margin: 0;
                overflow: auto;
                overscroll-behavior: contain;
                padding: 4px 0;
                border: 0;
                border-radius: var(--pk-radius-md);
                background: var(--pk-color-white);
                box-shadow: var(--pk-shadow-popup);
                /* v1 DropdownMenuItem had no face color — inherited Craft body
                 * (--text-color ≈ gray-700). Do not force gray-900 (too dark). */
                color: var(--text-color, var(--pk-color-gray-700));
                outline: none;
                text-align: start;
                user-select: none;
                /* Match v1 Base UI: popup writes --pk-transform-origin from the
                 * anchor center on the connecting edge (e.g. top-right for
                 * bottom-end). Keyword edge centers made end-aligned menus
                 * scale from the middle of the panel. */
                transform-origin: var(--pk-transform-origin, top);
            }

            .panel.show {
                animation: pk-dropdown-menu-show 100ms ease;
            }

            .panel.hide {
                animation: pk-dropdown-menu-show 100ms ease reverse;
            }

            .panel[hidden] {
                display: none !important;
            }

            ::slotted(pk-dropdown-item),
            ::slotted(pk-dropdown-separator),
            ::slotted(pk-dropdown-label),
            .panel > pk-dropdown-item,
            .panel > pk-dropdown-separator,
            .panel > pk-dropdown-label {
                display: block;
            }

            ::slotted([data-menu-item]) {
                display: flex;
                align-items: center;
                gap: 0.625rem;
                width: 100%;
                margin: 0;
                padding: 8px 12px;
                border: 0;
                background: transparent;
                color: inherit;
                font: inherit;
                font-size: var(--pk-font-size-base);
                text-align: left;
                white-space: nowrap;
                cursor: default;
                user-select: none;
                outline: none;
                box-sizing: border-box;
            }

            ::slotted([data-menu-item]:hover:not([disabled])) {
                background: var(--pk-color-slate-100);
            }

            ::slotted([data-menu-item]:focus-visible) {
                background: var(--pk-color-slate-100);
            }

            ::slotted([data-menu-item][disabled]) {
                pointer-events: none;
                opacity: 0.5;
            }

            ::slotted(pk-dropdown-item[destructive]),
            ::slotted([data-destructive]) {
                color: var(--pk-color-error);
            }

            ::slotted([data-menu-separator]) {
                display: block;
                height: 1px;
                margin: 4px 0;
                background: var(--pk-color-slate-200);
                border: 0;
                padding: 0;
            }
        }

        /* Outside @layer so constructed stylesheets resolve the name reliably. */
        @keyframes pk-dropdown-menu-show {
            from {
                scale: 0.9;
                opacity: 0;
            }

            to {
                scale: 1;
                opacity: 1;
            }
        }
    `],a_=new Set,o_=class extends A{constructor(...e){super(...e),this.open=!1,this.size=`default`,this.placement=`bottom-start`,this.sideOffset=4,this.distance=4,this.skidding=0,this.for=``,this.userTypedQuery=``,this.userTypedTimeout=0,this.openSubmenuStack=[],this.openedByKeyboard=!1,this.triggerElement=null,this.handleMenuClick=e=>{let t=this.resolveMenuItem(e);t&&!t.disabled&&(t.hasSubmenu()?(t.submenuOpen||(this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),t.openSubmenu()),e.stopPropagation()):this.makeSelection(t))},this.handleSubmenuOpening=e=>{let t=e.detail?.item;t instanceof K&&(this.closeSiblingSubmenus(t),this.addToSubmenuStack(t))},this.handleGlobalMouseMove=e=>{let t=this.getCurrentSubmenuItem();if(!t?.submenuOpen||!t.submenuElement)return;let n=t.submenuElement,r=e.composedPath(),i=t.matches(`:hover`),a=!!n.matches(`:hover`),o=i||r.some(e=>e===t),s=a||r.some(e=>e instanceof HTMLElement&&e.closest(`[part="submenu"]`)===n);!o&&!s&&window.setTimeout(()=>{!i&&!a&&(t.submenuOpen=!1)},100)},this.handleTriggerClick=e=>{let t=this.getTrigger();t&&e.composedPath().includes(t)&&(e.preventDefault(),e.stopPropagation(),this.openedByKeyboard=!1,this.open=!this.open)},this.handleExternalTriggerClick=e=>{e.preventDefault(),e.stopPropagation(),this.openedByKeyboard=!1,this.open=!this.open},this.handleTriggerKeyDown=e=>{let t=this.getTrigger();t&&e.composedPath().includes(t)&&(this.open||(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),e.stopPropagation(),this.openedByKeyboard=!0,this.open=!0))},this.handleDocumentEscape=e=>{e.key===`Escape`&&this.open&&vs(this)&&(e.preventDefault(),e.stopPropagation(),this.open=!1,this.getTrigger()?.focus({preventScroll:!0}))},this.handleDocumentKeyDown=e=>{let t=this.isRtl();if(!this.open)return;let n=[...nl()].find(e=>e.localName===`pk-dropdown-item`),r=n?.localName===`pk-dropdown-item`,i=this.getCurrentSubmenuItem(),a=!!i,o,s,c,l;if(o=a&&i?this.getSubmenuItems(i):this.getItems(),s=o.find(e=>e.active||e===n),c=s?o.indexOf(s):-1,e.key===`ArrowUp`&&(e.preventDefault(),e.stopPropagation(),l=c>0?o[c-1]:o[o.length-1]),e.key===`ArrowDown`&&(e.preventDefault(),e.stopPropagation(),l=c!==-1&&c<o.length-1?o[c+1]:o[0]),e.key===(t?`ArrowLeft`:`ArrowRight`)&&r&&s&&s.hasSubmenu())e.preventDefault(),e.stopPropagation(),this.closeSiblingSubmenus(s),s.openSubmenu(),this.addToSubmenuStack(s),window.setTimeout(()=>{let e=this.getSubmenuItems(s);e.length>0&&this.setActiveItem(e,e[0])},0);else if(e.key===(t?`ArrowRight`:`ArrowLeft`)&&a){e.preventDefault(),e.stopPropagation();let t=this.removeFromSubmenuStack();t&&(t.submenuOpen=!1,window.setTimeout(()=>{t.focus({preventScroll:!0}),t.active=!0,(t.slot===`submenu`&&t.parentElement instanceof K?this.getSubmenuItems(t.parentElement):this.getItems()).forEach(e=>{e!==t&&(e.active=!1)})},0))}else if((e.key===`Home`||e.key===`End`)&&(e.preventDefault(),e.stopPropagation(),l=e.key===`Home`?o[0]:o[o.length-1]),e.key===`Tab`)this.open=!1;else{if(e.key.length===1&&!(e.metaKey||e.ctrlKey||e.altKey)&&(e.key!==` `||this.userTypedQuery!==``)){window.clearTimeout(this.userTypedTimeout),this.userTypedTimeout=window.setTimeout(()=>{this.userTypedQuery=``},1e3),this.userTypedQuery+=e.key;let t=this.userTypedQuery.trim().toLowerCase();l=o.find(e=>(e.textContent||``).trim().toLowerCase().startsWith(t))}l?(e.preventDefault(),e.stopPropagation(),this.setActiveItem(o,l)):(e.key===`Enter`||e.key===` `&&this.userTypedQuery===``)&&r&&s&&(e.preventDefault(),e.stopPropagation(),s.hasSubmenu()?(this.closeSiblingSubmenus(s),s.openSubmenu(),this.addToSubmenuStack(s),window.setTimeout(()=>{let e=this.getSubmenuItems(s);e.length>0&&this.setActiveItem(e,e[0])},0)):this.makeSelection(s))}},this.handleDocumentPointerDown=e=>{let t=e.composedPath(),n=this.getTrigger();t.some(e=>e===this||e===n)||(this.open=!1)}}static{this.styles=i_}get panelElement(){return this.menuElement??null}get popup(){return this.popupElement??null}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this.handleTriggerClick,!0),this.addEventListener(`keydown`,this.handleTriggerKeyDown)}firstUpdated(){let e=()=>{this.for?this.resolveExternalTrigger():this.syncSlottedTrigger()};queueMicrotask(e),requestAnimationFrame(e)}disconnectedCallback(){window.clearTimeout(this.userTypedTimeout),this.removeEventListener(`click`,this.handleTriggerClick,!0),this.removeEventListener(`keydown`,this.handleTriggerKeyDown),this.unbindTrigger(this.triggerElement),this.triggerElement=null,this.closeAllSubmenus(),this.popupElement&&(this.popupElement.active=!1),this.menuElement?.classList.remove(`show`,`hide`),document.removeEventListener(`keydown`,this.handleDocumentEscape,!0),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,!0),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove),_s(this),a_.delete(this),super.disconnectedCallback()}async updated(e){if(super.updated(e),e.has(`for`)&&this.resolveExternalTrigger(),e.has(`open`)&&this.syncTriggerExpanded(),!e.has(`open`))return;let t=e.get(`open`);t!==this.open&&(t!==void 0||this.open!==!1)&&(this.open?await this.showMenu():(this.closeAllSubmenus(),await this.hideMenu(`unknown`)))}getItems(e=!1){let t=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(e=>e.localName===`pk-dropdown-item`);return e?t:t.filter(e=>!e.disabled)}getSubmenuItems(e,t=!1){let n=((e.shadowRoot?.querySelector(`slot[name="submenu"]`))?.assignedElements({flatten:!0})??[...e.children].filter(e=>e.getAttribute(`slot`)===`submenu`)).filter(e=>e.localName===`pk-dropdown-item`);return t?n:n.filter(e=>!e.disabled)}getTrigger(){return this.for?ym(this,this.for)??this.triggerElement:this.querySelector(`[slot="trigger"]`)??this.triggerElement}getAnchor(){return this.getTrigger()??``}resolveExternalTrigger(){this.unbindTrigger(this.triggerElement),this.triggerElement=this.for?ym(this,this.for):null,this.bindTrigger(this.triggerElement),this.requestUpdate()}onTriggerSlotChange(e){if(this.for)return;let[t]=e.target.assignedElements({flatten:!0});this.unbindTrigger(this.triggerElement),this.triggerElement=t??null,this.bindTrigger(this.triggerElement),this.requestUpdate()}syncSlottedTrigger(){let e=this.renderRoot.querySelector(`slot[name="trigger"]`);e&&this.onTriggerSlotChange({target:e})}bindTrigger(e){e&&(e.setAttribute(`aria-haspopup`,`menu`),this.for&&(e.addEventListener(`click`,this.handleExternalTriggerClick),e.addEventListener(`keydown`,this.handleTriggerKeyDown)),this.syncTriggerExpanded())}unbindTrigger(e){e?.removeEventListener(`click`,this.handleExternalTriggerClick),e?.removeEventListener(`keydown`,this.handleTriggerKeyDown)}syncTriggerExpanded(){this.getTrigger()?.setAttribute(`aria-expanded`,this.open?`true`:`false`)}closeAfterSelect(e=`api`){this.open=!1}makeSelection(e){let t=this.getTrigger();if(e.disabled)return;e.type===`checkbox`&&(e.checked=!e.checked),e.type===`radio`&&!e.checked&&(e.checked=!0);let n={value:e.value,type:e.type,checked:e.checked,radioGroup:e.radioGroup};e.dispatchEvent(new CustomEvent(`pk-select`,{detail:n,bubbles:!1,composed:!1,cancelable:!0}));let r=new CustomEvent(`pk-select`,{detail:n,bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(r),r.defaultPrevented||(this.open=!1,t?.focus({preventScroll:!0}))}resolveMenuItem(e){let t=e.target;if(t instanceof K)return t;if(t instanceof Element){let e=t.closest(`pk-dropdown-item`);if(e instanceof K)return e}return e.composedPath().find(e=>e instanceof K)??null}whenClosed(){return this.open?new Promise(e=>{this.addEventListener(`pk-after-hide`,()=>{this.popupElement.stop().then(()=>e())},{once:!0})}):this.popupElement?.active?this.popupElement.stop():Promise.resolve()}forceDismissCleanup(){this.open=!1,this.popupElement.active=!1,this.menuElement?.classList.remove(`show`,`hide`),this.closeAllSubmenus(),document.removeEventListener(`keydown`,this.handleDocumentEscape,!0),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,!0),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove),_s(this),a_.delete(this)}isRtl(){return getComputedStyle(this).direction===`rtl`}addToSubmenuStack(e){let t=this.openSubmenuStack.indexOf(e);t===-1?this.openSubmenuStack.push(e):this.openSubmenuStack=this.openSubmenuStack.slice(0,t+1)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){return this.openSubmenuStack.length>0?this.openSubmenuStack[this.openSubmenuStack.length-1]:void 0}closeAllSubmenus(){this.getItems(!0).forEach(e=>{e.submenuOpen=!1,e.active=!1}),this.openSubmenuStack=[]}closeSiblingSubmenus(e){let t=e.closest(`pk-dropdown-item:not([slot="submenu"])`);(t instanceof K?this.getSubmenuItems(t,!0):this.getItems(!0)).forEach(t=>{t!==e&&t.submenuOpen&&(t.submenuOpen=!1)}),this.openSubmenuStack.includes(e)||this.openSubmenuStack.push(e)}setActiveItem(e,t){e.forEach(e=>{e.active=e===t,e===t?e.setAttribute(`data-highlighted`,``):e.removeAttribute(`data-highlighted`)}),t.focus({preventScroll:!0}),t.scrollIntoView({block:`nearest`})}async showMenu(){if(!this.popupElement||!this.menuElement)return;this.for&&!this.triggerElement?.isConnected&&this.resolveExternalTrigger();let e=new xs;if(!this.dispatchEvent(e)){this.open=!1;return}if(this.popupElement.active&&(this.popupElement.active=!1,this.menuElement.classList.remove(`show`,`hide`),await this.updateComplete),a_.forEach(e=>{e!==this&&(e.open=!1)}),this.popupElement.active=!0,this.open=!0,a_.add(this),gs(this),document.addEventListener(`keydown`,this.handleDocumentEscape,!0),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown,!0),document.addEventListener(`mousemove`,this.handleGlobalMouseMove),await this.updateComplete,await rd(this.popupElement,this.placement,100,{requireEvent:!0}),!this.open){this.popupElement.active=!1,a_.delete(this),_s(this),document.removeEventListener(`keydown`,this.handleDocumentEscape,!0),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,!0),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove);return}if(this.menuElement.classList.remove(`hide`),await uc(this.menuElement,`show`),!this.open)return;let t=this.getItems();t.length>0&&(this.openedByKeyboard?this.setActiveItem(t,t[0]):(t.forEach(e=>{e.active=!1,e.removeAttribute(`data-highlighted`)}),this.menuElement.focus({preventScroll:!0}))),this.openedByKeyboard=!1,this.dispatchEvent(new Ss),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0}))}async hideMenu(e){if(!this.popupElement||!this.menuElement)return;let t=new Cs(e);this.dispatchEvent(t)?(this.open=!1,a_.delete(this),_s(this),document.removeEventListener(`keydown`,this.handleDocumentEscape,!0),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,!0),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove),this.userTypedQuery=``,window.clearTimeout(this.userTypedTimeout),this.getItems(!0).forEach(e=>{e.active=!1,e.removeAttribute(`data-highlighted`)}),this.menuElement.classList.remove(`show`),await uc(this.menuElement,`hide`),this.popupElement.active=!1,this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0}))):this.open=!0}render(){let e=this.hasUpdated?this.popupElement?.active:this.open;return E`
            <pk-popup
                .anchor=${this.for?this.getAnchor():``}
                placement=${this.placement}
                .distance=${this.distance||this.sideOffset}
                .skidding=${this.skidding}
                ?active=${e}
                flip
                shift
                .shiftPadding=${10}
                auto-size="vertical"
                .autoSizePadding=${10}
            >
                <slot
                    name="trigger"
                    slot="anchor"
                    @slotchange=${this.onTriggerSlotChange}
                ></slot>

                <div
                    id="menu"
                    part="panel"
                    class="panel"
                    role="menu"
                    tabindex="-1"
                    aria-orientation="vertical"
                    data-size=${this.size}
                    @click=${this.handleMenuClick}
                    @pk-submenu-open=${this.handleSubmenuOpening}
                >
                    <slot></slot>
                </div>
            </pk-popup>
        `}};j([M({type:Boolean,reflect:!0})],o_.prototype,`open`,void 0),j([M({reflect:!0})],o_.prototype,`size`,void 0),j([M({reflect:!0})],o_.prototype,`placement`,void 0),j([M({attribute:`side-offset`,type:Number})],o_.prototype,`sideOffset`,void 0),j([M({type:Number})],o_.prototype,`distance`,void 0),j([M({type:Number})],o_.prototype,`skidding`,void 0),j([M({reflect:!0})],o_.prototype,`for`,void 0),j([P(`slot:not([name])`)],o_.prototype,`defaultSlot`,void 0),j([P(`#menu`)],o_.prototype,`menuElement`,void 0),j([P(`pk-popup`)],o_.prototype,`popupElement`,void 0),o_=j([k(`pk-dropdown-menu`)],o_);var s_=T`
    @layer pk-component {
        :host {
            display: inline-block;
            flex-shrink: 0;
            width: 0.75rem;
            height: 0.75rem;
            border-radius: 9999px;
            vertical-align: middle;
        }

        .status {
            display: block;
            width: 100%;
            height: 100%;
            border-radius: inherit;
        }

        :host([status='all']) .status { background: linear-gradient(60deg, #184cef, #e5422b); }
        :host([status='on']) .status,
        :host([status='live']) .status,
        :host([status='active']) .status,
        :host([status='enabled']) .status,
        :host([status='teal']) .status,
        :host([status='turquoise']) .status { background: var(--pk-color-teal-550); }
        :host([status='off']) .status,
        :host([status='suspended']) .status,
        :host([status='expired']) .status,
        :host([status='red']) .status { background: var(--pk-color-red-600); }
        :host([status='warning']) .status { background: var(--pk-color-amber-100); }
        :host([status='pending']) .status,
        :host([status='orange']) .status { background: var(--pk-color-orange-400); }
        :host([status='amber']) .status { background: var(--pk-color-amber-500); }
        :host([status='yellow']) .status { background: var(--pk-color-yellow-500); }
        :host([status='lime']) .status { background: var(--pk-color-lime-500); }
        :host([status='green']) .status { background: var(--pk-color-green-600); }
        :host([status='emerald']) .status { background: var(--pk-color-emerald-500); }
        :host([status='cyan']) .status { background: var(--pk-color-cyan-500); }
        :host([status='sky']) .status { background: var(--pk-color-sky-500); }
        :host([status='blue']) .status { background: var(--pk-color-blue-600); }
        :host([status='indigo']) .status { background: var(--pk-color-indigo-500); }
        :host([status='violet']) .status { background: var(--pk-color-violet-500); }
        :host([status='purple']) .status { background: var(--pk-color-purple-500); }
        :host([status='fuchsia']) .status { background: var(--pk-color-fuchsia-500); }
        :host([status='pink']) .status { background: var(--pk-color-pink-500); }
        :host([status='rose']) .status { background: var(--pk-color-rose-500); }
        :host([status='light']) .status { background: var(--pk-color-gray-100); }
        :host([status='gray']) .status,
        :host([status='grey']) .status { background: var(--pk-color-gray-300); }
        :host([status='white']) .status { background: var(--pk-color-white); }
        :host([status='black']) .status { background: var(--pk-color-gray-800); }
        :host([status='disabled']) .status,
        :host([status='inactive']) .status {
            /* Ring color is overridable for inverted / selected surfaces. */
            background: transparent;
            box-shadow: inset 0 0 0 2px var(--pk-status-ring, var(--pk-color-gray-500));
        }
    }
`,c_=class extends A{constructor(...e){super(...e),this.status=`on`,this.ariaLabel=null}static{this.styles=s_}render(){return E`
            <span
                part="base"
                class="status"
                role="status"
                aria-label=${this.ariaLabel??O}
            ></span>
        `}};j([M({reflect:!0})],c_.prototype,`status`,void 0),j([M({attribute:`aria-label`})],c_.prototype,`ariaLabel`,void 0),c_=j([k(`pk-status`)],c_);var l_={red:`red`,orange:`orange`,amber:`amber`,yellow:`yellow`,lime:`lime`,green:`green`,emerald:`emerald`,teal:`teal`,cyan:`cyan`,sky:`sky`,blue:`blue`,indigo:`indigo`,violet:`violet`,purple:`purple`,fuchsia:`fuchsia`,pink:`pink`,rose:`rose`,gray:`gray`,white:`white`,black:`black`,all:`gray`,on:`teal`,live:`teal`,active:`teal`,enabled:`teal`,off:`red`,suspended:`red`,expired:`red`,warning:`amber`,pending:`orange`,turquoise:`teal`,light:`gray`,grey:`gray`,disabled:`gray`,inactive:`gray`};function u_(e){return Object.hasOwn(l_,e)}function d_(e){return u_(e)?l_[e]:`gray`}var f_=T`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            max-width: 100%;
            font-family: var(--pk-font-family, system-ui, sans-serif);
        }
        .base {
            --_text: var(--pk-color-gray-900);
            --_tint: var(
                --pk-status-label-neutral-tint,
                var(--pk-color-gray-500)
            );
            display: inline-flex;
            align-items: start;
            justify-content: center;
            gap: 0.25rem;
            padding: 0.25rem 0.5rem 0.25rem 0.25rem;
            border-radius: 0.6875rem;
            background: var(
                --pk-status-label-background,
                color-mix(in srgb, var(--_tint) 15%, transparent)
            );
            color: var(--pk-status-label-color, var(--_text));
            font-size: 0.6875rem;
            font-weight: 500;
            line-height: 1.1;
            text-transform: uppercase;
            max-width: 100%;
            box-sizing: border-box;
        }
        .label {
            min-width: 0;
            overflow-wrap: anywhere;
        }
        pk-status {
            width: 0.75rem;
            height: 0.75rem;
        }
        ${T`
    .base[data-tone='red'] {
        --_text: var(--pk-color-red-900);
        --_tint: var(--pk-color-red-600);
    }
    .base[data-tone='orange'] {
        --_text: var(--pk-color-orange-900);
        --_tint: var(--pk-color-orange-400);
    }
    .base[data-tone='amber'] {
        --_text: var(--pk-color-amber-900);
        --_tint: var(--pk-color-amber-500);
    }
    .base[data-tone='yellow'] {
        --_text: var(--pk-color-yellow-900);
        --_tint: var(--pk-color-yellow-500);
    }
    .base[data-tone='lime'] {
        --_text: var(--pk-color-lime-900);
        --_tint: var(--pk-color-lime-500);
    }
    .base[data-tone='green'] {
        --_text: var(--pk-color-green-900);
        --_tint: var(--pk-color-green-500);
    }
    .base[data-tone='emerald'] {
        --_text: var(--pk-color-emerald-900);
        --_tint: var(--pk-color-emerald-500);
    }
    .base[data-tone='teal'] {
        --_text: var(--pk-color-teal-900);
        --_tint: var(--pk-color-teal-550);
    }
    .base[data-tone='cyan'] {
        --_text: var(--pk-color-cyan-900);
        --_tint: var(--pk-color-cyan-500);
    }
    .base[data-tone='sky'] {
        --_text: var(--pk-color-sky-900);
        --_tint: var(--pk-color-sky-500);
    }
    .base[data-tone='blue'] {
        --_text: var(--pk-color-blue-900);
        --_tint: var(--pk-color-blue-500);
    }
    .base[data-tone='indigo'] {
        --_text: var(--pk-color-indigo-900);
        --_tint: var(--pk-color-indigo-500);
    }
    .base[data-tone='violet'] {
        --_text: var(--pk-color-violet-900);
        --_tint: var(--pk-color-violet-500);
    }
    .base[data-tone='purple'] {
        --_text: var(--pk-color-purple-900);
        --_tint: var(--pk-color-purple-500);
    }
    .base[data-tone='fuchsia'] {
        --_text: var(--pk-color-fuchsia-900);
        --_tint: var(--pk-color-fuchsia-500);
    }
    .base[data-tone='pink'] {
        --_text: var(--pk-color-pink-900);
        --_tint: var(--pk-color-pink-500);
    }
    .base[data-tone='rose'] {
        --_text: var(--pk-color-rose-900);
        --_tint: var(--pk-color-rose-500);
    }
    .base[data-tone='white'] {
        --_text: var(--pk-color-black);
        --_tint: var(--pk-color-gray-500);
    }
    .base[data-tone='black'] {
        --_text: var(--pk-color-black);
        --_tint: var(--pk-color-gray-1000);
    }
    .base[data-indicator='white'] pk-status::part(base) {
        box-shadow: inset 0 0 0 1px var(--pk-color-gray-300);
    }
`}
    }
`,p_=class extends A{constructor(...e){super(...e),this.status=`gray`}static{this.styles=f_}render(){let e=u_(this.status);return E`<span
            part="base"
            class="base"
            data-tone=${d_(this.status)}
            data-indicator=${this.status}
        >
            <pk-status
                part="indicator"
                aria-hidden="true"
                .status=${e?this.status:`gray`}
            ></pk-status>
            <span part="label" class="label"><slot>${this.status}</slot></span>
        </span>`}};j([M({reflect:!0})],p_.prototype,`status`,void 0),p_=j([k(`pk-status-label`)],p_);var m_=`plugin-kit`;function h_(e){let t=globalThis.Craft;if(typeof t?.t!=`function`)return e;let n=t.t(m_,e);return typeof n==`string`&&n!==``?n:e}var g_={justNow:`Just now`,minuteAgo:`1 minute ago`,minutesAgo:`{count} minutes ago`,hourAgo:`1 hour ago`,hoursAgo:`{count} hours ago`,yesterday:`Yesterday`,daysAgo:`{count} days ago`};function __(){return globalThis.Craft}function v_(){return __()?.locale||document.documentElement.lang||`en-US`}var y_=864e5;function b_(){return globalThis.Craft}function x_(e,t){let n=new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e)?.value??0),i=r(`year`),a=r(`month`),o=r(`day`);return{year:i,month:a,day:o,hour:r(`hour`)%24,minute:r(`minute`),second:r(`second`),weekday:new Date(Date.UTC(i,a-1,o)).getUTCDay()}}function S_(e){return Date.UTC(e.year,e.month-1,e.day)/y_}function C_(e){if(e==null||e===``)return null;let t;if(e instanceof Date)t=e;else if(typeof e==`number`)t=new Date(e*1e3);else{let n=String(e).trim(),r=/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(n);t=new Date(r?`${n.replace(` `,`T`)}Z`:n)}return Number.isFinite(t.getTime())?t:null}function w_(e,t,n){let r=t?.timepickerOptions?.timeFormat;return r?T_(r,e,t?.timepickerOptions?.lang):new Intl.DateTimeFormat(n,{hour:`numeric`,minute:`2-digit`,timeZone:`UTC`}).format(new Date(Date.UTC(2e3,0,1,e.hour,e.minute)))}function T_(e,t,n={}){let r=e=>String(e).padStart(2,`0`),i=t.hour%12||12,a=t.hour>=12,o=``;for(let s=0;s<e.length;s++){let c=e[s];switch(c){case`g`:o+=i;break;case`h`:o+=r(i);break;case`G`:o+=t.hour;break;case`H`:o+=r(t.hour);break;case`i`:o+=r(t.minute);break;case`s`:o+=r(t.second??0);break;case`A`:o+=a?n.PM??`PM`:n.AM??`AM`;break;case`a`:o+=a?n.pm??`pm`:n.am??`am`;break;case`\\`:o+=e[++s]??``;break;default:o+=c}}return o}function E_(e,t,n){let r=new Date(e.year,e.month-1,e.day,12);if(typeof t?.formatDate==`function`)try{return t.formatDate(r)}catch{}return new Intl.DateTimeFormat(n,{calendar:`gregory`,year:`numeric`,month:`numeric`,day:`numeric`}).format(r)}function e1(e,t,n){return new Intl.DateTimeFormat(n,{timeZone:t,timeZoneName:`short`}).formatToParts(e).find(e=>e.type===`timeZoneName`)?.value??``}function t1(e,t={}){return h_(g_[e]).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??e))}function n1(e,t=`list`,n=new Date){let r=C_(e);if(!r)return null;let i=b_(),a=i?.timezone||void 0,o=i?.language||v_(),s=x_(r,a),c=x_(n,a),l=E_(s,i,o),u=w_(s,i,o),d=e1(r,a,o),f=`${l}, ${u}${d?` ${d}`:``}`,p=S_(c)-S_(s),m=n.getTime()-r.getTime(),h=()=>i?.datepickerOptions?.dayNames?.[s.weekday]??new Intl.DateTimeFormat(o,{weekday:`long`,timeZone:`UTC`}).format(new Date(Date.UTC(s.year,s.month-1,s.day))),g;if(t===`full`)g=f;else if(t===`day`)g=l;else if(t===`elapsed`&&m>=0){let e=Math.floor(m/6e4);g=e<1?t1(`justNow`):e===1?t1(`minuteAgo`):e<60?t1(`minutesAgo`,{count:e}):p===0&&e<120?t1(`hourAgo`):p===0?t1(`hoursAgo`,{count:Math.floor(e/60)}):p===1?t1(`yesterday`):p<7?t1(`daysAgo`,{count:p}):l}else g=p===0?u:p===1?t1(`yesterday`):m>=0&&m<=7*y_?h():l;return{text:g,title:f,datetime:r.toISOString()}}var r1=T`
    :host {
        display: block;
        min-width: 0;
        color: var(--pk-color-gray-700, #33404d);
        font: var(--pk-font-size-base, 14px)/1.42
            var(--pk-font-family, system-ui, sans-serif);
    }
    * {
        box-sizing: border-box;
    }
    .toolbar,
    .footer,
    .selection {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
    }
    .header-shell {
        display: flow-root;
    }
    :host([layout='index']) .header-shell {
        /* Keep the frame's 1px outer border clear of the toolbar's 2px mask. */
        margin-block-end: 3px;
        position: sticky;
        top: var(--pk-data-table-header-offset, 0px);
        z-index: 4;
        background: var(--pk-data-table-toolbar-background, var(--pk-color-white, #fff));
        /* Cover the scroll container's inset and the white gap above the table header. */
        box-shadow:
            0 -2px 0 var(--pk-data-table-toolbar-background, var(--pk-color-white, #fff)),
            0 2px 0 var(--pk-data-table-toolbar-background, var(--pk-color-white, #fff));
    }
    .toolbar {
        margin-bottom: 12px;
    }
    .search {
        flex: 1 1 200px;
        min-width: 140px;
    }
    .toolbar-end {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-inline-start: auto;
    }
    .table-frame {
        padding: 2px;
        background: var(--pk-color-white, #fff);
        border-radius: var(--pk-radius-lg, 5px);
        box-shadow: 0 0 0 1px var(--pk-color-gray-200, #cdd8e4);
    }
    .scroll {
        position: relative;
        overflow: auto;
        border-radius: var(--pk-radius-lg, 5px);
    }
    .scroll:focus-visible {
        outline: 2px solid var(--pk-color-blue-500, #247db1);
        outline-offset: 2px;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        text-align: start;
    }
    th,
    td {
        padding: var(--pk-data-table-cell-padding, 7px 12px);
        text-align: start;
        vertical-align: middle;
    }
    th {
        padding-block: 14px;
        background: var(--pk-color-gray-50, #f3f7fc);
        color: var(--pk-color-gray-700, #3f4d5a);
        font-size: inherit;
        font-weight: 700;
        white-space: nowrap;
    }
    thead th:first-child {
        border-start-start-radius: var(--pk-radius-lg, 5px);
        border-end-start-radius: var(--pk-radius-lg, 5px);
    }
    thead th:last-child {
        border-start-end-radius: var(--pk-radius-lg, 5px);
        border-end-end-radius: var(--pk-radius-lg, 5px);
    }
    th:not([data-sorted]):has(.sort):hover {
        background: var(--pk-color-gray-100, #e4edf6);
    }
    tbody tr:last-child td {
        border-bottom: 0;
    }
    tbody tr:hover {
        background: var(--pk-color-gray-50, #f3f7fc);
    }
    tbody tr[data-selectable] {
        cursor: default;
    }
    tbody tr[data-selected],
    tbody tr[data-selected]:hover {
        --pk-data-table-cell-color: var(
            --pk-data-table-selected-color,
            var(--pk-color-white, #fff)
        );
        --pk-data-table-cell-muted-color: var(
            --pk-data-table-selected-color,
            var(--pk-color-white, #fff)
        );
        --pk-status-label-color: var(--pk-data-table-cell-color);
        --pk-status-label-neutral-tint: var(--pk-data-table-cell-color);
        --pk-status-ring: var(--pk-color-gray-200);
        background: var(
            --pk-data-table-selected-background,
            var(--pk-color-gray-500, #606d7b)
        );
        color: var(--pk-data-table-cell-color);
    }
    td {
        color: var(--pk-data-table-cell-color, inherit);
        max-width: 33vw;
        overflow-wrap: break-word;
    }
    .cell-link {
        display: block;
        max-width: 33vw;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .cell-handle {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        padding-inline-start: 6px;
        border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
        border-radius: var(--pk-radius-md, 4px);
        color: var(--pk-data-table-cell-muted-color, var(--pk-color-gray-550, #596673));
    }
    .cell-handle code {
        font-family: var(--pk-font-family-mono, ui-monospace, monospace);
        font-size: 12px;
        overflow-wrap: anywhere;
    }
    .cell-handle pk-copy-button {
        flex: none;
        --pk-btn-height-default: 24px;
        --pk-btn-icon-size-default: 12px;
        --pk-copy-button-color: currentColor;
        --pk-copy-button-hover-color: currentColor;
        --pk-copy-button-background: transparent;
        --pk-copy-button-hover-background: transparent;
        --pk-copy-button-border-color: transparent;
    }
    .cell-handle .icon {
        width: var(--pk-btn-icon-size-default, 12px);
        height: var(--pk-btn-icon-size-default, 12px);
    }
    .row-actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
    }
    .row-handle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--pk-btn-height-xs, 26px);
        height: var(--pk-btn-height-xs, 26px);
        padding: 0;
        border: 0;
        border-radius: var(--pk-radius-md, 4px);
        background: transparent;
        color: var(--pk-data-table-cell-muted-color, var(--pk-color-gray-550, #596673));
        cursor: move;
        touch-action: none;
        user-select: none;
        font: inherit;
    }
    .row-handle:focus-visible {
        outline: 2px solid var(--pk-color-blue-500, #247db1);
        outline-offset: 2px;
    }
    .row-handle[aria-disabled='true'] {
        cursor: default;
        opacity: 0.4;
    }
    tbody[data-row-dragging] tr {
        position: relative;
        background: var(--pk-color-white, #fff);
    }
    tbody tr[data-dragging] {
        z-index: 2;
        box-shadow: var(--pk-shadow-popup, 0 4px 12px rgb(0 0 0 / 0.15));
    }
    .row-order-hint {
        margin: 0 0 8px;
        color: var(--pk-color-gray-550, #596673);
    }
    .row-action::part(base) {
        color: var(--pk-data-table-cell-muted-color, var(--pk-color-gray-550, #596673));
    }
    .row-action[data-preset='move']::part(base):not(:disabled) {
        cursor: move;
    }
    tbody tr[data-selected] td {
        background: var(
            --pk-data-table-selected-background,
            var(--pk-color-gray-500, #606d7b)
        );
    }
    thead + tbody tr:first-child td {
        border-block-start: 1px solid var(--pk-color-white, #fff);
    }
    tbody tr + tr td {
        border-top: 1px solid transparent;
    }
    tbody tr[data-selected] + tr[data-selected] td {
        border-top-color: var(--pk-color-gray-300);
    }
    tbody tr[data-selected] a {
        color: inherit;
    }
    tbody tr[data-selected] pk-button[slot='trigger']::part(base) {
        color: var(--pk-data-table-cell-color);
    }
    tbody tr[data-selected] pk-checkbox {
        color: var(--pk-color-gray-700, #33404d);
    }

    .nowrap {
        white-space: nowrap;
        max-width: none;
    }
    .end {
        text-align: end;
        font-variant-numeric: tabular-nums;
    }
    .center {
        text-align: center;
    }
    .small {
        width: 1%;
        white-space: nowrap;
    }
    th[data-sortable] {
        padding: 0;
    }
    .sort {
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        padding-block: 14px;
        padding-inline: 14px 35px;
        position: relative;
        text-align: inherit;
        cursor: pointer;
        display: flex;
        width: 100%;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
    }
    .sort:focus-visible {
        outline: 2px solid var(--pk-color-blue-500, #247db1);
        outline-offset: -2px;
    }
    a {
        color: var(--pk-color-blue-600, #176696);
        text-decoration: none;
    }
    a:hover {
        text-decoration: underline;
    }
    .footer {
        min-height: 48px;
        padding: 8px;
        background: color-mix(
            in srgb,
            var(--pk-color-gray-100, #e4edf6) 75%,
            transparent
        );
        border-radius: 0 0 var(--pk-radius-lg, 5px) var(--pk-radius-lg, 5px);
        color: var(--pk-color-gray-550, #596673);
        font-size: inherit;
        font-weight: 400;
    }
    .pager {
        display: flex;
        gap: 6px;
        align-items: center;
    }
    .filter-input::part(header),
    .search::part(header) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .column-option {
        display: flex;
        gap: 8px;
        align-items: center;
    }
    .column-option {
        display: flex;
        gap: 8px;
        align-items: center;
    }
    .range > * {
        flex: 1;
        min-width: 0;
    }
    .column-option {
        position: relative;
        padding: 0;
        min-height: 24px;
        gap: 4px;
    }
    .column-list[data-reordering] .column-option {
        transition: transform 120ms ease;
    }
    .column-option pk-checkbox {
        flex: 1;
    }
    select {
        font: inherit;
        color: inherit;
        background: var(--pk-color-white, #fff);
        border: 1px solid var(--pk-color-gray-250, #cbd5df);
        border-radius: var(--pk-radius-md, 4px);
        padding: 5px 8px;
        max-width: 100%;
    }

    .filter-trigger {
        /* Input adornments default to icon dimensions; this is an interactive control. */
        display: inline-flex;
        max-width: none;
        max-height: none;
    }
    .filter-trigger::part(base) {
        background: transparent;
    }
    .filter-trigger[slot="end"] {
        margin-inline-end: calc(-1 * var(--pk-input-padding-inline, 8px));
    }
    .filter-dialog {
        --pk-dialog-width: min(680px, calc(100vw - 32px));
    }
    .filter-dialog::part(panel) {
        color: var(--pk-color-gray-700);
        box-shadow: var(--pk-shadow-popup);
    }
    .filter-dialog[data-anchored]::part(panel) {
        /* Anchored filters behave like a popup, without the modal entrance/exit delay. */
        animation: none;
        margin: 0;
        inset: auto;
        top: var(--filter-top);
        left: var(--filter-left);
        width: var(--filter-width);
        max-height: var(--filter-max-height);
    }
    .filter-dialog[data-anchored]::part(panel)::backdrop {
        animation: none;
        background: transparent;
    }
    .filter-dialog::part(footer) {
        background: var(--pk-color-white);
        border-top: 0;
        padding: 0 24px 24px;
    }
    .filter-builder {
        padding: 24px;
    }
    .filter-intro {
        margin: 0 0 12px;
        color: var(--pk-color-gray-700);
    }
    .filter-rule {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 7px;
        border: 1px solid var(--pk-color-gray-200);
        background: var(--pk-color-gray-50);
    }
    .filter-rule:first-of-type {
        border-radius: var(--pk-radius-lg) var(--pk-radius-lg) 0 0;
    }
    .filter-rule + .filter-rule {
        border-top: 0;
    }
    .filter-type,
    .filter-operator {
        height: 34px;
        flex: 0 1 150px;
        min-width: 80px;
    }
    .filter-type {
        font-weight: 600;
    }
    .filter-values,
    .filter-value {
        flex: 1 1 160px;
        min-width: 0;
    }
    .filter-values {
        display: flex;
        gap: 8px;
    }
    .filter-values > * {
        flex: 1;
        min-width: 0;
    }
    .filter-values .filter-input {
        width: 100%;
    }
    .filter-remove {
        flex: none;
        margin-inline-start: auto;
    }
    .filter-add {
        padding: 7px;
        border: 1px dashed var(--pk-color-gray-250);
        border-radius: var(--pk-radius-lg);
    }
    .filter-rule + .filter-add {
        border-top: 0;
        border-radius: 0 0 var(--pk-radius-lg) var(--pk-radius-lg);
    }
    .filter-footer {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
    }
    .filter-footer-spacer {
        flex: 1;
    }
    .filter-error {
        margin: 12px 0 0;
        color: var(--pk-color-rose-600);
    }
    .filter-builder slot[name='filters']::slotted(*) {
        margin-block-start: 16px;
    }
    .filter-dialog:not([data-anchored]) .filter-rule {
        flex-wrap: wrap;
    }
    .filter-dialog:not([data-anchored]) .filter-values,
    .filter-dialog:not([data-anchored]) .filter-value {
        flex-basis: calc(100% - 46px);
        order: 2;
    }
    .filter-dialog:not([data-anchored]) .filter-type,
    .filter-dialog:not([data-anchored]) .filter-operator {
        flex: 1 1 40%;
    }
    .filter-dialog:not([data-anchored]) .filter-remove {
        order: 3;
    }
    @media (max-width: 480px) {
        .filter-builder {
            padding: 16px;
        }
        .filter-dialog::part(footer) {
            padding: 0 16px 16px;
        }
        .filter-footer {
            flex-wrap: wrap;
        }
        .filter-footer pk-button {
            font-size: 13px;
        }
    }
    .selection {
        flex: 1 1 auto;
        justify-content: center;
        min-height: 30px;
        color: var(--pk-color-gray-700, #33404d);
    }
    .selection[data-empty] {
        visibility: hidden;
        pointer-events: none;
    }
    .selection-count {
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
    }
    .selection ::slotted(*) {
        max-width: 100%;
    }

    tbody[data-loading] {
        visibility: hidden;
    }
    .loading-space {
        height: var(--pk-state-panel-min-height, 11rem);
    }
    .loading-indicator {
        position: absolute;
        inset: var(--_pk-data-table-heading-height, 0px) 0 0;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
    }
    .footer-shell {
        min-width: 0;
    }
    :host([layout='index']) .footer-shell {
        position: sticky;
        bottom: var(--pk-data-table-footer-offset, 0px);
        z-index: 3;
        background: var(--pk-color-white);
        border-radius: 0 0 var(--pk-radius-lg, 5px) var(--pk-radius-lg, 5px);
    }
    .scrollbar {
        overflow-x: scroll;
        overflow-y: hidden;
        height: 16px;
        background: var(--pk-color-gray-50);
    }
    .scrollbar > div {
        height: 1px;
    }
    .scrollbar:focus-visible {
        outline: 2px solid var(--pk-color-sky-600);
        outline-offset: -2px;
    }
    .scroll[data-proxy] {
        scrollbar-width: none;
    }
    .scroll[data-proxy]::-webkit-scrollbar {
        display: none;
    }
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
    .busy {
        opacity: 0.55;
        pointer-events: none;
    }
    :host([size='compact']) {
        --pk-data-table-cell-padding: 5px 10px;
    }
    :host([size='compact']) th {
        padding-block: 8px;
    }
    :host([size='compact']) th[data-sortable] {
        padding: 0;
    }
    :host([size='compact']) .sort {
        padding-block: 8px;
    }
    .icon {
        display: inline-flex;
        width: 1em;
        height: 1em;
        flex: none;
    }
    .icon svg {
        width: 100%;
        height: 100%;
    }
    .search .direction-icon {
        width: 16px;
        height: 16px;
    }
    .direction-icon {
        width: 20px;
        height: 20px;
    }
    th[data-sorted] {
        background: var(--pk-color-gray-200, #cdd8e4);
    }
    th.end .sort {
        justify-content: flex-end;
    }
    th.center .sort {
        justify-content: center;
    }
    .sort .icon {
        position: absolute;
        inset-inline-end: 14px;
        width: 10px;
        height: 10px;
        color: var(--pk-color-gray-500, #667482);
    }
    .sort .sort-spinner {
        position: absolute;
        inset-inline-end: 11px;
    }
    .footer-actions {
        margin-inline-start: auto;
    }
    .pager {
        gap: 3px;
    }
    .pager > span {
        margin-inline-start: 4px;
    }
    .total {
        margin-inline: 4px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
    }
    .pager pk-button::part(base) {
        width: 30px;
        height: 30px;
        min-height: 30px;
        padding: 0;
        color: var(--pk-color-gray-700);
        border-color: var(--pk-color-gray-400);
        background: transparent;
        opacity: 1;
    }
    .pager .icon {
        width: 10px;
        height: 10px;
    }
    .view-popover > pk-button,
    .footer-actions pk-button {
        --pk-btn-caret-size: 10px;
    }
    .view-popover {
        --pk-popover-flush-min-width: min(400px, calc(100vw - 20px));
        --pk-popover-flush-max-width: min(400px, calc(100vw - 20px));
        --pk-shadow-popover: var(--pk-shadow-popup);
    }
    .view-popover[open] > pk-button::part(base),
    .footer-actions pk-button[aria-expanded='true']::part(base) {
        background: var(--pk-color-slate-500);
    }
    .view-sort pk-button::part(base) {
        width: 42px;
        padding-inline: 0;
    }
    .pager pk-button:not([disabled])::part(base):hover {
        color: var(--pk-color-gray-800);
        border-color: var(--pk-color-gray-600);
        background: var(--pk-color-gray-200);
    }
    .pager pk-button:not([disabled])::part(base):focus-visible {
        border-color: var(--pk-color-gray-600);
        box-shadow: none;
        outline: 2px solid var(--pk-color-gray-600);
        outline-offset: 2px;
    }
    .pager pk-button:not([disabled])::part(base):active {
        color: var(--pk-color-white);
        border-color: var(--pk-color-gray-600);
        background: var(--pk-color-gray-600);
    }
    .pager pk-button[disabled]::part(base) {
        color: var(--pk-color-gray-300);
        border-color: var(--pk-color-gray-200);
    }
    .view-grid {
        display: grid;
        grid-template-columns: 150px minmax(0, 1fr);
    }
    .view-label {
        padding: 14px;
        background: var(--pk-color-white, #fff);
        border-inline-end: 1px solid var(--pk-color-gray-200, #dbe2e8);
        color: var(--pk-color-gray-600, #526171);
    }
    .view-sort {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        min-width: 0;
    }
    .view-sort pk-select {
        flex: 1;
        min-width: 0;
    }
    .view-sort pk-button-group {
        flex: none;
    }
    .columns-label,
    .column-list {
        border-top: 1px solid var(--pk-color-gray-200, #dbe2e8);
    }
    .column-list {
        padding: 8px 10px;
        max-height: min(360px, 45vh);
        overflow-y: auto;
        overscroll-behavior: contain;
    }
    .column-handle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 24px;
        flex: none;
        border: 0;
        padding: 2px;
        background: transparent;
        color: var(--pk-color-gray-500, #667482);
        cursor: move;
        touch-action: none;
    }
    .column-handle:active {
        cursor: move;
    }
    .column-handle:focus-visible {
        outline: 2px solid var(--pk-color-blue-500, #247db1);
        border-radius: 3px;
    }
    .column-list[data-reordering] .column-option[data-dragging] {
        z-index: 1;
        background: var(--pk-color-white, #fff);
        transition: none;
        user-select: none;
    }
    @media (prefers-reduced-motion: reduce) {
        .column-list[data-reordering] .column-option {
            transition: none;
        }
    }
    .view-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 24px;
        background: var(--pk-color-gray-50, #f3f7fc);
    }
    @media (max-width: 520px) {
        .search {
            flex-basis: 100%;
        }
        .selection {
            order: 3;
            flex-basis: 100%;
            justify-content: flex-start;
        }
        .view-grid {
            grid-template-columns: 100px minmax(0, 1fr);
        }
        .view-label {
            padding: 14px 12px;
        }
        .view-sort {
            flex-wrap: wrap;
            padding: 12px;
        }
        .view-sort pk-select {
            flex-basis: 100%;
        }
        .column-list {
            padding-inline: 10px;
        }
    }
`,i1=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},a1=fo(class extends po{constructor(e){if(super(e),e.type!==uo.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=yl(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=gl(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=gl(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=gl(i[d],a[m]),hl(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=gl(i[f],a[p]),hl(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=i1(o,p,m),u=i1(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=hl(e,i[d]);gl(t,a[p]),c[p]=t}else c[p]=gl(n,a[p]),hl(e,i[d],n),i[t]=null;p++}else bl(i[f]),f--}else bl(i[d]),d++;for(;p<=m;){let t=hl(e,c[m+1]);gl(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&bl(e)}return this.ut=o,vl(e,c),D}}),o1=`important`,s1=` !`+o1,c1=fo(class extends po{constructor(e){if(super(e),e.type!==uo.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(s1);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?o1:``):n[e]=r}}return D}});function l1(e){let t;switch(e.type){case`text`:t=[`contains`,`equals`,`not-equals`,`not-contains`,`starts-with`,`ends-with`,`empty`,`not-empty`];break;case`number-range`:case`date-range`:t=[`between`,`equals`,`not-equals`,`greater-than`,`at-least`,`less-than`,`at-most`,`empty`,`not-empty`];break;case`multi-select`:t=[`in`,`not-in`,`empty`,`not-empty`];break;case`boolean`:t=[`equals`,`empty`,`not-empty`];break;default:t=[`equals`,`not-equals`,`empty`,`not-empty`]}let n=e.operators?.filter(e=>t.includes(e));return n?.length?n:t}function u1(e,t){let n=l1(e);return t&&n.includes(t)?t:n[0]}var d1=e=>e!==`empty`&&e!==`not-empty`,f1=e=>Array.isArray(e)?e.every(e=>!e.trim()):!e.trim();function p1(e,t,n,r,i){let a=u1(e,r),o=t==null||t===``||Array.isArray(t)&&!t.length;if(a===`empty`)return o;if(a===`not-empty`)return!o;if(f1(n))return!0;if(e.type===`number-range`||e.type===`date-range`){if(o)return!1;let r=e.type===`date-range`,i=r?Date.parse(String(t)):Number(t),[s=``,c=``]=Array.isArray(n)?n:[n],l=r?Date.parse(s):Number(s),u=r?Date.parse(c)+864e5-1:Number(c);if(!Number.isFinite(i))return!1;if(a===`between`)return(!s||i>=l)&&(!c||i<=u);if(!Number.isFinite(l))return!1;let d=r?l+864e5-1:l;return a===`equals`?i>=l&&i<=d:a===`not-equals`?i<l||i>d:a===`greater-than`?i>d:a===`at-least`?i>=l:a===`less-than`?i<l:i<=d}let s=t==null?``:String(t),c=Array.isArray(n)?n:[n];if(a===`in`||a===`not-in`){let e=c.includes(s);return a===`in`?e:!e}let l=e.type===`text`?s.toLocaleLowerCase(i):s,u=e.type===`text`?String(n).toLocaleLowerCase(i):String(n);switch(a){case`equals`:return l===u;case`not-equals`:return l!==u;case`not-contains`:return!l.includes(u);case`starts-with`:return l.startsWith(u);case`ends-with`:return l.endsWith(u);default:return l.includes(u)}}var m1={search:`Search`,clearSearch:`Clear search`,pagination:`{label} pagination`,scrollColumns:`Scroll {label} columns`,sortDirection:`Sort direction`,filters:`Filters`,filterResults:`Filter results`,addFilter:`Add a filter`,allFiltersAdded:`All filters added`,filterMatch:`Match all of the following conditions:`,filterType:`Filter type`,filterOperator:`{label}: Operator`,removeFilter:`Remove {label} filter`,applyFilters:`Apply`,cancelFilters:`Cancel`,filterRangeError:`{label}: the end must be on or after the start.`,filterValueError:`{label}: enter a valid value.`,filterContains:`contains`,filterNotContains:`does not contain`,filterEquals:`equals`,filterNotEquals:`does not equal`,filterStartsWith:`begins with`,filterEndsWith:`ends with`,filterIn:`is one of`,filterNotIn:`is not one of`,filterBetween:`is between`,filterGreaterThan:`is greater than`,filterAtLeast:`is at least`,filterLessThan:`is less than`,filterAtMost:`is at most`,filterAfter:`is after`,filterOnOrAfter:`is on or after`,filterBefore:`is before`,filterOnOrBefore:`is on or before`,filterEmpty:`is empty`,filterNotEmpty:`has a value`,columns:`Table Columns`,view:`View`,sortBy:`Sort by`,defaultOrder:`Default order`,ascending:`Ascending`,descending:`Descending`,defaults:`Use defaults`,close:`Close`,reorder:`Reorder {label}`,reorderHelp:`Drag to reorder, or use the Up and Down arrow keys.`,reordered:`{label} moved to position {position} of {count}.`,export:`Export`,exporting:`Exporting…`,clear:`Clear filters`,all:`All`,yes:`Yes`,no:`No`,from:`From`,to:`To`,previous:`Previous`,next:`Next`,empty:`No records yet`,noResults:`No matching records`,loading:`Loading…`,updating:`Updating…`,error:`Unable to load records`,retry:`Retry`,selectPage:`Select this page`,selectRow:`Select {id}`,selected:`{count} selected`,range:`{start}–{end} of {total}`,unknownRange:`{start}–{end}`,total:`{total} records`,totalOne:`{total} record`,actions:`Actions for {id}`,editAction:`Edit`,moveAction:`Move`,deleteAction:`Delete`,rowAction:`{label}: {id}`,copyHandle:`Copy {label}`,copiedHandle:`Copied {label}`,rowOrder:`Row order`,reorderRow:`Reorder {label}`,reorderRowHelp:`Drag to reorder, or use Up and Down. Home moves to the start of this page; End moves to the end. Escape cancels a drag.`,reorderRowsFiltered:`Clear search and filters to reorder rows.`,rowReordered:`{label} moved to position {position} of {count} on this page.`,rowReorderCancelled:`Row move canceled.`,moveUp:`Move {label} earlier`,moveDown:`Move {label} later`,sort:`Sort by {label}`},h1=()=>({search:``,sort:[],filters:{},pageIndex:0,pageSize:25}),g1=(e,t)=>`cell-${typeof e}-${encodeURIComponent(String(e))}-${encodeURIComponent(t)}`,_1=(e,t)=>t.value?t.value(e):e[t.id];function q(e){return e==null?``:Array.isArray(e)?e.join(`, `):String(e)}function v1(e,t,n,r,i,a={}){let o=r.search.trim().toLocaleLowerCase(i),s=e.filter(e=>o&&!t.some(t=>t.searchable!==!1&&q(_1(e,t)).toLocaleLowerCase(i).includes(o))?!1:n.every(t=>{let n=r.filters[t.id];return n==null||p1(t,t.value?t.value(e):e[t.id],n,r.filterOperators?.[t.id],i)})),c=new Intl.Collator(i,{numeric:!0,sensitivity:`base`});if(s.sort((e,n)=>{for(let i of r.sort){let r=t.find(e=>e.id===i.id&&e.sortable);if(!r)continue;let a=_1(e,r),o=_1(n,r),s=r.type===`date`?(Date.parse(q(a))||0)-(Date.parse(q(o))||0):r.type===`number`&&Number.isFinite(Number(a))&&Number.isFinite(Number(o))?Number(a)-Number(o):typeof a==`number`&&typeof o==`number`?a-o:c.compare(q(a),q(o));if(s)return i.direction===`asc`?s:-s}return 0}),a.paginate===!1)return{rows:s,total:s.length,hasNext:!1};let l=r.pageIndex*r.pageSize;return{rows:s.slice(l,l+r.pageSize),total:s.length,hasNext:l+r.pageSize<s.length}}var y1=class{constructor(){this.generation=0}cancel(){this.generation++,this.abort?.abort()}async load(e,t){this.cancel();let n=this.generation,r=this.abort=new AbortController;try{let i=await e(structuredClone(t),{signal:r.signal});return n===this.generation?i:void 0}catch(e){if(n===this.generation)throw e}}},b1={contains:`filterContains`,"not-contains":`filterNotContains`,equals:`filterEquals`,"not-equals":`filterNotEquals`,"starts-with":`filterStartsWith`,"ends-with":`filterEndsWith`,in:`filterIn`,"not-in":`filterNotIn`,between:`filterBetween`,"greater-than":`filterGreaterThan`,"at-least":`filterAtLeast`,"less-than":`filterLessThan`,"at-most":`filterAtMost`,empty:`filterEmpty`,"not-empty":`filterNotEmpty`},x1=class{constructor(e){this.host=e,this.rules=[],this.error=``,this.opened=!1,this.closing=!1,this.preserveUnknown=!0,this.signature=``,this.position=()=>{let e=this.host.toolbarRoot.querySelector(`.search`)??this.host.toolbarRoot.querySelector(`.toolbar`),t=this.dialog;if(!e||!t)return;let n=e.getBoundingClientRect(),r=this.host.ownerDocument.defaultView,i=n.width>=450&&n.bottom>=0&&r.innerHeight-n.bottom>=240;t.toggleAttribute(`data-anchored`,i),t.style.setProperty(`--filter-left`,`${Math.max(8,Math.min(n.left+1,r.innerWidth-n.width-8))}px`),t.style.setProperty(`--filter-top`,`${n.bottom}px`),t.style.setProperty(`--filter-width`,`${n.width-2}px`),t.style.setProperty(`--filter-max-height`,`${Math.max(200,r.innerHeight-n.bottom-12)}px`)},e.addController(this)}text(e,t={}){return(this.host.labels[e]??h_(m1[e])).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??e))}get dialog(){return this.host.renderRoot.querySelector(`.filter-dialog`)}get trigger(){return this.host.toolbarRoot.querySelector(`.filter-trigger`)}get available(){return this.host.filters.filter(e=>!this.rules.some(t=>t.id===e.id))}get querySignature(){return JSON.stringify([this.host.query.filters,this.host.query.filterOperators,this.host.filters])}hostUpdated(){this.opened&&!this.closing&&this.signature!==this.querySignature&&(this.resetDraft(),this.host.requestUpdate())}hostDisconnected(){this.stopObserving(),this.pendingAdd=void 0,this.opened=!1,this.closing=!1}resetDraft(){this.rules=this.host.filters.filter(e=>Object.hasOwn(this.host.query.filters,e.id)).map(e=>({id:e.id,operator:u1(e,this.host.query.filterOperators?.[e.id]),value:structuredClone(this.host.query.filters[e.id])})),this.error=``,this.preserveUnknown=!0,this.signature=this.querySignature}stopObserving(){this.positionFrame!==void 0&&cancelAnimationFrame(this.positionFrame),this.positionFrame=void 0,this.resizeObserver?.disconnect(),this.resizeObserver=void 0;let e=this.host.ownerDocument.defaultView;e?.removeEventListener(`resize`,this.position),e?.removeEventListener(`scroll`,this.position,!0)}async show(){if(this.opened||this.closing)return;this.resetDraft(),this.opened=!0,this.host.requestUpdate(),await this.host.updateComplete;let e=this.dialog;if(!e||!this.host.isConnected)return;await e.updateComplete,this.position(),this.resizeObserver=new ResizeObserver(()=>{this.positionFrame!==void 0&&cancelAnimationFrame(this.positionFrame),this.positionFrame=requestAnimationFrame(()=>{this.positionFrame=void 0,this.position()})});let t=this.host.toolbarRoot.querySelector(`.search`)??this.host.toolbarRoot.querySelector(`.toolbar`);t&&this.resizeObserver.observe(t),this.host.ownerDocument.defaultView?.addEventListener(`resize`,this.position),this.host.ownerDocument.defaultView?.addEventListener(`scroll`,this.position,!0),await e.show(),this.focusRule(this.rules[0]?.id)}focusRule(e){((e?this.host.renderRoot.querySelector(`.filter-rule[data-id="${CSS.escape(e)}"] .filter-type`):this.host.renderRoot.querySelector(`.add-filter`))??this.host.renderRoot.querySelector(`.filter-apply`))?.focus({preventScroll:!0})}afterHide(e){e.target===this.dialog&&(this.stopObserving(),this.opened=!1,this.closing=!1,this.error=``,this.host.requestUpdate(),setTimeout(()=>{!this.opened&&this.host.isConnected&&this.trigger?.focus({preventScroll:!0})},0))}async close(){this.closing||(this.closing=!0,await this.dialog?.hide())}change(e,t){this.rules=this.rules.map(n=>n.id===e?{...n,...t}:n),this.error=``,this.host.requestUpdate()}async add(e){let t=this.available.find(t=>t.id===e);t&&(this.rules=[...this.rules,{id:e,operator:u1(t),value:``}],this.host.requestUpdate(),await this.host.updateComplete,this.focusRule(e))}async remove(e){let t=this.rules.findIndex(t=>t.id===e);this.rules=this.rules.filter(t=>t.id!==e),this.error=``,this.host.requestUpdate(),await this.host.updateComplete,this.focusRule(this.rules[t]?.id??this.rules[t-1]?.id)}clearDraft(){this.rules=[],this.preserveUnknown=!1,this.error=``,this.host.requestUpdate(),this.host.updateComplete.then(()=>this.focusRule())}operatorLabel(e,t){if(e.type===`date-range`){let e={"greater-than":`filterAfter`,"at-least":`filterOnOrAfter`,"less-than":`filterBefore`,"at-most":`filterOnOrBefore`};if(e[t])return this.text(e[t])}return this.text(b1[t])}async apply(){if(this.closing)return;let e=this.preserveUnknown?{...this.host.query.filters}:{},t=this.preserveUnknown?{...this.host.query.filterOperators}:{};for(let n of this.host.filters)delete e[n.id],delete t[n.id];for(let n of this.rules){let r=this.host.filters.find(e=>e.id===n.id);if(r&&!(d1(n.operator)&&f1(n.value))){if(d1(n.operator)&&(r.type===`number-range`||r.type===`date-range`)){let e=(Array.isArray(n.value)?n.value:[n.value]).map(e=>e?r.type===`date-range`?Date.parse(e):Number(e):void 0);if(e.some(e=>e!==void 0&&!Number.isFinite(e))?this.error=this.text(`filterValueError`,{label:r.label}):n.operator===`between`&&e[0]!=null&&e[1]!=null&&e[0]>e[1]&&(this.error=this.text(`filterRangeError`,{label:r.label})),this.error){this.host.requestUpdate(),await this.host.updateComplete,this.focusRule(n.id);return}}e[n.id]=d1(n.operator)?structuredClone(n.value):``,n.operator!==u1(r)&&(t[n.id]=n.operator)}}let n=JSON.stringify([e,t])!==JSON.stringify([this.host.query.filters,this.host.query.filterOperators??{}]);this.closing=!0,n&&this.host.setQuery({filters:e,filterOperators:t}),await this.dialog?.hide()}renderValue(e,t){if(!d1(t.operator))return O;if(e.type===`select`||e.type===`multi-select`||e.type===`boolean`){let n=e.type===`boolean`?[{value:`true`,label:this.text(`yes`)},{value:`false`,label:this.text(`no`)}]:e.options??[];return E`<pk-select
                class="filter-value"
                width="full"
                aria-label=${e.label}
                .placeholder=${this.text(`all`)}
                .multiple=${e.type===`multi-select`}
                .value=${Array.isArray(t.value)?``:t.value}
                .values=${Array.isArray(t.value)?t.value:t.value?[t.value]:[]}
                @change=${n=>{let r=n.currentTarget;this.change(t.id,{value:e.type===`multi-select`?[...r.values]:r.value})}}
                >${n.map(e=>E`<pk-option .value=${e.value}>${e.label}</pk-option>`)}</pk-select
            >`}let n=t.operator===`between`,r=n?Array.isArray(t.value)?t.value:[t.value,``]:[Array.isArray(t.value)?t.value[0]??``:t.value];return E`<div class="filter-values">
            ${r.map((i,a)=>E`<pk-input
                        class="filter-input"
                        type=${e.type===`date-range`?`date`:e.type===`number-range`?`number`:`text`}
                        .label=${n?`${e.label}: ${this.text(a?`to`:`from`)}`:e.label}
                        .placeholder=${n?this.text(a?`to`:`from`):``}
                        .value=${i}
                        @input=${e=>{let i=e.currentTarget.value,o=[...r];o[a]=i,this.change(t.id,{value:n?o:i})}}
                    ></pk-input>`)}
        </div>`}renderTrigger(e){if(!this.host.filters.length&&!this.host.showFilters)return O;let t=Object.keys(this.host.query.filters).length+(this.host.query.criteria&&Object.keys(this.host.query.criteria).length?1:0);return E`<pk-button
            class="filter-trigger"
            slot=${e??O}
            variant="transparent"
            size="sm"
            ?data-active=${this.opened||t>0}
            aria-label=${`${this.text(`filters`)}${t?` (${t})`:``}`}
            aria-haspopup="dialog"
            aria-expanded=${this.opened?`true`:`false`}
            @click=${()=>this.show()}
            ><svg
                class="direction-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path
                    d="M3 4h18a1 1 0 0 1 .8 1.6L15 14v6a1 1 0 0 1-1.5.86l-4-2.4A1 1 0 0 1 9 17.6V14L2.2 5.6A1 1 0 0 1 3 4Z"
                /></svg
            >${t?E`<span>${t}</span>`:O}</pk-button
        >`}renderDialog(){return E`<pk-dialog
            class="filter-dialog"
            .label=${this.text(`filterResults`)}
            without-header
            @pk-after-hide=${e=>this.afterHide(e)}
            @keydown=${e=>{e.key===`Enter`&&e.composedPath().some(e=>e.localName===`pk-input`)&&!e.composedPath().some(e=>e.localName===`pk-select`)&&(e.preventDefault(),this.apply())}}
            ><div class="filter-builder" part="filter-builder">
                ${this.rules.length?E`<p class="filter-intro">${this.text(`filterMatch`)}</p>`:O}
                ${a1(this.rules,e=>e.id,(e,t)=>{let n=this.host.filters.find(t=>t.id===e.id);return n?E`<div
                            class="filter-rule"
                            part="filter-rule"
                            data-id=${e.id}
                            role="group"
                            aria-label=${n.label}
                        >
                            <pk-select
                                class="filter-type"
                                aria-label=${`${n.label}: ${this.text(`filterType`)}`}
                                width="full"
                                .value=${e.id}
                                @change=${t=>{this.pendingType={id:e.id,nextId:t.currentTarget.value}}}
                                @pk-after-hide=${t=>{if(t.target!==t.currentTarget||this.pendingType?.id!==e.id)return;let n=this.pendingType.nextId;this.pendingType=void 0;let r=this.host.filters.find(e=>e.id===n);r&&n!==e.id&&(this.change(e.id,{id:n,operator:u1(r),value:``}),this.host.updateComplete.then(()=>this.focusRule(n)))}}
                            >
                                ${[n,...this.available].map(e=>E`<pk-option .value=${e.id}>${e.label}</pk-option>`)}
                            </pk-select>
                            <pk-select
                                class="filter-operator"
                                width="full"
                                .value=${e.operator}
                                aria-label=${this.text(`filterOperator`,{label:n.label})}
                                @change=${t=>{let r=t.currentTarget.value;this.change(e.id,{operator:r,value:r===`between`?Array.isArray(e.value)?e.value:[e.value,``]:n.type===`multi-select`?e.value:Array.isArray(e.value)?e.value[0]??``:e.value})}}
                            >
                                ${l1(n).map(e=>E`<pk-option .value=${e}>${this.operatorLabel(n,e)}</pk-option>`)}
                            </pk-select>
                            ${this.renderValue(n,e)}
                            <pk-button
                                class="filter-remove"
                                variant="transparent"
                                size="sm"
                                aria-label=${this.text(`removeFilter`,{label:n.label})}
                                @click=${()=>this.remove(e.id)}
                                ><span class="icon" aria-hidden="true"
                                    >${F(C(w.xmark))}</span
                                ></pk-button
                            >
                        </div>`:O})}
                ${this.host.filters.length?E`<div class="filter-add">
                              <pk-select
                                  class="add-filter"
                                  aria-label=${this.text(`addFilter`)}
                                  .placeholder=${this.available.length?this.text(`addFilter`):this.text(`allFiltersAdded`)}
                                  .disabled=${!this.available.length}
                                  .value=${``}
                                  @change=${e=>{let t=e.currentTarget,n=t.value;t.value=``,this.pendingAdd=n}}
                                  @pk-after-hide=${e=>{if(e.target!==e.currentTarget||!this.pendingAdd)return;let t=this.pendingAdd;this.pendingAdd=void 0,this.add(t)}}
                                  >${this.available.map(e=>E`<pk-option .value=${e.id}>${e.label}</pk-option>`)}</pk-select
                              >
                          </div>`:O}
                <slot name="filters"></slot>
                ${this.error?E`<p class="filter-error" role="alert">${this.error}</p>`:O}
            </div>
            <div slot="footer" class="filter-footer" part="filter-footer">
                <pk-button
                    variant="transparent"
                    .disabled=${!this.rules.length&&!Object.keys(this.host.query.filters).length}
                    @click=${()=>this.clearDraft()}
                    >${this.text(`clear`)}</pk-button
                >
                <span class="filter-footer-spacer"></span>
                <pk-button @click=${()=>this.close()}
                    >${this.text(`cancelFilters`)}</pk-button
                >
                <pk-button
                    class="filter-apply"
                    variant="secondary"
                    @click=${()=>this.apply()}
                    >${this.text(`applyFilters`)}</pk-button
                >
            </div></pk-dialog
        >`}},S1=class{constructor(e,t,n){this.enabled=e,this.commit=t,this.cancelled=n}get active(){return!!this.session}start(e){if(!this.enabled()||this.session||e.button!==0||!e.isPrimary)return;let t=e.currentTarget,n=t.closest(`tr`),r=n?.parentElement;if(!n||!(r instanceof HTMLTableSectionElement))return;let i=r.getBoundingClientRect(),a=[...r.rows].map(e=>{let t=e.getBoundingClientRect();return{element:e,top:t.top-i.top,height:t.height}}),o=a.findIndex(e=>e.element===n);if(o<0||a.length<2)return;e.preventDefault(),t.focus({preventScroll:!0});let s=e=>{let t=this.session;t&&e.pointerId===t.pointerId&&(e.preventDefault(),t.pointerY=e.clientY,!t.moved&&Math.abs(e.clientY-t.startY)<4||(t.moved=!0,r.setAttribute(`data-row-dragging`,``),n.setAttribute(`data-dragging`,``),this.preview()))},c=e=>{let t=this.session;if(!t||e.pointerId!==t.pointerId)return;let n=e.type===`pointerup`&&t.moved&&this.enabled();this.cancel(!1),n&&this.commit(t.fromIndex,t.toIndex)},l=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.cancel())},u=()=>this.cancel(),d=t.ownerDocument,f=d.defaultView;t.addEventListener(`pointermove`,s),t.addEventListener(`pointerup`,c),t.addEventListener(`pointercancel`,u),t.addEventListener(`lostpointercapture`,u),d.addEventListener(`keydown`,l,!0),f.addEventListener(`blur`,u),f.addEventListener(`resize`,u),this.session={handle:t,body:r,width:i.width,rows:a,fromIndex:o,toIndex:o,pointerId:e.pointerId,startY:e.clientY,pointerY:e.clientY,grabOffset:e.clientY-n.getBoundingClientRect().top,moved:!1,scrollParents:this.scrollParents(r),cleanup:()=>{t.removeEventListener(`pointermove`,s),t.removeEventListener(`pointerup`,c),t.removeEventListener(`pointercancel`,u),t.removeEventListener(`lostpointercapture`,u),d.removeEventListener(`keydown`,l,!0),f.removeEventListener(`blur`,u),f.removeEventListener(`resize`,u)}},t.setPointerCapture(e.pointerId)}cancel(e=!0){let t=this.session;if(this.session=void 0,this.frame!==void 0&&cancelAnimationFrame(this.frame),this.frame=void 0,t){t.cleanup(),t.body.removeAttribute(`data-row-dragging`);for(let e of t.rows)e.element.style.removeProperty(`transform`),e.element.removeAttribute(`data-dragging`);t.handle.hasPointerCapture(t.pointerId)&&t.handle.releasePointerCapture(t.pointerId),e&&t.moved&&this.cancelled()}}checkGeometry(){let e=this.session;e&&(Math.abs(e.body.getBoundingClientRect().width-e.width)>.5||e.rows.some(e=>Math.abs(e.element.getBoundingClientRect().height-e.height)>.5))&&this.cancel()}preview(){let e=this.session;if(!e?.moved)return;if(!this.enabled()){this.cancel();return}let{rows:t,fromIndex:n,body:r}=e,i=t[n],a=t.at(-1),o=e.pointerY-e.grabOffset-r.getBoundingClientRect().top,s=Math.max(0,Math.min(o,a.top+a.height-i.height)),c=o+i.height/2;e.toIndex=t.filter((e,t)=>t!==n&&c>e.top+e.height/2).length;for(let[r,a]of t.entries()){let t=r===n?s-a.top:r>n&&r<=e.toIndex?-i.height:r<n&&r>=e.toIndex?i.height:0;a.element.style.transform=`translateY(${t}px)`}this.frame!==void 0&&cancelAnimationFrame(this.frame),this.frame=requestAnimationFrame(()=>{this.frame=void 0,this.session===e&&(this.autoScroll(e),this.preview())})}scrollParents(e){let t=[],n=e.ownerDocument,r=e;for(;r;){r instanceof HTMLElement&&/(auto|scroll)/.test(getComputedStyle(r).overflowY)&&r.scrollHeight>r.clientHeight&&t.push(r);let e=r.getRootNode();r=r.parentElement??(e instanceof ShadowRoot?e.host:null)}return n.scrollingElement instanceof HTMLElement&&!t.includes(n.scrollingElement)&&t.push(n.scrollingElement),t}autoScroll(e){let t=e.handle.ownerDocument.defaultView;for(let n of e.scrollParents){let r=n===n.ownerDocument.scrollingElement,i=n.getBoundingClientRect(),a=r?0:Math.max(0,i.top),o=r?t.innerHeight:Math.min(t.innerHeight,i.bottom),s=e.pointerY<a+32?-10:e.pointerY>o-32?10:0;if(s&&(s<0?n.scrollTop>0:n.scrollTop+n.clientHeight<n.scrollHeight)){n.scrollTop+=s;break}}}},J=class extends A{constructor(...e){super(...e),this.filterController=new x1(this),this.label=`Records`,this.rows=[],this.columns=[],this.filters=[],this.rowKey=`id`,this.query=h1(),this.view={hiddenColumns:[],columnOrder:[]},this.mode=`client`,this.pagination=`offset`,this.hasNext=!1,this.loading=!1,this.error=``,this.searchable=!0,this.showFilters=!1,this.columnControls=!0,this.hideToolbar=!1,this.hideFooter=!1,this.selectable=!1,this.manualOrder=!1,this.reorderDisabled=!1,this.selectedKeys=[],this.exportFormats=[],this.exporting=!1,this.defaultView={hiddenColumns:[],columnOrder:[]},this.defaultSort=[],this.searchDelay=250,this.size=`default`,this.layout=`embedded`,this.locale=``,this.timeZone=``,this.labels={},this.dragOffsets={},this.reorderAnnouncement=``,this.rowOrderAnnouncement=``,this.rowOrder=new S1(()=>this.canReorderRows,(e,t)=>this.reorderRows(e,t),()=>{this.rowOrderAnnouncement=this.text(`rowReorderCancelled`)}),this.tableScrollWidth=0,this.hasHorizontalOverflow=!1,this.sortLoading=!1,this.viewClosePending=!1,this.requests=new y1}static{this.styles=r1}connectedCallback(){if(super.connectedCallback(),this.id){let e=`pk-data-table-toolbar[for="${CSS.escape(this.id)}"]`;(this.getRootNode().querySelector?.(e)??this.ownerDocument.querySelector(e))?.connectTable?.(this)}this.hasUpdated&&this.observeLayout(),this.hasUpdated&&this.mode===`remote`&&this.dataSource&&this.refresh()}disconnectedCallback(){this.rowOrder.cancel(!1),this.cancelColumnDrag(),this.resizeObserver?.disconnect(),this.layoutFrame!==void 0&&cancelAnimationFrame(this.layoutFrame),this.layoutFrame=void 0,this.resizeObserver=void 0,this.pagingFocus=void 0,clearTimeout(this.searchTimer),this.requests.cancel(),super.disconnectedCallback()}willUpdate(e){this.rowOrder.active&&this.rowOrder.cancel(),this.drag&&(e.has(`columns`)||e.has(`view`))&&this.cancelColumnDrag(),(e.has(`query`)||e.has(`rows`)||e.has(`selectable`))&&(this.selectionAnchor=void 0,this.checkboxGesture=void 0),(this.manualOrder&&this.query.sort.length||!this.query.sort.length&&this.resolvedDefaultSort.length)&&(this.query={...this.query,sort:this.resolvedDefaultSort},this.mode===`remote`&&(this.loading=!0),this.emit(`pk-query-change`,{query:this.query}));let t=Number.isFinite(this.query.pageSize)?Math.max(1,Math.floor(this.query.pageSize)):25,n=this.pagination!==`none`&&Number.isFinite(this.query.pageIndex)?Math.max(0,Math.floor(this.query.pageIndex)):0;if((t!==this.query.pageSize||n!==this.query.pageIndex)&&(this.query={...this.query,pageSize:t,pageIndex:n}),e.has(`query`)){this.requests.cancel(),clearTimeout(this.searchTimer),this.searchDraft=void 0;let t=e.get(`query`);this.sortLoading=!this.manualOrder&&!this.error&&!!(t?.sort.length&&JSON.stringify(t.sort)!==JSON.stringify(this.query.sort)),t&&JSON.stringify([t.criteria,t.search,t.filters,t.filterOperators,t.sort])!==JSON.stringify([this.query.criteria,this.query.search,this.query.filters,this.query.filterOperators,this.query.sort])&&this.setSelection([])}if(e.has(`loading`)&&!this.loading&&(this.sortLoading=!1),(e.has(`dataSource`)||e.has(`mode`))&&(this.requests.cancel(),this.loaded=void 0),e.has(`mode`)&&this.mode===`client`&&(this.loading=!1,this.error=``),this.mode===`client`&&(e.has(`rows`)||e.has(`query`))){let e=v1(this.rows,this.columns,this.filters,this.query,this.locale||void 0,{paginate:this.pagination!==`none`}),t=Math.max(0,Math.ceil((e.total??0)/this.query.pageSize)-1);this.query.pageIndex>t&&(this.query={...this.query,pageIndex:t},this.emit(`pk-query-change`,{query:this.query}))}}attachToolbar(e){this.toolbarHost=e,this.requestUpdate()}detachToolbar(e){this.toolbarHost===e&&(e.mount&&ma(O,e.mount,{host:this}),this.toolbarHost=void 0,this.requestUpdate())}get toolbarRoot(){return this.toolbarHost?.renderRoot??this.renderRoot}updated(e){this.toolbarHost?.mount&&ma(this.renderToolbar(),this.toolbarHost.mount,{host:this}),this.resizeObserver||this.observeLayout(),this.measureLayout(),this.restorePagingFocus(),(e.has(`query`)||e.has(`dataSource`)||e.has(`mode`))&&this.mode===`remote`&&this.dataSource&&this.refresh()}observeLayout(){this.resizeObserver?.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.rowOrder.checkGeometry(),this.layoutFrame!==void 0&&cancelAnimationFrame(this.layoutFrame),this.layoutFrame=requestAnimationFrame(()=>{this.layoutFrame=void 0,this.measureLayout()})});for(let e of this.renderRoot.querySelectorAll(`.scroll, table, thead`))this.resizeObserver.observe(e)}measureLayout(){let e=this.renderRoot.querySelector(`.scroll`);if(!e)return;let t=this.renderRoot.querySelector(`thead`);e.style.setProperty(`--_pk-data-table-heading-height`,`${t?.offsetHeight??0}px`),this.tableScrollWidth=e.scrollWidth,this.hasHorizontalOverflow=e.scrollWidth>e.clientWidth+1;let n=this.renderRoot.querySelector(`.scrollbar`);n&&(n.scrollLeft=e.scrollLeft)}syncHorizontalScroll(e,t){let n=this.renderRoot.querySelector(t);n&&(n.scrollLeft=e.currentTarget.scrollLeft)}async restorePagingFocus(){if(!this.pagingFocus||this.loading)return;let e=this.pagingFocus,t=[...this.renderRoot.querySelectorAll(`.pager pk-button`)];if(await Promise.all(t.map(e=>e.updateComplete)),this.pagingFocus!==e||this.loading||!this.isConnected)return;this.pagingFocus=void 0;let{direction:n,button:r}=e,i=this.ownerDocument.activeElement;for(;i?.shadowRoot?.activeElement;)i=i.shadowRoot.activeElement;if(i&&i!==this.ownerDocument.body&&i!==r&&i!==r.shadowRoot?.activeElement)return;let a=t[+(n>0)];((a&&!a.disabled?a:t.find(e=>!e.disabled))??this.renderRoot.querySelector(`.scroll`))?.focus({preventScroll:!0})}text(e,t={}){return(this.labels[e]??h_(m1[e])).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??e))}emit(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}async refresh(){if(this.mode!==`remote`||!this.dataSource){this.emit(`pk-retry`);return}this.loading=!0,this.error=``;let e=this.manualOrder?{...this.query,sort:[]}:this.query;try{let t=await this.requests.load(this.dataSource,e);if(!t)return;if(!Array.isArray(t.rows))throw TypeError(`DataTable dataSource must return rows.`);this.loaded=t,this.loading=!1,this.emit(`pk-load`,{result:t,query:e})}catch(e){this.error=this.text(`error`),this.loading=!1,this.emit(`pk-load-error`,{error:e})}}get resolvedDefaultSort(){if(this.manualOrder)return[];if(this.defaultSort.length)return this.defaultSort.map(e=>({...e}));let e=this.columns.find(e=>e.sortable);return e?[{id:e.id,direction:`asc`}]:[]}setQuery(e){if(this.manualOrder&&`sort`in e){let{sort:t,...n}=e;if(e=n,!Object.keys(e).length)return}this.requests.cancel(),`sort`in e&&!e.sort?.length&&(e={...e,sort:this.resolvedDefaultSort});let t=`search`in e||`sort`in e||`filters`in e||`filterOperators`in e||`criteria`in e,n=t||`pageSize`in e;this.query={...this.query,...e,...n?{pageIndex:0,cursor:void 0}:{}},t&&(this.pagingFocus=void 0,this.setSelection([])),this.mode===`remote`&&(this.loading=!0),this.emit(`pk-query-change`,{query:this.query})}setSelection(e){e.length||(this.selectionAnchor=void 0),(this.selectedKeys.length!==0||e.length!==0)&&(this.selectedKeys=e,this.emit(`pk-selection-change`,{selectedKeys:e}))}canSelectRow(e){return this.selectable&&!this.loading&&!this.error&&this.isRowSelectable?.(e)!==!1}isRowControl(e){for(let t of e.composedPath()){if(t===e.currentTarget)break;if(t instanceof Element&&t.matches(`a, button, input, select, textarea, label, summary, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="checkbox"], [role="switch"], [tabindex], [data-table-interactive]`))return!0}return!1}isSelectionCommand(e){return!!(/Mac/.test(navigator.platform)?e.metaKey:e.ctrlKey)}isSelectionClick(e){return e.button===0&&(!(e.metaKey||e.ctrlKey)||this.isSelectionCommand(e))}selectPage(e){let t=this.result.rows.filter(e=>this.canSelectRow(e)).map(e=>this.key(e)),n=e?t[0]:this.selectionAnchor;this.setSelection(e?[...new Set([...this.selectedKeys,...t])]:this.selectedKeys.filter(e=>!t.includes(e))),this.selectionAnchor=n}selectRow(e,t){if(!this.canSelectRow(e))return;let n=this.key(e),r=this.result.rows.map(e=>this.key(e)),i=this.selectionAnchor===void 0?-1:r.indexOf(this.selectionAnchor),a=r.indexOf(n);if(t.shiftKey&&i!==-1&&a!==-1){let e=this.result.rows.slice(Math.min(i,a),Math.max(i,a)+1).filter(e=>this.canSelectRow(e)).map(e=>this.key(e)),t=this.selectedKeys.filter(e=>!r.includes(e));this.setSelection([...new Set([...t,...e])])}else this.isSelectionCommand(t)?(this.selectionAnchor=n,this.setSelection([n])):this.selectedKeys.includes(n)?(this.selectionAnchor===n&&(this.selectionAnchor=void 0),this.setSelection(this.selectedKeys.filter(e=>e!==n))):(this.selectionAnchor=n,this.setSelection([...this.selectedKeys,n]))}clickRow(e,t){this.isSelectionClick(e)&&this.canSelectRow(t)&&!this.isRowControl(e)&&(this.selectRow(t,e),e.currentTarget.querySelector(`pk-checkbox`)?.focus({preventScroll:!0}))}clickRowCheckbox(e,t){this.isSelectionClick(e)?(e.shiftKey||this.isSelectionCommand(e))&&!(e.composedPath()[0]instanceof HTMLInputElement)?(e.preventDefault(),this.checkboxGesture=void 0,this.selectRow(t,e),e.currentTarget.focus({preventScroll:!0})):this.checkboxGesture={key:this.key(t),shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey}:(e.preventDefault(),this.checkboxGesture=void 0)}changeRowCheckbox(e){let t=this.checkboxGesture?.key===this.key(e)?this.checkboxGesture:{};this.checkboxGesture=void 0,this.selectRow(e,t)}keyRow(e,t){if(!this.canSelectRow(t)||e.defaultPrevented)return;let n=e.currentTarget,r=n.querySelector(`pk-checkbox`);if(!e.composedPath().includes(r)&&e.target!==n)return;let i=this.isSelectionCommand(e),a=this.result.rows.filter(e=>this.canSelectRow(e));if(i&&e.key.toLowerCase()===`a`){e.preventDefault(),this.selectPage(!0);return}if(e.key===`Enter`||e.key===` `){e.preventDefault(),!i&&!e.shiftKey&&this.selectRow(t,{});return}if(![`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;e.preventDefault();let o=a.findIndex(e=>this.key(e)===this.key(t)),s=e.key===`Home`||i&&e.key===`ArrowUp`,c=e.key===`End`||i&&e.key===`ArrowDown`,l=a[s?0:c?a.length-1:Math.max(0,Math.min(a.length-1,o+(e.key===`ArrowUp`?-1:1)))];if(!l)return;let u=this.result.rows.findIndex(e=>this.key(e)===this.key(l)),d=this.renderRoot.querySelectorAll(`tbody tr`)[u];if(d){let e=this.layout===`index`?this.renderRoot.querySelector(`.footer-shell`)?.offsetHeight??0:0,t=this.renderRoot.querySelector(`.header-shell`),n=this.layout===`index`?t?t.offsetHeight+(Number.parseFloat(getComputedStyle(t).top)||0)+2:(Number.parseFloat(getComputedStyle(this).getPropertyValue(`--pk-data-table-header-offset`))||0)+2:0;d.style.scrollMarginBlockStart=`${n}px`,d.style.scrollMarginBlockEnd=`${e}px`}d?.querySelector(`pk-checkbox`)?.focus({preventScroll:!0}),d?.scrollIntoView({block:`nearest`,inline:`nearest`})}accessibleRowLabel(e){return(typeof this.rowLabel==`function`?this.rowLabel(e):this.rowLabel?q(e[this.rowLabel]):``)||String(this.key(e))}key(e){let t=typeof this.rowKey==`function`?this.rowKey(e):e[this.rowKey];if(typeof t!=`string`&&typeof t!=`number`)throw TypeError(`DataTable rows require a stable string or number rowKey.`);return t}get result(){return this.mode===`client`?v1(this.rows,this.columns,this.filters,this.manualOrder?{...this.query,sort:[]}:this.query,this.locale||void 0,{paginate:this.pagination!==`none`}):this.dataSource?this.loaded??{rows:[]}:{rows:this.rows,total:this.total,hasNext:this.hasNext,nextCursor:this.nextCursor,previousCursor:this.previousCursor}}get rowOrderFiltered(){return!!(this.query.search.trim()||this.searchDraft?.trim()||Object.keys(this.query.filters).length||Object.keys(this.query.criteria??{}).length)}get canReorderRows(){let e=this.mode===`client`?this.pagination===`none`?this.rows.length:Math.min(this.query.pageSize,this.rows.length-this.query.pageIndex*this.query.pageSize):this.dataSource?this.loaded?.rows.length??0:this.rows.length;return this.manualOrder&&!this.reorderDisabled&&!this.loading&&!this.error&&!this.rowOrderFiltered&&e>1}reorderRows(e,t){if(!this.canReorderRows||e===t)return;let n=[...this.result.rows];if(e<0||t<0||e>=n.length||t>=n.length)return;let r=n.map(e=>this.key(e)),[i]=n.splice(e,1);n.splice(t,0,i);let a=[...this.mode===`remote`&&this.dataSource?this.loaded.rows:this.rows],o;if(this.mode===`client`){let e=new Set(r),t=0;o=this.rows.map(r=>e.has(this.key(r))?n[t++]:r),this.rows=o}else this.dataSource?(o=n,this.loaded={...this.loaded,rows:o}):(o=n,this.rows=o);this.selectionAnchor=void 0,this.rowOrderAnnouncement=this.text(`rowReordered`,{label:this.accessibleRowLabel(i),position:t+1,count:n.length});let s={rowKey:this.key(i),fromIndex:e,toIndex:t,orderedKeys:n.map(e=>this.key(e)),previousKeys:r,rows:[...o],previousRows:a,query:structuredClone(this.query)},c=this.renderRoot.querySelectorAll(`.row-handle`)[e],l=this.renderRoot instanceof ShadowRoot&&this.renderRoot.activeElement===c;this.emit(`pk-row-reorder`,s),(async()=>{if(await this.updateComplete,!l||!this.isConnected||!c?.isConnected||this.loading||this.error||!this.manualOrder)return;let e=this.ownerDocument.activeElement;if(e!==this&&e!==this.ownerDocument.body)return;let t=this.renderRoot.activeElement;t&&t!==c||(c.focus({preventScroll:!0}),c.scrollIntoView({block:`nearest`,inline:`nearest`}))})()}keyRowOrder(e,t){if(e.altKey||e.ctrlKey||e.metaKey||![`Home`,`End`,`ArrowUp`,`ArrowDown`].includes(e.key)||(e.preventDefault(),e.stopPropagation(),this.rowOrder.active||!this.canReorderRows))return;let n=this.result.rows,r=n.findIndex(e=>this.key(e)===this.key(t)),i=e.key===`Home`?0:e.key===`End`?n.length-1:e.key===`ArrowUp`?Math.max(0,r-1):e.key===`ArrowDown`?Math.min(n.length-1,r+1):void 0;i!==void 0&&this.reorderRows(r,i)}get orderedColumns(){let e=this.view.columnOrder.map(e=>this.columns.find(t=>t.id===e)).filter(e=>!!e);return[...new Set([...e,...this.columns])]}setView(e){this.view=e,this.emit(`pk-view-change`,{view:e})}toggleColumn(e){let t=new Set(this.view.hiddenColumns);!t.has(e)&&this.columns.filter(e=>e.hideable===!1||!t.has(e.id)).length<=1||(t.has(e)?t.delete(e):t.add(e),this.setView({...this.view,hiddenColumns:[...t]}))}moveColumn(e,t){let n=this.orderedColumns.map(e=>e.id),r=n.indexOf(e);r+t<0||r+t>=n.length||(n.splice(r,1),n.splice(r+t,0,e),this.reorderAnnouncement=this.text(`reordered`,{label:this.columns.find(t=>t.id===e)?.label??e,position:r+t+1,count:n.length}),this.setView({...this.view,columnOrder:n}))}icon(e,t){return E`<span
            class="icon"
            slot=${t??O}
            aria-hidden="true"
            >${F(C(e))}</span
        >`}directionIcon(e){return E`<svg
            class="direction-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <path
                d=${e===`asc`?`M5 20V4m-3 3 3-3 3 3`:`M5 4v16m-3-3 3 3 3-3`}
            />
            <path d="M12 5h9M12 10h6M12 15h3M12 20h1" />
        </svg>`}startColumnDrag(e,t){if(e.button!==0)return;let n=this.toolbarRoot.querySelector(`.column-list`);if(!n)return;e.preventDefault();let r=e.currentTarget;r.focus();let i=n.getBoundingClientRect(),a=[...n.querySelectorAll(`.column-option`)].map(e=>{let t=e.getBoundingClientRect();return{id:e.dataset.column,top:t.top-i.top+n.scrollTop,height:t.height}});this.drag={id:t,startY:e.clientY,pointerY:e.clientY,startScroll:n.scrollTop,moved:!1,targetIndex:a.findIndex(e=>e.id===t),pointerId:e.pointerId,handle:r,list:n,rows:a},r.setPointerCapture(e.pointerId)}dragColumn(e){this.drag&&e.pointerId===this.drag.pointerId&&(this.drag.pointerY=e.clientY,Math.abs(e.clientY-this.drag.startY)<4&&!this.drag.moved||(this.drag.moved=!0,this.previewColumnDrag()))}previewColumnDrag(){let e=this.drag;if(!e?.moved)return;let{list:t,rows:n}=e,r=t.getBoundingClientRect(),i=n.findIndex(t=>t.id===e.id),a=n[i],o=a.top+e.pointerY-e.startY+t.scrollTop-e.startScroll,s=Math.max(Math.max(n[0].top,t.scrollTop),Math.min(o,n.at(-1).top+n.at(-1).height-a.height,t.scrollTop+t.clientHeight-a.height)),c=s+a.height/2;e.targetIndex=n.reduce((e,t,r)=>Math.abs(c-t.top-t.height/2)<Math.abs(c-n[e].top-n[e].height/2)?r:e,0),this.dragOffsets=Object.fromEntries(n.map((t,n)=>[t.id,n===i?s-a.top:n>i&&n<=e.targetIndex?-a.height:n<i&&n>=e.targetIndex?a.height:0]));let l=e.pointerY<r.top+24?-8:e.pointerY>r.bottom-24?8:0;this.dragFrame!==void 0&&cancelAnimationFrame(this.dragFrame),this.dragFrame=void 0,l&&(l<0?t.scrollTop>0:t.scrollTop+t.clientHeight<t.scrollHeight)&&(this.dragFrame=requestAnimationFrame(()=>{this.dragFrame=void 0,t.scrollTop+=l,this.previewColumnDrag()}))}cancelColumnDrag(){let e=this.drag;this.drag=void 0,this.dragFrame!==void 0&&cancelAnimationFrame(this.dragFrame),this.dragFrame=void 0,this.dragOffsets={},e?.handle.hasPointerCapture(e.pointerId)&&e.handle.releasePointerCapture(e.pointerId)}endColumnDrag(e,t){let n=this.drag;n&&e.pointerId===n.pointerId&&(this.cancelColumnDrag(),t&&n.moved&&this.moveColumn(n.id,n.targetIndex-n.rows.findIndex(e=>e.id===n.id)))}finishViewChildren(e){let t=e.currentTarget.closest(`pk-popover`);if(!t||e.target!==t)return;if(this.drag&&e.detail.source===`escape`){e.preventDefault(),this.cancelColumnDrag();return}this.cancelColumnDrag();let n=t.querySelector(`pk-select`);n?.open&&(e.preventDefault(),this.viewClosePending||(this.viewClosePending=!0,n.addEventListener(`pk-after-hide`,()=>{this.viewClosePending=!1,t.closePopover(e.detail.source)},{once:!0}),n.hide()))}renderView(){let e=this.query.sort[0],t=this.manualOrder?[]:this.columns.filter(e=>e.sortable),n=this.columns.filter(e=>e.hideable===!1||!this.view.hiddenColumns.includes(e.id)).length;return E`<pk-popover
            class="view-popover"
            .label=${this.text(`view`)}
            @pk-hide=${this.finishViewChildren}
            placement="bottom-end"
            flush
        >
            <pk-button slot="trigger" with-caret
                >${this.icon(w.slidersOutline,`start`)}${this.text(`view`)}</pk-button
            >
            <div class="view-grid">
                ${t.length?E`<div class="view-label">
                                  ${this.text(`sortBy`)}
                              </div>
                              <div
                                  class="view-sort"
                                  role="group"
                                  aria-label=${this.text(`sortBy`)}
                              >
                                  <pk-select
                                      aria-label=${this.text(`sortBy`)}
                                      .value=${e?.id??``}
                                      @pk-change=${t=>{let n=t.detail.value;n&&this.setQuery({sort:[{id:n,direction:e?.direction??`asc`}]})}}
                                      >${t.map(e=>E`<pk-option value=${e.id}>${e.label}</pk-option>`)}</pk-select
                                  >
                                  <pk-button-group
                                      .label=${this.text(`sortDirection`)}
                                      >${[`asc`,`desc`].map(t=>E`<pk-button .disabled=${!e} variant=${e?.direction===t?`secondary`:`default`} aria-label=${this.text(t===`asc`?`ascending`:`descending`)} aria-pressed=${e?.direction===t?`true`:`false`} @click=${()=>e&&this.setQuery({sort:[{id:e.id,direction:t}]})}>${this.directionIcon(t)}</pk-button>`)}</pk-button-group
                                  >
                              </div>`:O}
                <div class="view-label columns-label">
                    ${this.text(`columns`)}
                </div>
                <div
                    class="column-list"
                    role="group"
                    aria-label=${this.text(`columns`)}
                    ?data-reordering=${this.drag?.moved}
                >
                    <span id="reorder-help" class="sr-only"
                        >${this.text(`reorderHelp`)}</span
                    >
                    ${a1(this.orderedColumns,e=>e.id,e=>E`<div
                                class="column-option"
                                data-column=${e.id}
                                ?data-dragging=${this.drag?.moved&&this.drag.id===e.id}
                                style=${c1({transform:this.drag?.moved?`translateY(${this.dragOffsets[e.id]??0}px)`:void 0})}
                            >
                                <button
                                    class="column-handle"
                                    type="button"
                                    aria-label=${this.text(`reorder`,{label:e.label})}
                                    aria-describedby="reorder-help"
                                    @pointerdown=${t=>this.startColumnDrag(t,e.id)}
                                    @pointermove=${e=>this.dragColumn(e)}
                                    @pointerup=${e=>this.endColumnDrag(e,!0)}
                                    @pointercancel=${e=>this.endColumnDrag(e,!1)}
                                    @lostpointercapture=${e=>this.endColumnDrag(e,!1)}
                                    @keydown=${t=>{this.drag&&t.key===`Escape`?(t.preventDefault(),t.stopPropagation(),this.cancelColumnDrag()):this.drag||(t.key===`ArrowUp`||t.key===`ArrowDown`)&&(t.preventDefault(),this.moveColumn(e.id,t.key===`ArrowUp`?-1:1))}}
                                >
                                    ${this.icon(w.gripMove)}
                                </button>
                                <pk-checkbox
                                    .checked=${e.hideable===!1||!this.view.hiddenColumns.includes(e.id)}
                                    .disabled=${e.hideable===!1||!this.view.hiddenColumns.includes(e.id)&&n<=1}
                                    @change=${()=>this.toggleColumn(e.id)}
                                    >${e.label}</pk-checkbox
                                >
                            </div>`)}
                </div>
            </div>
            <div class="view-footer">
                <pk-button
                    variant="transparent"
                    @click=${()=>{this.setView(structuredClone(this.defaultView)),this.setQuery({sort:structuredClone(this.defaultSort)})}}
                    >${this.text(`defaults`)}</pk-button
                ><pk-button
                    @click=${e=>e.currentTarget.closest(`pk-popover`)?.closePopover(`close-button`)}
                    >${this.text(`close`)}</pk-button
                >
            </div>
            <span role="status" class="sr-only"
                >${this.reorderAnnouncement}</span
            >
        </pk-popover>`}renderExport(){return this.exportFormats.length?E`<pk-dropdown-menu
            placement="top-end"
            @pk-select=${e=>{if(this.loading||this.exporting||!this.exportFormats.some(t=>t.value===e.detail.value&&!t.disabled))return;let t={format:e.detail.value,query:structuredClone(this.query),view:structuredClone(this.view),columnIds:this.orderedColumns.filter(e=>e.hideable===!1||!this.view.hiddenColumns.includes(e.id)).map(e=>e.id),selectedKeys:[...this.selectedKeys]};this.emit(`pk-export`,t)}}
            ><pk-button
                slot="trigger"
                with-caret
                size="sm"
                .disabled=${this.loading||this.exporting}
                .loading=${this.exporting}
                aria-label=${this.text(this.exporting?`exporting`:`export`)}
                >${this.text(this.exporting?`exporting`:`export`)}</pk-button
            >${this.exportFormats.map(e=>E`<pk-dropdown-item value=${e.value} .disabled=${!!e.disabled}>${e.label}</pk-dropdown-item>`)}</pk-dropdown-menu
        >`:O}sortColumn(e){if(this.manualOrder)return;let t=this.query.sort[0];this.setQuery({sort:[{id:e,direction:t?.id===e&&t.direction===`asc`?`desc`:`asc`}]})}inputSearch(e){if(e.target!==e.currentTarget)return;let t=e.currentTarget.value;this.searchDraft=t,clearTimeout(this.searchTimer),t?this.searchTimer=setTimeout(()=>this.setQuery({search:t}),this.searchDelay):this.query.search&&this.setQuery({search:``})}renderToolbar(){return this.hideToolbar?O:E`<div class="toolbar" part="toolbar">
            <slot name="toolbar-start"></slot>
            ${this.searchable?E`<pk-input class="search" type="search" with-clear .clearLabel=${this.text(`clearSearch`)} .label=${this.text(`search`)} placeholder=${this.text(`search`)} .value=${this.searchDraft??this.query.search} @input=${this.inputSearch}>${this.icon(w.magnifyingGlass,`start`)}${this.filterController.renderTrigger(`end`)}</pk-input>`:O}
            <div class="toolbar-end">
                ${this.searchable?O:this.filterController.renderTrigger()}
                <slot name="toolbar-controls"></slot>
                ${this.columnControls?this.renderView():O}
                <slot name="toolbar-end"></slot>
            </div>
        </div>`}renderCell(e,t){let n=_1(e,t),r=this.key(e),i={row:e,column:t,value:n,rowKey:r};if(t.renderCell)return t.renderCell(i);if(t.type===`custom`)return E`<slot name=${g1(r,t.id)}
                >${q(n)}</slot
            >`;if(n==null||n===``)return`—`;if(t.type===`handle`){let e=q(n);return E`<span class="cell-handle" part="handle">
                <code>${e}</code><pk-copy-button
                    .value=${e}
                    .ariaLabel=${this.text(`copyHandle`,{label:e})}
                    .copiedLabel=${this.text(`copiedHandle`,{label:e})}
                    >${this.icon(w.clipboard,`icon`)}</pk-copy-button>
            </span>`}if(t.type===`number`&&Number.isFinite(Number(n)))return new Intl.NumberFormat(this.locale||void 0,t.numberOptions).format(Number(n));if(t.type===`date`){if(this.locale||this.timeZone||t.dateOptions){let e=n instanceof Date?n:new Date(q(n));if(!Number.isFinite(e.getTime()))return`—`;let r=this.timeZone?{timeZone:this.timeZone}:{};return E`<time
                    datetime=${e.toISOString()}
                    title=${new Intl.DateTimeFormat(this.locale||void 0,{...r,dateStyle:`short`,timeStyle:`short`}).format(e)}
                    >${new Intl.DateTimeFormat(this.locale||void 0,{...r,...t.dateOptions}).format(e)}</time
                >`}let e=n1(n,t.dateStyle??`list`);return e?E`<time
                datetime=${e.datetime}
                title=${ll(t.dateStyle===`full`?void 0:e.title)}
                >${e.text}</time
            >`:`—`}if(t.type===`status`)return E`<pk-status-label
                .status=${t.status?.(e)??q(n)}
                >${q(n)}</pk-status-label
            >`;if(t.type===`link`){let r=t.href?.(e)??q(n);try{if(![`http:`,`https:`,`mailto:`,`tel:`].includes(new URL(r,document.baseURI).protocol))return q(n)}catch{return q(n)}return E`<a
                href=${r}
                class=${t.wrap===!0?O:`cell-link`}
                title=${q(n)}
                >${q(n)}</a
            >`}return q(n)}actionLabel(e){return e.label??(e.preset?this.text(`${e.preset}Action`):e.id)}activateAction(e,t){e.disabled||this.loading||this.error||this.emit(`pk-row-action`,{action:e.id,row:t,rowKey:this.key(t)})}renderRowActions(e,t){if(!t.length)return O;let n=e=>(e.display??(e.preset?`inline`:`menu`))===`inline`,r=t.filter(e=>!n(e));return E`<div class="row-actions" part="row-actions">
            ${t.filter(n).map(t=>{let n=this.text(`rowAction`,{label:this.actionLabel(t),id:this.accessibleRowLabel(e)});return E`<pk-button
                    class="row-action"
                    data-preset=${t.preset??O}
                    size="sm"
                    variant="none"
                    aria-label=${n}
                    .disabled=${!!t.disabled}
                    @click=${()=>this.activateAction(t,e)}
                    >${t.preset?this.actionIcon(t):E`${this.actionIcon(t)}${this.actionLabel(t)}`}</pk-button>`})}
            ${r.length?E`<pk-dropdown-menu placement="bottom-end"
                @pk-select=${t=>{t.stopPropagation();let n=r.find(e=>e.id===t.detail.value);n&&this.activateAction(n,e)}}>
                <pk-button slot="trigger" size="sm" variant="none"
                    aria-label=${this.text(`actions`,{id:this.accessibleRowLabel(e)})}
                    >${this.icon(w.ellipsis,`start`)}</pk-button>
                ${r.map(e=>E`<pk-dropdown-item
                    value=${e.id}
                    .disabled=${!!e.disabled}
                    >${e.icon?this.actionIcon(e):O}${this.actionLabel(e)}</pk-dropdown-item>`)}
            </pk-dropdown-menu>`:O}
        </div>`}actionIcon(e){let t=e.icon?(0,w.getIcon)(e.icon):e.preset?{edit:w.pen,move:w.gripMove,delete:w.xmark}[e.preset]:void 0;return t?this.icon(t,`start`):O}page(e,t){let n=this.renderRoot.querySelectorAll(`.pager pk-button`)[+(e>0)];n&&(this.pagingFocus={direction:e,button:n}),this.setQuery({pageIndex:Math.max(0,this.query.pageIndex+e),cursor:this.pagination===`cursor`?e>0?t.nextCursor:t.previousCursor:void 0})}render(){let e=this.result,t=this.orderedColumns.filter(e=>e.hideable===!1||!this.view.hiddenColumns.includes(e.id)),n=e.rows.filter(e=>this.isRowSelectable?.(e)!==!1).map(e=>this.key(e)),r=new Set(this.selectable?this.selectedKeys:[]),i=n.length>0&&n.every(e=>r.has(e)),a=e.rows.length?this.query.pageIndex*this.query.pageSize+1:0,o=e.rows.length?a+e.rows.length-1:0,s=this.pagination===`cursor`?!!e.nextCursor:e.total==null?!!e.hasNext:o<e.total,c=this.pagination===`cursor`?this.query.pageIndex>0&&e.previousCursor!==void 0:this.query.pageIndex>0,l=this.loading||!!this.error,u=this.loading&&this.sortLoading,d=this.loading&&!u,f=!!this.error&&!this.loading,p=f?[]:e.rows,m=this.layout===`index`&&!this.hideFooter&&this.hasHorizontalOverflow,h=this.pagination!==`none`,g=e.total??e.rows.length,_=h?this.text(e.total==null?`unknownRange`:`range`,{start:a,end:o,total:e.total??0}):this.text(g===1?`totalOne`:`total`,{total:g}),v=f?E`<pk-state-panel variant="error" .heading=${this.error}><pk-button slot="actions" @click=${()=>this.refresh()}>${this.text(`retry`)}</pk-button></pk-state-panel>`:O;return E`
            ${this.toolbarHost?O:E`<div class="header-shell" part="header-shell">
                ${this.renderToolbar()}
            </div>`}
            ${this.filterController.renderDialog()}
            ${this.manualOrder?E`
                <span id="row-order-help" class="sr-only">${this.text(`reorderRowHelp`)}</span>
                ${this.rowOrderFiltered?E`<p class="row-order-hint">${this.text(`reorderRowsFiltered`)}</p>`:O}
                <span role="status" class="sr-only">${this.rowOrderAnnouncement}</span>
            `:O}
            <div role="status" aria-live="polite" class="sr-only">
                ${this.loading?this.text(e.rows.length?`updating`:`loading`):f?this.error:r.size?`${_}. ${this.text(`selected`,{count:r.size})}`:_}
            </div>
            <div class="table-frame">
                <div
                    class="scroll"
                    part="scroll"
                    ?data-proxy=${m}
                    @scroll=${e=>this.syncHorizontalScroll(e,`.scrollbar`)}
                    role="region"
                    aria-label=${this.label}
                    tabindex="0"
                    aria-busy=${this.loading?`true`:`false`}
                >
                    <table part="table">
                        <caption class="sr-only">
                            ${this.label}
                        </caption>
                        <thead>
                            <tr>
                                ${this.selectable?E`<th class="small"><pk-checkbox aria-label=${this.text(`selectPage`)} .checked=${i} .indeterminate=${!i&&n.some(e=>r.has(e))} .disabled=${l||n.length===0} @change=${()=>this.selectPage(!i)}></pk-checkbox></th>`:O}
                                ${t.map(e=>{let t=!this.manualOrder&&this.query.sort.find(t=>t.id===e.id);return E`<th
                                        scope="col"
                                        style=${c1({width:e.width})}
                                        class=${e.align??(e.type===`number`?`end`:``)}
                                        ?data-sorted=${!!t}
                                        ?data-sortable=${!(!e.sortable||this.manualOrder)}
                                        aria-sort=${t?t.direction===`asc`?`ascending`:`descending`:O}
                                    >
                                        ${e.sortable&&!this.manualOrder?E`<button class="sort" aria-label=${this.text(`sort`,{label:e.label})} @click=${()=>this.sortColumn(e.id)}>${e.label}${t?u?E`<pk-spinner class="sort-spinner" size="xs" aria-hidden="true"></pk-spinner>`:this.icon(t.direction===`asc`?w.chevronUp:w.chevronDown):O}</button>`:e.label}
                                    </th>`})}
                                ${this.rowActions?E`<th class="small"><span class="sr-only">${this.text(`actions`,{id:``})}</span></th>`:O}
                                ${this.manualOrder?E`<th class="small" scope="col"><span class="sr-only">${this.text(`rowOrder`)}</span></th>`:O}
                            </tr>
                        </thead>
                        <tbody class=${l&&!u?`busy`:``} ?inert=${l} ?data-loading=${d}>
                            ${a1(p,e=>this.key(e),e=>{let n=this.rowActions?.(e)??[];return E`<tr
                                        ?data-selected=${this.selectable&&r.has(this.key(e))}
                                        ?data-selectable=${this.canSelectRow(e)}
                                        @click=${t=>this.clickRow(t,e)}
                                        @keydown=${t=>this.keyRow(t,e)}
                                        @mousedown=${t=>{t.button===0&&this.canSelectRow(e)&&(t.shiftKey||t.metaKey||t.ctrlKey)&&!this.isRowControl(t)&&t.preventDefault()}}
                                    >
                                        ${this.selectable?E`<td class="small">
                                                      <pk-checkbox
                                                          aria-label=${this.text(`selectRow`,{id:this.accessibleRowLabel(e)})}
                                                          .checked=${xl(r.has(this.key(e)))}
                                                          .disabled=${l||this.isRowSelectable?.(e)===!1}
                                                          @mousedown=${e=>{e.shiftKey&&(e.preventDefault(),e.currentTarget.focus({preventScroll:!0}))}}
                                                          @click=${t=>this.clickRowCheckbox(t,e)}
                                                          @change=${()=>this.changeRowCheckbox(e)}
                                                      ></pk-checkbox>
                                                  </td>`:O}
                                        ${t.map(t=>E`<td part="cell" class=${`${t.align??(t.type===`number`?`end`:``)} ${t.wrap??![`number`,`date`,`status`,`handle`].includes(t.type??`text`)?``:`nowrap`}`}>${this.renderCell(e,t)}</td>`)}
                                        ${this.rowActions?E`<td class="small">
                                                      ${this.renderRowActions(e,n)}
                                                  </td>`:O}
                                        ${this.manualOrder?E`<td class="small">
                                            <button class="row-handle" part="row-handle" type="button"
                                                aria-label=${this.text(`reorderRow`,{label:this.accessibleRowLabel(e)})}
                                                aria-describedby="row-order-help"
                                                aria-disabled=${this.canReorderRows?`false`:`true`}
                                                @pointerdown=${e=>this.rowOrder.start(e)}
                                                @keydown=${t=>this.keyRowOrder(t,e)}
                                                >${this.icon(w.gripMove)}</button>
                                        </td>`:O}
                                    </tr>`})}
                        </tbody>
                    </table>
                    ${d?E`
                        ${e.rows.length?O:E`<div class="loading-space" aria-hidden="true"></div>`}
                        <div class="loading-indicator" aria-hidden="true"><pk-spinner></pk-spinner></div>
                    `:O}
                    ${!e.rows.length&&!d&&!f?E`<slot name="empty"><pk-state-panel .heading=${this.text(this.query.search||Object.keys(this.query.filters).length?`noResults`:`empty`)}></pk-state-panel></slot>`:O}
                </div>
                ${v}
                ${this.hideFooter?O:E`<div class="footer-shell" part="footer-shell">
                              ${m?E`<div class="scrollbar" part="scrollbar" role="region" aria-label=${this.text(`scrollColumns`,{label:this.label})} tabindex="0" @scroll=${e=>this.syncHorizontalScroll(e,`.scroll`)}><div style=${c1({width:`${this.tableScrollWidth}px`})}></div></div>`:O}
                              <div class="footer" part="footer">
                                  ${h?E`<nav
                                      class="pager"
                                      aria-label=${this.text(`pagination`,{label:this.label})}
                                  >
                                      <pk-button
                                          size="sm"
                                          variant="outline"
                                          aria-label=${this.text(`previous`)}
                                          .disabled=${!c||this.loading}
                                          @click=${()=>this.page(-1,e)}
                                          >${this.icon(w.chevronLeft)}</pk-button
                                      >
                                      <pk-button
                                          size="sm"
                                          variant="outline"
                                          aria-label=${this.text(`next`)}
                                          .disabled=${!s||this.loading}
                                          @click=${()=>this.page(1,e)}
                                          >${this.icon(w.chevronRight)}</pk-button
                                      >
                                      ${f?O:E`<span>${_}</span>`}
                                  </nav>`:f?O:E`<span class="total">${_}</span>`}
                                  ${this.selectable?E`<div
                                                class="selection"
                                                part="selection"
                                                ?data-empty=${r.size===0}
                                                ?inert=${l||r.size===0}
                                                aria-hidden=${r.size===0?`true`:O}
                                            >
                                                <span class="selection-count"
                                                    >${this.text(`selected`,{count:r.size})}</span
                                                >
                                                <slot
                                                    name="selection-actions"
                                                ></slot>
                                            </div>`:O}
                                  <slot name="footer"></slot>
                                  <div class="footer-actions">
                                      ${this.renderExport()}
                                  </div>
                              </div>
                          </div>`}
            </div>
        `}};j([M()],J.prototype,`label`,void 0),j([M({attribute:!1})],J.prototype,`rows`,void 0),j([M({attribute:!1})],J.prototype,`columns`,void 0),j([M({attribute:!1})],J.prototype,`filters`,void 0),j([M({attribute:!1})],J.prototype,`rowKey`,void 0),j([M({attribute:!1})],J.prototype,`query`,void 0),j([M({attribute:!1})],J.prototype,`view`,void 0),j([M()],J.prototype,`mode`,void 0),j([M()],J.prototype,`pagination`,void 0),j([M({attribute:!1})],J.prototype,`dataSource`,void 0),j([M({type:Number})],J.prototype,`total`,void 0),j([M({type:Boolean,attribute:`has-next`})],J.prototype,`hasNext`,void 0),j([M({attribute:`next-cursor`})],J.prototype,`nextCursor`,void 0),j([M({attribute:`previous-cursor`})],J.prototype,`previousCursor`,void 0),j([M({type:Boolean})],J.prototype,`loading`,void 0),j([M()],J.prototype,`error`,void 0),j([M({type:Boolean})],J.prototype,`searchable`,void 0),j([M({type:Boolean,attribute:`show-filters`})],J.prototype,`showFilters`,void 0),j([M({type:Boolean,attribute:`column-controls`})],J.prototype,`columnControls`,void 0),j([M({type:Boolean,attribute:`hide-toolbar`})],J.prototype,`hideToolbar`,void 0),j([M({type:Boolean,attribute:`hide-footer`})],J.prototype,`hideFooter`,void 0),j([M({type:Boolean})],J.prototype,`selectable`,void 0),j([M({type:Boolean,attribute:`manual-order`})],J.prototype,`manualOrder`,void 0),j([M({type:Boolean,attribute:`reorder-disabled`})],J.prototype,`reorderDisabled`,void 0),j([M({attribute:!1})],J.prototype,`selectedKeys`,void 0),j([M({attribute:!1})],J.prototype,`isRowSelectable`,void 0),j([M({attribute:!1})],J.prototype,`rowActions`,void 0),j([M({attribute:!1})],J.prototype,`exportFormats`,void 0),j([M({type:Boolean})],J.prototype,`exporting`,void 0),j([M({attribute:!1})],J.prototype,`defaultView`,void 0),j([M({attribute:!1})],J.prototype,`defaultSort`,void 0),j([M({type:Number,attribute:`search-delay`})],J.prototype,`searchDelay`,void 0),j([M({reflect:!0})],J.prototype,`size`,void 0),j([M({reflect:!0})],J.prototype,`layout`,void 0),j([M({attribute:!1})],J.prototype,`rowLabel`,void 0),j([M()],J.prototype,`locale`,void 0),j([M({attribute:`time-zone`})],J.prototype,`timeZone`,void 0),j([M({attribute:!1})],J.prototype,`labels`,void 0),j([N()],J.prototype,`loaded`,void 0),j([N()],J.prototype,`searchDraft`,void 0),j([N()],J.prototype,`dragOffsets`,void 0),j([N()],J.prototype,`reorderAnnouncement`,void 0),j([N()],J.prototype,`rowOrderAnnouncement`,void 0),j([N()],J.prototype,`tableScrollWidth`,void 0),j([N()],J.prototype,`hasHorizontalOverflow`,void 0),J=j([k(`pk-data-table`)],J);var C1=class extends A{constructor(...e){super(...e),this.htmlFor=``}static{this.styles=[r1,T`
            :host {
                display: block;
                min-width: 0;
            }

            .toolbar {
                margin-bottom: 0;
            }
        `]}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.connectTable()}disconnectedCallback(){this.table?.detachToolbar(this),this.table=void 0,super.disconnectedCallback()}firstUpdated(){this.connectTable()}updated(e){e.has(`htmlFor`)&&e.get(`htmlFor`)!==void 0&&(this.table?.detachToolbar(this),this.table=void 0,this.connectTable())}connectTable(e){let t=e??this.findTable();t&&this.hasUpdated&&(this.table&&this.table!==t&&this.table.detachToolbar(this),this.table=t,t.attachToolbar(this))}findTable(){if(!this.htmlFor)return null;let e=this.getRootNode().getElementById?.(this.htmlFor)??this.ownerDocument.getElementById(this.htmlFor);return e?.localName===`pk-data-table`?e:null}render(){return E`<div class="mount"></div>`}};j([M({attribute:`for`})],C1.prototype,`htmlFor`,void 0),j([P(`.mount`)],C1.prototype,`mount`,void 0),C1=j([k(`pk-data-table-toolbar`)],C1);var w1=T`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .textarea {
            display: block;
            width: 100%;
            min-height: 5rem;
            margin: 0;
            padding: 7px 10px;
            border: var(--pk-input-border);
            border-radius: var(--pk-textarea-border-radius, var(--pk-radius-md));
            background: var(--pk-input-bg);
            background-clip: padding-box;
            /* Craft CP body / field value text. */
            color: var(--pk-color-gray-700);
            font: inherit;
            line-height: 1.4;
            resize: vertical;
            appearance: none;
            box-sizing: border-box;
            outline: none;
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        .textarea::placeholder {
            color: var(--pk-input-placeholder-color, var(--pk-color-gray-400));
        }

        /* Craft: focus is box-shadow only — do not also flip border-color (double ring). */
        :host(:not([invalid]):not(:state(user-invalid))) .textarea:focus,
        :host(:not([invalid]):not(:state(user-invalid))) .textarea:focus-visible,
        :host([data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .textarea {
            box-shadow: var(--pk-input-focus-shadow);
        }

        .textarea:disabled {
            cursor: not-allowed;
            opacity: 0.5;
            background: var(--pk-color-gray-50);
        }

        :host([invalid]) .textarea,
        :host(:state(user-invalid)) .textarea {
            border-color: var(--pk-color-rose-600);
        }

        :host([invalid]) .textarea:focus,
        :host([invalid]) .textarea:focus-visible,
        :host([invalid][data-state='focus-visible']) .textarea,
        :host(:state(user-invalid)) .textarea:focus,
        :host(:state(user-invalid)) .textarea:focus-visible {
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        /* Editable-table cells (v1): flush into the row and fill cell height.
         * Chain height through form-control — percentage on .textarea alone
         * doesn't resolve when the wrapper sizes to content (rows / min-height). */
        :host([fit-cell]),
        :host([data-editable-table-input]) {
            display: block;
            height: 100%;
            min-height: 100%;
            box-sizing: border-box;
            overflow: hidden;
        }

        :host([fit-cell]) .form-control,
        :host([data-editable-table-input]) .form-control {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 100%;
        }

        :host([fit-cell]) .textarea,
        :host([data-editable-table-input]) .textarea {
            flex: 1 1 auto;
            border: none;
            border-radius: 0;
            background: transparent;
            box-shadow: none;
            height: 100%;
            min-height: 0;
            max-height: 100%;
            /* Match text-cell inset (v1 py-1.5 / px-2). 0.5rem block padding +
             * line-height 1.4 overflows the 34px et cell and shows a scrollbar
             * even for empty / single-line notes. */
            padding: 0.375rem 0.5rem;
            line-height: 1.25;
            overflow-x: hidden;
            overflow-y: auto;
            resize: none;
        }

        :host([fit-cell]:not([invalid]):not(:state(user-invalid))) .textarea:focus,
        :host([fit-cell]:not([invalid]):not(:state(user-invalid))) .textarea:focus-visible,
        :host([fit-cell][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .textarea,
        :host([data-editable-table-input]:not([invalid]):not(:state(user-invalid))) .textarea:focus,
        :host([data-editable-table-input]:not([invalid]):not(:state(user-invalid))) .textarea:focus-visible,
        :host([data-editable-table-input][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .textarea {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([fit-cell][invalid]) .textarea,
        :host([fit-cell]:state(user-invalid)) .textarea,
        :host([fit-cell][invalid]) .textarea:focus,
        :host([fit-cell][invalid]) .textarea:focus-visible,
        :host([fit-cell]:state(user-invalid)) .textarea:focus,
        :host([fit-cell]:state(user-invalid)) .textarea:focus-visible,
        :host([data-editable-table-input][invalid]) .textarea,
        :host([data-editable-table-input]:state(user-invalid)) .textarea,
        :host([data-editable-table-input][invalid]) .textarea:focus,
        :host([data-editable-table-input][invalid]) .textarea:focus-visible,
        :host([data-editable-table-input]:state(user-invalid)) .textarea:focus,
        :host([data-editable-table-input]:state(user-invalid)) .textarea:focus-visible {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }
    }
`,Y=class extends cs{constructor(...e){super(...e),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new wa(this,`instructions`,`hint`,`label`),this.controlId=il(`pk-textarea`),this.placeholder=``,this._value=null,this.defaultValue=null,this.size=`default`,this.label=``,this.ariaLabel=null,this.instructions=``,this.readonly=!1,this.invalid=!1,this.fitCell=!1,this.withLabel=!1,this.withInstructions=!1}static{this.styles=[el,w1]}static get validators(){return[...super.validators,tl(),ls()]}get value(){return this.valueHasChanged?this._value??``:this._value??this.defaultValue??``}set value(e){let t=e??``;this._value!==t&&(this.valueHasChanged=!0,this._value=t)}connectedCallback(){this.instructions=sl(this,this.instructions),this.hasAttribute(`with-hint`)&&(this.withInstructions=!0),super.connectedCallback()}syncFormValue(){this.setValue(this.value||``)}resetToDefaultValue(){this.valueHasChanged=!1,this._value=null}restoreFormState(e){typeof e==`string`&&(this.value=e)}formResetCallback(){this.valueHasChanged=!1,this._value=null,this.input&&(this.input.value=this.defaultValue??``),super.formResetCallback()}updated(e){(e.has(`value`)||e.has(`defaultValue`))&&this.setState(`blank`,!this.value),super.updated(e)}syncStandaloneAria(){if(!this.input)return;let e=this.hasLabelContent(),t=this.hasInstructionsContent();is({control:this.input,labelId:`${this.controlId}-label`,instructionsId:`${this.controlId}-instructions`,hasLabel:e,hasInstructions:t,required:this.required,invalid:this.invalid||!this.internals.validity.valid})}hasLabelContent(){return!!this.label||this.hasSlotController.test(`label`,this.withLabel)}hasInstructionsContent(){return cl((e,t)=>this.hasSlotController.test(e,t),this.instructions,this.withInstructions)}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}handleInput(){this.value=this.input.value,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))}handleChange(e){this.value=this.input.value,e.stopPropagation(),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}render(){let e=this.hasLabelContent(),t=this.hasInstructionsContent();return E`
            <div part="form-control" class="form-control">
                ${e?E`
                        <label
                            part="label"
                            class="form-control__label"
                            id=${`${this.controlId}-label`}
                            for=${`${this.controlId}-control`}
                        >
                            <slot name="label">${this.label}</slot>
                        </label>
                    `:O}

                ${t?E`
                        <p
                            part="instructions"
                            class="form-control__instructions"
                            id=${`${this.controlId}-instructions`}
                        >
                            <slot name="instructions">${this.instructions}</slot>
                            <slot name="hint"></slot>
                        </p>
                    `:O}

                <textarea
                    part="textarea"
                    class="textarea"
                    id=${e?`${this.controlId}-control`:O}
                    aria-label=${this.ariaLabel??O}
                    rows=${ll(this.fitCell?this.rows??1:this.rows)}
                    .value=${xl(this.value)}
                    placeholder=${this.placeholder||O}
                    maxlength=${ll(this.maxlength)}
                    ?disabled=${this.disabled}
                    ?readonly=${this.readonly}
                    ?required=${this.required}
                    @input=${this.handleInput}
                    @change=${this.handleChange}
                    @focus=${()=>this.dispatchEvent(new Event(`focus`,{bubbles:!0,composed:!0}))}
                    @blur=${()=>this.dispatchEvent(new Event(`blur`,{bubbles:!0,composed:!0}))}
                ></textarea>
            </div>
        `}};j([P(`textarea`)],Y.prototype,`input`,void 0),j([M()],Y.prototype,`placeholder`,void 0),j([N()],Y.prototype,`value`,null),j([M({attribute:`value`,reflect:!0})],Y.prototype,`defaultValue`,void 0),j([M({reflect:!0})],Y.prototype,`size`,void 0),j([M()],Y.prototype,`label`,void 0),j([M({attribute:`aria-label`})],Y.prototype,`ariaLabel`,void 0),j([M()],Y.prototype,`instructions`,void 0),j([M({type:Boolean,reflect:!0})],Y.prototype,`readonly`,void 0),j([M({type:Boolean,reflect:!0})],Y.prototype,`invalid`,void 0),j([M({type:Boolean,reflect:!0,attribute:`fit-cell`})],Y.prototype,`fitCell`,void 0),j([M({type:Number})],Y.prototype,`rows`,void 0),j([M({type:Number,attribute:`max-length`})],Y.prototype,`maxlength`,void 0),j([M({attribute:`with-label`,type:Boolean})],Y.prototype,`withLabel`,void 0),j([M({attribute:`with-instructions`,type:Boolean})],Y.prototype,`withInstructions`,void 0),Y=j([k(`pk-textarea`)],Y);var T1=(e,t)=>{let n=e._$AN;if(n===void 0)return!1;for(let e of n)e._$AO?.(t,!1),T1(e,t);return!0},E1=e=>{let t,n;do{if((t=e._$AM)===void 0)break;(n=t._$AN).delete(e),e=t}while(n?.size===0)},e0=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(n===void 0)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),r0(t)}};function t0(e){this._$AN===void 0?this._$AM=e:(E1(this),this._$AM=e,e0(this))}function n0(e,t=!1,n=0){let r=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0){if(t){if(Array.isArray(r))for(let e=n;e<r.length;e++)T1(r[e],!1),E1(r[e]);else r!=null&&(T1(r,!1),E1(r))}else T1(this,e)}}var r0=e=>{e.type==uo.CHILD&&(e._$AP??=n0,e._$AQ??=t0)},i0=class extends po{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),e0(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(T1(this,e),E1(this))}setValue(e){if(pl(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},a0=class{constructor(e){this.G=e}disconnect(){this.G=void 0}reconnect(e){this.G=e}deref(){return this.G}},o0=class{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(e=>this.Z=e)}resume(){this.Z?.(),this.Y=this.Z=void 0}},s0=e=>!fl(e)&&typeof e.then==`function`,c0=0x3fffffff,l0=fo(class extends i0{constructor(){super(...arguments),this._$Cwt=c0,this._$Cbt=[],this._$CK=new a0(this),this._$CX=new o0}render(...e){return e.find(e=>!s0(e))??D}update(e,t){let n=this._$Cbt,r=n.length;this._$Cbt=t;let i=this._$CK,a=this._$CX;this.isConnected||this.disconnected();for(let e=0;e<t.length&&!(e>this._$Cwt);e++){let o=t[e];if(!s0(o))return this._$Cwt=e,o;e<r&&o===n[e]||(this._$Cwt=c0,r=0,Promise.resolve(o).then(async e=>{for(;a.get();)await a.get();let t=i.deref();if(t!==void 0){let n=t._$Cbt.indexOf(o);n>-1&&n<t._$Cwt&&(t._$Cwt=n,t.setValue(e))}}))}return D}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}}),u0=function(e,t,n){function r(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return Promise.resolve().then(t=>{for(let e of t||[])e.status===`rejected`&&r(e.reason);return e().catch(r)})},d0=(e,t,n)=>u0(e,t,n).then(e=>e?.());function f0(e){let t=m0[e];if(t)return t;t=m0[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);t.push(n)}for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t[r]=`%`+(`0`+r.toString(16).toUpperCase()).slice(-2)}return t}function p0(e,t){typeof t!=`string`&&(t=p0.defaultChars);let n=f0(t);return e.replace(/(%[a-f0-9]{2})+/gi,function(e){let t=``;for(let r=0,i=e.length;r<i;r+=3){let a=parseInt(e.slice(r+1,r+3),16);if(a<128)t+=n[a];else{if((a&224)==192&&r+3<i){let n=parseInt(e.slice(r+4,r+6),16);if((n&192)==128){let e=a<<6&1984|n&63;t+=e<128?`��`:String.fromCharCode(e),r+=3;continue}}if((a&240)==224&&r+6<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16);if((n&192)==128&&(i&192)==128){let e=a<<12&61440|n<<6&4032|i&63;t+=e<2048||e>=55296&&e<=57343?`���`:String.fromCharCode(e),r+=6;continue}}if((a&248)==240&&r+9<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16),o=parseInt(e.slice(r+10,r+12),16);if((n&192)==128&&(i&192)==128&&(o&192)==128){let e=a<<18&1835008|n<<12&258048|i<<6&4032|o&63;e<65536||e>1114111?t+=`����`:(e-=65536,t+=String.fromCharCode(55296+(e>>10),56320+(e&1023))),r+=9;continue}}t+=`�`}}return t})}var m0,h0=t((()=>{m0={},p0.defaultChars=`;/?:@&=+$,#`,p0.componentChars=``}));function g0(e){let t=v0[e];if(t)return t;t=v0[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);/^[0-9a-z]$/i.test(n)?t.push(n):t.push(`%`+(`0`+e.toString(16).toUpperCase()).slice(-2))}for(let n=0;n<e.length;n++)t[e.charCodeAt(n)]=e[n];return t}function _0(e,t,n){typeof t!=`string`&&(n=t,t=_0.defaultChars),n===void 0&&(n=!0);let r=g0(t),i=``;for(let t=0,a=e.length;t<a;t++){let o=e.charCodeAt(t);if(n&&o===37&&t+2<a&&/^[0-9a-f]{2}$/i.test(e.slice(t+1,t+3)))i+=e.slice(t,t+3),t+=2;else if(o<128)i+=r[o];else if(o>=55296&&o<=57343){if(o>=55296&&o<=56319&&t+1<a){let n=e.charCodeAt(t+1);if(n>=56320&&n<=57343){i+=encodeURIComponent(e[t]+e[t+1]),t++;continue}}i+=`%EF%BF%BD`}else i+=encodeURIComponent(e[t])}return i}var v0,y0=t((()=>{v0={},_0.defaultChars=`;/?:@&=+$,-_.!~*'()#`,_0.componentChars=`-_.!~*'()`}));function b0(e){let t=``;return t+=e.protocol||``,t+=e.slashes?`//`:``,t+=e.auth?e.auth+`@`:``,e.hostname&&e.hostname.indexOf(`:`)!==-1?t+=`[`+e.hostname+`]`:t+=e.hostname||``,t+=e.port?`:`+e.port:``,t+=e.pathname||``,t+=e.search||``,t+=e.hash||``}function x0(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}function S0(e,t){if(e&&e instanceof x0)return e;let n=new x0;return n.parse(e,t),n}var C0,w0,T0,E0,ev,tv,nv,rv,iv,av,ov,sv,cv=t((()=>{C0=/^([a-z0-9.+-]+:)/i,w0=/:[0-9]*$/,T0=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,E0=[`{`,`}`,`|`,`\\`,`^`,"`",`<`,`>`,`"`,"`",` `,`\r`,`
`,`	`],ev=[`'`].concat(E0),tv=[`%`,`/`,`?`,`;`,`#`].concat(ev),nv=[`/`,`?`,`#`],rv=255,iv=/^[+a-z0-9A-Z_-]{0,63}$/,av=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,ov={javascript:!0,"javascript:":!0},sv={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},x0.prototype.parse=function(e,t){let n,r,i,a=e;if(a=a.trim(),!t&&e.split(`#`).length===1){let e=T0.exec(a);if(e)return this.pathname=e[1],e[2]&&(this.search=e[2]),this}let o=C0.exec(a);if(o&&(o=o[0],n=o.toLowerCase(),this.protocol=o,a=a.substr(o.length)),(t||o||a.match(/^\/\/[^@\/]+@[^@\/]+/))&&(i=a.substr(0,2)===`//`)&&!(o&&ov[o])&&(a=a.substr(2),this.slashes=!0),!ov[o]&&(i||o&&!sv[o])){let e=-1,t,n;for(let t=0;t<nv.length;t++)(r=a.indexOf(nv[t]))!==-1&&(e===-1||r<e)&&(e=r);(n=e===-1?a.lastIndexOf(`@`):a.lastIndexOf(`@`,e))!==-1&&(t=a.slice(0,n),a=a.slice(n+1),this.auth=t),e=-1;for(let t=0;t<tv.length;t++)(r=a.indexOf(tv[t]))!==-1&&(e===-1||r<e)&&(e=r);e===-1&&(e=a.length),a[e-1]===`:`&&e--;let i=a.slice(0,e);a=a.slice(e),this.parseHost(i),this.hostname=this.hostname||``;let o=this.hostname[0]===`[`&&this.hostname[this.hostname.length-1]===`]`;if(!o){let e=this.hostname.split(/\./);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n&&!n.match(iv)){let r=``;for(let e=0,t=n.length;e<t;e++)n.charCodeAt(e)>127?r+=`x`:r+=n[e];if(!r.match(iv)){let r=e.slice(0,t),i=e.slice(t+1),o=n.match(av);o&&(r.push(o[1]),i.unshift(o[2])),i.length&&(a=i.join(`.`)+a),this.hostname=r.join(`.`);break}}}}this.hostname.length>rv&&(this.hostname=``),o&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}let s=a.indexOf(`#`);s!==-1&&(this.hash=a.substr(s),a=a.slice(0,s));let c=a.indexOf(`?`);return c!==-1&&(this.search=a.substr(c),a=a.slice(0,c)),a&&(this.pathname=a),sv[n]&&this.hostname&&!this.pathname&&(this.pathname=``),this},x0.prototype.parseHost=function(e){let t=w0.exec(e);t&&((t=t[0])!==`:`&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)}})),lv=n({decode:()=>p0,encode:()=>_0,format:()=>b0,parse:()=>S0}),uv=t((()=>{h0(),y0(),cv()})),dv,fv=t((()=>{dv=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/})),pv,mv=t((()=>{pv=/[\0-\x1F\x7F-\x9F]/})),hv,gv=t((()=>{hv=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/})),_v,vv=t((()=>{_v=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/})),yv,bv=t((()=>{yv=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/})),xv,Sv=t((()=>{xv=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/})),Cv=n({Any:()=>dv,Cc:()=>pv,Cf:()=>hv,P:()=>_v,S:()=>yv,Z:()=>xv}),wv=t((()=>{fv(),mv(),gv(),vv(),bv(),Sv()})),Tv,Ev=t((()=>{Tv=new Uint16Array(`ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌`.split(``).map(e=>e.charCodeAt(0)))})),ey,ty=t((()=>{ey=new Uint16Array(`Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢`.split(``).map(e=>e.charCodeAt(0)))}));function ny(e){return e>=55296&&e<=57343||e>1114111?65533:ry.get(e)??e}var ry,iy,ay=t((()=>{ry=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),iy=String.fromCodePoint??function(e){let t=``;return e>65535&&(e-=65536,t+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),t+=String.fromCharCode(e)}}));function oy(e){return e>=X.ZERO&&e<=X.NINE}function sy(e){return e>=X.UPPER_A&&e<=X.UPPER_F||e>=X.LOWER_A&&e<=X.LOWER_F}function cy(e){return e>=X.UPPER_A&&e<=X.UPPER_Z||e>=X.LOWER_A&&e<=X.LOWER_Z||oy(e)}function ly(e){return e===X.EQUALS||cy(e)}function uy(e){let t=``,n=new _y(e,e=>t+=iy(e));return function(e,r){let i=0,a=0;for(;(a=e.indexOf(`&`,a))>=0;){t+=e.slice(i,a),n.startEntity(r);let o=n.write(e,a+1);if(o<0){i=a+n.end();break}i=a+o,a=o===0?i+1:i}let o=t+e.slice(i);return t=``,o}}function dy(e,t,n,r){let i=(t&hy.BRANCH_LENGTH)>>7,a=t&hy.JUMP_TABLE;if(i===0)return a!==0&&r===a?n:-1;if(a){let t=r-a;return t<0||t>=i?-1:e[n+t]-1}let o=n,s=o+i-1;for(;o<=s;){let t=o+s>>>1,n=e[t];if(n<r)o=t+1;else if(n>r)s=t-1;else return e[t+i]}return-1}function fy(e,t=gy.Legacy){return vy(e,t)}function py(e){return vy(e,gy.Strict)}var X,my,hy,Z,gy,_y,vy,yy=t((()=>{Ev(),ty(),ay(),(function(e){e[e.NUM=35]=`NUM`,e[e.SEMI=59]=`SEMI`,e[e.EQUALS=61]=`EQUALS`,e[e.ZERO=48]=`ZERO`,e[e.NINE=57]=`NINE`,e[e.LOWER_A=97]=`LOWER_A`,e[e.LOWER_F=102]=`LOWER_F`,e[e.LOWER_X=120]=`LOWER_X`,e[e.LOWER_Z=122]=`LOWER_Z`,e[e.UPPER_A=65]=`UPPER_A`,e[e.UPPER_F=70]=`UPPER_F`,e[e.UPPER_Z=90]=`UPPER_Z`})(X||={}),my=32,(function(e){e[e.VALUE_LENGTH=49152]=`VALUE_LENGTH`,e[e.BRANCH_LENGTH=16256]=`BRANCH_LENGTH`,e[e.JUMP_TABLE=127]=`JUMP_TABLE`})(hy||={}),(function(e){e[e.EntityStart=0]=`EntityStart`,e[e.NumericStart=1]=`NumericStart`,e[e.NumericDecimal=2]=`NumericDecimal`,e[e.NumericHex=3]=`NumericHex`,e[e.NamedEntity=4]=`NamedEntity`})(Z||={}),(function(e){e[e.Legacy=0]=`Legacy`,e[e.Strict=1]=`Strict`,e[e.Attribute=2]=`Attribute`})(gy||={}),_y=class{constructor(e,t,n){this.decodeTree=e,this.emitCodePoint=t,this.errors=n,this.state=Z.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=gy.Strict}startEntity(e){this.decodeMode=e,this.state=Z.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(e,t){switch(this.state){case Z.EntityStart:return e.charCodeAt(t)===X.NUM?(this.state=Z.NumericStart,this.consumed+=1,this.stateNumericStart(e,t+1)):(this.state=Z.NamedEntity,this.stateNamedEntity(e,t));case Z.NumericStart:return this.stateNumericStart(e,t);case Z.NumericDecimal:return this.stateNumericDecimal(e,t);case Z.NumericHex:return this.stateNumericHex(e,t);case Z.NamedEntity:return this.stateNamedEntity(e,t)}}stateNumericStart(e,t){return t>=e.length?-1:(e.charCodeAt(t)|my)===X.LOWER_X?(this.state=Z.NumericHex,this.consumed+=1,this.stateNumericHex(e,t+1)):(this.state=Z.NumericDecimal,this.stateNumericDecimal(e,t))}addToNumericResult(e,t,n,r){if(t!==n){let i=n-t;this.result=this.result*r**+i+parseInt(e.substr(t,i),r),this.consumed+=i}}stateNumericHex(e,t){let n=t;for(;t<e.length;){let r=e.charCodeAt(t);if(oy(r)||sy(r))t+=1;else return this.addToNumericResult(e,n,t,16),this.emitNumericEntity(r,3)}return this.addToNumericResult(e,n,t,16),-1}stateNumericDecimal(e,t){let n=t;for(;t<e.length;){let r=e.charCodeAt(t);if(oy(r))t+=1;else return this.addToNumericResult(e,n,t,10),this.emitNumericEntity(r,2)}return this.addToNumericResult(e,n,t,10),-1}emitNumericEntity(e,t){var n;if(this.consumed<=t)return(n=this.errors)==null||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(e===X.SEMI)this.consumed+=1;else if(this.decodeMode===gy.Strict)return 0;return this.emitCodePoint(ny(this.result),this.consumed),this.errors&&(e!==X.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(e,t){let{decodeTree:n}=this,r=n[this.treeIndex],i=(r&hy.VALUE_LENGTH)>>14;for(;t<e.length;t++,this.excess++){let a=e.charCodeAt(t);if(this.treeIndex=dy(n,r,this.treeIndex+Math.max(1,i),a),this.treeIndex<0)return this.result===0||this.decodeMode===gy.Attribute&&(i===0||ly(a))?0:this.emitNotTerminatedNamedEntity();if(r=n[this.treeIndex],(i=(r&hy.VALUE_LENGTH)>>14)!=0){if(a===X.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==gy.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var e;let{result:t,decodeTree:n}=this,r=(n[t]&hy.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,r,this.consumed),(e=this.errors)==null||e.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(e,t,n){let{decodeTree:r}=this;return this.emitCodePoint(t===1?r[e]&~hy.VALUE_LENGTH:r[e+1],n),t===3&&this.emitCodePoint(r[e+2],n),n}end(){var e;switch(this.state){case Z.NamedEntity:return this.result!==0&&(this.decodeMode!==gy.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case Z.NumericDecimal:return this.emitNumericEntity(0,2);case Z.NumericHex:return this.emitNumericEntity(0,3);case Z.NumericStart:return(e=this.errors)==null||e.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case Z.EntityStart:return 0}}},vy=uy(Tv),uy(ey)})),by=t((()=>{yy()})),xy=n({arrayReplaceAt:()=>Ey,asciiTrim:()=>m2,assign:()=>Ty,escapeHtml:()=>o2,escapeRE:()=>s2,fromCodePoint:()=>t2,has:()=>wy,isMdAsciiPunct:()=>d2,isPunctChar:()=>l2,isPunctCharCode:()=>u2,isSpace:()=>Q,isString:()=>Cy,isValidEntityCode:()=>e2,isWhiteSpace:()=>c2,lib:()=>C2,normalizeReference:()=>f2,unescapeAll:()=>i2,unescapeMd:()=>r2});function Sy(e){return Object.prototype.toString.call(e)}function Cy(e){return Sy(e)===`[object String]`}function wy(e,t){return h2.call(e,t)}function Ty(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){if(t){if(typeof t!=`object`)throw TypeError(t+`must be object`);Object.keys(t).forEach(function(n){e[n]=t[n]})}}),e}function Ey(e,t,n){return[].concat(e.slice(0,t),n,e.slice(t+1))}function e2(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)==65535||(e&65535)==65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function t2(e){if(e>65535){e-=65536;let t=55296+(e>>10),n=56320+(e&1023);return String.fromCharCode(t,n)}return String.fromCharCode(e)}function n2(e,t){if(t.charCodeAt(0)===35&&v2.test(t)){let n=t[1].toLowerCase()===`x`?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return e2(n)?t2(n):e}let n=fy(e);return n===e?e:n}function r2(e){return e.indexOf(`\\`)<0?e:e.replace(g2,`$1`)}function i2(e){return e.indexOf(`\\`)<0&&e.indexOf(`&`)<0?e:e.replace(_2,function(e,t,n){return t||n2(e,n)})}function a2(e){return x2[e]}function o2(e){return y2.test(e)?e.replace(b2,a2):e}function s2(e){return e.replace(S2,`\\$&`)}function Q(e){switch(e){case 9:case 32:return!0}return!1}function c2(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function l2(e){return _v.test(e)||yv.test(e)}function u2(e){return l2(t2(e))}function d2(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function f2(e){return(e=e.trim().replace(/\s+/g,` `)).toLowerCase().toUpperCase()}function p2(e){return e===32||e===9||e===10||e===13}function m2(e){let t=0;for(;t<e.length&&p2(e.charCodeAt(t));t++);let n=e.length-1;for(;n>=t&&p2(e.charCodeAt(n));n--);return e.slice(t,n+1)}var h2,g2,_2,v2,y2,b2,x2,S2,C2,$=t((()=>{uv(),wv(),by(),h2=Object.prototype.hasOwnProperty,g2=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,_2=RegExp(g2.source+`|&([a-z#][a-z0-9]{1,31});`,`gi`),v2=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i,y2=/[&<>"]/,b2=/[&<>"]/g,x2={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`},S2=/[.?*+^$[\]\\(){}|-]/g,C2={mdurl:lv,ucmicro:Cv}}));function w2(e,t,n){let r=n?e.linkLabelEnds??={}:e.imageLabelEnds??={},i=e.posMax,a=r[t];if(a!==void 0)return a<i?a:-1;let o=e.pos,s=-1,c=1;for(e.pos=t+1;e.pos<i;){let t=e.src.charCodeAt(e.pos);if(t===93&&--c===0){s=e.pos;break}let i=e.pos;if(e.md.inline.skipToken(e),t!==91)continue;if(e.pos!==i+1){if(n)break;continue}if(r[i]===-1)break;let a=r[i]??e.linkLabelEnds?.[i];a!==void 0&&a>=0&&(e.pos=a),c++}return e.pos=o,(s>=0||i===e.src.length)&&(r[t]=s),s}function T2(e,t,n){let r,i=t,a={ok:!1,pos:0,str:``};if(e.charCodeAt(i)===60){for(i++;i<n;){if((r=e.charCodeAt(i))===10||r===60)return a;if(r===62)return a.pos=i+1,a.str=i2(e.slice(t+1,i)),a.ok=!0,a;r===92&&i+1<n?i+=2:i++}return a}let o=0;for(;i<n&&!((r=e.charCodeAt(i))===32||r<32||r===127);)if(r===92&&i+1<n){if(e.charCodeAt(i+1)===32){i++;continue}i+=2}else{if(r===40&&++o>32)return a;if(r===41){if(o===0)break;o--}i++}return t===i||o!==0||(a.str=i2(e.slice(t,i)),a.pos=i,a.ok=!0),a}var E2=t((()=>{$()}));function e4(e,t,n,r){let i,a=t,o={ok:!1,can_continue:!1,pos:0,str:``,marker:0};if(r)o.str=r.str,o.marker=r.marker;else{if(a>=n)return o;let r=e.charCodeAt(a);if(r!==34&&r!==39&&r!==40)return o;t++,a++,r===40&&(r=41),o.marker=r}for(;a<n;){if((i=e.charCodeAt(a))===o.marker)return o.pos=a+1,o.str+=i2(e.slice(t,a)),o.ok=!0,o;if(i===40&&o.marker===41)return o;i===92&&a+1<n&&a++,a++}return o.can_continue=!0,o.str+=i2(e.slice(t,a)),o}var t4=t((()=>{$()})),n4=n({parseLinkDestination:()=>T2,parseLinkLabel:()=>w2,parseLinkTitle:()=>e4}),r4=t((()=>{E2(),t4()}));function i4(){this.rules=Ty({},a4)}var a4,o4=t((()=>{$(),a4={},a4.code_inline=function(e,t,n,r,i){let a=e[t];return`<code`+i.renderAttrs(a)+`>`+o2(a.content)+`</code>`},a4.code_block=function(e,t,n,r,i){let a=e[t];return`<pre`+i.renderAttrs(a)+`><code>`+o2(e[t].content)+`</code></pre>
`},a4.fence=function(e,t,n,r,i){let a=e[t],o=a.info?i2(a.info).trim():``,s=``,c=``,l;if(o){let e=o.split(/(\s+)/g);s=e[0],c=e.slice(2).join(``)}if((l=n.highlight&&n.highlight(a.content,s,c)||o2(a.content)).indexOf(`<pre`)===0)return l+`
`;if(o){let e=a.attrIndex(`class`),t=a.attrs?a.attrs.slice():[];e<0?t.push([`class`,n.langPrefix+s]):(t[e]=t[e].slice(),t[e][1]+=` `+n.langPrefix+s);let r={attrs:t};return`<pre><code${i.renderAttrs(r)}>${l}</code></pre>
`}return`<pre><code${i.renderAttrs(a)}>${l}</code></pre>
`},a4.image=function(e,t,n,r,i){let a=e[t];return a.attrs[a.attrIndex(`alt`)][1]=i.renderInlineAsText(a.children,n,r),i.renderToken(e,t,n)},a4.hardbreak=function(e,t,n){return n.xhtmlOut?`<br />
`:`<br>
`},a4.softbreak=function(e,t,n){return n.breaks?n.xhtmlOut?`<br />
`:`<br>
`:`
`},a4.text=function(e,t){return o2(e[t].content)},a4.html_block=function(e,t){return e[t].content},a4.html_inline=function(e,t){return e[t].content},i4.prototype.renderAttrs=function(e){let t,n,r;if(!e.attrs)return``;for(r=``,t=0,n=e.attrs.length;t<n;t++)r+=` `+o2(e.attrs[t][0])+`="`+o2(e.attrs[t][1])+`"`;return r},i4.prototype.renderToken=function(e,t,n){let r=e[t],i=``;if(r.hidden)return``;r.block&&r.nesting!==-1&&t&&e[t-1].hidden&&(i+=`
`),i+=(r.nesting===-1?`</`:`<`)+r.tag,i+=this.renderAttrs(r),r.nesting===0&&n.xhtmlOut&&(i+=` /`);let a=!1;if(r.block&&(a=!0,r.nesting===1&&t+1<e.length)){let n=e[t+1];(n.type===`inline`||n.hidden||n.nesting===-1&&n.tag===r.tag)&&(a=!1)}return i+=a?`>
`:`>`},i4.prototype.renderInline=function(e,t,n){let r=``,i=this.rules;for(let a=0,o=e.length;a<o;a++){let o=e[a].type;i[o]===void 0?r+=this.renderToken(e,a,t):r+=i[o](e,a,t,n,this)}return r},i4.prototype.renderInlineAsText=function(e,t,n){let r=``;for(let i=0,a=e.length;i<a;i++)switch(e[i].type){case`text`:r+=e[i].content;break;case`image`:r+=this.renderInlineAsText(e[i].children,t,n);break;case`html_inline`:case`html_block`:r+=e[i].content;break;case`softbreak`:case`hardbreak`:r+=`
`}return r},i4.prototype.render=function(e,t,n){let r=``,i=this.rules;for(let a=0,o=e.length;a<o;a++){let o=e[a].type;o===`inline`?r+=this.renderInline(e[a].children,t,n):i[o]===void 0?r+=this.renderToken(e,a,t,n):r+=i[o](e,a,t,n,this)}return r}}));function s4(){this.__rules__=[],this.__cache__=null}var c4=t((()=>{s4.prototype.__find__=function(e){for(let t=0;t<this.__rules__.length;t++)if(this.__rules__[t].name===e)return t;return-1},s4.prototype.__compile__=function(){let e=this,t=[``];e.__rules__.forEach(function(e){e.enabled&&e.alt.forEach(function(e){t.indexOf(e)<0&&t.push(e)})}),e.__cache__={},t.forEach(function(t){e.__cache__[t]=[],e.__rules__.forEach(function(n){n.enabled&&(t&&n.alt.indexOf(t)<0||e.__cache__[t].push(n.fn))})})},s4.prototype.at=function(e,t,n){let r=this.__find__(e),i=n||{};if(r===-1)throw Error(`Parser rule not found: `+e);this.__rules__[r].fn=t,this.__rules__[r].alt=i.alt||[],this.__cache__=null},s4.prototype.before=function(e,t,n,r){let i=this.__find__(e),a=r||{};if(i===-1)throw Error(`Parser rule not found: `+e);this.__rules__.splice(i,0,{name:t,enabled:!0,fn:n,alt:a.alt||[]}),this.__cache__=null},s4.prototype.after=function(e,t,n,r){let i=this.__find__(e),a=r||{};if(i===-1)throw Error(`Parser rule not found: `+e);this.__rules__.splice(i+1,0,{name:t,enabled:!0,fn:n,alt:a.alt||[]}),this.__cache__=null},s4.prototype.push=function(e,t,n){let r=n||{};this.__rules__.push({name:e,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null},s4.prototype.enable=function(e,t){Array.isArray(e)||(e=[e]);let n=[];return e.forEach(function(e){let r=this.__find__(e);if(r<0){if(t)return;throw Error(`Rules manager: invalid rule name `+e)}this.__rules__[r].enabled=!0,n.push(e)},this),this.__cache__=null,n},s4.prototype.enableOnly=function(e,t){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(e){e.enabled=!1}),this.enable(e,t)},s4.prototype.disable=function(e,t){Array.isArray(e)||(e=[e]);let n=[];return e.forEach(function(e){let r=this.__find__(e);if(r<0){if(t)return;throw Error(`Rules manager: invalid rule name `+e)}this.__rules__[r].enabled=!1,n.push(e)},this),this.__cache__=null,n},s4.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]}}));function l4(e,t,n){this.type=e,this.tag=t,this.attrs=null,this.map=null,this.nesting=n,this.level=0,this.children=null,this.content=``,this.markup=``,this.info=``,this.meta=null,this.block=!1,this.hidden=!1}var u4=t((()=>{l4.prototype.attrIndex=function(e){if(!this.attrs)return-1;let t=this.attrs;for(let n=0,r=t.length;n<r;n++)if(t[n][0]===e)return n;return-1},l4.prototype.attrPush=function(e){this.attrs?this.attrs.push(e):this.attrs=[e]},l4.prototype.attrSet=function(e,t){let n=this.attrIndex(e),r=[e,t];n<0?this.attrPush(r):this.attrs[n]=r},l4.prototype.attrGet=function(e){let t=this.attrIndex(e),n=null;return t>=0&&(n=this.attrs[t][1]),n},l4.prototype.attrJoin=function(e,t){let n=this.attrIndex(e);n<0?this.attrPush([e,t]):this.attrs[n][1]=this.attrs[n][1]+` `+t}}));function d4(e,t,n){this.src=e,this.env=n,this.tokens=[],this.inlineMode=!1,this.md=t}var f4=t((()=>{u4(),d4.prototype.Token=l4}));function p4(e){let t;t=e.src.replace(m4,`
`),t=t.replace(h4,`�`),e.src=t}var m4,h4,g4=t((()=>{m4=/\r\n?|\n/g,h4=/\0/g}));function _4(e){let t;e.inlineMode?(t=new e.Token(`inline`,``,0),t.content=e.src,t.map=[0,1],t.children=[],e.tokens.push(t)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function v4(e){let t=e.tokens;e.env?.references&&(e.env.referenceBudget=Math.max(1e5,e.src.length));for(let n=0,r=t.length;n<r;n++){let r=t[n];r.type===`inline`&&e.md.inline.parse(r.content,e.md,e.env,r.children)}}function y4(e){return/^<a[>\s]/i.test(e)}function b4(e){return/^<\/a\s*>/i.test(e)}function x4(e){let t=e.tokens;if(e.md.options.linkify)for(let n=0,r=t.length;n<r;n++){if(t[n].type!==`inline`||!e.md.linkify.pretest(t[n].content))continue;let r=t[n].children,i=[],a=0;for(let t=r.length-1;t>=0;t--){let n=r[t];if(n.type===`link_close`)for(t--;r[t].level!==n.level&&r[t].type!==`link_open`;)t--;else if(n.type===`html_inline`&&(y4(n.content)&&a>0&&a--,b4(n.content)&&a++),!(a>0)&&n.type===`text`&&e.md.linkify.test(n.content)){let a=n.content,o=e.md.linkify.match(a),s=[],c=n.level,l=0;o.length>0&&o[0].index===0&&t>0&&r[t-1].type===`text_special`&&(o=o.slice(1));for(let t=0;t<o.length;t++){let n=o[t].url,r=e.md.normalizeLink(n);if(!e.md.validateLink(r))continue;let i=o[t].text;i=o[t].schema?o[t].schema===`mailto:`&&!/^mailto:/i.test(i)?e.md.normalizeLinkText(`mailto:`+i).replace(/^mailto:/,``):e.md.normalizeLinkText(i):e.md.normalizeLinkText(`http://`+i).replace(/^http:\/\//,``);let u=o[t].index;if(u>l){let t=new e.Token(`text`,``,0);t.content=a.slice(l,u),t.level=c,s.push(t)}let d=new e.Token(`link_open`,`a`,1);d.attrs=[[`href`,r]],d.level=c++,d.markup=`linkify`,d.info=`auto`,s.push(d);let f=new e.Token(`text`,``,0);f.content=i,f.level=c,s.push(f);let p=new e.Token(`link_close`,`a`,-1);p.level=--c,p.markup=`linkify`,p.info=`auto`,s.push(p),l=o[t].lastIndex}if(l<a.length){let t=new e.Token(`text`,``,0);t.content=a.slice(l),t.level=c,s.push(t)}i.push({index:t,nodes:s})}}if(i.length>0){let e=r.length;for(let t of i)e+=t.nodes.length-1;let a=Array(e),o=0,s=0;i.reverse();for(let e=0;e<r.length;e++){let t=i[o];if(t?.index===e){for(let e of t.nodes)a[s++]=e;o++}else a[s++]=r[e]}t[n].children=a}}}function S4(e,t){return n3[t.toLowerCase()]}function C4(e){let t=0;for(let n=e.length-1;n>=0;n--){let r=e[n];r.type===`text`&&!t&&(r.content=r.content.replace(t3,S4)),r.type===`link_open`&&r.info===`auto`&&t--,r.type===`link_close`&&r.info===`auto`&&t++}}function w4(e){let t=0;for(let n=e.length-1;n>=0;n--){let r=e[n];r.type===`text`&&!t&&E4.test(r.content)&&(r.content=r.content.replace(/\+-/g,`±`).replace(/\.{2,}/g,`…`).replace(/([?!])…/g,`$1..`).replace(/([?!]){4,}/g,`$1$1$1`).replace(/,{2,}/g,`,`).replace(/(^|[^-])---(?=[^-]|$)/gm,`$1—`).replace(/(^|\s)--(?=\s|$)/gm,`$1–`).replace(/(^|[^-\s])--(?=[^-\s]|$)/gm,`$1–`)),r.type===`link_open`&&r.info===`auto`&&t--,r.type===`link_close`&&r.info===`auto`&&t++}}function T4(e){let t;if(e.md.options.typographer)for(t=e.tokens.length-1;t>=0;t--)e.tokens[t].type===`inline`&&(e3.test(e.tokens[t].content)&&C4(e.tokens[t].children),E4.test(e.tokens[t].content)&&w4(e.tokens[t].children))}var E4,e3,t3,n3,r3=t((()=>{E4=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,e3=/\((c|tm|r)\)/i,t3=/\((c|tm|r)\)/gi,n3={c:`©`,r:`®`,tm:`™`}}));function i3(e,t,n){for(;e.length>n;){let n=e.pop();n.isSingleQuote?t.single=n.prevSameQuoteIdx:t.double=n.prevSameQuoteIdx}}function a3(e,t,n,r){e[t]||(e[t]=[]),e[t].push({pos:n,ch:r})}function o3(e,t){let n=``,r=0;t.sort((e,t)=>e.pos-t.pos);for(let i=0;i<t.length;i++){let a=t[i];n+=e.slice(r,a.pos)+a.ch,r=a.pos+1}return n+e.slice(r)}function s3(e,t){let n,r=[],i={single:-1,double:-1},a={};for(let o=0;o<e.length;o++){let s=e[o],c=e[o].level;for(n=r.length-1;n>=0&&!(r[n].level<=c);n--);if(i3(r,i,n+1),s.type!==`text`)continue;let l=s.content,u=0,d=l.length;for(;u<d;){u3.lastIndex=u;let s=u3.exec(l);if(!s)break;let f=!0,p=!0;u=s.index+1;let m=s[0]===`'`,h=32;if(s.index-1>=0)h=l.charCodeAt(s.index-1);else for(n=o-1;n>=0&&e[n].type!==`softbreak`&&e[n].type!==`hardbreak`;n--)if(e[n].content){h=e[n].content.charCodeAt(e[n].content.length-1);break}let g=32;if(u<d)g=l.charCodeAt(u);else for(n=o+1;n<e.length&&e[n].type!==`softbreak`&&e[n].type!==`hardbreak`;n++)if(e[n].content){g=e[n].content.charCodeAt(0);break}let _=d2(h)||u2(h),v=d2(g)||u2(g),y=c2(h),b=c2(g);if(b?f=!1:v&&(y||_||(f=!1)),y?p=!1:_&&(b||v||(p=!1)),g===34&&s[0]===`"`&&h>=48&&h<=57&&(p=f=!1),f&&p&&(f=_,p=v),!f&&!p)m&&a3(a,o,s.index,d3);else{if(p&&(n=m?i.single:i.double)>=0&&r[n].level===c){let e=r[n],c,l;m?(c=t.md.options.quotes[2],l=t.md.options.quotes[3]):(c=t.md.options.quotes[0],l=t.md.options.quotes[1]),a3(a,o,s.index,l),a3(a,e.tokenIdx,e.contentPos,c),i3(r,i,n);continue}if(f){if(r.length>=f3)return;r.push({tokenIdx:o,contentPos:s.index,isSingleQuote:m,level:c,prevSameQuoteIdx:m?i.single:i.double}),m?i.single=r.length-1:i.double=r.length-1}else p&&m&&a3(a,o,s.index,d3)}}}Object.keys(a).forEach(function(t){e[t].content=o3(e[t].content,a[t])})}function c3(e){if(e.md.options.typographer)for(let t=e.tokens.length-1;t>=0;t--)e.tokens[t].type===`inline`&&l3.test(e.tokens[t].content)&&s3(e.tokens[t].children,e)}var l3,u3,d3,f3,p3=t((()=>{$(),l3=/['"]/,u3=/['"]/g,d3=`’`,f3=1e3}));function m3(e){let t,n,r=e.tokens,i=r.length;for(let e=0;e<i;e++){if(r[e].type!==`inline`)continue;let i=r[e].children,a=i.length;for(t=0;t<a;t++)i[t].type===`text_special`&&(i[t].type=`text`);for(t=n=0;t<a;t++)i[t].type===`text`&&t+1<a&&i[t+1].type===`text`?i[t+1].content=i[t].content+i[t+1].content:(t!==n&&(i[n]=i[t]),n++);t!==n&&(i.length=n)}}function h3(){this.ruler=new s4;for(let e=0;e<g3.length;e++)this.ruler.push(g3[e][0],g3[e][1])}var g3,_3=t((()=>{c4(),f4(),g4(),r3(),p3(),g3=[[`normalize`,p4],[`block`,_4],[`inline`,v4],[`linkify`,x4],[`replacements`,T4],[`smartquotes`,c3],[`text_join`,m3]],h3.prototype.process=function(e){let t=this.ruler.getRules(``);for(let n=0,r=t.length;n<r;n++)t[n](e)},h3.prototype.State=d4}));function v3(e,t,n,r){this.src=e,this.md=t,this.env=n,this.tokens=r,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType=`root`,this.level=0;let i=this.src;for(let e=0,t=0,n=0,r=0,a=i.length,o=!1;t<a;t++){let s=i.charCodeAt(t);if(!o){if(Q(s)){n++,s===9?r+=4-r%4:r++;continue}o=!0}(s===10||t===a-1)&&(s!==10&&t++,this.bMarks.push(e),this.eMarks.push(t),this.tShift.push(n),this.sCount.push(r),this.bsCount.push(0),o=!1,n=0,r=0,e=t+1)}this.bMarks.push(i.length),this.eMarks.push(i.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}var y3=t((()=>{u4(),$(),v3.prototype.push=function(e,t,n){let r=new l4(e,t,n);return r.block=!0,n<0&&this.level--,r.level=this.level,n>0&&this.level++,this.tokens.push(r),r},v3.prototype.isEmpty=function(e){return this.bMarks[e]+this.tShift[e]>=this.eMarks[e]},v3.prototype.skipEmptyLines=function(e){for(let t=this.lineMax;e<t&&!(this.bMarks[e]+this.tShift[e]<this.eMarks[e]);e++);return e},v3.prototype.skipSpaces=function(e){for(let t=this.src.length;e<t&&Q(this.src.charCodeAt(e));e++);return e},v3.prototype.skipSpacesBack=function(e,t){if(e<=t)return e;for(;e>t;)if(!Q(this.src.charCodeAt(--e)))return e+1;return e},v3.prototype.skipChars=function(e,t){for(let n=this.src.length;e<n&&this.src.charCodeAt(e)===t;e++);return e},v3.prototype.skipCharsBack=function(e,t,n){if(e<=n)return e;for(;e>n;)if(t!==this.src.charCodeAt(--e))return e+1;return e},v3.prototype.getLines=function(e,t,n,r){if(e>=t)return``;let i=Array(t-e);for(let a=0,o=e;o<t;o++,a++){let e=0,s=this.bMarks[o],c=s,l;for(l=o+1<t||r?this.eMarks[o]+1:this.eMarks[o];c<l&&e<n;){let t=this.src.charCodeAt(c);if(Q(t))t===9?e+=4-(e+this.bsCount[o])%4:e++;else if(c-s<this.tShift[o])e++;else break;c++}e>n?i[a]=Array(e-n+1).join(` `)+this.src.slice(c,l):i[a]=this.src.slice(c,l)}return i.join(``)},v3.prototype.Token=l4}));function b3(e,t){let n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t];return e.src.slice(n,r)}function x3(e){let t=[],n=e.length,r=0,i=e.charCodeAt(r),a=!1,o=0,s=``;for(;r<n;)i===124&&(a?(s+=e.substring(o,r-1),o=r):(t.push(s+e.substring(o,r)),s=``,o=r+1)),a=i===92,r++,i=e.charCodeAt(r);return t.push(s+e.substring(o)),t}function S3(e,t,n,r){if(t+2>n)return!1;let i=t+1;if(e.sCount[i]<e.blkIndent||e.sCount[i]-e.blkIndent>=4)return!1;let a=e.bMarks[i]+e.tShift[i];if(a>=e.eMarks[i])return!1;let o=e.src.charCodeAt(a++);if(o!==124&&o!==45&&o!==58||a>=e.eMarks[i])return!1;let s=e.src.charCodeAt(a++);if(s!==124&&s!==45&&s!==58&&!Q(s)||o===45&&Q(s))return!1;for(;a<e.eMarks[i];){let t=e.src.charCodeAt(a);if(t!==124&&t!==45&&t!==58&&!Q(t))return!1;a++}let c=b3(e,t+1),l=c.split(`|`),u=[];for(let e=0;e<l.length;e++){let t=l[e].trim();if(!t){if(e===0||e===l.length-1)continue;return!1}if(!/^:?-+:?$/.test(t))return!1;t.charCodeAt(t.length-1)===58?u.push(t.charCodeAt(0)===58?`center`:`right`):t.charCodeAt(0)===58?u.push(`left`):u.push(``)}if((c=b3(e,t).trim()).indexOf(`|`)===-1||e.sCount[t]-e.blkIndent>=4)return!1;(l=x3(c)).length&&l[0]===``&&l.shift(),l.length&&l[l.length-1]===``&&l.pop();let d=l.length;if(d===0||d!==u.length)return!1;if(r)return!0;e.env||={},e.env.tableCellBudget=e.env.tableCellBudget??1e5;let f=e.parentType;e.parentType=`table`;let p=e.md.block.ruler.getRules(`blockquote`),m=e.push(`table_open`,`table`,1),h=[t,0];m.map=h;let g=e.push(`thead_open`,`thead`,1);g.map=[t,t+1];let _=e.push(`tr_open`,`tr`,1),v;_.map=[t,t+1];for(let t=0;t<l.length;t++){let n=e.push(`th_open`,`th`,1);u[t]&&(n.attrs=[[`style`,`text-align:`+u[t]]]);let r=e.push(`inline`,``,0);r.content=l[t].trim(),r.children=[],e.push(`th_close`,`th`,-1)}for(e.push(`tr_close`,`tr`,-1),e.push(`thead_close`,`thead`,-1),i=t+2;i<n&&!(e.sCount[i]<e.blkIndent);i++){let r=!1;for(let t=0,a=p.length;t<a;t++)if(p[t](e,i,n,!0)){r=!0;break}if(r||!(c=b3(e,i).trim())||e.sCount[i]-e.blkIndent>=4)break;(l=x3(c)).length&&l[0]===``&&l.shift(),l.length&&l[l.length-1]===``&&l.pop();let a=Math.max(0,d-l.length);if(a>e.env.tableCellBudget)break;if(e.env.tableCellBudget-=a,i===t+2){let n=e.push(`tbody_open`,`tbody`,1);n.map=v=[t+2,0]}let o=e.push(`tr_open`,`tr`,1);o.map=[i,i+1];for(let t=0;t<d;t++){let n=e.push(`td_open`,`td`,1);u[t]&&(n.attrs=[[`style`,`text-align:`+u[t]]]);let r=e.push(`inline`,``,0);r.content=l[t]?l[t].trim():``,r.children=[],e.push(`td_close`,`td`,-1)}e.push(`tr_close`,`tr`,-1)}return v&&(e.push(`tbody_close`,`tbody`,-1),v[1]=i),e.push(`table_close`,`table`,-1),h[1]=i,e.parentType=f,e.line=i,!0}var C3=t((()=>{$()}));function w3(e,t,n){if(e.sCount[t]-e.blkIndent<4)return!1;let r=t+1,i=r;for(;r<n;)if(e.isEmpty(r))r++;else if(e.sCount[r]-e.blkIndent>=4)r++,i=r;else break;e.line=i;let a=e.push(`code_block`,`code`,0);return a.content=e.getLines(t,i,4+e.blkIndent,!1)+`
`,a.map=[t,e.line],!0}function T3(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||i+3>a)return!1;let o=e.src.charCodeAt(i);if(o!==126&&o!==96)return!1;let s=i;i=e.skipChars(i,o);let c=i-s;if(c<3)return!1;let l=e.src.slice(s,i),u=e.src.slice(i,a);if(o===96&&u.indexOf(String.fromCharCode(o))>=0)return!1;if(r)return!0;let d=t,f=!1;for(;!(++d>=n||(i=s=e.bMarks[d]+e.tShift[d],a=e.eMarks[d],i<a&&e.sCount[d]<e.blkIndent));)if(e.src.charCodeAt(i)===o&&!(e.sCount[d]-e.blkIndent>=4)&&!((i=e.skipChars(i,o))-s<c)&&!((i=e.skipSpaces(i))<a)){f=!0;break}c=e.sCount[t],e.line=d+ +!!f;let p=e.push(`fence`,`code`,0);return p.info=u,p.content=e.getLines(t+1,d,c,!0),p.markup=l,p.map=[t,e.line],!0}function E3(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t],o=e.lineMax;if(e.sCount[t]-e.blkIndent>=4||e.src.charCodeAt(i)!==62)return!1;if(r)return!0;let s=[],c=[],l=[],u=[],d=e.md.block.ruler.getRules(`blockquote`),f=e.parentType;e.parentType=`blockquote`;let p=!1,m;for(m=t;m<n;m++){let t=e.sCount[m]<e.blkIndent;if(i=e.bMarks[m]+e.tShift[m],a=e.eMarks[m],i>=a)break;if(e.src.charCodeAt(i++)===62&&!t){let t=e.sCount[m]+1,n,r;e.src.charCodeAt(i)===32?(i++,t++,r=!1,n=!0):e.src.charCodeAt(i)===9?(n=!0,(e.bsCount[m]+t)%4==3?(i++,t++,r=!1):r=!0):n=!1;let o=t;for(s.push(e.bMarks[m]),e.bMarks[m]=i;i<a;){let t=e.src.charCodeAt(i);if(Q(t))t===9?o+=4-(o+e.bsCount[m]+ +!!r)%4:o++;else break;i++}p=i>=a,c.push(e.bsCount[m]),e.bsCount[m]=e.sCount[m]+1+ +!!n,l.push(e.sCount[m]),e.sCount[m]=o-t,u.push(e.tShift[m]),e.tShift[m]=i-e.bMarks[m];continue}if(p)break;let r=!1;for(let t=0,i=d.length;t<i;t++)if(d[t](e,m,n,!0)){r=!0;break}if(r){e.lineMax=m,e.blkIndent!==0&&(s.push(e.bMarks[m]),c.push(e.bsCount[m]),u.push(e.tShift[m]),l.push(e.sCount[m]),e.sCount[m]-=e.blkIndent);break}s.push(e.bMarks[m]),c.push(e.bsCount[m]),u.push(e.tShift[m]),l.push(e.sCount[m]),e.sCount[m]=-1}let h=e.blkIndent;e.blkIndent=0;let g=e.push(`blockquote_open`,`blockquote`,1);g.markup=`>`;let _=[t,0];g.map=_,e.md.block.tokenize(e,t,m);let v=e.push(`blockquote_close`,`blockquote`,-1);v.markup=`>`,e.lineMax=o,e.parentType=f,_[1]=e.line;for(let n=0;n<u.length;n++)e.bMarks[n+t]=s[n],e.tShift[n+t]=u[n],e.sCount[n+t]=l[n],e.bsCount[n+t]=c[n];return e.blkIndent=h,!0}var e6=t((()=>{$()}));function t6(e,t,n,r){let i=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let a=e.bMarks[t]+e.tShift[t],o=e.src.charCodeAt(a++);if(o!==42&&o!==45&&o!==95)return!1;let s=1;for(;a<i;){let t=e.src.charCodeAt(a++);if(t!==o&&!Q(t))return!1;t===o&&s++}if(s<3)return!1;if(r)return!0;e.line=t+1;let c=e.push(`hr`,`hr`,0);return c.map=[t,e.line],c.markup=Array(s+1).join(String.fromCharCode(o)),!0}var n6=t((()=>{$()}));function r6(e,t){let n=e.eMarks[t],r=e.bMarks[t]+e.tShift[t],i=e.src.charCodeAt(r++);return i!==42&&i!==45&&i!==43||r<n&&!Q(e.src.charCodeAt(r))?-1:r}function i6(e,t){let n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t],i=n;if(i+1>=r)return-1;let a=e.src.charCodeAt(i++);if(a<48||a>57)return-1;for(;;){if(i>=r)return-1;if((a=e.src.charCodeAt(i++))>=48&&a<=57){if(i-n>=10)return-1}else{if(a===41||a===46)break;return-1}}return i<r&&(a=e.src.charCodeAt(i),!Q(a))?-1:i}function a6(e,t){let n=e.level+2;for(let r=t+2,i=e.tokens.length-2;r<i;r++)e.tokens[r].level===n&&e.tokens[r].type===`paragraph_open`&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function o6(e,t,n,r){let i,a,o,s,c=t,l=!0;if(e.sCount[c]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[c]-e.listIndent>=4&&e.sCount[c]<e.blkIndent)return!1;let u=!1,d,f,p;if(r&&e.parentType===`paragraph`&&e.sCount[c]>=e.blkIndent&&(u=!0),(p=i6(e,c))>=0){if(d=!0,o=e.bMarks[c]+e.tShift[c],f=Number(e.src.slice(o,p-1)),u&&f!==1)return!1}else if((p=r6(e,c))>=0)d=!1;else return!1;if(u&&e.skipSpaces(p)>=e.eMarks[c])return!1;if(r)return!0;let m=e.src.charCodeAt(p-1),h=e.tokens.length;d?(s=e.push(`ordered_list_open`,`ol`,1),f!==1&&(s.attrs=[[`start`,f]])):s=e.push(`bullet_list_open`,`ul`,1);let g=[c,0];s.map=g,s.markup=String.fromCharCode(m);let _=!1,v=e.md.block.ruler.getRules(`list`),y=e.parentType;for(e.parentType=`list`;c<n;){a=p,i=e.eMarks[c];let t=e.sCount[c]+p-(e.bMarks[c]+e.tShift[c]),r=t;for(;a<i;){let t=e.src.charCodeAt(a);if(t===9)r+=4-(r+e.bsCount[c])%4;else if(t===32)r++;else break;a++}let u=a,f;(f=u>=i?1:r-t)>4&&(f=1);let h=t+f;s=e.push(`list_item_open`,`li`,1),s.markup=String.fromCharCode(m);let g=[c,0];s.map=g,d&&(s.info=e.src.slice(o,p-1));let y=e.tight,b=e.tShift[c],x=e.sCount[c],ee=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=h,e.tight=!0,e.tShift[c]=u-e.bMarks[c],e.sCount[c]=r,u>=i&&e.isEmpty(c+1)?e.line=Math.min(e.line+2,n):e.md.block.tokenize(e,c,n,!0),(!e.tight||_)&&(l=!1),_=e.line-c>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=ee,e.tShift[c]=b,e.sCount[c]=x,e.tight=y,s=e.push(`list_item_close`,`li`,-1),s.markup=String.fromCharCode(m),c=e.line,g[1]=c,c>=n||e.sCount[c]<e.blkIndent||e.sCount[c]-e.blkIndent>=4)break;let S=!1;for(let t=0,r=v.length;t<r;t++)if(v[t](e,c,n,!0)){S=!0;break}if(S)break;if(d){if((p=i6(e,c))<0)break;o=e.bMarks[c]+e.tShift[c]}else if((p=r6(e,c))<0)break;if(m!==e.src.charCodeAt(p-1))break}return s=d?e.push(`ordered_list_close`,`ol`,-1):e.push(`bullet_list_close`,`ul`,-1),s.markup=String.fromCharCode(m),g[1]=c,e.line=c,e.parentType=y,l&&a6(e,h),!0}var s6=t((()=>{$()}));function c6(e){let t=e.length;for(let n=0;n<e.length-1;n++){let r=e.charCodeAt(n);if(r<55296||r>56319)continue;let i=e.charCodeAt(n+1);i>=56320&&i<=57343&&(t--,n++)}return t}function l6(e,t){return Math.min(e.eMarks[t]+1,e.src.length)}function u6(e,t){let n=e.lineMax;if(t>=n||e.isEmpty(t))return-1;let r=!1;if(e.sCount[t]-e.blkIndent>3&&(r=!0),e.sCount[t]<0&&(r=!0),!r){let r=e.md.block.ruler.getRules(`reference`),i=e.parentType;e.parentType=`reference`;let a=!1;for(let i=0,o=r.length;i<o;i++)if(r[i](e,t,n,!0)){a=!0;break}if(e.parentType=i,a)return-1}return e.bMarks[t]+e.tShift[t]}function d6(e,t,n,r){let i=e.src,a=e.bMarks[t]+e.tShift[t],o=t+1;if(e.sCount[t]-e.blkIndent>=4||i.charCodeAt(a)!==91)return!1;let s=l6(e,t),c=``,l=-1,u=++a;for(;a<s;){if(c.length+a-u>f6*2)return!1;let t=i.charCodeAt(a);if(t===91)return!1;if(t===93){l=a;break}if(t===92&&(t=i.charCodeAt(++a)),t===10&&a<s){let t=u6(e,o);if(t<0)return!1;c+=i.slice(u,s),a=u=t,s=l6(e,o++)}else a++}if(l<0||i.charCodeAt(l+1)!==58||(c+=i.slice(u,l)).length>f6&&c6(c)>f6)return!1;for(a=l+2;a<s;){let t=i.charCodeAt(a);if(t===10){let t=u6(e,o);if(t<0)break;a=t,s=l6(e,o++)}else if(Q(t))a++;else break}let d=e.md.helpers.parseLinkDestination(i,a,s);if(!d.ok)return!1;let f=e.md.normalizeLink(d.str);if(!e.md.validateLink(f))return!1;a=d.pos;let p=a,m=s,h=o;for(;a<s;){let t=i.charCodeAt(a);if(t===10){let t=u6(e,o);if(t<0)break;a=t,s=l6(e,o++)}else if(Q(t))a++;else break}let g=a,_=e.md.helpers.parseLinkTitle(i,a,s),v;for(;_.can_continue;){let t=u6(e,o);if(t<0)break;a=t,s=l6(e,o++),_=e.md.helpers.parseLinkTitle(i,a,s,_)}for(g!==p&&_.ok?(v=_.str,a=_.pos):(v=``,a=p,s=m,o=h);a<s&&Q(i.charCodeAt(a));)a++;if(a<s&&i.charCodeAt(a)!==10&&v)for(v=``,a=p,s=m,o=h;a<s&&Q(i.charCodeAt(a));)a++;if(a<s&&i.charCodeAt(a)!==10)return!1;let y=f2(c);return y?(r||(e.env.references===void 0&&(e.env.references={}),e.env.references[y]===void 0&&(e.env.references[y]={title:v,href:f}),e.line=o),!0):!1}var f6,p6=t((()=>{$(),f6=999})),m6,h6=t((()=>{m6=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`)})),g6,_6,v6,y6,b6,x6,S6=t((()=>{g6=`[a-zA-Z_:][a-zA-Z0-9:._-]*`,_6=`(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*")`,v6=`[ \\t\\n\\r]`,y6=`<[A-Za-z][A-Za-z0-9\\-]*(?:${v6}+${g6}(?:${v6}*=${v6}*${_6})?)*${v6}*\\/?>`,b6=`<\\/[A-Za-z][A-Za-z0-9\\-]*${v6}*>`,RegExp(`^(?:`+y6+`|`+b6+`|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`),x6=RegExp(`^(?:`+y6+`|`+b6+`)`)}));function C6(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(i)!==60)return!1;let o=e.src.slice(i,a),s=0;for(;s<w6.length&&!w6[s][0].test(o);s++);if(s===w6.length)return!1;if(r)return w6[s][2];let c=t+1,l=w6[s][1].test(``);if(!w6[s][1].test(o)){for(;c<n&&!(e.sCount[c]<e.blkIndent&&(l||!e.isEmpty(c)));c++)if(i=e.bMarks[c]+e.tShift[c],a=e.eMarks[c],o=e.src.slice(i,a),w6[s][1].test(o)){o.length!==0&&c++;break}}e.line=c;let u=e.push(`html_block`,``,0);return u.map=[t,c],u.content=e.getLines(t,c,e.blkIndent,!0),!0}var w6,T6=t((()=>{h6(),S6(),w6=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Za-z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[RegExp(`^</?(`+m6.join(`|`)+`)(?=(\\s|/?>|$))`,`i`),/^$/,!0],[RegExp(x6.source+`\\s*$`),/^$/,!1]]}));function E6(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let o=e.src.charCodeAt(i);if(o!==35||i>=a)return!1;let s=1;for(o=e.src.charCodeAt(++i);o===35&&i<a&&s<=6;)s++,o=e.src.charCodeAt(++i);if(s>6||i<a&&!Q(o))return!1;if(r)return!0;a=e.skipSpacesBack(a,i);let c=e.skipCharsBack(a,35,i);c>i&&Q(e.src.charCodeAt(c-1))&&(a=c),e.line=t+1;let l=e.push(`heading_open`,`h`+String(s),1);l.markup=`########`.slice(0,s),l.map=[t,e.line];let u=e.push(`inline`,``,0);u.content=m2(e.src.slice(i,a)),u.map=[t,e.line],u.children=[];let d=e.push(`heading_close`,`h`+String(s),-1);return d.markup=`########`.slice(0,s),!0}var eb=t((()=>{$()}));function tb(e,t,n){let r=e.md.block.ruler.getRules(`paragraph`);if(e.sCount[t]-e.blkIndent>=4)return!1;let i=e.parentType;e.parentType=`paragraph`;let a=0,o,s=t+1;for(;s<n&&!e.isEmpty(s);s++){if(e.sCount[s]-e.blkIndent>3)continue;if(e.sCount[s]>=e.blkIndent){let t=e.bMarks[s]+e.tShift[s],n=e.eMarks[s];if(t<n&&((o=e.src.charCodeAt(t))===45||o===61)&&(t=e.skipChars(t,o),(t=e.skipSpaces(t))>=n)){a=o===61?1:2;break}}if(e.sCount[s]<0)continue;let t=!1;for(let i=0,a=r.length;i<a;i++)if(r[i](e,s,n,!0)){t=!0;break}if(t)break}if(!a)return e.parentType=i,!1;let c=m2(e.getLines(t,s,e.blkIndent,!1));e.line=s+1;let l=e.push(`heading_open`,`h`+String(a),1);l.markup=String.fromCharCode(o),l.map=[t,e.line];let u=e.push(`inline`,``,0);u.content=c,u.map=[t,e.line-1],u.children=[];let d=e.push(`heading_close`,`h`+String(a),-1);return d.markup=String.fromCharCode(o),e.parentType=i,!0}var nb=t((()=>{$()}));function rb(e,t,n){let r=e.md.block.ruler.getRules(`paragraph`),i=e.parentType,a=t+1;for(e.parentType=`paragraph`;a<n&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3||e.sCount[a]<0)continue;let t=!1;for(let i=0,o=r.length;i<o;i++)if(r[i](e,a,n,!0)){t=!0;break}if(t)break}let o=m2(e.getLines(t,a,e.blkIndent,!1));e.line=a;let s=e.push(`paragraph_open`,`p`,1);s.map=[t,e.line];let c=e.push(`inline`,``,0);return c.content=o,c.map=[t,e.line],c.children=[],e.push(`paragraph_close`,`p`,-1),e.parentType=i,!0}var ib=t((()=>{$()}));function ab(){this.ruler=new s4;for(let e=0;e<ob.length;e++)this.ruler.push(ob[e][0],ob[e][1],{alt:(ob[e][2]||[]).slice()})}var ob,sb=t((()=>{c4(),y3(),C3(),e6(),n6(),s6(),p6(),T6(),eb(),nb(),ib(),ob=[[`table`,S3,[`paragraph`,`reference`]],[`code`,w3],[`fence`,T3,[`paragraph`,`reference`,`blockquote`,`list`]],[`blockquote`,E3,[`paragraph`,`reference`,`blockquote`,`list`]],[`hr`,t6,[`paragraph`,`reference`,`blockquote`,`list`]],[`list`,o6,[`paragraph`,`reference`,`blockquote`]],[`reference`,d6],[`html_block`,C6,[`paragraph`,`reference`,`blockquote`]],[`heading`,E6,[`paragraph`,`reference`,`blockquote`]],[`lheading`,tb],[`paragraph`,rb]],ab.prototype.tokenize=function(e,t,n){let r=this.ruler.getRules(``),i=r.length,a=e.md.options.maxNesting,o=t,s=!1;for(;o<n&&(e.line=o=e.skipEmptyLines(o),!(o>=n||e.sCount[o]<e.blkIndent));){if(e.level>=a){e.line=n;break}let t=e.line,c=!1;for(let a=0;a<i;a++)if(c=r[a](e,o,n,!1)){if(t>=e.line)throw Error(`block rule didn't increment state.line`);break}if(!c)throw Error(`none of the block rules matched`);e.tight=!s,e.isEmpty(e.line-1)&&(s=!0),(o=e.line)<n&&e.isEmpty(o)&&(s=!0,o++,e.line=o)}},ab.prototype.parse=function(e,t,n,r){if(!e)return;let i=new this.State(e,t,n,r);this.tokenize(i,i.line,i.lineMax)},ab.prototype.State=v3}));function cb(e,t,n,r){this.src=e,this.env=n,this.md=t,this.tokens=r,this.tokens_meta=Array(r.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending=``,this.pendingLevel=0,this.cache={},this.linkLabelEnds=void 0,this.imageLabelEnds=void 0,this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.htmlCommentEnd=e.length,this.htmlCdataEnd=e.length,this.htmlPiEnd=e.length,this.htmlDeclarationEnd=e.length,this.linkLevel=0}var lb=t((()=>{u4(),$(),cb.prototype.pushPending=function(){let e=new l4(`text`,``,0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending=``,e},cb.prototype.push=function(e,t,n){this.pending&&this.pushPending();let r=new l4(e,t,n),i=null;return n<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,n>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],i={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(i),r},cb.prototype.scanDelims=function(e,t){let n=this.posMax,r=this.src.charCodeAt(e),i;if(e===0)i=32;else if(e===1)((i=this.src.charCodeAt(0))&63488)==55296&&(i=65533);else if(((i=this.src.charCodeAt(e-1))&64512)==56320){let t=this.src.charCodeAt(e-2);i=(t&64512)==55296?65536+(t-55296<<10)+(i-56320):65533}else(i&64512)==55296&&(i=65533);let a=e;for(;a<n&&this.src.charCodeAt(a)===r;)a++;let o=a-e,s=a<n?this.src.charCodeAt(a):32;if((s&64512)==55296){let e=this.src.charCodeAt(a+1);s=(e&64512)==56320?65536+(s-55296<<10)+(e-56320):65533}else(s&64512)==56320&&(s=65533);let c=d2(i)||u2(i),l=d2(s)||u2(s),u=c2(i),d=c2(s),f=!d&&(!l||u||c),p=!u&&(!c||d||l);return{can_open:f&&(t||!p||c),can_close:p&&(t||!f||l),length:o}},cb.prototype.Token=l4}));function ub(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function db(e,t){let n=e.pos;for(;n<e.posMax&&!ub(e.src.charCodeAt(n));)n++;return n!==e.pos&&(t||(e.pending+=e.src.slice(e.pos,n)),e.pos=n,!0)}function fb(e){return e>=65&&e<=90||e>=97&&e<=122}function pb(e){return e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===45||e===46}function mb(e,t){if(t||!e.md.options.linkify||e.linkLevel>0)return!1;let n=e.pos,r=e.posMax;if(n+3>r||e.src.charCodeAt(n)!==58||e.src.charCodeAt(n+1)!==47||e.src.charCodeAt(n+2)!==47)return!1;let i=n-Math.min(10,e.pending.length,n),a=n;for(;a>i&&pb(e.src.charCodeAt(a-1));)a--;if(a===n||!fb(e.src.charCodeAt(a)))return!1;let o=n-a,s=e.md.linkify.matchAtStart(e.src.slice(a,r));if(!s)return!1;let c=s.url;if(c.length<=o)return!1;let l=c.length;for(;l>0&&c.charCodeAt(l-1)===42;)l--;l!==c.length&&(c=c.slice(0,l));let u=e.md.normalizeLink(c);if(!e.md.validateLink(u))return!1;e.pending=e.pending.slice(0,-o);let d=e.push(`link_open`,`a`,1);d.attrs=[[`href`,u]],d.markup=`linkify`,d.info=`auto`;let f=e.push(`text`,``,0);f.content=e.md.normalizeLinkText(c);let p=e.push(`link_close`,`a`,-1);return p.markup=`linkify`,p.info=`auto`,e.pos+=c.length-o,!0}function hb(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==10)return!1;let r=e.pending.length-1,i=e.posMax;if(!t){if(r>=0&&e.pending.charCodeAt(r)===32){if(r>=1&&e.pending.charCodeAt(r-1)===32){let t=r-1;for(;t>=1&&e.pending.charCodeAt(t-1)===32;)t--;e.pending=e.pending.slice(0,t),e.push(`hardbreak`,`br`,0)}else e.pending=e.pending.slice(0,-1),e.push(`softbreak`,`br`,0)}else e.push(`softbreak`,`br`,0)}for(n++;n<i&&Q(e.src.charCodeAt(n));)n++;return e.pos=n,!0}var gb=t((()=>{$()}));function _b(e,t){let n=e.pos,r=e.posMax;if(e.src.charCodeAt(n)!==92||++n>=r)return!1;let i=e.src.charCodeAt(n);if(i===10){for(t||e.push(`hardbreak`,`br`,0),n++;n<r&&(i=e.src.charCodeAt(n),Q(i));)n++;return e.pos=n,!0}if(i===32){if(!t){let t=e.push(`text_special`,``,0);t.content=`\\`,t.markup=`\\`,t.info=`escape`}return e.pos=n,!0}let a=e.src[n];if(i>=55296&&i<=56319&&n+1<r){let t=e.src.charCodeAt(n+1);t>=56320&&t<=57343&&(a+=e.src[n+1],n++)}let o=`\\`+a;if(!t){let t=e.push(`text_special`,``,0);t.content=i<256&&vb[i]!==0?a:o,t.markup=o,t.info=`escape`}return e.pos=n+1,!0}var vb,yb=t((()=>{$(),vb=[];for(let e=0;e<256;e++)vb.push(0);`\\!"#$%&'()*+,./:;<=>?@[]^_\`{|}~-`.split(``).forEach(function(e){vb[e.charCodeAt(0)]=1})}));function bb(e){let t={},n=0;for(;(n=e.indexOf("`",n))!==-1;){let r=n;for(;e.charCodeAt(++n)===96;);t[n-r]=r}return t}function xb(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==96)return!1;let r=e.posMax,i=n+1;for(;i<r&&e.src.charCodeAt(i)===96;)i++;let a=e.src.slice(n,i),o=a.length;if(e.backticksScanned||=(e.backticks=bb(e.src),!0),(e.backticks[o]??-1)>=i){let n=i,s;for(;(s=e.src.indexOf("`",n))!==-1&&s<r;){for(n=s+1;e.src.charCodeAt(n)===96;)n++;if(n>r)break;if(n-s===o){if(!t){let t=e.push(`code_inline`,`code`,0);t.markup=a,t.content=e.src.slice(i,s).replace(/\n/g,` `).replace(/^ (.+) $/,`$1`)}return e.pos=n,!0}}}return t||(e.pending+=a),e.pos=i,!0}function Sb(e,t){let n=e.pos,r=e.src.charCodeAt(n);if(t||r!==126)return!1;let i=e.scanDelims(e.pos,!0),a=i.length,o=String.fromCharCode(r),s;if(a<2)return!1;a%2&&(s=e.push(`text`,``,0),s.content=o,a--);for(let t=0;t<a;t+=2)s=e.push(`text`,``,0),s.content=o+o,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close});return e.pos+=i.length,!0}function Cb(e,t){let n,r=[],i=t.length;for(let a=0;a<i;a++){let i=t[a];if(i.marker!==126||i.end===-1)continue;let o=t[i.end];n=e.tokens[i.token],n.type=`s_open`,n.tag=`s`,n.nesting=1,n.markup=`~~`,n.content=``,n=e.tokens[o.token],n.type=`s_close`,n.tag=`s`,n.nesting=-1,n.markup=`~~`,n.content=``,e.tokens[o.token-1].type===`text`&&e.tokens[o.token-1].content===`~`&&r.push(o.token-1)}for(;r.length;){let t=r.pop(),i=t+1;for(;i<e.tokens.length&&e.tokens[i].type===`s_close`;)i++;i--,t!==i&&(n=e.tokens[i],e.tokens[i]=e.tokens[t],e.tokens[t]=n)}}function wb(e){let t=e.tokens_meta,n=e.tokens_meta.length;Cb(e,e.delimiters);for(let r=0;r<n;r++)t[r]&&t[r].delimiters&&Cb(e,t[r].delimiters)}var Tb,Eb=t((()=>{Tb={tokenize:Sb,postProcess:wb}}));function e8(e,t){let n=e.pos,r=e.src.charCodeAt(n);if(t||r!==95&&r!==42)return!1;let i=e.scanDelims(e.pos,r===42);for(let t=0;t<i.length;t++){let t=e.push(`text`,``,0);t.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:i.length,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close})}return e.pos+=i.length,!0}function t8(e,t){let n=t.length;for(let r=n-1;r>=0;r--){let n=t[r];if(n.marker!==95&&n.marker!==42||n.end===-1)continue;let i=t[n.end],a=r>0&&t[r-1].end===n.end+1&&t[r-1].marker===n.marker&&t[r-1].token===n.token-1&&t[n.end+1].token===i.token+1,o=String.fromCharCode(n.marker),s=e.tokens[n.token];s.type=a?`strong_open`:`em_open`,s.tag=a?`strong`:`em`,s.nesting=1,s.markup=a?o+o:o,s.content=``;let c=e.tokens[i.token];c.type=a?`strong_close`:`em_close`,c.tag=a?`strong`:`em`,c.nesting=-1,c.markup=a?o+o:o,c.content=``,a&&(e.tokens[t[r-1].token].content=``,e.tokens[t[n.end+1].token].content=``,r--)}}function n8(e){let t=e.tokens_meta,n=e.tokens_meta.length;t8(e,e.delimiters);for(let r=0;r<n;r++)t[r]&&t[r].delimiters&&t8(e,t[r].delimiters)}var r8,i8=t((()=>{r8={tokenize:e8,postProcess:n8}}));function a8(e,t){let n,r,i,a,o=``,s=``,c=e.pos,l=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;let u=e.pos,d=e.posMax,f=e.pos+1,p=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(p<0)return!1;let m=p+1;if(m<d&&e.src.charCodeAt(m)===40){for(l=!1,m++;m<d&&(n=e.src.charCodeAt(m),Q(n)||n===10);m++);if(m>=d)return!1;if(c=m,(i=e.md.helpers.parseLinkDestination(e.src,m,e.posMax)).ok){for(o=e.md.normalizeLink(i.str),e.md.validateLink(o)?m=i.pos:o=``,c=m;m<d&&(n=e.src.charCodeAt(m),Q(n)||n===10);m++);if(i=e.md.helpers.parseLinkTitle(e.src,m,e.posMax),m<d&&c!==m&&i.ok)for(s=i.str,m=i.pos;m<d&&(n=e.src.charCodeAt(m),Q(n)||n===10);m++);}(m>=d||e.src.charCodeAt(m)!==41)&&(l=!0),m++}if(l){if(e.env.references===void 0)return!1;if(m<d&&e.src.charCodeAt(m)===91){let t=m+1,i=!1;for(let a=0;t<d&&a<=999&&(n=e.src.charCodeAt(t),i||n!==91);a++){if(!i&&n===93){r=e.src.slice(m+1,t),m=t+1;break}if(i=!i&&n===92,t++,n>=55296&&n<=56319&&t<d){let n=e.src.charCodeAt(t);n>=56320&&n<=57343&&t++}}}if(r===void 0&&(m=p+1),!r){if(p-f>1998)return!1;if(p-f>999){let t=0;for(let n=f;n<p;n++){if(++t>999)return!1;e.src.codePointAt(n)>65535&&n++}}r=e.src.slice(f,p)}if(!(a=e.env.references[f2(r)]))return e.pos=u,!1;if(o=a.href,s=a.title,e.env.referenceBudget!==void 0){let n=o.length+(s?.length??0);if(n>e.env.referenceBudget)return e.pos=u,!1;t||(e.env.referenceBudget-=n)}}if(!t){e.pos=f,e.posMax=p;let t=e.push(`link_open`,`a`,1),n=[[`href`,o]];t.attrs=n,s&&n.push([`title`,s]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push(`link_close`,`a`,-1)}return e.pos=m,e.posMax=d,!0}var o8=t((()=>{$()}));function s8(e,t){let n,r,i,a,o,s,c,l=``,u=e.pos,d=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;let f=e.pos+2,p=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(p<0)return!1;if((i=p+1)<d&&e.src.charCodeAt(i)===40){for(i++;i<d&&(n=e.src.charCodeAt(i),Q(n)||n===10);i++);if(i>=d)return!1;for(c=i,(o=e.md.helpers.parseLinkDestination(e.src,i,e.posMax)).ok&&(l=e.md.normalizeLink(o.str),e.md.validateLink(l)?i=o.pos:l=``),c=i;i<d&&(n=e.src.charCodeAt(i),Q(n)||n===10);i++);if(o=e.md.helpers.parseLinkTitle(e.src,i,e.posMax),i<d&&c!==i&&o.ok)for(s=o.str,i=o.pos;i<d&&(n=e.src.charCodeAt(i),Q(n)||n===10);i++);else s=``;if(i>=d||e.src.charCodeAt(i)!==41)return e.pos=u,!1;i++}else{if(e.env.references===void 0)return!1;if(i<d&&e.src.charCodeAt(i)===91){let t=i+1,a=!1;for(let o=0;t<d&&o<=999&&(n=e.src.charCodeAt(t),a||n!==91);o++){if(!a&&n===93){r=e.src.slice(i+1,t),i=t+1;break}if(a=!a&&n===92,t++,n>=55296&&n<=56319&&t<d){let n=e.src.charCodeAt(t);n>=56320&&n<=57343&&t++}}}if(!r){if(p-f>1998)return!1;if(p-f>999){let t=0;for(let n=f;n<p;n++){if(++t>999)return!1;e.src.codePointAt(n)>65535&&n++}}r=e.src.slice(f,p)}if(!(a=e.env.references[f2(r)]))return e.pos=u,!1;if(l=a.href,s=a.title,e.env.referenceBudget!==void 0){let n=l.length+(s?.length??0);if(n>e.env.referenceBudget)return e.pos=u,!1;t||(e.env.referenceBudget-=n)}}if(!t){let t=e.push(`image`,`img`,0),n=[[`src`,l],[`alt`,``]];if(t.attrs=n,t.children=[],t.content=e.src.slice(f,p),f<p){let{tokens:n,tokens_meta:r,delimiters:i,_prev_delimiters:a,level:o,linkLevel:s}=e;e.pos=f,e.posMax=p,e.tokens=t.children,e.tokens_meta=[],e.delimiters=[],e._prev_delimiters=[],e.level=e.pendingLevel=0,e.linkLevel=0,e.md.inline.tokenize(e);for(let t of e.md.inline.ruler2.getRules(``))t(e);e.tokens=n,e.tokens_meta=r,e.delimiters=i,e._prev_delimiters=a,e.level=e.pendingLevel=o,e.linkLevel=s}s&&n.push([`title`,s])}return e.pos=i,e.posMax=d,!0}var c8=t((()=>{$()}));function l8(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==60)return!1;let r=e.pos,i=e.posMax;for(;;){if(++n>=i)return!1;let t=e.src.charCodeAt(n);if(t===60)return!1;if(t===62)break}let a=e.src.slice(r+1,n);if(d8.test(a)){let n=e.md.normalizeLink(a);if(!e.md.validateLink(n))return!1;if(!t){let t=e.push(`link_open`,`a`,1);t.attrs=[[`href`,n]],t.markup=`autolink`,t.info=`auto`;let r=e.push(`text`,``,0);r.content=e.md.normalizeLinkText(a);let i=e.push(`link_close`,`a`,-1);i.markup=`autolink`,i.info=`auto`}return e.pos+=a.length+2,!0}if(u8.test(a)){let n=e.md.normalizeLink(`mailto:`+a);if(!e.md.validateLink(n))return!1;if(!t){let t=e.push(`link_open`,`a`,1);t.attrs=[[`href`,n]],t.markup=`autolink`,t.info=`auto`;let r=e.push(`text`,``,0);r.content=e.md.normalizeLinkText(a);let i=e.push(`link_close`,`a`,-1);i.markup=`autolink`,i.info=`auto`}return e.pos+=a.length+2,!0}return!1}var u8,d8,f8=t((()=>{u8=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,d8=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/}));function p8(e){return/^<a[>\s]/i.test(e)}function m8(e){return/^<\/a\s*>/i.test(e)}function h8(e){let t=e|32;return t>=97&&t<=122}function g8(e,t){let n=e.src;if(n.startsWith(`<!--`,t)){let r=t+4;if(n.startsWith(`>`,r))return r+1;if(n.startsWith(`->`,r))return r+2;if(r>e.htmlCommentEnd)return-1;let i=n.indexOf(`-->`,r);if(i>=0)return i+3;e.htmlCommentEnd=n.lastIndexOf(`-->`,r-1)}else if(n.startsWith(`<![CDATA[`,t)){let r=t+9;if(r>e.htmlCdataEnd)return-1;let i=n.indexOf(`]]>`,r);if(i>=0)return i+3;e.htmlCdataEnd=n.lastIndexOf(`]]>`,r-1)}else if(n.charCodeAt(t+1)===63){let r=t+2;if(r>e.htmlPiEnd)return-1;let i=n.indexOf(`?>`,r);if(i>=0)return i+2;e.htmlPiEnd=n.lastIndexOf(`?>`,r-1)}else if(h8(n.charCodeAt(t+2))){let r=t+3;if(r>e.htmlDeclarationEnd)return-1;let i=n.indexOf(`>`,r);if(i>=0)return i+1;e.htmlDeclarationEnd=n.lastIndexOf(`>`,r-1)}return-1}function _8(e,t){if(!e.md.options.html)return!1;let n=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=n)return!1;let i,a=e.src.charCodeAt(r+1);if(a===33||a===63)i=g8(e,r);else if(a===47||h8(a)){let t=e.src.slice(r).match(x6);i=t?r+t[0].length:-1}else return!1;if(i<0)return!1;if(!t){let t=e.push(`html_inline`,``,0);t.content=e.src.slice(r,i),p8(t.content)&&e.linkLevel++,m8(t.content)&&e.linkLevel--}return e.pos=i,!0}var v8=t((()=>{S6()}));function y8(e,t){let n=e.pos,r=e.posMax;if(e.src.charCodeAt(n)!==38||n+1>=r)return!1;if(e.src.charCodeAt(n+1)===35){let r=e.src.slice(n).match(b8);if(r){if(!t){let t=r[1][0].toLowerCase()===`x`?parseInt(r[1].slice(1),16):parseInt(r[1],10),n=e.push(`text_special`,``,0);n.content=e2(t)?t2(t):t2(65533),n.markup=r[0],n.info=`entity`}return e.pos+=r[0].length,!0}}else{let r=e.src.slice(n).match(x8);if(r){let n=py(r[0]);if(n!==r[0]){if(!t){let t=e.push(`text_special`,``,0);t.content=n,t.markup=r[0],t.info=`entity`}return e.pos+=r[0].length,!0}}}return!1}var b8,x8,S8=t((()=>{by(),$(),b8=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,x8=/^&([a-z][a-z0-9]{1,31});/i}));function C8(e){let t={},n=e.length;if(!n)return;let r=0,i=-2,a=[];for(let o=0;o<n;o++){let n=e[o];if(a.push(0),(e[r].marker!==n.marker||i!==n.token-1)&&(r=o),i=n.token,n.length=n.length||0,!n.close)continue;t.hasOwnProperty(n.marker)||(t[n.marker]=[-1,-1,-1,-1,-1,-1]);let s=t[n.marker][(n.open?3:0)+n.length%3],c=r-a[r]-1,l=c;for(;c>s;c-=a[c]+1){let t=e[c];if(t.marker===n.marker&&t.open&&t.end<0){let r=!1;if((t.close||n.open)&&(t.length+n.length)%3==0&&(t.length%3!=0||n.length%3!=0)&&(r=!0),!r){let r=c>0&&!e[c-1].open?a[c-1]+1:0;a[o]=o-c+r,a[c]=r,n.open=!1,t.end=o,t.close=!1,l=-1,i=-2;break}}}l!==-1&&(t[n.marker][(n.open?3:0)+(n.length||0)%3]=l)}}function w8(e){let t=e.tokens_meta,n=e.tokens_meta.length;C8(e.delimiters);for(let e=0;e<n;e++)t[e]&&t[e].delimiters&&C8(t[e].delimiters)}function T8(e){let t,n,r=0,i=e.tokens,a=e.tokens.length;for(t=n=0;t<a;t++)i[t].nesting<0&&r--,i[t].level=r,i[t].nesting>0&&r++,i[t].type===`text`&&t+1<a&&i[t+1].type===`text`?i[t+1].content=i[t].content+i[t+1].content:(t!==n&&(i[n]=i[t]),n++);t!==n&&(i.length=n)}function E8(){this.ruler=new s4;for(let e=0;e<ex.length;e++)this.ruler.push(ex[e][0],ex[e][1]);this.ruler2=new s4;for(let e=0;e<tx.length;e++)this.ruler2.push(tx[e][0],tx[e][1])}var ex,tx,nx=t((()=>{c4(),lb(),gb(),yb(),Eb(),i8(),o8(),c8(),f8(),v8(),S8(),ex=[[`text`,db],[`linkify`,mb],[`newline`,hb],[`escape`,_b],[`backticks`,xb],[`strikethrough`,Tb.tokenize],[`emphasis`,r8.tokenize],[`link`,a8],[`image`,s8],[`autolink`,l8],[`html_inline`,_8],[`entity`,y8]],tx=[[`balance_pairs`,w8],[`strikethrough`,Tb.postProcess],[`emphasis`,r8.postProcess],[`fragments_join`,T8]],E8.prototype.skipToken=function(e){let t=e.pos,n=this.ruler.getRules(``),r=n.length,i=e.md.options.maxNesting,a=e.cache;if(a[t]!==void 0){e.pos=a[t];return}let o=!1;if(e.level<i){for(let i=0;i<r;i++)if(e.level++,o=n[i](e,!0),e.level--,o){if(t>=e.pos)throw Error(`inline rule didn't increment state.pos`);break}}else e.pos=e.posMax;o||e.pos++,a[t]=e.pos},E8.prototype.tokenize=function(e){let t=this.ruler.getRules(``),n=t.length,r=e.posMax,i=e.md.options.maxNesting;for(;e.pos<r;){let a=e.pos,o=!1;if(e.level<i){for(let r=0;r<n;r++)if(o=t[r](e,!1)){if(a>=e.pos)throw Error(`inline rule didn't increment state.pos`);break}}if(o){if(e.pos>=r)break}else e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()},E8.prototype.parse=function(e,t,n,r){let i=new this.State(e,t,n,r);this.tokenize(i);let a=this.ruler2.getRules(``),o=a.length;for(let e=0;e<o;e++)a[e](i)},E8.prototype.State=cb}));function rx(e){let t={};e||={},t.src_Any=dv.source,t.src_Cc=pv.source,t.src_Z=xv.source,t.src_P=_v.source,t.src_ZPCc=[t.src_Z,t.src_P,t.src_Cc].join(`|`),t.src_ZCc=[t.src_Z,t.src_Cc].join(`|`);let n=`[><｜]`;return t.src_pseudo_letter=`(?:(?!${n}|${t.src_ZPCc})${t.src_Any})`,t.src_ip4=`(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)`,t.src_auth=`(?:(?:(?!${t.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`,t.src_port=`(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?`,t.src_host_terminator=`(?=$|${n}|${t.src_ZPCc})(?!${e[`---`]?`-(?!--)|`:`-|`}_|:\\d|\\.-|\\.(?!$|${t.src_ZPCc}))`,t.src_path=`(?:[/?#](?:(?!${t.src_ZCc}|${n}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${t.src_ZCc}|\\]).)*\\]|\\((?:(?!${t.src_ZCc}|[)]).)*\\)|\\{(?:(?!${t.src_ZCc}|[}]).)*\\}|\\"(?:(?!${t.src_ZCc}|["]).)+\\"|\\'(?:(?!${t.src_ZCc}|[']).)+\\'|\\'(?=${t.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${t.src_ZCc}|[.]|$)|`+(e[`---`]?`\\-(?!--(?:[^-]|$))(?:-*)|`:`\\-+|`)+`,(?!${t.src_ZCc}|$)|;(?!${t.src_ZCc}|$)|\\!+(?!${t.src_ZCc}|[!]|$)|\\?(?!${t.src_ZCc}|[?]|$))+|\\/)?`,t.src_email_name=`[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}`,t.src_xn=`xn--[a-z0-9\\-]{1,59}`,t.src_domain_root=`(?:`+t.src_xn+`|${t.src_pseudo_letter}{1,63})`,t.src_domain=`(?:(?:${t.src_pseudo_letter})|(?:${t.src_pseudo_letter}(?:-|${t.src_pseudo_letter}){0,61}${t.src_pseudo_letter}))`,t.src_host=`(?:(?:(?:(?:${t.src_domain})\\.)*${t.src_domain}))`,t.tpl_host_fuzzy=`(?:`+t.src_ip4+`|(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%)))`,t.tpl_host_no_ip_fuzzy=`(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%))`,t.src_host_strict=t.src_host+t.src_host_terminator,t.tpl_host_fuzzy_strict=t.tpl_host_fuzzy+t.src_host_terminator,t.src_host_port_strict=t.src_host+t.src_port+t.src_host_terminator,t.tpl_host_port_fuzzy_strict=t.tpl_host_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_port_no_ip_fuzzy_strict=t.tpl_host_no_ip_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_fuzzy_test=`localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${t.src_ZPCc}|>|$))`,t.tpl_email_fuzzy=`(^|${n}|"|\\(|${t.src_ZCc})(${t.src_email_name}@${t.tpl_host_fuzzy_strict})`,t.tpl_link_fuzzy=`(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_fuzzy_strict}${t.src_path})`,t.tpl_link_no_ip_fuzzy=`(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_no_ip_fuzzy_strict}${t.src_path})`,t}var ix=t((()=>{wv()}));function ax(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){t&&Object.keys(t).forEach(function(n){e[n]=t[n]})}),e}function ox(e){return Object.prototype.toString.call(e)}function sx(e){return ox(e)===`[object String]`}function cx(e){return ox(e)===`[object Object]`}function lx(e){return ox(e)===`[object RegExp]`}function ux(e){return ox(e)===`[object Function]`}function dx(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,`\\$&`)}function fx(e){return Object.keys(e||{}).reduce(function(e,t){return e||vx.hasOwnProperty(t)},!1)}function px(e){return function(t,n){let r=t.slice(n);return e.test(r)?r.match(e)[0].length:0}}function mx(){return function(e,t){t.normalize(e)}}function hx(e){let t=e.re=rx(e.__opts__),n=e.__tlds__.slice();function r(e){return e.replace(`%TLDS%`,t.src_tlds)}e.onCompile(),e.__tlds_replaced__||n.push(bx),n.push(t.src_xn),t.src_tlds=n.join(`|`),t.email_fuzzy=RegExp(r(t.tpl_email_fuzzy),`i`),t.email_fuzzy_global=RegExp(r(t.tpl_email_fuzzy),`ig`),t.link_fuzzy=RegExp(r(t.tpl_link_fuzzy),`i`),t.link_fuzzy_global=RegExp(r(t.tpl_link_fuzzy),`ig`),t.link_no_ip_fuzzy=RegExp(r(t.tpl_link_no_ip_fuzzy),`i`),t.link_no_ip_fuzzy_global=RegExp(r(t.tpl_link_no_ip_fuzzy),`ig`),t.host_fuzzy_test=RegExp(r(t.tpl_host_fuzzy_test),`i`);let i=[];function a(e,t){throw Error(`(LinkifyIt) Invalid schema "${e}": ${t}`)}e.__compiled__={},Object.keys(e.__schemas__).forEach(function(t){let n=e.__schemas__[t];if(n===null)return;let r={validate:null,link:null};e.__compiled__[t]=r,cx(n)?(lx(n.validate)?r.validate=px(n.validate):ux(n.validate)?r.validate=n.validate:a(t,n),ux(n.normalize)?r.normalize=n.normalize:n.normalize?a(t,n):r.normalize=mx()):sx(n)?i.push(t):a(t,n)}),i.forEach(function(t){e.__compiled__[e.__schemas__[t]]&&(e.__compiled__[t].validate=e.__compiled__[e.__schemas__[t]].validate,e.__compiled__[t].normalize=e.__compiled__[e.__schemas__[t]].normalize)}),e.__compiled__[``]={validate:null,normalize:mx()};let o=Object.keys(e.__compiled__).filter(function(t){return t.length>0&&e.__compiled__[t]}).map(dx).join(`|`);e.re.schema_test=RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${o})`,`i`),e.re.schema_search=RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${o})`,`ig`),e.re.schema_at_start=RegExp(`^${e.re.schema_search.source}`,`i`),e.re.pretest=RegExp(`(${e.re.schema_test.source})|(${e.re.host_fuzzy_test.source})|@`,`i`)}function gx(e,t,n,r){let i=e.slice(n,r);this.schema=t.toLowerCase(),this.index=n,this.lastIndex=r,this.raw=i,this.text=i,this.url=i}function _x(e,t){if(!(this instanceof _x))return new _x(e,t);t||fx(e)&&(t=e,e={}),this.__opts__=ax({},vx,t),this.__schemas__=ax({},yx,e),this.__compiled__={},this.__tlds__=xx,this.__tlds_replaced__=!1,this.re={},hx(this)}var vx,yx,bx,xx,Sx=t((()=>{ix(),vx={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1},yx={"http:":{validate:function(e,t,n){let r=e.slice(t);return n.re.http||(n.re.http=RegExp(`^\\/\\/${n.re.src_auth}${n.re.src_host_port_strict}${n.re.src_path}`,`i`)),n.re.http.test(r)?r.match(n.re.http)[0].length:0}},"https:":`http:`,"ftp:":`http:`,"//":{validate:function(e,t,n){if(t>=3&&(e[t-3]===`:`||e[t-3]===`/`))return 0;let r=e.slice(t);return n.re.no_http||(n.re.no_http=RegExp(`^`+n.re.src_auth+`(?:localhost|(?:(?:${n.re.src_domain})\\.)+${n.re.src_domain_root})`+n.re.src_port+n.re.src_host_terminator+n.re.src_path,`i`)),n.re.no_http.test(r)?r.match(n.re.no_http)[0].length:0}},"mailto:":{validate:function(e,t,n){let r=e.slice(t);return n.re.mailto||(n.re.mailto=RegExp(`^${n.re.src_email_name}@${n.re.src_host_strict}`,`i`)),n.re.mailto.test(r)?r.match(n.re.mailto)[0].length:0}}},bx=`a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]`,xx=`biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф`.split(`|`),_x.prototype.add=function(e,t){return this.__schemas__[e]=t,hx(this),this},_x.prototype.set=function(e){return this.__opts__=ax(this.__opts__,e),this},_x.prototype.test=function(e){if(!e.length)return!1;let t,n;if(this.re.schema_test.test(e)){for(n=this.re.schema_search,n.lastIndex=0;(t=n.exec(e))!==null;)if(this.testSchemaAt(e,t[2],n.lastIndex))return!0}return!!(this.__opts__.fuzzyLink&&this.__compiled__[`http:`]&&e.search(this.re.host_fuzzy_test)>=0&&e.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy)!==null||this.__opts__.fuzzyEmail&&this.__compiled__[`mailto:`]&&e.indexOf(`@`)>=0&&e.match(this.re.email_fuzzy)!==null)},_x.prototype.pretest=function(e){return this.re.pretest.test(e)},_x.prototype.testSchemaAt=function(e,t,n){return this.__compiled__[t.toLowerCase()]?this.__compiled__[t.toLowerCase()].validate(e,n,this):0},_x.prototype.match=function(e){let t=[],n=[],r=[],i=[],a,o,s;function c(e,t){return e?t?e.index===t.index?e.lastIndex>=t.lastIndex?e:t:e.index<t.index?e:t:e:t}if(!e.length)return null;if(this.re.schema_test.test(e))for(s=this.re.schema_search,s.lastIndex=0;(a=s.exec(e))!==null;)(o=this.testSchemaAt(e,a[2],s.lastIndex))&&n.push({schema:a[2],index:a.index+a[1].length,lastIndex:a.index+a[0].length+o});if(this.__opts__.fuzzyLink&&this.__compiled__[`http:`])for(s=this.__opts__.fuzzyIP?this.re.link_fuzzy_global:this.re.link_no_ip_fuzzy_global,s.lastIndex=0;(a=s.exec(e))!==null;)r.push({schema:``,index:a.index+a[1].length,lastIndex:a.index+a[0].length});if(this.__opts__.fuzzyEmail&&this.__compiled__[`mailto:`])for(s=this.re.email_fuzzy_global,s.lastIndex=0;(a=s.exec(e))!==null;)i.push({schema:`mailto:`,index:a.index+a[1].length,lastIndex:a.index+a[0].length});let l=[0,0,0],u=0;for(;;){let a=[n[l[0]],i[l[1]],r[l[2]]],o=c(c(a[0],a[1]),a[2]);if(!o)break;if(o===a[0]?l[0]++:o===a[1]?l[1]++:l[2]++,o.index<u)continue;let s=new gx(e,o.schema,o.index,o.lastIndex);this.__compiled__[s.schema].normalize(s,this),t.push(s),u=o.lastIndex}return t.length?t:null},_x.prototype.matchAtStart=function(e){if(!e.length)return null;let t=this.re.schema_at_start.exec(e);if(!t)return null;let n=this.testSchemaAt(e,t[2],t[0].length);if(!n)return null;let r=new gx(e,t[2],t.index+t[1].length,t.index+t[0].length+n);return this.__compiled__[r.schema].normalize(r,this),r},_x.prototype.tlds=function(e,t){return e=Array.isArray(e)?e:[e],t?this.__tlds__=this.__tlds__.concat(e).sort().filter(function(e,t,n){return e!==n[t-1]}).reverse():(this.__tlds__=e.slice(),this.__tlds_replaced__=!0),hx(this),this},_x.prototype.normalize=function(e){e.schema||(e.url=`http://${e.url}`),e.schema===`mailto:`&&!/^mailto:/i.test(e.url)&&(e.url=`mailto:${e.url}`)},_x.prototype.onCompile=function(){}}));function Cx(e){throw RangeError(f5[e])}function wx(e,t){let n=[],r=e.length;for(;r--;)n[r]=t(e[r]);return n}function Tx(e,t){let n=e.split(`@`),r=``;n.length>1&&(r=n[0]+`@`,e=n[1]),e=e.replace(d5,`.`);let i=wx(e.split(`.`),t).join(`.`);return r+i}function Ex(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){let r=e.charCodeAt(n++);(r&64512)==56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),n--)}else t.push(i)}return t}var e5,t5,n5,r5,i5,a5,o5,s5,c5,l5,u5,d5,f5,p5,m5,h5,g5,_5,v5,y5,b5,x5,S5,C5,w5,T5=t((()=>{e5=0x7fffffff,t5=36,n5=1,r5=26,i5=38,a5=700,o5=72,s5=128,c5=`-`,l5=/^xn--/,u5=/[^\0-\x7F]/,d5=/[\x2E\u3002\uFF0E\uFF61]/g,f5={overflow:`Overflow: input needs wider integers to process`,"not-basic":`Illegal input >= 0x80 (not a basic code point)`,"invalid-input":`Invalid input`},p5=35,m5=Math.floor,h5=String.fromCharCode,g5=e=>String.fromCodePoint(...e),_5=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:t5},v5=function(e,t){return e+22+75*(e<26)-((t!=0)<<5)},y5=function(e,t,n){let r=0;for(e=n?m5(e/a5):e>>1,e+=m5(e/t);e>455;r+=t5)e=m5(e/p5);return m5(r+36*e/(e+i5))},b5=function(e){let t=[],n=e.length,r=0,i=s5,a=o5,o=e.lastIndexOf(c5);o<0&&(o=0);for(let n=0;n<o;++n)e.charCodeAt(n)>=128&&Cx(`not-basic`),t.push(e.charCodeAt(n));for(let s=o>0?o+1:0;s<n;){let o=r;for(let t=1,i=t5;;i+=t5){s>=n&&Cx(`invalid-input`);let o=_5(e.charCodeAt(s++));o>=t5&&Cx(`invalid-input`),o>m5((e5-r)/t)&&Cx(`overflow`),r+=o*t;let c=i<=a?n5:i>=a+r5?r5:i-a;if(o<c)break;let l=t5-c;t>m5(e5/l)&&Cx(`overflow`),t*=l}let c=t.length+1;a=y5(r-o,c,o==0),m5(r/c)>e5-i&&Cx(`overflow`),i+=m5(r/c),r%=c,t.splice(r++,0,i)}return String.fromCodePoint(...t)},x5=function(e){let t=[];e=Ex(e);let n=e.length,r=s5,i=0,a=o5;for(let n of e)n<128&&t.push(h5(n));let o=t.length,s=o;for(o&&t.push(c5);s<n;){let n=e5;for(let t of e)t>=r&&t<n&&(n=t);let c=s+1;n-r>m5((e5-i)/c)&&Cx(`overflow`),i+=(n-r)*c,r=n;for(let n of e)if(n<r&&++i>e5&&Cx(`overflow`),n===r){let e=i;for(let n=t5;;n+=t5){let r=n<=a?n5:n>=a+r5?r5:n-a;if(e<r)break;let i=e-r,o=t5-r;t.push(h5(v5(r+i%o,0))),e=m5(i/o)}t.push(h5(v5(e,0))),a=y5(i,c,s===o),i=0,++s}++i,++r}return t.join(``)},S5=function(e){return Tx(e,function(e){return l5.test(e)?b5(e.slice(4).toLowerCase()):e})},C5=function(e){return Tx(e,function(e){return u5.test(e)?`xn--`+x5(e):e})},w5={version:`2.3.1`,ucs2:{decode:Ex,encode:g5},decode:b5,encode:x5,toASCII:C5,toUnicode:S5}})),E5,e7=t((()=>{E5={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}}})),t7,n7=t((()=>{t7={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:20},components:{core:{rules:[`normalize`,`block`,`inline`,`text_join`]},block:{rules:[`paragraph`]},inline:{rules:[`text`],rules2:[`balance_pairs`,`fragments_join`]}}}})),r7,i7=t((()=>{r7={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:20},components:{core:{rules:[`normalize`,`block`,`inline`,`text_join`]},block:{rules:[`blockquote`,`code`,`fence`,`heading`,`hr`,`html_block`,`lheading`,`list`,`reference`,`paragraph`]},inline:{rules:[`autolink`,`backticks`,`emphasis`,`entity`,`escape`,`html_inline`,`image`,`link`,`newline`,`text`],rules2:[`balance_pairs`,`emphasis`,`fragments_join`]}}}}));function a7(e){let t=e.trim().toLowerCase();return!u7.test(t)||d7.test(t)}function o7(e){let t=S0(e,!0);if(t.hostname&&(!t.protocol||f7.indexOf(t.protocol)>=0))try{t.hostname=w5.toASCII(t.hostname)}catch{}return _0(b0(t))}function s7(e){let t=S0(e,!0);if(t.hostname&&(!t.protocol||f7.indexOf(t.protocol)>=0))try{t.hostname=w5.toUnicode(t.hostname)}catch{}return p0(b0(t),p0.defaultChars+`%`)}function c7(e,t){if(!(this instanceof c7))return new c7(e,t);t||Cy(e)||(t=e||{},e=`default`),this.inline=new E8,this.block=new ab,this.core=new h3,this.renderer=new i4,this.linkify=new _x,this.validateLink=a7,this.normalizeLink=o7,this.normalizeLinkText=s7,this.utils=xy,this.helpers=Ty({},n4),this.options={},this.configure(e),t&&this.set(t)}var l7,u7,d7,f7,p7=t((()=>{$(),r4(),o4(),_3(),sb(),nx(),Sx(),uv(),T5(),e7(),n7(),i7(),l7={default:E5,zero:t7,commonmark:r7},u7=/^(vbscript|javascript|file|data):/,d7=/^data:image\/(gif|png|jpeg|webp);/,f7=[`http:`,`https:`,`mailto:`],c7.prototype.set=function(e){return Ty(this.options,e),this},c7.prototype.configure=function(e){let t=this;if(Cy(e)){let t=e;if(!(e=l7[t]))throw Error('Wrong `markdown-it` preset "'+t+`", check name`)}if(!e)throw Error("Wrong `markdown-it` preset, can't be empty");return e.options&&t.set(e.options),e.components&&Object.keys(e.components).forEach(function(n){e.components[n].rules&&t[n].ruler.enableOnly(e.components[n].rules),e.components[n].rules2&&t[n].ruler2.enableOnly(e.components[n].rules2)}),this},c7.prototype.enable=function(e,t){let n=[];Array.isArray(e)||(e=[e]),[`core`,`block`,`inline`].forEach(function(t){n=n.concat(this[t].ruler.enable(e,!0))},this),n=n.concat(this.inline.ruler2.enable(e,!0));let r=e.filter(function(e){return n.indexOf(e)<0});if(r.length&&!t)throw Error(`MarkdownIt. Failed to enable unknown rule(s): `+r);return this},c7.prototype.disable=function(e,t){let n=[];Array.isArray(e)||(e=[e]),[`core`,`block`,`inline`].forEach(function(t){n=n.concat(this[t].ruler.disable(e,!0))},this),n=n.concat(this.inline.ruler2.disable(e,!0));let r=e.filter(function(e){return n.indexOf(e)<0});if(r.length&&!t)throw Error(`MarkdownIt. Failed to disable unknown rule(s): `+r);return this},c7.prototype.use=function(e){let t=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,t),this},c7.prototype.parse=function(e,t){if(typeof e!=`string`)throw Error(`Input data should be a String`);let n=new this.core.State(e,this,t);return this.core.process(n),n.tokens},c7.prototype.render=function(e,t){return t||={},this.renderer.render(this.parse(e,t),this.options,t)},c7.prototype.parseInline=function(e,t){let n=new this.core.State(e,this,t);return n.inlineMode=!0,this.core.process(n),n.tokens},c7.prototype.renderInline=function(e,t){return t||={},this.renderer.render(this.parseInline(e,t),this.options,t)}})),m7=t((()=>{p7()})),h7=n({getMarkdownIt:()=>y7,renderInlineMarkdown:()=>x7,renderMarkdown:()=>b7});function g7(){return new c7({html:!1,linkify:!0,typographer:!0,breaks:!0})}var _7,v7,y7,b7,x7,S7=t((()=>{m7(),v7=()=>_7??=g7(),y7=()=>v7(),b7=e=>e?v7().render(e):``,x7=e=>e?v7().renderInline(e):``})),C7=T`
    @layer pk-component {
        .pk-inline-markdown a {
            color: var(--pk-color-blue-500);
            text-decoration: none;
        }

        .pk-inline-markdown a:hover {
            text-decoration: underline;
        }

        /* Craft p code — gray chip; tip/warning/error override bg/border on pk-field. */
        .pk-inline-markdown code {
            /* Craft --border-hairline ≈ gray-800 @ 10%. */
            border: 1px solid color-mix(in srgb, var(--pk-color-gray-800) 10%, transparent);
            border-radius: var(--pk-radius-sm);
            background: var(--pk-color-gray-100);
            padding-block: 0.0625em;
            padding-inline: 0.25em;
            font-family: var(--pk-font-family-mono, ui-monospace, monospace);
            /* v1 field help/errors used [&_code]:text-[0.85em] — tighter than --pk-font-size-mono (0.9em). */
            font-size: var(--pk-inline-markdown-code-font-size, 0.85em);
            line-height: var(--pk-line-height-mono, 1.5);
            /* Inherit tip/warning/error/instructions text color (Craft parity). */
            color: inherit;
        }
    }
`;function w7({control:e,labelId:t,instructionsId:n,errorsId:r,warningId:i,tipId:a,controlId:o,hasLabel:s,hasInstructions:c,hasErrors:l,hasWarning:u,hasTip:d,hasRequired:f=!1,invalid:p=!1}){e.id||=o,s?e.setAttribute(`aria-labelledby`,t):e.removeAttribute(`aria-labelledby`);let m=[c?n:``,l?r:``,u?i:``,d?a:``].filter(Boolean);m.length>0?e.setAttribute(`aria-describedby`,m.join(` `)):e.removeAttribute(`aria-describedby`),f?e.setAttribute(`aria-required`,`true`):e.removeAttribute(`aria-required`);let h=!!(p||l);h?(e.setAttribute(`aria-invalid`,`true`),e.setAttribute(`aria-errormessage`,r)):(e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-errormessage`)),T7(e,h)}function T7(e,t){`invalid`in e?e.invalid=t:e.toggleAttribute(`invalid`,t)}var E7,e9,t9=()=>e9??=d0(()=>Promise.resolve().then(()=>(S7(),h7)).then(e=>()=>E7=e.renderInlineMarkdown),void 0),n9=e=>e?ho(e):O;function r9(e){return e?E7?n9(E7(e)):l0(t9().then(t=>n9(t(e))),e):O}var i9=T`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
        }

        .form-control__control {
            display: block;
            position: relative;
            width: 100%;
        }

        .form-control__header--with-end {
            flex-direction: row;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.75rem;
        }

        .form-control__header-main {
            display: flex;
            flex-direction: column;
            gap: 0.125rem;
            min-width: 0;
            flex: 1 1 auto;
        }

        .form-control__header-end {
            flex-shrink: 0;
        }

        .form-control__required {
            display: inline-flex;
            align-items: center;
            color: var(--pk-color-rose-600);
            line-height: 0;
        }

        .form-control__required svg {
            display: block;
            width: 10px;
            height: 10px;
        }

        .form-control__translatable {
            display: inline-flex;
            align-items: center;
            color: var(--pk-color-gray-550);
            line-height: 0;
        }

        .form-control__translatable svg {
            display: block;
            width: 1rem;
            height: 1rem;
            fill: currentColor;
        }

        .form-control__errors {
            margin: 0;
            padding-inline-start: 20px;
            color: var(--pk-color-error);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
            list-style: square;
        }

        .form-control__errors:empty {
            display: none;
        }

        .form-control__warning {
            display: flex;
            align-items: flex-start;
            gap: 0.25rem;
            min-width: 0;
            margin: 0;
            color: var(--pk-color-warning);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .form-control__warning:empty {
            display: none;
        }

        .form-control__warning-icon {
            display: inline-flex;
            flex-shrink: 0;
            margin-top: 0.3em;
            width: 0.75rem;
            height: 0.75rem;
            line-height: 0;
        }

        .form-control__warning-text {
            min-width: 0;
            margin: 0;
        }

        .form-control__warning-icon svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        /* Craft .warning code — amber chip matching warning text. */
        .form-control__warning .pk-inline-markdown code {
            background-color: var(--pk-color-amber-100);
            border-color: var(--pk-color-amber-300);
        }

        .form-control__tip {
            display: flex;
            align-items: flex-start;
            gap: 0.25rem;
            min-width: 0;
            margin: 0;
            color: var(--pk-color-sky-700);
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .form-control__tip:empty {
            display: none;
        }

        .form-control__tip-icon {
            display: inline-flex;
            flex-shrink: 0;
            margin-top: 0.3em;
            width: 0.75rem;
            height: 0.75rem;
            line-height: 0;
        }

        .form-control__tip-text {
            min-width: 0;
            margin: 0;
        }

        .form-control__tip-icon svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        .form-control__tip-text a {
            text-decoration: underline;
        }

        /* Craft .tip code — sky/notice chip matching tip text. */
        .form-control__tip .pk-inline-markdown code {
            background-color: var(--pk-color-sky-100);
            border-color: var(--pk-color-sky-300);
        }

        /* Craft --bg-error / --border-error pattern for field errors. */
        .form-control__errors.pk-inline-markdown code {
            background-color: var(--pk-color-red-100);
            border-color: var(--pk-color-red-300);
        }
    }
`,a9=class extends A{constructor(...e){super(...e),this.hasSlotController=new wa(this,`label`,`instructions`,`hint`,`header-end`,`warning`,`tip`,`errors`),this.baseId=il(`pk-field`),this.label=``,this.instructions=``,this.required=!1,this.translatable=!1,this.warning=``,this.tip=``,this.errors=[],this.for=``,this.onLabelClick=e=>{let t=e.target;t instanceof Element&&(t.closest(`button, a, input, select, textarea, [role="button"], [role="link"]`)||this.focusControl())},this.onControlSlotChange=()=>{this.syncControlAria(),this.requestUpdate()}}static{this.styles=[el,C7,i9]}connectedCallback(){super.connectedCallback();let e=this.getAttribute(`hint`);e&&!this.instructions&&(this.instructions=e)}updated(e){super.updated(e),(e.has(`label`)||e.has(`instructions`)||e.has(`errors`)||e.has(`warning`)||e.has(`tip`)||e.has(`required`)||e.has(`for`))&&this.syncControlAria()}get labelId(){return`${this.baseId}-label`}get instructionsId(){return`${this.baseId}-instructions`}get errorsId(){return`${this.baseId}-errors`}get warningId(){return`${this.baseId}-warning`}get tipId(){return`${this.baseId}-tip`}get controlId(){return this.for||`${this.baseId}-control`}hasLabel(){return!!this.label||this.hasSlotController.test(`label`)}hasInstructions(){return!!this.instructions||this.hasSlotController.test(`instructions`)||this.hasSlotController.test(`hint`)}hasHeaderEnd(){return this.hasSlotController.test(`header-end`)}hasErrors(){return this.errors.length>0||this.hasSlotController.test(`errors`)}hasWarning(){return!!this.warning||this.hasSlotController.test(`warning`)}hasTip(){return!!this.tip||this.hasSlotController.test(`tip`)}getControlElement(){let[e]=this.controlSlot?.assignedElements({flatten:!0})??[];return e instanceof HTMLElement?e:this.for?this.getRootNode().getElementById(this.for):null}focusControl(){let e=this.getControlElement();e&&typeof e.focus==`function`&&e.focus()}syncControlAria(){let e=this.getControlElement();e&&w7({control:e,labelId:this.labelId,instructionsId:this.instructionsId,errorsId:this.errorsId,warningId:this.warningId,tipId:this.tipId,controlId:this.controlId,hasLabel:this.hasLabel(),hasInstructions:this.hasInstructions(),hasErrors:this.hasErrors(),hasWarning:this.hasWarning(),hasTip:this.hasTip(),hasRequired:this.required,invalid:this.hasErrors()})}render(){let e=this.hasLabel(),t=this.hasInstructions(),n=this.hasHeaderEnd(),r=this.hasErrors(),i=this.hasWarning(),a=this.hasTip(),o=this.for||(e?this.controlId:O);return E`
            <div part="form-control" class="form-control">
                ${e||t||n?E`
                        <div
                            part="header"
                            class=${I({"form-control__header":!0,"form-control__header--with-end":n})}
                        >
                            <div class="form-control__header-main">
                                ${e?E`
                                        <label
                                            part="label"
                                            class="form-control__label"
                                            id=${this.labelId}
                                            for=${o}
                                            data-error=${r?`true`:O}
                                            @click=${this.onLabelClick}
                                        >
                                            <slot name="label">${this.label}</slot>
                                            ${this.required?E`
                                                    <span class="sr-only">Required</span>
                                                    <span class="form-control__required" aria-hidden="true">
                                                        ${er(w.asterisk)}
                                                    </span>
                                                `:O}
                                            ${this.translatable?E`
                                                    <span class="form-control__translatable">
                                                        ${lr()}
                                                        <span class="sr-only">Translatable</span>
                                                    </span>
                                                `:O}
                                        </label>
                                    `:O}

                                ${t?E`
                                        <p
                                            part="instructions"
                                            class="form-control__instructions pk-inline-markdown"
                                            id=${this.instructionsId}
                                        >
                                            <slot name="instructions">${r9(this.instructions)}</slot>
                                            <slot name="hint"></slot>
                                        </p>
                                    `:O}
                            </div>

                            ${n?E`
                                    <div part="header-end" class="form-control__header-end">
                                        <slot name="header-end"></slot>
                                    </div>
                                `:E`<slot name="header-end" hidden></slot>`}
                        </div>
                    `:O}

                <div part="control" class="form-control__control">
                    <slot @slotchange=${this.onControlSlotChange}></slot>
                </div>

                ${r?E`
                        <ul part="errors" class="form-control__errors pk-inline-markdown" id=${this.errorsId}>
                            ${this.errors.map(e=>E`<li>${r9(e)}</li>`)}
                            <slot name="errors"></slot>
                        </ul>
                    `:O}

                ${i?E`
                        <div part="warning" class="form-control__warning" id=${this.warningId}>
                            <span class="form-control__warning-icon" aria-hidden="true">
                                ${er(w.triangleExclamation)}
                            </span>
                            <p class="form-control__warning-text pk-inline-markdown">
                                <slot name="warning">${r9(this.warning)}</slot>
                            </p>
                        </div>
                    `:O}

                ${a?E`
                        <div part="tip" class="form-control__tip" id=${this.tipId}>
                            <span class="form-control__tip-icon" aria-hidden="true">
                                ${er(w.lightbulb)}
                            </span>
                            <p class="form-control__tip-text pk-inline-markdown">
                                <span class="sr-only">Tip: </span>
                                <slot name="tip">${r9(this.tip)}</slot>
                            </p>
                        </div>
                    `:O}
            </div>
        `}};j([M()],a9.prototype,`label`,void 0),j([M()],a9.prototype,`instructions`,void 0),j([M({type:Boolean,reflect:!0})],a9.prototype,`required`,void 0),j([M({type:Boolean,reflect:!0})],a9.prototype,`translatable`,void 0),j([M()],a9.prototype,`warning`,void 0),j([M()],a9.prototype,`tip`,void 0),j([M({attribute:!1})],a9.prototype,`errors`,void 0),j([M({reflect:!0})],a9.prototype,`for`,void 0),j([P(`slot:not([name])`)],a9.prototype,`controlSlot`,void 0),a9=j([k(`pk-field`)],a9);var o9=T`
    @layer pk-component {
        :host {
            display: block;
            /*
             * Slotted label copy inherits through the flat tree from this host
             * when page metrics would otherwise leak via font:inherit chains.
             */
            font-size: var(--pk-dropdown-label-font-size, 13px);
            line-height: 1.3;
            color: var(--pk-color-slate-700, rgba(96, 125, 159, 0.7));
        }

        /* Match v1 DropdownMenuLabel — text-slate-700, regular weight (not medium). */
        .label {
            margin: 0;
            padding-block-start: 6px;
            padding-block-end: 4px;
            padding-inline: var(--pk-dropdown-label-padding-inline, 12px);
            color: inherit;
            font: inherit;
            font-weight: 400;
            user-select: none;
            pointer-events: none;
        }
    }
`,s9=class extends A{static{this.styles=o9}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`presentation`)}render(){return E`
            <div part="label" class="label">
                <slot></slot>
            </div>
        `}};s9=j([k(`pk-dropdown-label`)],s9);var c9=class extends A{static{this.styles=T`
        @layer pk-component {
            :host {
                display: block;
            }

            hr {
                display: block;
                height: 1px;
                margin: 4px 0;
                border: 0;
                padding: 0;
                background: var(--pk-color-slate-200);
            }
        }
    `}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`separator`)}render(){return E`<hr part="base" />`}};c9=j([k(`pk-dropdown-separator`)],c9);var l9=[T`
    @layer pk-component {
        .content.pk-popup-content {
            transform-origin: var(--pk-transform-origin, top);
        }

        .content.pk-popup-content[data-open] {
            animation: pk-tooltip-in 150ms ease forwards;
        }

        .content.pk-popup-content[data-open][data-side='top'] {
            animation-name: pk-tooltip-in-top;
        }

        .content.pk-popup-content[data-open][data-side='bottom'] {
            animation-name: pk-tooltip-in-bottom;
        }

        .content.pk-popup-content[data-open][data-side='left'] {
            animation-name: pk-tooltip-in-left;
        }

        .content.pk-popup-content[data-open][data-side='right'] {
            animation-name: pk-tooltip-in-right;
        }

        .content.pk-popup-content.closing {
            animation: pk-tooltip-out 150ms ease;
        }

        @keyframes pk-tooltip-in {
            from {
                opacity: 0;
                transform: scale(0.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes pk-tooltip-out {
            from {
                opacity: 1;
                transform: scale(1);
            }

            to {
                opacity: 0;
                transform: scale(0.95);
            }
        }

        @keyframes pk-tooltip-in-top {
            from {
                opacity: 0;
                transform: scale(0.95) translateY(0.5rem);
            }

            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        @keyframes pk-tooltip-in-bottom {
            from {
                opacity: 0;
                transform: scale(0.95) translateY(-0.5rem);
            }

            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        @keyframes pk-tooltip-in-left {
            from {
                opacity: 0;
                transform: scale(0.95) translateX(0.5rem);
            }

            to {
                opacity: 1;
                transform: scale(1) translateX(0);
            }
        }

        @keyframes pk-tooltip-in-right {
            from {
                opacity: 0;
                transform: scale(0.95) translateX(-0.5rem);
            }

            to {
                opacity: 1;
                transform: scale(1) translateX(0);
            }
        }
    }
`,T`
    @layer pk-component {
        :host {
            display: inline-block;
            max-width: 100%;
            align-self: flex-start;
            flex: none;
            vertical-align: middle;
            --pk-popup-z-index: 250;
            --pk-tooltip-arrow-size: 9px;
            --pk-tooltip-arrow-inset: 1px;
        }

        /* Tooltips close once the pointer leaves their trigger, so they must not take clicks meant for what's under them. */
        pk-popup {
            pointer-events: none;
        }

        .content:not([data-open]):not(.closing) {
            opacity: 0;
            pointer-events: none;
        }

        .content[data-open]:not(.closing) {
            opacity: 1;
        }

        .content {
            position: relative;
            isolation: isolate;
            overflow: visible;
            width: fit-content;
            max-width: 20rem;
            /* Tooltips must wrap even when their trigger is inside a no-wrap table cell. */
            white-space: normal;
            padding: 4px 8px;
            border-radius: var(--pk-radius-sm);
            background: #1c2e36;
            color: var(--pk-color-white);
            font-family: var(--pk-font-family);
            font-size: 12px;
            line-height: 1.4;
            pointer-events: none;
        }

        .content::after {
            content: '';
            position: absolute;
            z-index: -1;
            width: var(--pk-tooltip-arrow-size);
            height: var(--pk-tooltip-arrow-size);
            background: #1c2e36;
            border-radius: 2px;
            rotate: 45deg;
            pointer-events: none;
        }

        .content[data-side='top']::after {
            left: calc(50% - var(--pk-tooltip-arrow-size) / 2);
            bottom: calc(var(--pk-tooltip-arrow-size) * -0.5 + var(--pk-tooltip-arrow-inset));
        }

        .content[data-side='bottom']::after {
            left: calc(50% - var(--pk-tooltip-arrow-size) / 2);
            top: calc(var(--pk-tooltip-arrow-size) * -0.5 + var(--pk-tooltip-arrow-inset));
        }

        .content[data-side='left']::after {
            top: calc(50% - var(--pk-tooltip-arrow-size) / 2);
            right: calc(var(--pk-tooltip-arrow-size) * -0.5 + var(--pk-tooltip-arrow-inset));
        }

        .content[data-side='right']::after {
            top: calc(50% - var(--pk-tooltip-arrow-size) / 2);
            left: calc(var(--pk-tooltip-arrow-size) * -0.5 + var(--pk-tooltip-arrow-inset));
        }

        .content[hidden] {
            display: none !important;
        }
    }
    `],u9=class extends A{constructor(...e){super(...e),this.placement=`top`,this.trigger=`hover focus`,this.disabled=!1,this.openDelay=0,this.closeDelay=0,this.content=``,this.for=``,this.open=!1,this.triggerElement=null,this.contentAnimated=!1,this.closing=!1,this.contentSide=null,this.hasSlottedBody=!1,this.triggerId=il(`pk-tooltip-trigger`),this.tooltipId=il(`pk-tooltip`),this.showGeneration=0,this.exitGeneration=0,this.syncPlacementAnimation=()=>{let e=this.popupElement?.getAttribute(`data-current-placement`)??this.placement,t=this.popupElement?.getContentElement();this.contentSide=e?ed(e):null,nd(this.popupElement,e),t&&nd(t,e)},this.onBodySlotChange=e=>{let t=e.target;this.hasSlottedBody=t.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&!!e.textContent?.trim())},this.scheduleShow=()=>{this.usesPointerTrigger()&&(window.clearTimeout(this.closeTimer),window.clearTimeout(this.openTimer),this.openTimer=window.setTimeout(()=>this.showTooltip(),this.openDelay))},this.scheduleHide=()=>{this.usesPointerTrigger()&&(window.clearTimeout(this.openTimer),window.clearTimeout(this.closeTimer),this.closeTimer=window.setTimeout(()=>this.hideTooltip(),this.closeDelay))}}static{this.styles=l9}disconnectedCallback(){this.popupElement?.removeEventListener(`pk-reposition`,this.syncPlacementAnimation),this.clearTimers(),this.hideTooltip(!0),super.disconnectedCallback()}updated(e){super.updated(e),(e.has(`trigger`)||e.has(`disabled`)||e.has(`for`))&&this.rebindTrigger(),this.disabled&&this.open&&this.hideTooltip(!0)}firstUpdated(){this.popupElement.addEventListener(`pk-reposition`,this.syncPlacementAnimation),this.for&&queueMicrotask(()=>{this.resolveExternalTrigger()})}async show(){this.disabled||(this.clearTimers(),this.showTooltip(!0),await this.updateComplete)}async hide(){this.clearTimers(),this.hideTooltip(!0),await this.updateComplete}clearTimers(){window.clearTimeout(this.openTimer),window.clearTimeout(this.closeTimer)}resolveExternalTrigger(){this.triggerElement=ym(this,this.for),this.rebindTrigger()}onTriggerSlotChange(e){let[t]=e.target.assignedElements({flatten:!0});this.unbindTrigger(this.triggerElement),this.triggerElement=t??null,this.rebindTrigger(),this.requestUpdate()}rebindTrigger(){this.unbindTrigger(this.triggerElement),this.for&&(this.triggerElement=ym(this,this.for)),this.bindTrigger(this.triggerElement)}usesPointerTrigger(){return!this.disabled&&this.trigger!==`manual`}bindTrigger(e){e&&this.usesPointerTrigger()&&(e.id||=this.triggerId,e.setAttribute(`aria-describedby`,this.tooltipId),e.addEventListener(`mouseenter`,this.scheduleShow),e.addEventListener(`mouseleave`,this.scheduleHide),e.addEventListener(`focus`,this.scheduleShow),e.addEventListener(`blur`,this.scheduleHide))}unbindTrigger(e){e&&(e.removeAttribute(`aria-describedby`),e.removeEventListener(`mouseenter`,this.scheduleShow),e.removeEventListener(`mouseleave`,this.scheduleHide),e.removeEventListener(`focus`,this.scheduleShow),e.removeEventListener(`blur`,this.scheduleHide))}getAnchor(){return this.for?ym(this,this.for):this.triggerElement?this.triggerElement:null}prepareContentForEnter(e){e&&(e.classList.remove(`closing`),e.style.animation=`none`,e.getBoundingClientRect(),e.style.removeProperty(`animation`),e.style.removeProperty(`opacity`),e.style.removeProperty(`transform`))}showTooltip(e=!1){if(!this.getAnchor()||this.open&&this.contentAnimated&&!this.closing&&!e)return;this.open||this.dispatchEvent(new xs);let t=++this.showGeneration;this.exitGeneration+=1,this.closing=!1,this.open=!0,this.contentAnimated=!1,this.prepareContentForEnter(this.popupElement?.getContentElement()),this.updateComplete.then(async()=>{t===this.showGeneration&&(await rd(this.popupElement,this.placement),t===this.showGeneration&&(this.syncPlacementAnimation(),this.prepareContentForEnter(this.popupElement?.getContentElement()),this.contentAnimated=!0,this.dispatchEvent(new Ss),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!0},bubbles:!0,composed:!0}))))})}hideTooltip(e=!1,t=!1){if((this.open||this.closing||e)&&(!this.closing||e)){if(t){let e=new Cs(`api`);if(!this.dispatchEvent(e))return}this.showGeneration+=1,e?this.finishHide():this.contentAnimated?this.playExitAnimation():this.finishHide()}}async playExitAnimation(){if(!this.open)return;let e=this.exitGeneration+1;this.exitGeneration=e;let t=this.popupElement?.getContentElement();this.closing=!0,this.contentAnimated=!1,t&&await this.waitForExitAnimation(t),e===this.exitGeneration&&this.finishHide()}waitForExitAnimation(e){return new Promise(t=>{let n=!1,r=()=>{n||(n=!0,e.removeEventListener(`animationend`,i),window.clearTimeout(a),e.classList.remove(`closing`),t())},i=t=>{t.target===e&&t.animationName.startsWith(`pk-tooltip-out`)&&r()};e.classList.add(`closing`),e.addEventListener(`animationend`,i);let a=window.setTimeout(r,200)})}finishHide(){let e=this.popupElement?.getContentElement();this.closing=!1,this.contentAnimated=!1,this.contentSide=null,this.open=!1,this.popupElement?.removeAttribute(`data-side`),this.prepareContentForEnter(e),this.dispatchEvent(new ws),this.dispatchEvent(new CustomEvent(`pk-open-change`,{detail:{open:!1},bubbles:!0,composed:!0}))}render(){let e=this.getAnchor();return E`
            <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
            <pk-popup
                .active=${this.open||this.closing}
                .anchor=${e??``}
                .placement=${this.placement}
                .distance=${4}
                flip
                shift
            >
                <div
                    part="content"
                    class=${I({content:!0,"pk-popup-content":!0,closing:this.closing})}
                    id=${this.tooltipId}
                    role="tooltip"
                    ?hidden=${!this.open&&!this.closing}
                    data-open=${this.contentAnimated&&!this.closing?``:O}
                    data-side=${this.contentSide??O}
                >
                    <slot @slotchange=${this.onBodySlotChange}></slot>
                    ${this.hasSlottedBody?O:this.content||O}
                </div>
            </pk-popup>
        `}};j([M({reflect:!0})],u9.prototype,`placement`,void 0),j([M({reflect:!0})],u9.prototype,`trigger`,void 0),j([M({type:Boolean,reflect:!0})],u9.prototype,`disabled`,void 0),j([M({type:Number,attribute:`open-delay`})],u9.prototype,`openDelay`,void 0),j([M({type:Number,attribute:`close-delay`})],u9.prototype,`closeDelay`,void 0),j([M()],u9.prototype,`content`,void 0),j([M({reflect:!0})],u9.prototype,`for`,void 0),j([P(`pk-popup`)],u9.prototype,`popupElement`,void 0),j([N()],u9.prototype,`open`,void 0),j([N()],u9.prototype,`contentAnimated`,void 0),j([N()],u9.prototype,`closing`,void 0),j([N()],u9.prototype,`contentSide`,void 0),j([N()],u9.prototype,`hasSlottedBody`,void 0),u9=j([k(`pk-tooltip`)],u9),Sn({gear:sn})})();