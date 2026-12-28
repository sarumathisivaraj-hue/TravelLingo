const destinations = [
  {id:1,city:"Chennai",country:"India",language:"Tamil",flag:"🇮🇳",tag:"CULTURE & COAST",
   image:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh9mqlO05I09JwkQgawgz97uSCEg8uascDCIVTNyJBmteCdj2wQFdpIG4&s=10",
    description:"Colourful culture, coastal views and timeless temples.",phrases:[
    {local:"Vanakkam",meaning:"Hello",category:"Greetings",pronunciation:"va-nak-kam"},
    {local:"Nandri",meaning:"Thank you",category:"Greetings",pronunciation:"nan-dri"},
    {local:"Idhu evvalavu?",meaning:"How much is this?",category:"Shopping",pronunciation:"i-dhu ev-va-la-vu"},
    {local:"Toilet enga irukku?",meaning:"Where is the restroom?",category:"Travel",pronunciation:"toi-let en-ga i-ruk-ku"},
    {local:"Thanni venum",meaning:"I need water",category:"Food",pronunciation:"than-ni ve-num"}]},
  {id:2,city:"Paris",country:"France",language:"French",flag:"🇫🇷",tag:"ART & ROMANCE",
   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3hA1iWPrRQf0AlwYR-ny3KFP3oibiNtCCA-QrxN2bFixq1o16wt9GbOmg&s=10",
    description:"Charming streets, iconic art and lovely cafés.",phrases:[
    {local:"Bonjour",meaning:"Hello",category:"Greetings",pronunciation:"bon-zhoor"},
    {local:"Merci",meaning:"Thank you",category:"Greetings",pronunciation:"mehr-see"},
    {local:"Combien ça coûte ?",meaning:"How much does it cost?",category:"Shopping",pronunciation:"kom-byan sa koot"},
    {local:"Où est la gare ?",meaning:"Where is the station?",category:"Travel",pronunciation:"oo eh la gar"},
    {local:"L'addition, s'il vous plaît",meaning:"The bill, please",category:"Food",pronunciation:"la-dee-syon seel voo pleh"}]},
  {id:3,city:"Tokyo",country:"Japan",language:"Japanese",flag:"🇯🇵",tag:"CITY & TRADITION",
   image:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQwDTMsJL95stsVxGvawWGKXE3zPXu2otcSL3HTCD4b399Ipn5Kj99GK4&s=10",
    description:"A vibrant mix of modern life and rich tradition.",phrases:[
    {local:"Konnichiwa",meaning:"Hello",category:"Greetings",pronunciation:"kon-nee-chee-wa"},
    {local:"Arigatou",meaning:"Thank you",category:"Greetings",pronunciation:"ah-ree-gah-toh"},
    {local:"Ikura desu ka?",meaning:"How much is it?",category:"Shopping",pronunciation:"ee-koo-rah dess kah"},
    {local:"Eki wa doko desu ka?",meaning:"Where is the station?",category:"Travel",pronunciation:"eh-kee wa doh-koh dess kah"},
    {local:"Mizu o kudasai",meaning:"Water, please",category:"Food",pronunciation:"mee-zoo oh koo-dah-sigh"}]}
];
let selectedDestination=destinations[0],questionIndex=0,answered=false;
const $=id=>document.getElementById(id);
function renderDestinations(list){
  $("destinationGrid").innerHTML="";
  $("resultsLabel").textContent=list.length?`SHOWING ${list.length} DESTINATION${list.length===1?"":"S"}`:"NO MATCHES FOUND";
  if(!list.length){$("destinationGrid").innerHTML='<p class="empty-state">No destinations found. Try another city or language.</p>';return;}
  list.forEach(d=>{
    const card=document.createElement("article");card.className="destination-card";
    card.innerHTML=`<div class="destination-image"><img src="${d.image}" alt="${d.city} travel destination" loading="lazy"><span class="destination-tag">${d.tag}</span></div><div class="destination-info"><div class="destination-title"><h3>${d.city}, ${d.country}</h3><span>${d.flag}</span></div><p>${d.description}</p><div class="destination-bottom"><small>Language · ${d.language}</small><button type="button">Explore phrases ↗</button></div></div>`;
    card.querySelector("button").addEventListener("click",()=>selectDestination(d.id));$("destinationGrid").appendChild(card);
  });
}
function selectDestination(id){
  selectedDestination=destinations.find(d=>d.id===id);
  $("phraseLanguage").textContent=`${selectedDestination.language.toUpperCase()} PHRASEBOOK`;
  $("selectedFlag").textContent=selectedDestination.flag;
  $("phraseTitle").textContent=`Useful ${selectedDestination.language} phrases`;
  $("phraseSubtitle").textContent=`For your visit to ${selectedDestination.city}, ${selectedDestination.country}`;
  $("categoryFilter").value="All";renderPhrases();
  $("learn").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderPhrases(){
  const category=$("categoryFilter").value;
  const phrases=selectedDestination.phrases.filter(p=>category==="All"||p.category===category);
  $("phraseGrid").innerHTML="";$("phraseCount").textContent=`${phrases.length} PHRASE${phrases.length===1?"":"S"}`;
  if(!phrases.length){$("phraseGrid").innerHTML='<p class="empty-state">No phrases in this category yet.</p>';return;}
  phrases.forEach(p=>{
    const item=document.createElement("div");item.className="phrase-item";
    item.innerHTML=`<div><div class="local">${p.local}</div><div class="meaning">${p.meaning}</div><div class="pronunciation">Say it: ${p.pronunciation}</div></div><button class="save-button" type="button">☆ Save</button>`;
    const button=item.querySelector("button");button.addEventListener("click",()=>savePhrase(p,button));$("phraseGrid").appendChild(item);
  });
}
function savePhrase(phrase,button){
  const saved=JSON.parse(localStorage.getItem("travelLingoSaved")||"[]");
  const key=`${selectedDestination.city}:${phrase.local}`;
  const exists=saved.some(p=>p.key===key);
  if(!exists){saved.push({...phrase,key,city:selectedDestination.city,language:selectedDestination.language});localStorage.setItem("travelLingoSaved",JSON.stringify(saved));}
  button.textContent=exists?"✓ Saved":"✓ Saved";button.classList.add("saved");
}
$("destinationSearch").addEventListener("input",e=>{
  const term=e.target.value.toLowerCase().trim();
  renderDestinations(destinations.filter(d=>`${d.city} ${d.country} ${d.language}`.toLowerCase().includes(term)));
});
$("categoryFilter").addEventListener("change",renderPhrases);
const questions=[
  {phrase:"Merci",answer:"Thank you",options:["Good morning","Thank you","Goodbye","Please"]},
  {phrase:"Vanakkam",answer:"Hello",options:["Hello","Sorry","Water","Goodbye"]},
  {phrase:"Arigatou",answer:"Thank you",options:["Where is it?","Hello","Thank you","How much?"]}
];
function showQuestion(){
  const q=questions[questionIndex];answered=false;$("quizQuestion").textContent=q.phrase;
  $("quizProgress").textContent=`QUESTION ${String(questionIndex+1).padStart(2,"0")} / 03`;$("quizFeedback").textContent="Choose the correct meaning to continue.";
  $("quizOptions").innerHTML="";
  q.options.forEach(option=>{const b=document.createElement("button");b.type="button";b.textContent=option;b.addEventListener("click",()=>{
    if(answered)return;answered=true;
    $("quizFeedback").textContent=option===q.answer?"Correct! Great job. ✨":`Good try! The correct answer is “${q.answer}”.`;
    $("quizOptions").querySelectorAll("button").forEach(x=>x.disabled=true);
  });$("quizOptions").appendChild(b);});
}
$("nextQuestion").addEventListener("click",()=>{questionIndex=(questionIndex+1)%questions.length;showQuestion();});
$("menuToggle").addEventListener("click",()=>{const nav=$("navLinks");const open=nav.classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
$("navLinks").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("navLinks").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
renderDestinations(destinations);renderPhrases();showQuestion();
