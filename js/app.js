(()=>{
const S=SITE,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const byn=n=>n.toFixed(2).replace(".",",")+" Br";
const P=Object.fromEntries(ITEMS.map(a=>[a[0],{id:a[0],cat:a[1],name:a[2],desc:a[3],w:a[4],price:a[5],tag:a[6]}]));
const SC=Object.fromEntries(SETS.map(s=>[s[0],s]));
const IC={tg:'<path d="M21 4 3 11l6 2.2L11 20l3-4.2L19 20z"/><path d="m9 13.2 8-6"/>',vb:'<path d="M5 5h14v10H11l-4 4v-4H5z"/><path d="M9 9c0 3 2 5 5 5l1-1.5-2-1-1 .5c-1-.5-1.5-1-2-2l.5-1-1-2z"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .5c-1-.5-2-1.5-2.5-2.5l.5-1-1-2z"/>',ig:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.8" cy="7.2" r=".6"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${IC[k]}</svg>`;
const socs=()=>[["tg",S.tg,"Telegram"],["vb",S.viber,"Viber"],["wa",S.wa,"WhatsApp"],["ig",S.ig,"Instagram"]].map(([k,u,n])=>`<a class="soc" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${icon(k)}</a>`).join("");
const get=()=>{try{return JSON.parse(localStorage.getItem("ugli-cart")||"{}")}catch{return{}}};
const put=c=>{try{localStorage.setItem("ugli-cart",JSON.stringify(c))}catch{}};
const page=document.body.dataset.page;
const track=(n,d)=>{(window.dataLayer=window.dataLayer||[]).push({event:n,...d});if(S.ymId&&window.ym)window.ym(S.ymId,"reachGoal",n)};
if(S.ymId){(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");window.ym(S.ymId,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true})}
document.head.insertAdjacentHTML("beforeend",`<script type="application/ld+json">${JSON.stringify({
"@context":"https://schema.org",
"@type":["FoodEstablishment","LocalBusiness"],
"name":S.name,
"alternateName":"Угли — шашлык с мангала",
"description":"Доставка горячего шашлыка на берёзовых углях по Столбцам. Сеты, свинина, курица, люля-кебаб, овощи гриль.",
"telephone":S.phone,
"url":location.origin+location.pathname.replace(/[^/]*$/,""),
"image":location.origin+location.pathname.replace(/[^/]*$/,"")+"img/hero.jpg",
"servesCuisine":["Шашлык","Барбекю","Кавказская кухня"],
"priceRange":"$$",
"currenciesAccepted":"BYN",
"paymentAccepted":"Cash, Credit Card, ERIP",
"address":{"@type":"PostalAddress","addressLocality":S.city,"addressCountry":"BY","streetAddress":S.address,"addressRegion":"Минская область"},
"geo":{"@type":"GeoCoordinates","latitude":S.lat,"longitude":S.lng},
"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":S.open,"closes":S.close},
"openingHours":`Mo-Su ${S.open}-${S.close}`,
"hasMenu":location.origin+location.pathname.replace(/[^/]*$/,"")+"menu.html",
"areaServed":{"@type":"City","name":S.city},
"sameAs":[S.tg,S.ig].filter(Boolean)
})}<\/script>`);
const MARK='<img src="img/logo.png" alt="" width="30" height="30">';
const nav=[["index.html","Главная","index"],["menu.html","Меню","menu"],["contacts.html#delivery","Доставка и оплата","delivery"],["contacts.html","Контакты","contacts"]];
document.body.insertAdjacentHTML("afterbegin",`<header class="hd"><div class="wrap"><a class="logo" href="index.html"><span class="mk">${MARK}</span>${S.name}</a>
<nav class="nav" id="nav" aria-label="Основное меню">${nav.map(n=>`<a href="${n[0]}"${n[2]===page?' aria-current="page"':""}>${n[1]}</a>`).join("")}<div class="nav-x"><a class="nav-tel" href="tel:${S.phoneHref}">${S.phone}</a><div class="socs">${socs()}</div></div></nav><span class="sp"></span>
<div class="socs hs">${socs()}</div><a class="tel" href="tel:${S.phoneHref}">${S.phone}</a>
<button class="btn sm line hcb" data-cb type="button">Звонок</button>
<a class="hphone" href="tel:${S.phoneHref}" aria-label="Позвонить"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></a><a class="cartbtn" href="cart.html" aria-label="Корзина"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span class="cw">Корзина</span><b id="cnt">0</b></a>
<button class="burger" id="bg" type="button" aria-label="Меню" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div></header>`);
const L=S.legal;
document.body.insertAdjacentHTML("beforeend",`<footer class="ft"><div class="wrap"><div><a class="logo" href="index.html"><span class="mk">${MARK}</span>${S.name}</a><p>Шашлык на мангале с доставкой по г. ${S.city}.</p><div class="socs" style="margin-top:10px">${socs()}</div></div>
<div><h4>Меню</h4><p><a href="menu.html">Всё меню</a></p><p><a href="cart.html">Корзина</a></p><p><a href="contacts.html#delivery">Доставка и оплата</a></p><p><a href="contacts.html">Контакты</a></p></div>
<div><h4>Контакты</h4><p><a href="tel:${S.phoneHref}">${S.phone}</a></p><p>${S.address}</p><p>${S.hours}</p></div>
<p class="cp">© ${new Date().getFullYear()} ${S.name}. Цены в белорусских рублях (Br). ${L.name?`${L.name}, УНП ${L.unp}. `:""}<a href="legal.html">Оферта, конфиденциальность, реквизиты</a></p></div></footer>
<nav class="bar" aria-label="Быстрые действия"><a href="menu.html">Меню</a><a href="tel:${S.phoneHref}">Позвонить</a><a class="bc" href="cart.html">Корзина · <b id="cnt2">пусто</b></a></nav>
<div class="modal" id="cbm" hidden><div class="box"><button class="x" type="button" data-x aria-label="Закрыть">×</button><h3 style="margin-bottom:12px;font-size:1.4rem">Перезвоним за 5 минут</h3>
<form data-form="Заказать звонок"><label>Имя<input name="name" required autocomplete="name"></label><label>Телефон<input name="phone" type="tel" required placeholder="+375" autocomplete="tel"></label>
<button class="btn">Жду звонка</button></form></div></div><div class="toast" id="toast" hidden></div>`);
const boot=$("#boot");
if(boot){if(document.documentElement.classList.contains("noboot"))boot.remove();else{$(".bn",boot).textContent=S.name;const hide=()=>{boot.classList.add("done");try{sessionStorage.setItem("ugli-boot","1")}catch{}};addEventListener("load",()=>setTimeout(hide,1100));setTimeout(hide,3000)}}
$$("form[data-form]").forEach(f=>f.insertAdjacentHTML("afterbegin",'<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">'));
$$("form[data-form]:not([data-order])").forEach(f=>f.insertAdjacentHTML("beforeend",'<p class="fine">Отправляя форму, вы соглашаетесь с <a href="legal.html#privacy">политикой конфиденциальности</a>.</p>'));
$$("[data-s]").forEach(e=>{const k=e.dataset.s;e.textContent=["minOrder","freeFrom","fee"].includes(k)?S[k]+" Br":S[k]});
const toast=m=>{const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,1800)};
const nv=$("#nav"),bg=$("#bg"),setNav=o=>{nv.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)};
bg.onclick=()=>setNav(!nv.classList.contains("open"));
nv.addEventListener("click",e=>{if(e.target.closest("a"))setNav(false)});
document.addEventListener("click",e=>{if(!e.target.closest(".hd"))setNav(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")setNav(false)});
matchMedia("(min-width:861px)").addEventListener("change",e=>{if(e.matches)setNav(false)});
const cm=$("#cbm");
document.addEventListener("click",e=>{
 if(e.target.closest("[data-cb]"))cm.hidden=false;
 if(e.target===cm||e.target.closest("[data-x]"))cm.hidden=true;
 if(e.target.closest("[data-clear]")){put({});count()}
 const a=e.target.closest("[data-add]");if(a){const c=get(),id=a.closest("[data-id]").dataset.id;c[id]=(c[id]||0)+1;put(c);count();toast("Добавлено: "+P[id].name);track("add_to_cart",{id});if(cb)drawCart()}
});
function count(){const c=get();let n=0,s=0;for(const[i,q]of Object.entries(c))if(P[i]){n+=q;s+=P[i].price*q}$("#cnt").textContent=n;$("#cnt2").textContent=n?byn(s):"пусто"}
const IMGS=new Set(PHOTOS);
const SV={rib:'<path d="M14 34h58a15 15 0 0 1 0 30H14z"/><circle cx="14" cy="38" r="8"/><circle cx="14" cy="60" r="8"/>',leg:'<ellipse cx="40" cy="40" rx="24" ry="20"/><path d="M52 54 76 78" stroke="currentColor" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="80" cy="76" r="7"/><circle cx="74" cy="85" r="7"/>',lamb:'<path d="M10 86 90 14" stroke="currentColor" stroke-width="3" fill="none"/><g transform="rotate(-42 50 50)"><rect x="16" y="38" width="22" height="24" rx="8"/><rect x="42" y="38" width="14" height="24" rx="6" opacity=".6"/><rect x="60" y="38" width="22" height="24" rx="8"/></g>',lula:'<path d="M10 86 90 14" stroke="currentColor" stroke-width="3" fill="none"/><g transform="rotate(-42 50 50)"><rect x="12" y="38" width="76" height="24" rx="12"/></g>',fish:'<ellipse cx="44" cy="50" rx="32" ry="18"/><path d="M72 50 94 32v36z"/><circle cx="28" cy="45" r="3.5" fill="#000" opacity=".4"/>',cake:'<ellipse cx="50" cy="66" rx="36" ry="13" opacity=".6"/><ellipse cx="50" cy="52" rx="36" ry="13" opacity=".8"/><ellipse cx="50" cy="38" rx="36" ry="13"/>',cup:'<path d="M26 26h48l-6 56H32z"/><path d="M56 26 66 8" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/>',bot:'<path d="M43 8h14v16l9 13v46a7 7 0 0 1-7 7H41a7 7 0 0 1-7-7V37l9-13z"/>'};
const NF={p3:"rib",m3:"rib",b3:"rib",c4:"leg",b2:"lamb",l3:"lula",f1:"fish",f2:"fish",s5:"cake",d1:"cup",d2:"cup",d3:"cup",d4:"bot"};
const nfi=(k,c)=>`<i class="nf nf-${c}"><svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${SV[k]}</svg></i>`;
const img=p=>IMGS.has(p.id)?`<img src="img/menu/${p.id}.jpg" alt="${p.name} — доставка шашлыка в Столбцах" loading="lazy" width="480" height="360">`:nfi(NF[p.id]||"lamb",p.cat);
const TG={hit:"Хит",new:"Новинка",hot:"Остро"};
const srv=p=>["pork","chicken","beef","fish","lula"].includes(p.cat)?`<p class="srv">С маринованным луком и зеленью, лаваш отдельно${p.tag==="hot"?" · острое":""}</p>`:p.cat==="marinade"?'<p class="srv">Сырое, вес указан до приготовления</p>':"";
const card=p=>{const s=SC[p.id],d=s?`${s[1]}: ${s[2].join(", ")}`:p.desc,ln=page==="index",u=`menu.html#${p.id}`,tg=p.tag?`<span class="tag ${p.tag}">${TG[p.tag]}</span>`:"";return`<article class="card"${page==="menu"?` id="${p.id}"`:""} data-id="${p.id}">${ln?`<a class="ph" href="${u}" aria-label="${p.name} — в меню">${img(p)}${tg}</a>`:`<div class="ph">${img(p)}${tg}</div>`}<div class="cb"><h3>${ln?`<a href="${u}">${p.name}</a>`:p.name}</h3><p class="d">${d}</p>${srv(p)}<div class="buy"><b>${byn(p.price)}<small>${p.w}</small></b><button class="btn sm" type="button" data-add>В корзину</button></div></div></article>`};
const openEnv=(c,o)=>{c.classList.toggle("is-open",o);$(".env-face",c).setAttribute("aria-expanded",o);$(".hint",c).textContent=o?"Скрыть состав":"Показать состав"};
const env=(id,who,comp,inMenu)=>{const p=P[id];return`<article class="env" id="${id}" data-id="${id}"><button class="env-face" type="button" aria-expanded="false"><span class="ph">${img(p)}<i class="flap"></i><b class="seal">${S.name[0]}</b><span class="who">${who}</span></span><span class="env-meta"><b>${p.name}</b><em class="for">${who}</em><small>${p.w}</small><span class="hint">Показать состав</span></span></button><div class="env-letter"><div><ul class="comp">${comp.map(x=>`<li>${x}</li>`).join("")}</ul></div></div><div class="buy env-buy"><b>${byn(p.price)}</b>${inMenu?"":`<a class="lnk" href="menu.html#${id}">В меню</a>`}<button class="btn sm" type="button" data-add>В корзину</button></div></article>`};
if(page==="index"&&$("#sets"))$("#sets").innerHTML=SETS.map(([id,w,c])=>env(id,w,c,false)).join("");
document.addEventListener("click",e=>{const f=e.target.closest(".env-face");if(f){const c=f.closest(".env");openEnv(c,!c.classList.contains("is-open"))}});
const hits=$("#hits");if(hits)hits.innerHTML=Object.values(P).filter(p=>p.tag==="hit"&&p.cat!=="sets").map(card).join("");
const why=$("#why");if(why)why.innerHTML=WHY.map(w=>`<div class="box"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");
if(REVIEWS.length&&$("#revSec")){$("#revSec").hidden=false;$("#revs").innerHTML=REVIEWS.map(r=>`<figure class="box" style="margin:0"><blockquote>${r.text}</blockquote><figcaption>${r.name}${r.src?` · ${r.url?`<a href="${r.url}" target="_blank" rel="noopener">${r.src}</a>`:r.src}`:""}</figcaption></figure>`).join("")}
const CI={pork:"p2",chicken:"c2",beef:"b1",lula:"l2",sides:"s2",marinade:"m1",sauce:"z2",fish:"f1",drinks:"d1"};//{
const chips=$("#chips");if(chips)chips.innerHTML=CATS.filter(c=>c[0]!=="sets").map(c=>`<a class="tile" href="menu.html#${c[0]}">${CI[c[0]]?`<img src="img/menu/${CI[c[0]]}.jpg" alt="" loading="lazy" width="320" height="240">`:nfi(TI[c[0]]||"lamb",c[0])}<span>${c[1]}</span></a>`).join("");
const mn=$("#menuBox");if(mn){$("#tabs").innerHTML=CATS.map(c=>`<a class="chip" href="#${c[0]}">${c[1]}</a>`).join("");
 mn.innerHTML=CATS.map(c=>`<section class="menu-sec" id="${c[0]}"><h2>${c[1]}</h2>${c[0]==="sets"?`<div class="setgrid">${SETS.map(([id,w,cp])=>env(id,w,cp,true)).join("")}</div>`:`<div class="grid">${Object.values(P).filter(p=>p.cat===c[0]).map(card).join("")}</div>`}</section>`).join("");
 const t=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
 if(t&&t.matches(".card,.env")){if(t.matches(".env"))openEnv(t,true);t.classList.add("hl");setTimeout(()=>t.classList.remove("hl"),2600)}}
$$("[data-map]").forEach(m=>{const d=.012;m.innerHTML=`<iframe class="map" loading="lazy" title="Карта: ${S.address}" src="https://www.openstreetmap.org/export/embed.html?bbox=${S.lng-d},${S.lat-d/2},${S.lng+d},${S.lat+d/2}&layer=mapnik&marker=${S.lat},${S.lng}"></iframe>`});
$$("[data-soc]").forEach(e=>e.innerHTML=socs());
/* корзина */
var cb=$("#cartBox");let mode="delivery";
function totals(){const c={};for(const[i,q]of Object.entries(get()))if(P[i])c[i]=q;const sub=Object.entries(c).reduce((s,[i,n])=>s+P[i].price*n,0);const fee=mode==="pickup"||!sub?0:(sub>=S.freeFrom?0:S.fee);return{c,sub,fee,total:sub+fee}}
const UP=["z1","z3","s1","s2","d1"];
function drawCart(){const f0=$("form",cb),old=f0?new FormData(f0):null;const{c,sub,fee,total}=totals(),ids=Object.keys(c);
 if(!ids.length){cb.innerHTML=`<div class="box empty"><h3>Корзина пуста</h3><p class="mut">Выберите шашлык в меню — он появится здесь.</p><a class="btn" href="menu.html">Перейти в меню</a></div>`;return}
 const left=S.minOrder-sub,ups=UP.filter(i=>!c[i]);
 const prog=mode!=="delivery"?"":sub>=S.freeFrom?'<div class="prog ok"><div><i style="width:100%"></i></div><p>Доставка бесплатная</p></div>':`<div class="prog"><div><i style="width:${Math.round(sub/S.freeFrom*100)}%"></i></div><p>До бесплатной доставки <b>${byn(S.freeFrom-sub)}</b>. Добавьте товаров на эту сумму.</p></div>`;
 cb.innerHTML=`<div class="cart"><div class="box"><h2 style="font-size:1.5rem">Ваш заказ</h2>${ids.map(i=>{const p=P[i];return`<div class="ci" data-id="${i}"><div class="ph">${img(p)}</div><div><h3>${p.name}</h3><small>${p.w} · ${byn(p.price)}</small></div><div style="text-align:right"><div class="qty"><button type="button" data-q="-1" aria-label="Меньше">−</button><span>${c[i]}</span><button type="button" data-q="1" aria-label="Больше">+</button></div><div><b>${byn(p.price*c[i])}</b></div></div></div>`}).join("")}
${prog}<div class="sum"><div><span>Блюда</span><span>${byn(sub)}</span></div><div><span>Доставка</span><span>${mode==="pickup"?"самовывоз — 0":fee?byn(fee):"бесплатно"}</span></div><div class="t"><span>Итого</span><span>${byn(total)}</span></div></div>
${mode==="delivery"&&left>0?`<p class="warn">Минимальная сумма заказа на доставку — ${byn(S.minOrder)}. Добавьте ещё на ${byn(left)}.</p>`:""}
${ups.length?`<h3 class="upt">Добавьте к заказу</h3><div class="ups">${ups.map(i=>`<div class="up" data-id="${i}"><span>${P[i].name}<small>${P[i].w} · ${byn(P[i].price)}</small></span><button class="btn sm line" type="button" data-add aria-label="Добавить ${P[i].name}">+</button></div>`).join("")}</div>`:""}</div>
<div class="box side"><h2 style="font-size:1.5rem">Оформление</h2>${orderForm()}</div></div>`;
 const f=$("form",cb);
 if(old)for(const[k,v]of old){const el=f.elements[k];if(el&&el.type!=="radio"&&el.type!=="checkbox")el.value=v}
 $$("[name=mode]",f).forEach(r=>r.onchange=()=>{mode=r.value;drawCart()});
 const sync=()=>{const l=$("#later",f);l.hidden=f.elements.when.value!=="later";f.elements.date.required=f.elements.tm.required=!l.hidden;f.elements.date.min=new Date().toISOString().slice(0,10)};
 f.elements.when.onchange=sync;sync()}
const orderForm=()=>`<form data-form="Заказ" data-order><div class="seg"><label><input type="radio" name="mode" value="delivery" ${mode==="delivery"?"checked":""}><span>Доставка</span></label><label><input type="radio" name="mode" value="pickup" ${mode==="pickup"?"checked":""}><span>Самовывоз</span></label></div>
<div class="row2"><label>Имя<input name="name" required autocomplete="name"></label><label>Телефон<input name="phone" type="tel" required placeholder="+375" autocomplete="tel"></label></div>
${mode==="delivery"?`<label>Улица и дом<input name="street" required autocomplete="street-address"></label><div class="row2"><label>Квартира / офис<input name="flat"></label><label>Подъезд / этаж<input name="floor"></label></div>`:`<p class="mut" style="margin:0">Заберёте по адресу: ${S.address}</p>`}
<div class="row2"><label>Когда<select name="when"><option value="asap">Как можно скорее (${S.eta})</option><option value="later">Ко времени</option></select></label><label>Оплата<select name="pay"><option>Наличными</option><option>Картой курьеру</option><option>ЕРИП</option></select></label></div>
<div class="row2" id="later" hidden><label>Дата<input type="date" name="date"></label><label>Время<input type="time" name="tm"></label></div>
<label>Комментарий<textarea name="note" rows="2" placeholder="Без лука, острее, позвонить за 10 минут…"></textarea></label>
<label class="chk"><input type="checkbox" required> <span>Согласен с <a href="legal.html#offer" target="_blank">офертой</a> и <a href="legal.html#privacy" target="_blank">обработкой персональных данных</a></span></label><button class="btn">Оформить заказ</button></form>`;
if(cb){cb.onclick=e=>{const q=e.target.closest("[data-q]");if(!q)return;const id=q.closest("[data-id]").dataset.id,c=get();c[id]+=+q.dataset.q;if(c[id]<=0)delete c[id];put(c);count();drawCart()};drawCart()}
/* отправка форм */
document.addEventListener("submit",async e=>{const f=e.target.closest("[data-form]");if(!f)return;e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),kind=f.dataset.form,isO=f.hasAttribute("data-order"),Ln=[`${S.name} — ${kind}`];let tot=0;
 if(isO){const t=totals();tot=t.total;if(!t.sub)return toast("Корзина пуста");if(mode==="delivery"&&t.sub<S.minOrder)return toast("Минимальный заказ — "+byn(S.minOrder));
  Ln.push(...Object.entries(t.c).map(([i,n])=>`${P[i].name} × ${n} = ${byn(P[i].price*n)}`),`Доставка: ${byn(t.fee)}`,`ИТОГО: ${byn(t.total)}`,"",mode==="pickup"?"Самовывоз":`Адрес: ${d.street}, кв. ${d.flat||"-"}, эт. ${d.floor||"-"}`,`Время: ${d.when==="later"?`${d.date} ${d.tm}`:"как можно скорее"}`,`Оплата: ${d.pay}`)}
 Ln.push(`Имя: ${d.name}`,`Тел.: ${d.phone}`);if(d.note)Ln.push(`Комментарий: ${d.note}`);
 const text=Ln.join("\n");let sent=false;
 if(d.website){sent=true}else if(S.web3key){try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:S.web3key,subject:`${S.name}: ${kind}`,from_name:S.name,name:d.name,phone:d.phone,message:text})});sent=r.ok&&(await r.json()).success}catch{}}
 else if(S.endpoint){try{sent=(await fetch(S.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind,text,name:d.name,phone:d.phone})})).ok}catch{}}
 const q=encodeURIComponent(text),host=isO?cb:(f.closest(".box")||f.parentElement);
 const msg=sent?"Мы свяжемся с вами в ближайшее время.":(S.endpoint||S.web3key)?`Не удалось отправить автоматически. Отправьте заявку в мессенджер или позвоните: ${S.phone}.`:"Отправьте заявку в мессенджер — так мы увидим её сразу. Корзина сохранится, пока вы не отправите.";
 host.innerHTML=`<div class="${isO?"box ":""}done"><h3>${sent?"Заявка принята":"Почти готово"}</h3><p>${msg}</p>${sent?"":`<div class="cta"><a class="btn green" data-clear target="_blank" rel="noopener" href="https://wa.me/${S.waNumber}?text=${q}">WhatsApp</a><a class="btn" data-clear target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(S.tg)}&text=${q}">Telegram</a></div>`}</div>`;
 track(isO?"order":"callback",{total:tot,auto:sent});if(isO&&sent){put({});count()}
});
count();
})();
