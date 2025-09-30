// Datos del menú (trilingue)
const MENU = [
  // English
  {id:'en1',lang:'en',name:'Chicken in Creole Sauce with Yellow Rice, Fresh Tomatoes 🍅 and Onions 🧅',desc:'Tender chicken simmered in a traditional Cuban tomato-based sauce. Served with aromatic yellow rice.',price:22.50},
  {id:'en2',lang:'en',name:'Fried Pork Steak with Congri Rice, Caramelized Onions, Tomato & Fried Root Vegetables',desc:'Crispy fried pork served with savory rice and black beans, sweet caramelized onions, and a side of fried yuca and sweet plantain.',price:25.50},
  {id:'en3',lang:'en',name:'Ropa Vieja with White Rice, Red Beans & Tostones',desc:"Classic Cuban 'shredded beef stew' in a rich sauce with peppers and onions. Accompanied by white rice, red beans, and crispy fried plantains.",price:25.50},
  {id:'en4',lang:'en',name:'Veggie: Yuca with Mojo Sauce, Onions & Tomatoes',desc:"Soft yuca root smothered in a zesty garlic-citrus 'mojo' marinade, topped with fresh onions and tomatoes.",price:17.50},
  // Deutsch
  {id:'de1',lang:'de',name:'Huhn in Kreolischer Soße mit Gelbem Reis, Tomaten 🍅 und Zwiebeln 🧅',desc:'Zartes Hähnchen in einer traditionellen kubanischen Tomatensoße geschmort. Serviert mit aromatischem gelbem Reis.',price:22.50},
  {id:'de2',lang:'de',name:'Gebratenes Schweinesteak mit Congri Reis, karamellisierten Zwiebeln, Tomate & frittierten Wurzelgemüsen',desc:'Knusprig gebratenes Schweinefleisch mit würzigem Reis mit schwarzen Bohnen, süßen karamellisierten Zwiebeln und einer Beilage aus frittierter Yuca und Kochbananen.',price:25.50},
  {id:'de3',lang:'de',name:'Ropa Vieja mit Weißem Reis, Kidneybohnen & Tostones',desc:"Das klassische kubanische Gericht 'zerkleinertes Rindfleisch' in einer kräftigen Soße mit Paprika und Zwiebeln. Dazu weißer Reis, rote Bohnen und knusprige frittierte Kochbananen.",price:25.50},
  {id:'de4',lang:'de',name:'Veggie: Yuca mit Mojo-Soße, Zwiebeln & Tomaten',desc:"Weiche Yuca-Wurzel, übergossen mit einer pikanten Knoblauch-Zitrus-Marinade ('Mojo'), verfeinert mit frischen Zwiebeln und Tomaten.",price:17.50},
  // Español
  {id:'es1',lang:'es',name:'Pollo en Salsa Criolla con Arroz Amarillo, Tomate 🍅 y Cebolla 🧅',desc:'Tierno pollo cocinado en una salsa criolla cubana a base de tomate. Servido con arroz amarillo aromático.',price:22.50},
  {id:'es2',lang:'es',name:'Bistec de Cerdo Frito con Congrí, Cebolla Caramelizada, Tomate y Viandas Fritas',desc:'Jugoso bistec de cerdo frito, acompañado de nuestro sabroso congrí (arroz con frijoles negros), dulce cebolla caramelizada y viandas fritas (yuca y plátano).',price:25.50},
  {id:'es3',lang:'es',name:'Ropa Vieja con Arroz Blanco, Frijoles Colorados y Tostones',desc:'Clásico cubano: carne de res desmenuzada en una sabrosa salsa con pimientos y cebollas. Acompañado de arroz blanco, frijoles colorados y tostones (plátanos verdes fritos).',price:25.50},
  {id:'es4',lang:'es',name:'Opción Vegana: Yuca con Mojo, Cebolla y Tomate',desc:"Yuca blanda bañada en nuestra marinada 'mojo' de ajo y cítricos, acompañada de cebolla y tomate fresco.",price:17.50}
];

const state = { lang:'es', cart:{} };

const menuEl = document.getElementById('menu');
const template = document.getElementById('dish-template');
const langSelect = document.getElementById('lang');
const cartItemsEl = document.getElementById('cart-items');
const totalEl = document.getElementById('total');
const exportBtn = document.getElementById('exportCsv');
const copyBtn = document.getElementById('copyClipboard');

langSelect.value = state.lang;
langSelect.addEventListener('change', e=>{
  state.lang = e.target.value;
  renderMenu();
});

function formatPrice(p){
  return new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(p);
}

function renderMenu(){
  menuEl.innerHTML = '';
  const list = MENU.filter(d=>d.lang === state.lang);
  list.forEach(d=>{
    const node = template.content.cloneNode(true);
    node.querySelector('.dish-name').textContent = d.name;
    node.querySelector('.dish-desc').textContent = d.desc;
    node.querySelector('.price').textContent = formatPrice(d.price);
    const addBtn = node.querySelector('.add-btn');
    addBtn.addEventListener('click', ()=> addToCart(d.id));
    menuEl.appendChild(node);
  });
}

function addToCart(id){
  const item = MENU.find(m=>m.id===id);
  if(!item) return;
  if(!state.cart[id]) state.cart[id] = { ...item, qty:0, tags:[] };
  state.cart[id].qty += 1;
  renderCart();
}

function removeFromCart(id){
  delete state.cart[id];
  renderCart();
}

function changeQty(id, delta){
  if(!state.cart[id]) return;
  state.cart[id].qty += delta;
  if(state.cart[id].qty <= 0) removeFromCart(id);
  renderCart();
}

function toggleTag(id, tag){
  const it = state.cart[id];
  if(!it) return;
  const idx = it.tags.indexOf(tag);
  if(idx === -1) it.tags.push(tag); else it.tags.splice(idx,1);
  renderCart();
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  let total=0;
  Object.values(state.cart).forEach(it=>{
    total += it.price * it.qty;
    const row = document.createElement('div');
    row.className='cart-row';
    row.innerHTML = `
      <div style="flex:1">
        <div style="font-weight:600">${it.name}</div>
        <div style="color:#666;font-size:0.92rem">${it.qty} × ${formatPrice(it.price)}</div>
        <div class="tags">
          <span class="tag" data-id="${it.id}" data-tag="Para llevar">Para llevar</span>
          <span class="tag" data-id="${it.id}" data-tag="Sin cebolla">Sin cebolla</span>
        </div>
      </div>
      <div style="text-align:right">
        <div class="qty-controls">
          <button class="small-btn" data-action="dec" data-id="${it.id}">−</button>
          <div style="min-width:28px;text-align:center">${it.qty}</div>
          <button class="small-btn" data-action="inc" data-id="${it.id}">+</button>
        </div>
        <div style="margin-top:8px"><button class="small-btn remove" data-id="${it.id}">Eliminar</button></div>
      </div>`;
    cartItemsEl.appendChild(row);
  });
  // event delegation for tags and qty
  cartItemsEl.querySelectorAll('.tag').forEach(t=>{
    t.addEventListener('click', e=>{
      const id = e.target.dataset.id;
      const tag = e.target.dataset.tag;
      toggleTag(id, tag);
    });
  });
  cartItemsEl.querySelectorAll('[data-action]').forEach(b=>{
    b.addEventListener('click', e=>{
      const id = e.target.dataset.id;
      if(e.target.dataset.action === 'inc') changeQty(id,1); else changeQty(id,-1);
    });
  });
  cartItemsEl.querySelectorAll('.remove').forEach(b=>{
    b.addEventListener('click', e=>{
      removeFromCart(e.target.dataset.id);
    });
  });

  totalEl.textContent = formatPrice(total);
}

function cartToCSV(){
  const rows = [['Language','Dish Name','Quantity','Tags','Unit Price','Line Total']];
  Object.values(state.cart).forEach(it=>{
    const line = [
      it.lang,
      it.name.replace(/"/g,'""'),
      it.qty,
      it.tags.join(';'),
      it.price.toFixed(2),
      (it.price*it.qty).toFixed(2)
    ];
    rows.push(line);
  });
  return rows.map(r => r.map(c=>`"${c}"`).join(',')).join('\n');
}

exportBtn.addEventListener('click', ()=>{
  const csv = cartToCSV();
  const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pedido.csv'; document.body.appendChild(a); a.click();
  a.remove(); URL.revokeObjectURL(url);
});

copyBtn.addEventListener('click', async ()=>{
  const csv = cartToCSV();
  try{
    await navigator.clipboard.writeText(csv);
    alert('Pedido copiado al portapapeles.');
  }catch(e){
    prompt('Copia manualmente el pedido (Ctrl+C):', csv);
  }
});

// init
renderMenu();
renderCart();