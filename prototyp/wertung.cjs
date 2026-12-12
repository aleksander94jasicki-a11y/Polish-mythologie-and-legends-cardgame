function tally(figures, site, saga, oldRule = false) {
  const teams = [...new Set(figures.map(f => f.team))];
  const scores = teams.map(team => {
    const here = figures.filter(f => f.team === team);
    const audible = here.filter(f => !f.mute);
    let votes = audible.length;
    if (saga && site === "cave") votes += audible.filter(f => f.hidden).length;
    if (saga && site === "inn" && here.length === 1 && (oldRule || votes > 0)) votes++;
    if (saga && site === "tower") votes = Math.min(1, votes);
    return [team, votes];
  });
  const top = Math.max(0, ...scores.map(s => s[1]));
  const leaders = scores.filter(s => s[1] === top && top > 0);
  return leaders.length === 1 ? leaders[0][0] : "-";
}
const A = {team:"A"}, B = {team:"B"}, C = {team:"C"};
const silentA = {...A, mute:true}, hiddenA = {...A, hidden:true};
const cases = [
  ["Altfassung: stummer Einzelgast", [silentA],"inn",true,true,"A"],
  ["Korrektur: stummer Einzelgast", [silentA],"inn",true,false,"-"],
  ["Duell R1 Höhle",[A],"cave",false,false,"A"],
  ["Duell R1 Turm",[B,B],"tower",false,false,"B"],
  ["Duell R2 Turm",[A,{...B,hidden:true}],"tower",true,false,"-"],
  ["Duell R3 Höhle",[silentA],"cave",false,false,"-"],
  ["Duell R3 Wirtshaus",[B],"inn",true,false,"B"],
  ["2v2 Höhle: zwei Partner gegen einen",[hiddenA,A,B],"cave",true,false,"A"],
  ["2v2 Turm: zwei Partner gegen einen",[A,A,B],"tower",true,false,"-"],
  ["Dreier: zwei führen gemeinsam",[A,A,B,B,C],"inn",false,false,"-"],
  ["Dreier: verborgener Einzelner",[hiddenA,B,C],"cave",true,false,"A"],
  ["Spiegel: Basilisk verstummt",[A,{...B,mute:true}],"tower",true,false,"A"]
];
for (const [name,figures,site,saga,oldRule,want] of cases) {
  const got = tally(figures,site,saga,oldRule);
  if (got !== want) throw Error(name + ": " + got);
  console.log(name + " → " + got);
}
