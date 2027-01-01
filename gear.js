/* La Spesa: accessories and gadgets of one dog only. They join LS_HATS (pixels.js), so the wardrobe, the unlocks and drawDog know them like any other.
     pet   – the key of LS_PETS it belongs to. No other dog sees or wears it
     trips – unlocked after so many finished shopping trips, never on the scratch card. The numbers sit between those of the shared ones
     art   – the picture in the wardrobe, at most 14×14
     wear  – what is drawn on the dog, in this order. Each part has a place (`at`), counted from there with dx and dy, and one of:
               art    pixel rows, or `arts`: several that take turns (`ms` each)
               tint   a colour for the places in LS_GEAR_AT that are lists of [x, y, width, height]
               link   colours for a scarf from `at` to `to`
             under: behind the dog. path: [dx, dy] that take turns
     say   – what the dog says when it goes on
   Kiwi & Mango are two: LS_PETS.kiwimango.duo names them, and each has something on. Their own accessories have a part for each dog (`at` "kiwi" is his, "head" is hers) and
   the names of both parts are hat_<key>_kiwi and hat_<key>_mango. A shared accessory belongs to one of them: `who`, with `duo` = other pixels for a face from the front.
   Places per frame: "head" is `heads` of the pet, the others are in LS_GEAR_AT. A frame without the place doesn't draw the part. */
window.LS_GEAR_AT = {
  usagi: { back: { sit0:[18,32], sit1:[18,32], sit2:[18,32], sit3:[18,32], walk0:[21,23], walk1:[22,23], walk2:[22,23], walk3:[21,23], sniff:[20,21], jump:[22,19], sad:[20,25], stand:[21,24], bone:[18,27] } },
  summer: {
    back: { sit0:[19,27], sit1:[19,27], sit2:[19,27], sit3:[19,27], walk0:[18,23], walk1:[18,23], walk2:[18,23], walk3:[19,23], sniff:[19,21], jump:[21,20], sad:[19,25], stand:[19,24], bone:[18,26], limp0:[19,25], limp1:[19,26], paw0:[19,29], paw1:[19,29], poop0:[19,21], poop1:[19,21], poop2:[19,21], bow0:[17,24], bow1:[17,24], roll0:[27,31], roll1:[27,32], sleep0:[18,27], sleep1:[18,27] },
    neck: { sit0:[31,24], sit1:[31,24], sit2:[31,24], sit3:[31,24], walk0:[37,24], walk1:[38,25], walk2:[38,25], walk3:[36,23], sniff:[25,23], jump:[34,18], sad:[34,28], stand:[34,26], bone:[31,27], limp0:[34,26], limp1:[34,27], paw0:[31,26], paw1:[31,26], poop0:[17,23], poop1:[17,23], poop2:[17,23], bow0:[31,32], bow1:[30,32], roll0:null, roll1:null, sleep0:null, sleep1:null },
    /* sitting, standing, walking: the bottom rows. The rest by hand, so that ears, tail and bone keep their colour */
    paws: (() => { const sit = [[25,38,13,6],[20,40,5,4]], low = [[0,38,56,6]], sniff = [[0,38,32,6]], poop = [[0,38,24,6]], bow = [[0,38,25,6],[37,38,8,6]], sleep = [[38,38,8,6]], limp = [...low, [29,34,6,4]], paw = [[29,38,9,6],[18,40,7,4],[39,25,6,6]];
      return { sit0:sit, sit1:sit, sit2:sit, sit3:sit, walk0:low, walk1:low, walk2:low, walk3:[...low, [27,36,8,2], [36,34,8,4]], sniff, jump:[[11,35,7,5],[18,33,6,5],[41,24,5,6],[35,27,5,4]], sad:[[10,38,46,6]], stand:low, bone:[[38,36,7,5]],
        limp0:limp, limp1:limp, paw0:paw, paw1:paw, poop0:poop, poop1:poop, poop2:poop, bow0:bow, bow1:bow, roll0:[[8,20,27,5]], roll1:[[1,20,32,5]], sleep0:sleep, sleep1:sleep }; })()
  },
  /* "head" is Mango's */
  kiwimango: { kiwi: { sit0:[17,16], sit1:[17,16], sit2:[17,16], sit3:[17,16], walk0:[20,13], walk1:[20,12], walk2:[20,13], walk3:[20,12], sniff:[20,27], jump:[20,8], sad:[17,19], stand:[20,13], bone:[17,22], cuddle0:[20,16], cuddle1:[21,17], pee0:[28,13], pee1:[28,13], pee2:[28,13], pee3:[27,15], crazy0:[19,12], crazy1:[19,8], crazy2:[36,12], crazy3:[36,8], tug0:[19,18], tug1:[20,18], barrow0:[40,10], barrow1:[40,9], sleep0:[20,17], sleep1:[20,18] } }
};
window.LS_PETS.kiwimango.duo = { kiwi:"Kiwi", mango:"Mango" };
window.LS_PETS.kiwimango.hatSay = {
  kiwi: { it:["Kiwi si è fatto bello!","Che eleganza, Kiwi!"], nl:["Kiwi ziet er sjiek uit!","Wat een heer, die Kiwi!"] },
  mango: { it:["Mango è una diva!","Mango, che splendore!"], nl:["Mango is een diva!","Mango, wat een plaatje!"] } };
for (const h of ["party","chef","beanie","phones","cowboy"]) window.LS_HATS[h].who = "kiwi";
for (const h of ["santa","crown","bow","shades","wizard"]) window.LS_HATS[h].who = "mango";
window.LS_HATS.shades.duo = { dx:-6, dy:6, art:["rrrrrrrrrrrrr","bBbbbrrrbBbbb",".bbb.....bbb."] };
window.LS_HATS.phones.duo = { dx:-9, dy:-2, art:["....yyyyyyyyyyy....","..yyy.........yyy..",".yy.............yy.",".y...............y.","yyy.............yyy","ywyy...........yywy","ywyy...........yywy","ywyy...........yywy","yyy.............yyy"] };
Object.assign(window.LS_HATS, {
  /* ---- Usagi: her name is Japanese for rabbit, she has curls, and she would do anything for a bone ---- */
  bunny: { pet:"usagi", trips:2, art:[".ww.........","wwww........","wppw..wwwww.","wppw.wwppppw","wppw.wppwwpw","wppw.wpw.wpw","wppw.wpw.www",".wpw.wpw....",".wpwwwpw....","PPPPPPPPPP..","PpPPpPPpPP.."],
    wear:[{ at:"head", dx:-6, dy:-9 }],
    say:{ it:["Usagi vuol dire coniglio!","Hop! Hop! Hop!"], en:["Usagi means rabbit!","Hop! Hop! Hop!"], fr:["Usagi veut dire lapin !","Hop ! Hop ! Hop !"], nl:["Usagi betekent konijn!","Hop! Hop! Hop!"] } },
  curlers: { pet:"usagi", trips:4, art:["....PPPPP....","....pPpPp....",".bbbPPPPPooo.","bBbBb...oYoYo","bbbbb...ooooo","bBbB.....YoYo","bbbb.....oooo"],
    wear:[{ at:"head", dx:-6, dy:-3 }],
    say:{ it:["I ricci non si fanno da soli!","Cinque minuti e sono pronta!"], en:["Curls don't make themselves!","Five minutes and I'm ready!"], fr:["Des boucles, ça se travaille !","Cinq minutes et j'arrive !"], nl:["Krullen komen niet vanzelf!","Vijf minuutjes, bijna klaar!"] } },
  backpack: { pet:"usagi", trips:6, art:["..n...g.g","..nY.gGg.",".nYn..gg..",".nYn..w...",".rrrrrrr.","rrRRRRRrr","rrrryrrrr","rrrrrrrrr","rRrrrrrRr","rRyyyyyRr","rRrrrrrRr","RRRRRRRRR"],
    wear:[{ at:"back", dx:-5, dy:-11 }],
    say:{ it:["Il pane lo porto io!","Zaino pieno, coda felice!"], en:["I'll carry the bread!","Full backpack, happy tail!"], fr:["Le pain, c'est moi !","Sac plein, queue contente !"], nl:["Ik draag het brood!","Volle rugzak, blije staart!"] } },
  rod: { pet:"usagi", trips:10, art:["....NNNNNN....","..NN......S...",".NN.......S...",".N........S...","NN.......Y.Y..","N........YYY..","N.........Y...","N.........Y...","N........YYY..","N........Y.Y.."],
    wear:[{ at:"head", dx:-4, dy:-11, ms:350, arts:[
      ["....NNNNNN....","..NN......S...",".NN.......S...",".N........S...",".N.......Y.Y..",".N.......YYY..",".N........Y...",".N........Y...",".N.......YYY..",".N.......Y.Y..","rrrr..........","RRRRRR........"],
      ["....NNNNNN....","..NN......S...",".NN.......S...",".N.........S..",".N........Y.Y.",".N........YYY.",".N.........Y..",".N.........Y..",".N........YYY.",".N........Y.Y.","rrrr..........","RRRRRR........"]] }],
    say:{ it:["Ci sono quasi! Quasi!","Un osso che scappa! Strano!"], en:["Nearly there! Nearly!","A runaway bone! Strange!"], fr:["J'y suis presque ! Presque !","Un os qui s'enfuit ! Bizarre !"], nl:["Bijna! Ik heb hem bijna!","Een bot dat wegloopt! Gek!"] } },

  /* ---- Summer: sore paws, a big appetite, a certain taste, and a friend of everybody ---- */
  boots: { pet:"summer", trips:2, art:["rrrr..rrrr..","wwww..wwww..","rrrr..rrrr..","rRrr..rRrr..","rrrrr.rrrrr.","rrrrrrrrrrrr","RRRRRRRRRRRR"],
    wear:[{ at:"paws", tint:"#e8483b" }], say:["Zampine al sicuro!","Addio bua! Guarda che passo!"] },
  poop: { pet:"summer", trips:4, art:["....nn.....","...nnN.....","..nnnnn....","..NNNNNN...",".nnnnnnnn..",".nkwnnkwn..",".nnnkknnn..","NNNNNNNNNN.","nnnnnnnnnnn",".NNNNNNNNN."],
    wear:[{ at:"head", dx:-6, dy:-9 }, { at:"head", art:["B.B",".k."], ms:230, path:[[-9,-7],[-7,-10],[-4,-12],[1,-12],[5,-10],[7,-6],[5,-10],[1,-12],[-4,-12],[-7,-10]] }], say:["La mia preferita! In testa!","Profumo di casa… mmm!"] },
  bib: { pet:"summer", trips:6, art:["r.......r",".r.....r.","wwwwwwwww","wwSwSwSww","wwSwSwSww","wwSSSSSww","wwwwSwwww","wwwwSwwww","wrwrwrwrw",".rwrwrwr."],
    wear:[{ at:"neck", dx:-4, dy:0, art:["rrrrrrrr","wwwwwwww","wwSwSwww","wwSSSwww","wwwSwwww","wwwSwwww","wrwrwrwr",".wrwrwr."] }], say:["A tavola! Mangio tutto!","Pronta! Chi non finisce?"] },
  balloon: { pet:"summer", trips:10, art:["..rrr.rrr..",".rwrrrrrrr.",".rwrrrrrrr.",".rrrkrkrrr.",".rrrrrrrrr.","..rkrrrkr..","...rkkkr...","....rrr....",".....r.....",".....S.....","......S....",".....S....."],
    wear:[{ at:"back", under:true, dx:-9, dy:-27, ms:480, arts:[
      ["..rrr.rrr..",".rwrrrrrrr.",".rwrrrrrrr.",".rrrkrkrrr.",".rrrrrrrrr.","..rkrrrkr..","...rkkkr...","....rrr....",".....R.....",".....S.....",".....S.....",".....S.....","......S....","......S....","......S....","......S....",".......S...",".......S...",".......S...",".......S...",".......S...","........S..","........S..","........S..","........S..","........S..","........S..","........S.."],
      [".rrr.rrr...","rwrrrrrrr..","rwrrrrrrr..","rrrkrkrrr..","rrrrrrrrr..",".rkrrrkr...","..rkkkr....","...rrr.....","....R......","....S......","....S......",".....S.....",".....S.....",".....S.....","......S....","......S....","......S....",".......S...",".......S...",".......S...",".......S...","........S..","........S..","........S..","........S..","........S..","........S..","........S.."]] }], say:["Ciao! Vuoi essere mio amico?","Un cuore per tutti!"] },

  /* ---- Kiwi & Mango: always one thing for each. "kiwi" is his head, "head" is hers ---- */
  fruit: { pet:"kiwimango", trips:2, art:["....ggg.......","..gkHHHkg.....",".ggHHwHHgg....","ggkHwwwHkgg...","nNNNNNNNNNn...","........gG....",".......Ngg....","......orroo...",".....orrooyy..","....rrrooyyyy.","....rroooyyyy.","...OOOOOOOOOOO"],
    wear:[{ at:"kiwi", dx:-5, dy:-5, art:["....ggg....","..ggHHHgg..",".ggkHHHkgg.",".gHHHwHHHg.","ggkHwwwHkgg","nNNNNNNNNNn"] }, { at:"head", dx:-5, dy:-6, art:[".....gG....","....Ngg....","...orroo...","..orrooyy..",".rrrooyyyy.",".rroooyyyy.","OOOOOOOOOOO"] }],
    say:{ it:["Kiwi col kiwi, Mango col mango!","Macedonia! Non mangiateci!"], nl:["Kiwi met kiwi, Mango met mango!","Fruitsalade! Niet opeten!"] } },
  hydrant: { pet:"kiwimango", trips:4, art:[".....yy.......","...rrrrrr.....","..rryyyyrr....","..rryrryrr....","RRRRRRRRRRRR..",".......k......",".....rrbyy....","...rrrbbbyyy..","..rrrbbbbbyyy.",".rrr.bb.bb.yyy",".......S......",".......S......"],
    wear:[{ at:"kiwi", dx:-6, dy:-5, art:[".....yyy.....","...rrryrrr...","..rrryyyrrr..","..rrywwwyrr..","..rrryyyrrr..","RRRRRRRRRRRRR"] }, { at:"head", dx:-7, dy:-8, art:[".......k.......",".....rrbyy.....","...rrrbbbyyy...","..rrrbbbbbyyy..",".rrrrbbbbbyyyy.",".r.rr.bbb.yy.y.",".......S.......",".......S.......","...vvvvvvvvv..."] }],
    say:{ it:["Kiwi spegne, Mango si ripara!","Psss… allarme rientrato!"], nl:["Kiwi blust, Mango schuilt!","Psss… brand meester!"] } },
  ninja: { pet:"kiwimango", trips:6, art:["..............","rrrrrrrrrrr...","rrrrwwwrrrrrr.","RRRRRRRRRRR.rr","............r.","..............","bbbbbbbbbbb...","bbbbwwwbbbbbb.","bbbbbbbbbbb.bb","............b."],
    wear:[{ at:"kiwi", dx:-7, dy:3, art:["rrrrrrrrrrrrrrr","rrrrrrwwwrrrrrr"] }, { at:"kiwi", dx:-13, dy:1, ms:230, arts:[["rrr...",".rrrrr","...rrr","rrr..."],["......","rrrrrr","..rrrr",".rr..."]] },
      { at:"head", dx:-7, dy:3, art:["bbbbbbbbbbbbbbb","bbbbbbwwwbbbbbb"] }, { at:"head", dx:8, dy:1, ms:230, arts:[["...bbb","bbbbb.","bbb...","...bbb"],["......","bbbbbb","bbbb..","...bb."]] }],
    say:{ it:["Altri cani? Siamo pronti!","Piccoli ma ninja!"], nl:["Andere honden? Kom maar op!","Klein, maar wel ninja!"] } },
  scarf: { pet:"kiwimango", trips:10, art:["ooo.......ooo.","oowwoo.oowwoo.","ooowwooowwooo.","..oowwowwoo...","....ooooo.....","..............","....rr.rr.....","...rrrrrrr....","....rrrrr.....",".....rrr......","......r......."],
    wear:[{ at:"kiwi", to:"head", dy:16, link:["#f08a2c","#ffffff","#f08a2c","#5da35f"] }, { at:"kiwi", dx:-6, dy:15, art:["oowwoogoowwoo",".owwoogoowwo.","..ooggooww..."] }, { at:"head", dx:-6, dy:15, art:["oowwoogoowwoo",".owwoogoowwo.","..ooggooww..."] }],
    say:{ it:["Una sciarpa per due! Stretti!","Così Kiwi non scappa!"], nl:["Eén sjaal voor twee! Knus!","Zo loopt Kiwi niet weg!"] } }
});
/* Names, and the two headings of the wardrobe */
Object.assign(window.LS_UI.en, { wdBoth:"For Kiwi and Mango together", wdFor:"For {x}", wdNewFor:"New for {x}!", hat_fruit_kiwi:"kiwi cap", hat_fruit_mango:"mango cap", hat_hydrant_kiwi:"fire helmet", hat_hydrant_mango:"umbrella", hat_ninja_kiwi:"red band", hat_ninja_mango:"blue band", hat_scarf_kiwi:"one end", hat_scarf_mango:"the other end", wdOnly:"Only for {x}", wdAll:"For every dog", wdHold:"Press and hold for the wardrobe!", hat_bunny:"Bunny ears", hat_curlers:"Hair curlers", hat_backpack:"Shopping backpack", hat_rod:"Bone on a rod", hat_boots:"Red booties", hat_poop:"Poop hat", hat_bib:"Hungry bib", hat_balloon:"Friendship balloon", hat_fruit:"Kiwi and mango caps", hat_hydrant:"Fire helmet and umbrella", hat_ninja:"Ninja headbands", hat_scarf:"Scarf for two" });
Object.assign(window.LS_UI.it, { wdBoth:"Per Kiwi e Mango insieme", wdFor:"Per {x}", wdNewFor:"Nuovo per {x}!", hat_fruit_kiwi:"cappello kiwi", hat_fruit_mango:"cappello mango", hat_hydrant_kiwi:"casco", hat_hydrant_mango:"ombrello", hat_ninja_kiwi:"fascia rossa", hat_ninja_mango:"fascia blu", hat_scarf_kiwi:"un capo", hat_scarf_mango:"l'altro capo", wdOnly:"Solo per {x}", wdAll:"Per tutti i cani", wdHold:"Tieni premuto per il guardaroba!", hat_bunny:"Orecchie da coniglio", hat_curlers:"Bigodini", hat_backpack:"Zaino della spesa", hat_rod:"Osso sulla canna", hat_boots:"Stivaletti rossi", hat_poop:"Cappello cacca", hat_bib:"Bavaglino", hat_balloon:"Palloncino dell'amicizia", hat_fruit:"Cappellini kiwi e mango", hat_hydrant:"Casco e ombrello", hat_ninja:"Fasce da ninja", hat_scarf:"Sciarpa per due" });
Object.assign(window.LS_UI.fr, { wdBoth:"Pour Kiwi et Mango ensemble", wdFor:"Pour {x}", wdNewFor:"Nouveau pour {x} !", hat_fruit_kiwi:"bonnet kiwi", hat_fruit_mango:"bonnet mangue", hat_hydrant_kiwi:"casque", hat_hydrant_mango:"parapluie", hat_ninja_kiwi:"bandeau rouge", hat_ninja_mango:"bandeau bleu", hat_scarf_kiwi:"un bout", hat_scarf_mango:"l'autre bout", wdOnly:"Seulement pour {x}", wdAll:"Pour tous les chiens", wdHold:"Appui long : la garde-robe !", hat_bunny:"Oreilles de lapin", hat_curlers:"Bigoudis", hat_backpack:"Sac à dos de courses", hat_rod:"Os sur la canne", hat_boots:"Bottines rouges", hat_poop:"Chapeau crotte", hat_bib:"Bavoir", hat_balloon:"Ballon de l'amitié", hat_fruit:"Bonnets kiwi et mangue", hat_hydrant:"Casque et parapluie", hat_ninja:"Bandeaux de ninja", hat_scarf:"Écharpe pour deux" });
Object.assign(window.LS_UI.nl, { wdBoth:"Voor Kiwi en Mango samen", wdFor:"Voor {x}", wdNewFor:"Nieuw voor {x}!", hat_fruit_kiwi:"kiwipetje", hat_fruit_mango:"mangopetje", hat_hydrant_kiwi:"helm", hat_hydrant_mango:"paraplu", hat_ninja_kiwi:"rode band", hat_ninja_mango:"blauwe band", hat_scarf_kiwi:"het ene eind", hat_scarf_mango:"het andere eind", wdOnly:"Alleen voor {x}", wdAll:"Voor alle honden", wdHold:"Houd ingedrukt: de kleerkast!", hat_bunny:"Konijnenoren", hat_curlers:"Krulspelden", hat_backpack:"Boodschappenrugzak", hat_rod:"Bot aan een hengel", hat_boots:"Rode laarsjes", hat_poop:"Drollenhoed", hat_bib:"Slabbetje", hat_balloon:"Vriendschapsballon", hat_fruit:"Kiwi- en mangopetje", hat_hydrant:"Helm en paraplu", hat_ninja:"Ninjabanden", hat_scarf:"Sjaal voor twee" });
