/* V2 discovery — transparent, rule-based recommendation with simulated AI-style explanation. */
const discoveryForm=document.getElementById("discovery-form");
const resultsContainer=document.getElementById("restaurant-results");
const resultsSummary=document.getElementById("results-summary");
let activePack="all",searchText="";
const favoritesKey="smartMealFavorites";
function favorites(){try{return JSON.parse(localStorage.getItem(favoritesKey)||"[]")}catch{return []}}
function gaEvent(name,params={}){if(typeof window.gtag==="function")window.gtag("event",name,Object.assign({send_to:"G-DCXP2SM785"},params))}
function displayMeals(list){
 resultsContainer.replaceChildren();
 resultsSummary.textContent=list.length+" fictional meal"+(list.length===1?"":"s")+" match your choices.";
 if(!list.length){resultsContainer.innerHTML='<article class="card"><h3>No matching meals yet</h3><p>Try a larger budget, a longer delivery estimate, or another recommendation pack.</p></article>';return}
 const saved=favorites();
 for(const meal of list){
 const card=document.createElement("article");card.className="restaurant-card";
 const favorite=saved.includes(meal.id);
 card.innerHTML='<div class="v2-photo"><img loading="lazy" alt="'+meal.imageAlt+'" src="'+meal.image+'"><span class="v2-tag">'+(meal.badge||"Fictional menu")+'</span></div><div class="restaurant-card-content"><button class="v2-heart" type="button" aria-label="Toggle favorite" aria-pressed="'+favorite+'" data-favorite="'+meal.id+'">'+(favorite?"♥":"♡")+'</button><p class="eyebrow">'+meal.cuisine+' · '+meal.diet+'</p><h3>'+meal.name+'</h3><p class="v2-small">'+meal.restaurant+' · Fictional</p><div class="restaurant-meta"><strong class="price">₹'+meal.price+'</strong><span>≈ '+meal.deliveryTime+' min demo estimate</span></div><a class="button" href="menu.html?id='+meal.id+'">Explore meal →</a></div>';
 card.querySelector("img").addEventListener("error",e=>{e.target.style.display="none"});
 resultsContainer.appendChild(card)
 }
}
function applyMealFilters(event){
 if(event)event.preventDefault();
 const budget=Number(document.getElementById("budget").value);
 const cuisine=document.getElementById("cuisine").value;
 const diet=document.getElementById("diet").value;
 const time=Number(document.getElementById("delivery").value);
 let list=meals.filter(m=>m.price<=budget&&(cuisine==="all"||m.cuisine===cuisine)&&(diet==="all"||m.diet===diet)&&m.deliveryTime<=time&&(!searchText||(m.name+" "+m.restaurant+" "+m.cuisine).toLowerCase().includes(searchText)));
 if(activePack==="budget")list=list.filter(m=>m.price<=199).sort((a,b)=>a.price-b.price);
 if(activePack==="protein")list=list.filter(m=>/paneer|chicken|chickpea|protein|bean|dal|egg/i.test(m.name));
 if(activePack==="quick")list=list.filter(m=>m.deliveryTime<=25).sort((a,b)=>a.deliveryTime-b.deliveryTime);
 if(activePack==="sunday")list=list.filter(m=>/biryani|pizza|thali|pasta|dosa|burger|taco|lasagna|burrito/i.test(m.name));
 if(activePack==="favorites")list=list.filter(m=>favorites().includes(m.id));
 displayMeals(list);
}
discoveryForm.addEventListener("submit",applyMealFilters);
discoveryForm.addEventListener("reset",()=>setTimeout(()=>{activePack="all";searchText="";document.querySelectorAll("[data-pack]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.pack==="all")));document.getElementById("meal-search").value="";applyMealFilters()},0));
document.getElementById("meal-search").addEventListener("input",e=>{searchText=e.target.value.trim().toLowerCase();applyMealFilters();gaEvent("meal_search",{search_length:searchText.length})});
document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>{activePack=b.dataset.pack;document.querySelectorAll("[data-pack]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));gaEvent("recommendation_select",{recommendation_pack:activePack});applyMealFilters()}));
resultsContainer.addEventListener("click",e=>{const b=e.target.closest("[data-favorite]");if(!b)return;const id=Number(b.dataset.favorite),saved=favorites();const next=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem(favoritesKey,JSON.stringify(next));if(!saved.includes(id))gaEvent("favorite_add",{item_id:String(id)});applyMealFilters()});
const calc=document.getElementById("meal-calculator");
calc.addEventListener("submit",e=>{e.preventDefault();const budget=Number(document.getElementById("calc-budget").value),people=Number(document.getElementById("calc-people").value),diet=document.getElementById("calc-diet").value;const per=budget/people;const matches=meals.filter(m=>m.price<=per&&(diet==="all"||m.diet===diet)).sort((a,b)=>b.price-a.price).slice(0,3);const out=document.getElementById("calc-output");out.textContent=matches.length?"Smart match (rule-based, not trained AI): ₹"+per.toFixed(0)+" per person. Try "+matches.map(m=>m.name+" (₹"+m.price+")").join(", ")+". Prices are fictional.":"No meal fits that per-person budget and diet. Try increasing the budget.";gaEvent("calculator_use",{party_size:people,budget_band:budget<500?"under_500":budget<1000?"500_999":"1000_plus",result_count:matches.length})});
const offer=document.getElementById("offer-calc");
offer.addEventListener("submit",e=>{e.preventDefault();const amount=Number(document.getElementById("offer-amount").value),code=document.getElementById("offer-code").value.trim().toUpperCase();const pct=code==="SMART10"?10:code==="SUNDAY15"?15:0;const discount=Math.min(Math.round(amount*pct/100),pct===15?120:80);document.getElementById("offer-output").textContent=pct?"Illustrative savings: ₹"+discount+". Demo total: ₹"+(amount-discount)+". This is a sample offer, not a live coupon.":"Try SMART10 (10% up to ₹80) or SUNDAY15 (15% up to ₹120). Demo only.";gaEvent("coupon_apply",{coupon_valid:Boolean(pct),discount_amount:discount})});
applyMealFilters();
