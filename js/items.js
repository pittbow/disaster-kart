/* ===== 防災包物品 ===== */
const ITEMS = [
 ['飲用水','<path fill="#6fd0ff" d="M16 16h16l3 7v19a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V23z"/><path fill="#16708f" d="M18 6h12v8H18z"/><path fill="#fff" d="M13 27h22v9H13z"/>'],
 ['乾糧','<rect x="7" y="11" width="34" height="27" rx="5" fill="#e9a94b"/><g fill="#9a5f16"><circle cx="16" cy="20" r="2"/><circle cx="24" cy="20" r="2"/><circle cx="32" cy="20" r="2"/><circle cx="16" cy="29" r="2"/><circle cx="24" cy="29" r="2"/><circle cx="32" cy="29" r="2"/></g>'],
 ['手電筒','<path fill="#ffe58a" d="M29 14l16-9v38l-16-9z"/><path fill="#ff6b1a" d="M20 14h9v20h-9z"/><rect x="3" y="18" width="18" height="12" rx="3" fill="#16302a"/>'],
 ['哨子','<circle cx="18" cy="28" r="13" fill="#ff6b1a"/><path fill="#ff6b1a" d="M18 15h26v10H28z"/><circle cx="18" cy="28" r="5" fill="#fff"/>'],
 ['急救包','<path fill="none" stroke="#9c1f1f" stroke-width="4" d="M17 14V8h14v6"/><rect x="5" y="13" width="38" height="28" rx="5" fill="#e23b3b"/><path fill="#fff" d="M21 18h6v6h6v6h-6v6h-6v-6h-6v-6h6z"/>'],
 ['收音機','<path stroke="#16302a" stroke-width="3" d="M12 16L34 5"/><rect x="5" y="15" width="38" height="26" rx="5" fill="#00694b"/><circle cx="17" cy="28" r="8" fill="#fff"/><path fill="#ffd23f" d="M29 21h10v5H29z"/><circle cx="34" cy="33" r="3" fill="#fff"/>'],
 ['雨衣','<path fill="#ffd23f" d="M24 4c6 0 9 4 9 9l10 10-6 6-4-3v18H15V26l-4 3-6-6 10-10c0-5 3-9 9-9z"/><path fill="#b98500" d="M23 18h2v26h-2z"/><circle cx="24" cy="12" r="4" fill="#fff"/>'],
 ['行動電源','<rect x="11" y="6" width="26" height="37" rx="5" fill="#3b5bd6"/><path fill="#ffd23f" d="M26 12L16 27h7l-2 10 11-15h-7z"/>'],
].map(([n,s])=>({n,svg:`<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`}));
