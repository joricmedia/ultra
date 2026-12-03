/* ULTRA 1.36 — BLETCHLEY PARK: Alan Turing and the codebreakers (Nick). One page of short chapters on paper strips;
   each heading arrives scrambled and settles into place as it scrolls into view, like a message on DECRYPT. */
"use strict";
const BP = [
  ["WHY IT MATTERED", "AN ODE TO THE CODEBREAKERS", [
    "For most of the Second World War, Britain could read a great many of Germany's most secret radio messages, often within hours of them being sent, while Germany believed its machine could not be broken.",
    "It told the Allies where the U-boats were waiting, which ships carried Rommel's supplies, and, before D-Day, what Hitler expected and where his armies stood.",
    "It was done by a few thousand people in huts in an English country garden, almost none of them soldiers, working by hand, by brain and by the first electronic machines ever built for the job. It may be the greatest intellectual achievement of the war, and they kept it secret for thirty years.",
  ]],
  ["STATION X", "BUCKINGHAMSHIRE · 1938–1946", [
    "In 1938 the head of the Secret Intelligence Service bought a Victorian country house fifty miles north of London, reportedly with his own money. The first codebreakers arrived disguised as \"Captain Ridley's shooting party.\"",
    "It was picked for the railway: halfway between Oxford and Cambridge, where the recruits would come from, with a main line to London.",
    "By January 1945 nearly 10,000 people worked there, about three in four of them women, in the house and in rows of wooden huts. Each hut had its job: Hut 6 broke Army and Air Force Enigma, Hut 8 the Navy's, Huts 3 and 4 turned the results into intelligence.",
  ]],
  ["HOW ENIGMA WORKED", "A TYPEWRITER WITH A SECRET", [
    "Enigma looked like a typewriter in a wooden box. Press a key and a lamp lit up on the lampboard above: the scrambled letter, written down by a second operator and sent in Morse.",
    "Each key sent an electric current through a plugboard that swapped pairs of letters, then through three rotors, each wired to scramble the alphabet, into a reflector that sent it back through the rotors and plugboard by another path, to a lamp.",
    "With every key press the right rotor stepped on, and now and then it carried the next one on too, so the same letter came out differently each time. Type AAAAA and you might get QXBTM.",
    "The operators set it each day from a secret key sheet: which three rotors out of five and in what order, their rings, their starting positions, and ten plugboard cables. That gave about 158 million million million possible settings.",
    "The reflector made it easy to use, as the same setting both scrambled and unscrambled. It also gave the flaw that undid it: a letter could never come out as itself.",
  ]],
  ["THE KEY SHEETS", "HOW THE DIALS WERE SET, EVERY DAY", [
    "No setting was ever sent by radio. Every unit had printed key sheets, delivered by courier ahead of time, usually a month's worth, one line a day: which rotors, their rings, their starting positions, the plugboard cables. At midnight everyone changed to the next line, and the old one was cut off and burned.",
    "The Navy printed its sheets in ink that ran in water, so a sinking U-boat's secrets would wash away. That is why the boarding parties had to be so quick.",
    "Each message had its own setting too: the operator picked three letters, say WZK, and sent them first, scrambled on the day's setting. The receiver read those, turned his rotors to WZK and read the rest. Until 1940 those three letters were sent twice over, and that repetition is what let the Poles in.",
    "Every network had its own sheets: Luftwaffe, Army, U-boats, railways, the SS. Bletchley named them by colors and creatures. RED was the Luftwaffe's main key, SHARK the U-boats'.",
    "ULTRA's KEY dials work the same way: a setting both sides know, never sent with the message.",
  ]],
  ["HOW IT WAS BROKEN", "NOT ONE TRICK, BUT MANY", [
    "There was no single moment, and no single genius, despite what the films say. It was mathematics first, then cleverness with guesses, then machines, then hard grind every single day, because the settings changed every midnight.",
    "The Poles worked out the wiring. Guessed words, cribs, gave the bombes something to test. The bombes searched the settings. Lazy operators, captured codebooks and the machine's own flaw did the rest.",
    "And the work never stopped: every day's key had to be broken anew, and when the Germans added a rotor or changed a procedure, Bletchley could be blind for months until it found a way back in.",
  ]],
  ["THE POLES WERE FIRST", "WARSAW · 1932", [
    "Seven years before the war, a 27-year-old mathematician, Marian Rejewski, worked out the wiring inside the German Army's Enigma rotors by pure mathematics, a machine he had never seen.",
    "He was helped by German documents a spy, Hans-Thilo Schmidt, had sold to the French. With Jerzy Różycki and Henryk Zygalski he read Enigma for years, and built a machine to search for settings, the bomba.",
    "In July 1939, five weeks before Germany invaded Poland, they handed everything to the British and French in a forest near Warsaw, replica Enigmas included. Bletchley began where they left off.",
  ]],
  ["ALAN TURING", "HUT 8 · NAVAL ENIGMA", [
    "Alan Turing was 27 when he reported to Bletchley the day after war was declared. In 1936 he had already described the idea behind every computer since: a single machine that can do any calculation, given the instructions.",
    "He designed the British bombe, took on the Navy's Enigma, which everyone else thought could not be broken, and invented Banburismus, a way of cutting down the search using sheets punched on paper printed in the town of Banbury.",
    "Beside him in Hut 8 worked Joan Clarke, a Cambridge mathematician and one of the best at Banburismus. She and Turing were briefly engaged in 1941, and by the end of the war she was deputy head of Hut 8.",
    "He chained his tea mug to a radiator and was said to cycle in a gas mask to keep the pollen off.",
    "In 1952 he was prosecuted for being gay, then a crime in Britain. He died in 1954, aged 41. The government apologized in 2009, he was pardoned in 2013, and since 2021 his face has been on the £50 note.",
  ]],
  ["GORDON WELCHMAN", "HUT 6 · ARMY AND AIR FORCE", [
    "Welchman, a Cambridge mathematician, ran Hut 6 and saw how to make Turing's bombe far faster: the diagonal board, a panel of wiring that let one good guess check itself many times over.",
    "He also organized Bletchley into a production line, from intercepting stations to huts to commanders, so a broken message could reach the front while it still mattered.",
  ]],
  ["DILLY KNOX AND HIS GIRLS", "THE COTTAGE", [
    "Dilly Knox, a classics scholar who had broken codes since the First World War, worked in a cottage in the stable yard with a team of young women, among them Mavis Lever and Margaret Rock.",
    "Mavis noticed a long Italian Navy message that had not one letter L in it. Since Enigma never turns a letter into itself, she guessed the operator had sent nothing but L's as a test. That opened up the Italian traffic.",
    "In March 1941 their work warned of the Italian fleet's movements, and the Royal Navy won the Battle of Cape Matapan. Later that year Knox's team broke the Enigma used by German military intelligence, the Abwehr.",
  ]],
  ["CRIBS", "THE GUESSES THAT OPENED THE DOOR", [
    "A crib was a guess at part of a message. The best were the dullest: weather reports sent at the same times every day in the same layout, outposts radioing \"KEINE BESONDEREN EREIGNISSE\" (nothing to report) every night, titles, ranks, signatures, \"HEIL HITLER.\"",
    "Enigma's flaw made a crib easy to place: no letter could ever come out as itself. Slide the guess along the scrambled text, and every spot where a letter matched was ruled out.",
    "Operators helped too. Some chose lazy settings, AAA, keyboard runs, a girlfriend's name, which Bletchley called cillies.",
  ]],
  ["THE BOMBES", "SEVEN FEET OF SPINNING DRUMS", [
    "Given a crib, a bombe ran through the rotor positions at speed, rejecting every one that could not produce it, and stopped on the few that could. Those were tried by hand on a copy of Enigma.",
    "The first Turing bombe, named Victory, started work in March 1940. Over two hundred were built. Most were run day and night by Wrens of the Women's Royal Naval Service, at Bletchley's outstations.",
  ]],
  ["THE PINCHES", "CODEBOOKS FROM THE SEA", [
    "Some keys were too hard without help. In May 1941 a boarding party from HMS Bulldog took codebooks and an Enigma from the damaged U-110 before she sank.",
    "In October 1942 Lieutenant Tony Fasson and Able Seaman Colin Grazier swam to the sinking U-559 and passed up her papers, helped by Tommy Brown, a 16-year-old canteen assistant. Fasson and Grazier went down with her.",
    "Those papers broke Shark, the U-boats' four-rotor Enigma, in December 1942, after ten months of darkness in the Atlantic.",
  ]],
  ["COLOSSUS", "THE FIRST ELECTRONIC COMPUTER", [
    "Hitler's high command used a different, harder machine, the Lorenz, which Bletchley called Tunny. In 1942 Bill Tutte worked out how it was built from the messages alone, without ever seeing one.",
    "To break it fast enough, the Post Office engineer Tommy Flowers built Colossus, about 1,600 valves (vacuum tubes), working by early 1944. A bigger one, with some 2,400, was ready on 1 June 1944, days before D-Day.",
    "After the war the Colossi were broken up and their plans burned. For thirty years almost nobody knew the world's first programmable electronic computer had been British.",
  ]],
  ["WHAT IT CHANGED", "THE WAR, AND THE WORLD AFTER", [
    "In the Atlantic, convoys were steered around the U-boat packs. When the U-boats switched to a four-rotor Enigma in 1942 and Bletchley went blind, sinkings soared; once Shark was broken, the tide turned, and in May 1943 the U-boats lost 41 boats in a single month and pulled back.",
    "In North Africa, the ships carrying Rommel's fuel and tanks were found and sunk, again and again, on the strength of decrypts, each time with a scout plane sent out first so the Germans would think they had simply been spotted.",
    "Before D-Day, decrypts showed the Germans believed the Allied double agents, and swallowed the deception that the main landing would come at Calais. Colossus read Hitler's high command as the invasion went in.",
    "After the war, the same minds and machines led on to the computers we all use: Turing's ideas, Flowers's valves, the people who had learned to make electronics think.",
  ]],
  ["ULTRA", "THE SECRET", [
    "ULTRA was the name for the intelligence that came out of Bletchley, graded higher than Most Secret. Commanders who received it were never told where it came from.",
    "Churchill is said to have called the codebreakers the geese that laid the golden eggs and never cackled. Thousands kept the secret until 1974, when The Ultra Secret was published. Many never told even their husbands or wives.",
    "Historians reckon ULTRA shortened the war in Europe by perhaps two years, and saved countless lives.",
    "This app is named after it.",
  ]],
  ["THE CROSSWORD", "HOW SOME WERE FOUND", [
    "In January 1942 The Daily Telegraph held a crossword contest: solve its puzzle in under twelve minutes. Some of those who did were later sent a confidential letter inviting them to an interview, about \"a matter of national importance.\"",
    "Bletchley also recruited chess champions, linguists, mathematicians, classicists, debutantes and bank clerks. Its secret was that all kinds of minds worked together.",
  ]],
];

/* 1.36: black-and-white pictures in PAGE/history/ — [file, caption] per chapter heading, and where each came from */
const BP_PICS = {
  "STATION X": [["mansion.jpg", "THE MANSION, BLETCHLEY PARK"]],
  "HOW ENIGMA WORKED": [["enigma.jpg", "A THREE-ROTOR ENIGMA: ROTORS, LAMPBOARD, KEYS, PLUGBOARD"]],
  "THE POLES WERE FIRST": [["rejewski.jpg", "MARIAN REJEWSKI"], ["rozycki.jpg", "JERZY RÓŻYCKI"], ["zygalski.jpg", "HENRYK ZYGALSKI"]],
  "ALAN TURING": [["turing.jpg", "ALAN TURING, AROUND 1951"], ["clarke.jpg", "JOAN CLARKE"]],
  "GORDON WELCHMAN": [["welchman.jpg", "GORDON WELCHMAN"], ["hut6.jpg", "HUT 6"]],
  "THE BOMBES": [["bombe.jpg", "A BOMBE AT WORK, DURING THE WAR"]],
  "COLOSSUS": [["lorenz.jpg", "THE LORENZ MACHINE, \"TUNNY\""], ["tutte.jpg", "BILL TUTTE"], ["flowers.jpg", "TOMMY FLOWERS"], ["colossus.jpg", "COLOSSUS, 1944"]],
};
/* where each came from (Wikimedia Commons / Wikipedia). FAIR USE ones must be cleared or replaced before ULTRA is sold */
const BP_CREDITS = [
  ["THE MANSION", "DeFacto, CC BY-SA 4.0"], ["ENIGMA", "Alessandro Nassiri, Museo Scienza e Tecnologia Milano, CC BY-SA 4.0"],
  ["MARIAN REJEWSKI", "1932, CC BY-SA 2.5"], ["JERZY RÓŻYCKI", "public domain"], ["HENRYK ZYGALSKI", "public domain"],
  ["ALAN TURING", "Elliott & Fry, public domain"], ["JOAN CLARKE", "fair use (Wikipedia)"], ["GORDON WELCHMAN", "fair use (Wikipedia)"],
  ["HUT 6", "public domain"], ["THE BOMBE", "Crown, public domain"], ["LORENZ", "public domain"], ["BILL TUTTE", "fair use (Wikipedia)"],
  ["TOMMY FLOWERS", "public domain"], ["COLOSSUS", "Crown, public domain"],
];

(function () {
  const box = document.getElementById("histBody"); if (!box) return;
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  box.innerHTML = `<div class="hIntro">ALAN TURING AND THE CODEBREAKERS OF BLETCHLEY PARK</div>` +
    BP.map(([h, sub, ps], i) => `<section class="hCh"><div class="hNum">${String(i + 1).padStart(2, "0")} · ${esc(sub)}</div><h3 class="hHead" data-h="${esc(h)}">${esc(h)}</h3>${(BP_PICS[h] || []).length ? `<div class="hPics n${BP_PICS[h].length}">${BP_PICS[h].map(([f, c]) => `<figure><img src="history/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>` : ""}<div class="tape hTape">${ps.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>`).join("") +
    `<div class="hEnd">· · · — — — · · ·</div>` +
    (BP_CREDITS.length ? `<div class="hCred"><b>PICTURES</b>${BP_CREDITS.map(([c, src]) => `<div>${esc(c)} — ${esc(src)}</div>`).join("")}</div>` : "");
  /* each heading settles letter by letter the first time it comes into view (silent, a gentle scramble, no flashing) */
  const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  /* 1.45: headings take turns — one that comes into view while another is still coming in waits (scrambled) for it to finish,
     so no heading's Morse is cut short (Nick: some "fire just three or two … beeps, like they've run out of steam") */
  let busyUntil = 0;
  function settle(el) {
    const per0 = 80, now0 = performance.now(), wait = Math.max(0, busyUntil - now0);
    busyUntil = now0 + wait + el.dataset.h.length * per0 + 250;
    if (wait > 0) { setTimeout(() => settleNow(el), wait); return; }
    settleNow(el);
  }
  function settleNow(el) {
    const t = el.dataset.h, n = t.length, per = 80, t0 = performance.now();   /* 1.42: 80 ms a letter so each Morse beep is heard */ let last = -1, rolled = [];
    /* 1.42: the heading comes in over the wireless — one Morse beep for each letter as it lands (Nick), in the MORSE sound chosen
       in SETTINGS; silent when SOUND or MORSE is off, and only while the page is on screen */
    try { if (typeof morseIn === "function" && typeof view !== "undefined" && view === "hist") morseIn(t, 0, per, S.dsnd === "morse");   /* 1.44: same rule as DECRYPT — MORSE ONLY plays it even with MORSE off */ } catch (e) {}
    (function frame(now) {
      const k = Math.floor((now - t0) / per);
      if (k !== last) { last = k; rolled = [...t].map(() => AZ[Math.floor(Math.random() * 26)]); }
      let s = ""; for (let i = 0; i < n; i++) s += i <= k || t[i] === " " ? t[i] : rolled[i];
      el.textContent = s; if (k < n) requestAnimationFrame(frame); else el.textContent = t;
    })(t0);
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); settle(e.target); } }), { threshold: 0.6 }) : null;
  window.BP_reset = () => { busyUntil = 0; box.querySelectorAll(".hHead").forEach((h) => { if (io) { h.textContent = [...h.dataset.h].map((c) => (c === " " ? c : AZ[Math.floor(Math.random() * 26)])).join(""); io.observe(h); } }); };
})();
