/* data.js — contenu des univers et des prestations (Direction B)
   Chaque univers porte une couleur « néon ». Utilisé par la page
   de détail (prestation.js). La landing porte son contenu en dur
   dans le HTML ; seules les couleurs y sont relues depuis le DOM. */

const UNIVERS = [
  {
    id: "team-building",
    t: "Team building & séminaires",
    who: "Entreprises",
    tag: "Cohésion",
    d: "Soudez vos équipes autour d'un même défi : on rit, on s'affronte, on coopère. L'Effet Mur encourage la communication, renforce la cohésion et révèle les talents de chacun.",
    points: ["1 mur interactif avec mode solo ou battle", "Classements, challenges et défis d'équipe", "Intérieur ou en extérieur"],
    neon: "#ff5c5c",
    img: "images/team-building.jpg"
  },
  {
    id: "evenements",
    t: "Événements & manifestations",
    who: "Organisateurs",
    tag: "Attraction",
    d: "Un point d'attraction visible de loin qui attire les regards, génère du passage et contribue à créer une ambiance conviviale tout au long de votre événement.",
    points: ["Visible de loin, capte immédiatement l'attention", "Flux de participants continu", "Personnalisation aux couleurs de votre événement"],
    neon: "#4da3ff",
    img: "images/evenements.jpg"
  },
  {
    id: "sport-sante",
    t: "Sport-santé & divertissement",
    who: "Collectivités",
    tag: "Mouvement",
    d: "Des défis interactifs mêlant mouvement, réflexion et rapidité, chacun participe à son rythme tout en prenant plaisir à relever de nouveaux challenges.",
    points: ["Jeux ludiques, tous niveaux", "Mesure des réflexes & scores", "Parfait pour des journées sport-santé"],
    neon: "#3ec98a",
    img: "images/sport-sante.jpg"
  },
  {
    id: "prevention",
    t: "Sensibilisation & prévention",
    who: "Collectivités",
    tag: "Message",
    d: "Faire passer un message qui reste, en s'amusant. Des défis sur-mesure pour aborder la sécurité routière ainsi que la sécurité au travail.",
    points: ["La pédagogie active par le jeu renforce la mémorisation", "Sensibilisation alcool, fatigue et distraction au volant", "Sensibilisation au port des EPI au travail"],
    neon: "#ffce3a",
    img: "images/sensibilisation.jpg"
  },
  {
    id: "prives",
    t: "Événements privés",
    who: "Particuliers",
    tag: "Fête",
    d: "Anniversaires, mariages, fêtes de famille : l'animation qui surprend tout le monde, des enfants aux grands-parents. Un souvenir collectif qui marque les esprits.",
    points: ["De 5 à 99 ans, accessible PMR", "Mise en place en quelques minutes", "Favorise les échanges entre les invités"],
    neon: "#b98cff",
    img: "images/evenements-prives.png"
  },
  {
    id: "marque",
    t: "Valorisation de marque",
    who: "Marques",
    tag: "Sur-mesure",
    d: "Un mur à vos couleurs et des jeux personnalisés pour marquer les esprits. Capture de leads, habillage et mécaniques de jeu pensées pour votre message.",
    points: ["Branding 100 % à vos couleurs", "Jeux & récompenses sur-mesure", "Collecte d'e-mails / leads"],
    neon: "#ff5cc8",
    img: "images/valorisation-marque.png"
  }
];

const PRESTATIONS = {
  "team-building": {
    tagline: "Fédérez vos équipes et créez une énergie collective mémorable.",
    intro: [
      "Offrez une expérience interactive qui va bien au-delà des présentations : élégante, engageante, pensée pour les entreprises qui veulent faire la différence.",
      "Du ballon de foot au ballon de hand, des jeux de réflexes à la mémorisation, vos équipes s'affrontent, rient et se challengent, tout en développant leurs soft skills."
    ],
    sections: [
      { h: "Une animation dynamique et fédératrice",
        p: "Le mur interactif crée une dynamique collective dès les premières minutes.",
        list: ["Interaction immédiate", "Défis rapides et fun"] },
      { h: "Développement des soft skills",
        p: "Chaque interaction devient une opportunité de développement professionnel, de manière ludique.",
        list: ["Communication : échanges fluides et efficaces", "Collaboration : travail en équipe et coordination", "Leadership : prise d'initiatives et gestion de groupe", "Créativité : résolution de défis et innovation", "Gestion du stress : défis ludiques et réactivité"] },
      { h: "Une expérience accessible à tous",
        p: "Peu importe le niveau ou le poste, tout le monde participe, tout le monde s'implique." },
      { h: "Un point central pour votre événement",
        list: ["Une animation moderne et originale", "Une expérience qui valorise vos équipes", "Développement des compétences clés dans un cadre ludique"] }
    ],
    ideal: { h: "Idéal pour tous vos événements professionnels", list: ["Séminaires et conférences", "Team building et ateliers collaboratifs", "Soirées corporate et événements clients", "Lancements de projets et journées stratégiques"] },
    closing: "Mobilisation immédiate, cohésion renforcée, résultats visibles : une expérience moderne et marquante pour votre entreprise.",
    gallery: ["images/gallery/team-building-1.webp", "images/gallery/team-building-2.webp"]
  },

  "evenements": {
    tagline: "Faites jouer, bouger et réagir votre public.",
    intro: [
      "Proposez une animation qui ne se contente pas d'attirer : elle fait participer, rire, se challenger… et revenir.",
      "Transformez un simple passage en une expérience ludique, dynamique et mémorable."
    ],
    sections: [
      { h: "Capter l'attention en quelques secondes",
        p: "Lumières, réactions, interactions… difficile de passer à côté. Résultat : plus de trafic, plus d'intérêt, plus d'opportunités." },
      { h: "Une animation qui s'adapte à votre événement",
        list: ["Jeux de précision, réflexes et mémoire", "Challenges ludiques et compétitifs", "Format personnalisable selon votre public et votre message"] },
      { h: "Faites participer tout le monde",
        p: "Intuitif et accessible en quelques secondes, le mur donne envie d'essayer… puis de rejouer.",
        list: ["Parties rapides (1 à 2 min) et dynamiques", "Solo ou en équipe", "Accessible à tous les âges"] },
      { h: "Marquez les esprits",
        p: "Le jeu crée de l'émotion, et l'émotion crée la mémorisation. Votre événement devient une expérience dont on parle, que l'on partage et dont on se souvient." },
      { h: "Une expérience à votre image",
        list: ["Visuels et couleurs de votre marque, messages personnalisés", "Scénarios de jeux adaptés à votre cible"] }
    ],
    ideal: { h: "Idéal pour tous vos événements", list: ["Salons et foires", "Festivals", "Fan zones", "Événements grand public"] },
    closing: "Un stand animé est un stand qui attire. Un stand interactif est un stand que l'on retient.",
    gallery: ["images/gallery/evenements-1.webp", "images/gallery/evenements-2.webp"]
  },

  "sport-sante": {
    tagline: "Bouger, stimuler, s'amuser… en toute simplicité.",
    intro: [
      "Offrez une activité qui allie mouvement, plaisir et stimulation cognitive.",
      "Le mur interactif transforme l'exercice en jeu, et favorise l'engagement naturel de tous les publics, quel que soit l'âge et les capacités."
    ],
    sections: [
      { h: "Une activité ludique aux bénéfices concrets",
        p: "Faire bouger sans contrainte, en sollicitant le corps et l'esprit.",
        list: ["Coordination et motricité", "Réflexes et réactivité", "Mémoire et stimulation cognitive"] },
      { h: "Adaptée aux structures éducatives et médico-sociales",
        p: "Une solution inclusive qui valorise la participation, quel que soit le niveau d'autonomie.",
        list: ["Centres de loisirs, écoles et structures éducatives", "EHPAD et résidences seniors", "Établissements médico-sociaux"] },
      { h: "Favorisez le mouvement et le bien-être",
        list: ["Encourager la mise en mouvement", "Lutter contre la sédentarité", "Stimuler les capacités cognitives en douceur", "Renforcer le lien social à travers l'activité"] },
      { h: "Une expérience engageante et rassurante",
        p: "Chacun participe à son rythme, sans pression, dans un cadre ludique et bienveillant.",
        list: ["Prise en main rapide", "Consignes intuitives", "Progression adaptée à chacun"] },
      { h: "Une solution personnalisable",
        list: ["Niveau de difficulté ajustable", "Jeux orientés mémoire, réflexes ou motricité"] }
    ],
    ideal: { h: "Idéal pour", list: ["Centres de loisirs et écoles", "EHPAD et résidences seniors", "Journées sport-santé", "Établissements médico-sociaux"] },
    closing: "Une animation qui combine plaisir, utilité et valorisation des participants.",
    gallery: ["images/gallery/sport-sante-1.webp", "images/gallery/sport-sante-2.webp"]
  },

  "prevention": {
    tagline: "Faites passer vos messages autrement. Marquez les esprits durablement.",
    intro: [
      "Offrez à votre public bien plus qu'un simple rappel des règles : une expérience interactive et immersive qui transforme la prévention en moment fort.",
      "Grâce à notre mur interactif, chaque message devient une action, chaque interaction renforce la mémorisation."
    ],
    sections: [
      { h: "Captez l'attention immédiatement",
        p: "Dans un contexte où les messages de sécurité sont souvent répétés (sécurité routière, sécurité au travail…), il devient essentiel de se démarquer. Le mur interactif attire, intrigue et donne envie de participer : il capte instantanément l'attention de vos collaborateurs, élèves ou participants." },
      { h: "Une pédagogie active et impactante",
        p: "L'apprentissage passe par l'action. Nous adaptons les contenus selon vos objectifs :",
        list: ["Réflexes face aux dangers (temps de réaction)", "Sensibilisation aux risques routiers (alcool et téléphone)", "Mise en avant du port des EPI (lunettes, gants, chaussures de sécurité…)", "Défis et challenges personnalisés avec mises en situation concrètes"] },
      { h: "Créez de l'émotion pour ancrer les bons réflexes",
        p: "L'interaction, le jeu et le challenge génèrent engagement et mémorisation. Résultats :",
        list: ["Une meilleure assimilation des règles", "Une prise de conscience plus forte", "Une implication naturelle des participants"] }
    ],
    ideal: { h: "Une solution adaptée à vos enjeux", list: ["Auto-écoles et centres de formation", "Stages de récupération de points", "Entreprises (sécurité au travail, EPI)", "Assureurs et campagnes de prévention", "Événements de sensibilisation"] },
    closing: "Transformez vos actions de prévention en expériences ludiques et professionnelles.",
    gallery: ["images/gallery/prevention-1.webp", "images/gallery/prevention-2.webp"]
  },

  "prives": {
    tagline: "Faites vibrer vos invités. Créez des souvenirs qui restent.",
    intro: [
      "Parce que les plus beaux événements ne se racontent pas… ils se vivent.",
      "Avec notre mur interactif, transformez votre moment en une expérience festive, pleine d'énergie, de rires et d'émotions."
    ],
    sections: [
      { h: "Une ambiance qui prend vie",
        p: "Dès les premières minutes, la magie opère. Les lumières s'allument, les premiers défis commencent… Les invités s'approchent, testent, rient, se challengent. L'ambiance monte naturellement, les barrières tombent et les souvenirs se créent." },
      { h: "Des moments de partage authentiques",
        p: "Des défis entre amis ou en famille autour d'une quarantaine de jeux : ballons, sport, mémorisation et réflexe." },
      { h: "Une expérience pour tous",
        p: "Petits, grands, sportifs ou non… tout le monde trouve sa place. Le mur s'adapte aux enfants comme aux adultes, ce qui crée une vraie connexion entre vos invités." },
      { h: "L'animation qui fait la différence",
        p: "Vous voulez un événement dont on parle encore après ?",
        list: ["Une animation originale", "Une énergie contagieuse", "Une expérience interactive"] }
    ],
    ideal: { h: "Pour tous vos plus beaux moments", list: ["Mariages remplis d'émotions", "Anniversaires inoubliables", "Départs à la retraite festifs", "Soirées privées pleines de vie"] },
    closing: "Offrez plus qu'un événement, offrez une expérience que vos invités n'oublieront jamais.",
    gallery: ["images/gallery/prives-1.webp", "images/gallery/prives-2.webp"]
  },

  "marque": {
    tagline: "Faites vivre votre marque. Marquez les esprits. Créez de l'expérience.",
    intro: [
      "Offrez à votre public bien plus qu'une animation : une expérience interactive et mémorable qui met votre marque au centre de l'attention.",
      "Grâce à notre mur interactif, transformez chaque interaction en moment fort, engageant et différenciant."
    ],
    sections: [
      { h: "Captez l'attention immédiatement",
        p: "Dans un environnement saturé (salons, événements, opérations marketing), il faut se démarquer en quelques secondes. Le mur interactif attire, intrigue et donne envie de participer : il crée un point d'attraction puissant autour de votre stand ou de votre événement." },
      { h: "Une expérience 100 % à votre image",
        p: "Votre marque devient le cœur du jeu. Nous personnalisons l'animation selon votre identité :",
        list: ["Couleurs de votre entreprise, logo intégré", "Contenus et messages personnalisés", "Scénarios adaptés à votre campagne"] },
      { h: "Créez de l'émotion, et donc de la mémorisation",
        p: "Le jeu, le challenge et l'interaction génèrent du plaisir, de la surprise et de la compétition. Votre marque est associée à une expérience positive et mémorable, et c'est exactement ce qui fait la différence." },
      { h: "Un véritable levier marketing",
        list: ["Augmente le temps passé sur votre stand", "Favorise l'interaction avec vos équipes", "Génère du bouche-à-oreille", "Attire tous les publics, sans exception", "Renforce votre image moderne et innovante"] }
    ],
    ideal: { h: "Idéal pour booster vos opérations", list: ["Stands de salon", "Activations marketing", "Lancements de produits", "Événements promotionnels", "Animations commerciales"] },
    closing: "Ne vous contentez plus d'être visible : devenez incontournable.",
    gallery: ["images/gallery/marque-1.webp", "images/gallery/marque-2.webp"]
  }
};
