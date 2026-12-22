/* Affiche le contenu de contenu.js dans la page.
   Pas besoin de modifier ce fichier pour un nouveau voyage. */
(function () {
  var V = window.VOYAGE;
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function eur(n) { return Math.round(n).toLocaleString("fr-FR") + " €"; }
  function html(id, h) { var el = $(id); if (el) el.innerHTML = h; }

  /* ---- Prix et disponibilités du jour (prix.js) ---- */
  var P = window.PRIX || { villas: {}, vols: {} };
  V.villas.liste.forEach(function (v) {
    var t = P.villas[(v.lien.match(/rooms\/(\d+)/) || [])[1]];
    v.dispo = t !== null;
    if (t) v.tarifs = t;
    if (!v.dispo) { v.groupes = null; return; }
    v.groupes = [10, 12].map(function (n) {
      return [n + " personnes", v.max < n ? "❌ " + v.max + " max" : v.tarifs[n] ? "✅ " + eur(v.tarifs[n]) : "Prix non relevé"];
    });
    var plus = Object.keys(v.tarifs).filter(function (n) { return n > 12; }).map(function (n) { return eur(v.tarifs[n]) + " à " + n; });
    v.groupes.push(["Plus de 12", v.max <= 12 ? "❌ " + v.max + " max" : "✅ " + (plus.join(" · ") || v.max + " max")]);
  });
  V.vols.liste.forEach(function (v) { if (v.id in P.vols) v.prix = P.vols[v.id]; });
  V.vols.liste = V.vols.liste.filter(function (v) { return v.prix; }).sort(function (a, b) { return a.prix - b.prix; });
  var MAJ = P.maj ? new Date(P.maj + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }).replace(/^1 /, "1er ") : "";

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
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) courant = "rsvp";
    boutons.forEach(function (b) {
      var on = b.dataset.target === courant;
      if (on && !b.classList.contains("active")) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 60;
      b.classList.toggle("active", on);
    });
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
  function grp(g) { return '<ul class="grp">' + g.map(function (r) { return "<li><span>" + r[0] + "</span><b>" + r[1] + "</b></li>"; }).join("") + "</ul>"; }
  /* Photos Airbnb : version allégée */
  function mini(u) { return /muscache/.test(u) ? u + "?im_w=720" : u; }
  function fiche(o) {
    return '<div class="villa-card' + (o.indispo ? " indispo" : "") + '">' +
      (o.badge ? '<span class="badge">' + o.badge + "</span>" : "") +
      (o.photo ? '<div class="img"><img src="' + esc(mini(o.photo)) + '" loading="lazy" alt="' + esc(o.nom) + '"></div>' : "") +
      '<div class="body"' + (o.photo ? "" : ' style="padding-top:52px"') + "><h3>" + o.nom + "</h3>" +
      "<div>" + o.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" +
      "<p>" + o.texte + "</p>" + (o.groupes ? grp(o.groupes) : "") +
      (o.alerte ? '<p class="flag">⚠️ ' + o.alerte + "</p>" : "") +
      '<p class="price">' + o.prixTexte + "</p>" + (o.plus || "") +
      '<a class="btn outline" href="' + esc(o.lien) + '" target="_blank" rel="noopener">' + o.bouton + "</a></div></div>";
  }
  var nbPers = V.budget.personnesParDefaut, VILLAS = V.villas.liste;

  /* Prix relevé pour n personnes : le palier juste au-dessus, sinon le plus grand connu */
  function tarif(v, n) {
    var k = Object.keys(v.tarifs).map(Number).sort(function (a, b) { return a - b; });
    var p = k.filter(function (x) { return x >= n; })[0] || k[k.length - 1];
    return { prix: v.tarifs[p], palier: p };
  }
  function prixVilla(v, n) {
    var t = tarif(v, n);
    return eur(t.prix) + " au total <small>· ≈ " + eur(t.prix / n) + " / pers. à " + n + (t.palier === n ? "" : " (prix relevé pour " + t.palier + ")") + "</small>";
  }
  html("villaListe", VILLAS.map(function (v) {
    return fiche({ nom: v.nom, indispo: !v.dispo, badge: v.dispo ? v.badge : "Plus disponible du 7 au 14 mai", photo: v.photo, tags: v.tags, texte: v.texte, alerte: v.alerte, groupes: v.groupes, lien: v.lien, bouton: "Voir l'annonce",
      prixTexte: "", plus: '<div class="vote2"></div><button type="button" class="lien-budget">Calculer mon budget avec cette villa</button>' });
  }).join(""));
  var cartes = [].slice.call(document.querySelectorAll("#villaListe > .villa-card"));

  /* Filtre par taille de groupe et tri */
  var taille = 0;
  html("villaOutils", '<div class="puces" role="group" aria-label="Taille du groupe"><span>On est</span>' + [0, 10, 12, 14, 16].map(function (n) {
    return '<button type="button" data-n="' + n + '" aria-pressed="' + !n + '">' + (n || "Toutes") + "</button>";
  }).join("") + '</div><label>Trier par <select id="villaTri"><option value="0">ordre de la liste</option><option value="1">prix par personne</option><option value="2">votes</option></select></label><p id="villaCompte" aria-live="polite"></p>');
  function rangeVillas() {
    var tri = $("villaTri").value, vus = 0;
    function parPers(i) { var n = taille || VILLAS[i].pers; return tarif(VILLAS[i], n).prix / n; }
    VILLAS.map(function (v, i) {
      var ok = !taille || (v.dispo && v.max >= taille); if (ok && v.dispo) vus++;
      cartes[i].hidden = !ok;
      cartes[i].querySelector(".price").innerHTML = v.dispo ? prixVilla(v, ok && taille || v.pers) : "Indisponible à nos dates";
      return i;
    }).sort(function (a, b) {
      if (VILLAS[a].dispo !== VILLAS[b].dispo) return VILLAS[a].dispo ? -1 : 1;
      if (tri === "1") return parPers(a) - parPers(b) || a - b;
      if (tri === "2") return (votes[b].o - votes[b].n) - (votes[a].o - votes[a].n) || votes[b].o - votes[a].o || a - b;
      return a - b;
    }).forEach(function (i) { $("villaListe").appendChild(cartes[i]); });
    $("villaCompte").textContent = vus + " villa" + (vus > 1 ? "s" : "") + " disponible" + (vus > 1 ? "s" : "") + (taille ? " pour " + taille + " personnes" : "") + (MAJ ? " · prix vérifiés sur Airbnb le " + MAJ : "");
  }
  $("villaOutils").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    taille = +b.dataset.n;
    [].forEach.call(this.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b); });
    rangeVillas();
  });
  $("villaTri").addEventListener("change", rangeVillas);

  /* ---- Votes ----
     Compteurs partagés (abacus). Le service refuse plus de 30 demandes d'affilée :
     tout passe par une file d'attente, qui réessaie quand il dit « trop vite ». */
  var API = "https://abacus.jasoncameron.dev/", NS = "/marrakech2027v2/", file = [], occupe = 0, mem = {};
  function choix(k, v) {
    if (v !== undefined) { mem[k] = v; try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
    if (k in mem) return mem[k];
    try { return localStorage.getItem(k) || ""; } catch (e) { return ""; }
  }
  function appel(type, cle, urgent) {
    return new Promise(function (ok, ko) {
      file[urgent ? "unshift" : "push"]({ u: API + type + NS + cle, ok: ok, ko: ko, essais: 0 });
      suite();
    });
  }
  function suite() {
    if (occupe >= 4 || !file.length) return;
    var d = file.shift(); occupe++;
    function fini() { occupe--; suite(); }
    fetch(d.u, { cache: "no-store" }).then(function (r) {
      if (r.status === 404) return { value: 0 };
      if (r.status === 429) throw "attendre";
      if (!r.ok) throw "erreur";
      return r.json();
    }).then(function (j) { d.ok(+j.value || 0); fini(); }, function (e) {
      if (++d.essais > (e === "attendre" ? 12 : 2)) { d.ko(e); return fini(); }
      setTimeout(function () { file.unshift(d); fini(); }, e === "attendre" ? 2500 : 1000);
    });
    suite();
  }
  function code(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return "v" + (h >>> 0).toString(36); }
  var votes = VILLAS.map(function (v, i) {
    var it = { dispo: v.dispo, nom: v.nom, id: code(v.nom), o: 0, n: 0, pret: false, envoi: false, msg: "", carte: cartes[i], box: cartes[i].querySelector(".vote2") };
    it.box.innerHTML = '<button type="button" data-v="o"></button><button type="button" data-v="n"></button><p role="status"></p>';
    it.box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || it.envoi || !it.pret) return;
      var k = "vote2:" + it.id, avant = choix(k), v = b.dataset.v, apres = avant === v ? "" : v;
      it.envoi = true; it.msg = "Envoi…"; peindre(it);
      var etape = avant ? appel("hit", it.id + "u" + avant, true).then(function () { it[avant] = Math.max(0, it[avant] - 1); choix(k, ""); }) : Promise.resolve();
      etape.then(function () {
        if (!apres) return;
        return appel("hit", it.id + apres, true).then(function () { it[apres]++; choix(k, apres); });
      }).then(function () { it.msg = apres ? "Vote enregistré. Reclique pour l'annuler." : "Vote annulé."; }, function () { it.msg = "Vote non envoyé : vérifie ta connexion et réessaie."; })
        .then(function () { it.envoi = false; peindre(it); classement(); });
    });
    return it;
  });
  function peindre(it) {
    var moi = choix("vote2:" + it.id);
    [["o", "👍 Oui"], ["n", "👎 Non"]].forEach(function (d) {
      var b = it.box.querySelector("[data-v=" + d[0] + "]");
      b.textContent = d[1] + " · " + (it.pret ? it[d[0]] : "…");
      b.setAttribute("aria-pressed", moi === d[0]);
      b.disabled = it.envoi || !it.pret;
    });
    it.box.querySelector("p").textContent = it.msg;
  }
  function classement() {
    var attente = votes.some(function (x) { return !x.pret && !x.rate; }), rate = votes.some(function (x) { return x.rate; });
    var s = votes.filter(function (x) { return x.dispo && (x.o || x.n); }).sort(function (a, b) { return b.o - a.o || a.n - b.n; }).slice(0, 5);
    $("villaRank").innerHTML = "<h3>Classement des votes</h3>" + (attente ? "<p>Chargement des votes…</p>" :
      (s.length ? "<ol>" + s.map(function (x) { return '<li><button type="button" data-i="' + votes.indexOf(x) + '">' + x.nom + "</button><b>👍 " + x.o + " · 👎 " + x.n + "</b></li>"; }).join("") + "</ol>" : "<p>Aucun vote pour l'instant. Vote sur les fiches ci-dessous.</p>") +
      (rate ? "<p>Certains votes n'ont pas pu être chargés. Recharge la page dans un instant.</p>" : ""));
  }
  $("villaRank").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $("villaOutils").querySelector("[data-n='0']").click();
    votes[b.dataset.i].carte.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  votes.forEach(function (it) {
    peindre(it);
    Promise.all(["o", "n"].map(function (x) {
      return appel("get", it.id + x).then(function (t) {
        return t ? appel("get", it.id + "u" + x).then(function (u) { it[x] = Math.max(0, t - u); }) : 0;
      });
    })).then(function () { it.pret = true; }, function () { it.rate = true; it.msg = "Votes indisponibles pour le moment."; })
      .then(function () { peindre(it); classement(); if ($("villaTri").value === "2") rangeVillas(); });
  });
  classement(); rangeVillas();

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
  html("actListe", V.activites.liste.map(function (a) {
    return "<span><h3>" + a.nom + "</h3><p>" + a.texte + "</p></span>";
  }).join(""));

  /* ---- Vols ---- */
  html("volsIntro", V.vols.intro);
  html("volsNote", (MAJ ? "<b>Prix relevés le " + MAJ + ".</b> " : "") + V.vols.note);
  html("volsListe", V.vols.liste.map(function (v) {
    return '<tr><td data-t="Départ">' + v.depart + '</td><td data-t="Compagnie">' + v.compagnie + '</td><td data-t="Prix A/R"><b>' + eur(v.prix) + '</b></td><td><a class="btn outline petit" href="' + esc(v.lien) + '" target="_blank" rel="noopener">Voir le vol</a></td></tr>';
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
  var VOLS = V.vols.liste.map(function (v) { return [v.compagnie + " · " + v.depart + " — " + eur(v.prix), v.prix]; }).concat([["Je ne prends pas l'avion avec le groupe", 0]]);
  var CARS = C.liste.map(function (c) { return [c.nom + " — " + eur(c.prix) + " + ~" + eur(C.essence) + " d'essence", c.prix + C.essence]; }).concat([["Pas de voiture (taxis à part)", 0]]);
  function options(id, list) { html(id, list.map(function (x, i) { return '<option value="' + i + '">' + esc(x[0]) + "</option>"; }).join("")); }
  html("bVilla", VILLAS.map(function (v, i) { return v.dispo ? '<option value="' + i + '">' + esc(v.nom) + " (" + v.max + " max)</option>" : ""; }).join("") || '<option value="0">Aucune villa disponible</option>');
  options("bVol", VOLS);
  options("bCar", CARS);
  html("budgetNote", V.budget.note);
  html("bActs", V.activites.liste.map(function (a, i) {
    return '<label><span><input type="checkbox" data-i="' + i + '"' + (a.coche ? " checked" : "") + ">" + a.nom + "</span><b>" + (a.prix ? "≈ " + eur(a.prix) : "gratuit") + "</b></label>";
  }).join(""));
  function recalc() {
    var n = Math.max(1, Math.floor(+$("bPers").value) || 1), nb = Math.max(0, Math.floor(+$("bNbCar").value) || 0);
    var v = VILLAS[$("bVilla").value], t = tarif(v, n), trop = n > v.max, f = VOLS[$("bVol").value], c = CARS[$("bCar").value];
    var villa = t.prix / n, vol = f[1], car = c[1] * nb / n, act = 0;
    document.querySelectorAll("#bActs input:checked").forEach(function (x) { act += V.activites.liste[x.dataset.i].prix; });
    $("l1").textContent = "Villa · " + v.nom; $("b1").textContent = trop ? "—" : eur(villa);
    $("b2").textContent = eur(vol);
    $("l4").textContent = "Voiture · " + (c[1] && nb ? nb + " voiture" + (nb > 1 ? "s" : "") + " partagée" + (nb > 1 ? "s" : "") : "aucune"); $("b4").textContent = eur(car);
    $("b3").textContent = eur(act);
    $("total").textContent = trop ? "—" : eur(villa + vol + car + act);
    $("bAlerte").textContent = trop ? "⚠️ Cette villa accueille " + v.max + " personnes maximum. Baisse le nombre ou choisis une villa plus grande." :
      t.palier === n ? "" : "Prix relevé pour " + t.palier + " voyageurs : à vérifier sur l'annonce pour " + n + ".";
  }
  function voituresAuto() { $("bNbCar").value = Math.max(3, Math.ceil((+$("bPers").value || 1) / 5)); }
  function choisirVilla() { $("bPers").value = VILLAS[$("bVilla").value].pers; voituresAuto(); recalc(); }
  $("bVilla").addEventListener("change", choisirVilla);
  $("bPers").addEventListener("input", voituresAuto);
  document.querySelector(".budget-card").addEventListener("input", recalc);
  document.querySelector(".budget-card").addEventListener("change", recalc);
  choisirVilla();
  $("villaListe").addEventListener("click", function (e) {
    if (!e.target.closest(".lien-budget")) return;
    $("bVilla").value = cartes.indexOf(e.target.closest(".villa-card")); choisirVilla();
    if (taille) { $("bPers").value = taille; voituresAuto(); recalc(); }
    $("budget").scrollIntoView({ behavior: "smooth" });
  });

  /* ---- Infos pratiques ---- */
  html("pratiqueListe", V.pratique.map(function (p) { return '<div class="card"><h3>' + esc(p.titre) + "</h3><p>" + p.texte + "</p></div>"; }).join(""));

  /* ---- Qui vient ? ---- */
  var R = V.reponse;
  html("rsvpTexte", R.texte);
  html("rsvpForm",
    '<a class="btn" id="rsvpBtn" href="' + esc(R.formulaire) + '" target="_blank" rel="noopener">Répondre au formulaire</a>' +
    (R.integre ? '<div class="rsvp-frame"><iframe src="' + esc(R.integre) + '" title="Qui vient ?" loading="lazy"></iframe></div>' : ""));

  /* ---- Lien direct vers une section (ex. site/#budget) ---- */
  if (location.hash && $(location.hash.slice(1))) {
    window.addEventListener("load", function () { $(location.hash.slice(1)).scrollIntoView(); });
  }

  /* ---- Photo manquante : on garde un fond coloré ---- */
  document.querySelectorAll("img").forEach(function (i) {
    function f() { if (/im_w=/.test(i.src)) { i.src = i.src.split("?")[0]; return; } i.classList.add("broken"); }
    if (i.complete && !i.naturalWidth && i.src) f(); else i.addEventListener("error", f);
  });
})();
