/* IQ Math — built-in French translation.
 * No external service: the dictionary lives in the site.
 * Toggling translates the page in place and restores it exactly,
 * and a live observer keeps translating content the games create.
 */
(function () {
    'use strict';

    var LANG_KEY = 'iqMathLang';
    var currentLang = 'en';
    try {
        currentLang = localStorage.getItem(LANG_KEY) === 'fr' ? 'fr' : 'en';
    } catch (error) {
        currentLang = 'en';
    }

    /* ---------- French dictionary (exact text matches) ---------- */
    var FR = {
        /* Shared chrome */
        'Home': 'Accueil',
        '← Back to Home': '← Retour à l\u2019accueil',
        '© 2026 IQ Math. Learn math the smart way.': '© 2026 IQ Math. Apprenez les maths intelligemment.',

        /* Home page */
        'Welcome to': 'Bienvenue sur',
        'Learn math the fun way with clear examples, interactive visuals, and mini games!': 'Apprenez les maths en vous amusant avec des exemples clairs, des visuels interactifs et des mini-jeux !',
        'Explore Topics': 'Explorer les sujets',
        'Start Learning': 'Commencer',
        'Choose a Category': 'Choisissez une catégorie',
        'Pick a high-level topic to explore. Each card has many fun topics inside!': 'Choisissez un grand thème à explorer. Chaque carte cache plein de sujets amusants !',
        'Numbers & Operations': 'Nombres et opérations',
        'Exponents & Growth': 'Exposants et croissance',
        'Physics & Dimensions': 'Physique et dimensions',
        'Factorials, roots, pi, and solving for x': 'Factorielles, racines, pi et résoudre pour x',
        'Powers, tetration, pentation, hexation, logarithms': 'Puissances, tétration, pentation, hexation, logarithmes',
        'Einstein\u2019s equation, the 4D tesseract, and taxi-cab distances': 'L\u2019équation d\u2019Einstein, le tésséract 4D et les distances en taxi',
        'Einstein\'s equation, the 4D tesseract, and taxi-cab distances': 'L\u2019équation d\u2019Einstein, le tésséract 4D et les distances en taxi',
        'All Topics': 'Tous les sujets',
        '2 topics': '2 sujets',
        '3 topics': '3 sujets',
        '4 topics': '4 sujets',
        '5 topics': '5 sujets',

        /* Topic names */
        'Factorials': 'Factorielles',
        'Square Roots': 'Racines carrées',
        'Cube Roots': 'Racines cubiques',
        'Pi & Circles': 'Pi et cercles',
        'Finding Numbers': 'Trouver les nombres',
        'Powers': 'Puissances',
        'Tetration': 'Tétration',
        'Logarithms': 'Logarithmes',
        'Tesseract': 'Tésséract',
        'Manhattan Distance': 'Distance de Manhattan',

        /* Topic page titles */
        'Pi & Circles: From Radius to Waves': 'Pi et cercles : du rayon aux ondes',
        'Manhattan Distance: The Taxi Cab Rule': 'Distance de Manhattan : la règle du taxi',
        '4-Dimensional Concepts: The Tesseract': 'La 4e dimension : le tésséract',
        'Einstein\'s Most Famous Equation': 'L\u2019équation la plus célèbre d\u2019Einstein',
        'Einstein\u2019s Most Famous Equation': 'L\u2019équation la plus célèbre d\u2019Einstein',
        'Exponents': 'Exposants',
        'Finding Numbers: Solving for x': 'Trouver les nombres : résoudre x',

        /* Shared quiz / exercise / game UI */
        'Quick Quiz': 'Mini-quiz',
        'Quick Quiz 2': 'Mini-quiz 2',
        'Check': 'Vérifier',
        'Next Question': 'Question suivante',
        'Try Again': 'Réessayer',
        'Build It!': 'Construire !',
        'Fill It!': 'Remplir !',
        'Launch!': 'Lancer !',
        'Launch Stickman!': 'Lancer le stickman !',
        'Practice Again': 'Recommencer',
        'New equation': 'Nouvelle équation',
        'Show answer': 'Voir la réponse',
        'New Random Test': 'Nouveau test aléatoire',
        'Submit Answer': 'Envoyer la réponse',
        'Answered': 'Répondu',
        '✅ Correct! Great job.': '✅ Correct ! Bravo.',
        '❌ Not quite. Try reviewing the section above.': '❌ Pas tout à fait. Relisez la section ci-dessus.',
        '✅ Correct': '✅ Correct',
        '❌ Incorrect': '❌ Faux',
        '1. Learn': '1. Apprendre',
        '2. Try': '2. Essayer',
        '3. Check': '3. Vérifier',
        '💡 Show Hint': '💡 Voir l\u2019indice',
        '🙈 Hide Hint': '🙈 Cacher l\u2019indice',
        'Try to solve it first! 🧠': 'Essaie de résoudre d\u2019abord ! 🧠',
        'Shuffle Animals': 'Mélanger les animaux',

        /* E=mc² memory test */
        'Memory Test: Remember E = mc²': 'Test de mémoire : retenez E = mc²',
        'Study card: Energy equals mass multiplied by the speed of light squared.': 'Carte à apprendre : l\u2019énergie égale la masse multipliée par le carré de la vitesse de la lumière.',
        'What does E stand for?': 'Que désigne E ?',
        'What does m stand for?': 'Que désigne m ?',
        'What does c stand for?': 'Que désigne c ?',
        'Energy': 'Énergie',
        'Edges': 'Arêtes',
        'Exponent': 'Exposant',
        'Meters': 'Mètres',
        'Mass': 'Masse',
        'Motion': 'Mouvement',
        'Circle': 'Cercle',
        'Current': 'Courant',
        'Speed of light': 'Vitesse de la lumière',

        /* Pi memory test */
        'Memory Test: Remember Pi!': 'Test de mémoire : retenez pi !',
        'A special number ≈ 3.14': 'Un nombre spécial ≈ 3,14',
        'A kind of pie': 'Une sorte de tarte',
        'A type of circle': 'Un type de cercle',
        'π × diameter': 'π × diamètre',
        'diameter ÷ 2': 'diamètre ÷ 2',
        'radius × radius': 'rayon × rayon',
        'radius ÷ 2': 'rayon ÷ 2',
        '2 × radius': '2 × rayon',
        'π × radius': 'π × rayon',

        /* Pi & Circles page */
        'The Radius': 'Le rayon',
        'The Diameter': 'Le diamètre',
        'The Circumference': 'La circonférence',
        'What is Pi (π)?': 'Qu\u2019est-ce que pi (π) ?',
        'The Magic of Pi': 'La magie de pi',
        'The Fourier Technique': 'La technique de Fourier',
        'Where is Fourier used?': 'Où utilise-t-on Fourier ?',
        'Circle Explorer': 'Explorateur de cercle',
        'Name That Part!': 'Comment ça s\u2019appelle ?',
        'Grid Explorer': 'Explorateur de grille',
        'Fourier Wave Builder': 'Créateur d\u2019ondes de Fourier',
        'Big Game: Pi Explorer — Circle Challenge!': 'Grand jeu : Explorateur Pi — le défi des cercles !',

        /* Manhattan page */
        'The Big Idea': 'L\u2019idée clé',
        'The Formula': 'La formule',
        'Worked Examples': 'Exemples corrigés',
        '🚕 Taxi vs 🐦 Crow': '🚕 Taxi contre 🐦 corbeau',
        'Taxi Driver!': 'Chauffeur de taxi !',
        'Taxi A x:': 'Taxi A x :',
        'Taxi A y:': 'Taxi A y :',
        'Passenger B x:': 'Passager B x :',
        'Passenger B y:': 'Passager B y :',
        '↔️ Blocks across:': '↔️ Blocs horizontaux :',
        '↕️ Blocks up/down:': '↕️ Blocs verticaux :',
        '🚕 Total taxi ride:': '🚕 Trajet total du taxi :',
        'A bird can fly straight across the city (that distance is called the Euclidean distance). A taxi must follow the grid, so the Manhattan distance is always the same or longer.': 'Un oiseau peut traverser la ville en ligne droite (c\u2019est la distance euclidienne). Un taxi doit suivre le quadrillage, donc la distance de Manhattan est toujours égale ou plus longue.',
        'From (0, 0) to (3, 4): the bird flies 5 blocks straight, but the taxi drives |3| + |4| = 7 blocks. That is why Manhattan distance is also called taxicab distance!': 'De (0, 0) à (3, 4) : l\u2019oiseau vole 5 blocs en ligne droite, mais le taxi parcourt |3| + |4| = 7 blocs. C\u2019est pourquoi la distance de Manhattan s\u2019appelle aussi la distance du taxi !',
        'To get from point A to point B, the taxi drives some blocks east or west, then some blocks north or south. Add them up — that is the Manhattan distance!': 'Pour aller du point A au point B, le taxi roule quelques blocs vers l\u2019est ou l\u2019ouest, puis quelques blocs vers le nord ou le sud. Additionne-les : c\u2019est la distance de Manhattan !',
        'A passenger appears somewhere on the map. How many blocks must the taxi drive to reach them?': 'Un passager apparaît quelque part sur la carte. Combien de blocs le taxi doit-il parcourir pour l\u2019atteindre ?',
        'Imagine you are a taxi driver in Manhattan, New York City. You cannot drive diagonally through buildings — you must follow the streets! The distance a taxi drives is called the Manhattan distance.': 'Imagine que tu es chauffeur de taxi à Manhattan, à New York. Impossible de couper à travers les bâtiments : il faut suivre les rues ! La distance parcourue par le taxi s\u2019appelle la distance de Manhattan.',
        'What is the Manhattan distance between (0, 0) and (3, 4)?': 'Quelle est la distance de Manhattan entre (0, 0) et (3, 4) ?',
        'What is the Manhattan distance between (1, 2) and (4, 6)?': 'Quelle est la distance de Manhattan entre (1, 2) et (4, 6) ?',
        'What is the Manhattan distance between (2, 5) and (8, 1)?': 'Quelle est la distance de Manhattan entre (2, 5) et (8, 1) ?',
        'A taxi drives 2 blocks east, then 5 blocks north. What is the Manhattan distance it travelled?': 'Un taxi roule 2 blocs vers l\u2019est, puis 5 blocs vers le nord. Quelle distance de Manhattan a-t-il parcourue ?',
        'Those little bars | | mean absolute value: how far apart the numbers are, ignoring direction. It is never negative!': 'Ces petites barres | | signifient valeur absolue : la distance entre les nombres, sans tenir compte du sens. Ce n\u2019est jamais négatif !',
        'Move the sliders to place the taxi (blue) and the passenger (green). Watch the taxi\u2019s L-shaped route and the block count change!': 'Bouge les curseurs pour placer le taxi (bleu) et le passager (vert). Regarde le trajet en L du taxi et le nombre de blocs changer !',
        'A circle with radius 3 has a diameter of 6 and a circumference of about 18.85!': 'Un cercle de rayon 3 a un diamètre de 6 et une circonférence d\u2019environ 18,85 !',

        /* Tesseract page */
        'Building Up Dimensions': 'Construire les dimensions',
        'How to Imagine a Tesseract': 'Comment imaginer un tésséract',
        'Tesseract by the Numbers': 'Le tésséract en chiffres',
        'Spinning Tesseract': 'Le tésséract qui tourne',
        'Count the Parts!': 'Compte les éléments !',
        'Vertices (16)': 'Sommets (16)',
        'Edges (32)': 'Arêtes (32)',
        'Faces (24)': 'Faces (24)',
        'Cells (8)': 'Cellules (8)',

        /* Other topic headings */
        'What Are Powers?': 'Que sont les puissances ?',
        'What Is Tetration?': 'Qu\u2019est-ce que la tétration ?',
        'What Is Pentation?': 'Qu\u2019est-ce que la pentation ?',
        'What Is Hexation?': 'Qu\u2019est-ce que l\u2019hexation ?',
        'Focus: LOG(80)': 'Au cœur : LOG(80)',
        'Factorials from 2! to 10!': 'Les factorielles de 2! à 10!',
        'Example': 'Exemple',

        /* Test page */
        'Mixed Test': 'Test mixte',
        '17 questions covering every topic. A brand-new random set is generated on every attempt, and no explanations are shown.': '17 questions couvrent tous les sujets. Une nouvelle série aléatoire est générée à chaque tentative, sans explication.',
        'Test Complete': 'Test terminé',
        'Test History': 'Historique des tests',
        'No attempts recorded yet.': 'Aucune tentative enregistrée pour le moment.',
        'Enter a number to answer.': 'Entrez un nombre pour répondre.',

        /* Emoji-prefixed titles and games */
        '🗺️ Manhattan Distance: The Taxi Cab Rule': '🗺️ Distance de Manhattan : la règle du taxi',
        '🔵 Pi & Circles: From Radius to Waves': '🔵 Pi et cercles : du rayon aux ondes',
        '🚀 Mini Game: Rocket to 80!': '🚀 Mini-jeu : la fusée vers 80 !',
        '🐾 Mini Game: Animal Line-Up!': '🐾 Mini-jeu : le défilé des animaux !',
        '💡 Mini Game: Light the City!': '💡 Mini-jeu : allume la ville !',
        '🃏 Mini Game: Power Match!': '🃏 Mini-jeu : les paires de puissances !',
        '🎯 Mini Game: Build the Square!': '🎯 Mini-jeu : construis le carré !',
        '🧱 Mini Game: Fill the Cube!': '🧱 Mini-jeu : remplis le cube !',
        '🔍 Mini Game: Count the Parts!': '🔍 Mini-jeu : compte les éléments !',
        '🚕 Mini Game: Taxi Driver!': '🚕 Mini-jeu : chauffeur de taxi !',
        '🦸 Stickman Physics Lab': '🦸 Laboratoire de physique du stickman',

        /* Standalone games */
        '🥧 Pi Explorer': '🥧 Explorateur Pi',
        'Explore π': 'Explorer π',
        'Quiz Challenge': 'Défi quiz',
        'Estimation Game': 'Jeu d\u2019estimation',
        'Best streak': 'Meilleure série',
        'Check!': 'Vérifier !',
        'New circle 🎲': 'Nouveau cercle 🎲',
        'New Passenger': 'Nouveau passager',
        '1. The Big Idea: Keep It Balanced': '1. L\u2019idée clé : garder l\u2019équilibre',
        '2. Equations with + and −': '2. Équations avec + et −',
        '3. Level Up: x² and x³': '3. Niveau supérieur : x² et x³',
        '4. Practice Machine': '4. Machine à exercices',
        '5. Quick Quiz': '5. Mini-quiz',
        'Score: 0 / 6': 'Score : 0 / 6',

        /* Test page: difficulty tiers */
        'Difficulty:': 'Difficulté :',
        'Explorer': 'Explorateur',
        'Challenge': 'Défi',
        'Master': 'Maître',
        'Explorer difficulty': 'Difficulté : Explorateur',
        'Challenge difficulty': 'Difficulté : Défi',
        'Master difficulty': 'Difficulté : Maître',

        /* Calculation box */
        '🧮 Calculation Box': '🧮 Boîte de calcul',
        'A big workspace for your math. Type an expression or tap the buttons, then press Calculate.': 'Un grand espace pour tes maths. Tape une expression ou appuie sur les boutons, puis presse Calculer.',
        'Calculate': 'Calculer',
        'Clear': 'Effacer',

        /* Tiered test questions: E=mc² */
        'In E = mc², what is the exponent on c?': 'Dans E = mc², quel est l\u2019exposant de c ?',

        /* Tiered test questions: Pi & Circles */
        'What is pi rounded to 2 decimal places?': 'Quelle est la valeur de pi arrondie à 2 décimales ?',
        'What is pi rounded to 3 decimal places?': 'Quelle est la valeur de pi arrondie à 3 décimales ?',
        'Using π ≈ 3.14, what is the circumference of a circle with radius 2, rounded to the nearest whole number?': 'Avec π ≈ 3,14, quelle est la circonférence d\u2019un cercle de rayon 2, arrondie à l\u2019entier le plus proche ?',
        'Using π ≈ 3.14, what is the circumference of a circle with radius 5, rounded to the nearest whole number?': 'Avec π ≈ 3,14, quelle est la circonférence d\u2019un cercle de rayon 5, arrondie à l\u2019entier le plus proche ?',
        'How many digits after the decimal are in 3.14?': 'Combien y a-t-il de chiffres après la virgule dans 3,14 ?',
        'How many digits after the decimal are in 3.14159?': 'Combien y a-t-il de chiffres après la virgule dans 3,14159 ?',

        /* Tiered test questions: Tesseract */
        'How many vertices does a tesseract have?': 'Combien de sommets a un tésséract ?',
        'How many edges does a tesseract have?': 'Combien d\u2019arêtes a un tésséract ?',
        'How many square faces does a tesseract have?': 'Combien de faces carrées a un tésséract ?',
        'How many cubic cells does a tesseract have?': 'Combien de cellules cubiques a un tésséract ?',
        'How many cubic cells meet at each vertex?': 'Combien de cellules cubiques se rencontrent à chaque sommet ?',

        /* Tiered test questions: Finding Numbers */
        'If x + 5 = 7, what is x?': 'Si x + 5 = 7, que vaut x ?',
        'If x − 3 = 4, what is x?': 'Si x − 3 = 4, que vaut x ?',
        'If x + 9 = 15, what is x?': 'Si x + 9 = 15, que vaut x ?',
        'If x² = 36, what is the positive value of x?': 'Si x² = 36, quelle est la valeur positive de x ?',
        'If x³ = 27, what is x?': 'Si x³ = 27, que vaut x ?',
        'If 3x = 21, what is x?': 'Si 3x = 21, que vaut x ?',
        'If x + 17 = 42, what is x?': 'Si x + 17 = 42, que vaut x ?',
        'If x² = 144, what is the positive value of x?': 'Si x² = 144, quelle est la valeur positive de x ?',
        'If x³ = 125, what is x?': 'Si x³ = 125, que vaut x ?',
        'If 2x + 3 = 11, what is x?': 'Si 2x + 3 = 11, que vaut x ?',

        /* Tiered test questions: Manhattan Distance */
        'What is the Manhattan distance between (7, 12) and (3, 20)?': 'Quelle est la distance de Manhattan entre (7, 12) et (3, 20) ?',
        'What is the Manhattan distance between (9, 2) and (4, 15)?': 'Quelle est la distance de Manhattan entre (9, 2) et (4, 15) ?',
        'Manhattan distance = ?': 'Distance de Manhattan = ?',

        /* Tiered test questions: Logarithms */
        'What is log(80) rounded to 1 decimal place?': 'Quelle est la valeur de log(80) arrondie à 1 décimale ?',
        'What is log(5000) rounded to 2 decimal places?': 'Quelle est la valeur de log(5000) arrondie à 2 décimales ?',
        'What is log(2) rounded to 2 decimal places?': 'Quelle est la valeur de log(2) arrondie à 2 décimales ?',
        'What is log(7) rounded to 2 decimal places?': 'Quelle est la valeur de log(7) arrondie à 2 décimales ?',

        /* Daily challenge */
        'Daily Challenge': 'Défi du jour',
        'One fresh question every day. Get it right to keep your streak alive.': 'Une question nouvelle chaque jour. Trouve-la pour garder ta série vivante.',
        'Check Answer': 'Vérifier la réponse',
        '✅ Correct! Streak saved.': '✅ Correct ! Série sauvegardée.',
        '✅ Correct! Streak saved. 🛡️ Shield used — streak saved!': '✅ Correct ! Série sauvegardée. 🛡️ Bouclier utilisé — série sauvegardée !',
        '✅ Correct! Streak saved. 🛡️ Shield earned!': '✅ Correct ! Série sauvegardée. 🛡️ Bouclier gagné !',
        '❌ Not quite — try again.': '❌ Pas tout à fait — réessaie.',

        /* Home page: Number of the Day */
        'Number of the Day': 'Le nombre du jour',
        'The surprising factorial': 'La factorielle surprenante',
        'Zero factorial equals 1, not 0. It is the empty product — the neutral starting point for counting arrangements.': 'La factorielle de zéro vaut 1, pas 0. C\u2019est le produit vide — le point de départ neutre pour compter les arrangements.',
        'The taxi-cab number': 'Le nombre du taxi',
        'The smallest number that can be written as a sum of two cubes in two different ways: 1³ + 12³ = 9³ + 10³.': 'Le plus petit nombre qui s\u2019écrit comme somme de deux cubes de deux façons différentes : 1³ + 12³ = 9³ + 10³.',
        'A factorial giant': 'Un géant factoriel',
        '7! = 5040. It was once considered a perfect number of days in a week-inspired calendar.': '7! = 5040. On l\u2019a longtemps considéré comme un nombre parfait de jours dans un calendrier inspiré de la semaine.',
        'Kaprekar\u2019s constant': 'La constante de Kaprekar',
        'Take any 4-digit number, sort its digits high and low, subtract, and repeat. You always land on 6174.': 'Prends un nombre à 4 chiffres, classe ses chiffres du plus grand au plus petit, soustrais, recommence. Tu arrives toujours sur 6174.',
        'The cycling number': 'Le nombre cyclique',
        'Multiply it by 2, 3, 4, 5 or 6 and you get the same digits, just rotated.': 'Multiplie-le par 2, 3, 4, 5 ou 6 : tu obtiens les mêmes chiffres, juste tournés.',
        'A power tower': 'Une tour de puissances',
        '2↑↑4 = 2^(2^(2^2)) = 65536. One more level already has over 19,000 digits.': '2↑↑4 = 2^(2^(2^2)) = 65536. Un niveau de plus dépasse déjà 19 000 chiffres.',
        'Pi\u2019s opening act': 'Le lever de rideau de pi',
        'Pi never ends and never repeats as far as we know. Five decimals are already enough to build most circles.': 'Pi ne finit jamais et ne se répète jamais, autant qu\u2019on le sache. Cinq décimales suffisent déjà pour tracer la plupart des cercles.',
        'Tesseract corners': 'Les coins du tésséract',
        'A 4D hypercube has 16 vertices, 32 edges, 24 square faces and 8 cubic cells.': 'Un hypercube 4D a 16 sommets, 32 arêtes, 24 faces carrées et 8 cellules cubiques.',
        'The magic reversal': 'Le renversement magique',
        'Pick a 3-digit number, reverse it, subtract the smaller from the larger, then add the reverse. You get 1089.': 'Prends un nombre à 3 chiffres, inverse-le, soustrais le plus petit du plus grand, puis ajoute son inverse. Tu obtiens 1089.',
        'The answer (allegedly)': 'La réponse (soit-disant)',
        'In math it is also the smallest number expressible as a sum of three cubes in more than one way.': 'En maths, c\u2019est aussi le plus petit nombre qui s\u2019écrit comme somme de trois cubes de plusieurs façons.',
        'Nine squared': 'Neuf au carré',
        '9² = 81, and 8 + 1 = 9. Multiply 12345679 by 81 and you get 999999999.': '9² = 81, et 8 + 1 = 9. Multiplie 12345679 par 81 et tu obtiens 999999999.',
        'Pentation\u2019s cousin': 'Le cousin de la pentation',
        '4⁶ = 4096, while 2↑↑↑3 is already 65536. Hyper-growth makes ordinary powers look tiny.': '4⁶ = 4096, alors que 2↑↑↑3 vaut déjà 65536. L\u2019hyper-croissance rend les puissances ordinaires minuscules.',

        /* Home page: Mastery Skill Tree */
        'Mastery Skill Tree': 'Arbre de compétences',
        '🧠 Mastery Skill Tree': '🧠 Arbre de compétences',
        'Get three right in a row to master a topic.': 'Réussis trois de suite pour maîtriser un sujet.',
        'Unlock topics as you improve': 'Débloque les sujets en progressant',
        'Roots ²': 'Racines ²',
        'Roots ³': 'Racines ³',
        'Find x': 'Trouve x',

        /* Home page: More Ways to Play */
        'More Ways to Play': 'D\u2019autres façons de jouer',
        '🧪 Mixed Test': '🧪 Test mixte',
        'Explorer, Challenge and Master levels': 'Niveaux Explorateur, Défi et Maître',
        '👑 Boss Battle': '👑 Combat de boss',
        'Twelve master questions against the clock': 'Douze questions de maître contre le chronomètre',
        '📓 Mistake Journal': '📓 Journal des erreurs',
        'Review the ones you missed': 'Revise celles que tu as ratées',
        '🏅 Achievement Cabinet': '🏅 Vitrine des succès',
        'Collect every badge': 'Collectionne tous les badges',
        '🏗️ Growth Playground': '🏗️ Aire de croissance',
        'Watch a power tower explode': 'Regarde une tour de puissances exploser',
        '🌀 4D Rotator': '🌀 Rotation 4D',
        'Spin a tesseract in four dimensions': 'Fais tourner un tésséract en quatre dimensions',
        '🃏 Flashcard Lab': '🃏 Laboratoire de cartes',
        'Spaced repetition from your weak spots': 'Répétition espacée sur tes points faibles',
        '⏱️ Speed Run Arena': '⏱️ Arène de vitesse',
        'Ten questions in sixty seconds': 'Dix questions en soixante secondes',
        '🕵️ Math Detective': '🕵️ Détective maths',
        'Follow the clues, crack the case': 'Suis les indices, résous l\u2019affaire',
        '🗺️ Story Quests': '🗺️ Quêtes narratives',
        'Three stages and a mini-boss': 'Trois étapes et un mini-boss',
        '🔢 Base Explorer': '🔢 Explorateur des bases',
        'Binary, octal and hexadecimal': 'Binaire, octal et hexadécimal',
        '🎨 Cosmetics Shop': '🎨 Boutique de cosmétiques',
        'Spend points on themes and frames': 'Dépense tes points en thèmes et cadres',
        '📄 Progress Report': '📄 Rapport de progression',
        'Printable summary of your journey': 'Résumé imprimable de ton parcours',

        /* Home page: achievements */
        'Achievements': 'Succès',
        '— badges unlock as you play.': '— les badges se débloquent en jouant.',
        'Open the full cabinet →': 'Ouvre la vitrine complète →',
        'Locked': 'Verrouillé',
        'First Steps': 'Premiers pas',
        'Complete your first mixed test.': 'Termine ton premier test mixte.',
        'Sharp Shooter': 'Tireur d\u2019élite',
        'Score at least 80% on a mixed test.': 'Obtiens au moins 80 % à un test mixte.',
        'Flawless': 'Sans faute',
        'Get every question right in one test.': 'Réussis toutes les questions d\u2019un test.',
        'Regular': 'Régulier',
        'Complete 10 mixed tests.': 'Termine 10 tests mixtes.',
        'On a Roll': 'En série',
        'Reach a 3-day daily streak.': 'Atteins une série quotidienne de 3 jours.',
        'Week Warrior': 'Guerrier de la semaine',
        'Reach a 7-day daily streak.': 'Atteins une série quotidienne de 7 jours.',
        'Boss Slayer': 'Tueur de boss',
        'Beat a boss battle with 80% or more.': 'Gagne un combat de boss avec 80 % ou plus.',
        'Lightning': 'Éclair',
        'Finish a boss battle in 90 seconds or less.': 'Termine un combat de boss en 90 secondes ou moins.',
        'Learner': 'Apprenant',
        'Mark 3 missed questions as reviewed.': 'Marque 3 questions ratées comme révisées.',
        'Skill Builder': 'Bâtisseur',
        'Master 3 topics (3 right in a row).': 'Maîtrise 3 sujets (3 bonnes réponses de suite).',
        'Speed Demon': 'Démon de vitesse',
        'Score 8 or more in a 60-second speed run.': 'Marque 8 points ou plus en un speed run de 60 secondes.',
        'Sleuth': 'Limier',
        'Solve 2 Math Detective cases.': 'Résous 2 affaires du Détective maths.',
        'Quest Complete': 'Quête accomplie',
        'Finish a story quest.': 'Termine une quête narrative.',
        'Secret Keeper': 'Gardien des secrets',
        'Find all 10 hidden digits.': 'Trouve les 10 chiffres cachés.',
        'Decorator': 'Décorateur',
        'Unlock 3 cosmetics.': 'Débloque 3 cosmétiques.',
        'New badge unlocked!': 'Nouveau badge débloqué !',
        'New badges unlocked!': 'Nouveaux badges débloqués !',

        /* Home page: hidden digits + daily done */
        'Hidden digit hunt:': 'Chasse aux chiffres cachés :',
        '— look for ✦ across the topic pages.': '— cherche ✦ sur les pages des sujets.',
        '✅ Done for today — come back tomorrow!': '✅ Terminé pour aujourd\u2019hui — reviens demain !'
    };

    /* Prefix matches for labels with live numbers after them */
    var FR_PREFIX = {
        'Streak:': 'Série :',
        'Score:': 'Score :',
        'Correct:': 'Correct :',
        'Memory score:': 'Score mémoire :',
        'Houses lit:': 'Maisons allumées :',
        'Found:': 'Trouvés :',
        'Matches:': 'Paires :',
        'Parts explored:': 'Parties explorées :',
        'Question 2 of 3:': 'Question 2 sur 3 :',
        '✅ Correct!': '✅ Correct !',
        '❌ Not quite.': '❌ Pas tout à fait.',
        '✅ Perfect!': '✅ Parfait !',
        /* Generator question lead-ins */
        'Calculate': 'Calcule',
        'What is': 'Quelle est la valeur de'
    };

    /* Placeholders (input hints) */
    var FR_PLACEHOLDER = {
        'Enter your answer': 'Entrez votre réponse',
        'How many blocks?': 'Combien de blocs ?',
        'Mass in kg': 'Masse en kg',
        'Your answer': 'Ta réponse',
        'Your estimate…': 'Ton estimation…',
        'Enter side length': 'Entrez la longueur du côté',
        'Type an expression…': 'Tape une expression…',
        'Example: sqrt(144) + 5! * 2': 'Exemple : sqrt(144) + 5! * 2'
    };

    /* Page titles */
    var FR_TITLE = {
        'IQ Math — Pi & Circles': 'IQ Math — Pi et cercles',
        'IQ Math — Manhattan Distance': 'IQ Math — Distance de Manhattan',
        'Finding Numbers — Solving for x: Simple Equations': 'Trouver les nombres — résoudre x : équations simples',
        'Pi Explorer — Circle Challenge': 'Explorateur Pi — le défi des cercles',
        'Beltmatic: Factorial Factory': 'Beltmatic : l\u2019usine à factorielles'
    };

    /* ---------- original text storage for perfect restoration ---------- */
    var originals = new Map(); // Text node -> original string, Element -> {attr, value}

    /* ---------- styles + the toggle (navbar bar, floating fallback) ---------- */
    var style = document.createElement('style');
    style.textContent =
        '#iq-translate-widget{position:fixed;bottom:18px;right:18px;z-index:99999;}' +
        '.iq-translate-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:none;cursor:pointer;' +
        'border-radius:50px;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;font-weight:800;font-size:0.95rem;' +
        'box-shadow:0 4px 14px rgba(0,0,0,0.25);transition:transform .2s;font-family:inherit;}' +
        '.iq-translate-btn:hover{transform:translateY(-2px);}' +
        /* Toggle inside the top bar, next to Home and Test. */
        '.nav-translate{display:flex;align-items:center;}' +
        '.nav-translate-btn{background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.4);' +
        'border-radius:50px;color:#fff;cursor:pointer;font-family:inherit;font-size:0.9rem;font-weight:800;' +
        'padding:5px 14px;transition:background .2s;white-space:nowrap;}' +
        '.nav-translate-btn:hover{background:rgba(255,255,255,0.32);}';
    document.head.appendChild(style);

    var button = null;

    /* Prefer the top bar: sit the toggle next to Home and Test. */
    var navList = document.querySelector('.nav-links');
    if (navList) {
        var item = document.createElement('li');
        item.className = 'nav-translate';
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'nav-translate-btn';
        button.title = 'Français / English';
        item.appendChild(button);
        navList.appendChild(item);
    } else {
        /* Pages without the site bar (standalone games) keep the floating button. */
        var widget = document.createElement('div');
        widget.id = 'iq-translate-widget';
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'iq-translate-btn';
        widget.appendChild(button);
        document.body.appendChild(widget);
    }

    function updateButton() {
        button.textContent = currentLang === 'fr' ? '🇬🇧 English' : '🇫🇷 Français';
    }
    updateButton();

    /* ---------- the translator ---------- */
    function isOurWidget(node) {
        var parent = node.parentElement;
        return !!parent &&
            (!!parent.closest('#iq-translate-widget') || !!parent.closest('.nav-translate'));
    }

    /* Special cases the dictionary cannot cover: live dates, weekday
     * letters and counters with changing numbers. */
    function translateSpecial(node, raw, key) {
        var parent = node.parentElement;
        if (!parent) return false;

        /* Daily challenge: the date line — render it in French with Intl. */
        if (parent.closest('.daily-date')) {
            originals.set(node, raw);
            try {
                node.nodeValue = new Date().toLocaleDateString('fr-FR', { weekday: 'long', month: 'long', day: 'numeric' });
            } catch (error) {
                node.nodeValue = raw;
            }
            return true;
        }

        /* Daily challenge: week strip letters — each dot keeps its date in
         * the title attribute, so the French weekday letter is exact. */
        var dayDot = parent.closest('.daily-day');
        if (dayDot && dayDot.title && parent.tagName === 'SMALL') {
            originals.set(node, raw);
            try {
                var dotDate = new Date(dayDot.title + 'T12:00:00');
                node.nodeValue = dotDate.toLocaleDateString('fr-FR', { weekday: 'narrow' });
            } catch (error) {
                node.nodeValue = raw;
            }
            return true;
        }

        /* 🔥 N day streak */
        var streak = key.match(/^🔥 (\d+) day streak$/);
        if (streak) {
            var n = parseInt(streak[1], 10);
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, '🔥 ' + n + (n > 1 ? ' jours de série' : ' jour de série'));
            return true;
        }

        /* 🛡️ N shield(s) */
        var shield = key.match(/^🛡️ (\d+) shields?$/);
        if (shield) {
            var c = parseInt(shield[1], 10);
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, '🛡️ ' + c + (c > 1 ? ' boucliers' : ' bouclier'));
            return true;
        }

        /* N / M topics mastered */
        var mastered = key.match(/^(\d+) \/ (\d+) topics mastered$/);
        if (mastered) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, mastered[1] + ' / ' + mastered[2] + ' sujets maîtrisés');
            return true;
        }

        /* N / M unlocked */
        var unlocked = key.match(/^(\d+) \/ (\d+) unlocked$/);
        if (unlocked) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, unlocked[1] + ' / ' + unlocked[2] + ' débloqués');
            return true;
        }

        /* N / M digits found */
        var digits = key.match(/^(\d+) \/ (\d+) digits found$/);
        if (digits) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, digits[1] + ' / ' + digits[2] + ' chiffres trouvés');
            return true;
        }

        /* Badge unlock dates: "Unlocked 2026-11-20" */
        var unlockedOn = key.match(/^Unlocked (\d{4}-\d{2}-\d{2})$/);
        if (unlockedOn) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, 'Débloqué le ' + unlockedOn[1]);
            return true;
        }

        /* 🥚 Hidden digit found: 7 (3/10) */
        var egg = key.match(/^🥚 Hidden digit found: (\d+) \((\d+)\/(\d+)\)$/);
        if (egg) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, '🥚 Chiffre caché trouvé : ' + egg[1] + ' (' + egg[2] + '/' + egg[3] + ')');
            return true;
        }

        return false;
    }

    function translateTextNode(node) {
        if (isOurWidget(node) || originals.has(node)) return;
        var raw = node.nodeValue;
        var key = raw.trim();
        if (!key) return;

        if (FR[key]) {
            originals.set(node, raw);
            node.nodeValue = raw.replace(key, FR[key]);
            return;
        }

        if (translateSpecial(node, raw, key)) {
            return;
        }

        for (var en in FR_PREFIX) {
            if (key.startsWith(en)) {
                originals.set(node, raw);
                node.nodeValue = raw.replace(en, FR_PREFIX[en]);
                return;
            }
        }
    }

    function translatePlaceholders(root) {
        if (!root.querySelectorAll) return;
        root.querySelectorAll('[placeholder]').forEach(function (el) {
            if (isOurWidget(el) || originals.has(el)) return;
            var value = el.getAttribute('placeholder');
            if (FR_PLACEHOLDER[value]) {
                originals.set(el, { attr: 'placeholder', value: value });
                el.setAttribute('placeholder', FR_PLACEHOLDER[value]);
            }
        });
    }

    function translateTree(root) {
        if (!root) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        while (walker.nextNode()) {
            translateTextNode(walker.currentNode);
        }
        translatePlaceholders(root);
    }

    function translateTitle() {
        if (!originals.has(document.head)) {
            originals.set(document.head, { attr: 'title', value: document.title });
        }
        if (FR_TITLE[document.title]) {
            document.title = FR_TITLE[document.title];
        }
    }

    function restoreTitle() {
        var stored = originals.get(document.head);
        if (stored && stored.attr === 'title') {
            document.title = stored.value;
        }
    }

    /* ---------- live observer: keeps dynamic game content translated ---------- */
    var observer = null;
    var pending = false;

    function translateNewNodes() {
        pending = false;
        translateTree(document.body);
        translateTitle();
    }

    function startObserver() {
        if (observer || !window.MutationObserver) return;
        observer = new MutationObserver(function () {
            if (currentLang !== 'fr' || pending) return;
            pending = true;
            setTimeout(translateNewNodes, 60);
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    function stopObserver() {
        if (observer) {
            observer.disconnect();
            observer = null;
        }
    }

    /* ---------- switch languages ---------- */
    function translatePage() {
        translateTree(document.body);
        translateTitle();
        startObserver();
    }

    function restorePage() {
        stopObserver();
        originals.forEach(function (original, node) {
            if (!node.isConnected) return;
            if (typeof original === 'string') {
                node.nodeValue = original;
            } else if (original.attr === 'placeholder') {
                node.setAttribute('placeholder', original.value);
            }
        });
        originals.clear();
        restoreTitle();
    }

    function setLanguage(lang) {
        currentLang = lang;
        try {
            localStorage.setItem(LANG_KEY, lang);
        } catch (error) {
            /* private mode: the choice lasts for this visit */
        }
        if (lang === 'fr') {
            translatePage();
        } else {
            restorePage();
        }
        updateButton();
    }

    button.addEventListener('click', function () {
        setLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });

    /* ---------- boot: apply the saved language ---------- */
    if (currentLang === 'fr') {
        translatePage();
    }
})();
