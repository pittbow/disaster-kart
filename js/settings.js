/* ===== 場景設定 ===== */
const ZONES={
 '地震':{name:'地震小鎮',top:hex(0x1f86ea),low:hex(0xc9ecff),amb:[.6,.72,.9],gnd:[.36,.4,.3],sun:[1.25,1.12,.86],disc:[1,.9,.6],hill:hex(0x7cc78a),cloud:[1,1,1],wet:0,tint:hex(0xff8a3c)},
 '颱風淹水':{name:'颱風海岸',top:hex(0x35506e),low:hex(0xa3bccb),amb:[.62,.72,.84],gnd:[.3,.36,.38],sun:[.5,.54,.58],disc:[0,0,0],hill:hex(0x6d96a0),cloud:[.62,.68,.76],wet:1,tint:hex(0x2f8fe0)},
 '土石流':{name:'土石山谷',top:hex(0x3f97cf),low:hex(0xf5ecc8),amb:[.6,.68,.72],gnd:[.42,.36,.24],sun:[1.2,1.03,.74],disc:[1,.85,.5],hill:hex(0xa3ab72),cloud:[1,.98,.92],wet:.25,tint:hex(0xb9793a)},
 '火災':{name:'火場城市',top:hex(0x4b2c80),low:hex(0xffae6b),amb:[.62,.5,.72],gnd:[.42,.26,.24],sun:[1.35,.78,.48],disc:[1.2,.6,.25],hill:hex(0xa0628a),cloud:[1,.72,.62],wet:0,tint:hex(0xe23b4e)},
};
const MARKS=[
 '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd23f" stroke="#16335c" stroke-width="2.5"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l10.500 19h-21z" fill="#ff7a54" stroke="#16335c" stroke-width="2.5" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="#5ccaff" stroke="#16335c" stroke-width="2.5"/></svg>'];
const BEAMS=[hex(0xffd23f),hex(0xff7a54),hex(0x5ccaff)];
const TEAM=[{head:'cat',c:hex(0x2f7be0)},{head:'pango',c:hex(0x2fae62)},{head:'magpie',c:hex(0xe8418a)}];
const ME=hex(0xff6f1a);
