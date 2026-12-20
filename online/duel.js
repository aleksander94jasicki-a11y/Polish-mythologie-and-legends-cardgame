'use strict';

const $ = id => document.getElementById(id);
const languageKeyOnline = 'podania.language.v1';
const sessionKey = 'podania.online.session.v1';
const relayOrigin = location.origin === "https://aleksander94jasicki-a11y.github.io" ? "https://podania-private-duel-relay.aleksander94-jasicki.chatgpt.site" : '';
const cardMap = new Map(podaniaCards.map(card=>[card.id,card]));
const actionsText = {pass:'Passen',reposition:'Reisen',retell:'Sage erzählen','confirm-round':'Runde bestätigen','choose-fern':'Farnblüte wählen','cellar-boon':'Schatzentscheidung'};
const opaque = /^[A-Za-z0-9_-]{32}$/;
const saved = key => {
  try {return localStorage.getItem(key);} catch {return null;}
};
function keep(key,value) {
  try {localStorage.setItem(key,value);} catch {}
}
function sessionFromStorage() {
  try {
    const obj = JSON.parse(sessionStorage.getItem(sessionKey));
    return obj && opaque.test(obj.id) && opaque.test(obj.session) ? obj : null;
  } catch {return null;}
}
function inviteFromHash() {
  const [id,invite] = location.hash.slice(1).split('.');
  return opaque.test(id) && opaque.test(invite) ? {id,invite} : null;
}

let lang = saved(languageKeyOnline) === 'en' ? 'en' : 'de';
let invitation = inviteFromHash();
let session = sessionFromStorage();
if (invitation && invitation.id !== session?.id) session = null;
let view, choice = null, busy = false, errorKey = '';

const tx = (de,en) => lang === 'en' ? en : de;
const nameOf = id => publicText(cardMap.get(id)?.name || actionsText[id] || id);
const publicText = message => lang === 'en' ? translateGameText(message) : message;
const us = seat => seat === view.player ? tx('Ich','Me') : tx('Gegner','Opponent');
const errors = {
  rules_version_unavailable:['Das 15-Karten-Format ist auf diesem Relay noch nicht verfügbar.','The 15-card format is not available on this relay yet.'],
  invalid_deck:['Deck ungültig.','Invalid deck.'],
  room_unavailable:['Raum oder Sitzung nicht verfügbar.','Room or session unavailable.'],
  try_later:['Zu viele neue Räume. Versuche es etwas später erneut.','Too many new rooms. Try again shortly.'],
  stale_turn:['Das Brett hat sich geändert. Wähle den Zug erneut.','The board changed. Choose the move again.'],
  not_your_turn:['Du kannst gerade nicht ziehen.','You cannot play a turn now.'],
  invalid_action:['Der Zug ist nicht mehr verfügbar.','This move is no longer available.'],
  network:['Verbindung unterbrochen. Erneuter Versuch läuft.','Connection lost. Reconnecting.'],
  server_error:['Die Partie konnte nicht geladen werden.','Could not load the match.']
};
function place(parent,tag,text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
function control(parent,text,fn) {
  const b = place(parent,'button',text);
  b.type = 'button';
  b.onclick = fn;
  return b;
}
function showCard(id) {
  const card = cardMap.get(id);
  let [effect,lore] = lang === 'en' ? englishCards[id] : [card.effect,card.lore];
  if (view?.rulesVersion>=4 && card.nextEffect) effect=tx(card.nextEffect,englishNewEffects[id]);
  if (id === 'szewczyk-skuba' && (view?.rulesVersion ?? 1) < 2) {
    effect = tx("In diesem Raum kann Skuba beim Ausspielen nur einen sichtbaren, ungesicherten gegnerischen Basilisken von seinem Ort weglocken. Der Ausgang und der Zuzug am Ziel müssen frei sein.", "In this room, Skuba can only lure a visible, unanchored enemy Basilisk away from his location when played. The exit and the destination’s entry must be open.");
  }
  $('info-title').textContent = nameOf(id);
  $('info-effect').textContent = effect;
  $('info-lore').textContent = lore;
  $('info-lore').hidden = true;
  $('info-effect').hidden = false;
  $('info-toggle').textContent = tx('Lore zeigen','Show lore');
  $('info-toggle').setAttribute('aria-pressed','false');
  $('info').showModal();
}
$('info-toggle').onclick=()=>{
  const showLore=$('info-lore').hidden;
  $('info-lore').hidden=!showLore;
  $('info-effect').hidden=showLore;
  $('info-toggle').setAttribute('aria-pressed',String(showLore));
  $('info-toggle').textContent=showLore ? tx('Effekt zeigen','Show effect') : tx('Lore zeigen','Show lore');
};
function message() {
  if (errorKey) return tx(...(errors[errorKey] || errors.server_error));
  if (view?.waiting) return tx('Warte auf die zweite Person.','Waiting for the second player.');
  if (view) return tx('Verbunden','Connected');
  return '';
}
function repaint() {
  document.documentElement.lang = lang;
  $('language').value = lang;
  $('language-label').textContent = tx('Sprache','Language')+' ';
  $('heading').textContent = tx('Privates 1v1','Private duel');
  $('deck-label').textContent = tx('Dein Deck','Your deck')+' ';
  $('enter').textContent = invitation ? tx('Einladung annehmen','Join invitation') : tx('Raum erstellen','Create room');
  $('enter').disabled = busy;
  $('close-info').textContent = tx('Schließen','Close');
  $('back-to-game').hidden = !relayOrigin;
  $('back-to-game').textContent = tx('Zum Hauptspiel','Back to the main game');
  for (const option of $('deck').options) option.textContent = publicText(option.dataset.title);
  $('glossary-title').textContent = tx('So spielst du und Spielbegriffe','How to play and glossary');
  $('glossary-rules').textContent = tx(
    (view?.rulesVersion >= 5 ? '15 Einzelkarten, drei Aktionen und höchstens zwei direkt ausgespielte Figuren je Runde. ' : '') + (view?.rulesVersion >= 3 ? 'Drei Aktionen je Spieler und Runde. Nach der Wertung bestätigt die letzte aktive Person die Runde. ' : 'Zwei Aktionen je Spieler und Runde. ') + ' Wähle eine Karte oder Aktion, dann den Ort und die gewünschte Option. Die meisten Stimmen an einem Ort bringen 1 Ruhm. Bei Gleichstand gibt es keinen Punkt.',
    (view?.rulesVersion >= 5 ? '15 unique cards, three actions and at most two figures played directly each round. ' : '') + (view?.rulesVersion >= 3 ? 'Three actions per player per round. After scoring, the last player confirms the round. ' : 'Each player gets two actions per round. ') + ' Choose a card or action, then a location and an option. The sole leader at each location earns 1 Renown. A tie earns no point.');
  $('glossary-states').textContent = tx(
    'Verstummt: 0 Stimmen. Verborgen: nicht direkt gegnerisch anvisierbar. Gesichert: Gegner können die Figur nicht versetzen. Die Ortsregel kann sich ändern, wenn der Ort auf die Sagenseite wechselt.',
    'Silenced: 0 votes. Hidden: opponents cannot target the figure directly. Anchored: opponents cannot move the figure. The location’s rule can change when it flips to its legend side.');
  $('connection').textContent = message();
  $('lobby').hidden = Boolean(session);
  $('invitation').hidden = !(session?.invite && view?.waiting);
  $('match').hidden = !view || view.waiting;
  $('new-room').hidden = !view?.finished;
  $('new-room').textContent = tx('Neues Duell','New duel');
  if (!$('invitation').hidden) {
    const url = new URL(location.pathname,location.origin);
    url.hash = session.id+'.'+session.invite;
    $('invite').value = url.href;
    $('invite-label').textContent = tx('Privater Einladungslink','Private invitation link');
    $('copy').textContent = tx('Link kopieren','Copy link');
  }
  if (!view || view.waiting) return;
  $('action-hint').textContent = view.finished ? '' : view.pendingRound ? (view.active === view.player ? tx('Bestätige die Wertung.','Confirm the round results.') : tx('Warte auf die Rundenbestätigung.','Waiting for round confirmation.')) : view.active !== view.player ? tx('Warte auf den gegnerischen Zug.','Waiting for your opponent.') :
    choice ? tx('Wähle einen markierten Ort oder eine Option.','Choose a highlighted location or an option.') : tx('Wähle eine Karte oder Aktion.','Choose a card or action.');
  if (view.suppressed) $('action-hint').textContent += ' · ' + tx('Karteneffekte und Sagenseiten ruhen','Card and legend effects suspended');
  if (view.rulesVersion>=5 && !view.finished && !view.pendingRound) $('action-hint').textContent += ' · ' + tx('Figuren direkt: ','Direct figures: ') + view.directFiguresLeft + tx(' von 2 frei',' of 2 left');
  $('score').textContent = tx('Ruhm','Renown') + ' · ' + view.scores.map((points,seat)=>us(seat)+' '+points).join(' · ');
  $('turn').textContent = view.finished ?
    (view.winner < 0 ? tx('Partieende · geteilter Sieg','Match over · draw') :
      (view.winner === view.player ? tx('Ich habe gewonnen','I won') : tx('Der Gegner hat gewonnen','The opponent won'))) :
      tx('Runde ','Round ') + view.round + ' / 3 · ' + (view.pendingRound ? tx('Wertung abgeschlossen','Round scored') : view.active === view.player ? tx('Du bist am Zug','Your turn') : tx('Gegner ist am Zug','Opponent’s turn'));
  $('hand-label').textContent = tx('Meine Hand','My hand') + ' · ' + publicText(view.decks[view.player]) +
    ' · ' + tx('Verdeckte Gegnerkarten: ','Hidden opponent cards: ') + view.opponentHandSize;
  $('log-label').textContent = tx('Partieprotokoll','Match log');
  $('log').replaceChildren(...view.history.map(line=>{
    const li=document.createElement('li'); li.textContent=publicText(line); return li;
  }));
  const board = $('locations');
  board.replaceChildren();
  for (const where of view.locations) {
    const location = place(board,'article','');
    if (where.legend) location.classList.add('legend');
    const site=cardMap.get(where.id), art=where.legend && site.sagaArt ? site.sagaArt : site.art;
    if (art) {
      const img=place(location,'img','');
      img.className='site-portrait';
      img.src='../'+art;
      img.alt=where.legend && site.sagaArt ? (lang==='en'?englishSagaArt[site.id]:site.sagaAlt) : (lang==='en'?englishCardArt[site.id]:site.artAlt);
    }
    place(location,'h4',nameOf(where.id));
    const conditions = [where.legend ? tx('Sagenseite','Legend side') : tx('Alltagsseite','Everyday side'),
      where.exitBlocked && tx('Ausgang gesperrt','exit blocked'), where.entryBlocked && tx('Zuzug gesperrt','entry blocked')].filter(Boolean);
    place(location,'small',conditions.join(' · '));
    place(location,'div',tx('Stimmen','Votes')+' · '+where.votes.map((points,seat)=>us(seat)+' '+points).join(' · '));
    const figures = place(location,'ul','');
    figures.className='field-cards';
    for (const figure of where.figures) {
      const states = [figure.hidden && tx('verborgen','hidden'),figure.silenced && tx('verstummt','silenced'),
        figure.anchored && tx('gesichert','anchored'),figure.mirrored && tx('Spiegel','mirror'),
        figure.ward && tx('Blickschutz','gaze protection')].filter(Boolean);
      const current=cardMap.get(figure.id), piece=place(figures,'li','');
      piece.className=figure.owner===view.player?'owned':'rival';
      const art=place(piece,'div','');
      art.className=figure.hidden?'figure-art veiled':'figure-art';
      if (current.art) {
        const img=place(art,'img','');
        img.src='../'+current.art;
        img.alt='';
      }
      place(piece,'strong',nameOf(figure.id));
      place(piece,'small',(figure.owner===view.player?'◆ ':'◇ ')+us(figure.owner)+' · '+figure.votes+(states.length ? ' · '+states.join(', ') : ''));
    }
    control(location,tx('Ort-Info','Location info'),()=>showCard(where.id));
    const here = view.actions.filter(action=>action.card===choice && action.location===where.id);
    if (here.length) {
      const b = control(location,tx('Ort wählen','Choose location'),()=>showTargets(here));
      b.disabled = busy;
    }
  }
  const hand = $('hand');
  hand.replaceChildren();
  for (const id of new Set(view.hand)) {
    const motif = cardMap.get(id);
    const card = place(hand,'article','');
    card.className = 'hand-card';
    if (motif.art) {
      const img=document.createElement('img');
      img.src='../'+motif.art;
      img.alt = lang === 'en' ? englishCardArt[id] : motif.artAlt;
      card.append(img);
    }
    place(card,'strong',nameOf(id));
    if (view.handMarks?.[id]>0) place(card,'small',tx('Schatzkarte','Treasure card')+' · '+view.handMarks[id]);
    control(card,tx('Info','Info'),()=>showCard(id));
    const select=control(card,tx('Auswählen','Select'),()=>selectAction(id));
    select.setAttribute('aria-pressed',String(choice===id));
    select.disabled=busy || !view.actions.some(action=>action.card===id);
  }
  $('actions').replaceChildren();
  if (view.pendingFlower) {
    if (view.active===view.player) {
      $('action-hint').textContent=tx('Wähle eine der obersten Karten. Die übrigen kommen unter deinen Stapel.','Keep one of the top cards. The others go to the bottom of your deck.');
      for(const action of view.actions) control($('actions'),publicText(action.text),()=>play(action.index)).disabled=busy;
    }
    clearTargets();
    return;
  }
  if (view.pendingRound) {
    const confirmation=view.actions.find(action=>action.card==='confirm-round');
    if (confirmation) control($('actions'),view.round===3 ? tx('Partie abschließen','Finish match') : tx('Nächste Runde bestätigen','Confirm next round'),()=>play(confirmation.index)).disabled=busy;
    clearTargets();
    return;
  }
  for (const id of new Set(view.actions.map(action=>action.card).filter(id=>!cardMap.has(id)))) {
    const b=control($('actions'),nameOf(id),()=>selectAction(id));
    b.setAttribute('aria-pressed',String(choice===id));
    b.disabled=busy;
  }
  clearTargets();
}
function clearTargets() {
  $('targets').replaceChildren();
  $('targets').hidden = true;
}
function showTargets(actions) {
  clearTargets();
  $('targets').hidden = false;
  for (const action of actions) {
    const b = control($('targets'),publicText(action.text),()=>play(action.index));
    b.disabled = busy;
  }
  control($('targets'),tx('Abbrechen','Cancel'),clearTargets);
}
function selectAction(id) {
  choice = choice === id ? null : id;
  repaint();
  const direct = view.actions.filter(action=>action.card===choice && !action.location);
  if (direct.length) showTargets(direct);
}
async function api(path, data, sessionToken) {
  const headers = {};
  if (sessionToken) {
    if (relayOrigin) headers['X-Podania-Session'] = sessionToken;
    else headers.Authorization = 'Bearer ' + sessionToken;
  }
  if (data) headers['Content-Type']='application/json';
  const res = await fetch(relayOrigin+'/api/rooms'+path,{method:data?'POST':'GET',headers,credentials:'omit',
    body:data?JSON.stringify(data):undefined,cache:'no-store'});
  const result = await res.json();
  if (!res.ok) throw Error(result.error || 'network');
  return result;
}
function accept(state) {
  if (view && state.seq <= view.seq) return false;
  view=state;
  choice=null;
  return true;
}
async function poll() {
  if (session && !busy) {
    try {
      const payload = await api('/'+session.id+'/state',null,session.session);
      const changed=accept(payload);
      if (changed || errorKey) {
        errorKey='';
        repaint();
      }
    } catch (error) {
      const next = error.message === 'room_unavailable' ? error.message : 'network';
      if (next!==errorKey) {
        errorKey=next;
        if (next==='room_unavailable') {
          session=null;
          view=null;
          try {sessionStorage.removeItem(sessionKey);} catch {}
        }
        repaint();
      }
    }
  }
  setTimeout(poll,900);
}
async function play(index) {
  if (!session || busy || view.active !== view.player) return;
  busy=true;
  const seq=view.seq;
  repaint();
  try {
    accept(await api('/'+session.id+'/move',{seq,action:index},session.session));
    errorKey='';
  } catch (error) {errorKey=errors[error.message]?error.message:'network';}
  finally {
    busy=false;
    repaint();
  }
}
$('language').onchange=()=>{
  lang=$('language').value;
  keep(languageKeyOnline,lang);
  repaint();
};
$('lobby-form').onsubmit=async event=>{
  event.preventDefault();
  if (busy) return;
  busy=true;
  repaint();
  try {
    const deck=$('deck').value;
    const reply=invitation ? await api('/'+invitation.id+'/join',{deck,invite:invitation.invite}) : await api('',{deck,rulesVersion:5});
    if (!invitation && reply.state.rulesVersion!==5) throw Error('rules_version_unavailable');
    session={id:reply.id,session:reply.session,invite:reply.invite};
    try {sessionStorage.setItem(sessionKey,JSON.stringify(session));} catch {}
    accept(reply.state);
    errorKey='';
    invitation=null;
    history.replaceState(null,'',location.pathname);
  } catch (error) {errorKey=errors[error.message]?error.message:'network';}
  finally {
    busy=false;
    repaint();
  }
};
$('new-room').onclick=()=>{
  if (!view?.finished) return;
  session=null;
  view=null;
  choice=null;
  errorKey='';
  try {sessionStorage.removeItem(sessionKey);} catch {}
  repaint();
  $('enter').focus();
};
$('copy').onclick=async ()=>{
  const url=$('invite');
  try {
    await navigator.clipboard.writeText(url.value);
    $('connection').textContent = tx('Einladungslink kopiert.','Invitation link copied.');
  }
  catch { url.focus(); url.select(); }
};
repaint();
poll();
