/* Stage 3 — local, transparent bundle builder. All prices/offers are fictional. */
(function () {
"use strict";
const form=document.getElementById("bundle-form"); if(!form||typeof meals==="undefined"||!Array.isArray(meals))return;
const selects=["bundle-meal-1","bundle-meal-2","bundle-meal-3"].map(id=>document.getElementById(id));
const output=document.getElementById("bundle-output"),status=document.getElementById("bundle-status");
const money=n=>"₹"+Math.round(n).toLocaleString("en-IN");
function chosen(){const ids=selects.map(s=>Number(s.value));if(ids.some(x=>!x)||new Set(ids).size!==3)return[];return ids.map(id=>meals.find(m=>Number(m.id)===id)).filter(Boolean)}
function preview(){const list=chosen();if(list.length!==3){output.textContent="Choose three different meals to preview your bundle.";return}
const sub=list.reduce((s,m)=>s+Number(m.price),0),save=Math.min(Math.round(sub*.08),100);
output.innerHTML="<strong>"+list.map(m=>m.name).join(" + ")+"</strong><p>Bundle subtotal: "+money(sub)+"</p><p>Illustrative bundle saving (8%, capped at ₹100): <strong>"+money(save)+"</strong></p><p class='bundle-total'>Bundle value after saving: "+money(sub-save)+"</p><small>Fictional catalogue prices. The best eligible offer is applied; offers do not stack.</small>";}
meals.forEach(m=>selects.forEach(s=>{const o=document.createElement("option");o.value=String(m.id);o.textContent=m.name+" · "+m.cuisine+" · "+money(m.price);s.appendChild(o)}));
selects.forEach(s=>s.addEventListener("change",preview));
form.addEventListener("submit",e=>{e.preventDefault();const list=chosen();if(list.length!==3){status.textContent="Please choose three different meals.";return}
let cart;try{cart=JSON.parse(localStorage.getItem("smartMealCart")||"[]")}catch(_){cart=[]}if(!Array.isArray(cart))cart=[];
list.forEach(m=>{const old=cart.find(x=>Number(x.id)===Number(m.id));if(old)old.quantity=Math.min(20,(Number(old.quantity)||0)+1);else cart.push({id:m.id,name:m.name,restaurant:m.restaurant,price:m.price,quantity:1})});
const sub=list.reduce((s,m)=>s+Number(m.price),0),saving=Math.min(Math.round(sub*.08),100);
localStorage.setItem("smartMealCart",JSON.stringify(cart));localStorage.setItem("smartMealBundle",JSON.stringify({ids:list.map(m=>Number(m.id)),saving,createdAt:new Date().toISOString()}));
if(window.gtag){window.gtag("event","add_to_cart",{send_to:"G-DCXP2SM785",currency:"INR",value:sub-saving,items_count:3,item_list_name:"Build Your Own Bundle"});window.gtag("event","bundle_add_to_cart",{send_to:"G-DCXP2SM785",currency:"INR",value:sub-saving,bundle_saving:saving,item_count:3});}
status.textContent="Your three-meal bundle has been added to the demo cart.";location.href="cart.html";});
if(window.gtag)window.gtag("event","view_promotion",{send_to:"G-DCXP2SM785",promotion_name:"Build Your Own Three-Meal Bundle"});
preview();
})();