function reviewBoard(s) {
  return s.siteIds.map((id,l) => ({
    id,
    saga:locationAt(s,l).saga,
    totals:tallyPlace(s,l),
    figures:s.units.filter(unit => unit.l === l).map(unit => ({
      ...figureVotes(s,l,unit), name:cardName(unit.c), seat:unit.p,
      hidden:Boolean(unit.hide), anchored:Boolean(unit.anchored), ward:Boolean(unit.ward), mirror:Boolean(unit.mirror)
    }))
  }));
}

function reviewMove(s,move,message,before,notes) {
  const after = reviewBoard(s);
  const places = after.flatMap((place,l) => {
    const original = before[l];
    if (l !== move.l && l !== move.destination && JSON.stringify(original) === JSON.stringify(place)) return [];
    return [{id:place.id,before:original.totals.map(total => total.points),after:place.totals.map(total => total.points),
      turned:original.saga !== place.saga}];
  });
  s.review.actions.push({number:s.step + 1,message,notes,places});
}

function reviewRound(s,winners) {
  s.review.rounds.push({round:s.round,score:[...s.score],
    sites:reviewBoard(s).map((place,l) => ({...place,winner:winners[l]})),actions:s.review.actions});
  s.review.actions = [];
}

let lastReviewRounds, lastReviewCount, selectedReview;

function renderReview(review) {
  const panel = el('round-review'), count = review.rounds.length;
  if (review.rounds === lastReviewRounds && count === lastReviewCount) return;
  lastReviewRounds = review.rounds;
  lastReviewCount = count;
  panel.hidden = count === 0;
  if (!count) {
    panel.open = false;
    return;
  }
  panel.open = true;
  selectedReview = count - 1;
  showReviewRound(review.rounds);
}

function showReviewRound(rounds, restoreFocus = false) {
  const round = rounds[selectedReview];
  el('review-heading').textContent = 'Rundenwertung · Runde ' + round.round;
  const tabs = el('review-rounds'), sites = el('review-sites');
  tabs.replaceChildren();
  sites.replaceChildren();
  for (const [i,item] of rounds.entries()) {
    button(tabs,'Runde '+item.round,() => {
      selectedReview = i;
      showReviewRound(rounds,true);
    }, i === selectedReview);
  }
  for (const place of round.sites) {
    const result = place.winner < 0 ? '0 Ruhm' : '+1 Ruhm · ' + sideName(place.winner);
    const open = button(sites,byId.get(place.id).name,() => showReviewSite(round,place));
    open.setAttribute('aria-haspopup','dialog');
    detailText(open,'small',result);
  }
  el('review-rollup').textContent = 'Gesamtruhm danach · ' + formattedVotes(round.score);
  if (restoreFocus) tabs.children[selectedReview].focus();
}

function formattedVotes(totals) {
  return totals.map((points,team) => sideName(team) + ' ' + points).join(' · ');
}

function showReviewSite(round,place) {
  const winner = place.winner;
  const name = byId.get(place.id).name;
  const relevant = round.actions.flatMap(action => action.places.filter(site => site.id === place.id).map(site => ({action,site})));
  const key = relevant.findLast(({site}) => lead(site.before) !== winner && lead(site.after) === winner);
  openTableDetails('Runde ' + round.round + ' · ' + name, body => {
    const points = place.totals.map(total => total.points);
    detailText(body,'p',(place.saga ? 'Sagenseite' : 'Alltagsseite') + ' · Endstand ' + formattedVotes(points));
    const result = winner >= 0 ? '+1 Ruhm für ' + sideName(winner) :
      points.some(value => value > 0) ? 'Geteilte Führung · 0 Ruhm' : 'Keine wirksamen Stimmen · 0 Ruhm';
    detailText(body,'p',result);
    if (place.figures.length) {
      detailText(body,'h3','Woher die Stimmen kamen');
      const list = detailText(body,'ul','');
      for (const unit of place.figures) {
        detailText(list,'li',unit.name + ' (' + seatName(unit.seat) + ') · ' + unit.points + ' · ' + unit.reason);
      }
      place.totals.forEach((total,team) => {
        if (total.modifier) detailText(list,'li',sideName(team) + ' · ' + (total.modifier > 0 ? '+' : '') +
          total.modifier + ' · ' + total.reason);
      });
    }
    detailText(body,'h3','Aktionen am Ort');
    if (!relevant.length) {
      detailText(body,'p','In dieser Runde gab es hier keine Aktion.');
      return;
    }
    const list = detailText(body,'ol','');
    list.className = 'review-actions';
    for (const item of relevant) {
      const {action,site} = item;
      const li = detailText(list,'li','');
      li.value = action.number;
      if (item === key) {
        li.className = 'key-moment';
        detailText(li,'strong',winner < 0 ? 'Letzter Wechsel ohne alleinige Führung' : 'Wechsel zur späteren Ortsführung');
      }
      detailText(li,'div',action.message);
      detailText(li,'small',formattedVotes(site.before) + ' → ' + formattedVotes(site.after) + (site.turned ? ' · Sagenseite aktiviert' : ''));
      for (const note of action.notes) detailText(li,'div',note);
    }
  });
}
