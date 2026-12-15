// ====== DATA MENU (ganti sesukamu) ======
const MENU = [
  {id:1, cat:"Cui Mie", name:"Cui Mie Aja", price:13000, img:"img/cui_a.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:2, cat:"Cui Mie", name:"Cui Mie Ayam", price:20000, img:"img/cui_a.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:3, cat:"Cui Mie", name:"Cui Mie Pangsit", price:25000, img:"img/cui_d.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:4, cat:"Cui Mie", name:"Cui Mie Bakso Ayam", price:27000, img:"img/cui_b.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:5, cat:"Cui Mie", name:"Cui Mie Bakso Sapi", price:29000, img:"img/cui_c.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:6, cat:"Cui Mie", name:"Cui Mie Spesial Bakso Ayam", price:30000, img:"img/cui_b.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:7, cat:"Cui Mie", name:"Cui Mie Spesial Bakso Sapi", price:32000, img:"img/cui_c.jpg", emoji:"🍜", desc:"Pilih mie: pipih, lebar, keriting. Bumbu: original atau chili oil."},
  {id:8, cat:"Cui Mie", name:"Pangsit Chili Oil", price:18000, img:"img/cui_pangsit.jpg", emoji:"🥟", desc:"Pangsit dengan pilihan chili oil atau kuah."},
  {id:9, cat:"Cui Mie", name:"Pangsit Kuah", price:18000, img:"img/s_pangsitkuah.jpg", emoji:"🥟", desc:"Pangsit dengan pilihan chili oil atau kuah."},
  {id:10, cat:"Bakso Sapi", name:"Polos Aja", price:22000, img:"img/s_polos.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:11, cat:"Bakso Sapi", name:"Komplit A", price:27000, img:"img/bk_telur.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:12, cat:"Bakso Sapi", name:"Komplit B", price:27000, img:"img/bk_campur.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:13, cat:"Bakso Sapi", name:"Komplit Urat Kriwil", price:27000, img:"img/bk_urat.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:14, cat:"Bakso Sapi", name:"Komplit Bakso Jamur", price:27000, img:"img/s_jamur.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:15, cat:"Bakso Sapi", name:"Komplit Ndog Puyuh", price:27000, img:"img/bk_telur.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:16, cat:"Bakso Sapi", name:"Komplit Bakwan Malang", price:27000, img:"img/bk_campur.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:17, cat:"Bakso Sapi", name:"Bakwan Super Komplit", price:27000, img:"img/bk_iga2.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:18, cat:"Bakso Sapi", name:"Bakwan Kulit Tahu", price:32000, img:"img/s_bakwan.jpg", emoji:"🍲", desc:"Pilih mie: mie kuning, kwetiau, bihun beras, soun."},
  {id:19, cat:"Bakso Sapi", name:"Bakso Gepeng", price:32000, img:"img/s_gepeng.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:20, cat:"Bakso Sapi", name:"Bakso Keju Lumer", price:32000, img:"img/bk_keju1.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:21, cat:"Bakso Sapi", name:"Bakso Selimut Lumer", price:32000, img:"img/bk_keju2.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:22, cat:"Bakso Sapi", name:"Bakso Mozarela", price:32000, img:"img/bk_mozarela.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:23, cat:"Bakso Sapi", name:"Bakso Daging Cincang", price:32000, img:"img/bk_daging.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:24, cat:"Bakso Sapi", name:"Bakso Mercon", price:32000, img:"img/bk_mercon.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:25, cat:"Bakso Sapi", name:"Bakso Kriwil Jumbo", price:32000, img:"img/s_kriwil.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:26, cat:"Bakso Sapi", name:"Bakso Iga Jumbo Komplit", price:40000, img:"img/bk_iga2.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:27, cat:"Bakso Sapi", name:"BTS (Bakso Tulangan Sapi)", price:40000, img:"img/bk_iga2.jpg", emoji:"🍢", desc:"Bakso spesial, bisa pilih level pedas."},
  {id:28, cat:"Bakso Ayam", name:"Polos Aja (Ayam)", price:16000, img:"img/s_polos.jpg", emoji:"🍲", desc:"Bakso ayam, pilih mie dan level pedas."},
  {id:29, cat:"Bakso Ayam", name:"Komplit Ayam", price:22000, img:"img/bk_telur.jpg", emoji:"🍲", desc:"Bakso ayam, pilih mie dan level pedas."},
  {id:30, cat:"Bakso Ayam", name:"Komplit Keju Lumer (Ayam)", price:26000, img:"img/bk_keju1.jpg", emoji:"🍲", desc:"Bakso ayam, pilih mie dan level pedas."},
  {id:31, cat:"Bacutul", name:"Bacutul Ori", price:22000, img:"img/bc_campur.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:32, cat:"Bacutul", name:"Bacutul Campur", price:26000, img:"img/bc_campur.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:33, cat:"Bacutul", name:"Bacutul Kriwil", price:27000, img:"img/bk_urat.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:34, cat:"Bacutul", name:"Bacutul Ndog Puyuh", price:27000, img:"img/bc_telur.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:35, cat:"Bacutul", name:"Bacutul Urat Jumbo", price:39000, img:"img/bc_campur.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:36, cat:"Bacutul", name:"Bacutul Iga Sapi", price:39000, img:"img/bk_iga2.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:37, cat:"Bacutul", name:"Bacutul Mozarela", price:39000, img:"img/bc_keju.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:38, cat:"Bacutul", name:"Bacutul Selimut Lumer", price:39000, img:"img/bc_keju.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:39, cat:"Bacutul", name:"Bacutul Bakso Daging Cincang", price:39000, img:"img/bk_daging.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:40, cat:"Bacutul", name:"Bacutul Keju Lumer", price:39000, img:"img/bc_keju.jpg", emoji:"🍜", desc:"Bakso cuanki tulang rangu varian sapi."},
  {id:41, cat:"Bacutul", name:"Bacutul Ayam", price:24000, img:"img/bc_ayam.jpg", emoji:"🍗", desc:"Bakso cuanki tulang rangu varian ayam."},
  {id:42, cat:"Bacutul", name:"Bacutul Ayam Keju Lumer", price:28000, img:"img/bc_keju.jpg", emoji:"🍗", desc:"Bakso cuanki tulang rangu varian ayam."},
  {id:43, cat:"Minuman", name:"Es Teh Sueger", price:6000, img:"img/d_tehmanis.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:44, cat:"Minuman", name:"Es Teh Lemon", price:9000, img:"img/t_lemon.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:45, cat:"Minuman", name:"Es Teh Leci", price:9000, img:"img/t_leci.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:46, cat:"Minuman", name:"Es Teh Peach", price:9000, img:"img/t_peach.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:47, cat:"Minuman", name:"Es Teh Blackurrant", price:9000, img:"img/t_blackcurrant.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:48, cat:"Minuman", name:"Es Teh Apel", price:9000, img:"img/t_apel.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:49, cat:"Minuman", name:"Es Teh Yakult", price:10000, img:"img/t_yakult.jpg", emoji:"🧋", desc:"Es teh segar."},
  {id:50, cat:"Minuman", name:"Es Teh Susu", price:17000, img:"img/d_thai.jpg", emoji:"🥛", desc:"Es teh milkbase."},
  {id:51, cat:"Minuman", name:"Es Teh Thai", price:17000, img:"img/d_thai.jpg", emoji:"🥛", desc:"Es teh milkbase."},
  {id:52, cat:"Minuman", name:"Es Teh Matcha", price:17000, img:"img/d_matcha.jpg", emoji:"🥛", desc:"Es teh milkbase."},
  {id:53, cat:"Minuman", name:"Es Gula", price:9000, img:"img/d_gula.jpg", emoji:"🍹", desc:"Aneka minuman dingin."},
  {id:54, cat:"Minuman", name:"Es Jeruk Peras", price:10000, img:"img/d_jeruk.jpg", emoji:"🍹", desc:"Aneka minuman dingin."},
  {id:55, cat:"Minuman", name:"Es Lemonade", price:12000, img:"img/d_lemonade.jpg", emoji:"🍹", desc:"Aneka minuman dingin."},
  {id:56, cat:"Minuman", name:"Es Cendol Susu Gula Aren", price:19000, img:"img/d_cendol.jpg", emoji:"🍹", desc:"Aneka minuman dingin."}
];


const TAX_RATE = 0.10;   // pajak 10%, ubah ke 0 kalau tidak ada

// ====== PILIHAN PER KATEGORI ======
// format: [namaGrup, [[pilihan, tambahanHarga], ...]]
const MIE   = [["Mie kuning",0],["Kwetiau",0],["Bihun beras",0],["Soun",0]];
const PEDAS = [["Tidak pedas",0],["Level 1",3000],["Level 2",3000],["Level 3",3000],["Level 4",4000],["Level 5",5000]];
const PEDAS_BACUTUL = [["Tidak pedas",0],["Level 1",0],["Level 2",0],["Level 3",0],["Level 4",4000],["Level 5",5000]];
const OPTS = {
  "Cui Mie":   [["Mie",[["Pipih",0],["Lebar",0],["Keriting",0]]], ["Bumbu",[["Original",0],["Chili oil",0]]]],
  "Bakso Sapi":[["Mie",MIE],["Level pedas",PEDAS]],
  "Bakso Ayam":[["Mie",MIE],["Level pedas",PEDAS]],
  "Bacutul":   [["Mie",MIE],["Level pedas",PEDAS_BACUTUL]]
};
const optsFor = m => /^Pangsit/.test(m.name) ? null : (OPTS[m.cat] || null);

// ====== FAVORIT & LABEL (ganti dengan menu terlaris restoranmu) ======
const BEST = ["Bakso Gepeng","Bacutul Campur","Cui Mie Spesial Bakso Sapi","Komplit A","Bakso Mercon","Es Teh Thai"];
const TABLE_MAX = 30;     // jumlah meja

// ====== STATE ======
let cart = [];            // {id, qty, picks:[], note}
let activeCat = "Favorit";
let tableNo = "";
let sheet = null;         // {m, picks, qty} untuk popup pilihan
const $ = s => document.querySelector(s);
const rp = n => "Rp" + n.toLocaleString("id-ID");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const byId = id => MENU.find(m => m.id === id);

function extraOf(m, picks){
  const o = optsFor(m); if (!o) return 0;
  return picks.reduce((a,p,i) => a + o[i][1].find(x => x[0]===p)[1], 0);
}
const unit = l => byId(l.id).price + extraOf(byId(l.id), l.picks);
const subtotal = () => cart.reduce((a,l) => a + unit(l)*l.qty, 0);
const taxOf = () => Math.round(subtotal()*TAX_RATE);
const itemCount = () => cart.reduce((a,l) => a + l.qty, 0);
const qtyOf = id => cart.filter(l => l.id===id).reduce((a,l) => a + l.qty, 0);

// ====== LAYAR AWAL: NOMOR MEJA (dari QR: index.html?meja=5) ======
const welcome = $("#welcome"), tableInput = $("#tableInput");
const fromUrl = new URLSearchParams(location.search).get("meja");
const urlOk = fromUrl && +fromUrl>=1 && +fromUrl<=TABLE_MAX;
if (urlOk) tableInput.value = fromUrl;
$("#welcomeSub").textContent = urlOk ? "Nomor ini kami ambil dari QR di mejamu. Sudah benar?" : "Masukkan nomor yang tertera di mejamu.";
function confirmTable(){
  const n = parseInt(tableInput.value, 10), err = $("#welcomeErr");
  if (!(n>=1 && n<=TABLE_MAX)){
    err.textContent = `Nomor meja harus antara 1 sampai ${TABLE_MAX}.`;
    err.classList.remove("hidden"); tableInput.focus(); return;
  }
  err.classList.add("hidden");
  tableNo = String(n);
  $("#tableChip").textContent = "Meja " + tableNo;
  welcome.classList.add("hidden");
}
function openWelcome(){ welcome.classList.remove("hidden"); tableInput.focus(); tableInput.select(); }

// ====== TAMPILAN MENU ======
function renderTabs(){
  const cats = ["Favorit", ...new Set(MENU.map(m => m.cat))];
  $("#tabs").innerHTML = cats.map(c =>
    `<button class="tab ${c===activeCat?"active":""}" data-cat="${c}">${c==="Favorit" ? "⭐ Favorit" : c}</button>`).join("");
}
function visibleMenu(){
  const q = $("#search").value.trim().toLowerCase();
  if (q) return MENU.filter(m => (m.name+" "+m.desc+" "+m.cat).toLowerCase().includes(q));
  return MENU.filter(m => activeCat==="Favorit" ? BEST.includes(m.name) : m.cat===activeCat);
}
function renderMenu(){
  const list = visibleMenu();
  if (!list.length){ $("#menuList").innerHTML = `<p class="muted empty">Menu tidak ditemukan. Coba kata lain.</p>`; return; }
  $("#menuList").innerHTML = list.map(m => {
    const q = qtyOf(m.id), o = optsFor(m);
    let act;
    if (o) act = `<button class="add" data-open="${m.id}">Pilih</button>`;
    else if (q) act = `<div class="qty"><button data-sdec="${m.id}" aria-label="Kurangi">−</button><b>${q}</b><button data-sinc="${m.id}" aria-label="Tambah">+</button></div>`;
    else act = `<button class="add" data-sinc="${m.id}">Tambah</button>`;
    // foto asli: tambahkan  img:"img/nama.jpg"  di data menu
    return `<article class="item">
      <div class="pic${m.cat==="Minuman" ? " tall" : ""}"${m.img ? ` style="--bg:url('${m.img}')"` : ""}>${m.img ? `<img src="${m.img}" alt="${m.name}" loading="lazy" decoding="async" onerror="this.replaceWith('${m.emoji}')">` : m.emoji}${BEST.includes(m.name) ? `<span class="badge">Terlaris</span>` : ""}</div>
      <div class="info"><h3>${m.name}</h3><p>${m.desc}</p>
        <div class="row"><div><span class="price">${rp(m.price)}</span>${o && q ? `<span class="in-cart">${q} dipesan</span>` : ""}</div>${act}</div></div>
    </article>`;
  }).join("");
}
function updateBar(){
  $("#cartCount").textContent = itemCount() + " item";
  $("#cartTotal").textContent = rp(subtotal());
  $("#cartBar").classList.toggle("hidden", !itemCount() || !$("#view-menu").offsetParent);
}

// ====== TOAST & ANIMASI BAR ======
let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}
function bump(){ const b = $("#cartBar"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }

// ====== KERANJANG ======
function addLine(id, picks, qty, note){
  note = note || "";
  const same = cart.find(l => l.id===id && l.note===note && l.picks.join("|")===picks.join("|"));
  if (same) same.qty += qty; else cart.push({id, qty, picks, note});
  renderMenu(); updateBar();
  toast(byId(id).name + " ditambahkan"); bump();
}
function changeLine(i, d){
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i,1);
  renderMenu(); updateBar(); renderCart();
}
function renderCart(){
  $("#cartEmpty").classList.toggle("hidden", cart.length>0);
  $("#checkoutBox").classList.toggle("hidden", cart.length===0);
  $("#cartList").innerHTML = cart.map((l,i) => {
    const m = byId(l.id);
    return `<li class="cart-item">
      <div class="row"><b>${m.name}</b><span>${rp(unit(l)*l.qty)}</span></div>
      <small>${l.picks.length ? l.picks.join(" · ") : rp(m.price)+" per porsi"}</small>
      <div class="qty"><button data-ldec="${i}" aria-label="Kurangi">−</button><b>${l.qty}</b><button data-linc="${i}" aria-label="Tambah">+</button></div>
      <input data-lnote="${i}" placeholder="Catatan (mis. tanpa seledri)" value="${esc(l.note)}">
    </li>`;
  }).join("");
  $("#sub").textContent = rp(subtotal());
  $("#tax").textContent = rp(taxOf());
  $("#total").textContent = rp(subtotal()+taxOf());
}

// ====== POPUP PILIHAN ======
function openSheet(id){
  const m = byId(id), o = optsFor(m);
  sheet = {m, picks:o.map(g => g[1][0][0]), qty:1};
  $("#optSheet").innerHTML = `
    <div class="sheet-head"><h2>${m.name}</h2><button class="x" data-close aria-label="Tutup">✕</button></div>
    <p class="muted">${rp(m.price)}</p>
    ${o.map((g,gi) => `<fieldset><legend>${g[0]}</legend>${g[1].map(([n,p],k) =>
      `<label class="chip"><input type="radio" name="g${gi}" data-g="${gi}" value="${n}" ${k===0?"checked":""}><span>${n}${p?" +"+rp(p):""}</span></label>`).join("")}</fieldset>`).join("")}
    <label class="field">Catatan<input id="sheetNote" placeholder="Mis. tanpa sayur"></label>
    <div class="sheet-foot">
      <div class="qty"><button data-shdec aria-label="Kurangi">−</button><b id="shQty">1</b><button data-shinc aria-label="Tambah">+</button></div>
      <button class="primary" id="shAdd"></button>
    </div>`;
  sheetTotal();
  $("#optOverlay").classList.remove("hidden");
}
function sheetTotal(){
  const s = sheet;
  $("#shQty").textContent = s.qty;
  $("#shAdd").textContent = "Tambah · " + rp((s.m.price + extraOf(s.m, s.picks)) * s.qty);
}
function closeAll(){
  document.querySelectorAll(".overlay").forEach(o => o.classList.add("hidden"));
  sheet = null;
}

// ====== STATUS PESANAN ======
function showStatus(){
  $("#view-menu").classList.add("hidden");
  $("#view-status").classList.remove("hidden");
  $("#tabs").classList.add("hidden");
  const no = "A" + Math.floor(100 + Math.random()*900);
  const name = $("#custName").value.trim();
  $("#orderNo").textContent = "Nomor pesanan " + no + (name ? " · " + name : "");
  $("#stepServe").textContent = "Diantar ke Meja " + tableNo;
  $("#statusInfo").textContent = `${itemCount()} item · ${rp(subtotal()+taxOf())} · ${document.querySelector("[name=pay]:checked").value}`;
  $("#eta").textContent = "Perkiraan siap sekitar " + Math.min(10 + itemCount()*2, 30) + " menit";
  const steps = [...document.querySelectorAll("#steps li")];
  const titles = ["Pesanan diterima","Sedang dimasak","Sedang diantar ke mejamu","Selamat menikmati!"];
  steps.forEach(s => s.classList.remove("done"));
  let i = 0;
  const tick = () => { steps[i].classList.add("done"); $("#statusTitle").textContent = titles[i]; i++; if (i<steps.length) setTimeout(tick, 3000); };
  tick();
  closeAll(); updateBar();
}

// ====== ANIMASI PINDAH KATEGORI ======
const LOADING_MS = 450;   // lama animasi "standby" (milidetik)
let catTimer;
function switchCat(c){
  activeCat = c; $("#search").value = ""; renderTabs();
  $("#menuList").innerHTML = Array(6).fill(
    `<div class="item skel" aria-hidden="true"><div class="pic"></div><div class="info"><div class="line w60"></div><div class="line"></div><div class="line w40"></div></div></div>`).join("");
  clearTimeout(catTimer);
  catTimer = setTimeout(() => {
    renderMenu();
    const grid = $("#menuList");
    grid.classList.add("enter");
    [...grid.children].forEach((el,i) => el.style.animationDelay = i*40 + "ms");
    setTimeout(() => grid.classList.remove("enter"), 800);
  }, LOADING_MS);
}

// ====== EVENT ======
document.addEventListener("click", e => {
  const t = e.target, d = t.dataset;
  if (d.cat && (d.cat!==activeCat || $("#search").value)) switchCat(d.cat);
  if (d.open) openSheet(+d.open);
  if (d.sinc) addLine(+d.sinc, [], 1);
  if (d.sdec){ const i = cart.findIndex(l => l.id===+d.sdec); if (i>=0) changeLine(i,-1); }
  if (d.linc !== undefined) changeLine(+d.linc, 1);
  if (d.ldec !== undefined) changeLine(+d.ldec, -1);
  if (d.shinc !== undefined){ sheet.qty++; sheetTotal(); }
  if (d.shdec !== undefined && sheet.qty>1){ sheet.qty--; sheetTotal(); }
  if (t.id==="shAdd"){ addLine(sheet.m.id, sheet.picks, sheet.qty, $("#sheetNote").value.trim()); closeAll(); }
  if (d.close !== undefined || t.classList.contains("overlay")) closeAll();
  if (t.closest("#cartBar")){ renderCart(); $("#cartOverlay").classList.remove("hidden"); }
  if (t.id==="placeOrder") showStatus();
  if (t.id==="welcomeGo") confirmTable();
  if (t.id==="tableChip") openWelcome();
  if (t.id==="callWaiter" || t.id==="askBill"){
    const call = t.id==="callWaiter", old = t.textContent;
    toast((call ? "Pelayan menuju Meja " : "Bill dibawa ke Meja ") + tableNo);
    t.disabled = true; t.textContent = call ? "Pelayan dipanggil" : "Bill diminta";
    setTimeout(() => { t.disabled = false; t.textContent = old; }, 8000);
  }
  if (t.id==="newOrder"){
    cart = []; $("#view-status").classList.add("hidden"); $("#view-menu").classList.remove("hidden");
    $("#tabs").classList.remove("hidden"); renderMenu(); updateBar();
  }
});
document.addEventListener("change", e => {
  if (e.target.dataset.g !== undefined) { sheet.picks[+e.target.dataset.g] = e.target.value; sheetTotal(); }
});
document.addEventListener("input", e => {
  if (e.target.id==="search") renderMenu();
  if (e.target.dataset.lnote !== undefined) cart[+e.target.dataset.lnote].note = e.target.value;
});

renderTabs(); renderMenu(); updateBar();
tableInput.addEventListener("keydown", e => { if (e.key==="Enter") confirmTable(); });
openWelcome();
