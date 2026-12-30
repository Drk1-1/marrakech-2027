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
      { titre: "Le reste",  texte: "Jardin Majorelle, vallée de l'Ourika, quad. Et des journées tranquilles à la piscine.", photo: "img/idee-reste.jpg" }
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
     Chaque moment : [quand, texte, id de l'activité (facultatif)]. Le prix et la photo viennent de la liste des activités. */
  programme: {
    intro: "Choisis un jour, regarde ce qu'on fait, et ajoute les activités qui te tentent à ton budget.",
    rappel: "<b>Rien n'est figé.</b> C'est une proposition : chacun fait ce qu'il veut, et on s'adapte à la météo et aux envies.",
    jours: [
      { court: "Ven 7", titre: "On pose les valises", date: "Vendredi 7 mai", photo: "img/villa-izia.jpg", creneaux: [
        ["Journée", "Arrivée à Marrakech. Les premiers font les courses pour la semaine."],
        ["Fin d'après-midi", "Découverte de la villa, choix des chambres et premier plongeon."],
        ["Soir", "Dîner à la villa, puis soirée au bord de la piscine."]
      ]},
      { court: "Sam 8", titre: "Plongée dans la médina", date: "Samedi 8 mai", photo: "https://cdn.getyourguide.com/img/tour/495f4774b13a48d8d7a141537425194eae9c3c97e8840244bd0a5dea9992e3bf.jpg/148.jpg", creneaux: [
        ["Matin", "Grasse matinée et long petit-déjeuner."],
        ["Après-midi", "On se perd dans les souks : épices, lanternes, cuir et babouches. On s'entraîne à négocier.", "souks"],
        ["Fin d'après-midi", "Coucher de soleil sur la place : musiciens, conteurs et jus frais.", "jemaa"],
        ["Soir", "Dîner marocain avec musiciens et danseurs, on vient nous chercher à la villa.", "diner"]
      ]},
      { court: "Dim 9", titre: "Couleurs et farniente", date: "Dimanche 9 mai", photo: "https://cdn.getyourguide.com/img/tour/2bdd5704b794f49d325c0dc75b310f9e0b6d3c75f15687051bb1ab3bb01087cb.jpg/148.jpg", creneaux: [
        ["Matin", "Dès 10 h : le jardin bleu et ses cactus géants, puis le musée Yves Saint Laurent juste à côté. Et un café dans le quartier Guéliz.", "majorelle"],
        ["Après-midi", "Piscine, transats, sieste, musique. Rien d'autre au programme."],
        ["Soir", "On cuisine ensemble à la villa, puis jeux et playlist."]
      ]},
      { court: "Lun 10", titre: "Bol d'air dans l'Atlas", date: "Lundi 10 mai", photo: "https://cdn.getyourguide.com/img/tour/c3bc9f1f3f36cf58c6ffe26a4f51e917064ebcc3d1ec55faa7b7571c7695e4b1.png/148.jpg", creneaux: [
        ["Journée", "Départ vers 8 h avec un chauffeur et un guide : villages berbères, rando jusqu'aux cascades et déjeuner compris.", "ourika"],
        ["Soir", "Retour à Marrakech et soirée tranquille."]
      ]},
      { court: "Mar 11", titre: "Quad et piscine", date: "Mardi 11 mai", photo: "https://cdn.getyourguide.com/img/tour/6295f0e9e79ece7a.jpeg/148.jpg", creneaux: [
        ["Midi", "Balade en quad entre la palmeraie et le désert de Jbilat.", "quad"],
        ["Après-midi", "Temps libre à la piscine, ou hammam et massage pour ceux qui veulent.", "hammam"],
        ["Soir", "Grand barbecue à la villa."]
      ]},
      { court: "Mer 12", titre: "Nuit dans le désert", date: "Mercredi 12 mai", photo: "https://cdn.getyourguide.com/img/tour/37c83354dc9f221d372aa1001f9977850b078f5edb4ac4325e0f5606b7e7e813.jpg/148.jpg", creneaux: [
        ["Matin", "Matinée tranquille, ou vol en montgolfière au lever du soleil pour les lève-tôt.", "montgolfiere"],
        ["Après-midi", "Départ vers 14 h pour le désert d'Agafay : coucher de soleil, dîner, spectacle de feu, puis nuit au camp.", "agafay"]
      ]},
      { court: "Jeu 13", titre: "Dernière soirée", date: "Jeudi 13 mai", photo: "img/idee-reste.jpg", creneaux: [
        ["Matin", "Lever de soleil et petit-déjeuner au camp, puis retour à la villa."],
        ["Après-midi", "Derniers souvenirs dans la médina."],
        ["Soir", "Un bon restaurant tous ensemble et un dernier bain de minuit."]
      ]},
      { court: "Ven 14", titre: "Retour", date: "Vendredi 14 mai", photo: "img/hero.jpg", creneaux: [
        ["Matin", "Petit-déjeuner, rangement de la villa et remise des clés."],
        ["Journée", "Vols retour, avec des épices plein la valise."]
      ]}
    ]
  },

  /* ---------- Activités ----------
     prix = par personne, relevé pour les dates du voyage (0 = gratuit). avis = nombre d'avis GetYourGuide (offre la plus commentée).
     coche = comptée par défaut dans le budget. Photos : GetYourGuide. */
  activites: {
    note: "Prix par personne pour les dates du voyage, sur GetYourGuide et la billetterie officielle du Jardin Majorelle. Ils peuvent changer.",
    liste: [
      { id: "souks", nom: "Souks de la médina", texte: "Ruelles, épices, artisans : le cœur de Marrakech.", prix: 0, coche: true, avis: "8 926", bouton: "Visite guidée : 13 €",
        photo: "https://cdn.getyourguide.com/img/tour/495f4774b13a48d8d7a141537425194eae9c3c97e8840244bd0a5dea9992e3bf.jpg/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-palais-bahia-tombeaux-saadiens-souk-et-visite-de-la-medina-t500020/" },
      { id: "jemaa", nom: "Place Jemaa el-Fna le soir", texte: "Stands, musiciens, conteurs : la place s'anime à la nuit.", prix: 0, coche: true, avis: "4 745", bouton: "Tour street food en anglais : 29 €",
        photo: "https://cdn.getyourguide.com/img/tour/671045b2595af7b0.jpeg/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-visite-culinaire-avec-un-guide-regional-t490970/" },
      { id: "diner", nom: "Dîner-spectacle Dar Essalam", texte: "Dîner marocain, musiciens, danseurs et transport. Boissons en plus.", prix: 29, coche: true, avis: "5 499",
        photo: "https://cdn.getyourguide.com/img/tour/5fae1d4cae52e1755d1fb16d90e75d06272c6323a9290940492728c3561c4190.jpg/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-diner-spectacle-au-restaurant-dar-essalam-t658574/" },
      { id: "majorelle", nom: "Jardin Majorelle et musée YSL", texte: "Billet combiné : le jardin bleu, le musée berbère et le musée Yves Saint Laurent.", prix: 33, coche: true, bouton: "Billetterie officielle",
        photo: "https://cdn.getyourguide.com/img/tour/2bdd5704b794f49d325c0dc75b310f9e0b6d3c75f15687051bb1ab3bb01087cb.jpg/148.jpg", lien: "https://tickets.jardinmajorelle.com/" },
      { id: "ourika", nom: "Vallée de l'Ourika", texte: "Transport, guide, rando aux cascades et déjeuner compris.", prix: 39, coche: true, avis: "29 437",
        photo: "https://cdn.getyourguide.com/img/tour/c3bc9f1f3f36cf58c6ffe26a4f51e917064ebcc3d1ec55faa7b7571c7695e4b1.png/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-cascades-de-l-ourika-montagnes-de-l-atlas-guide-dejeuner-t646065/" },
      { id: "quad", nom: "Quad à la Palmeraie", texte: "Palmeraie et désert de Jbilat, avec un moniteur.", prix: 17, coche: false, avis: "14 288",
        photo: "https://cdn.getyourguide.com/img/tour/6295f0e9e79ece7a.jpeg/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/activite-quad-a-marrakech-oasis-des-palmiers-et-desert-de-jbilat-t458610/" },
      { id: "agafay", nom: "Nuit dans le désert d'Agafay", texte: "Transport, dîner, spectacle, lit en tente partagée et petit-déjeuner.", prix: 45, coche: true, avis: "7 219",
        photo: "https://cdn.getyourguide.com/img/tour/37c83354dc9f221d372aa1001f9977850b078f5edb4ac4325e0f5606b7e7e813.jpg/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-retraite-dans-le-desert-d-agafay-tente-diner-spectacle-et-piscine-t441388/" },
      { id: "hammam", nom: "Hammam et massage", texte: "Gommage au savon noir 45 min et massage à l'huile d'argan 45 min.", prix: 43, coche: false, avis: "4 555",
        photo: "https://cdn.getyourguide.com/img/tour/f00192ad079bacc753aec7d3481c0fb0c208270c44ad940b5c1e23b79b7470b8.png/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-l-experience-du-hammam-traditionnel-marocain-t498427/" },
      { id: "montgolfiere", nom: "Vol en montgolfière", texte: "Au lever du soleil, avec petit-déjeuner berbère et transport.", prix: 83, coche: false, avis: "18 434",
        photo: "https://cdn.getyourguide.com/img/tour/f4c57fcc36a35d89538182fbef53bc68e3f16a20c4c0307d436268f6a0e702a0.png/148.jpg", lien: "https://www.getyourguide.com/fr-fr/marrakech-l208/marrakech-vol-en-montgolfiere-petit-dejeuner-berbere-et-certificat-t743273/" }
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
