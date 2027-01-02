# GTL-Ultimate-EN v5.9 : à lire

Il faut Java 21 : un Prism récent le choisit ou le télécharge tout seul. Commencez un nouveau monde : un ancien monde perd les blocs et objets des addons retirés.

## Changements de la v4

### Retiré
- **Spear of Void** : l'addon est retiré, le Vajra suffit. Il n'est plus dans la boutique, les quêtes et les coffres de départ.

### Machines Shanhai désactivées
On ne peut plus les fabriquer, les acheter, les tirer au sort ni les former, et leurs quêtes sont retirées ou adaptées. Aucune recette n'en a besoin.
- **World Fragment Collector, Chaotic Ephemeral Furnace, Assembly Line Module** : modules donnés beaucoup trop tôt, qui remplacent des usines entières.
- **All-Phenomena Derivation Core (Myriad)** : il multipliait par 10 à 1 000 la production de tous les modules. Les deux packs de la boutique qui servaient à le faire monter sont partis aussi.
- **Worldline Stripping Oscillation Generator** : il lançait les recettes de l'Eye of Harmony sans payer leur coût.
- **Primordial Vacuum Zero-Point Energy Generator (Void Induction Armature)** : il donnait une énergie presque infinie. Sa recette et ses deux quêtes sont retirées (v5.0).

Pour en réactiver une : remettre `true` dans `config/gt_shanhai/machine/multiblock_registry.json`.

### Machines corrigées
Ces corrections viennent du petit mod « GTL Ultimate Fixes » (`gtl-ultimate-fixes-1.3.0.jar`, licence MIT). Le mod Shanhai lui-même n'est pas modifié.
- **Aperçus des multiblocks dans JEI** (v5.2) : à la place de l'Energy Hatch, plusieurs aperçus montraient l'Endgame Convergence Hub, désactivé dans ce pack, donc le multi construit comme dans JEI ne se formait pas (Alloy Blast Smelter par exemple). Les hatches normaux passent maintenant en premier.
- **Pattern Buffers** (v5.1) : les circuits écrits dans les patterns ne se perdent plus quand le monde ou la zone se recharge. Shanhai vidait les caches de chaque buffer à son chargement, et effaçait le circuit avec : la machine ne le recevait plus. Les patterns n'ont pas à être refaits.
- **Spacetime Wave Matrix** : plus de production x15, et ses recettes consomment à nouveau leur EU. Avant, elles étaient gratuites en énergie.
- **Eternal GregTech Workshop** : les 3 modules consomment à nouveau leur EU.
- **Module Eye of Harmony du Workshop et Universe Simulation Core** : chaque parallel coûte le vrai prix de l'Eye of Harmony, soit 5 277 655 810 867 200 EU, 1 024 000 B d'hydrogène et 1 024 000 B d'hélium. L'écran de la machine rappelle ce coût. Dans un pattern, il faut mettre les deux gaz.
- **Universe Simulation Core** : son craft LV avec un seul Eye of Harmony est retiré (v4.1). Il s'obtient seulement dans la boutique, contre 16 838 Eye of Harmony et d'autres objets de fin de jeu.
- **Endgame Convergence Hub** : on peut toujours le poser, mais il ne supprime plus aucune condition (recherche, calcul, énergie, gravité, cleanroom, coils, chances). Pour le réactiver : `[maintenance_hatch] enabled` dans `config/gt_shanhai/gt_shanhai-common.toml`. Il n'est plus dans la boutique, ni seul, ni en tirage, ni dans le kit Satellite Factory. Sa quête est optionnelle et se coche : elle est là seulement pour finir le livre (v5.0).
- **Proxy Executor** (v5.0) : il faisait les recettes de n'importe quelle machine, sans ses contraintes et sans consommer d'EU, pour 100 000 Sparks. Il est retiré avec ses Proxy Resonance Cores : boutique, tirages, recettes et quête.
- **Matter Copier** (Matter Proliferation, v5.0) : il dupliquait n'importe quel objet ou fluide. Il est retiré de la boutique et du livre.
- **Tirages de Primordial Modules** (v5.0) : plus besoin de Unity Shard pour les ouvrir, et la quête Zeroing Matter Module n'en donne plus. Le tirage Basic demande la quête IV Grid Energy Hatch, l'Intermediate la quête UHV Grid Energy Hatch, l'Advanced la quête OpV Grid Energy Hatch. L'Intermediate ne donne plus Worldline Etching, Anti-Entropy, Supercritical, Multidimensional Implosion ni Cosmic Reactor. Le Coin Forge passe de l'Intermediate au Basic, qui donne aussi le Divergence Generator. Le Cosmic Reactor passe dans l'Advanced, qui ne donne plus Eternal Smelting, Shaoguang, Weiyang ni Sixfold, mais donne le Critical Processing.
- **Primeval Divergence Engine et Ω-Spheres Divergence Engine** : leurs threads divisent les EU par 4 au maximum (v4.2). Avant, Shanhai divisait les EU par le nombre de threads, soit 512 fois moins avec 512 threads. Les threads du Primeval Divergence Engine partagent maintenant le parallel de la machine au lieu de le multiplier (v5.0) : avec 512 threads, certaines machines faisaient 512 fois plus de recettes.
- **Generator Array** : il est de retour (v4.2). Il vient de GTL, Enhanced avait retiré son craft et le cachait dans JEI. Il accepte 16 petits générateurs et double leur production.
- **Primordial Mass-Energy Core** : il ne s'achète plus. Il se fabrique en UV. Il produit 67 108 864 EU/t avec l'emplacement vide et 268 435 456 EU/t au maximum, quel que soit le Matter Module (v4.2). Son écran et sa description affichent cette limite. Avant, un module UV donnait 549 755 813 888 EU/t sans rien consommer.

### Boutique et tirages
- La vente des circuits ULV est limitée à 1 000 par minute, au lieu de 30 090 (v4.2). On pouvait acheter des circuits, les redescendre en ULV et les revendre plus cher. L'achat reste possible.
- La vente du First Light est limitée à 1 000 par minute (v4.2). Il se fabrique avec de l'eau, et rien ne limitait sa vente.
- Les tirages Basic et Advanced Matter Module sont retirés (v5.0) : ils donnaient des modules de bien plus haut tier dès la vapeur. L'Ultimate Module Lucky Draw est retiré aussi. Tous ces modules se craftent, chacun à son tier.
- Autres produits avec une condition (v5.0) : l'Universal Parallel Overlimiter et l'Endgame Item Lucky Draw demandent la quête MAX Grid Energy Hatch, le Grand Lucky Draw la quête UEV. Le Worldline Board Lucky Draw demande la quête ZPM et s'arrête aux boards ZPM. Le certificat final ne s'achète qu'après la dernière quête de hk3. Les « Pick-Your-Own » Worldline Board et Worldline Shard demandent la quête MAX. Thread Items et les autres « Pick-Your-Own » : voir v5.3. Le Primordial Module demande toujours 2 400 Astral Arrays.
- Le Logical Compute Hatch (computation infinie) n'est plus dans la boutique ni dans « Pick-Your-Own » (v4.2). Son craft passe en UXV : il demande un Super Computer, 8 Exotic Mainframes, 32 HPCA et 64 HPCA Advanced Computation Components.
- La vapeur ne se vend plus : c'était une source infinie de Sparks.
- L'Infinity Cell de Warped Stem (UV) ne se revend plus : la boutique reprenait n'importe quelle Infinity Cell à ce prix, même les gratuites.
- Les Wireless Energy Network Terminals ne sont plus dans la boutique ni dans les tirages. Leur craft MAX reste.
- Le Dimensionally Transcendent Steam Oven gratuit est retiré. Son craft reste.
- Le ME Hatch Disk Array gratuit ne contient plus que 3 Infinity Cells : ME Input Bus, ME Input Hatch et ME Output Bus, au lieu de 23.
- Le tirage « Cheat: Primordial Module Lucky Draw » (10 000 000 Sparks) est retiré.
- Le Universe Simulation Core, le Mass-Energy Core et les machines désactivées ne sont plus dans les tirages ni dans « Pick-Your-Own ».
- Le Space Gift Pack ne donne plus de Chaotic Ephemeral Furnace. Le reste du pack est inchangé.

### Recettes
- Platinum Refining Matrix (v4.2) : 16 Platinum Group Sludge donnent 4 Platinum, 4 Palladium, 4 Ruthenium, 8 Rhodium, 5 Iridium et 4 Osmium, au lieu de 16, 16, 16, 32, 18 et 15.
- Lanthanide Refining Hub (v4.2) : 128 Monazite donnent 48 Lanthanum, Cerium, Praseodymium, Neodymium et Samarium, et 32 des 11 autres métaux, au lieu de 128 de chaque.
- Les 7 acides depuis l'air (Electrolyzer) passent de MV à EV (v4.2).
- Polyethylene depuis du carbon et de l'eau (v4.2) : la recette passe de LV à HV.
- Dimensional Worldline Fragment (v4.2) : il demande 2 Processing Plus, 2 Assembling Plus, 2 Separating Plus et 2 Mixing Plus. Avant, il demandait 4 machines dont Enhanced a retiré le craft, et la suite de Shanhai était bloquée.
| Recette | Avant | Maintenant |
|---|---|---|
| Compressed Astral Array (Matrix) | 128 Astral Arrays | 1 024 |
| Copie d'un Astral Array | 1 000 mB d'UU-Matter + 950 mB de Stargate slurry | 4 000 mB + 3 800 mB |
| Stargate slurry (Matrix) | 8 matières x640, 6 fluides x100 000 mB | 9 matières x3 072, 6 fluides x750 000 mB |
| Strange Annihilation Fuel Rod (Matrix) | 8 rods + 8 hypercubes | 48 rods + 16 hypercubes, fluides x2,5 |

- Recettes de triche retirées (v5.0). L'auteur de Shanhai en avait laissé deux dans Cosmos Simulation : de l'eau contre 29 Infinity Cells et des cellules pleines d'objets créatifs, et 1 Miracle Crystal contre 2 147 483 647 fragments de chaque monde. 11 recettes de générateur donnaient aussi 9 221 474 836 470 000 000 EU/t avec un Dark Energy Multiplier jamais consommé.
- Recettes vides (v5.0) : 3 recettes du Matter Recombinator et 115 de Disassembly prenaient les objets sans rien rendre. Elles sont retirées, et Disassembly est la dernière catégorie de JEI.
- Primordial Omega Engine (v5.0) : il ne fait plus assembler. Sans limite de voltage, il fabriquait 1 014 objets trop tôt. Il garde furnace, alloy smelter, forge hammer et macerator.
- Machines retirées (v5.0) : Box System Central Controller et l'Advanced Mass Fabricator de Shanhai. Celui de GTL reste.
- Voltage des modules Primordial (v5.0) : le Matter Module joue le rôle de l'energy hatch. Un module fait les recettes jusqu'à un tier au-dessus de son Matter Module (LV avec l'emplacement vide), et son écran affiche la limite. Les recettes qui demandent déjà un Matter Module gardent leur propre règle.
- Infinity Cells (v5.0) : les 554 articles payants du shop sont cachés et l’Infinity Singularity Compressor n’en fabrique plus. La Free Zone et les quêtes ne changent pas. Rien n’est effacé : mettre "enabled" sur true dans kubejs/config/infinity_cells.json, sur le serveur, puis le redémarrer, les fait revenir, même en cours de partie. Pour n’en faire revenir que certaines, laisser false et mettre leurs ids dans "allow" : le Compressor fabrique alors la cell de chacune. Le Compressor reste un ingrédient du Causality Terminal.
- Lentilles de gemmes (v5.0) : on ne peut plus broyer les Diamond, Emerald, Ruby, Sapphire, Amethyst et Nether Star Lenses. La quête Colored Lenses en donne à l’infini, donc le broyage donnait des gemmes et du Nether Star sans fin.
- Packs de patterns du shop (v5.0) : le pack Cutter était vide et seuls 32 patterns Alloy Blast Smelter sur 163 marchaient. Les deux sont refaits à partir des recettes du pack (632 et 114 patterns). Les patterns sans recette sont retirés de cinq autres packs. Le disque LaserIO et le disque AE2 Crystal Science sont retirés : ces mods ne sont pas dans le pack. Le kit de casings de l’Omega Engine contient maintenant tous ses blocs.
- Chances de byproducts des modules Primordial (v5.0) : elles suivent maintenant le tier du Matter Module posé dans la machine, comme pour une energy hatch. Avant, tous les modules comptaient comme UHV, même avec un Matter Module LV. L’Omega Engine et la Vision Core utilisent le Matter Module de leur propre emplacement : avant, leur tier dépendait des EU stockés dans la grid sans fil. Emplacement vide : aucun bonus.
- Écran des modules Primordial et de l'Omega Engine (v5.0) : un nouvel onglet « Running recipes » est placé juste sous l’onglet principal. Il montre l’énergie, le parallel et ce qui freine la machine, puis chaque recette en cours, rangée par mode, avec son propre parallel et tous ses produits. En regardant le bloc, une fiche du même style remplace les 50 lignes d’avant : les 4 premières recettes (moins si l’écran est petit), ce qui freine, le stock de la grid et combien de temps il tient. Accroupi, elle en montre jusqu’à 9, rangées par mode.
- Les modules Primordial et l'Omega Engine paient leurs EU (v5.0) : Shanhai leur donnait une réserve gratuite et infinie. Ils prennent maintenant leurs EU dans la grid sans fil du joueur qui a posé l'Omega Engine, et s'arrêtent quand elle est vide. Elle se remplit dès LV avec un Wireless Energy Interface ou un Grid Dynamo Hatch.
- Énergie des modules Primordial (v5.0) : rien ne limitait leurs EU/t, un module LV pouvait donc travailler à la vitesse d'un tier bien plus haut. Le Matter Module fixe maintenant aussi l'ampérage, à 4 fois les plus grosses hatches de son tier : 128 A jusqu'en HV, 16 777 216 A en EV, 268 435 456 A de IV à UXV, 8 589 934 588 A en OpV et MAX. Au-dessus, le module fait moins de recettes à la fois. Son écran affiche la limite, et le Guixu Vision Core la double.
- Molecular Assembler Matrix (v5.0) : elle se fait en ZPM au lieu d'UHV, sans recherche, avec ses cores et le Molecular Casing. Les ingrédients UHV et UV sont remplacés par ceux du ZPM.
- Primordial Molecular Assembler Module (v5.0) : il coûte 100 000 000 Sparks au lieu de 50 000, et demande la quête « UEV Grid Energy Hatch ». Il ne sort plus du tirage Basic Module.
- Super Parallel Core (v5.0) : il se faisait dans un Assembler LV avec une Matrix et un seau de Light. Cette recette est retirée, il reste celle du Matter Recombinator en UEV. Dans la boutique, il demande la quête « UEV Grid Energy Hatch ».
- End Crystal Resonators (v5.0) : leur énergie gratuite est divisée par 2 en MV, EV, UV, UEV et UIV, et par 4 en UHV.
- Dark Energy Multiplier (v5.0) : il enlève 10 % des EU d'un module au lieu de 50 %, et il n'est plus dans la boutique. Son craft demande directement 256 Primordial Omega Engines et leur Zero-Point Energy, au lieu de 4 Void Induction Armatures faits avec : le prix est le même.
- Primeval Divergence Engine (v5.0) : son premier emplacement accepte aussi un Matter Module à partir de l'UV. L'engine donne alors le double de la Parallel Hatch de ce tier : 8 192 en UV, 32 768 en UHV, 2 097 152 en UXV.
- Primeval Divergence Engine (v5.0) : un objet posé à la main ne comptait pas, la machine restait à 1 parallel. Elle le voit maintenant et se règle au maximum. Son écran affichait aussi 64 parallels avec un emplacement vide : il affiche les vraies valeurs. Casser une PCB Factory ou un Super Particle Collider qui en contient un ne provoque plus d'erreur. Une Seed of the Primeval Worldline donne 8 threads : le tooltip disait 2. « Parallel Subcore » s'appelle partout Primeval Parallel Particle.
- Crystal Matrix (v5.0) : la recette d'Extractor de Shanhai donnait ce fluide UXV dès HV, avec un lingot de diamant et de Nether Star. Elle est retirée.
- Matter Modules (v5.0) : ceux d'UEV à MAX étaient impossibles à fabriquer, car ils se demandaient l'un l'autre. Dimensional Fabric, Dimensional Matrix, Dimensional Frame et Worldline Genesis Embryo demandent maintenant des Pinnacle Matter Modules (UHV) et du Matter Fluid d'Ascension. Le module UEV se fait en UEV, l'UIV en UIV et l'UXV en UXV.
- Modules Primordial (v5.0) : 6 d'entre eux se faisaient avec une seule machine de chaque dans un Assembler. Il faut maintenant le Matter Recombinator. Le Worldline Etching Core passe d'UV à UHV, l'Anti-Entropy Core d'EV à UIV, et le Biological Core de ZPM à UHV pour que le Biological Simulation Laboratory (ZPM) serve d'abord :

| Module | Machines demandées | Tier |
|---|---|---|
| Flame Cracking Kiln | 16 Pyrolyse Ovens, Crackers, Primitive Blast Furnaces, Lava Furnaces, Coke Ovens, Large Pyrolyse Ovens et Large Crackers | IV |
| Molecular Rift Core | 32 Deep Chemical Distorters, 16 Large Chemical Plants, 128 Primordial Hearts of Divergence | UV |
| Worldline Etching Core | 64 Large Engraving Lasers, 16 Engraving Laser Plants, 4 Dimensional Focus Engraving Arrays, 1 Pinnacle Matter Module | UHV |
| Tianqiong Assembly Core | 64 Suprachronal Assembly Lines, 16 Space Elevator Assembly Modules, 1 Pinnacle Matter Module | UHV |
| Supercritical Matter Generation Core | 16 Supercritical Crafting Units, Matter Fabricators et Mass Fabricators, 4 Advanced Supercritical Crafting Units, 1 Chaos Matter Module | UXV |
| Anti-Entropy Condensation Core | 64 Cold Ice Freezers, 16 Cooling Towers, 4 Antientropy Condensation Centers, 1 Transfinite Matter Module | UIV |
| Biological Core | 64 Large Greenhouses, 64 Large Incubators, 4 Biological Simulation Laboratories, 4 Worldline Imaginary Strings | UHV |
| Multidimensional Implosion Core | 16 Gravitation Shockbursts, Electric Implosion Compressors, Implosion Compressors, 1 Matter Creation Module | MAX |
| Worldline Traversal Matrix | 4 Cosmic Probe Receivers, 4 Skeleton Shift Rift Engines, 4 Neutron Vortexes, 16 Magic Manufacturers, 16 Bedrock Drilling Rigs, 1 Eternal Matter Module | OpV |

- 7 modules sans craft (v5.0) : on ne pouvait les avoir qu'en tirage. Ils ont maintenant un craft dans le Matter Recombinator. Les recettes leyline du Shaoguang coûtent 256 fois leurs EU, comme dans le Heliophase Leyline Crystallizer :

| Module | Machines demandées | Tier |
|---|---|---|
| Cosmic Reactor | 4 Stellar Confinement Fusion Reactors, 16 Compressed Nuclear Fusion Reactors, 16 Super Particle Colliders, 1 Transfinite Matter Module | UIV |
| Cosmic Origin Core | 4 Macro Atomic Resonant Fragment Strippers, 4 Taixu Turbid Arrays, 4 Cosmic Probe Surface Reception Units, 16 Atomic Energy Excitation Plants, 16 Advanced Rare Earth Centrifuges, 1 Eternal Matter Module | OpV |
| Quantum Distortion Matrix | 4 Quantum Field Transformers, 4 Neutronium Compressors, 16 Dimensionally Transcendent Mixers, 16 Trihelical Nano Forge Series, 16 PCB Factories, 1 Eternal Matter Module | OpV |
| Eternal Smelting Furnace | 4 Fuxi Bagua Heaven-forging Furnaces, 4 Stellar Ultimate Material Forge Factories, 16 Dimensionally Transcendent Plasma Forges, 16 Stellar Forges, 1 Matter Creation Module | MAX |
| Shaoguang Aggregation Core | 4 Draconic Collapse Cores, 1 Creative Aggregator, 1 Matter Creation Module | MAX |
| Singularity Inversion Core | 4 Causal Weaving Matrices, 16 Dimensional Frames, 32 Dimensional Matrices, 1 Chaos Matter Module | OpV |
| Weiyang Reconstruction Module | 4 Dimension Focus Infinity Crafting Arrays, 4 Titan's Crip Earthbores, 16 Quantum Syphon Matrices, 1 Matter Creation Module | MAX |

- Causal Weaving Matrix et Critical Processing Module (v5.0) : leurs crafts s'affichaient en EV et en UXV, mais leur Causal Essence n'existe qu'en OpV. Ils s'affichent maintenant en OpV, et le Causal Weaving demande un Chaos Matter Module au lieu d'un Transmutation Matter Module.
- Certificate of Not Being a Noob Anymore (v5.0) : il ne se fabrique plus. On le reçoit à la dernière quête de HK3, et la boutique en vend des copies ensuite. Le bonus qu'il donne au Biological Simulation Laboratory arrive donc à la fin du pack.
- Mass Production Module (v5.0) : 5 recettes du Matter Caster le demandaient alors qu'il est impossible à obtenir. Elles sont retirées de JEI et du guide.
- Guixu Kerr Singularity Engine (v5.0) : il ne tourne qu'avec le Penrose Containment Field, impossible à obtenir. Ses 7 recettes sont retirées, et ses objets sont cachés dans JEI.
- Millennium Stars (v5.0) : leurs meilleurs combustibles donnaient jusqu'à 10^60 EU/t. Au-dessus de 10^16, l'énergie monte maintenant moins vite : une Infinity Antimatter Rod donne 2,8 × 10^19 EU/t et une Strange Annihilation Rod 4 × 10^22 EU/t, comme un Heart Of The Universe. Leur prix baisse aussi beaucoup : le Millennium Joint demande 32 Chaotic Energy Cores au lieu de 8 Central Graviton Flow Regulators, et l'ensemble coûte à peu près autant qu'un Heart Of The Universe.
- Guixu Vision Core (v5.0) : il multipliait par 6 à 23 la sortie de tous ses modules sans rien coûter, et passait toutes les chances à 100 %. Ce bonus est retiré. À la place, ses recettes et celles de tous ses modules prennent deux fois moins de temps, pour les mêmes EU par recette.
- Draconic Collapse Core (v5.0) : son trou noir tue le joueur qui entre dedans. Avec une Infinity Armor, il le reprenait sans fin, même en créatif. Il le relâche maintenant s'il survit, et il ignore les joueurs en créatif et en spectateur.
- Lecteur de musique de SH-Better-UI (v5.0) : sa bibliothèque graphique n'est pas dans le pack, et l'ouvrir (Shift droit) fermait le jeu. Ses touches affichent maintenant un message.

- Heart Of The Universe et Advanced Chemical Plant (v5.0) : GTLAdditions les a abandonnés, ils ne se fabriquent plus. Shanhai les demandait encore pour le Godforged Stellar End Module, le Guixu Vision Core et le Matter Creation Module. Ces 3 recettes demandent maintenant leurs remplaçants, le nouveau Heart Of The Universe et l'Exotic Chemical Complex, en même quantité. Dans la boutique, 2 cellules et le pattern de construction suivent.

### Quêtes
- Abyssal Refinery (v5.0) : ce module n'avait pas de quête, il en a une dans le chapitre de Shanhai.
- Cores de Shanhai dans le livre principal (v5.0) : 26 quêtes optionnelles, une par core, au tier où il se fabrique. La Nebula Siphon, les Millennium Stars, le Star Harvester et les 4 Nexus Satellite Factories en ont une aussi. Elles donnent des Sparks et ne bloquent rien.
- Récompenses revues (v4.3). Les Infinity Cells de ressources ne sont plus données en récompense. Restent les cellules de confort (cobblestone, concrete, Programmed Circuits, outils fragiles, Industrial Platform) et celles qui se paient dans le Market.
- Quantités baissées (v4.3) : quêtes Restock, First steel, resonators LV et MV, Gravity Hatches, Parallel Hatches IV, Data Orbs et Sticks, nanoswarms, hatches UXV, covers LV, Auto Maintenance Hatches, et Creative Computation Hatch du départ.
- Gravity Hatches : 1 en EV avec la quête « Zero Gravity », juste avant le Quantum Eye, puis 2 en LuV, au lieu de 80 en EV (v4.3). Une machine posée à Y 313 ou plus haut dans l'Overworld, ou en orbite, est aussi en gravité zéro.
- Les tirages Lucky Draw de « Generating power » se débloquent chacun à leur tier, de LV à MAX (v4.3). Les 5 cases de 10 tirages demandent LV, HV, IV, ZPM et UHV.
- « Autocrafting kit » (Steam Age) donne 4 Extended Molecular Assemblers au lieu d'un Molecular Assembler Matrix complet (v4.3).
- L'Infinity Ring et le Neutronium Ring ne sont plus donnés en LuV et en ZPM : ils se fabriquent avec la Forge of the Antichrist (v4.3).
- La recette du Piggy Big Package est retirée : elle donnait les multiblocs de fin de jeu pour 1 Dogecoin, en LV (v4.3).
- Le Super AE Package est retiré, la recette et la quête qui le donnait : 1 Fluix Axe donnait 16 777 216 exemplaires de presque tout l'AE2, des Super Pattern Buffers et des Wireless Terminals (v4.3).
- Chapitre Shanhai nettoyé (v4.3) : 41 quêtes supprimées (impossibles à finir, sur des mods absents, fausses, vides, pages de dons et blagues privées), et une trentaine de textes faux ou dépassés corrigés. Les quêtes des 4 anciennes Universal Plants montrent maintenant les machines Plus.
- hk3 : les titres et les textes des quêtes utilisent maintenant les vrais noms des objets, donc JEI les trouve (environ 740 titres). 34 quêtes ont changé de chapitre : plus aucune ne demande un chapitre suivant (v4.3).
- Livre hk3 refait (v5.0) : 484 quêtes au lieu de 1 010, dans un groupe à part, « HK3 · After MAX ». Chaque voltage a le même écran : recherches et machines, nouveau matériau et casing, circuits et composants. Trois nouveaux chapitres : Start here, Reactors and fuels, The fifteen Wonders. Les étapes d'un même objet sont dans une seule quête. Aucun objet demandé, aucune récompense et aucune explication n'est perdu.
  - Carburants : une quête par réacteur au lieu de 15, avec les 15 carburants classés du moins fort au plus fort.
  - Recyclage : une quête « Recycling » par chapitre, qui explique chaque étape, et une quête « Fuel Rod Recycling » en HDV.
  - Les quêtes qui se validaient toutes seules avec un objet déjà fabriqué sont retirées. Leur conseil est dans la quête de l'objet.
  - Les textes ne donnent plus de durées, de listes d'ingrédients ni de codes internes : JEI montre les bons chiffres. Chaque pièce dit à quoi elle sert.
  - Le premier casing de chaque voltage en donne 16 de plus.
  - La quête du Soulium Polymerization Die Caster dit combien de casings il faut vraiment : 34 CIV, donc 272 HBV.
  - Les Wonders ne sont plus marquées facultatives : il les faut toutes pour finir. Une grande quête de fin se valide avec la « final review » de hk3.
- Stargate : les 4 quêtes de voyage donnent l'adresse à composer, au lieu de « %s » (v4.3).
- Processing Lines : fausses flèches et noms corrigés, et les quêtes de machines demandent un seul tier au lieu de tous (v4.3).
- Boutique : le kit du Molecular Assembler Matrix (UHV) est remplacé par un Assembler Matrix complet avec les cores Plus, pour 7 000 Sparks, une seule fois : 343 blocs, un cube de 7×7×7 (v4.3).
- Boutique : le Cosmic Clean Gravity Maintenance Hatch coûte aussi 2 UHV Robot Arms et 1 UHV Machine Hull (v4.3).
- Boutique Shanhai nettoyée (v5.0) : 1 133 articles au lieu de 1 205.
  - Ultimate Coil : il est retiré du pack. Il donnait 200 000 K dès LV pour 640 000 Sparks, et aucune recette n'en a besoin. Le meilleur coil est l'Eternity (96 000 K).
  - Adaptive Hatch Kit : il demande d'avoir fini la quête « Adaptive Grid Energy Hatch » (HV).
  - Fishery Building Materials : le kit ne donne plus de LuV Parallel Hatch (256 parallels) et demande d'avoir fini la quête « Ultimate Control Circuit » (HV), le tier de la machine.
  - World Fragments : chaque fragment demande la quête de la fusée qui mène à son monde (Space Elevator pour Barnard C). Le tirage de fragments demande la quête Space Elevator.
  - Space Gift Pack : il ne donne plus d'Universal Parallel Overlimiter, un parallel presque infini pour 1 000 000 Sparks. Il ne donne plus non plus de rocket fuel infini, et ses 426 Power Modules sont de niveau 1 (UV) au lieu de 7 (OpV), qui ouvraient toutes les recettes du Space Elevator.
  - Quête Colored Lenses du Market : la cell infinie de Spacetime Lens (UXV) et celle de Non-Linear Optical Lens (UV) sont retirées. Les 22 autres restent.
  - Vente : seule la page Spark Exchange rachète des objets. L'Omniform Nucleus se revendait 100 milliards de Sparks, l'Universe Circuit Reassembly Unit 10 milliards et l'Universe Simulation Unit 10 000 milliards.
  - Spark Exchange : First Light, circuits ULV et Navigation Prism ont deux ventes, une bien payée mais limitée par minute, et une sans limite mais moins chère. First Light 50 Sparks, 10 circuits ULV 400, Navigation Prism 1 000 (prix des autres lights et ventes sans limite : voir v5.2).
  - Cloud Computation Kit : il est remplacé par trois articles, qui demandent la quête « UHV Grid Energy Hatch ». Cloud Computation Kit (2 émetteurs, 4 récepteurs) et Cloud Research Data Kit (1 machine, 4 récepteurs) à 20 000 000 Sparks, Cloud Computation Monitor à 5 000 000. Avant, un lot de 80 pièces coûtait 100 000 Sparks dès LV.
  - Moon Fragment : il demande d'avoir fini la quête « Tier 1 rocket » (HV).
  - Free Power : 153 600 EU par achat, 1 fois toutes les 10 minutes, de quoi démarrer une première base. Avant, 5 millions d'EU toutes les 30 secondes, gratuitement et dès le Steam Age.
  - Nouveau : « Emergency Power », gratuit, pour relancer une base sans courant : un seul par heure, quel que soit le tier. Il y en a un pour MV, EV, LuV, UV, UEV et UXV, et chacun demande la quête du Grid Energy Hatch de son tier. Il donne 2 A de ce tier pendant 5 minutes.
  - La Steam Infinity Cell de la page ULV est retirée : elle se gagne dans le Market du livre de quêtes.
  - Retirés : les articles d'addons absents du pack, 3 tirages sans aucun lot, les têtes et sponsors, et les 27 « Tips ». Les conseils utiles sont dans la quête « Invincible Little Shop ».
  - Les articles gratuits et les Infinity Cells s'achètent seulement : on ne peut plus les revendre.
  - Le Primordial Critical Processing Module ne s'achète plus directement. Restent son craft UXV et l'Ultimate Primordial Module Draw.
  - Le tirage de covers est divisé en 7, un pour deux tiers. Chacun demande aussi 1 lingot du premier tier : steel, stainless steel, tungstensteel, naquadah alloy, neutronium, adamantium ou draconium. Depuis la v5.3, ces tirages donnent des Grid Energy Hatches.
  - 10 ME Super Pattern Buffers et 10 proxies coûtent 5 000 000 Sparks et 16 circuits UIV, au lieu de 3 000 Sparks, et demandent la quête « UEV Grid Energy Hatch ». Un proxy se transforme en buffer dans un Assembler, avec un UIV Electric Motor non consommé (1 tick, 1 EU/t), et non plus dans une table de craft.
  - Le tirage d'Overclock Hatches est divisé en 4 : LV à UV (50 000 Sparks et 1 lingot de steel), UHV et UEV (1 000 000 et neutronium), UIV et UXV (100 000 000 et adamantium), OpV et MAX (2 milliards et draconium). Avant, 400 000 Sparks pouvaient donner un hatch MAX.
  - Prix UXV : 500 000 000 Sparks les 100 circuits et 500 000 000 le Parts Kit (v5.3). C'était 5 et 20 millions avant la v5.0.
  - Nouvel article : 4 proxies Stellar Law pour 500 Sparks.
  - L'Advanced Primordial Module Draw coûte aussi 16 circuits UXV et demande la quête « OpV Grid Energy Hatch ».
  - Les Infinity Cells de la page UIV demandent 10 000 de chaque pièce, comme les autres tiers, au lieu de 1 000 000.
  - L'Infinity Catalyst et les circuits UV étaient vendus deux fois : il reste le moins cher (3 milliards les 10, et 1 500 000 les 100).
  - L'Io Fragment coûte 100 000 Sparks en MV comme en LV, au lieu de 3 000.
  - Les pages cachées « Cheat Items » et « dev » sont retirées. Un lien du shop normal y menait : on pouvait acheter un Matter Copier, qui copie n'importe quel objet, pour 1 Spark.
  - Les Stable Titanium Machine Casings ne se recyclent plus : le Large Fragment Collector Kit gratuit donnait 500 titanium en LV.
  - Les blocs du « Subspace Lane Hub » et leur quête sont retirés, car cette machine n'existe pas dans le pack.
- Les quêtes du chapitre Shanhai donnent des Sparks au lieu de pièces Shanhai (v5.0). Ils vont directement dans le wallet : 1 500 au début, 10 000 ensuite et jusqu'en UV, 120 000 en UHV et UEV, 12 millions d'UXV à MAX, et 1 milliard après MAX. La quête de chaque tier (ULV, LV, MV…) demande maintenant la première quête de ce tier dans le livre, et donne plus : 2 500 Sparks en ULV, 25 000 en HV, 500 000 en LuV, 2 millions en UV, 10 millions en UIV, 1 milliard en OpV et 5 milliards après MAX. Avant, ces pièces restaient bloquées tant que la page de leur tier n'était pas ouverte. Currency Codex, Primordial Series et Matter Module donnent toujours des pièces, car on les finit en MAX.
- La quête LV Machine Hull, à la fin du Steam Age, donne 1 exemplaire de chaque mold : 14 casting molds, 19 extruder molds et 1 Empty Mold (v5.0).
- Market (v5.0) : les Super Pattern Buffers se vendent en 3 lots de 6 buffers et 4 proxies, et 3 autres lots donnent 10 proxies. Chaque lot coûte 5 Gold Credits et s'achète une seule fois. Avant : 10 buffers contre 3 Gold Credits, sans limite.
- Component Assembly Line (v5.0) : sa quête (UV) donne 20 casings UHV au lieu de 20 casings MAX. C'est un jeu complet, et les casings MAX permettaient toutes les pièces jusqu'à MAX d'un coup. Les jeux suivants viennent des quêtes Grid Energy Hatch UEV, UIV, UXV, OpV et MAX, 20 casings chacune.
- La quête Electric Blast Furnace donne 8 Stellar Law Pattern Buffers au lieu de 3 proxies Super. La quête Wireless ME donne 4 proxies Super et 4 proxies Stellar Law (v5.0).
  - Les outils et armures Infinity demandent d'avoir fini la quête du Space Elevator (UV).
  - Le Quantum Data Access Hatch demande aussi 1 ZPM Machine Hull. Le lot de fragments HV ne contient plus de Barnard C.
  - Les lots ont un vrai nom (« HV Parts Kit »), et les dernières phrases en chinois sont traduites (GTL English 1.0.1).
- Le Cosmic Clean Gravity Maintenance Hatch a maintenant une recette, en UHV dans un Assembler : Gravity Hatch, Sterile Maintenance Hatch, UHV Machine Hull, 2 UHV Robot Arms et 2 UHV Field Generators. Avant, on pouvait seulement l'acheter. Sa quête en donne 1 au lieu de 16 et ne demande plus le Logical Compute Hatch (v4.3).
- Le Configurable Gravity Law Cleaning Maintenance Hatch ne se fabrique plus en MV : il garde seulement son craft normal, en UXV (v4.3).
- Récompenses retirées car elles servent d'ingrédient ou d'outil plus tard (v4.3) : Endless Cake (Nether Star), Ultimate Stew (Tier 4 rocket), Cosmic Meatballs (Tier 5 rocket) et armure Stellar complète (Door of Creation).
- hk3 Multiblock Pattern Library : une seule quête explique comment s'en servir, au lieu du même long texte 71 fois. Les patterns peuvent être repris à volonté, et le chapitre est facultatif (v4.3).
- La quête secrète Speedrunner ne donne plus de 64 Astral Arrays, car le jeu continue après avec hk3 (v4.3).
- Lucky Draw (v4.3) : cinq listes de lots au lieu d'une seule : Steam à MV, HV et EV, IV et LuV, ZPM à UHV, et UEV à MAX. Le Periodic Table, le Market et le tirage normal de la boutique utilisent la liste HV et EV. Le Super Parallel Hatch passe de 0,012 % à 0,001 %. Le tirage du Market à 648 Doge Coins est retiré. Celui de la boutique Shanhai (500 000 Sparks) est limité à 1 toutes les 15 minutes. Avant, on pouvait en acheter 10 millions en 2 minutes. Un nouveau « Grand Lucky Draw » donne les lots UEV à MAX pour 1 milliard de Sparks, avec la même limite.
- Récompenses de MV à MAX (v5.0) : 284 quêtes donnaient des coins ou rien, elles donnent maintenant quelque chose d'utile. La plupart donnent quelques exemplaires de plus de l'objet qu'on vient de crafter, les gros multiblocs donnent des Sparks. Les coins restent. Rien ne vient d'un tier plus haut que la quête. 161 quêtes donnent aussi des tirages de leur tier : 1 en général, 2 ou 3 pour les grosses étapes, 5 pour les plus grandes. La chance d'avoir des Super Pattern Buffers est divisée par 10 avant le ZPM et par 2 ensuite : le reste donne des Stellar Law Pattern Buffers.
- Processing Lines (v5.0) : les 53 objectifs finaux donnent une petite récompense, en général 8 de la matière obtenue. Il faut maintenant avoir l'objet, cocher la case ne suffit plus. Dès que tu as l'objet final, toute la ligne avant lui est validée pour toi.
- Tirage Worldline Shard (v5.0) : il demande la quête UHV Grid Energy Hatch. Oneness et Judgment sortent 10 fois moins souvent, et l'Universal Parallel Overlimiter n'y est plus. Il reste en vente seul.
- Quête LuV Grid Energy Hatch (v5.0) : elle demande seulement le hatch 2A, comme les autres tiers. Elle demandait aussi le 16A et le 64A.
- Deux quêtes Shanhai demandaient le même Weiyang Reconstruction Module. La deuxième demande maintenant le Cosmic Origin Core, qui n'avait pas de quête (v5.0).
- Quête « Every Element » (v5.0) : elle donne un Chemist's Certificate. Le Certificate of Not Being a Noob Anymore est réservé à la fin du pack.
- Worldline Etching Matrix (v5.0) : la Resonance ne servait à rien, elle est maintenant dans le craft de l'OpV Matter Module et n'est pas consommée : une seule suffit. Même chose pour l'Overlimit, dans le craft du Reality Anchor Module. Les trois quêtes de matrices sont placées avant le module qui les utilise.
- **Gravitational Wave Antenna** (v5.0) : elle triplait tout ce que les machines produisent, EU compris. Elle accélère maintenant les machines, de x1,1 à 100 blocs sans lentille à x1,5 à 150 blocs avec 16 lentilles. Les générateurs ne sont pas touchés. Une seule antenne marche par monde. Sa structure demande aussi 160 B de lave. L'Ultimate Terminal la prend dans le réseau ME lié ou dans l'inventaire, et la quête le dit maintenant.
- Quête IV Grid Energy Hatch (v5.0) : elle donne 3 hatches de plus au lieu de 63, comme en MV, HV et EV.
- Matter Modules (v5.0) : le livre et les tooltips disent que 16 modules identiques dans le parallel slot donnent x2, 32 x3, 48 x4 et 64 x5.
- Grid Energy Hatches (v5.0) : le livre dit maintenant que ce sont les wireless hatches du pack. On les pose sur le multibloc et elles prennent les EU dans la grid. Les Wireless Energy Hatches de GTMThings n'ont pas de recette.
- Chapitre Shanhai (v5.0) : la quête Polyethylene est retirée, mais ses recettes avec de la lave restent. Les raccourcis vers la boutique n'ont plus de texte, sauf le premier.
- Chapitre Shanhai (v4.3) : textes réécrits et courts pour l'accueil, la Godforge, les outils, les terminaux et les 6 quêtes de fin. Chaque titre de colonne et chaque raccourci de boutique dit maintenant à quoi il sert.
- Le Cosmic Artisan de Shanhai est retiré de la quête « Hundred Crafts » et de la boutique : il accélérait les machines jusqu'à ×1024, sans énergie, dès le début du jeu (v4.3).
- Début du jeu (v4.3) : textes corrigés pour le premier Fragment World Collector (circuit 1), les Vacuum Tubes (il faut du steel), les lingots chauds de Kanthal et de Silicon, le Fishing Ground et l'Ostrum. L'Universal Joint Factory vient après les quatre machines Plus. Une trentaine d'autres textes, du Steam Age à IV et dans « Generating power », ont été corrigés aussi.
- De LuV à MAX, Overvoltage et Periodic Table (v4.3) : une trentaine de textes corrigés (Data Bank, Space Elevator MKII, Proto Matter, rituel du Creative Chest...). La quête « H » demande maintenant le tritium au lieu de deux fois le deuterium. Unknown Liquid, Cycloparaphenylene et Photoresist demandent un vrai seau au lieu d'un clic. Les deux quêtes « Thank you for playing », avec un lien de dons, sont retirées. La quête Shanhai « Worldline Board » ne propose plus une récompense aléatoire vide.
- L'Infinity Bucket n'est plus donné en LV : il a son propre craft (v4.3).
- Shanhai : les quêtes de worldline boards ZPM à UEV, Pinnacle et Ascension Matter Module ne tirent plus rien au-dessus de leur tier (v5.0). Avant, elles pouvaient donner des objets de MAX. Les boards UXV et OpV s'arrêtent à UXV.
- Market : 512 Dimensionally Transcendent Steam Boilers pour la Steam (v4.3). Avant, c'était 128 partout.
- Collections Shanhai : 8 Worldline Eternal Judgment Boards au lieu de 320, et 1 Universal Parallel Overlimiter au lieu de 16 (v4.3).
- Shanhai : les tirages des quêtes qui se valident d'un clic depuis le début donnent des boards et un module ULV seulement (v5.0). Les Matter Modules LV et MV donnent le module d'avant, et le module MV à 16 Copper Credits demande la quête MV Grid Energy Hatch. Ces quêtes ne donnent plus de Heart of the Smogus, de Unity Shards, de Halo ni de worldline fragments.
- « Starter platinum metals » demande d'avoir fabriqué les 6 métaux du platine et en donne 32 de chaque (v4.3).
- Quiz de maintenance en HV (v4.2) : 32 Cleaning Maintenance Hatches pour 4 bonnes réponses et 16 sinon. Avant, il donnait 128 Adaptive Maintenance Hatches (MAX).
- Succès secrets (v4.2) : « How did that happen? » donne 100 Totems of Undying et « Steam » donne 1 ME Super Pattern Buffer, au lieu de tout le Lucky Draw. « Still on the little reactor? » (64 Astral Arrays) est retiré.
- Les deux chapitres de GTL qui expliquent les processing lines sont de retour (v4.2) : « Raw Material Extraction » et « Material Processing » (platinum, monazite, naquadah...). Enhanced les avait enlevés de son quest book. Ils sont facultatifs et ne donnent pas de récompenses.
- Les Prismatic Wings sont aussi données dans « First run », le départ de ceux qui jouent pour la première fois (v4.2). Avant, seule la quête « Back for more » les donnait.
- La quête cachée « The Long Pilgrimage » ne donne plus de Compressed Astral Array (v4.2) : il suffisait de marcher 1 km.
- « Setting Sail » donnait un module Primordial au hasard et une grosse avance dès le départ. Maintenant : 16 Ancient Gold Coins au lieu de 648, 64 First Light au lieu de 512, et plus de module ni de monnaies avancées au hasard. Le reste est inchangé.
- Fusées T2 à T7 (v5.2) : chacune se faisait avec la fusée d'avant, seule dans une table de craft. Elles ont maintenant la recette de la T1, dans un Assembler, avec les pièces de leur tier : EV pour T2, T3 et T4, IV pour T5, LuV pour T6 et ZPM pour T7.
- Wireless Energy Receivers (v5.2) : les Wireless Chargers les rendent presque inutiles. Les quêtes et les tirages du début donnent des Field Generators du même tier à la place. La quête LV garde les 4 receivers que demande le LV Wireless Charger.
- Steam Age (v5.2) : Enough coprocessors, Autocrafting kit, ME Building Tools et Wireless ME demandent seulement First ME network. Une petite quête explique les deux façons de recharger un terminal sans fil.
- HV End Crystal Resonator (v5.2) : la quête se coche. Elle donne 1 resonator et 1 End Crystal au lieu de 16 End Crystals.
- Temps de jeu (v5.2) : la commande `/playtime` compte à part le temps joué et le temps AFK. On est AFK après 5 minutes sans cliquer, tourner la tête ni changer d'écran, et ces 5 minutes comptent aussi. Le temps AFK d'avant la v5.2 n'est pas connu. Réglage : `AFK_MINUTES` dans `kubejs/server_scripts/zz_ultimate_playtime.js`.
- Infinity Cells d'Oak Logs et de Distilled Water (v5.2) : supprimées de la boutique. Elles étaient seulement cachées : les op du serveur les voyaient encore, et le réglage des cells pouvait les remettre. La quête du Market « Infinite Distilled Water Cell » est retirée aussi, et le Greenhouse Cell Kit est caché.
- Lucky Draws (v5.2) : les quêtes EV ont leur propre tirage, avec des Grid Energy Hatches EV de 16 A et 64 A au lieu de HV. Les pages IV, LuV, ZPM, UV et UHV ont aussi chacune le leur, avec des hatches 16 A et 64 A de leur tier au lieu de lasers, et 1 % de chances d'avoir un laser 4 096 A. La première quête de la page EV reste en HV, et celle de la page IV donne de l'EV. En UHV, les quêtes placées avant le Grid Energy Hatch donnent de l'UV.
- Raw Material Extraction (v5.2) : les quêtes Miner, Digital Miner, Large Miner et Pump sont retirées, car ces machines vident un terrain qui n'existe pas en skyblock. Les Void Miners et les Fluid Drilling Rigs restent.
- Spark Exchange (v5.2) : les lights valent plus cher en montant de tier, et ont tous une limite par minute. Navigation Prism (IV) : 1 000 Sparks, 100 par minute. Light-Chasing Voyage (ZPM) : 10 000, 50 par minute. Will of Sparks (UEV) : 200 000, 10 par minute. Child of the Blue Star (UXV) : 10 millions, 70 par minute. Avant, les trois derniers se vendaient 1 000, 10 000 et 25 000 sans limite. Les ventes sans limite existent toujours, mais 1 000 fois moins chères que le prix normal, au lieu de 10 fois.
- Le kit de construction du Singularity Data Hub demande la quête UV Grid Energy Hatch (v5.2) : recyclé, il donnait plus de 500 UV Machine Hulls dès LV.
- Surface-mount parts, en HV (v5.2) : le texte conseillait la bauxite pour le gallium, alors qu'elle vient de la Lune. Il conseille maintenant la Raw Sphalerite de l'Ancient World Fragment.
- Boutique, General Goods (v5.3) : 103 articles devenus trop chers depuis la v5.2 coûtent 2 ou 4 fois moins, surtout de LuV à UHV et en OpV. Ce sont ceux qui demandaient plus d'une minute et demie de ventes au maximum de leur tier. Les gros lots LV (Petrochemical, Wood, Slaughter, Fishery) sont divisés par 10 ou par 100. Les autres prix ne changent pas.
- Boutique, covers (v5.3) : elle ne vend plus de Wireless Energy Receivers, et « Pick-Your-Own Cover » est retiré. Les covers se fabriquent toujours. Les 7 tirages de covers donnent maintenant des Grid Energy Hatches : 4 A et 16 A pour LV et MV, 16 A et 64 A ensuite. Chacun demande la quête Grid Energy Hatch de son tier le plus haut. Trois coûtent plus cher : 500 000 Sparks (UHV et UEV), 20 millions (UIV et UXV), 500 millions (OpV et MAX).
- Boutique, fin de partie (v5.3) : « Thread Items » donnait des Astral Arrays dès l'UXV. Il demande maintenant la quête Astral Array Fabricator (MAX), et « Pick-Your-Own Thread Item » celle du Compressed Astral Array. « Pick-Your-Own Matter Module » demande la quête qui réunit les 16 Matter Modules, et « Pick-Your-Own Endgame Item » celle du Big Freeze - Genesis. Leurs prix étaient impossibles à payer : ils passent à 1 000 milliards de Sparks (Matter Module), 5 000 milliards (Endgame Item) et 10 000 milliards (Thread Item). Le Worldline Beacon n'est plus dans Thread Items, et la quête Shanhai OpV donne un tirage de Worldline Shards à la place. « Pick-Your-Own Hatches » est caché : il coûtait 922 trilliards de Sparks.
- Boutique, Advanced Items (v5.3) : l'Ultimate World Fragment High-Speed Collection Module demande la quête Space Elevator (UV), et l'Omniform Nucleus la quête MAX Grid Energy Hatch. Avant, on pouvait les acheter à n'importe quel tier.
- Boutique, page MAX+ (v5.3) : l'Infinity Upgrade et les Creative ME Cells sont retirés. La quête Shanhai qui demandait ces deux cells est retirée aussi, car rien d'autre n'en donne.
- Boutique, Transfinite Computation Array (v5.3) : le kit et son pattern sont retirés. Enhancedcore a désactivé cette machine : son contrôleur est caché dans JEI, n'a plus de recette et ne se pose pas.
- Boutique, rockets (v5.3) : les 4 rockets d'Ad Astra sont retirées. Elles ne servaient à rien ici, et leurs pièces ne se fabriquent pas. Les vraies rockets du pack se font dans un Assembler.
- Recherches dans JEI (v5.4) : l'onglet Scanner ou Research Station manquait pour les Grid Energy Hatches LuV, ZPM et UV, les Grid Dynamo Hatches ZPM et UV, et les 5 Fusion Reactors. JEI lisait encore les anciens objets. Il montre maintenant quoi scanner pour les 344 recherches.
- Pattern Buffers (v5.4) : le slot catalyseur refusait un objet non consommé qui avait déjà été chargé, comme l'HV Item Magnet de la recette Rare Earth Chlorides. Il l'accepte maintenant, vide ou chargé, comme un Input Bus.
- Recettes jumelles (v5.5) : quand plusieurs recettes demandent les mêmes objets, une machine n'en garde qu'une, et les autres ne tournaient jamais. L'Imitation Core Crystallization Chamber et la Precision Detector Calibration Bench de HK3GTL étaient ainsi impossibles à fabriquer. Un numéro de circuit les départage maintenant : 1 pour la Concentrated Honkai Fuel Refinery, 2 et 3 pour elles. Même chose pour les Grid Laser Source et Target Hatches OpV 2 147 483 647A (1) et MAX 67 108 864A (2), les deux Pattern Generators (1 et 2) et les Dimensionally Transcendent et Molecular Casings Shanhai (1 et 2). Deux recettes Shanhai cachées par une autre sont retirées : le Platinum Group Sludge en Platinum Slag seul, et 16 Essence avec un module. Un pattern déjà encodé pour l'une de ces recettes est à refaire avec son circuit.
- Icônes (v5.5) : les 10 Fusion Control Components s'affichaient comme une améthyste ou un éclat d'écho. Ils ont leur propre image, à la couleur de leur tier.
- Boutique, Machine Patterns (v5.5) : 16 patterns demandaient les blocs des anciennes structures. Ils demandent maintenant ceux des vraies structures. Un pattern déjà acheté ne change pas : en reprendre un.
- Boutique (v5.5) : les 32 Configurable Gravity Law Cleaning Maintenance Hatches sont vendues vides, pour 50 millions de Sparks, après la quête UIV Grid Energy Hatch. Avant, chacune contenait un Suprachronal Mainframe Complex et on en gagnait à chaque achat. Le kit Fishery Building Materials contient maintenant tous les blocs de la machine.
- Serveur (v5.5) : les Tag Filter ME Stock Bus et Hatch relisaient les tags de tout le réseau ME à chaque mise à jour. Le filtre est maintenant gardé en mémoire jusqu'à ce que son texte change. Sur une grande base, le serveur crée beaucoup moins de mémoire à nettoyer. Les multiblocks incomplets ne sont plus revérifiés chaque seconde : l'attente passe de 10 à 60 secondes tant qu'aucun bloc ne change autour, et la machine se forme tout de suite dès qu'un bloc est posé. Le réseau ME n'est plus relu en entier à chaque changement : environ 3 ms de moins par tick dans une très grosse base.
- Machines (v5.5) : Da Ming Technology se construit enfin. Sa structure demandait 166 Active Neutron Machine Casings, un bloc que rien ne fabrique : ce sont maintenant des High Power Casings. Le Metastable Black Hole Containment Field n'avait aucune recette : son craft et sa quête sont retirés. Le Cosmic Fragment, qui fabriquait sans fin une cellule remplie d'Infinity Cells de minerais, n'est plus une récompense. Ces deux derniers points suivent l'interrupteur de kubejs/config/infinity_cells.json.
- Boutique, prix (v5.5) : environ 85 produits revus. Les lots qui coûtaient des centaines de fois plus que leur craft baissent, les fragments de monde sont rangés au tier de leur fusée, et chaque tier a ses circuits et ses Voltage Coils. Le Fishery Output ne donne plus que 10 Zero Point Module Fragments : il remplaçait tous les générateurs dès le LuV. 13 produits inutiles ou en double sont retirés.
- Boutique, progression (v5.5) : les tirages d'Overclock Hatches, le choix et le tirage de modules Primordial, la Dimension Focus Infinity Crafting Array, l'Astral Convergence Nexus et le Spectral Analysis Hatch demandent la quête de leur tier. La Primordial Deep Space Extraction Core demande la quête OpV, comme son craft, et n'est plus dans le tirage Intermediate.
- Boutique, nouveautés (v5.5) : Eternal Noon, Eternal Midnight et Clear Sky. Un clic droit bloque le soleil à midi, la lune à minuit ou la pluie, pour tout le monde sur le serveur. Un autre clic droit remet le ciel normal.
- Crafts (v5.5) : le Tiny Spacetime Fluid Pipe, l'Advanced Pattern Box, le Pattern Buffer Toolkit, la Stellar Requestable Tag Stock Input Assembly et le Primordial Universe Simulation Core ne s'obtenaient qu'en boutique. Ils ont maintenant un craft.
- Énergie (v5.5) : l'Extreme Reactor donne 81 920 A de MAX au lieu de 232 831, soit 5 Advanced Hyper Reactors à pleine puissance au lieu de 14. Il reste très économe en carburant.
- HK3GTL (v5.5) : une mission de minage rapporte une Ship Engineering Archive 1 fois sur 20 au lieu de 1 fois sur 100. Les premiers WFV Machine Casings demandent 2 IWV Machine Casings au lieu de 4 : la World Maintenance Trial Platform en prend plus de 5 millions. Une mission ne tire qu'une fois, quels que soient les parallèles. Deux pages de plus dans Start here : le Gaze of the Cocoon et les deux réunions (/hk3review).
- Aetherophasic Engine (v5.5) : le Stable Aetherophase sert enfin. Dans la Dimensionally Transcendent Plasma Forge, il donne du Magnetohydrodynamically Constrained Star Matter avec 4 fois moins d'Eternity Nanoswarms. Le craft de la machine ne demande plus des millions de modules de la Forge of the Antichrist.
- Machines (v5.5) : l'ASTERIA donne 16 fois plus de minerais quand elle fore des astéroïdes, et travaille sur 4 fois plus de lots à la fois (baseMultiplier dans config/gt_shanhai/gt_shanhai-common.toml). Le Neutron Activator n'explose plus au-dessus de 1,2 GeV : il perd son énergie.
- Affichage (v5.5) : sur les pages de recettes, les longues notes restent sur une ligne, en lettres un peu plus petites, au lieu de s'écrire sous le module et le tier. Seules les plus longues passent à la ligne. La page Disassembly est cachée. Quitter le jeu avec la boutique ouverte ne fait plus de crash.
- Livre de quêtes (v5.5) : les quêtes de fusion expliquent ce qui change ici (tiers, EU de démarrage, parallèles). Deux quêtes facultatives en plus : ASTERIA et Aetherophasic Engine.
- JEI (v5.5) : quand on monte le tier sur la page d'une recette, la chance de chaque produit monte aussi, comme dans la machine. Au-dessus de 100 %, le surplus est une chance d'avoir un produit de plus. Les Infinity Cells et les Super Disk Arrays déjà remplis ne sont plus dans la recherche : ils marchent toujours, et reviennent avec l'option enabled de kubejs/config/infinity_cells.json. Les machines Shanhai sans craft sont cachées. L'Absolute Quantum Perfect Purification Unit, qui ne pouvait pas démarrer, n'a plus de craft.
- Traductions (v5.5) : la progression du terminal de HK3GTL dans le chat est entièrement en anglais, ainsi qu'une quarantaine de messages du téléphone, des grosses commandes AE et du terminal.
- Livre de quêtes (v5.5) : environ 400 quêtes corrigées, dont 330 de HK3GTL : noms d'objets, de fluides ou de machines introuvables dans JEI, numéros de circuit absents, et étapes obligatoires que rien n'annonçait (la First Review, le lot en circuit 1 dans l'Ultimate Honkai Reactor avant W08, l'Hyperion avant W15, les conditions de la fin). L'Hyperion, obligatoire pour finir HK3, a sa propre quête avant W15. 14 quêtes HK3 se validaient toutes seules : elles attendent maintenant que l'équipe ait vraiment fait le lot demandé. Quatre quêtes sur le pétrole au sol et les structures des planètes, qui n'existent pas ici, sont retirées. Les machines HK3 énormes annoncent le nombre de leurs casings, 13 quêtes obligatoires ne sont plus marquées facultatives, et le Soulium Casting Mold, qui ne sert à rien ici, ne bloque plus la suite. Le terminal de recherche donne aux recherches le même nom que le livre. 7 quêtes Shanhai changent de place. Cinq parce que leur objet se fabrique plus tard : Configurable Gravity Law Cleaning Maintenance Hatch (UXV), The Big Rip et Bridge and Gate (OpV), le platine simplifié (UV), Worldline Beacon (MAX). Et deux modules qui ne se vendent plus. La quête « Buses and hatches » demande bien les 4 objets.
- Recettes perdues (v5.5) : une machine perdait aussi une recette quand ses ingrédients sont le début de ceux d'une autre, et l'ordre change à chaque lancement : certaines ne marchaient qu'un jour sur deux. Corrigé pour l'Actinium et le Radium, le MAX Conveyor, les pièces HBV, le 8x Honkai Fuel Rod, le Bio Chaff, les Stem Cells, les Worldline Boards par 16 et une vingtaine d'autres, avec un numéro de circuit visible dans JEI. Les 8 pièces MAX de la Suprachronal Assembly Line demandent le circuit 1 : la machine pouvait faire une pièce MAX à la place d'une grosse recette HK3. Les patterns ME de toutes ces recettes sont à refaire.
- Space Elevator (v5.5) : certains jours, les drones MK3 et MK6 ne minaient plus sans Cryo Fuel. Les modules n'ont besoin d'aucun carburant, et les copies de recettes qui en demandaient encore n'en demandent plus.
- Recettes d'orage (v5.5) : cinq recettes du Lightning Processor ne tournent que sous l'orage et donnent 4 fois plus (circuit 24, ZPM au moins) : Naquadah-Contained Rare Earth Fluoride, Thaumium, Reinforced Deepslate, Echo Bones et Nether Stars. La Time-Phase Solidification Weather Anchor sert enfin à quelque chose : elle garde l'orage.
- Mods ajoutés (v5.5) : Spark 1.10.53 (GPLv3) et Observable 4.4.2 (MPL), pour trouver ce qui ralentit une base. Commandes : /spark profiler et /observable run 30. Observable envoyait chaque mesure sur son site : c'est coupé (config/observable.json), le résultat s'affiche en jeu. Spark n'envoie son rapport que si vous le demandez.
- Boutique, monnaies (v5.5) : chaque pièce a une limite de vente toutes les 3 minutes, et un Dogecoin ne s'achète plus 1 Spark. Les Voltage Coils LuV à UIV se vendent par 100.
- Boutique, derniers réglages (v5.5) : le Grand Lucky Draw coûte 20 millions au lieu de 1 milliard, et le Regular Lucky Draw 100 000 au lieu de 500 000. Les 100 circuits OpV coûtent 900 millions, entre l'UXV et le MAX : ils étaient moins chers que l'UXV. Le Pick-Your-Own Endgame Item ne propose plus « rien du tout », la Nebula Reaper demande la quête UIV Grid Energy Hatch. Retirés : Flint and Steel, et Nature's Ruin avec World Breaker, déjà dans le kit Infinity Tools.
- Cadeaux de vie (v5.5) : 1 000 cœurs donnaient 5 Super Parallel Hatches et 10 000 cœurs 64 Astral Arrays. Ils donnent 64 Gold Credits et 64 Ancient Gold Coins.
- Traductions (v5.5) : environ 1 160 messages du téléphone de HK3GTL en plus, et le guide d'Applied Energistics 2 est en anglais (textes d'origine du mod AE2).
- Livre de quêtes (v5.5) : une quête présente les trois objets du ciel, une autre donne la vraie vitesse de Da Ming Technology, et 9 quêtes facultatives montrent des machines utiles que rien n'annonçait, comme le Dimensionally Transcendent Steam Oven ou la Stellar Cloud Pattern Library. 45 quêtes HK3 obligatoires n'étaient pas marquées comme telles. Seventy-Two Changes est une machine pour rire : sa quête le dit.
- Livre de quêtes (v5.5) : les tirages de Generating power sont ceux de leur tier, l'Elite Scanner demande vraiment le scanner et donne 16 Data Sticks, et trois récompenses déjà gratuites en boutique sont remplacées. Cinq quêtes HBV s'ouvrent après Beyond MAX, la Precision Detector Calibration Bench et l'Imitation Core Crystallization Chamber sont demandées par leur recherche. Les quêtes FCS, Performance et Soulium Casting Mold, inutiles, sont retirées. Les quêtes des Hyper Reactors disent quelle hatch suffit pour sortir toute leur énergie.
- Livre de quêtes (v5.5) : 9 quêtes facultatives en plus : Arcanic Armillary, Subatomic Transmutation Core, Weather Controller, Advanced Multi Smelter, Precision Assembler, Suprachronal Assembly Line Module, Multiblock Simulation Machine, et deux pour les grandes turbines et les Mega Turbines. La petite Supercritical Steam Turbine rejoint la quête de la Supercritical Mega Steam Turbine.
- Chaos Computation Controller (v5.5) : cette machine géante calculait sans rien produire. Tant qu'une tourne, les Causality Reconstruction Terminals de la même dimension réussissent 2 fois sur 1 000 au lieu de 1. L'écran du Terminal affiche sa chance, et une quête facultative l'explique (UXV).
- Star Harvester (v5.5) : sa quête explique maintenant sa recherche (points, stades, structure).
- JEI, Miners (v5.5) : le Steam Miner et les Digital Miners sont cachés. Ils cassent des minerais posés dans le monde, et une île n'en a pas. Les Void Miners et les World Fragments donnent leurs minerais. Les autres Miners restent : ils servent au craft des Void Miners.
- Stellar Vortex Space Station (v5.6) : elle donnait 10 000 threads à toutes les machines reliées dès l'OpV, et les threads multiplient les parallèles. Sa quête passe en MAX, après l'Ω-Spheres Divergence Engine. Son craft demande un Ω-Spheres Divergence Engine, 16 Astral Arrays et des milliers de pièces MAX. Une station déjà construite marche toujours.
- Machines à threads (v5.6) : les 4 machines IV (Magnetic Confinement Plasma Machine Tool, Hadron Flow Catalytic Refinery Tower, Quantum Field Mass Spectrometry Dissociation Array, Superconducting Magnetic Confinement Fusion Assembler) profitent enfin de la Configurable Auto Maintenance Hatch : leurs recettes sont plus courtes et coûtent moins d'EU.
- Version (v5.6) : le chat affiche la version du pack à la connexion, et prévient si le serveur en a une autre. Elle est dans kubejs/config/pack_version.json. Les autres messages de connexion de Shanhai (nombre de recettes, versions, conseil d'installer JEI Optimize) ne s'affichent plus.
- Noms (v5.6) : l'Ω-Spheres Divergence Engine avait quatre noms dans les textes, il n'en a plus qu'un. Sa quête explique ce qu'il fait.
- Livre de quêtes (v5.6) : l'Eternal GregTech Workshop explique ses 31 améliorations, et le Star Harvester dit où lancer celle de sa structure.
- Wireless Chargers (v5.6) : un chargeur payait 1 A pour chacun de ses 121 chunks, même vides, soit 3 872 EU/t en LV et 15 488 EU/t en MV. Il paie maintenant 4 A en tout (128 et 512 EU/t), plus l'énergie qu'il livre vraiment.
- Shanhai (v5.6) : son chapitre commence par une quête « Shanhai in short », qui dit ce qui est utile et ce qu'on peut ignorer. 91 quêtes qui montraient juste un objet disent maintenant à quoi il sert.
- Dyson Sphere (v5.6) : chaque lancement ajoute 128 A de MAX au lieu de 2, donc 1 280 000 A au maximum au lieu de 20 000. Même pleine, elle donnait 4 fois moins que l'Extreme Reactor du même tier. Le calcul demandé et l'usure ne changent pas. Elle a sa quête dans le chapitre énergie.
- Livre de quêtes (v5.6) : dans le chapitre énergie, les quêtes des grandes turbines et des Mega Turbines sont plus petites, et rangées avec HV et IV.
- Connexion (v5.6) : de temps en temps, après un démarrage, plus personne ne pouvait entrer dans le monde ou sur le serveur (« Invalid player data »), jusqu'au redémarrage suivant. Plusieurs mods écrivaient en même temps dans une liste d'Architectury. Ils passent maintenant un par un.
- Eternal GregTech Workshop (v5.7) : les améliorations s'achètent toutes seules, dans l'ordre, dès qu'il y a assez de Graviton Shards. Il reste un seul choix : la branche Parallel, Power ou Speed. En changer est gratuit. Tout est dessiné dans un onglet à part, « Upgrades », entre l'écran principal et les réglages : on y clique une branche, et l'achat automatique s'y coupe. Les effets et les prix n'ont pas changé.
- Universal Circuits (v5.7) : un tag les réunit tous les 15, gtceu:universal_circuits, pour les filtres par tag. Chacun garde aussi le tag des circuits de son tier, par exemple gtceu:circuits/lv.
- Animations (v5.7) : dans un vieux monde, les grosses machines tournaient par saccades, jusqu'à 5 images par seconde après 650 heures. Leur temps perdait en précision avec l'âge du monde. Corrigé pour l'Eternal GregTech Workshop, l'Omega Engine, l'Eye of Harmony, l'Annihilate Generator, la Spacetime Wave Matrix, la Stellar Forge et les Quantum Chests.
- Textures (v5.7) : autour de l'Eternal GregTech Workshop, 13 planètes s'affichaient en cubes roses et noirs, et les étoiles de la Spacetime Wave Matrix aussi. GTLAdditions avait déplacé leurs modèles : ils sont rebranchés dans kubejs/assets/gtladditions/models/obj.
- Shop (v5.7) : le kit du Primordial Omega Engine à 6 400 Sparks contient aussi le contrôleur, et son nom le dit maintenant. Il s'appelait « Primitive Omega Engine Building Material Array ».
- Multiblocks (v5.7) : l'infobulle d'un contrôleur dit à quelle couche il se place, en partant du bas. Les hauteurs sont calculées une fois pour le pack, dans kubejs/config/controller_heights.json : à refaire si un mod change une structure.
- ASTERIA (v5.7) : sur la page de recherche, chaque case affichait le coût de la recherche sélectionnée. Elle affiche maintenant le sien.
- Mods (v5.7) : GTLCore 1.2.3.4-fix1 et fix2, et GTLAdditions 3.6.12, ne sont pas installés. GTL-Enhancedcore 6.9.5, Shanhai 5.0.0 et hk3gtl 1.4.10 s'accrochent à du code que ces versions ont changé. La perte de contenu des cellules infinies, corrigée par fix2, l'est déjà ici par GTL-Enhancedcore.
- Eternal GregTech Workshop (v5.8) : le Module level ne monte plus à 64 avec un bouton gratuit, qui donnait EU ×0,04 et temps ×0,001. Il se gagne : 1 au départ, puis 1 par niveau de jalon, 25 au maximum. Chaque niveau garde son effet, EU ×0,95 et temps ×0,90, donc EU ×0,28 et temps ×0,07 au maximum. Le Host level ne fait qu'afficher plus d'anneaux : il s'appelle « Rings shown » et s'arrête à 8.
- Circuits avec un Matter Module (v5.8) : un circuit donnait de 16 à 96 Universal Circuits du tier en dessous. Il en donne 4, et 8 pour les circuits UEV à MAX. Un circuit se fabrique avec 2 circuits du tier en dessous, et en rend 2 au démontage. Tout en bas, MV vers LV en donne 2 et LV vers ULV 1 : les circuits LV et MV se fabriquent avec n'importe quel circuit du tier en dessous, et davantage aurait fait une boucle sans fin.
- Worldline Boards (v5.8) : avec l'Universe Circuit Reassembly Unit, une recette donne 8 boards au lieu de 16. Le Packer change chaque board en Universal Circuit : 4 circuits en redonnaient 16, ils en redonnent 8.
- Spark Exchange (v5.8) : la vente sans limite prend des Vacuum Tubes au lieu des ULV Universal Circuits, au même prix. Avec un Matter Module, un circuit de haut tier se changeait en milliards de circuits ULV, et les revendre donnait des Sparks sans fin. La vente limitée par minute ne change pas.
- Circuits de Shanhai (v5.8) : un tag réunit les 15 Worldline Boards, de ULV à MAX, gtceu:shanhai_circuits. Un filtre par tag peut ainsi les envoyer au Packer, qui en fait des Universal Circuits de leur tier. Le Worldline Eternal Judgment Board n'est plus compté comme un circuit : aucune recette ne s'en servait comme tel, et un filtre sur tous les circuits le coinçait dans le Packer.
- Livre de quêtes (v5.8) : la quête du Cosmic Clean Gravity Maintenance Hatch est rangée en UHV dans le chapitre Shanhai, au tier de son craft. Celle du Primordial Divergence Generator, en HV, remonte avec les autres : elle était sous les questions cachées du Hatch Quiz.
- Peaceful (v5.9) : un nouveau monde démarre en Peaceful. La difficulté se change toujours à la création du monde ou dans les options. Un monde déjà créé garde la sienne. Sur un serveur, elle se règle dans server.properties, ligne difficulty=peaceful.
- Slime Ball (v5.9) : une Sticky Resin et une Clay Ball en donnent une dans un Mixer LV. Sans slimes, elle arrivait beaucoup trop tard pour le ME Packing Tape et le Pattern Tape.
- Alloy Blast Smelter et Mega Alloy Blast Smelter (v5.9) : nouvelle structure pour les deux, un creuset rond, petit et grand. Recettes, vitesse et parallèles ne changent pas. Les hatches et les bus se posent à la place des High Temperature Smelting Casings ou des Tungstensteel Firebox Casings. Un Alloy Blast Smelter déjà construit est à refaire.
- Shanhai Wallet (v5.1) : la quête « Off we go », au tout début, en donne un. S'il est perdu, il se refait avec 4 planches et 1 lingot de cuivre.
- Quêtes LV (v5.1) : Ender Pearl n'attend plus la quête du LV Lightning Processor, et Annealed Copper n'attend plus celle de l'Arc Furnace. Le texte d'Annealed Copper dit qu'il y a d'autres méthodes dans JEI.
- Le ME Hatch Disk Array, gratuit dans la Free Zone du shop, contient aussi une Infinity Cell de ME Output Hatch (v5.1). On peut le prendre 2 fois au lieu d'une, pour ceux qui ont déjà l'ancien.
- Lucky Draws jusqu'en LuV (v5.1) : les Extended Pattern Providers et Extended Interfaces, déjà gratuits à l'infini dans la Free Zone du shop, sont remplacés par des Extended Molecular Assemblers, et par 8 circuits LV universels dans les tirages du début.
- La quête qui vend le Matter Deduction Module contre 16 Copper Credits passe de la colonne ULV à la colonne MV (v5.1). Elle demandait déjà la quête « MV Grid Energy Hatch » : seule sa place change. La quête du bronze, qui utilise ce module, la suit.
- Les quêtes, les tooltips et le guide suivent tous ces changements.

### Nouvel outil : Basic Matter Manipulator (v5.0)
- C'est une version plus faible du Matter Manipulator de GTLCore, fabriquée en MV dans un Assembler. Elle construit, enlève et copie avec les blocs de votre réseau ME.
- Limites : 4 096 blocs par tâche, 64 blocs par seconde, 1 000 000 EU de batterie, et ni Move ni Replace.
- La version complète ne change pas : 65 536 blocs par tâche, 1 024 par seconde, tous les modes, avec des pièces ZPM. Chaque outil a sa quête, en MV et en ZPM.

### Affichage
- Modules Primordial (v5.0) : l'écran donne le vrai parallel au lieu de « Infinite » au-dessus de 2 147 483 647. « Infinite » reste pour le parallel et les threads sans limite.
- Mounts des modules (v5.0) : une quête du chapitre Shanhai, les tooltips et l'écran disent ce que fait chaque objet. « No heat » devient « Not needed » : ce module n'a pas besoin de chaleur.
- Les notes sous certaines recettes Shanhai étaient encore en chinois, elles sont traduites (v4.2).
- Les coordonnées du bloc regardé ne sont plus affichées en haut de l'écran (v4.2). Pour les remettre : Jade, Plugin Settings, Coordinates.
- Les infobulles trop larges restent dans l'écran (v4.1) : avant, elles pouvaient sortir à gauche.
- Un bouton en bas à gauche des pages de recettes coupe ou remet le fond animé. Il est allumé par défaut et le choix est gardé.
- Pages de recettes de Shanhai (v5.9) : un deuxième bouton, juste en dessous, leur donne le même affichage gris que les autres machines, ou leur rend leur style. Le style Shanhai reste affiché par défaut et le choix est gardé. En gris, les recettes de Stellar Power Generation gardent la quantité, le CWU, le total et ce qu'elles demandent.
- La page « Unmanned World Bubble Mining Dispatch Console » est maintenant à la fin de JEI : placée en premier, elle figeait le jeu quelques instants.
- Haut gauche de l'écran (v5.0) : trois affichages se superposaient. Il ne reste que le panneau d'infos de Shanhai, qui montre déjà les FPS et les coordonnées. F6 permet de le régler. L'affichage technique de RenderPulse s'allumait avec F8, comme le panneau Shanhai : ses touches F6 et F8 sont retirées.
- Textures manquantes ajoutées : Active Neutron Machine Casing et Da Ming Technology.

## Addons retirés avant la v4

### GTL-Supb
- **Pourquoi :** beaucoup de ses machines tournent sans EU, avec un parallel quasi illimité, parfois dès ULV. Exemples : Fragment World Collector (ULV), Universal Factory (MV, 34 machines en une), Abyssal Chemical Eroder (OpV), Omniversal Eye (MAX).
- **Résultat :** l'énergie, l'overclock et les grosses usines ne servaient presque plus à rien. Il cassait la progression.
- **Retiré avec lui :** ses machines, son chapitre de quêtes et sa config.

### WMP
- **Pourquoi :** il donnait une quantité d'EU presque infinie, donc la production d'énergie ne servait plus à rien.

### TwinBlast, Skyline Wonders et Pattern Port
- **Pourquoi :** ce sont de petits ajouts dont le pack n'a pas besoin. Rien d'autre n'en dépend.

## Les kits de départ GTL-EL sont retirés
- Les 4 kits de départ de GTL-EL, et les 3 quêtes « Starter » qui vont avec, ne sont plus dans le livre de quêtes (cachés en v4, retirés en v5.0).
- **Pourquoi :** ils faisaient sauter une partie du début.
- Pour les remettre, supprimez `config/ftbquests/quests/chapters/gtlel.sha256` : au démarrage suivant, GTL-EL remet son chapitre d'origine, avec les kits.

## Le Creative Chest est un trophée
- Avec hk3gtl, il ne s'ouvre pas en survie et ne se relie pas au réseau ME. Le Creative Tank non plus.
- Les multiblocks de hk3gtl refusent aussi les Creative Energy Hatches et les Creative Laser Source Hatches.
- On peut encore le fabriquer et l'utiliser comme ingrédient. Il marque la fin de GTL, mais il ne donne plus d'objets à l'infini.
- **Pourquoi :** hk3gtl continue après MAX. Un Creative Chest utilisable rendrait toute sa progression inutile.

## Traductions
- Le petit mod « GTL English » (`gtl-english-1.0.1.jar`, licence MIT) traduit à l'écran les textes que Shanhai et hk3gtl écrivent en chinois directement dans leur code. Il ne touche ni aux objets, ni aux sauvegardes, ni aux autres mods. On peut le retirer sans risque pour un monde.
- Ses textes sont dans `kubejs/config/english_texts.json`.
- Quelques événements de hk3gtl demandent de taper un mot en chinois. Ce mot est affiché tel quel, exprès : il faut le copier.

---

# GTL-Ultimate-EN v5.9: read me

Java 21 is required: a recent Prism picks or downloads it by itself. Start a new world: an old world loses the blocks and items of the removed addons.

## Changes in v4

### Removed
- **Spear of Void**: the addon is gone, the Vajra is enough. It is no longer in the shop, the quests or the starter chests.

### Disabled Shanhai machines
They can no longer be crafted, bought, drawn or formed, and their quests are removed or adapted. No recipe needs them.
- **World Fragment Collector, Chaotic Ephemeral Furnace, Assembly Line Module**: modules given far too early, which replace whole factories.
- **All-Phenomena Derivation Core (Myriad)**: it multiplied the output of every module by 10 to 1,000. The two shop packs used to upgrade it are gone too.
- **Worldline Stripping Oscillation Generator**: it ran Eye of Harmony recipes without paying their cost.
- **Primordial Vacuum Zero-Point Energy Generator (Void Induction Armature)**: it gave near-infinite energy. Its recipe and its two quests are removed (v5.0).

To enable one again: set it back to `true` in `config/gt_shanhai/machine/multiblock_registry.json`.

### Fixed machines
These fixes come from the small "GTL Ultimate Fixes" mod (`gtl-ultimate-fixes-1.3.0.jar`, MIT licence). The Shanhai mod itself is not modified.
- **Multiblock previews in JEI** (v5.2): in place of the energy hatch, several previews showed the Endgame Convergence Hub, which is disabled in this pack, so a multiblock built like in JEI did not form (Alloy Blast Smelter for example). Normal hatches now come first.
- **Pattern Buffers** (v5.1): the circuits written in the patterns are no longer lost when the world or the area reloads. Shanhai emptied the caches of every buffer when it loaded, and the circuit went with them: the machine did not get it any more. Patterns do not have to be made again.
- **Spacetime Wave Matrix**: no more 15x output, and its recipes use their EU again. They cost no energy before.
- **Eternal GregTech Workshop**: its 3 modules use their EU again.
- **Workshop Eye of Harmony module and Universe Simulation Core**: every parallel costs the real price of the Eye of Harmony: 5,277,655,810,867,200 EU, 1,024,000 B of Hydrogen and 1,024,000 B of Helium. The machine screen reminds you of this cost. In a pattern, include both gases.
- **Universe Simulation Core**: its LV craft from a single Eye of Harmony is removed (v4.1). It only comes from the shop, for 16,838 Eyes of Harmony and other endgame items.
- **Endgame Convergence Hub**: it can still be placed, but it no longer removes any requirement (research, computation, power, gravity, cleanroom, coils, chances). To enable it again: `[maintenance_hatch] enabled` in `config/gt_shanhai/gt_shanhai-common.toml`. It is no longer in the shop, not alone, not in a draw and not in the Satellite Factory kit. Its quest is optional and you tick it: it is only there to complete the book (v5.0).
- **Proxy Executor** (v5.0): it ran the recipes of any machine, without its requirements and without using EU, for 100,000 Sparks. It is removed with its Proxy Resonance Cores: shop, draws, recipes and quest.
- **Matter Copier** (Matter Proliferation, v5.0): it duplicated any item or fluid. It is removed from the shop and from the book.
- **Primordial Module draws** (v5.0): they no longer need a Unity Shard, and the Zeroing Matter Module quest no longer gives any. The Basic draw needs the IV Grid Energy Hatch quest, the Intermediate one the UHV Grid Energy Hatch quest, and the Advanced one the OpV Grid Energy Hatch quest. The Intermediate draw no longer gives Worldline Etching, Anti-Entropy, Supercritical, Multidimensional Implosion or Cosmic Reactor. The Coin Forge moves from the Intermediate draw to the Basic one, which also gives the Divergence Generator. The Cosmic Reactor moves to the Advanced draw, which no longer gives Eternal Smelting, Shaoguang, Weiyang or Sixfold, but gives the Critical Processing.
- **Primeval Divergence Engine and Ω-Spheres Divergence Engine**: their threads divide the EU by 4 at most (v4.2). Shanhai used to divide the EU by the number of threads, so 512 times less with 512 threads. The threads of the Primeval Divergence Engine now share the parallel of the machine instead of multiplying it (v5.0): with 512 threads, some machines did 512 times more recipes.
- **Generator Array**: it is back (v4.2). It comes from GTL, Enhanced had removed its recipe and hidden it in JEI. It holds 16 small generators and doubles their output.
- **Primordial Mass-Energy Core**: it is no longer sold. It is crafted at UV. It makes 67,108,864 EU/t with an empty slot and 268,435,456 EU/t at most, whatever the Matter Module (v4.2). Its screen and its tooltip show this limit. A UV module used to give 549,755,813,888 EU/t without using anything up.

### Shop and draws
- ULV circuit sales are limited to 1,000 per minute instead of 30,090 (v4.2). It was possible to buy circuits, turn them into ULV ones and sell them for more. Buying circuits is still possible.
- First Light sales are limited to 1,000 per minute (v4.2). It is made from water and nothing limited its sale.
- The Basic and Advanced Matter Module draws are removed (v5.0): they gave modules of much higher tiers from the Steam Age. The Ultimate Module Lucky Draw is removed too. All these modules can be crafted, each at its tier.
- Other products with a condition (v5.0): the Universal Parallel Overlimiter and the Endgame Item Lucky Draw need the MAX Grid Energy Hatch quest, the Grand Lucky Draw the UEV one. The Worldline Board Lucky Draw needs the ZPM quest and stops at ZPM boards. The final certificate can only be bought after the last quest of hk3. The "Pick-Your-Own" Worldline Board and Worldline Shard need the MAX quest. Thread Items and the other "Pick-Your-Own": see v5.3. The Primordial Module still asks for 2,400 Astral Arrays.
- The Logical Compute Hatch (infinite computation) is no longer in the shop or in "Pick-Your-Own" (v4.2). Its craft moves to UXV: it needs a Super Computer, 8 Exotic Mainframes, 32 HPCA and 64 HPCA Advanced Computation Components.
- Steam can no longer be sold: it was an endless source of Sparks.
- The Warped Stem Infinity Cell (UV) can no longer be sold back: the shop bought any Infinity Cell at that price, even the free ones.
- The Wireless Energy Network Terminals are no longer in the shop or the draws. Their MAX craft stays.
- The free Dimensionally Transcendent Steam Oven is gone. Its craft stays.
- The free ME Hatch Disk Array now holds only 3 Infinity Cells: ME Input Bus, ME Input Hatch and ME Output Bus, instead of 23.
- The "Cheat: Primordial Module Lucky Draw" (10,000,000 Sparks) is gone.
- The Universe Simulation Core, the Mass-Energy Core and the disabled machines are no longer in the draws or in "Pick-Your-Own".
- The Space Gift Pack no longer gives a Chaotic Ephemeral Furnace. The rest of the pack is unchanged.

### Recipes
- Platinum Refining Matrix (v4.2): 16 Platinum Group Sludge give 4 Platinum, 4 Palladium, 4 Ruthenium, 8 Rhodium, 5 Iridium and 4 Osmium, instead of 16, 16, 16, 32, 18 and 15.
- Lanthanide Refining Hub (v4.2): 128 Monazite give 48 Lanthanum, Cerium, Praseodymium, Neodymium and Samarium, and 32 of the 11 other metals, instead of 128 of each.
- The 7 acids from air (Electrolyzer) move from MV to EV (v4.2).
- Polyethylene from carbon and water (v4.2): the recipe moves from LV to HV.
- Dimensional Worldline Fragment (v4.2): it needs 2 Processing Plus, 2 Assembling Plus, 2 Separating Plus and 2 Mixing Plus. It used to need 4 machines whose crafts Enhanced removed, which blocked the rest of Shanhai.
| Recipe | Before | Now |
|---|---|---|
| Compressed Astral Array (Matrix) | 128 Astral Arrays | 1,024 |
| Copying an Astral Array | 1,000 mB of UU-Matter + 950 mB of Stargate slurry | 4,000 mB + 3,800 mB |
| Stargate slurry (Matrix) | 8 matters x640, 6 fluids x100,000 mB | 9 matters x3,072, 6 fluids x750,000 mB |
| Strange Annihilation Fuel Rod (Matrix) | 8 rods + 8 hypercubes | 48 rods + 16 hypercubes, fluids x2.5 |

- Cheat recipes removed (v5.0). The author of Shanhai had left two in Cosmos Simulation: water for 29 Infinity Cells and cells full of creative items, and 1 Miracle Crystal for 2,147,483,647 fragments of every world. 11 generator recipes also gave 9,221,474,836,470,000,000 EU/t from a Dark Energy Multiplier that was never used up.
- Empty recipes (v5.0): 3 Matter Recombinator recipes and 115 Disassembly recipes took the items and gave nothing back. They are removed, and Disassembly is the last category in JEI.
- Primordial Omega Engine (v5.0): it is no longer an assembler. Without a voltage limit, it made 1,014 items too early. It keeps furnace, alloy smelter, forge hammer and macerator.
- Machines removed (v5.0): the Box System Central Controller and Shanhai's Advanced Mass Fabricator. The one from GTL stays.
- Voltage of the Primordial modules (v5.0): the Matter Module plays the part of the energy hatch. A module runs recipes up to one tier above its Matter Module (LV with an empty slot), and its screen shows the limit. Recipes that already ask for a Matter Module keep their own rule.
- Infinity Cells (v5.0): the 554 paid products of the shop are hidden and the Infinity Singularity Compressor no longer makes any. The Free Zone and the quests do not change. Nothing is deleted: setting "enabled" to true in kubejs/config/infinity_cells.json, on the server, then restarting it, brings them back, even in the middle of a playthrough. To bring back only some, leave it on false and put their ids in "allow": the Compressor then makes the cell of each of them. The Compressor is still an ingredient of the Causality Terminal.
- Gem lenses (v5.0): Diamond, Emerald, Ruby, Sapphire, Amethyst and Nether Star Lenses can no longer be ground. The Colored Lenses quest gives endless ones, so grinding them gave endless gems and Nether Star.
- Pattern packs of the shop (v5.0): the Cutter pack was empty and only 32 of the 163 Alloy Blast Smelter patterns worked. Both are made again from the recipes of the pack (632 and 114 patterns). Patterns without a recipe are removed from five other packs. The LaserIO disk and the AE2 Crystal Science disk are removed: these mods are not in the pack. The casing kit of the Omega Engine now holds all its blocks.
- Byproduct chances of the Primordial modules (v5.0): they now follow the tier of the Matter Module in the machine, like an energy hatch. Before, every module counted as UHV, even with an LV Matter Module. The Omega Engine and the Vision Core use the Matter Module in their own slot: before, their tier came from the EU stored in the wireless grid. Empty slot: no bonus.
- Screens of the Primordial modules and the Omega Engine (v5.0): a new tab, "Running recipes", sits right under the main tab. It shows the energy, the parallel and what slows the machine down, then every recipe in progress, sorted by mode, with its own parallel and all its products. Looking at the block shows a card in the same style instead of the former 50 lines: the first 4 recipes (fewer on a small screen), what slows it down, the stock of the grid and how long it lasts. Crouching shows up to 9 of them, sorted by mode.
- The Primordial modules and the Omega Engine pay their EU (v5.0): Shanhai gave them a free source that was never empty. They now take their EU from the wireless grid of the player who placed the Omega Engine, and stop when it is empty. It can be filled from LV with a Wireless Energy Interface or a Grid Dynamo Hatch.
- Energy of the Primordial modules (v5.0): nothing limited their EU/t, so an LV module could work as fast as a much higher tier. The Matter Module now sets the amperage too, at 4 times the biggest hatches of its tier: 128 A up to HV, 16,777,216 A in EV, 268,435,456 A from IV to UXV, 8,589,934,588 A in OpV and MAX. Above that, the module makes fewer recipes at a time. Its screen shows the limit, and the Guixu Vision Core doubles it.
- Molecular Assembler Matrix (v5.0): it is made at ZPM instead of UHV, without research, together with its cores and the Molecular Casing. ZPM ingredients replace the UHV and UV ones.
- Primordial Molecular Assembler Module (v5.0): it costs 100,000,000 Sparks instead of 50,000, and needs the UEV Grid Energy Hatch quest. The Basic Module draw no longer gives it.
- Super Parallel Core (v5.0): an LV Assembler made it from one Matrix and a bucket of Light. This recipe is removed, the UEV one of the Matter Recombinator stays. In the shop, it needs the UEV Grid Energy Hatch quest.
- End Crystal Resonators (v5.0): their free power is divided by 2 at MV, EV, UV, UEV and UIV, and by 4 at UHV.
- Dark Energy Multiplier (v5.0): it removes 10% of the EU of a module instead of 50%, and it is no longer in the shop. Its craft needs 256 Primordial Omega Engines and their Zero-Point Energy directly, instead of 4 Void Induction Armatures made from them: the price is the same.
- Primeval Divergence Engine (v5.0): its first slot also takes a Matter Module from UV up. The engine then gives twice the Parallel Hatch of that tier: 8,192 at UV, 32,768 at UHV, 2,097,152 at UXV.
- Primeval Divergence Engine (v5.0): an item placed by hand did not count, and the machine stayed at 1 parallel. It now sees the item and goes to the maximum. Its screen also showed 64 parallels with an empty slot: it now shows the real values. Breaking a PCB Factory or a Super Particle Collider that holds one no longer causes an error. A Seed of the Primeval Worldline gives 8 threads: the tooltip said 2. "Parallel Subcore" is now called Primeval Parallel Particle everywhere.
- Crystal Matrix (v5.0): an Extractor recipe from Shanhai gave this UXV fluid at HV, from an ingot of diamond and Nether Star. It is removed.
- Matter Modules (v5.0): those from UEV to MAX could not be crafted, because they needed each other. Dimensional Fabric, Dimensional Matrix, Dimensional Frame and Worldline Genesis Embryo now need Pinnacle Matter Modules (UHV) and Ascension Matter Fluid. The UEV module is made at UEV, the UIV one at UIV and the UXV one at UXV.
- Primordial modules (v5.0): 6 of them were made from one of each machine in an Assembler. They now need the Matter Recombinator. The Worldline Etching Core moves from UV to UHV, the Anti-Entropy Core from EV to UIV, and the Biological Core from ZPM to UHV, so that the Biological Simulation Laboratory (ZPM) is useful first:

| Module | Machines needed | Tier |
|---|---|---|
| Flame Cracking Kiln | 16 Pyrolyse Ovens, Crackers, Primitive Blast Furnaces, Lava Furnaces, Coke Ovens, Large Pyrolyse Ovens and Large Crackers | IV |
| Molecular Rift Core | 32 Deep Chemical Distorters, 16 Large Chemical Plants, 128 Primordial Hearts of Divergence | UV |
| Worldline Etching Core | 64 Large Engraving Lasers, 16 Engraving Laser Plants, 4 Dimensional Focus Engraving Arrays, 1 Pinnacle Matter Module | UHV |
| Tianqiong Assembly Core | 64 Suprachronal Assembly Lines, 16 Space Elevator Assembly Modules, 1 Pinnacle Matter Module | UHV |
| Supercritical Matter Generation Core | 16 Supercritical Crafting Units, Matter Fabricators and Mass Fabricators, 4 Advanced Supercritical Crafting Units, 1 Chaos Matter Module | UXV |
| Anti-Entropy Condensation Core | 64 Cold Ice Freezers, 16 Cooling Towers, 4 Antientropy Condensation Centers, 1 Transfinite Matter Module | UIV |
| Biological Core | 64 Large Greenhouses, 64 Large Incubators, 4 Biological Simulation Laboratories, 4 Worldline Imaginary Strings | UHV |
| Multidimensional Implosion Core | 16 Gravitation Shockbursts, Electric Implosion Compressors, Implosion Compressors, 1 Matter Creation Module | MAX |
| Worldline Traversal Matrix | 4 Cosmic Probe Receivers, 4 Skeleton Shift Rift Engines, 4 Neutron Vortexes, 16 Magic Manufacturers, 16 Bedrock Drilling Rigs, 1 Eternal Matter Module | OpV |

- 7 modules without a recipe (v5.0): only draws gave them. They now have a recipe in the Matter Recombinator. The leyline recipes of the Shaoguang cost 256 times their EU, like in the Heliophase Leyline Crystallizer:

| Module | Machines needed | Tier |
|---|---|---|
| Cosmic Reactor | 4 Stellar Confinement Fusion Reactors, 16 Compressed Nuclear Fusion Reactors, 16 Super Particle Colliders, 1 Transfinite Matter Module | UIV |
| Cosmic Origin Core | 4 Macro Atomic Resonant Fragment Strippers, 4 Taixu Turbid Arrays, 4 Cosmic Probe Surface Reception Units, 16 Atomic Energy Excitation Plants, 16 Advanced Rare Earth Centrifuges, 1 Eternal Matter Module | OpV |
| Quantum Distortion Matrix | 4 Quantum Field Transformers, 4 Neutronium Compressors, 16 Dimensionally Transcendent Mixers, 16 Trihelical Nano Forge Series, 16 PCB Factories, 1 Eternal Matter Module | OpV |
| Eternal Smelting Furnace | 4 Fuxi Bagua Heaven-forging Furnaces, 4 Stellar Ultimate Material Forge Factories, 16 Dimensionally Transcendent Plasma Forges, 16 Stellar Forges, 1 Matter Creation Module | MAX |
| Shaoguang Aggregation Core | 4 Draconic Collapse Cores, 1 Creative Aggregator, 1 Matter Creation Module | MAX |
| Singularity Inversion Core | 4 Causal Weaving Matrices, 16 Dimensional Frames, 32 Dimensional Matrices, 1 Chaos Matter Module | OpV |
| Weiyang Reconstruction Module | 4 Dimension Focus Infinity Crafting Arrays, 4 Titan's Crip Earthbores, 16 Quantum Syphon Matrices, 1 Matter Creation Module | MAX |

- Causal Weaving Matrix and Critical Processing Module (v5.0): their recipes were shown at EV and UXV, but their Causal Essence only exists at OpV. They are now shown at OpV, and the Causal Weaving needs a Chaos Matter Module instead of a Transmutation Matter Module.
- Certificate of Not Being a Noob Anymore (v5.0): it can no longer be crafted. The last HK3 quest gives it, and the shop sells copies afterwards. The bonus it gives to the Biological Simulation Laboratory therefore comes at the end of the pack.
- Mass Production Module (v5.0): 5 Matter Caster recipes needed it, but it cannot be obtained. They are removed from JEI and from the guide.
- Guixu Kerr Singularity Engine (v5.0): it only runs with the Penrose Containment Field, which cannot be obtained. Its 7 recipes are removed, and its items are hidden in JEI.
- Millennium Stars (v5.0): their best fuels gave up to 10^60 EU/t. Above 10^16, the energy now rises less quickly: an Infinity Antimatter Rod gives 2.8 × 10^19 EU/t and a Strange Annihilation Rod 4 × 10^22 EU/t, like a Heart Of The Universe. They are also much cheaper: the Millennium Joint needs 32 Chaotic Energy Cores instead of 8 Central Graviton Flow Regulators, and the whole machine costs about as much as a Heart Of The Universe.
- Guixu Vision Core (v5.0): it multiplied the output of all its modules by 6 to 23 for free, and turned every chance into 100%. This bonus is removed. Instead, its recipes and those of all its modules take half the time, for the same EU per recipe.
- Draconic Collapse Core (v5.0): its black hole kills the player who goes in. With an Infinity Armor it took them back for ever, even in Creative mode. It now lets go of a player who survives, and it ignores Creative and Spectator players.
- Music player of SH-Better-UI (v5.0): its graphics library is not in the pack, and opening it (Right Shift) closed the game. Its keys now show a message.

- Heart Of The Universe and Advanced Chemical Plant (v5.0): GTLAdditions dropped them, they can no longer be crafted. Shanhai still needed them for the Godforged Stellar End Module, the Guixu Vision Core and the Matter Creation Module. These 3 recipes now need their successors, the new Heart Of The Universe and the Exotic Chemical Complex, in the same amounts. In the shop, 2 cells and the building pattern follow.

### Quests
- Abyssal Refinery (v5.0): this module had no quest, it now has one in Shanhai's chapter.
- Shanhai cores in the main book (v5.0): 26 optional quests, one per core, at the tier where it can be crafted. The Nebula Siphon, the Millennium Stars, the Star Harvester and the 4 Nexus Satellite Factories have one too. They give Sparks and block nothing.
- Rewards reviewed (v4.3). Resource Infinity Cells are no longer given as rewards. The comfort ones stay (cobblestone, concrete, Programmed Circuits, fragile tools, Industrial Platform), and so do the ones you pay for in the Market.
- Lower amounts (v4.3): Restock quests, First steel, LV and MV resonators, Gravity Hatches, IV Parallel Hatches, Data Orbs and Sticks, nanoswarms, UXV hatches, LV covers, Auto Maintenance Hatches, and the Creative Computation Hatch of the starter kit.
- Gravity Hatches: 1 in EV with the "Zero Gravity" quest, right before the Quantum Eye, then 2 in LuV, instead of 80 in EV (v4.3). A machine at Y 313 or higher in the Overworld, or in orbit, is also in zero gravity.
- The Lucky Draws of "Generating power" each unlock at their own tier, from LV to MAX (v4.3). The 5 boxes of 10 draws need LV, HV, IV, ZPM and UHV.
- "Autocrafting kit" (Steam Age) gives 4 Extended Molecular Assemblers instead of a full Molecular Assembler Matrix (v4.3).
- The Infinity Ring and the Neutronium Ring are no longer given in LuV and ZPM: they are crafted with the Forge of the Antichrist (v4.3).
- The Piggy Big Package recipe is removed: it gave the endgame multiblocks for 1 Dogecoin at LV (v4.3).
- The Super AE Package is removed, both its recipe and the quest that gave it: 1 Fluix Axe gave 16,777,216 of almost every AE2 part, Super Pattern Buffers and Wireless Terminals (v4.3).
- Shanhai chapter cleaned up (v4.3): 41 quests removed (impossible to finish, about missing mods, false, empty, donation pages and private jokes), and about thirty false or outdated texts fixed. The quests of the 4 old Universal Plants now show the Plus machines.
- hk3: quest titles and texts now use the real item names, so JEI finds them (about 740 titles). 34 quests moved to another chapter: none needs a later chapter anymore (v4.3).
- New hk3 book (v5.0): 484 quests instead of 1,010, in their own group, "HK3 · After MAX". Every voltage has the same screen: research and machines, new material and casing, circuits and parts. Three new chapters: Start here, Reactors and fuels, The fifteen Wonders. The steps of one item share one quest. No requested item, reward or explanation is lost.
  - Fuels: one quest per reactor instead of 15, with the 15 fuels sorted from weakest to strongest.
  - Recycling: one "Recycling" quest per chapter, which explains each step, and one "Fuel Rod Recycling" quest in HDV.
  - Quests that completed by themselves with an item you already had are gone. Their tip is now in the quest of that item.
  - Texts no longer give durations, ingredient lists or internal codes: JEI shows the right numbers. Each part says what it is used for.
  - The first casing of each voltage gives 16 more.
  - The Soulium Polymerization Die Caster quest says how many casings it really takes: 34 CIV, so 272 HBV.
  - The Wonders are no longer marked optional: you need all of them to finish. A big final quest completes with the hk3 "final review".
- Stargate: the 4 travel quests give the address to dial instead of "%s" (v4.3).
- Processing Lines: wrong arrows and names fixed, and machine quests ask for one tier instead of all of them (v4.3).
- Shop: the Molecular Assembler Matrix kit (UHV) is replaced by a full Assembler Matrix with Plus cores, for 7,000 Sparks, once only: 343 blocks, a 7x7x7 cube (v4.3).
- Shop: the Cosmic Clean Gravity Maintenance Hatch also costs 2 UHV Robot Arms and 1 UHV Machine Hull (v4.3).
- Shanhai shop cleaned up (v5.0): 1,133 products instead of 1,205.
  - Ultimate Coil: it is removed from the pack. It gave 200,000 K from LV for 640,000 Sparks, and no recipe needs it. The best coil is the Eternity one (96,000 K).
  - Adaptive Hatch Kit: it needs the "Adaptive Grid Energy Hatch" quest (HV).
  - Fishery Building Materials: the kit no longer gives a LuV Parallel Hatch (256 parallels) and needs the "Ultimate Control Circuit" quest (HV), the tier of the machine.
  - World Fragments: every fragment needs the quest of the rocket that goes to its world (Space Elevator for Barnard C). The fragment draw needs the Space Elevator quest.
  - Space Gift Pack: it no longer gives a Universal Parallel Overlimiter, near-infinite parallel for 1,000,000 Sparks. It no longer gives infinite rocket fuel either, and its 426 Power Modules are level 1 (UV) instead of 7 (OpV), which opened every Space Elevator recipe.
  - Colored Lenses quest of the Market: the infinite Spacetime Lens (UXV) and Non-Linear Optical Lens (UV) cells are removed. The 22 others stay.
  - Sales: only the Spark Exchange page buys items back. The Omniform Nucleus used to sell for 100 billion Sparks, the Universe Circuit Reassembly Unit for 10 billion and the Universe Simulation Unit for 10,000 billion.
  - Spark Exchange: First Light, ULV circuits and Navigation Prisms can be sold in two ways, one that pays well but has a limit per minute, and one without a limit but cheaper. First Light 50 Sparks, 10 ULV circuits 400, Navigation Prism 1,000 (other lights and no-limit prices: see v5.2).
  - Cloud Computation Kit: three products replace it, and they need the UHV Grid Energy Hatch quest. Cloud Computation Kit (2 transmitters, 4 receivers) and Cloud Research Data Kit (1 machine, 4 receivers) for 20,000,000 Sparks, Cloud Computation Monitor for 5,000,000. A set of 80 parts used to cost 100,000 Sparks from LV on.
  - Moon Fragment: it needs the "Tier 1 rocket" quest (HV).
  - Free Power: 153,600 EU per purchase, once every 10 minutes, enough to start a first base. It used to give 5 million EU every 30 seconds, for free and from the Steam Age.
  - New: "Emergency Power", free, restarts a base that ran out of power: one per hour, whatever the tier. There is one for MV, EV, LuV, UV, UEV and UXV, and each needs the Grid Energy Hatch quest of its tier. It gives 2 A of that tier for 5 minutes.
  - The Steam Infinity Cell of the ULV page is gone: it is earned in the Market of the quest book.
  - Removed: products of addons that are not in the pack, 3 draws without any prize, player heads and sponsors, and the 27 "Tips". The useful advice is now in the "Invincible Little Shop" quest.
  - Free products and Infinity Cells can only be bought: they can no longer be sold back.
  - The Primordial Critical Processing Module can no longer be bought directly. Its UXV craft and the Ultimate Primordial Module Draw remain.
  - The cover draw is split into 7, one for every two tiers. Each one also costs 1 ingot of its first tier: steel, stainless steel, tungstensteel, naquadah alloy, neutronium, adamantium or draconium. Since v5.3, these draws give Grid Energy Hatches.
  - 10 ME Super Pattern Buffers and 10 proxies cost 5,000,000 Sparks and 16 UIV circuits instead of 3,000 Sparks, and need the UEV Grid Energy Hatch quest. A proxy is turned into a buffer in an Assembler, with a UIV Electric Motor that is not consumed (1 tick, 1 EU/t), no longer in a crafting table.
  - The Overclock Hatch draw is split into 4: LV to UV (50,000 Sparks and 1 steel ingot), UHV and UEV (1,000,000 and neutronium), UIV and UXV (100,000,000 and adamantium), OpV and MAX (2 billion and draconium). Before, 400,000 Sparks could give a MAX hatch.
  - UXV prices: 500,000,000 Sparks for 100 circuits and 500,000,000 for the Parts Kit (v5.3). They were 5 and 20 million before v5.0.
  - New product: 4 Stellar Law proxies for 500 Sparks.
  - The Advanced Primordial Module Draw also costs 16 UXV circuits and needs the OpV Grid Energy Hatch quest.
  - The Infinity Cells of the UIV page need 10,000 of each part, like the other tiers, instead of 1,000,000.
  - The Infinity Catalyst and the UV circuits were sold twice: the cheaper one stays (3 billion for 10, and 1,500,000 for 100).
  - The Io Fragment costs 100,000 Sparks in MV as in LV, instead of 3,000.
  - The hidden "Cheat Items" and "dev" pages are removed. A link in the normal shop led there: a Matter Copier, which copies any item, cost 1 Spark.
  - Stable Titanium Machine Casings can no longer be recycled: the free Large Fragment Collector Kit gave 500 titanium in LV.
  - The "Subspace Lane Hub" blocks and their quest are removed, because this machine is not in the pack.
- The quests of the Shanhai chapter give Sparks instead of Shanhai coins (v5.0). They go straight into the wallet: 1,500 at the start, 10,000 after that and up to UV, 120,000 in UHV and UEV, 12 million from UXV to MAX, and 1 billion after MAX. The quest of each tier (ULV, LV, MV...) now needs the first quest of that tier in the book, and gives more: 2,500 Sparks at ULV, 25,000 at HV, 500,000 at LuV, 2 million at UV, 10 million at UIV, 1 billion at OpV and 5 billion after MAX. These coins used to stay locked until the page of their tier was open. Currency Codex, Primordial Series and Matter Module still give coins, because you finish them in MAX.
- The LV Machine Hull quest, at the end of the Steam Age, gives 1 of every mold: 14 casting molds, 19 extruder molds and 1 Empty Mold (v5.0).
- Market (v5.0): Super Pattern Buffers are sold in 3 packs of 6 buffers and 4 proxies, and 3 other packs give 10 proxies. Each pack costs 5 Gold Credits and can be bought once. Before: 10 buffers for 3 Gold Credits, with no limit.
- Component Assembly Line (v5.0): its quest (UV) gives 20 UHV casings instead of 20 MAX casings. That is a full set, and the MAX casings allowed every part up to MAX at once. The next sets come from the UEV, UIV, UXV, OpV and MAX Grid Energy Hatch quests, 20 casings each.
- The Electric Blast Furnace quest gives 8 Stellar Law Pattern Buffers instead of 3 Super proxies. The Wireless ME quest gives 4 Super proxies and 4 Stellar Law proxies (v5.0).
  - Infinity tools and armor need the Space Elevator quest (UV).
  - The Quantum Data Access Hatch also costs 1 ZPM Machine Hull. The HV fragment set no longer has Barnard C.
  - Product sets have a real name ("HV Parts Kit"), and the last Chinese sentences are translated (GTL English 1.0.1).
- The Cosmic Clean Gravity Maintenance Hatch now has a recipe, in UHV in an Assembler: Gravity Hatch, Sterile Maintenance Hatch, UHV Machine Hull, 2 UHV Robot Arms and 2 UHV Field Generators. It could only be bought before. Its quest gives 1 instead of 16 and no longer asks for the Logical Compute Hatch (v4.3).
- The Configurable Gravity Law Cleaning Maintenance Hatch can no longer be crafted in MV: only its normal UXV craft remains (v4.3).
- Rewards removed because they are used later as an ingredient or a tool (v4.3): Endless Cake (Nether Star), Ultimate Stew (Tier 4 rocket), Cosmic Meatballs (Tier 5 rocket) and the full Stellar armor (Door of Creation).
- hk3 Multiblock Pattern Library: one quest explains how to use it, instead of the same long text 71 times. Patterns can be claimed again at any time, and the chapter is optional (v4.3).
- The secret Speedrunner quest no longer gives 64 Astral Arrays, because the game continues afterwards with hk3 (v4.3).
- Lucky Draw (v4.3): five prize lists instead of one: Steam to MV, HV and EV, IV and LuV, ZPM to UHV, and UEV to MAX. The Periodic Table, the Market and the regular shop draw use the HV and EV list. The Super Parallel Hatch goes from 0.012% to 0.001%. The Market draw for 648 Doge Coins is removed. The one in the Shanhai shop (500,000 Sparks) is limited to 1 every 15 minutes. You could buy 10 million in 2 minutes before. A new "Grand Lucky Draw" gives the UEV to MAX prizes for 1 billion Sparks, with the same limit.
- Rewards from MV to MAX (v5.0): 284 quests gave coins or nothing, and now give something useful. Most give a few more of the item you just crafted, and the big multiblocks give Sparks. The coins stay. Nothing comes from a higher tier than the quest. 161 quests also give draws of their tier: 1 in general, 2 or 3 for big steps, 5 for the biggest. The chance to get Super Pattern Buffers is divided by 10 before ZPM and by 2 after that: the rest gives Stellar Law Pattern Buffers.
- Processing Lines (v5.0): the 53 final goals give a small reward, usually 8 of the material. You now need the item, ticking the box is no longer enough. As soon as you own the final item, the whole line before it is completed for you.
- Worldline Shard draw (v5.0): it needs the UHV Grid Energy Hatch quest. Oneness and Judgment come out 10 times less often, and the Universal Parallel Overlimiter is no longer in it. It is still sold alone.
- LuV Grid Energy Hatch quest (v5.0): it only asks for the 2A hatch, like the other tiers. It also asked for the 16A and the 64A.
- Two Shanhai quests asked for the same Weiyang Reconstruction Module. The second one now asks for the Cosmic Origin Core, which had no quest (v5.0).
- "Every Element" quest (v5.0): it gives a Chemist's Certificate. The Certificate of Not Being a Noob Anymore is kept for the end of the pack.
- Worldline Etching Matrix (v5.0): the Resonance had no use, it is now in the craft of the OpV Matter Module and is not consumed: one is enough. Same for the Overlimit, in the craft of the Reality Anchor Module. The three matrix quests stand before the module that uses them.
- **Gravitational Wave Antenna** (v5.0): it tripled everything the machines make, EU included. It now makes machines faster, from x1.1 within 100 blocks without a lens to x1.5 within 150 blocks with 16 lenses. Generators are not affected. Only one antenna works per world. Its structure also needs 160 B of lava. The Ultimate Terminal takes it from the linked ME network or from the inventory, and the quest now says so.
- IV Grid Energy Hatch quest (v5.0): it gives 3 more hatches instead of 63, like in MV, HV and EV.
- Matter Modules (v5.0): the book and the tooltips say that 16 identical modules in the parallel slot give x2, 32 x3, 48 x4 and 64 x5.
- Grid Energy Hatches (v5.0): the book now says that they are the wireless hatches of the pack. You place them on the multiblock and they take EU from the grid. The Wireless Energy Hatches of GTMThings have no recipe.
- Shanhai chapter (v5.0): the Polyethylene quest is removed, but its lava recipes stay. The shop shortcuts have no text any more, except the first one.
- Shanhai chapter (v4.3): short new texts for the welcome quest, the Godforge, the tools, the terminals and the 6 ending quests. Every column title and shop shortcut now says what it is for.
- The Shanhai Cosmic Artisan is removed from the "Hundred Crafts" quest and from the shop: it made machines up to 1,024 times faster, with no energy, from the start of the game (v4.3).
- Early game (v4.3): texts fixed for the first Fragment World Collector (circuit 1), Vacuum Tubes (steel needed), hot Kanthal and Silicon ingots, the Fishing Ground and Ostrum. The Universal Joint Factory now comes after the four Plus machines. About thirty other texts, from the Steam Age to IV and in "Generating power", were fixed too.
- From LuV to MAX, Overvoltage and Periodic Table (v4.3): about thirty texts fixed (Data Bank, Space Elevator MKII, Proto Matter, Creative Chest ritual...). The "H" quest now asks for tritium instead of deuterium twice. Unknown Liquid, Cycloparaphenylene and Photoresist ask for a real bucket instead of a click. The two "Thank you for playing" quests, with a donation link, are removed. The Shanhai quest "Worldline Board" no longer shows an empty random reward.
- The Infinity Bucket is no longer given in LV: it has its own craft (v4.3).
- Shanhai: the quests of the ZPM to UEV worldline boards and of the Pinnacle and Ascension Matter Modules no longer draw anything above their tier (v5.0). They could give MAX items before. The UXV and OpV boards stop at UXV.
- Market: 512 Dimensionally Transcendent Steam Boilers for Steam (v4.3). It was 128 for each.
- Shanhai collections: 8 Worldline Eternal Judgment Boards instead of 320, and 1 Universal Parallel Overlimiter instead of 16 (v4.3).
- Shanhai: draws from quests you can complete with a click from the start only give ULV boards and an ULV module (v5.0). The LV and MV Matter Module quests give the module before them, and the MV module for 16 Copper Credits needs the MV Grid Energy Hatch quest. These quests no longer give the Heart of the Smogus, Unity Shards, the Halo or worldline fragments.
- "Starter platinum metals" asks for the 6 platinum-group metals first and gives 32 of each (v4.3).
- HV maintenance quiz (v4.2): 32 Cleaning Maintenance Hatches for 4 right answers and 16 otherwise. It used to give 128 Adaptive Maintenance Hatches (MAX).
- Secret achievements (v4.2): "How did that happen?" gives 100 Totems of Undying and "Steam" gives 1 ME Super Pattern Buffer, instead of the whole Lucky Draw. "Still on the little reactor?" (64 Astral Arrays) is removed.
- The two GTL chapters about processing lines are back (v4.2): "Raw Material Extraction" and "Material Processing" (platinum, monazite, naquadah...). Enhanced had left them out of its quest book. They are optional and give no rewards.
- The Prismatic Wings are also given in "First run", the start for new players (v4.2). Only the "Back for more" quest gave them before.
- The hidden quest "The Long Pilgrimage" no longer gives a Compressed Astral Array (v4.2): walking 1 km was enough.
- "Setting Sail" gave a random Primordial module and a big head start right away. Now: 16 Ancient Gold Coins instead of 648, 64 First Light instead of 512, and no more random module or random advanced currencies. The rest is unchanged.
- Tier 2 to 7 Rockets (v5.2): each one was made from the previous rocket, alone in a crafting table. They now have the Tier 1 recipe, in an Assembler, with parts of their tier: EV for T2, T3 and T4, IV for T5, LuV for T6 and ZPM for T7.
- Wireless Energy Receivers (v5.2): the Wireless Chargers make them almost useless. Quests and early draws give Field Generators of the same tier instead. The LV quest keeps the 4 receivers that the LV Wireless Charger needs.
- Steam Age (v5.2): Enough coprocessors, Autocrafting kit, ME Building Tools and Wireless ME only need First ME network. A small quest explains the two ways to charge a wireless terminal.
- HV End Crystal Resonator (v5.2): the quest is a checkmark. It gives 1 resonator and 1 End Crystal instead of 16 End Crystals.
- Play time (v5.2): the command `/playtime` counts time played and time away (AFK) apart. You are away after 5 minutes without a click, a look around or a new screen, and these 5 minutes count too. Time away before v5.2 is not known. Setting: `AFK_MINUTES` in `kubejs/server_scripts/zz_ultimate_playtime.js`.
- Infinity Cells of Oak Logs and Distilled Water (v5.2): deleted from the shop. They were only hidden, so server operators still saw them, and the cell switch could bring them back. The Market quest "Infinite Distilled Water Cell" is removed too, and the Greenhouse Cell Kit is hidden.
- Lucky Draws (v5.2): the EV quests have their own draw, with 16 A and 64 A EV Grid Energy Hatches instead of HV. The IV, LuV, ZPM, UV and UHV pages each have their own too, with 16 A and 64 A hatches of their tier instead of lasers, and a 1% chance of one 4,096 A laser. The first quest of the EV page stays in HV, and the one of the IV page gives EV. In UHV, the quests before the Grid Energy Hatch give UV.
- Raw Material Extraction (v5.2): the Miner, Digital Miner, Large Miner and Pump quests are removed, because these machines empty terrain that a skyblock does not have. The Void Miners and Fluid Drilling Rigs stay.
- Spark Exchange (v5.2): lights are worth more at each tier, and they all have a limit per minute. Navigation Prism (IV): 1,000 Sparks, 100 per minute. Light-Chasing Voyage (ZPM): 10,000, 50 per minute. Will of Sparks (UEV): 200,000, 10 per minute. Child of the Blue Star (UXV): 10 million, 70 per minute. The last three used to sell for 1,000, 10,000 and 25,000 without a limit. No-limit sales still exist, but at 1,000 times less than the normal price instead of 10 times.
- The Singularity Data Hub building kit needs the UV Grid Energy Hatch quest (v5.2): recycled, it gave more than 500 UV Machine Hulls from LV.
- Surface-mount parts, in HV (v5.2): the text advised bauxite for gallium, but it comes from the Moon. It now advises the Raw Sphalerite of the Ancient World Fragment.
- Shop, General Goods (v5.3): 103 products that became too expensive since v5.2 cost 2 or 4 times less, mostly from LuV to UHV and in OpV. They are the ones that took more than a minute and a half of sales at the limit of their tier. The big LV lots (Petrochemical, Wood, Slaughter, Fishery) are divided by 10 or 100. The other prices do not change.
- Shop, covers (v5.3): it no longer sells Wireless Energy Receivers, and "Pick-Your-Own Cover" is removed. Covers can still be crafted. The 7 cover draws now give Grid Energy Hatches: 4 A and 16 A for LV and MV, 16 A and 64 A after that. Each one needs the Grid Energy Hatch quest of its highest tier. Three cost more: 500,000 Sparks (UHV and UEV), 20 million (UIV and UXV), 500 million (OpV and MAX).
- Shop, endgame (v5.3): "Thread Items" gave Astral Arrays from UXV. It now needs the Astral Array Fabricator quest (MAX), and "Pick-Your-Own Thread Item" needs the Compressed Astral Array one. "Pick-Your-Own Matter Module" needs the quest that collects the 16 Matter Modules, and "Pick-Your-Own Endgame Item" needs the Big Freeze - Genesis one. Their prices could not be paid: they are now 1,000 billion Sparks (Matter Module), 5,000 billion (Endgame Item) and 10,000 billion (Thread Item). The Worldline Beacon is no longer in Thread Items, and the Shanhai OpV quest gives a Worldline Shard draw instead. "Pick-Your-Own Hatches" is hidden: it cost 922 sextillion Sparks.
- Shop, Advanced Items (v5.3): the Ultimate World Fragment High-Speed Collection Module needs the Space Elevator quest (UV), and the Omniform Nucleus needs the MAX Grid Energy Hatch quest. Before, they could be bought at any tier.
- Shop, MAX+ page (v5.3): the Infinity Upgrade and the Creative ME Cells are removed. The Shanhai quest that asked for these two cells is removed too, because nothing else gives them.
- Shop, Transfinite Computation Array (v5.3): the kit and its pattern are removed. Enhancedcore turned this machine off: its controller is hidden in JEI, has no recipe and cannot be placed.
- Shop, rockets (v5.3): the 4 Ad Astra rockets are removed. They had no use here, and their parts cannot be crafted. The real rockets of the pack are made in an Assembler.
- Research in JEI (v5.4): the Scanner or Research Station tab was missing for the LuV, ZPM and UV Grid Energy Hatches, the ZPM and UV Grid Dynamo Hatches and the 5 Fusion Reactors. JEI still read the old items. It now shows what to scan for all 344 researches.
- Pattern Buffers (v5.4): the catalyst slot refused an item that is not consumed once it had been charged, like the HV Item Magnet of the Rare Earth Chlorides recipe. It now accepts it, empty or charged, like an Input Bus.
- Twin recipes (v5.5): when several recipes ask for the same items, a machine keeps only one of them, and the others never ran. The Imitation Core Crystallization Chamber and the Precision Detector Calibration Bench of HK3GTL could not be made because of it. A circuit number now tells them apart: 1 for the Concentrated Honkai Fuel Refinery, 2 and 3 for them. The same goes for the OpV 2,147,483,647A (1) and MAX 67,108,864A (2) Grid Laser Source and Target Hatches, the two Pattern Generators (1 and 2) and the Shanhai Dimensionally Transcendent and Molecular Casings (1 and 2). Two Shanhai recipes hidden by another one are removed: Platinum Group Sludge into Platinum Slag alone, and 16 Essence with a module. A pattern already encoded for one of these recipes has to be made again with its circuit.
- Icons (v5.5): the 10 Fusion Control Components looked like an amethyst or an echo shard. They have their own picture, in the colour of their tier.
- Shop, Machine Patterns (v5.5): 16 patterns asked for the blocks of old structures. They now ask for those of the real ones. A pattern already bought does not change: take a new one.
- Shop (v5.5): the 32 Configurable Gravity Law Cleaning Maintenance Hatches are sold empty, for 50 million Sparks, after the UIV Grid Energy Hatch quest. Each one used to hold a Suprachronal Mainframe Complex, so every purchase gave some for free. The Fishery Building Materials kit now has all the blocks of the machine.
- Server (v5.5): the Tag Filter ME Stock Bus and Hatch read the tags of the whole ME network again at each update. The filter is now kept until its text changes. On a large base, the server creates much less memory to clean up. Incomplete multiblocks are no longer checked every second: the wait goes from 10 to 60 seconds while no block changes around them, and the machine still forms at once when a block is placed. The ME network is no longer read in full at each change: about 3 ms less per tick in a very large base.
- Machines (v5.5): Da Ming Technology can be built at last. Its structure asked for 166 Active Neutron Machine Casings, a block that nothing makes: they are now High Power Casings. The Metastable Black Hole Containment Field had no recipe: its craft and its quest are removed. The Cosmic Fragment, which made a cell full of ore Infinity Cells again and again, is no longer a reward. The recipes of these last two follow the switch of kubejs/config/infinity_cells.json.
- Shop, prices (v5.5): about 85 products changed. The ones that cost hundreds of times more than their craft are cheaper, the World Fragments are in the tier of their rocket, and every tier has its circuits and Voltage Coils. The Fishery Output only gives 10 Zero Point Module Fragments now: it replaced every generator from LuV. 13 useless or double products are gone.
- Shop, progression (v5.5): the Overclock Hatch draws, the choice and the draw of Primordial modules, the Dimension Focus Infinity Crafting Array, the Astral Convergence Nexus and the Spectral Analysis Hatch need the quest of their tier. The Primordial Deep Space Extraction Core needs the OpV quest, like its craft, and is no longer in the Intermediate draw.
- Shop, new (v5.5): Eternal Noon, Eternal Midnight and Clear Sky. Right-click to stop the sun at noon, the moon at midnight or the rain, for everyone on the server. Right-click again for the normal sky.
- Crafts (v5.5): the Tiny Spacetime Fluid Pipe, the Advanced Pattern Box, the Pattern Buffer Toolkit, the Stellar Requestable Tag Stock Input Assembly and the Primordial Universe Simulation Core only came from the shop. They have a craft now.
- Power (v5.5): the Extreme Reactor gives 81,920 A of MAX instead of 232,831, which is 5 Advanced Hyper Reactors at full power instead of 14. It still uses very little fuel.
- HK3GTL (v5.5): a mining mission brings back a Ship Engineering Archive 1 time in 20 instead of 1 time in 100. The first WFV Machine Casings take 2 IWV Machine Casings instead of 4: the World Maintenance Trial Platform needs more than 5 million of them. A mission draws only once, whatever the parallel. Two more pages in Start here: the Gaze of the Cocoon and the two meetings (/hk3review).
- Aetherophasic Engine (v5.5): Stable Aetherophase has a use at last. In the Dimensionally Transcendent Plasma Forge, it makes Magnetohydrodynamically Constrained Star Matter with 4 times fewer Eternity Nanoswarms. The craft of the machine no longer asks for millions of modules of the Forge of the Antichrist.
- Machines (v5.5): the ASTERIA gives 16 times more ores when it drills asteroids, and works on 4 times more batches at once (baseMultiplier in config/gt_shanhai/gt_shanhai-common.toml). The Neutron Activator no longer explodes above 1.2 GeV: it loses its energy.
- Display (v5.5): on recipe pages, long notes stay on one line, in slightly smaller letters, instead of going under the module and the tier. Only the longest ones use a second line. The Disassembly page is hidden. Closing the game with the shop open no longer ends in a crash.
- Quest book (v5.5): the fusion quests explain what is different here (tiers, startup EU, parallel). Two more optional quests: ASTERIA and Aetherophasic Engine.
- JEI (v5.5): when you raise the tier on a recipe page, the chance of each product goes up too, like in the machine. Above 100%, the rest is a chance to get one more. The Infinity Cells and the Super Disk Arrays that come already filled are no longer in the search: they still work, and come back with the enabled option of kubejs/config/infinity_cells.json. The Shanhai machines without a craft are hidden. The Absolute Quantum Perfect Purification Unit, which could never start, has no craft any more.
- Translations (v5.5): the progress of the HK3GTL terminal in the chat is fully in English, and so are about forty messages of the phone, of the large AE orders and of the terminal.
- Quest book (v5.5): about 400 quests corrected, 330 of them in HK3GTL: names of items, fluids or machines that JEI could not find, missing circuit numbers, and required steps that nothing announced (the First Review, the Circuit 1 batch in the Ultimate Honkai Reactor before W08, the Hyperion before W15, the conditions of the ending). The Hyperion, required to finish HK3, has its own quest before W15. 14 HK3 quests completed by themselves: they now wait until the team has really run the batch. Four quests about oil in the ground and structures on planets, which do not exist here, are removed. The huge HK3 machines say how many casings they need, 13 required quests are no longer marked optional, and the Soulium Casting Mold, which has no use here, no longer blocks the next quest. The research terminal gives researches the same name as the book. 7 Shanhai quests move. Five because their item is made later: Configurable Gravity Law Cleaning Maintenance Hatch (UXV), The Big Rip and Bridge and Gate (OpV), the simplified platinum (UV), Worldline Beacon (MAX). And two modules that are no longer sold. The quest "Buses and hatches" now asks for all 4 items.
- Lost recipes (v5.5): a machine also lost a recipe whose ingredients are the start of the list of another one, and the order changes at each launch: some only worked every other day. Fixed for Actinium and Radium, the MAX Conveyor, the HBV parts, the 8x Honkai Fuel Rod, Bio Chaff, Stem Cells, the Worldline Boards by 16 and about twenty others, with a circuit number shown in JEI. The 8 MAX parts of the Suprachronal Assembly Line ask for circuit 1: the machine could make a MAX part instead of a bigger HK3 recipe. The ME patterns of all these recipes have to be made again.
- Space Elevator (v5.5): on some days, MK3 and MK6 drones no longer mined without Cryo Fuel. The modules need no fuel, and the copies of the recipes that still asked for it no longer do.
- Storm recipes (v5.5): five recipes of the Lightning Processor only run while it thunders and give 4 times more (circuit 24, at least ZPM): Naquadah-Contained Rare Earth Fluoride, Thaumium, Reinforced Deepslate, Echo Bones and Nether Stars. The Time-Phase Solidification Weather Anchor is useful at last: it keeps the storm.
- New mods (v5.5): Spark 1.10.53 (GPLv3) and Observable 4.4.2 (MPL), to find what slows a base down. Commands: /spark profiler and /observable run 30. Observable sent every measure to its website: this is off (config/observable.json), the result is shown in game. Spark only sends its report when you ask for it.
- Shop, currencies (v5.5): every coin has a sale limit per 3 minutes, and a Dogecoin can no longer be bought for 1 Spark. LuV to UIV Voltage Coils are sold by 100.
- Shop, last changes (v5.5): the Grand Lucky Draw costs 20 million instead of 1 billion, and the Regular Lucky Draw 100,000 instead of 500,000. 100 OpV circuits cost 900 million, between UXV and MAX: they were cheaper than UXV. The Pick-Your-Own Endgame Item no longer offers "nothing at all", and the Nebula Reaper needs the UIV Grid Energy Hatch quest. Removed: Flint and Steel, and Nature's Ruin with World Breaker, already in the Infinity Tools kit.
- Health gifts (v5.5): 1,000 hearts gave 5 Super Parallel Hatches and 10,000 hearts 64 Astral Arrays. They give 64 Gold Credits and 64 Ancient Gold Coins.
- Translations (v5.5): about 1,160 more messages of the HK3GTL phone, and the Applied Energistics 2 guide is in English (original texts of the AE2 mod).
- Quest book (v5.5): one quest shows the three sky items, another one gives the real speed of Da Ming Technology, and 9 optional quests show useful machines that nothing announced, like the Dimensionally Transcendent Steam Oven or the Stellar Cloud Pattern Library. 45 required HK3 quests were not marked as required. Seventy-Two Changes is a joke machine: its quest says so.
- Quest book (v5.5): the draws of Generating power are those of their tier, the Elite Scanner quest really asks for the scanner and gives 16 Data Sticks, and three rewards that were already free in the shop are replaced. Five HBV quests open after Beyond MAX, and the Precision Detector Calibration Bench and the Imitation Core Crystallization Chamber are asked by their research quest. The quests FCS, Performance and Soulium Casting Mold, which were useless, are removed. The Hyper Reactor quests say which hatch is enough for all their power.
- Quest book (v5.5): 9 more optional quests: Arcanic Armillary, Subatomic Transmutation Core, Weather Controller, Advanced Multi Smelter, Precision Assembler, Suprachronal Assembly Line Module, Multiblock Simulation Machine, and two for the large turbines and the Mega Turbines. The small Supercritical Steam Turbine joins the quest of the Supercritical Mega Steam Turbine.
- Chaos Computation Controller (v5.5): this giant machine computed without making anything. While one runs, the Causality Reconstruction Terminals of the same dimension succeed 2 times in 1,000 instead of 1. The screen of the Terminal shows its chance, and an optional quest explains it (UXV).
- Star Harvester (v5.5): its quest now explains its research (points, stages, structure).
- JEI, Miners (v5.5): the Steam Miner and the Digital Miners are hidden. They break ores placed in the world, and an island has none. The Void Miners and the World Fragments give their ores. The other Miners stay: the Void Miners are crafted from them.
- Stellar Vortex Space Station (v5.6): it gave 10,000 threads to every linked machine from OpV, and threads multiply the parallel. Its quest is in MAX now, after the Ω-Spheres Divergence Engine. Its craft needs one Ω-Spheres Divergence Engine, 16 Astral Arrays and thousands of MAX parts. A station already built still works.
- Machines with threads (v5.6): the 4 IV machines (Magnetic Confinement Plasma Machine Tool, Hadron Flow Catalytic Refinery Tower, Quantum Field Mass Spectrometry Dissociation Array, Superconducting Magnetic Confinement Fusion Assembler) finally benefit from the Configurable Auto Maintenance Hatch: their recipes are shorter and cost less EU.
- Version (v5.6): the chat shows the version of the pack when you join, and warns you if the server has another one. It is in kubejs/config/pack_version.json. The other login messages of Shanhai (number of recipes, versions, advice to install JEI Optimize) are gone.
- Names (v5.6): the Ω-Spheres Divergence Engine had four names in the texts, it has only one now. Its quest explains what it does.
- Quest book (v5.6): the Eternal GregTech Workshop explains its 31 upgrades, and the Star Harvester says where to start the one of its structure.
- Wireless Chargers (v5.6): a charger paid 1 A for each of its 121 chunks, even empty ones: 3,872 EU/t in LV and 15,488 EU/t in MV. It now pays 4 A in all (128 and 512 EU/t), plus the energy it really delivers.
- Shanhai (v5.6): its chapter starts with a quest, Shanhai in short, that says what is useful and what you can skip. 91 quests that only showed an item now say what it is for.
- Dyson Sphere (v5.6): each launch adds 128 A of MAX instead of 2, so 1,280,000 A at most instead of 20,000. Even full, it gave 4 times less than the Extreme Reactor of the same tier. The computation it needs and its wear do not change. It has its quest in the power chapter.
- Quest book (v5.6): in the power chapter, the quests of the large turbines and of the Mega Turbines are smaller, and placed with HV and IV.
- Joining (v5.6): once in a while, after a start, nobody could enter the world or the server ("Invalid player data") until the next restart. Several mods wrote in a list of Architectury at the same time. They now go one by one.
- Eternal GregTech Workshop (v5.7): the upgrades are bought by themselves, in order, as soon as there are enough Graviton Shards. One choice is left: the Parallel, Power or Speed branch. Changing it is free. Everything is drawn in its own tab, "Upgrades", between the main screen and the settings: click a branch there, or turn automatic buying off. Effects and prices did not change.
- Universal Circuits (v5.7): one tag holds all 15 of them, gtceu:universal_circuits, for the tag filters. Each one also keeps the circuit tag of its tier, such as gtceu:circuits/lv.
- Animations (v5.7): in an old world, the big machines turned in jerks, down to 5 steps per second after 650 hours. Their time lost precision with the age of the world. Fixed for the Eternal GregTech Workshop, Omega Engine, Eye of Harmony, Annihilate Generator, Spacetime Wave Matrix, Stellar Forge and Quantum Chests.
- Textures (v5.7): around the Eternal GregTech Workshop, 13 planets were pink and black cubes, and so were the stars of the Spacetime Wave Matrix. GTLAdditions had moved their models: they are linked again in kubejs/assets/gtladditions/models/obj.
- Shop (v5.7): the Primordial Omega Engine kit for 6,400 Sparks also holds the controller, and its name now says so. It was called "Primitive Omega Engine Building Material Array".
- Multiblocks (v5.7): the tooltip of a controller says on which layer it goes, counted from the bottom. The heights were worked out once for the pack, in kubejs/config/controller_heights.json: to be done again if a mod changes a structure.
- ASTERIA (v5.7): on the research page, each box showed the cost of the selected research. It now shows its own.
- Mods (v5.7): GTLCore 1.2.3.4-fix1 and fix2, and GTLAdditions 3.6.12, are not installed. GTL-Enhancedcore 6.9.5, Shanhai 5.0.0 and hk3gtl 1.4.10 hook into code these versions changed. The loss of content of infinite cells, fixed by fix2, is already fixed here by GTL-Enhancedcore.
- Eternal GregTech Workshop (v5.8): the Module level no longer goes up to 64 with a free button, which gave EU ×0.04 and time ×0.001. It is earned: 1 at first, then 1 per milestone level, 25 at most. Each level keeps its effect, EU ×0.95 and time ×0.90, so EU ×0.28 and time ×0.07 at most. The Host level only shows more rings: it is called "Rings shown" and stops at 8.
- Circuits with a Matter Module (v5.8): one circuit gave from 16 to 96 Universal Circuits of the tier below. It gives 4, and 8 for UEV to MAX circuits. A circuit is made of 2 circuits of the tier below, and gives 2 back when it is taken apart. At the very bottom, MV to LV gives 2 and LV to ULV 1: LV and MV circuits are made of any circuit of the tier below, and more would have been an endless loop.
- Worldline Boards (v5.8): with the Universe Circuit Reassembly Unit, a recipe gives 8 boards instead of 16. The Packer turns every board into a Universal Circuit: 4 circuits came back as 16, they now come back as 8.
- Spark Exchange (v5.8): the sale without a limit takes Vacuum Tubes instead of ULV Universal Circuits, at the same price. With a Matter Module, one circuit of a high tier turned into billions of ULV circuits, and selling them gave endless Sparks. The sale with a limit per minute did not change.
- Shanhai circuits (v5.8): one tag holds the 15 Worldline Boards, from ULV to MAX, gtceu:shanhai_circuits. A tag filter can send them to the Packer, which turns them into the Universal Circuits of their tier. The Worldline Eternal Judgment Board no longer counts as a circuit: no recipe used it as one, and a filter on every circuit left it stuck in the Packer.
- Quest book (v5.8): the quest of the Cosmic Clean Gravity Maintenance Hatch is in UHV in the Shanhai chapter, the tier of its craft. The one of the Primordial Divergence Generator, in HV, moves up with the others: it was below the hidden questions of the Hatch Quiz.
- Peaceful (v5.9): a new world starts in Peaceful. The difficulty can still be changed when creating the world or in the options. A world that already exists keeps its own. On a server, it is set in server.properties, line difficulty=peaceful.
- Slime Ball (v5.9): one Sticky Resin and one Clay Ball make one in an LV Mixer. Without slimes, it came far too late for the ME Packing Tape and the Pattern Tape.
- Alloy Blast Smelter and Mega Alloy Blast Smelter (v5.9): new structure for both, a round crucible, small and big. Recipes, speed and parallels do not change. Hatches and buses take the place of High Temperature Smelting Casings or Tungstensteel Firebox Casings. An Alloy Blast Smelter that is already built has to be rebuilt.
- Shanhai Wallet (v5.1): the quest "Off we go", at the very start, gives one. If it is lost, craft another one with 4 planks and 1 copper ingot.
- LV quests (v5.1): Ender Pearl no longer waits for the LV Lightning Processor quest, and Annealed Copper no longer waits for the Arc Furnace quest. The text of Annealed Copper says that JEI has other methods.
- The ME Hatch Disk Array, free in the Free Zone of the shop, also has an Infinity Cell of ME Output Hatches (v5.1). It can be taken twice instead of once, for players who already have the old one.
- Lucky Draws up to LuV (v5.1): the Extended Pattern Providers and Extended Interfaces, already free without limit in the Free Zone of the shop, are replaced by Extended Molecular Assemblers, and by 8 LV Universal Circuits in the early draws.
- The quest that sells the Matter Deduction Module for 16 Copper Credits moves from the ULV column to the MV column (v5.1). It already needed the "MV Grid Energy Hatch" quest: only its place changes. The bronze quest, which uses this module, moves with it.
- The quests, tooltips and guide book follow all these changes.

### New tool: Basic Matter Manipulator (v5.0)
- It is a weaker version of the Matter Manipulator of GTLCore, crafted at MV in an Assembler. It builds, clears and copies with the blocks of your ME network.
- Limits: 4,096 blocks per task, 64 blocks per second, a 1,000,000 EU battery, and no Move or Replace.
- The full version has not changed: 65,536 blocks per task, 1,024 per second, every mode, made from ZPM parts. Each tool has its quest, in MV and in ZPM.

### Display
- Primordial modules (v5.0): the screen gives the real parallel instead of "Infinite" above 2,147,483,647. "Infinite" stays for a parallel or threads without a limit.
- Module mounts (v5.0): a quest of the Shanhai chapter, the tooltips and the screen say what each item does. "No heat" becomes "Not needed": this module needs no heat.
- The notes under some Shanhai recipes were still in Chinese, they are now in English (v4.2).
- The coordinates of the block you look at are no longer shown at the top of the screen (v4.2). To show them again: Jade, Plugin Settings, Coordinates.
- Tooltips that are too wide stay inside the screen (v4.1): they could leave it on the left before.
- A button at the bottom left of the recipe pages turns the animated background on or off. It is on by default and the choice is kept.
- Shanhai recipe pages (v5.9): a second button, just below, gives them the same grey look as the other machines, or gives them their own style back. The Shanhai style stays the default and the choice is kept. In grey, the Stellar Power Generation recipes keep the amount, the CWU, the total and what they require.
- The "Unmanned World Bubble Mining Dispatch Console" page is now at the end of JEI: in first place, it froze the game for a moment.
- Top left of the screen (v5.0): three displays were drawn over each other. Only the Shanhai info panel is left, which already shows the FPS and the coordinates. F6 sets it up. The technical display of RenderPulse opened with F8, like the Shanhai panel: its F6 and F8 keys are removed.
- Missing textures added: Active Neutron Machine Casing and Da Ming Technology.

## Addons removed before v4

### GTL-Supb
- **Why:** many of its machines run without EU and with near-unlimited parallel, some as early as ULV. Examples: Fragment World Collector (ULV), Universal Factory (MV, 34 machines in one), Abyssal Chemical Eroder (OpV), Omniversal Eye (MAX).
- **Result:** power, overclocking and large factories hardly mattered any more. It broke the progression.
- **Removed with it:** its machines, quest chapter and config.

### WMP
- **Why:** it gave a near-infinite amount of EU, so power generation no longer mattered.

### TwinBlast, Skyline Wonders and Pattern Port
- **Why:** they are small extras the pack does not need. Nothing else depends on them.

## The GTL-EL starter kits are removed
- GTL-EL's 4 starter kits, and the 3 "Starter" quests that go with them, are no longer in the quest book (hidden in v4, removed in v5.0).
- **Why:** they skipped part of the early game.
- To bring them back, delete `config/ftbquests/quests/chapters/gtlel.sha256`: at the next start, GTL-EL restores its original chapter, kits included.

## The Creative Chest is a trophy
- With hk3gtl installed, it cannot be opened in survival or connected to an ME network. The same goes for the Creative Tank.
- hk3gtl multiblocks also refuse Creative Energy Hatches and Creative Laser Source Hatches.
- It can still be crafted and used as an ingredient. It marks the end of GTL, but no longer gives infinite items.
- **Why:** hk3gtl continues after MAX. A working Creative Chest would make its whole progression pointless.

## Translations
- The small "GTL English" mod (`gtl-english-1.0.1.jar`, MIT licence) translates on screen the texts that Shanhai and hk3gtl write in Chinese directly in their code. It does not change items, saves or other mods, and can be removed without harming a world.
- Its texts are in `kubejs/config/english_texts.json`.
- A few hk3gtl events ask you to type a Chinese word. That word is shown as is on purpose: copy it.
