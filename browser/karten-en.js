const englishCards = {
  "hej-sokoly": ["Every human already on the board gains +1 vote through scoring, including enemy figures. The song does not stack. Silenced figures still count as zero.","The Polish-Ukrainian farewell song is known in several versions. The rider depicts its theme of departure."],
  "kwiat-paproci": ["Equip one of your figures that has travelled this round. Privately look at up to three top cards, keep one and put the rest on the bottom. The figure gains +1 vote while audible and the only figure on its side at the location.","In Kraszewski’s tale, the fern blooms on St John’s Eve. Jacuś gains riches he is forbidden to share."],
  "szewczyk-lutek": ["When played, you may share. Everyone draws one card. Then one of your figures here may travel to an adjacent location if exit and entry are open.","The Warsaw cobbler’s apprentice receives a hundred ducats from the Golden Duck. He helps a poor man and loses the riches he hoped for."],
  "twardowski-na-ksiezycu": ["When played, you may silence one visible, audible enemy figure here through scoring. Twardowski may then make one legal trip to an adjacent location. Travel does not repeat his entry effect.","In a Kraków telling, Twardowski escapes the Devil and ends up on the Moon. His silencing spell was invented for the game."],
  "wladyslaw-lokietek": [
    "Łokietek enters hidden. Opponents cannot target him directly.",
    "A spider’s web across the cave is said to have sent the pursuers away from the hidden king."
  ],
  "pan-twardowski": [
    "Make a pact here when played. Draw a card if your deck has one.",
    "Twardowski believed the Devil could only take him in Rome. Then he entered an inn called Rzym."
  ],
  "hejnalista": [
    "Breaks off the call: nobody may move out of this location until the round ends.",
    "The hejnał is still played from the taller tower of St Mary’s. A Kraków legend explains the abrupt ending with an arrow that struck the trumpeter as he sounded the warning."
  ],
  "bazyliszek": [
    "When played, you may silence a visible, audible enemy figure here (0 votes). A mirror reflects the gaze.",
    "A single encounter with its gaze is enough in the cellar at Krzywe Koło."
  ],
  "switezianka": [
    "When played, you may summon one of your figures from another location.",
    "On the shore of Świteź, the figure in Mickiewicz’s ballad tests a promise of loyalty."
  ],
  "zwierciadlo": [
    "Choose one of your figures. Remove silence, protect it from the gaze, and optionally move it immediately.",
    "A mirror carries the gaze back through the darkness to its source."
  ],
  "pajeczyna": [
    "Hide one of your figures. Opponents cannot target it directly.",
    "An intact web covers the cave entrance. Who would look for a fugitive behind it?"
  ],
  "cyrograf": [
    "Make a pact at a location with one of your figures. Draw two cards.",
    "Twardowski’s signature binds him to the wording of his pact."
  ],
  "grota-lokietka": [
    "Flips when a figure is hidden here. On the legend side, hidden, audible figures count double.",
    "The cave is in what is now Ojców National Park. Legend says Łokietek hid from the Bohemian king’s troops, and a spiderweb across the entrance fooled his pursuers."
  ],
  "karczma-rzym": [
    "Flips when a pact is made here. On the legend side, a side with exactly one figure here counts it double if it is audible.",
    "In Mickiewicz’s ballad, Mephistopheles meets the magician in an inn called Rome and demands payment for their pact. Twardowski insists that the Devil grant three wishes first."
  ],
  "wieza-mariacka": [
    "Flips if the call breaks off here or a basilisk’s gaze silences a figure. On the legend side, each side counts at most one vote.",
    "The hejnał sounds in four directions from the taller tower of St Mary’s. Legend links the broken note to a watchman and an arrow. The one-figure limit on the legend side is a game rule."
  ],
  "szewczyk-skuba": [
    "When played, you may lure one visible, unanchored enemy figure at Skuba’s location to another location that allows entry. The exit must be open.",
    "In Kraków’s dragon legend the cobbler prepares bait for the Wawel dragon."
  ],
  "syrenka-warszawska": [
    "When played, you may summon one of your figures from another location with an open exit.",
    "Warsaw’s mermaid defends the city with a sword and shield."
  ],
  "zlota-kaczka": [
    "When played at an empty location, draw a card if your deck has one.",
    "In the vaults of the Ostrogski Palace, the golden duck promises riches on one condition."
  ],
  "piwnica-bazyliszka": [
    "Flips if a basilisk’s gaze silences a figure here. On the legend side, a side gains at most one extra vote if it has an audible figure with a mirror or an audible hidden figure here.",
    "In the Warsaw legend, the Basilisk lurks in the Old Town. Its gaze makes an encounter dangerous. A mirror turns the creature’s own weapon into a way out."
  ],
  "lochy-palacu-ostrogskich": [
    "Flips when audible figures from at least two sides are here. On the legend side, each side with at least two audible figures here gains one vote.",
    "In the vaults beneath the Warsaw palace, the enchanted princess appears to Lutek. He may spend her treasure only on himself. The game’s two options echo his choice between keeping and sharing."
  ],
  "brzeg-wisly": [
    "Flips when a figure moves here. On the legend side, only audible figures that have stayed here since being played count.",
    "The Vistula links locations in both collections. The dragon legend is also set by the river in Kraków. The mist that takes away figures’ voices is part of the game."
  ],
  "lajkonik": [
    "When played, Lajkonik gains +1 vote for this round if your side has no other figure here.",
    "The hobbyhorse rider passes through Zwierzyniec in a Kraków tradition."
  ],
  "jadwiga": [
    "When played, you may remove silence from one of your figures here.",
    "Kraków’s footprint legend tells how the queen helped a stonemason."
  ],
  "wawrzus": [
    "When played, draw a card if your side already has another audible figure here.",
    "The young woodcarver from the story of the yellow shoe."
  ],
  "rekawka": [
    "One of your figures gains +1 vote for this round. If it is hidden, also draw a card.",
    "Kraków’s spring festival at the Krakus Mound."
  ],
  "dzwon-zygmunt": [
    "Choose one of your figures. Its location is closed to departures until the round ends. Draw a card.",
    "The great bell of Wawel Cathedral."
  ],
  "czart-z-karczmy": [
    "When played, you may reveal and draw the top card of your deck. If it is a skill, Czart gains +2 votes for this round. Otherwise Czart is silenced.",
    "The Devil uses the wording of Twardowski’s pact at the inn."
  ],
  "wars": [
    "When played, you may move another of your figures from here to another location if the exit is open.",
    "Wars and Sawa are founding characters in the legend of Warsaw’s name."
  ],
  "sawa": [
    "When played, you may hide another of your figures at the same location.",
    "Sawa appears in versions of the story behind the name Warszawa."
  ],
  "straznik-krzywego-kola": [
    "When played, reveal all hidden opposing figures at this location.",
    "A watchman in the basilisk’s alley, invented for this game."
  ],
  "tarcza-syrenki": [
    "Remove silence from one of your figures. It gains +1 vote for this round.",
    "The shield of Warsaw’s mermaid."
  ],
  "grosz-zlotej-kaczki": [
    "Choose one of your figures and draw a card. If it is your side’s only figure here, it gains +1 vote for this round.",
    "A coin from the golden duck’s treasure."
  ],
  "nurt-wisly": [
    "Move one of your figures with an open exit to another location. It gains +1 vote for this round.",
    "The Vistula’s current, a motif from Syrenka’s world."
  ],
  "smok-wawelski": [
    "When played, you may drive a visible opposing figure away from here to an empty location open to movement. Its exit must be open.",
    "The dragon in Kraków’s legend lives in the Smocza Jama at Wawel."
  ],
  "klucz-florianski": [
    "Choose one of your figures. No figure may move to its location until the round ends. Figures can still be played directly there. Draw a card.",
    "The key is a game interpretation of Kraków’s Florian Gate."
  ],
  "stopka-jadwigi": [
    "Choose one of your figures. Remove its silence. If already audible, protect it from the next basilisk gaze instead. Draw a card.",
    "In Kraków’s footprint legend Jadwiga helped a stonemason."
  ],
  "uczen-twardowskiego": [
    "Once in round 1 or 2 per player and round, you may publicly bet on this location. If your side wins it outright, draw one more card next round. Otherwise draw one fewer.",
    "A fictional apprentice tests the wording of a pact from the Twardowski legends."
  ],
  "kamien-krzywego-kola": [
    "Opponents cannot move one of your figures this round. The figure can still move on its own. Draw a card.",
    "A motif from Warsaw’s Old Town, at the site of the basilisk legend."
  ],
  "wioslo-flisaka": [
    "Move one of your figures to a location open to movement, even if its exit is blocked.",
    "An oar from Warsaw’s Vistula stories."
  ],
  "umowa-z-rybakiem": [
    "Choose one of your figures and draw a card. If it is tied for the lead at its location, you may also move it to another location if the way is open.",
    "A fictional riverside agreement inspired by Warsaw’s mermaid and the fishers in her legend."
  ],
  "kramarz-z-rynku": [
    "If your side is tied for the lead at this location after playing him, draw a card.",
    "A fictional merchant in Warsaw’s Old Town market."
  ]
};

const englishCardNames = {
  "hej-sokoly": "Hey, Falcons!",
  "kwiat-paproci": "Fern Flower",
  "szewczyk-lutek": "Lutek the Cobbler",
  "twardowski-na-ksiezycu": "Twardowski on the Moon",
  "wladyslaw-lokietek": "King Władysław Łokietek",
  "pan-twardowski": "Master Twardowski",
  "hejnalista": "Trumpeter of St Mary’s",
  "bazyliszek": "Basilisk",
  "switezianka": "Spirit of Lake Świteź",
  "zwierciadlo": "Hand Mirror",
  "pajeczyna": "Spiderweb",
  "cyrograf": "Devil’s Contract",
  "grota-lokietka": "Łokietek’s Cave",
  "karczma-rzym": "Rome Inn",
  "wieza-mariacka": "St Mary’s Tower",
  "szewczyk-skuba": "Skuba the Cobbler",
  "syrenka-warszawska": "Warsaw Mermaid",
  "zlota-kaczka": "Golden Duck",
  "piwnica-bazyliszka": "Basilisk’s Cellar",
  "lochy-palacu-ostrogskich": "Ostrogski Palace Vaults",
  "brzeg-wisly": "Vistula Riverbank",
  "lajkonik": "Lajkonik the Hobbyhorse",
  "jadwiga": "Queen Jadwiga",
  "wawrzus": "Wawrzuś the Woodcarver",
  "rekawka": "Rękawka Festival",
  "dzwon-zygmunt": "Sigismund Bell",
  "czart-z-karczmy": "Inn Devil",
  "wars": "Wars the Fisherman",
  "sawa": "Sawa of the Vistula",
  "straznik-krzywego-kola": "Krzywe Koło Watchman",
  "tarcza-syrenki": "Mermaid’s Shield",
  "grosz-zlotej-kaczki": "Golden Duck’s Coin",
  "nurt-wisly": "Vistula Current",
  "smok-wawelski": "Wawel Dragon",
  "klucz-florianski": "Florian Gate Key",
  "stopka-jadwigi": "Queen Jadwiga’s Footprint",
  "uczen-twardowskiego": "Twardowski’s Apprentice",
  "kamien-krzywego-kola": "Krzywe Koło Cobblestone",
  "wioslo-flisaka": "Raftsman’s Oar",
  "umowa-z-rybakiem": "Fisherman’s Bargain",
  "kramarz-z-rynku": "Market Square Peddler"
};

const englishCardArt = {
  "hej-sokoly": "A determined rider beneath falcons in the sky.",
  "twardowski-na-ksiezycu": "Twardowski prays in midair as the devil lets go above a tilted crescent moon.",
  "kwiat-paproci": "A glowing flower among fern fronds on a dark forest floor.",
  "szewczyk-lutek": "A young cobbler in medieval clothing with his tools and a leather shoe.",
  "wladyslaw-lokietek": "Łokietek crouches in a rocky hideout and looks outside.",
  "pan-twardowski": "Twardowski leans over the sealed contract by candlelight.",
  "hejnalista": "A trumpeter plays the Hejnał from St Mary’s Tower above Kraków.",
  "bazyliszek": "A winged basilisk beneath a vaulted cellar ceiling.",
  "switezianka": "The spirit stands on the moonlit shore, her dress reflected in the lake.",
  "zwierciadlo": "The silhouette of the Basilisk appears in a hand mirror.",
  "pajeczyna": "A spiderweb stretches across a dark cave entrance.",
  "cyrograf": "A sealed parchment lies beside a quill and inkwell in a moonlit room.",
  "grota-lokietka": "A rocky path through autumn leaves leads to the cave entrance.",
  "karczma-rzym": "Two figures enter a busy, wood-beamed inn lit by warm lanterns.",
  "wieza-mariacka": "The two towers of St Mary’s Church rise above Kraków’s Main Square.",
  "szewczyk-skuba": "Skuba sews the bait for the dragon by lamplight.",
  "syrenka-warszawska": "The Warsaw Mermaid with a sword and shield.",
  "zlota-kaczka": "A golden duck in a dark vault.",
  "piwnica-bazyliszka": "A cool-lit cellar with stairs and barrels.",
  "lochy-palacu-ostrogskich": "A golden duck swims through flooded vaults.",
  "brzeg-wisly": "A rowing boat on the Vistula bank, with Warsaw across the river.",
  "lajkonik": "Lajkonik dances in a decorated hobbyhorse costume in Kraków’s market square.",
  "jadwiga": "Queen Jadwiga wears a crown and veil beneath Gothic arches.",
  "wawrzus": "A young woodcarver holds up a little golden shoe in his workshop.",
  "rekawka": "A child reaches for an apple on a grassy slope. People celebrate on the hill behind.",
  "dzwon-zygmunt": "A large bronze bell and its pull rope hang between wooden beams.",
  "czart-z-karczmy": "A horned man leans across a tavern table by candlelight.",
  "wars": "A fisherman in a boat pulls a net from the Vistula.",
  "sawa": "Sawa ties a cloth to a post outside her house by the Vistula.",
  "straznik-krzywego-kola": "A watchman in a red coat carries a lantern through a Warsaw alley at night.",
  "tarcza-syrenki": "A round bronze shield with a scale pattern rests on the rocky bank of the Vistula.",
  "grosz-zlotej-kaczki": "A gold coin with a duck motif above a dark pool.",
  "nurt-wisly": "The Vistula flows between rocks.",
  "smok-wawelski": "A dragon leans towards a stuffed sheep outside its cave at Wawel.",
  "klucz-florianski": "An iron key lies on a leather bag in front of the Florian Gate.",
  "stopka-jadwigi": "A footprint in pale stone, with a hammer and chisel beside it.",
  "uczen-twardowskiego": "Twardowski’s apprentice places a coin on a town map by candlelight.",
  "kamien-krzywego-kola": "A large cobblestone with a pale vein in a Warsaw Old Town alley.",
  "wioslo-flisaka": "A wooden raft oar by the Vistula, with a duck beside it.",
  "umowa-z-rybakiem": "Two men lean over an agreement on a barrel by the Vistula at night.",
  "kramarz-z-rynku": "A vendor sits beside a set of balance scales under a striped market stall."
};

const englishSagaArt = {
  "piwnica-bazyliszka": "Warm candlelight falls across the mirror in the Basilisk’s cellar.",
  "lochy-palacu-ostrogskich": "A princess appears above the flooded vaults.",
  "wieza-mariacka": "A ghostly trumpeter plays over the rooftops of Kraków.",
  "brzeg-wisly": "Mist hangs over the dark waters of the Vistula.",
  "karczma-rzym": "Two figures seal a pact at a tavern table.",
  "grota-lokietka": "A silver spiderweb covers the cave entrance."
};

const englishNewEffects = {
  "lochy-palacu-ostrogskich": "Awakens when two sides have audible figures here. On the legend side, once per match as an action, draw two marked cards and discard unplayed ones at round end, or let everyone draw one unmarked card. You need your own figure here.",
  "smok-wawelski": "When played or moved, an audible dragon drives every other figure away from its destination, including allies. Newly played figures resolve their entry effect first. Then visible arrivals flee to a legal location or return to their owners’ hands.",
  "hejnalista": "His broken call suspends new card effects and legend effects at every location through scoring. Existing statuses and resolved actions remain.",
  "zwierciadlo": "Give one of your figures the mirror. It removes gaze-induced silence and silences its visible, audible source if still in play. The figure may also travel to an adjacent location if the exit and entry are open. The mirror reflects later Basilisk gazes.",
  "switezianka": "She enters silenced. You may still summon one of your figures from a location with an open exit, provided entry here is open.",
  "wieza-mariacka": "Awakens when a figure is silenced here. On the legend side, only the latest arrival remains. All other figures return to their owners’ hands.",
  "brzeg-wisly": "Awakens when a figure travels here. On the legend side, every figure here is silenced while at the bank. This location effect ends when it leaves.",
  "wars": "When played, you may move one of your figures from here to another open location. Wars gains +1 vote on his first journey each round, including movement from a card effect.",
  "rekawka": "Your chosen figure gains +1 vote. One other audible figure on your side at the same location also gains +1. Draw a card if the chosen figure is hidden.",
  "wioslo-flisaka": "Row one of your figures to another location with open entry, even if its exit is blocked. Draw a card if the destination was empty."
};
