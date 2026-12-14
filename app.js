/* Affiche le contenu de contenu.js dans la page.
   Pas besoin de modifier ce fichier pour un nouveau voyage. */
(function () {
  var V = window.VOYAGE;
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function eur(n) { return Math.round(n).toLocaleString("fr-FR") + " €"; }
  function html(id, h) { var el = $(id); if (el) el.innerHTML = h; }

  /* ---- En-tête ---- */
  document.title = V.titre;
  var meta = document.createElement("meta"); meta.name = "description"; meta.content = V.description; document.head.appendChild(meta);
  $("heroImg").src = V.photoAccueil.src; $("heroImg").alt = V.photoAccueil.alt;
  $("heroTitre").textContent = V.titre;
  $("heroSous").textContent = V.sousTitre;
  $("heroDates").textContent = V.dates;

  /* ---- Compte à rebours ---- */
  var cible = new Date(V.depart).getTime();
  function tick() {
    var d = Math.max(0, cible - Date.now());
    $("cd-d").textContent = Math.floor(d / 86400000);
    $("cd-h").textContent = Math.floor((d % 86400000) / 3600000);
    $("cd-m").textContent = Math.floor((d % 3600000) / 60000);
  }
  tick(); setInterval(tick, 30000);

  /* ---- Menu ---- */
  var ONGLETS = [["idee", "L'idée"], ["villa", "La villa"], ["programme", "Programme"], ["activites", "Activités"], ["vols", "Vols"], ["voitures", "Voitures"], ["budget", "Budget"], ["pratique", "Pratique"], ["rsvp", "Qui vient ?"]];
  html("tabsNav", ONGLETS.map(function (o, i) { return '<button data-target="' + o[0] + '"' + (i ? "" : ' class="active"') + ">" + o[1] + "</button>"; }).join(""));
  var boutons = [].slice.call(document.querySelectorAll("nav.tabs button"));
  boutons.forEach(function (b) {
    b.addEventListener("click", function () { $(b.dataset.target).scrollIntoView({ behavior: "smooth", block: "start" }); });
  });
  window.addEventListener("scroll", function () {
    var y = window.scrollY + 90, courant = ONGLETS[0][0];
    ONGLETS.forEach(function (o) { var s = $(o[0]); if (s && s.offsetTop <= y) courant = o[0]; });
    boutons.forEach(function (b) { b.classList.toggle("active", b.dataset.target === courant); });
  }, { passive: true });

  /* ---- L'idée ---- */
  html("ideeIntro", V.idee.intro);
  html("ideeCartes", V.idee.cartes.map(function (c) {
    return '<div class="card"><div class="img"><img src="' + esc(c.photo) + '" loading="lazy" alt="' + esc(c.titre) + '"></div><div class="body"><h3>' + c.titre + "</h3><p>" + c.texte + "</p></div></div>";
  }).join(""));

  html("ideeActs", V.activites.liste.map(function (a) {
    return '<a href="#activites">' + a.nom + (a.coche ? "" : " <i>(en option)</i>") + "</a>";
  }).join(""));

  /* ---- Fiches (villas et voitures) ---- */
  function grp(g) { return '<ul style="list-style:none;margin:12px 0 0;padding:0;font-size:.85rem">' + g.map(function (r) { return '<li style="display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-top:1px solid rgba(0,0,0,.1)"><span>' + r[0] + "</span><b>" + r[1] + "</b></li>"; }).join("") + "</ul>"; }
function fiche(o) {
    return '<div class="villa-card">' +
      (o.badge ? '<span class="badge">' + o.badge + "</span>" : "") +
      (o.photo ? '<div class="img"><img src="' + esc(o.photo) + '" loading="lazy" alt="' + esc(o.nom) + '"></div>' : "") +
      '<div class="body"' + (o.photo ? "" : ' style="padding-top:52px"') + "><h3>" + o.nom + "</h3>" +
      "<div>" + o.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" +
      "<p>" + o.texte + "</p>" + (o.groupes ? grp(o.groupes) : "") +
    (o.vote ? '<div class="vote" data-n="' + esc(o.vote) + '" style="margin:12px 0 0"></div>' : "") +
      (o.alerte ? '<p class="flag">⚠️ ' + o.alerte + "</p>" : "") +
      '<p class="price">' + o.prixTexte + "</p>" +
      '<a class="btn outline" href="' + esc(o.lien) + '" target="_blank" rel="noopener">' + o.bouton + "</a></div></div>";
  }
  var nbPers = V.budget.personnesParDefaut;

  html("villaIntro", V.villas.intro);
  html("villaSavoir", "<b>À savoir avant de choisir :</b> " + V.villas.aSavoir);
  html("villaNote", V.villas.note);
  html("villaListe", V.villas.liste.map(function (v) {
    return fiche({ nom: v.nom, badge: v.badge, photo: v.photo, tags: v.tags, texte: v.texte, alerte: v.alerte, groupes: v.groupes, lien: v.lien, bouton: "Voir l'annonce",
      prixTexte: eur(v.prix) + ' au total <span style="font-size:.8rem;font-weight:400">· ≈ ' + eur(v.prix / (v.pers || nbPers)) + " / pers. à " + (v.pers || nbPers) + "</span>" });
  }).join(""));

  /* ---- Programme ---- */
  html("progIntro", V.programme.intro);
  html("progRappel", V.programme.rappel);
  html("daysNav", V.programme.jours.map(function (j, i) { return '<button class="day-btn' + (i ? "" : " active") + '" data-i="' + i + '">' + j.court + "</button>"; }).join(""));
  html("daysPanels", V.programme.jours.map(function (j, i) {
    return '<div class="day-panel' + (i ? "" : " active") + '"><h3>' + j.titre + '</h3><div class="d">' + j.date + '</div><div class="timeline">' +
      j.creneaux.map(function (c) { return '<div class="slot' + (c[0] === "En option" ? " opt" : "") + '"><b>' + c[0] + "</b><span>" + c[1] + "</span></div>"; }).join("") +
      "</div></div>";
  }).join(""));
  $("daysNav").addEventListener("click", function (e) {
    var b = e.target.closest(".day-btn"); if (!b) return;
    document.querySelectorAll(".day-btn").forEach(function (x) { x.classList.toggle("active", x === b); });
    document.querySelectorAll(".day-panel").forEach(function (p, i) { p.classList.toggle("active", String(i) === b.dataset.i); });
  });

  /* ---- Activités ---- */
  html("actIntro", V.activites.intro);
  html("actNote", V.activites.note);
  html("actListe", V.activites.liste.map(function (a) {
    return '<a class="act" target="_blank" rel="noopener" href="https://www.tiktok.com/search/video?q=' + encodeURIComponent(a.tiktok) + '"><h3>' + a.nom + "</h3><p>" + a.texte + '</p><span class="act-go">▶ Voir les vidéos TikTok</span></a>';
  }).join(""));

  /* ---- Vols ---- */
  html("volsIntro", V.vols.intro);
  html("volsNote", V.vols.note);
  html("volsListe", V.vols.liste.map(function (v) {
    return "<tr><td>" + v.depart + "</td><td>" + v.compagnie + "</td><td>" + eur(v.prix) + '</td><td><a href="' + esc(v.lien) + '" target="_blank" rel="noopener" style="color:var(--blue);font-weight:600">Voir la recherche</a></td></tr>';
  }).join(""));

  /* ---- Voitures ---- */
  var C = V.voitures;
  html("carIntro", C.intro);
  html("carSavoir", "<b>À savoir :</b> " + C.aSavoir);
  html("carNote", C.note);
  html("carListe", C.liste.map(function (c) {
    return fiche({ nom: c.nom, badge: c.badge, tags: [c.modele, c.places], texte: c.texte, lien: c.lien, bouton: "Voir les offres",
      prixTexte: "dès " + eur(c.prix) + ' la semaine <span style="font-size:.8rem;font-weight:400">· ≈ ' + eur(c.prix * C.nombreParDefaut / nbPers) + " / pers. (" + C.nombreParDefaut + " voitures à " + nbPers + ")</span>" });
  }).join(""));

  /* ---- Budget ---- */
  var VOLS = V.vols.liste.map(function (v) { return [v.compagnie + " depuis " + v.depart + " — " + eur(v.prix), v.prix]; }).concat([["Je ne prends pas l'avion avec le groupe", 0]]);
  var CARS = C.liste.map(function (c) { return [c.nom + " — " + eur(c.prix) + " + ~" + eur(C.essence) + " d'essence", c.prix + C.essence]; }).concat([["Pas de voiture (taxis à part)", 0]]);
  function options(id, list) { html(id, list.map(function (x, i) { return '<option value="' + i + '">' + esc(x[0]) + "</option>"; }).join("")); }
  options("bVilla", V.villas.liste.map(function (v) { return [v.nom + " — " + eur(v.prix) + " au total", v.prix]; }));
  options("bVol", VOLS);
  options("bCar", CARS);
  $("bPers").value = nbPers;
  $("bNbCar").value = C.nombreParDefaut;
  html("budgetNote", V.budget.note);
  html("bActs", V.activites.liste.map(function (a, i) {
    return '<label><span><input type="checkbox" data-i="' + i + '"' + (a.coche ? " checked" : "") + ">" + a.nom + "</span><b>" + (a.prix ? "≈ " + eur(a.prix) : "gratuit") + "</b></label>";
  }).join(""));
  function recalc() {
    var n = Math.max(1, +$("bPers").value || 1), nb = Math.max(0, +$("bNbCar").value || 0);
    var v = V.villas.liste[$("bVilla").value], f = VOLS[$("bVol").value], c = CARS[$("bCar").value];
    var villa = v.prix / n, vol = f[1], car = c[1] * nb / n, act = 0;
    document.querySelectorAll("#bActs input:checked").forEach(function (x) { act += V.activites.liste[x.dataset.i].prix; });
    $("l1").textContent = "Villa · " + v.nom; $("b1").textContent = eur(villa);
    $("b2").textContent = eur(vol);
    $("l4").textContent = "Voiture · " + (c[1] ? nb + " voiture" + (nb > 1 ? "s" : "") + " partagée" + (nb > 1 ? "s" : "") : "aucune"); $("b4").textContent = eur(car);
    $("b3").textContent = eur(act);
    $("total").textContent = eur(villa + vol + car + act);
  }
  document.querySelector(".budget-card").addEventListener("input", recalc);
  document.querySelector(".budget-card").addEventListener("change", recalc);
  recalc();

  /* ---- Infos pratiques ---- */
  html("pratiqueListe", V.pratique.map(function (p) { return '<div class="card"><h3>' + esc(p.titre) + "</h3><p>" + p.texte + "</p></div>"; }).join(""));

  /* ---- Qui vient ? ---- */
  var R = V.reponse;
  html("rsvpTexte", R.texte);
  html("rsvpForm",
    (R.integre ? '<div class="rsvp-frame"><iframe src="' + esc(R.integre) + '" title="Qui vient ?" loading="lazy"></iframe></div>' : "") +
    '<div style="margin-top:24px"><a class="btn" href="' + esc(R.formulaire) + '" target="_blank" rel="noopener">' + (R.integre ? "Ouvrir le formulaire dans un onglet" : "Répondre au formulaire") + "</a></div>");

  /* ---- Lien direct vers une section (ex. site/#budget) ---- */
  if (location.hash && $(location.hash.slice(1))) {
    window.addEventListener("load", function () { $(location.hash.slice(1)).scrollIntoView(); });
  }

  /* ---- Photo manquante : on garde un fond coloré ---- */
  document.querySelectorAll("img").forEach(function (i) {
    function f() { i.classList.add("broken"); }
    if (i.complete && !i.naturalWidth && i.src) f(); else i.addEventListener("error", f);
  });
})();


/* Retire les textes d'intro de la section villas */
(function () {
  ["villaIntro", "villaSavoir"].forEach(function (i) {
    var e = document.getElementById(i);
    if (e && e.parentNode) e.parentNode.removeChild(e);
  });
})();


/* Activités sans liens TikTok : noms et descriptions seulement */
(function () {
  var sec = document.getElementById("activites");
  if (!sec) return;
  /* TikTok-retrait */
  [].slice.call(sec.querySelectorAll("*")).forEach(function (n) {
    if (n.children.length === 0 && /vid[ée]os TikTok/i.test(n.textContent) && n.parentNode) n.parentNode.removeChild(n);
  });
  [].slice.call(sec.querySelectorAll("a")).forEach(function (a) {
    var span = document.createElement("span");
    while (a.firstChild) span.appendChild(a.firstChild);
    a.parentNode.replaceChild(span, a);
  });
  ["actIntro", "actNote"].forEach(function (i) {
    var e = document.getElementById(i);
    if (e && e.parentNode) e.parentNode.removeChild(e);
  });
})();

/* RSVP-mobile */
(function () {
  try {
    var r = window.VOYAGE && window.VOYAGE.reponse;
    var box = document.querySelector(".rsvp-frame");
    if (!r || !r.formulaire || !box || document.getElementById("rsvpBtn")) return;
    var a = document.createElement("a");
    a.id = "rsvpBtn";
    a.href = r.formulaire;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Répondre (ouvrir le formulaire)";
    a.style.cssText = "display:block;text-align:center;margin:0 0 14px;padding:16px 20px;border-radius:999px;background:#c2410c;color:#fff;font-weight:700;font-size:1.1rem;text-decoration:none";
    box.parentNode.insertBefore(a, box);
  } catch (e) {}
})();
