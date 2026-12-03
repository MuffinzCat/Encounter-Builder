// Shared interface catalogue. Gameplay/internal identifiers remain unchanged.
const TRANSLATIONS={
  en:{
    "app.title":"Encounter Builder","ui.rules":"Rules","ui.rules2014":"DMG 2014","ui.rules2024":"DMG 2024",
    "ui.reset":"Clear","ui.resetTitle":"Clears the encounter: one 3rd-level druid, no monsters, Typical/Fresh simulation, and Any theme/Moderate roll.",
    "ui.language":"Language","ui.english":"English","ui.polish":"Polski",
    "ui.bestiary":"Bestiary","ui.filter":"Filter by name...","ui.allTypes":"All types","ui.allSources":"All sources",
    "ui.crFrom":"CR from","ui.crTo":"to","ui.sortCr":"by CR","ui.sortAz":"A-Z","ui.createMonster":"Create monster","ui.customMonsters":"Import and your monsters",
    "ui.xp":"XP","ui.party":"Party","ui.addCharacter":"Add character","ui.rollEncounter":"Roll encounter","ui.encounter":"Encounter",
    "ui.easier":"- Easier","ui.harder":"Harder +","ui.easierTitle":"Move encounter down one difficulty step","ui.harderTitle":"Move encounter up one difficulty step",
    "ui.roll":"Roll","ui.oneKind":"1 kind","ui.twoKinds":"up to 2 kinds","ui.threeKinds":"up to 3 kinds",
    "ui.simulation":"Combat simulation","ui.casual":"Casual","ui.typical":"Typical","ui.optimized":"Optimized",
    "ui.casualTitle":"Damage -15%, AC -1","ui.typicalTitle":"Base values","ui.optimizedTitle":"Damage +20%, AC +1, hit +1",
    "ui.fresh":"Fresh","ui.used":"After fights","ui.low":"Running on empty","ui.freshTitle":"Full HP and resources","ui.usedTitle":"75% HP, half resources","ui.lowTitle":"50% HP, about 15% resources",
    "ui.optGroup":"Party optimization level","ui.resourceGroup":"Party resource state","ui.playerCount":"Number of players","ui.level":"Level","ui.removeGroup":"Remove group","ui.more":"More","ui.less":"Less",
    "ui.add":"Add","ui.remove":"Remove","ui.edit":"Edit","ui.close":"Close","ui.cancel":"Cancel","ui.saveMonster":"Save monster","ui.clearEncounter":"Clear encounter","ui.undo":"Undo",
    "ui.drop":"Drop a monster here from the bestiary","ui.customTitle":"Custom monsters","ui.quick":"Quick","ui.bulk":"List import","ui.mine":"Your monsters",
    "ui.quickIntro":"Name and CR only — simulation uses DMG guidelines. Build a full statblock in the","ui.creator":"creator","ui.name":"Name","ui.nameExample":"e.g. Hobgoblin Captain",
    "ui.cr":"CR","ui.type":"Type","ui.source":"Source","ui.sourceExample":"e.g. MotM, Volo, homebrew","ui.notes":"Statblock or notes (optional)",
    "ui.notesPlaceholder":"AC 17, HP 39, attacks, abilities... anything you want at hand","ui.addToBestiary":"Add to bestiary",
    "ui.bulkIntro":"One monster per line:","ui.bulkFormat":"name; CR; type; source","ui.optionalType":"Type and source are optional. JSON from export is also accepted.",
    "ui.import":"Import","ui.export":"Export mine to clipboard","ui.statblockCreator":"Statblock creator","ui.emptyMine":"Empty. Add monsters individually or import a list.",
    "ui.theme":"Theme","ui.monsterTypeCount":"Number of monster kinds",
    "ui.difficulty.low":"Low","ui.difficulty.moderate":"Moderate","ui.difficulty.high":"High","ui.difficulty.deadly":"Deadly","ui.difficulty.trivial":"Trivial",
    "ui.hintNoPlayers":"Add at least one player.","ui.hintNoMonsters":"Drag monsters from the bestiary or roll an encounter.",
    "ui.hint0":"The party will barely notice.","ui.hint1":"A warm-up. It may cost some HP.","ui.hint2":"A real threat, but little risk of death.","ui.hint3":"A difficult fight. Someone may fall and resources will be spent.","ui.hint4":"Serious risk of character death. Bad dice could mean a TPK.",
    "ui.monstersBy":"Monsters from","ui.rulesShort":"rules","ui.yours":"of yours","ui.adjustedXp":"Adjusted XP","ui.monsterXp":"Monster XP","ui.players":"player(s)",
    "ui.noFilter":"Nothing matches the filters. Change the name or CR range.","ui.libCount":"of","ui.candidates":"candidate(s) from the bestiary",
    "ui.libTitle":"Click a name to view the statblock. Drag or click + to add.","ui.dotTitle":"Difficulty of one creature for this party","ui.addName":"Add",
    "common.all":"All","common.source":"Source","common.none":"—","common.yes":"Yes","common.no":"No",
    "random.noTheme":"There are no monsters matching theme \"{theme}\" in the filtered bestiary. Loosen the filters or choose another theme.",
    "random.allTooStrong":"Every monster in the bestiary is too strong for {difficulty}. Change the CR filters or increase the difficulty.",
    "random.failed":"Could not assemble a {difficulty} encounter with theme \"{theme}\". Try another difficulty, CR range, or number of kinds.",
    "random.rolled":"Rolled a {difficulty} encounter","ui.restored":"Previous encounter restored.","ui.cleared":"Encounter cleared.",
    "custom.needName":"Enter a monster name.","custom.srdClash":"\"{name}\" is already in the SRD — add a qualifier, e.g. \"{name} ({source})\".",
    "custom.srdReserved":"Source \"SRD\" is reserved for the built-in database — choose another.","custom.updated":"Updated {name}.","custom.added":"Added {name}.",
    "custom.paste":"Paste a monster list.","custom.noRecognized":"No line was recognized. Format: name; CR; type; source.",
    "custom.importSummary":"Added {added}, updated {updated}.","custom.clash":" {count} names overlapped the SRD, so a source in parentheses was added.",
    "custom.skipped":" Skipped lines: {lines}{more} (invalid CR or type).","custom.noCustom":"You do not have any custom monsters yet.",
    "custom.copied":"Copied {count} monsters as JSON.","custom.clipboardFallback":"Clipboard access is unavailable — the JSON is in the field above; copy it manually.",
    "custom.empty":"Empty. Add monsters individually or import a list.",
    "sim.empty":"Add party and monsters, then I will simulate the fight.","sim.trials":"runs","sim.won":"party wins","sim.down":"runs in which someone drops","sim.death":"runs with character death","sim.tpk":"TPK (whole party down)",
    "sim.rounds":"rounds typically","sim.hpUsed":"party HP spent","sim.always":" wins","sim.never":" no-win","sim.draw":"In {pct} of runs nobody won after 30 rounds.",
    "sim.summary97":"The party wins almost always","sim.summary85":"The party usually wins","sim.summary60":"The party wins more often, but defeat is real","sim.summary35":"It is a coin flip","sim.summary10":"The party usually loses","sim.summary0":"The party has almost no chance",
    "sim.noDrop":", usually with nobody dropped.","sim.someDrop":", although in {pct} of runs someone reaches 0 HP.","sim.deathRisk":" Character death risk: {pct}.",
    "sim.duration":" The fight usually lasts {rounds} {roundWord} and consumes about {pct} of the party's HP.","sim.note":"Estimate from simplified fights: average class statistics, without crowd control, terrain, or special monster abilities.",
    "sim.approx":" Some monsters (casters or custom monsters) have damage filled in from DMG guidelines for their CR.",
    "adjust.hardMax":"It is already Deadly — it cannot get harder in this scale.","adjust.easyMin":"It is already Low — it cannot get easier in this scale.",
    "adjust.impossibleDown":"Cannot drop to {difficulty} without removing the last monster. Substitute a weaker monster manually or add characters.",
    "adjust.impossibleUp":"No sensible change to {difficulty} was found. Try adding monsters manually.","adjust.harder":"Harder","adjust.easier":"Easier","adjust.to":"to",
    "type.aberration":"Aberration","type.beast":"Beast","type.celestial":"Celestial","type.construct":"Construct","type.dragon":"Dragon","type.elemental":"Elemental","type.fey":"Fey","type.fiend":"Fiend","type.giant":"Giant","type.humanoid":"Humanoid","type.monstrosity":"Monstrosity","type.ooze":"Ooze","type.plant":"Plant","type.undead":"Undead",
    "theme.any":"Any theme","theme.undead":"Undead","theme.fiend":"Devils and demons","theme.cult":"Cult and patrons","theme.dragon":"Dragon and minions","theme.bandits":"Bandits and mercenaries","theme.horde":"Goblinoids and orcs","theme.beasts":"Wild beasts","theme.sea":"From the depths","theme.giants":"Giants","theme.aberr":"Aberrations","theme.fey":"Fey and forest fiends","theme.elem":"Elementals and constructs","theme.mons":"Monstrosities",
    "class.mix":"Mixed","class.artificer":"Artificer","class.barbarian":"Barbarian","class.bard":"Bard","class.cleric":"Cleric","class.druid":"Druid","class.fighter":"Fighter","class.monk":"Monk","class.paladin":"Paladin","class.ranger":"Ranger","class.rogue":"Rogue","class.sorcerer":"Sorcerer","class.warlock":"Warlock","class.wizard":"Wizard",
    "creator.actions":"Actions","creator.bonus":"Bonus Actions","creator.reactions":"Reactions","creator.legendary":"Legendary Actions","creator.traits":"Traits","creator.add":"Add","creator.damage":"Damage","creator.attack":"Attack","creator.save":"Saving Throw","creator.other":"Other","creator.bonusDmg":"Bonus","creator.damageDice":"Damage","creator.turnCount":"Per turn","creator.dc":"DC","creator.usage":"Usage","creator.area":"area","creator.half":"half on a successful save","creator.description":"Description","creator.optionalDescription":"Optional description","creator.setCr":"Set","creator.suggest":"Suggested CR by DMG","creator.defence":"defense","creator.offence":"offense","creator.avgDpr":"approx. damage per turn","creator.addAttack":"Add an attack with damage, and I will suggest a CR.",
    "creator.rechargeNone":"no limit","creator.recharge56":"Recharge 5–6","creator.recharge6":"Recharge 6","creator.once":"once per fight","creator.noName":"Enter a monster name.","creator.srdReserved":"Source \"SRD\" is reserved for the built-in database.","creator.srdClash":"\"{name}\" is already in the SRD. Change the name, e.g. \"{name} ({source})\".","creator.edit":"Edit monster",
    "picker.prof":"Saving Throws and Skills","picker.dmg":"Damage and Conditions","picker.senses":"Senses and Languages","picker.saveHint":"Saving throws (bonus = ability modifier + proficiency","picker.skillHint":"Skills — click once: proficiency, twice: expertise, third: remove.","picker.damageHint":"Cycle damage types:","picker.res":"Resistance","picker.imm":"Immunity","picker.vul":"Vulnerability","picker.none":"none","picker.physical":"Physical (bludgeoning, piercing, slashing) damage from nonmagical attacks","picker.conditions":"Condition resistances","picker.otherConditions":"Other conditions","picker.otherRes":"Other resistances","picker.otherImm":"Other immunities","picker.otherVul":"Other vulnerabilities","picker.languages":"Languages","picker.otherSenses":"Other senses","picker.otherLanguages":"Other languages","picker.blind":"blind beyond blindsight radius",    "picker.passive":"Passive Perception","picker.auto":"calculated automatically","picker.telepathy":"Telepathy",
    "creator.name":"Name","creator.source":"Source","creator.size":"Size","creator.type":"Type","creator.align":"Alignment","creator.ac":"AC","creator.acNote":"AC description","creator.hp":"HP","creator.hitDice":"Hit Dice","creator.speed":"Speed","creator.multiHint":"Multiattack is generated automatically from attacks marked Per turn and replacement selections.","creator.customMulti":"Custom multiattack text","creator.namePlaceholder":"e.g. Hobgoblin Captain","creator.nameRemove":"Remove","creator.descriptionHint":"Action description","creator.optionalDescriptionHint":"Optional description — generated from numbers",
    "picker.resShort":"res.","picker.immShort":"imm.","picker.vulShort":"vul.",
    "statblock.noStatblock":"No statblock.","statblock.completeCustom":"Click \"Edit in creator\" to complete it.","statblock.noData":"This monster has no database data.","statblock.editCreator":"Edit in creator","statblock.copyCreator":"Copy to creator","statblock.inEncounter":"In encounter","statblock.gmNotes":"GM Notes","statblock.custom":"Your monster","statblock.source":"source",
    "ui.lairOn":"In this lair — click to disable","ui.lairOff":"Click if the fight takes place in a lair","ui.foot2014":"DMG 2014: Monster XP × the 2014 encounter multiplier, compared with Easy/Medium/Hard/Deadly thresholds; displayed as Low/Moderate/High/Deadly. The bestiary dot shows one creature's difficulty for this party. Monsters: SRD 5.1 © Wizards of the Coast, CC-BY 4.0.",
    "ui.foot2024":"DMG 2024: sum monster XP without encounter multipliers, compared with Low/Moderate/High budgets. XP above the High budget is displayed as Deadly, beyond the official bands. The bestiary dot shows one creature's difficulty for this party. Monsters: SRD 5.2 © Wizards of the Coast, CC-BY 4.0. 🏰 toggles lair XP in the encounter.",
    "statblock.srdSource":"Source: System Reference Document","statblock.license":"© Wizards of the Coast LLC, CC-BY 4.0 licence. Data: 5e-bits/5e-database project."
  },
  pl:{
    "app.title":"Encounter Builder","ui.rules":"Zasady","ui.rules2014":"DMG 2014","ui.rules2024":"DMG 2024",
    "ui.reset":"Wyczyść","ui.resetTitle":"Czyści starcie: jeden druid na 3. poziomie, bez potworów, symulacja na Typowa/Świeża, losowanie na Dowolny motyw/Moderate.",
    "ui.language":"Język","ui.english":"English","ui.polish":"Polski",
    "ui.bestiary":"Bestiariusz","ui.filter":"Filtruj po nazwie…","ui.allTypes":"Wszystkie typy","ui.allSources":"Wszystkie źródła",
    "ui.crFrom":"CR od","ui.crTo":"do","ui.sortCr":"wg CR","ui.sortAz":"A–Z","ui.createMonster":"Stwórz potwora","ui.customMonsters":"Import i twoje potwory",
    "ui.xp":"XP","ui.party":"Drużyna","ui.addCharacter":"Dodaj postać","ui.rollEncounter":"Losuj starcie","ui.encounter":"Starcie",
    "ui.easier":"− Łatwiej","ui.harder":"Trudniej +","ui.easierTitle":"Przesuń starcie o jeden stopień w dół","ui.harderTitle":"Przesuń starcie o jeden stopień w górę",
    "ui.roll":"Losuj","ui.oneKind":"1 rodzaj","ui.twoKinds":"do 2 rodzajów","ui.threeKinds":"do 3 rodzajów",
    "ui.simulation":"Symulacja walki","ui.casual":"Luźna","ui.typical":"Typowa","ui.optimized":"Zoptymalizowana",
    "ui.casualTitle":"Obrażenia −15%, KP −1","ui.typicalTitle":"Wartości bazowe","ui.optimizedTitle":"Obrażenia +20%, KP +1, trafienie +1",
    "ui.fresh":"Świeża","ui.used":"Po walkach","ui.low":"Na oparach","ui.freshTitle":"Pełne HP i zasoby","ui.usedTitle":"75% HP, połowa zasobów","ui.lowTitle":"50% HP, ok. 15% zasobów",
    "ui.optGroup":"Poziom optymalizacji drużyny","ui.resourceGroup":"Stan zasobów drużyny","ui.playerCount":"Liczba graczy","ui.level":"Poziom","ui.removeGroup":"Usuń grupę","ui.more":"Więcej","ui.less":"Mniej",
    "ui.add":"Dodaj","ui.remove":"Usuń","ui.edit":"Edytuj","ui.close":"Zamknij","ui.cancel":"Anuluj","ui.saveMonster":"Zapisz potwora","ui.clearEncounter":"Wyczyść starcie","ui.undo":"Cofnij",
    "ui.drop":"Upuść tutaj potwora z bestiariusza","ui.customTitle":"Własne potwory","ui.quick":"Szybko","ui.bulk":"Import listy","ui.mine":"Twoje potwory",
    "ui.quickIntro":"Tylko nazwa i CR — symulacja użyje wytycznych DMG. Pełny statblock zrobisz w","ui.creator":"kreatorze","ui.name":"Nazwa","ui.nameExample":"np. Hobgoblin Captain",
    "ui.cr":"CR","ui.type":"Typ","ui.source":"Źródło","ui.sourceExample":"np. MotM, Volo, homebrew","ui.notes":"Statblock albo notatki (opcjonalnie)",
    "ui.notesPlaceholder":"AC 17, HP 39, ataki, zdolności… cokolwiek chcesz mieć pod ręką","ui.addToBestiary":"Dodaj do bestiariusza",
    "ui.bulkIntro":"Jeden potwór na linię:","ui.bulkFormat":"nazwa; CR; typ; źródło","ui.optionalType":"Typ i źródło są opcjonalne. Przyjmuję też JSON z eksportu.",
    "ui.import":"Importuj","ui.export":"Eksportuj moje do schowka","ui.statblockCreator":"Kreator statblocka","ui.emptyMine":"Pusto. Dodaj potwory pojedynczo albo zaimportuj listę.",
    "ui.theme":"Motyw","ui.monsterTypeCount":"Ile rodzajów potworów",
    "ui.difficulty.low":"Low","ui.difficulty.moderate":"Moderate","ui.difficulty.high":"High","ui.difficulty.deadly":"Deadly","ui.difficulty.trivial":"Trywialne",
    "ui.hintNoPlayers":"Dodaj przynajmniej jednego gracza.","ui.hintNoMonsters":"Przeciągnij potwory z bestiariusza albo wylosuj starcie.",
    "ui.hint0":"Drużyna prawie tego nie zauważy.","ui.hint1":"Rozgrzewka. Może kosztować trochę HP.","ui.hint2":"Realne zagrożenie, ale bez większego ryzyka śmierci.","ui.hint3":"Trudne starcie. Ktoś może paść, zasoby pójdą w ruch.","ui.hint4":"Poważne ryzyko śmierci postaci. Zła passa rzutów i robi się TPK.",
    "ui.monstersBy":"Potwory z","ui.rulesShort":"zasady","ui.yours":"twoich","ui.adjustedXp":"XP skorygowane","ui.monsterXp":"XP potworów","ui.players":"postać/postacie/postaci",
    "ui.noFilter":"Nic nie pasuje do filtrów. Zmień nazwę albo zakres CR.","ui.libCount":"z","ui.candidates":"kandydat/kandydaci/kandydatów",
    "ui.libTitle":"Kliknij nazwę, żeby zobaczyć statblock. Przeciągnij albo kliknij +, żeby dodać.","ui.dotTitle":"Trudność jednej sztuki dla tej drużyny","ui.addName":"Dodaj",
    "common.all":"Wszystkie","common.source":"Źródło","common.none":"—","common.yes":"Tak","common.no":"Nie",
    "random.noTheme":"W bestiariuszu (po filtrach) nie ma potworów z motywu „{theme}”. Poluzuj filtry albo zmień motyw.",
    "random.allTooStrong":"Każdy potwór z bestiariusza jest za mocny na {difficulty}. Zmień filtry CR albo podnieś trudność.",
    "random.failed":"Nie udało się złożyć starcia {difficulty} z motywu „{theme}”. Spróbuj innej trudności, zakresu CR albo liczby rodzajów.",
    "random.rolled":"Wylosowano starcie {difficulty}","ui.restored":"Przywrócono poprzednie starcie.","ui.cleared":"Wyczyszczono starcie.",
    "custom.needName":"Podaj nazwę potwora.","custom.srdClash":"„{name}” jest już w SRD — dodaj dopisek, np. „{name} ({source})”.","custom.srdReserved":"Źródło „SRD” jest zarezerwowane dla wbudowanej bazy — wybierz inne.",
    "custom.updated":"Zaktualizowano {name}.","custom.added":"Dodano {name}.","custom.paste":"Wklej listę potworów.","custom.noRecognized":"Nie rozpoznałem żadnej linii. Format: nazwa; CR; typ; źródło.",
    "custom.importSummary":"Dodano {added}, zaktualizowano {updated}.","custom.clash":" {count} nazw pokrywało się z SRD, więc dopisałem źródło w nawiasie.",
    "custom.skipped":" Pominięte linie: {lines}{more} (zły CR lub typ).","custom.noCustom":"Nie masz jeszcze własnych potworów.","custom.copied":"Skopiowano {count} potworów jako JSON.",
    "custom.clipboardFallback":"Nie mam dostępu do schowka — JSON jest w polu wyżej, skopiuj go ręcznie.","custom.empty":"Pusto. Dodaj potwory pojedynczo albo zaimportuj listę.",
    "sim.empty":"Dodaj drużynę i potwory, a zasymuluję walkę.","sim.trials":"walk","sim.won":"wygranych drużyny","sim.down":"walk, w których ktoś pada","sim.death":"walk ze śmiercią postaci","sim.tpk":"TPK (cała drużyna pada)",
    "sim.rounds":"rund zwykle","sim.hpUsed":"HP drużyny zużyte","sim.always":" wygrywa praktycznie zawsze","sim.never":" prawie nigdy nie wygrywa","sim.draw":"W {pct} walk nikt nie wygrał w 30 rund.",
    "sim.summary97":"Drużyna wygrywa praktycznie zawsze","sim.summary85":"Drużyna zwykle wygrywa","sim.summary60":"Drużyna częściej wygrywa, ale porażka jest realna","sim.summary35":"To rzut monetą","sim.summary10":"Drużyna zwykle przegrywa","sim.summary0":"Drużyna prawie nie ma szans",
    "sim.noDrop":", raczej bez padania.","sim.someDrop":", choć w {pct} walk ktoś trafia na 0 HP.","sim.deathRisk":" Ryzyko śmierci postaci: {pct}.",
    "sim.duration":" Walka trwa zwykle {rounds} {roundWord} i zjada ok. {pct} HP drużyny.","sim.note":"Szacunek z uproszczonych walk: średnie statystyki klas, bez kontroli tłumu, terenu i specjalnych zdolności potworów.",
    "sim.approx":" Część potworów (rzucający czary albo twoje własne) ma obrażenia uzupełnione wg wytycznych DMG dla ich CR.",
    "adjust.hardMax":"To już Deadly — trudniej się nie da w tej skali.","adjust.easyMin":"To już Low — łatwiej się nie da w tej skali.",
    "adjust.impossibleDown":"Nie da się zejść do {difficulty} bez usuwania ostatniego potwora. Podmień go ręcznie na słabszego albo powiększ drużynę.",
    "adjust.impossibleUp":"Nie znalazłem sensownej zmiany do {difficulty}. Spróbuj dodać potwory ręcznie.","adjust.harder":"Trudniej","adjust.easier":"Łatwiej","adjust.to":"→",
    "type.aberration":"Aberracja","type.beast":"Zwierzę","type.celestial":"Niebianin","type.construct":"Konstrukt","type.dragon":"Smok","type.elemental":"Żywiołak","type.fey":"Fey","type.fiend":"Fiend","type.giant":"Olbrzym","type.humanoid":"Humanoid","type.monstrosity":"Potworność","type.ooze":"Szlam","type.plant":"Roślina","type.undead":"Nieumarły",
    "theme.any":"Dowolny motyw","theme.undead":"Nieumarli","theme.fiend":"Diabły i demony","theme.cult":"Kult i jego patroni","theme.dragon":"Smok i sługusi","theme.bandits":"Bandyci i najemnicy","theme.horde":"Goblinoidy i orki","theme.beasts":"Dzikie bestie","theme.sea":"Z głębin","theme.giants":"Olbrzymy","theme.aberr":"Aberracje","theme.fey":"Fey i leśne licho","theme.elem":"Żywiołaki i konstrukty","theme.mons":"Potworności",
    "class.mix":"Mieszana","class.artificer":"Wynalazca","class.barbarian":"Barbarzyńca","class.bard":"Bard","class.cleric":"Kleryk","class.druid":"Druid","class.fighter":"Wojownik","class.monk":"Mnich","class.paladin":"Paladyn","class.ranger":"Łowca","class.rogue":"Łotrzyk","class.sorcerer":"Zaklinacz","class.warlock":"Czarnoksiężnik","class.wizard":"Czarodziej",
    "creator.actions":"Akcje","creator.bonus":"Akcje bonusowe","creator.reactions":"Reakcje","creator.legendary":"Akcje legendarne","creator.traits":"Cechy","creator.add":"Dodaj","creator.damage":"Obrażenia","creator.attack":"Atak","creator.save":"Rzut obronny","creator.other":"Inne","creator.bonusDmg":"Premia","creator.damageDice":"Obrażenia","creator.turnCount":"W turze","creator.dc":"ST","creator.usage":"Użycie","creator.area":"obszar","creator.half":"połowa przy sukcesie","creator.description":"Opis akcji","creator.optionalDescription":"Opis (opcjonalny — wygeneruję go z liczb)","creator.setCr":"Ustaw","creator.suggest":"Sugerowane CR wg DMG","creator.defence":"obrona","creator.offence":"atak","creator.avgDpr":"obrażeń na turę","creator.addAttack":"Dodaj atak z obrażeniami, a podpowiem CR.",
    "creator.rechargeNone":"bez ograniczeń","creator.recharge56":"ładowanie 5–6","creator.recharge6":"ładowanie 6","creator.once":"raz na walkę","creator.noName":"Podaj nazwę potwora.","creator.srdReserved":"Źródło „SRD” jest zarezerwowane dla wbudowanej bazy.","creator.srdClash":"„{name}” jest już w SRD. Zmień nazwę, np. „{name} ({source})”.","creator.edit":"Edytuj potwora",
    "picker.prof":"Rzuty obronne i umiejętności","picker.dmg":"Obrażenia i stany","picker.senses":"Zmysły i języki","picker.saveHint":"Rzuty obronne (premia = modyfikator + biegłość","picker.skillHint":"Umiejętności — kliknij raz: biegłość, drugi raz: ekspertyza, trzeci: usuń.","picker.damageHint":"Klikaj typ obrażeń:","picker.res":"Odporność","picker.imm":"Niewrażliwość","picker.vul":"Podatność","picker.none":"brak","picker.physical":"Fizyczne (bludgeoning, piercing, slashing) obrażenia z niemagicznych ataków","picker.conditions":"Odporność na stany","picker.otherConditions":"Inne stany","picker.otherRes":"Inne odporności","picker.otherImm":"Inne niewrażliwości","picker.otherVul":"Inne podatności","picker.languages":"Języki","picker.otherSenses":"Inne zmysły","picker.otherLanguages":"Inne języki","picker.blind":"ślepy poza zasięgiem blindsight",    "picker.passive":"Pasywna percepcja","picker.auto":"liczona automatycznie","picker.telepathy":"Telepatia",
    "creator.name":"Nazwa","creator.source":"Źródło","creator.size":"Rozmiar","creator.type":"Typ","creator.align":"Charakter","creator.ac":"KP","creator.acNote":"Opis KP","creator.hp":"HP","creator.hitDice":"Kości HP","creator.speed":"Prędkość","creator.multiHint":"Multiatak — tworzy się sam z pola „W turze” przy atakach i zaznaczeń „może zastąpić jeden atak”:","creator.customMulti":"Własny tekst multiataku","creator.namePlaceholder":"Nazwa, np. Bite","creator.nameRemove":"Usuń","creator.descriptionHint":"Opis akcji","creator.optionalDescriptionHint":"Opis (opcjonalny — wygeneruję go z liczb)",
    "picker.resShort":"odp.","picker.immShort":"niewr.","picker.vulShort":"podat.",
    "statblock.noStatblock":"Brak statblocku.","statblock.completeCustom":"Kliknij „Edytuj w kreatorze”, żeby go uzupełnić.","statblock.noData":"Ten potwór nie ma danych w bazie.","statblock.editCreator":"Edytuj w kreatorze","statblock.copyCreator":"Skopiuj do kreatora","statblock.inEncounter":"W starciu","statblock.gmNotes":"Notatki MG","statblock.custom":"Twój potwór","statblock.source":"źródło",
    "ui.lairOn":"Walka w legowisku — kliknij, żeby wyłączyć","ui.lairOff":"Kliknij, jeśli walka toczy się w legowisku","ui.foot2014":"DMG 2014: XP potworów × mnożnik za ich liczbę, porównane z progami Easy/Medium/Hard/Deadly — pokazuję je jako Low/Moderate/High/Deadly. Kropka przy potworze w bestiariuszu to trudność jednej sztuki dla twojej drużyny. Potwory: SRD 5.1 © Wizards of the Coast, CC-BY 4.0.",
    "ui.foot2024":"DMG 2024: suma XP potworów bez mnożników, porównana z budżetami Low/Moderate/High. Wszystko ponad budżet High oznaczam jako Deadly — to już poza oficjalną skalą. Kropka przy potworze w bestiariuszu to trudność jednej sztuki dla twojej drużyny. Potwory: SRD 5.2 © Wizards of the Coast, CC-BY 4.0. 🏰 przy potworze w starciu przełącza XP za walkę w legowisku.",
    "statblock.srdSource":"Źródło: System Reference Document","statblock.license":"© Wizards of the Coast LLC, licencja CC-BY 4.0. Dane: projekt 5e-bits/5e-database."
  }
};
let currentLanguage="en";
try{const saved=localStorage.getItem("dnd-lang");if(saved==="en"||saved==="pl")currentLanguage=saved}catch(_){}
function t(key,params={}){
  let value=(TRANSLATIONS[currentLanguage]&&TRANSLATIONS[currentLanguage][key])||(TRANSLATIONS.en[key]);
  if(value===undefined){console.warn("[i18n] Missing translation key:",key);return key}
  return String(value).replace(/\{(\w+)\}/g,(_,p)=>params[p]!==undefined?String(params[p]):"{"+p+"}");
}
function applyTranslations(){
  document.documentElement.lang=currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-title]").forEach(el=>el.title=t(el.dataset.i18nTitle));
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-i18n-aria][aria-live]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  document.querySelectorAll(".lang-btn").forEach(b=>{b.classList.toggle("active",b.dataset.lang===currentLanguage);b.setAttribute("aria-pressed",b.dataset.lang===currentLanguage?"true":"false")});
}
function setLanguage(language){
  if(language!=="en"&&language!=="pl")language="en";
  currentLanguage=language;
  try{localStorage.setItem("dnd-lang",language)}catch(_){}
  applyTranslations();
  if(typeof refreshLocalization==="function")refreshLocalization();
  if(typeof refreshCustomLocalization==="function")refreshCustomLocalization();
  if(typeof rebuild==="function"&&typeof render==="function"){rebuild();render()}
}
applyTranslations();
