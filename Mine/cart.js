const drawer = document.getElementById('cartDrawer');
const scrim = document.getElementById('drawerScrim');
const cartCount = document.querySelectorAll('[data-cart-count]');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

let cart = JSON.parse(localStorage.getItem('gstethics-cart') || '[]');

function openCart(){ if(drawer){drawer.classList.add('open');scrim.classList.add('open');document.body.style.overflow='hidden';} }
function closeCart(){ if(drawer){drawer.classList.remove('open');scrim.classList.remove('open');document.body.style.overflow='';} }

function saveCart(){
  localStorage.setItem('gstethics-cart',JSON.stringify(cart));
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  cartCount.forEach(el=>el.textContent=count);
  const total=cart.reduce((sum,item)=>sum+(item.price*item.qty),0);
  if(cartTotal) cartTotal.textContent='$'+total.toFixed(2);
  if(!cartItems) return;
  if(!cart.length){cartItems.innerHTML='<p class="cart-empty">Your warm-up is empty.<br><br><a href="shop.html" style="border-bottom:1px solid">Shop the drop</a></p>';return;}
  cartItems.innerHTML=cart.map((item,index)=>`<div style="display:grid;grid-template-columns:70px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(37,38,34,.15)"><div style="height:82px;background:#777770;background-image:url('${item.image}');background-size:cover;background-position:center"></div><div><strong style="font-size:10px;text-transform:uppercase">${item.name}</strong><br><span style="font-size:9px">Qty ${item.qty}</span></div><div><span style="font-size:10px">$${(item.price*item.qty).toFixed(2)}</span><br><button data-remove="${index}" style="border:0;background:none;font-size:9px;text-decoration:underline;padding:8px 0 0">Remove</button></div></div>`).join('');
}

document.querySelectorAll('[data-cart-open]').forEach(el=>el.addEventListener('click',openCart));
document.getElementById('closeCart')?.addEventListener('click',closeCart);
scrim?.addEventListener('click',closeCart);

document.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{
  const item={name:button.dataset.add,price:Number(button.dataset.price),image:button.dataset.image,qty:1};
  const found=cart.find(entry=>entry.name===item.name);
  if(found) found.qty++; else cart.push(item);
  saveCart();openCart();
}));

cartItems?.addEventListener('click',event=>{
  const remove=event.target.closest('[data-remove]');
  if(!remove)return;
  cart.splice(Number(remove.dataset.remove),1);saveCart();
});

saveCart();
