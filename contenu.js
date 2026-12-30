/* =====================================================================
   CONTENU DU VOYAGE
   ---------------------------------------------------------------------
   Tout le texte, les liens et les photos du site sont ici.
   Les prix des villas et des vols du jour sont dans prix.js, qui passe avant.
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
  description: "Une semaine à Marrakech, du 7 au 14 mai 2027.",
  depart: "2027-05-07T09:00:00+01:00",           // pour le compte à rebours
  photoAccueil: { src: "img/hero.jpg", alt: "Coucher de soleil sur la médina de Marrakech" },

  /* ---------- Les 3 choses à faire ---------- */
  etapes: [
    { titre: "Vote pour la villa", texte: "Dis oui ou non sur les villas qui te plaisent.", lien: "#villa", bouton: "Voir les villas" },
    { titre: "Regarde ton budget", texte: "Choisis ta villa et ton vol, le total se calcule tout seul.", lien: "#budget", bouton: "Calculer" },
    { titre: "Dis-nous si tu viens", texte: "Oui, peut-être ou non : 30 secondes.", lien: "#rsvp", bouton: "Répondre" }
  ],

  /* ---------- L'idée ---------- */
  idee: {
    intro: "Une semaine tranquille : une grande villa avec piscine comme camp de base, et quatre ambiances à portée de main.",
    cartes: [
      { titre: "La villa",  texte: "Piscine, terrasse, de la place pour tout le monde. On rentre toujours au même endroit.", photo: "img/idee-villa.jpg" },
      { titre: "La médina", texte: "Les souks, les rooftops, la place Jemaa el-Fna le soir. Le vrai Marrakech.", photo: "img/idee-medina.jpg" },
      { titre: "Le désert", texte: "Une nuit à Agafay, sous les étoiles, avec le dîner servi au camp. Transport organisé depuis la villa.", photo: "img/idee-desert.jpg" },
      { titre: "Le reste",  texte: "Hammam, jardin Majorelle, vallée de l'Ourika. Et des journées tranquilles à la piscine.", photo: "img/idee-reste.jpg" }
    ]
  },

  /* ---------- Villas ----------
     pers = taille de groupe affichée. max = voyageurs maximum. tarifs = prix total relevé selon le nombre de voyageurs. alerte = point à vérifier (facultatif). */
  villas: {
    liste: [
      { nom: "Magnifique villa : piscine, hammam & jacuzzi", badge: "👥 Pour 10 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1441997579299378688/original/04692b05-bd3e-4d79-8e57-7e297873552f.png",
        tags: ["5 chambres","10 voyageurs max","Piscine","Hammam","Jacuzzi"], max: 10, tarifs: { 10: 2715 }, pers: 10,
        texte: "Villa avec piscine, hammam et jacuzzi, à environ 25 minutes de la ville. 4,68/5.",
        alerte: "Prévoir un taxi fiable : la ville est à 25 minutes.",
        groupes: [["10 personnes","✅ 2 715 €"],["12 personnes","❌ 10 max"],["Plus de 12","❌ 10 max"]],
        lien: "https://www.airbnb.fr/rooms/1441997579299378688?adults=10&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "« JARA » Villa, aux portes de Marrakech", badge: "🥇 Top 1 · pour 10 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1526031745481039934/original/5eeb7fd8-9817-4891-9ac4-e52d4c953e52.jpeg",
        tags: ["5 chambres","10 voyageurs max"], max: 10, tarifs: { 10: 3324 }, pers: 10,
        texte: "À 10 minutes de la médina, à deux pas des golfs Noria, Royal Palm et Samanah, et à 15 minutes de l'aéroport. 4,75/5.",
        alerte: "Lits superposés dans la chambre 5.",
        groupes: [["10 personnes","✅ 3 324 €"],["12 personnes","❌ 10 max"],["Plus de 12","❌ 10 max"]],
        lien: "https://www.airbnb.fr/rooms/1526031745481039934?adults=10&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "ARIA, villa d'exception, 5 suites", badge: "🥈 Top 2 · pour 10 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1606091149614059072/original/b2236d95-33e8-4c18-bc06-e7309ac1c2c5.jpeg",
        tags: ["5 chambres","11 voyageurs max"], max: 11, tarifs: { 10: 3765 }, pers: 10,
        texte: "Villa d'exception de 1 300 m² imaginée par un architecte de renom, avec 5 suites. 5,0/5.",
        alerte: "",
        groupes: [["10 personnes","✅ 3 765 €"],["12 personnes","❌ 11 max"],["Plus de 12","❌ 11 max"]],
        lien: "https://www.airbnb.fr/rooms/1606091149614059072?adults=10&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Lotissement privé et sécurisé, piscine chauffée, personnel complet", badge: "🥉 Top 3 · pour 10 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1552392003819381320/original/ee9ecdda-01f8-4493-8158-a04b2bb33512.jpeg",
        tags: ["5 chambres","12 voyageurs max","Piscine chauffée","Personnel complet"], max: 12, tarifs: { 10: 4239, 12: 4519 }, pers: 10,
        texte: "Dans un lotissement privé et sécurisé à Chrifia, en dehors de la médina. 4,59/5.",
        alerte: "Personnel complet : vérifier ce qui est compris dans le prix.",
        groupes: [["10 personnes","✅ 4 239 €"],["12 personnes","✅ 4 519 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1552392003819381320?adults=10&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa avec piscine et padel privé", badge: "🎾 Padel privé · pour 12 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1810170264740377199/original/f0125618-d279-4429-8ff8-1594f9548fa1.jpeg",
        tags: ["5 chambres","12 voyageurs max","Piscine","Padel privé"], max: 12, tarifs: { 10: 3100, 12: 3100 }, pers: 12,
        texte: "Sur la route de l'Ourika, à moins de 20 minutes du centre de Marrakech. 5,0/5.",
        alerte: "",
        groupes: [["10 personnes","✅ 3 100 €"],["12 personnes","✅ 3 100 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1810170264740377199?adults=12&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Signature, 6 suites, piscine chauffée et hammam", badge: "👥 Pour 12 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1710150898631709812/original/3bd2cd6e-3825-4d74-8185-5eccdda1ab09.jpeg",
        tags: ["6 chambres","10 voyageurs max","Piscine chauffée","Hammam"], max: 10, tarifs: { 10: 3367 }, pers: 10,
        texte: "Villa entièrement privée, avec conciergerie joignable 24h/24. 5,0/5.",
        alerte: "La médina est à environ 90 minutes à pied : prévoir voiture ou taxi.",
        groupes: [["10 personnes","✅ 3 348 €"],["12 personnes","✅ 3 348 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1710150898631709812?adults=10&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Awal, 6 suites, piscine chauffée et jacuzzi", badge: "🥇 Top 1 · pour 12 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1NTcyMDA4MzkxNjQ1NTMwNA==/original/95842d43-78a8-4dd0-9c74-38be62a6a926.jpeg",
        tags: ["6 chambres","12 voyageurs max","Piscine chauffée","Jacuzzi"], max: 12, tarifs: { 10: 4200, 12: 4200 }, pers: 12,
        texte: "À environ 20 minutes du centre en voiture. 4,33/5.",
        alerte: "Voiture indispensable. Note la plus basse de la liste (4,33).",
        groupes: [["10 personnes","✅ 4 200 €"],["12 personnes","✅ 4 200 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1355720083916455304?adults=12&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Argan Golf, piscine chauffable, 6 suites", badge: "🥈 Top 2 · pour 12 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1692689686080301167/original/6978dac8-692e-44a2-9872-665a6751ab8c.jpeg",
        tags: ["6 chambres","12 voyageurs max","Piscine chauffable","Golf"], max: 12, tarifs: { 10: 4231, 12: 4231 }, pers: 12,
        texte: "À 10 minutes de l'aéroport et 15 minutes du centre-ville. 5,0/5.",
        alerte: "Piscine « chauffable » : vérifier si le chauffage est compris.",
        groupes: [["10 personnes","✅ 4 231 €"],["12 personnes","✅ 4 231 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1692689686080301167?adults=12&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Fadoua", badge: "🎬 Cinéma privé", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1670252444721789062/original/36d5fe13-d1d3-41d4-a586-57b491194c43.jpeg",
        tags: ["6 chambres", "12 voyageurs max", "Piscine chauffée", "Jacuzzi"], max: 12, tarifs: { 12: 6983 },
        texte: "Villa de luxe toute neuve, proche du centre-ville, avec piscine et jacuzzi chauffés et cinéma privé. Ménage quotidien. 5,0/5.",
        alerte: "",
        pers: 12,
        groupes: [["10 personnes","Prix non relevé"],["12 personnes","✅ 6 983 €"],["Plus de 12","❌ 12 max"]],
        lien: "https://www.airbnb.fr/rooms/1670252444721789062?adults=12&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Izia", badge: "👥 Jusqu'à 14 personnes", photo: "img/villa-izia.jpg",
        tags: ["6 chambres", "14 voyageurs max", "Piscine chauffée"], max: 14, tarifs: { 14: 2727 },
        texte: "Grand jardin paysager de 2 500 m² et piscine chauffée de 10 × 6 m, au calme. 4,7/5.",
        alerte: "À 13 km du centre, sur la route de Fès.",
        pers: 14,
        groupes: [["10 et 12 personnes","Prix non relevé"],["Plus de 12","✅ 2 727 € à 14 · 14 max"]],
        lien: "https://www.airbnb.fr/rooms/1449161327187098235?adults=14&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa de luxe privée à Argan Golf", badge: "⛳ Resort de golf", photo: "img/villa-argan-luxe.jpg",
        tags: ["5 chambres", "16 voyageurs", "Piscine", "Salle de sport"], max: 16, tarifs: { 15: 3444 },
        texte: "Dans un complexe de golf sécurisé, à 10 min du centre et près de l'aéroport. 8 grands lits doubles. 5/5.",
        pers: 15,
        groupes: [["10 et 12 personnes","Prix non relevé"],["Plus de 12","✅ 3 444 € à 15 · 16 max"]],
        lien: "https://www.airbnb.fr/rooms/1813919795109458739?adults=15&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa piscine chauffée, jacuzzi et personnel complet", badge: "👥 Pour 16 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1534992846711174984/original/a910bdb4-7fa0-4fb6-a778-68b7f50c34e7.jpeg",
        tags: ["7 chambres","16 voyageurs","Piscine chauffée","Jacuzzi"], max: 16, tarifs: { 10: 5050, 12: 5260, 14: 5470, 16: 5680 }, pers: 16,
        texte: "Domaine privé d'un hectare sur la route de Fès, à 20 minutes du centre. 4,77/5.",
        alerte: "À 20 minutes du centre. Personnel complet : vérifier ce qui est compris.",
        groupes: [["10 personnes","✅ 5 050 €"],["12 personnes","✅ 5 260 €"],["Plus de 12","✅ 5 470 € à 14 · 5 680 € à 16"]],
        lien: "https://www.airbnb.fr/rooms/1534992846711174984?adults=16&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Oasis Villa, cinéma et personnel complet", badge: "🎬 Cinéma · pour 14 personnes", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1430463654530236475/original/30f865f8-6e2e-4b87-9029-d31662f529e3.jpeg",
        tags: ["6 chambres","16 voyageurs","Cinéma","Personnel complet"], max: 16, tarifs: { 10: 5548, 12: 5828, 14: 6108, 16: 6388 }, pers: 14,
        texte: "À quelques minutes du centre-ville. 4,88/5.",
        alerte: "Personnel complet : vérifier ce qui est compris dans le prix.",
        groupes: [["10 personnes","✅ 5 548 €"],["12 personnes","✅ 5 828 €"],["Plus de 12","✅ 6 108 € à 14 · 6 388 € à 16"]],
        lien: "https://www.airbnb.fr/rooms/1430463654530236475?adults=14&check_in=2027-05-07&check_out=2027-05-14" },
      { nom: "Villa Prestige, 9 suites", badge: "🛏️ 9 suites", photo: "https://a0.muscache.com/im/pictures/hosting/Hosting-1608277397284180770/original/578d0cf6-ff65-49a5-9799-126079d0ea9a.png",
        tags: ["9 chambres", "16 voyageurs max", "Piscine", "Hammam"], max: 16, tarifs: { 13: 6670, 15: 7020 },
        texte: "Villa moderne de 9 suites avec salle de bain privée, dans le quartier résidentiel de Targa, à 15 min de Guéliz. Grand jardin avec barbecue et piscine. 4,9/5.",
        alerte: "Hammam en supplément. Conciergerie sur place : vérifier ce qui est compris.",
        pers: 15,
        groupes: [["10 et 12 personnes","Prix non relevé"],["Plus de 12","✅ 6 670 € à 13 · 7 020 € à 15 · 16 max"]],
        lien: "https://www.airbnb.fr/rooms/1608277397284180770?adults=15&check_in=2027-05-07&check_out=2027-05-14" }
    ]
  },

  /* ---------- Programme ----------
     Un créneau nommé "En option" s'affiche dans une autre couleur. */
  programme: {
    intro: "Huit jours entre souks, piscine, montagne et désert : de quoi tout voir sans jamais courir.",
    rappel: "<b>Rien n'est figé.</b> C'est une proposition : chacun fait ce qu'il veut, et on s'adapte à la météo et aux envies.",
    jours: [
      { court: "Ven 7", titre: "On pose les valises", date: "Vendredi 7 mai", creneaux: [
        ["Journée", "Arrivées échelonnées à Marrakech-Ménara. Les premiers font les courses pour la semaine : fruits, pain, thé à la menthe, de quoi tenir les apéros."],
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
        ["Matin", "Un chauffeur vient nous chercher à la villa pour la vallée de l'Ourika (environ 1 h). La route grimpe, les villages berbères apparaissent, l'air devient frais."],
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
        ["Après-midi", "Transfert organisé vers le désert d'Agafay (environ 45 min) : un paysage lunaire de collines de pierre, avec l'Atlas en toile de fond."],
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
        ["Journée", "Vols échelonnés. On repart bronzés, avec des épices plein la valise et l'envie de revenir."]
      ]}
    ]
  },

  /* ---------- Activités ----------
     tiktok = mots de la recherche TikTok. prix = estimation par personne (0 = gratuit).
     coche = cochée par défaut dans le budget. */
  activites: {
    intro: "",
    note: "",
    liste: [
      { nom: "Souks de la médina", texte: "Ruelles, épices, artisans : le cœur de Marrakech.",prix: 0, coche: true },
      { nom: "Place Jemaa el-Fna le soir", texte: "Stands, musiciens, conteurs : la place s'anime à la nuit.",prix: 0, coche: true },
      { nom: "Dîner sur un rooftop", texte: "Vue sur la médina au coucher du soleil.",prix: 30, coche: true },
      { nom: "Jardin Majorelle", texte: "Le bleu Majorelle, les cactus et le quartier Guéliz.",prix: 17, coche: true },
      { nom: "Vallée de l'Ourika", texte: "Montagne, cascades et air frais, en excursion avec chauffeur.",prix: 30, coche: true },
      { nom: "Hammam et spa", texte: "Gommage au savon noir et détente en petits groupes.",prix: 40, coche: true },
      { nom: "Désert d'Agafay", texte: "Transfert, coucher de soleil, dîner et nuit sous tente.",prix: 90, coche: true },
      { nom: "Quad ou dromadaire à Agafay", texte: "En option, avant le dîner au camp.",prix: 40, coche: false },
      { nom: "Accrobranche dans l'Atlas", texte: "Parcours dans les arbres et tyroliennes au pied de l'Atlas.",prix: 35, coche: false }
    ]
  },

  /* ---------- Vols ---------- */
  vols: {
    intro: "Chacun réserve et paie son vol, en mars 2027, au départ de Paris. Vise des horaires proches de ceux du groupe.",
    note: "Vols directs, prix aller-retour par personne trouvés sur Booking.com. Ils changent tous les jours : vérifie avant de réserver.",
    liste: [
      { id: "ryanair-transavia", depart: "Aller Beauvais, retour Orly",   compagnie: "Aller Ryanair, retour Transavia",          prix: 154, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&locale=fr" },
      { id: "ram-transavia", depart: "Paris Orly",   compagnie: "Aller Royal Air Maroc, retour Transavia",          prix: 178, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&locale=fr" },
      { id: "easyjet-transavia", depart: "Aller Roissy CDG, retour Orly",   compagnie: "Aller easyJet, retour Transavia",          prix: 166, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&locale=fr" },
      { id: "easyjet", depart: "Roissy CDG",   compagnie: "easyJet (aller-retour)",          prix: 180, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&locale=fr" },
      { id: "transavia", depart: "Paris Orly",   compagnie: "Transavia (aller-retour)",          prix: 187, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&airlines=TO&locale=fr" },
      { id: "airfrance", depart: "Roissy CDG",   compagnie: "Air France (aller-retour)",          prix: 273, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&airlines=AF&locale=fr" },
      { id: "royalairmaroc", depart: "Paris Orly",   compagnie: "Royal Air Maroc (aller-retour)",          prix: 295, lien: "https://flights.booking.com/flights/PAR.CITY-RAK.AIRPORT/?type=ROUNDTRIP&adults=1&cabinClass=ECONOMY&from=PAR.CITY&to=RAK.AIRPORT&depart=2027-05-07&return=2027-05-14&sort=CHEAPEST&stops=0&airlines=AT&locale=fr" }
    ]
  },

  /* ---------- Budget ---------- */
  budget: {
    personnesParDefaut: 15,
    note: "Ce sont des estimations. Les repas, l'assurance et les déplacements sur place ne sont pas comptés."
  },

  /* ---------- Infos pratiques ---------- */
  datesCles: [
    ["Début janvier", "Tu réponds si tu viens"],
    ["Février", "Tu verses un acompte pour la villa"],
    ["Mars", "Tu réserves ton vol"],
    ["7 mai", "On décolle"]
  ],
  pratique: [
    { titre: "Désistement", texte: "<b>Aucun remboursement</b> en cas de désistement. Si tu ne peux plus venir, ta part reste due, sauf si tu trouves quelqu'un pour te remplacer." },
    { titre: "Passeport", texte: "<b>Passeport obligatoire</b>, valide pendant tout le séjour (idéalement encore 6 mois après le retour). Vérifie-le dès maintenant pour avoir le temps de le refaire si besoin.<br>Sites officiels : <a href='https://www.diplomatie.gouv.fr/fr/information-par-pays/maroc/conseils-aux-voyageurs-entree-sejour' target='_blank' rel='noopener'>France Diplomatie (Maroc)</a> · <a href='https://www.consulat.ma/fr/liste-des-pays-dont-les-ressortissants-sont-dispenses-du-visa-dentree-au-maroc' target='_blank' rel='noopener'>Maroc (Affaires étrangères)</a>" },
    { titre: "Venir accompagné", texte: "Tu peux venir avec <b>une personne de plus</b>, à condition qu'elle soit sérieuse et motivée par le voyage, tant qu'on ne dépasse pas <b>18 à 20 personnes</b> au total. Préviens-nous avant de répondre au formulaire, pour qu'on puisse caler la villa." },
    
  ],

  /* ---------- Qui vient ? ---------- */
  reponse: {
    texte: "Réponds en 30 secondes : oui, peut-être, ou non. Ça nous permet de caler la taille de la villa.",
    formulaire: "https://tally.so/r/layRPp",
    integre: "https://tally.so/embed/layRPp?alignLeft=1&hideTitle=1&transparentBackground=1"   // formulaire affiché dans la page (laisser "" pour juste un bouton)
  }
};
