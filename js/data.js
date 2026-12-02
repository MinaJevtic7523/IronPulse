const programs = [
  { id: 1, name: 'Prvi koraci', level: 'Početni', goal: 'Kondicija', weeks: 6, perWeek: 3, price: 3900, icon: 'fa-person-walking', desc: 'Blagi uvod u vežbanje: osnovni pokreti, tehnika i izgradnja navike za one koji tek kreću.' },
  { id: 2, name: 'Shred 8', level: 'Srednji', goal: 'Mršavljenje', weeks: 8, perWeek: 4, price: 5900, icon: 'fa-fire', desc: 'Kombinacija intervalnog kardija i vežbi sa tegovima za sagorevanje masnoća.' },
  { id: 3, name: 'Mass Builder', level: 'Srednji', goal: 'Masa', weeks: 12, perWeek: 4, price: 7400, icon: 'fa-dumbbell', desc: 'Podela po mišićnim grupama sa progresivnim opterećenjem za rast mišićne mase.' },
  { id: 4, name: 'Power 5x5', level: 'Napredni', goal: 'Masa', weeks: 10, perWeek: 5, price: 8900, icon: 'fa-bolt', desc: 'Snaga kroz bazične vežbe: čučanj, mrtvo dizanje, potisak i veslanje.' },
  { id: 5, name: 'Yoga Flow', level: 'Početni', goal: 'Fleksibilnost', weeks: 6, perWeek: 3, price: 3500, icon: 'fa-spa', desc: 'Jutarnji tokovi pokreta za pokretljivost, disanje i opuštanje leđa.' },
  { id: 6, name: 'HIIT Express', level: 'Srednji', goal: 'Mršavljenje', weeks: 6, perWeek: 4, price: 4900, icon: 'fa-stopwatch', desc: 'Kratki, intenzivni treninzi od 30 minuta za zauzete ljude.' },
  { id: 7, name: 'Mobility Pro', level: 'Napredni', goal: 'Fleksibilnost', weeks: 8, perWeek: 4, price: 5200, icon: 'fa-child-reaching', desc: 'Napredni rad na zglobovima i istezanju za sportiste i rekreativce.' },
  { id: 8, name: 'Cardio Boost', level: 'Početni', goal: 'Kondicija', weeks: 8, perWeek: 3, price: 4200, icon: 'fa-heart-pulse', desc: 'Trčanje, bicikl i veslač: gradimo izdržljivost korak po korak.' },
  { id: 9, name: 'Athlete 12', level: 'Napredni', goal: 'Kondicija', weeks: 12, perWeek: 6, price: 9900, icon: 'fa-medal', desc: 'Sportski pripremni ciklus sa snagom, brzinom i izdržljivošću u jednom planu.' },
  { id: 10, name: 'Core Stabilnost', level: 'Početni', goal: 'Fleksibilnost', weeks: 6, perWeek: 3, price: 3300, icon: 'fa-child-reaching', desc: 'Vežbe za stabilnost trupa i zdrave leđa, bez opreme i bez velikog opterećenja.' },
  { id: 11, name: 'Running Start', level: 'Početni', goal: 'Kondicija', weeks: 8, perWeek: 3, price: 4500, icon: 'fa-person-running', desc: 'Od prvih 10 minuta lagano do 5 kilometara trčanja bez zaustavljanja.' },
  { id: 12, name: 'Fat Burn Lite', level: 'Početni', goal: 'Mršavljenje', weeks: 6, perWeek: 3, price: 4100, icon: 'fa-leaf', desc: 'Blaži program za mršavljenje: brzi hod, kardio mašine i osnovne vežbe snage.' },
  { id: 13, name: 'Bodyweight Basics', level: 'Početni', goal: 'Masa', weeks: 8, perWeek: 3, price: 3700, icon: 'fa-hand-fist', desc: 'Sklekovi, zgibovi i čučnjevi sa sopstvenom težinom kao temelj za rast snage.' },
  { id: 14, name: 'Spin & Sweat', level: 'Srednji', goal: 'Kondicija', weeks: 6, perWeek: 4, price: 4800, icon: 'fa-person-biking', desc: 'Grupni spinning treninzi uz muziku, za bolju izdržljivost i sagorevanje kalorija.' },
  { id: 15, name: 'Aqua Fit', level: 'Srednji', goal: 'Fleksibilnost', weeks: 8, perWeek: 3, price: 5100, icon: 'fa-person-swimming', desc: 'Vežbanje u vodi koje štiti zglobove, a razvija pokretljivost i izdržljivost.' },
  { id: 16, name: 'Strength Split', level: 'Srednji', goal: 'Masa', weeks: 10, perWeek: 4, price: 6900, icon: 'fa-weight-hanging', desc: 'Četvorodnevna podela gornjeg i donjeg dela tela za stabilan rast snage.' },
  { id: 17, name: 'Trail Challenge', level: 'Napredni', goal: 'Kondicija', weeks: 10, perWeek: 5, price: 8200, icon: 'fa-mountain', desc: 'Priprema za planinske trke: uzbrdice, intervali i duge trčeće ture.' },
  { id: 18, name: 'Cut & Define', level: 'Napredni', goal: 'Mršavljenje', weeks: 12, perWeek: 5, price: 9400, icon: 'fa-apple-whole', desc: 'Definicija mišića uz kontrolisan kalorijski deficit i plan ishrane.' }
];


const trainers = [
  { name: 'Marko Petrović', role: 'Trener snage', years: 9, desc: 'Specijalista za trening snage i oporavak posle povreda.' },
  { name: 'Jelena Stanković', role: 'Instruktor yoge', years: 7, desc: 'Vodi grupne časove yoge i individualni rad na pokretljivosti.' },
  { name: 'Nikola Ilić', role: 'Kondicioni trener', years: 6, desc: 'HIIT, trčanje i priprema za rekreativna takmičenja.' },
  { name: 'Ana Marković', role: 'Nutricionista', years: 8, desc: 'Sastavlja planove ishrane prilagođene ciljevima članova.' }
];


const reviews = [
  { name: 'Stefan M.', stars: 5, text: 'Za dva meseca sam skinuo osam kilograma uz program Shred 8. Treneri prate napredak iz nedelje u nedelju.' },
  { name: 'Milica J.', stars: 5, text: 'Yoga Flow mi je rešio probleme sa leđima od sedenja u kancelariji. Atmosfera je prijatna.' },
  { name: 'Dušan R.', stars: 4, text: 'Mass Builder je dobro struktuiran, a oprema je uvek u odličnom stanju.' }
];

const faq = [
  { q: 'Da li moram da imam iskustva u vežbanju?', a: 'Ne. Programi označeni nivoom „Početni“ pravljeni su za ljude koji prvi put ulaze u teretanu, a trener prikazuje svaku vežbu.' },
  { q: 'Koliko traje jedan trening?', a: 'Većina treninga traje između 45 i 60 minuta, a HIIT Express traje 30 minuta.' },
  { q: 'Mogu li da otkažem članarinu?', a: 'Da, program možeš da otkažeš najkasnije 48 sati pre prvog treninga, bez ikakvih troškova.' },
  { q: 'Kako funkcioniše promo kod?', a: 'U korpi unesi kod FIT10 za popust od 10% ili STUDENT15 za popust od 15% ako si student.' },
  { q: 'Gde se nalazi teretana i kada radi?', a: 'Nalazimo se u Beogradu, na Novom Beogradu. Radno vreme je od 06:00 do 23:00 svakog dana.' }
];

const promoCodes = { FIT10: 10, STUDENT15: 15 };
