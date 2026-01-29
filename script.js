let products = JSON.parse(localStorage.getItem("products")||"[]");
let cart = [];

function login(){
 const role=document.getElementById("role").value;
 hideAll();
 document.getElementById(role).style.display="block";
 if(role==="buyer")loadMarket();
 if(role==="admin")loadAdmin();
}

function logout(){hideAll();document.getElementById("home").style.display="block"}
function hideAll(){document.querySelectorAll("section").forEach(s=>s.style.display="none")}

function upload(){
 const name=pname.value,price=pprice.value,qty=pqty.value;
 const file=pimg.files[0];
 const reader=new FileReader();
 reader.onload=()=>{
 products.push({name,price,qty,img:reader.result});
 localStorage.setItem("products",JSON.stringify(products));
 alert("Uploaded");
 };
 reader.readAsDataURL(file);
}

function loadMarket(){
 market.innerHTML="";
 products.forEach((p,i)=>{
 market.innerHTML+=`
 <div class='card'>
 <img src='${p.img}'>
 <h3>${p.name}</h3>
 <p>KES ${p.price}</p>
 <button onclick='addCart(${i})'>Add to Cart</button>
 </div>`;
 });
}

function addCart(i){cart.push(products[i]);renderCart();}

function renderCart(){
 cartDiv=document.getElementById("cart");
 cartDiv.innerHTML="";
 let total=0;
 cart.forEach(p=>{total+=Number(p.price);cartDiv.innerHTML+=`<p>${p.name} - ${p.price}</p>`});
 cartDiv.innerHTML+=`<b>Total: KES ${total}</b>`;
}

function pay(){
 if(cart.length==0){alert("Cart empty");return;}
 alert("📲 M‑Pesa STK Push sent (simulation)\nPayment Successful!");
 cart=[];renderCart();
}

function loadAdmin(){
 adminProducts.innerHTML="";
 products.forEach(p=>{
 adminProducts.innerHTML+=`
 <div class='card'>
 <img src='${p.img}'>
 <h4>${p.name}</h4>
 <p>KES ${p.price}</p>
 </div>`;
 });
}