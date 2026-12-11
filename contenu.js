/* =====================================================================
   CONTENU DU VOYAGE
   ---------------------------------------------------------------------
   Tout le texte, les prix, les liens et les photos du site sont ici.
   Pour un nouveau voyage : copie le site, change ce fichier et les
   photos du dossier img/, c'est tout. Le reste (index.html, app.js,
   style.css) n'a pas besoin d'être touché.

   - Les textes peuvent contenir <b>gras</b>.
   - Les prix sont des nombres, sans « € ».
   - Les photos sont des chemins vers le dossier img/.
   ===================================================================== */

window.VOYAGE = {

  /* ---------- En-tête ---------- */
  titre: "Marrakech 2027",
  sousTitre: "Maroc",
  dates: "7 → 14 mai 2027",
  description: "Une semaine à Marrakech, du 7 au 14 mai 2027, entre amis.",
  depart: "2027-05-07T09:00:00+01:00",           // pour le compte à rebours
  photoAccueil: { src: "img/hero.jpg", alt: "Coucher de soleil sur la médina de Marrakech" },

  /* ---------- L'idée ---------- */
  idee: {
    intro: "Une semaine tranquille entre amis : une grande villa avec piscine comme camp de base, et quatre ambiances à portée de main.",
    cartes: [
      { titre: "La villa",  texte: "Piscine, terrasse, de la place pour tout le monde. On rentre toujours au même endroit.", photo: "img/idee-villa.jpg" },
      { titre: "La médina", texte: "Les souks, les rooftops, la place Jemaa el-Fna le soir. Le vrai Marrakech.", photo: "img/idee-medina.jpg" },
      { titre: "Le désert", texte: "Une soirée à Agafay, sous les étoiles, avec le dîner servi au camp. Transport organisé depuis la villa.", photo: "img/idee-desert.jpg" },
      { titre: "Le reste",  texte: "Hammam, jardin Majorelle, vallée de l'Ourika. Et des journées tranquilles à la piscine.", photo: "img/idee-reste.jpg" }
    ]
  },

  /* ---------- Villas ----------
     prix = prix total du séjour. alerte = point à vérifier (facultatif). */
  villas: {
    intro: "6 villas de notre liste Airbnb « Marrakech, Maroc 2027 », libres du 7 au 14 mai 2027, avec piscine et pour plus de 12 personnes. De la moins chère à la plus chère.",
    aSavoir: "4 villas accueillent 16 personnes ou plus. Les 2 autres s'arrêtent à 13 ou 14 personnes : elles ne marchent que si le groupe reste petit. Les points à vérifier sont signalés en orange sur chaque fiche.",
    note: "Prix « au total » affichés par Airbnb du 7 au 14 mai 2027 (pour 15 voyageurs, ou 13–14 pour les villas plus petites), relevés le 11 décembre 2026 : ils peuvent bouger.",
    liste: [
      { nom: "Villa Izia", badge: "💶 La moins chère", photo: "img/villa-izia.jpg",
        tags: ["6 chambres", "14 voyageurs max", "Piscine chauffée"], prix: 2727,
        texte: "Grand jardin paysager de 2 500 m² et piscine chauffée de 10 × 6 m, au calme. 4,7/5.",
        alerte: "14 personnes maximum, et à 13 km du centre, sur la route de Fès.",
        lien: "https://www.airbnb.fr/rooms/1449161327187098235?adults=14&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa de luxe privée à Argan Golf", badge: "⛳ Resort de golf", photo: "img/villa-argan-luxe.jpg",
        tags: ["5 chambres", "16 voyageurs", "Piscine", "Salle de sport"], prix: 3444,
        texte: "Dans un complexe de golf sécurisé, à 10 min du centre et près de l'aéroport. 8 grands lits doubles. 5/5.",
        lien: "https://www.airbnb.fr/rooms/1813919795109458739?adults=15&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa luxueuse, 7 chambres, piscine et hammam", badge: "🛁 Hammam privé", photo: "img/villa-7-chambres.jpg",
        tags: ["7 chambres", "16 voyageurs", "Piscine", "Hammam"], prix: 3703,
        texte: "Grands espaces de vie ouverts sur l'extérieur, 7 chambres et 6 salles de bain.",
        lien: "https://www.airbnb.fr/rooms/1048069705465887828?adults=15&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Kasori", badge: "⭐ La mieux notée", photo: "img/villa-kasori.jpg",
        tags: ["5 suites", "13 voyageurs max", "Piscine chauffée", "Hammam"], prix: 4049,
        texte: "Villa contemporaine au golf d'Amelkis, à 10 min de la médina. Hammam et salle de sport. 4,98/5.",
        alerte: "13 personnes maximum.",
        lien: "https://www.airbnb.fr/rooms/1541347006838398798?adults=13&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa piscine chauffée, jacuzzi et personnel", badge: "👥 La plus grande", photo: "img/villa-jacuzzi.jpg",
        tags: ["7 chambres", "21 voyageurs", "Piscine chauffée", "Jacuzzi"], prix: 5734,
        texte: "Jardins, jacuzzi et 7,5 salles de bain. La seule qui suffit si on est 18 à 20. 4,77/5.",
        alerte: "Personnel sur place : vérifier ce qui est compris.",
        lien: "https://www.airbnb.fr/rooms/1534992846711174984?adults=15&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Oasis Villa", badge: "👨‍🍳 Chef privé", photo: "img/villa-oasis.jpg",
        tags: ["6 chambres", "16 voyageurs", "Piscine", "Cinéma"], prix: 5936,
        texte: "À quelques minutes du centre, avec chef privé, femme de chambre et salle de cinéma. 4,88/5.",
        alerte: "Personnel complet : vérifier ce qui est compris dans le prix.",
        lien: "https://www.airbnb.fr/rooms/1430463654530236475?adults=15&check_in=2027-05-07&check_out=2027-05-14" }
    ]
  },

  /* ---------- Programme ----------
     Un créneau nommé "En option" s'affiche dans une autre couleur. */
  programme: {
    intro: "Huit jours entre souks, piscine, montagne et désert : de quoi tout voir sans jamais courir.",
    rappel: "<b>Rien n'est figé.</b> Ce programme est une proposition, pas un planning définitif : il bougera selon les envies du groupe, la météo et la forme de chacun. Personne n'est obligé de tout faire, et chaque idée est la bienvenue avant ou pendant le voyage. Les activités marquées « en option » sont à voter.",
    jours: [
      { court: "Ven 7", titre: "On pose les valises", date: "Vendredi 7 mai", creneaux: [
        ["Journée", "Arrivées échelonnées à Marrakech-Ménara. Les premiers récupèrent les voitures de location et font les courses pour la semaine : fruits, pain, thé à la menthe, de quoi tenir les apéros."],
        ["Fin d'après-midi", "Découverte de la villa, choix des chambres, premier plongeon. On sent déjà la chaleur douce de mai et l'odeur des orangers."],
        ["Soir", "Dîner simple à la villa, tous autour de la table pour la première fois, et on traîne au bord de la piscine sous les étoiles."]
      ]},
      { court: "Sam 8", titre: "Plongée dans la médina", date: "Samedi 8 mai", creneaux: [
        ["Matin", "Grasse matinée et long petit-déjeuner : msemmen, miel, jus d'orange pressé."],
        ["Après-midi", "Direction la médina : on se perd dans les souks, entre épices, lanternes, cuir et babouches. On s'entraîne à négocier, sans se presser, et on fait une pause thé dans un café caché."],
        ["Fin d'après-midi", "Coucher de soleil depuis un rooftop, pendant que la place Jemaa el-Fna s'allume en contrebas."],
        ["Soir", "Dîner sur la terrasse, puis balade sur la place : musiciens gnaoua, conteurs, stands de grillades et jus frais."]
      ]},
      { court: "Dim 9", titre: "Couleurs et farniente", date: "Dimanche 9 mai", creneaux: [
        ["Matin", "Jardin Majorelle tôt, avant la foule : le bleu électrique, les cactus géants, le calme. Puis café et boutiques dans le quartier Guéliz."],
        ["Après-midi", "Retour à la villa : piscine, transats, sieste, musique. Rien d'autre au programme."],
        ["Soir", "Soirée à la villa : on cuisine ensemble, jeux, playlist et longues discussions."]
      ]},
      { court: "Lun 10", titre: "Bol d'air dans l'Atlas", date: "Lundi 10 mai", creneaux: [
        ["Matin", "Un chauffeur vient nous chercher à la villa pour la vallée de l'Ourika (environ 1 h). On laisse les voitures : la route grimpe, les villages berbères apparaissent, l'air devient frais."],
        ["Midi", "Déjeuner les pieds presque dans la rivière : tajine sur une terrasse au bord de l'eau."],
        ["Après-midi", "Petite rando vers les cascades, pour ceux qui veulent. Les autres profitent de la rivière à l'ombre."],
        ["En option", "Accrobranche et tyroliennes au pied de l'Atlas, pour les plus aventureux."],
        ["Soir", "Retour à Marrakech et dîner en ville."]
      ]},
      { court: "Mar 11", titre: "Hammam et douceur", date: "Mardi 11 mai", creneaux: [
        ["Matin", "Hammam en petits groupes : vapeur, gommage au savon noir, massage. On en ressort tout neuf."],
        ["Après-midi", "Temps libre : piscine, shopping, ou une deuxième tournée dans les souks pour ceux qui n'ont pas fini leurs achats."],
        ["Soir", "Grand barbecue à la villa : brochettes, salades marocaines, et la soirée qui s'étire."]
      ]},
      { court: "Mer 12", titre: "Nuit dans le désert", date: "Mercredi 12 mai", creneaux: [
        ["Matin", "Matinée tranquille à la villa, on prépare un petit sac pour la nuit."],
        ["Après-midi", "Transfert organisé vers le désert d'Agafay (environ 45 min), les voitures restent à la villa : un paysage lunaire de collines de pierre, avec l'Atlas en toile de fond."],
        ["En option", "Quad ou balade à dos de dromadaire avant le coucher du soleil."],
        ["Soir", "Coucher de soleil sur les dunes de pierre, dîner au camp, feu, musique, puis une nuit sous tente avec un ciel plein d'étoiles."]
      ]},
      { court: "Jeu 13", titre: "Dernière soirée", date: "Jeudi 13 mai", creneaux: [
        ["Matin", "Lever de soleil sur le désert pour les courageux, petit-déjeuner au camp, puis transfert retour à la villa et plongeon."],
        ["Après-midi", "Derniers souvenirs dans la médina : épices, céramiques, un tapis pour les plus motivés."],
        ["Soir", "Un bon restaurant tous ensemble, puis dernière soirée à la villa : photos, souvenirs et un dernier bain de minuit."]
      ]},
      { court: "Ven 14", titre: "Retour", date: "Vendredi 14 mai", creneaux: [
        ["Matin", "Petit-déjeuner, rangement de la villa et remise des clés."],
        ["Journée", "Retour des voitures et vols échelonnés. On repart bronzés, avec des épices plein la valise et l'envie de revenir."]
      ]}
    ]
  },

  /* ---------- Activités ----------
     tiktok = mots de la recherche TikTok. prix = estimation par personne (0 = gratuit).
     coche = cochée par défaut dans le budget. */
  activites: {
    intro: "Pour voir à quoi ça ressemble en vrai : chaque carte ouvre des vidéos TikTok de l'activité.",
    note: "Les liens ouvrent une recherche TikTok : les vidéos proposées changent avec le temps.",
    liste: [
      { nom: "Souks de la médina", texte: "Ruelles, épices, artisans : le cœur de Marrakech.", tiktok: "souks médina Marrakech", prix: 0, coche: true },
      { nom: "Place Jemaa el-Fna le soir", texte: "Stands, musiciens, conteurs : la place s'anime à la nuit.", tiktok: "Jemaa el Fna nuit", prix: 0, coche: true },
      { nom: "Dîner sur un rooftop", texte: "Vue sur la médina au coucher du soleil.", tiktok: "rooftop Marrakech", prix: 30, coche: true },
      { nom: "Jardin Majorelle", texte: "Le bleu Majorelle, les cactus et le quartier Guéliz.", tiktok: "Jardin Majorelle", prix: 17, coche: true },
      { nom: "Vallée de l'Ourika", texte: "Montagne, cascades et air frais à une heure de la ville, en excursion avec chauffeur.", tiktok: "vallée Ourika cascades", prix: 30, coche: true },
      { nom: "Hammam et spa", texte: "Gommage au savon noir et détente en petits groupes.", tiktok: "hammam Marrakech", prix: 40, coche: true },
      { nom: "Désert d'Agafay", texte: "Transfert, coucher de soleil, dîner et nuit sous tente.", tiktok: "désert Agafay camp", prix: 90, coche: true },
      { nom: "Quad ou dromadaire à Agafay", texte: "En option, avant le dîner au camp.", tiktok: "quad Agafay", prix: 40, coche: false },
      { nom: "Accrobranche dans l'Atlas", texte: "Parcours dans les arbres et tyroliennes au pied de l'Atlas, par exemple aux Terres d'Amanar (~45 min de Marrakech). Proposé, à voter.", tiktok: "accrobranche Marrakech", prix: 35, coche: false }
    ]
  },

  /* ---------- Vols ---------- */
  vols: {
    intro: "Chacun réserve et paie son propre vol, au départ de Paris. Pense à viser une arrivée et un retour proches des horaires du groupe.",
    note: "Prix indicatifs pour un aller le 7 mai et un retour le 14 mai 2027 : à vérifier et à réserver tôt, les prix montent vite.",
    liste: [
      { depart: "Paris CDG",  compagnie: "KLM (escale Amsterdam)", prix: 140, lien: "https://www.skyscanner.fr/transport/vols/cdg/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" },
      { depart: "Beauvais",   compagnie: "Ryanair",          prix: 174, lien: "https://www.skyscanner.fr/transport/vols/pari/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" },
      { depart: "Paris Orly", compagnie: "Vueling",          prix: 182, lien: "https://www.skyscanner.fr/transport/vols/ory/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" },
      { depart: "Paris Orly", compagnie: "Transavia",        prix: 185, lien: "https://www.skyscanner.fr/transport/vols/ory/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" },
      { depart: "Paris CDG",  compagnie: "EasyJet",          prix: 195, lien: "https://www.skyscanner.fr/transport/vols/pari/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" },
      { depart: "Paris CDG",  compagnie: "Royal Air Maroc",  prix: 212, lien: "https://www.skyscanner.fr/transport/vols/cdg/rak/270507/270514/?adultsv2=1&cabinclass=economy&rtn=1" }
    ]
  },

  /* ---------- Voitures ----------
     prix = prix de location pour la semaine. essence = estimation par voiture. */
  voitures: {
    intro: "3 à 5 voitures de 5 places, récupérées à l'aéroport de Marrakech le 7 mai et rendues le 14. Voici les catégories à comparer, avec les prix les plus bas trouvés pour ces dates.",
    aSavoir: "Conducteurs de 21 ans et plus, avec le permis depuis au moins 2 ans. Les voitures servent pour l'aéroport, la ville et les courses : on ne les prend pas pour l'Ourika ni pour Agafay, où le transport est organisé. Les prix affichés n'incluent ni l'essence (compter environ 30 € par voiture pour la semaine) ni l'assurance tous risques, et une caution est bloquée sur la carte du conducteur.",
    note: "Prix « dès » relevés sur Kayak le 10 décembre 2026, pour une prise à l'aéroport le 7 mai à 10 h et un retour le 14 mai à 10 h. Ils peuvent bouger : à réserver avec annulation gratuite.",
    essence: 30,
    nombreParDefaut: 4,
    liste: [
      { nom: "Citadine", modele: "Hyundai i10, Fiat Panda ou similaire", places: "5 places · 1 grande valise", prix: 70, badge: "💶 La moins chère",
        texte: "Parfaite pour la ville et les petits trajets. Juste pour les bagages de 5.",
        lien: "https://www.kayak.fr/cars/RAK/2027-05-07-10h/2027-05-14-10h?sort=price_a&fs=carclass=SMALL" },
      { nom: "Compacte", modele: "Dacia Sandero ou similaire", places: "5 places · 2 grandes valises", prix: 77, badge: "👍 Bon compromis",
        texte: "Le bon compromis : un peu plus de coffre pour le même prix ou presque.",
        lien: "https://www.kayak.fr/cars/RAK/2027-05-07-10h/2027-05-14-10h?sort=price_a" },
      { nom: "SUV compact", modele: "Dacia Sandero Stepway ou similaire", places: "5 places · 3 grandes valises", prix: 130, badge: "🧳 Plus de coffre",
        texte: "Plus haute, plus de coffre : pratique pour les grosses courses et les valises.",
        lien: "https://www.kayak.fr/cars/RAK/2027-05-07-10h/2027-05-14-10h?sort=price_a&fs=carclass=SUV" },
      { nom: "SUV intermédiaire", modele: "Renault Arkana ou similaire", places: "5 places · 3 grandes valises", prix: 200, badge: "✨ Le plus confortable",
        texte: "Le plus confortable pour les longs trajets, avec la clim qui suit.",
        lien: "https://www.kayak.fr/cars/RAK/2027-05-07-10h/2027-05-14-10h?sort=price_a&fs=carclass=SUV" }
    ]
  },

  /* ---------- Budget ---------- */
  budget: {
    personnesParDefaut: 15,
    note: "Prix des villas et vols : relevés sur Airbnb et Skyscanner. Voitures : prix Kayak + essence estimée, sans assurance. Activités : estimations à confirmer. Repas et assurance non comptés."
  },

  /* ---------- Infos pratiques ---------- */
  pratique: [
    { titre: "Réponse & acompte", texte: "Réponse ferme attendue début janvier 2027. Un acompte sera demandé pour réserver la villa en février." },
    { titre: "Désistement", texte: "<b>Aucun remboursement</b> en cas de désistement. Si tu ne peux plus venir, ta part reste due, sauf si tu trouves quelqu'un pour te remplacer." },
    { titre: "Passeport", texte: "<b>Passeport obligatoire</b>, valide pendant tout le séjour (idéalement encore 6 mois après le retour). Vérifie-le dès maintenant pour avoir le temps de le refaire si besoin." },
    { titre: "Venir accompagné", texte: "Tu peux venir avec <b>une personne de plus</b>, à condition qu'elle soit sérieuse et motivée par le voyage, tant qu'on ne dépasse pas <b>18 à 20 personnes</b> au total. Préviens-nous avant de répondre au formulaire, pour qu'on puisse caler la villa et les voitures." },
    { titre: "Voitures", texte: "3 à 5 voitures de 5 places, pas de minibus. Conducteurs de 21 ans et plus, permis depuis au moins 2 ans." },
    { titre: "Vols", texte: "Réservation en mars 2027, chacun de son côté. Vise des horaires proches de ceux du groupe." },
    { titre: "Dernière soirée", texte: "Le 13 mai : souvenirs, un bon restaurant, et on profite de la villa plutôt que d'enchaîner les activités." }
  ],

  /* ---------- Qui vient ? ---------- */
  reponse: {
    texte: "Réponds en 30 secondes : oui, peut-être, ou non. Ça nous permet de caler la taille de la villa et des voitures. Les réponses arrivent directement dans Tally.",
    formulaire: "https://tally.so/r/layRPp",
    integre: "https://tally.so/embed/layRPp?alignLeft=1&hideTitle=1&transparentBackground=1"   // formulaire affiché dans la page (laisser "" pour juste un bouton)
  }
};
