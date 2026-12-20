const allDeckRecipes = [...podaniaRecipes,...podaniaNewRecipes];
const deckStorageKey = 'podania.decks.v1';
const deckFormats = new Map([[1,{size:10,copies:2}],[2,{size:15,copies:1}]]);
const deckFormat = deck => deck.deckFormat ?? 1;
const templateDecks = () => [...singletonLocalDecks,...podaniaStarter.decks,...allDeckRecipes];
const minFigures = 7;
const maxSaved = 20;
const knownDeckCard = id => byId.has(id) && byId.get(id).type !== 'Ort';
const editableCard = id => knownDeckCard(id) && !byId.get(id).retired;
const editableSite = id => podaniaStarter.decks.some(deck => deck.sites.includes(id));
let savedDecks = [];
let deckDraft;

function validateDeck(deck) {
  if (!deck || typeof deck !== 'object') return null;
  if (typeof deck.id !== 'string' || !/^custom-[a-f0-9-]{36}$/.test(deck.id)) return null;
  const title = typeof deck.title === 'string' ? deck.title.trim() : '';
  if (!title || title.length > 32 || /[\x00-\x1f\x7f]/.test(title)) return null;
  if (!deck.cards || typeof deck.cards !== 'object' || Array.isArray(deck.cards)) return null;
  const format=deckFormats.get(deckFormat(deck));
  if (!format) return null;
  const entries = Object.entries(deck.cards);
  if (entries.some(([id,n]) => !(deckFormat(deck)===2 ? editableCard(id) : knownDeckCard(id)) || !Number.isInteger(n) || n<1 || n>format.copies)) return null;
  if (entries.reduce((n,[,copies]) => n+copies,0) !== format.size) return null;
  if (entries.filter(([id])=>isFigure(id)).reduce((n,[,copies]) => n+copies,0) < minFigures) return null;
  if (!Array.isArray(deck.sites) || deck.sites.length !== 3 || new Set(deck.sites).size !== 3 ||
      !deck.sites.every(editableSite)) return null;
  return {id:deck.id,title,cards:Object.fromEntries(entries),sites:[...deck.sites],...(deckFormat(deck)===2 ? {deckFormat:2} : {})};
}

function readSavedDecks() {
  const raw = localStorage.getItem(deckStorageKey);
  if (raw === null) return {decks:[], ignored:false};
  if (raw.length > 65536) throw Error('Speichermenge');
  const parsed = JSON.parse(raw);
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.decks)) throw Error('Speicherformat');
  const valid = new Map();
  for (const item of parsed.decks.slice(0,maxSaved)) {
    const deck = validateDeck(item);
    if (deck && !valid.has(deck.id)) valid.set(deck.id,deck);
  }
  return {decks:[...valid.values()], ignored:valid.size !== parsed.decks.length};
}

function option(value, title) {
  const elOption = document.createElement('option');
  elOption.value = value;
  elOption.textContent = title;
  return elOption;
}
function deckOptions(select, selected) {
  select.replaceChildren();
  for (const [title,decks] of [['15-Karten-Decks',singletonLocalDecks],['Alte Starter',podaniaStarter.decks],['Alte Testrezepte',allDeckRecipes],['Meine 15-Karten-Decks',savedDecks.filter(deck=>deckFormat(deck)===2)],['Meine alten Decks',savedDecks.filter(deck=>deckFormat(deck)===1)]]) {
    if (!decks.length) continue;
    const group = document.createElement('optgroup');
    group.label = title;
    group.append(...decks.map(deck => option(deck.id,deck.title)));
    select.append(group);
  }
  if (selected && [...select.options].some(o => o.value === selected)) select.value = selected;
}

function chosenDecks(mode) {
  const decks = [...templateDecks(),...savedDecks];
  return Array.from({length:Math.max(2,mode)},(_,i) =>
    decks.find(deck => deck.id === el('deck-seat-'+i).value) || defaultSetupDeck(Math.max(2,mode),i));
}
function defaultSetupDeck(seats, seat) {
  return singletonLocalDecks.find(deck=>deck.id==='single-'+seatDeck(seats,seat,0).id);
}
function gameDeckOptions() {
  const mode = Number(el('mode').value);
  for(let i=0;i<4;i++){
    const select=el('deck-seat-'+i);
    const selected = select.dataset.picked ? select.value : defaultSetupDeck(Math.max(2,mode),i).id;
    deckOptions(select, selected);
    select.onchange=()=>{select.dataset.picked='true';};
    select.parentElement.hidden = i >= Math.max(2,mode);
    select.previousElementSibling.textContent = mode===1 ? (i===0?'Mein Deck':'Deck des Gegners') : 'Deck für Spieler '+(i+1);
  }
}
function editorMessage(message) {
  el('deck-message').textContent = message;
}
function loadDraft(deck, custom) {
  deckDraft = {id:custom ? deck.id : null,deckFormat:deck ? deckFormat(deck) : 2,cards:{...deck?.cards},sites:new Set(deck?.sites || [])};
  el('deck-title').value = custom ? deck.title : '';
  if(deck && !custom) el('deck-title').placeholder = deck.title + ' · Kopie';
  else el('deck-title').placeholder = 'Mein Deck';
  for(const item of el('deck-sites').querySelectorAll('input')) item.checked=deckDraft.sites.has(item.value);
  drawDraft();
}
function drawDraft() {
  const list = el('deck-list');
  list.replaceChildren();
  let total=0, figures=0;
  for(const [id,count] of Object.entries(deckDraft.cards)){
    total+=count;
    if(isFigure(id)) figures+=count;
    const row=document.createElement('li');
    const caption=document.createElement('span');
    caption.textContent=count+'× '+cardName(id);
    row.append(caption);
    const remove=button(row,'−',()=>{
      if(--deckDraft.cards[id]===0){
        delete deckDraft.cards[id];
        drawDraft();
        el('deck-card-picker').focus();
      } else {
        drawDraft();
        [...el('deck-list').querySelectorAll('button')].find(node=>node.dataset.cardId===id)?.focus();
      }
    });
    remove.dataset.cardId=id;
    remove.setAttribute('aria-label','Ein Exemplar von '+cardName(id)+' entfernen');
    list.append(row);
  }
  el('deck-count').textContent=total+'/'+deckFormats.get(deckDraft.deckFormat).size+' Karten · '+figures+' Figuren (mind. '+minFigures+') · '+deckDraft.sites.size+'/3 Orte';
}
// Deck codes carry only a schema version and deck data. Import always starts a new draft.
const codePrefixes = {1:'PODANIA1.',2:'PODANIA2.'};
const codeId = 'custom-00000000-0000-0000-0000-000000000000';
function encodeDeckCode(draft) {
  const deck = validateDeck({...draft,id:codeId});
  if (!deck) throw Error('Deck entspricht nicht den Regeln.');
  const {title,cards,sites} = deck;
  const bytes = new TextEncoder().encode(JSON.stringify({title,cards,sites}));
  return codePrefixes[deckFormat(deck)] + btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeDeckCode(raw) {
  if (typeof raw !== 'string' || raw.length > 6144) throw Error('Der Deckcode ist zu lang.');
  const input = raw.trim();
  const prefix = Object.values(codePrefixes).find(prefix=>input.startsWith(prefix));
  if (!prefix) throw Error('Unbekannte Deckcode-Version.');
  const body = input.slice(prefix.length);
  if (!/^[A-Za-z0-9_-]+$/.test(body) || body.length % 4 === 1) throw Error('Der Deckcode ist beschädigt.');
  let parsed;
  try {
    const binary = atob(body.replace(/-/g,'+').replace(/_/g,'/'));
    const bytes = Uint8Array.from(binary,char=>char.charCodeAt(0));
    parsed = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
  } catch {throw Error('Der Deckcode ist beschädigt.');}
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw Error('Der Deckcode enthält kein gültiges Deck.');
  const deck = validateDeck({id:codeId,title:parsed.title,cards:parsed.cards,sites:parsed.sites,deckFormat:prefix===codePrefixes[2]?2:1});
  if (!deck) throw Error('Der Deckcode enthält unbekannte Karten oder verletzt die Deckregeln.');
  return deck;
}

function initDeckEditor() {
  try {
    const stored = readSavedDecks();
    savedDecks = stored.decks;
    if(stored.ignored) editorMessage('Ungültige gespeicherte Einträge wurden übersprungen.');
  } catch {
    editorMessage('Deckspeicher konnte nicht gelesen werden. Starter und Testrezepte sind verfügbar.');
  }
  const library=el('deck-library'), picker=el('deck-card-picker');
  deckOptions(library);
  gameDeckOptions();
  for(const card of podaniaCards) {
    if(editableCard(card.id)) picker.append(option(card.id,card.name+' · '+card.type+' · '+card.collection));
    if(editableSite(card.id)){
      const label=document.createElement('label');
      const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.value=card.id;
      checkbox.onchange=()=>{
        if(checkbox.checked && deckDraft.sites.size===3){
          checkbox.checked=false;editorMessage('Entferne einen der drei Orte, bevor du einen weiteren wählst.');return;
        }
        if(checkbox.checked)deckDraft.sites.add(card.id);else deckDraft.sites.delete(card.id);
        drawDraft();
      };
      label.append(checkbox,' '+card.name);
      el('deck-sites').append(label);
    }
  }
  const showEffect=()=>{el('deck-preview').textContent=byId.has(picker.value) ? standardCard(byId.get(picker.value)).effect : '';};
  picker.onchange=showEffect;
  showEffect();
  el('deck-add').onclick=()=>{
    const id=picker.value, count=deckDraft.cards[id]||0;
    if(!editableCard(id))return;
    const format=deckFormats.get(deckDraft.deckFormat);
    if(count>=format.copies){editorMessage(deckDraft.deckFormat===2?'Diese Karte ist bereits im Deck.':'Pro Karte sind höchstens zwei Exemplare erlaubt.');return;}
    if(Object.values(deckDraft.cards).reduce((n,v)=>n+v,0) >=format.size){editorMessage('Das Deck ist voll.');return;}
    deckDraft.cards[id]=count+1;
    editorMessage('');drawDraft();
  };
  el('deck-empty').onclick=()=>{loadDraft();editorMessage('Neuer Entwurf.');el('deck-title').focus();};
  el('deck-load').onclick=()=>{
    const custom=savedDecks.find(d=>d.id===library.value);
    const deck=custom || templateDecks().find(d=>d.id===library.value);
    if(!deck)return;
    loadDraft(deck,Boolean(custom));
    editorMessage(custom?'Gespeichertes Deck geöffnet.':'Vorlage kopiert. Die Kopiengrenzen gelten beim Speichern.');
    el('deck-title').focus();
  };
  el('deck-form').onsubmit=event=>{
    event.preventDefault();
    if(!deckDraft.id && savedDecks.length>=maxSaved){editorMessage('In diesem Browser sind bereits 20 Decks gespeichert. Bearbeite ein vorhandenes.');return;}
    const id=deckDraft.id || 'custom-'+crypto.randomUUID();
    const checked=validateDeck({id,title:el('deck-title').value,deckFormat:deckDraft.deckFormat,cards:deckDraft.cards,sites:[...deckDraft.sites]});
    if(!checked){editorMessage('Prüfe den Namen, die Kartenzahl und die drei verschiedenen Orte. Ein Deck braucht mindestens sieben Figuren.');return;}
    const next=[...savedDecks.filter(d=>d.id!==id),checked];
    try {localStorage.setItem(deckStorageKey,JSON.stringify({version:1,decks:next}));}
    catch {editorMessage('Speichern in diesem Browser fehlgeschlagen. Dein Entwurf ist weiter geöffnet.');return;}
    savedDecks=next;
    deckDraft.id=id;
    deckOptions(library,id);
    gameDeckOptions();
    editorMessage('Deck gespeichert. Es ist jetzt oben für jeden Spieler und den Bot wählbar.');
  };
  const codeInput=el('deck-code');
  const codeMessage=message=>{el('deck-code-message').textContent=message;};
  el('deck-export').onclick=()=>{
    try {
      codeInput.value=encodeDeckCode({title:el('deck-title').value,deckFormat:deckDraft.deckFormat,cards:deckDraft.cards,sites:[...deckDraft.sites]});
      codeInput.focus();codeInput.select();
      codeMessage('Deckcode erstellt. Du kannst ihn jetzt kopieren und weitergeben.');
    } catch(error) {codeMessage(error.message);}
  };
  el('deck-import').onclick=()=>{
    try {
      const deck=decodeDeckCode(codeInput.value);
      loadDraft(deck,false);
      el('deck-title').value=deck.title;
      codeMessage('Deck als neuen Entwurf geladen. Speichere es, wenn du es in der Auswahl sehen willst.');
    } catch(error) {codeMessage(error.message);}
  };
  loadDraft();
}
