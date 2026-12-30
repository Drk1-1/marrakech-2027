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
  /* Les villas indisponibles ne sont pas affichées ; elles reviennent si elles se libèrent */
  var libres = V.villas.liste.filter(function (v) { return v.dispo; });
  if (libres.length) V.villas.liste = libres;
  V.vols.liste.forEach(function (v) { if (v.id in P.vols) v.prix = P.vols[v.id]; });
  V.vols.liste = V.vols.liste.filter(function (v) { return v.prix; }).sort(function (a, b) { return a.prix - b.prix; });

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
  var ONGLETS = [["idee", "Le voyage"], ["villa", "Villas"], ["programme", "Programme"], ["vols", "Vols"], ["budget", "Budget"], ["pratique", "Infos"], ["rsvp", "Je viens ?"]];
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

  /* ---- Les 3 choses à faire ---- */
  html("etapes", V.etapes.map(function (e, i) {
    return '<li><span class="num">' + (i + 1) + "</span><div><h3>" + e.titre + "</h3><p>" + e.texte + '</p></div><a class="btn petit" href="' + esc(e.lien) + '">' + e.bouton + "</a></li>";
  }).join(""));

  /* ---- L'idée ---- */
  html("ideeIntro", V.idee.intro);
  html("ideeCartes", V.idee.cartes.map(function (c) {
    return '<div class="card"><div class="img"><img src="' + esc(c.photo) + '" loading="lazy" alt="' + esc(c.titre) + '"></div><div class="body"><h3>' + c.titre + "</h3><p>" + c.texte + "</p></div></div>";
  }).join(""));

  /* ---- Fiches des villas ---- */
  function grp(g) { return '<ul class="grp">' + g.map(function (r) { return "<li><span>" + r[0] + "</span><b>" + r[1] + "</b></li>"; }).join("") + "</ul>"; }
  /* Photos Airbnb : version allégée */
  function mini(u) { return /muscache/.test(u) ? u + "?im_w=720" : u; }
  var VILLAS = V.villas.liste;

  /* Prix relevé pour n personnes : le palier juste au-dessus, sinon le plus grand connu */
  function tarif(v, n) {
    var k = Object.keys(v.tarifs).map(Number).sort(function (a, b) { return a - b; });
    var p = k.filter(function (x) { return x >= n; })[0] || k[k.length - 1];
    return { prix: v.tarifs[p], palier: p };
  }
  function prixVilla(v, n) {
    var t = tarif(v, n);
    return "<b>≈ " + eur(t.prix / n) + "</b> par personne<small>" + eur(t.prix) + " au total, à " + n + (t.palier === n ? "" : " (prix pour " + t.palier + ")") + "</small>";
  }
  html("villaListe", VILLAS.map(function (v) {
    var plus = v.tags.filter(function (t) { return !/voyageurs/.test(t); }).join(" · ");
    return '<div class="villa-card' + (v.dispo ? "" : " indispo") + '"><span class="badge">' + (v.dispo ? "Jusqu'à " + v.max + " personnes" : "Plus disponible") + "</span>" +
      '<div class="img"><img src="' + esc(mini(v.photo)) + '" loading="lazy" alt="' + esc(v.nom) + '"></div>' +
      '<div class="body"><h3>' + v.nom + '</h3><p class="plus">' + plus + '</p><p class="price"></p>' +
      '<div class="vote2"></div>' +
      '<details><summary>Plus de détails</summary><p>' + v.texte + "</p>" + (v.alerte ? '<p class="flag">⚠️ ' + v.alerte + "</p>" : "") + (v.groupes ? grp(v.groupes) : "") + "</details>" +
      '<div class="actions"><a class="btn outline petit" href="' + esc(v.lien) + '" target="_blank" rel="noopener">Photos et annonce</a><button type="button" class="lien-budget">Mon budget</button></div></div></div>';
  }).join(""));
  var cartes = [].slice.call(document.querySelectorAll("#villaListe > .villa-card"));

  /* Filtre par taille de groupe et tri */
  var taille = 0;
  html("villaOutils", '<div class="puces" role="group" aria-label="Taille du groupe"><span>Taille du groupe</span>' + [0, 10, 12, 14, 16].map(function (n) {
    return '<button type="button" data-n="' + n + '" aria-pressed="' + !n + '">' + (n || "Toutes") + "</button>";
  }).join("") + '</div><p id="villaCompte" aria-live="polite"></p>');
  function rangeVillas() {
    var vus = 0;
    function parPers(i) { var n = taille || VILLAS[i].pers; return tarif(VILLAS[i], n).prix / n; }
    VILLAS.map(function (v, i) {
      var ok = !taille || (v.dispo && v.max >= taille); if (ok && v.dispo) vus++;
      cartes[i].hidden = !ok;
      cartes[i].querySelector(".price").innerHTML = v.dispo ? prixVilla(v, ok && taille || v.pers) : "Indisponible à nos dates";
      return i;
    }).sort(function (a, b) {
      if (VILLAS[a].dispo !== VILLAS[b].dispo) return VILLAS[a].dispo ? -1 : 1;
      return parPers(a) - parPers(b) || a - b;
    }).forEach(function (i) { $("villaListe").appendChild(cartes[i]); });
    $("villaCompte").textContent = vus + " villa" + (vus > 1 ? "s" : "") + " disponible" + (vus > 1 ? "s" : "") + (taille ? " pour " + taille + " personnes" : "") + ", de la moins chère à la plus chère";
  }
  $("villaOutils").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    taille = +b.dataset.n;
    [].forEach.call(this.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b); });
    rangeVillas();
  });

  /* ---- Votes ----
     Compteurs partagés (abacus). Le service refuse plus de 30 demandes d'affilée :
     tout passe par une file d'attente, qui réessaie quand il dit « trop vite ». */
  var API = "https://abacus.jasoncameron.dev/", NS = "/marrakech2027v3/", file = [], occupe = 0, mem = {};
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
      var k = "vote3:" + it.id, avant = choix(k), v = b.dataset.v, apres = avant === v ? "" : v;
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
    var moi = choix("vote3:" + it.id);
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
    var s = votes.filter(function (x) { return x.dispo && (x.o || x.n); }).sort(function (a, b) { return b.o - a.o || a.n - b.n; }).slice(0, 3);
    $("villaRank").innerHTML = "<h3>Les préférées du groupe</h3>" + (attente ? "<p>Chargement des votes…</p>" :
      (s.length ? "<ol>" + s.map(function (x) { return '<li><button type="button" data-i="' + votes.indexOf(x) + '">' + x.nom + "</button><b>👍 " + x.o + " · 👎 " + x.n + "</b></li>"; }).join("") + "</ol>" : "<p>Aucun vote pour l'instant. Sois le premier : clique sur 👍 ou 👎 sous les villas.</p>") +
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
      .then(function () { peindre(it); classement(); });
  });
  classement(); rangeVillas();

  /* ---- Activités choisies : communes au programme et au budget ---- */
  var ACTS = V.activites.liste, JOURS = V.programme.jours, pris = {}, garde = {};
  try { garde = JSON.parse(localStorage.getItem("activites1")) || {}; } catch (e) {}
  ACTS.forEach(function (a) { pris[a.id] = a.id in garde ? !!garde[a.id] : a.coche; });
  function act(id) { return ACTS.filter(function (a) { return a.id === id; })[0]; }
  function prixAct(a) { return a.prix ? "≈ " + eur(a.prix) : "Gratuit"; }
  function lienAct(a) { return '<a href="' + esc(a.lien) + '" target="_blank" rel="noopener">' + (a.bouton || "Voir sur GetYourGuide") + "</a>"; }
  function basculer(id, oui) {
    pris[id] = oui;
    try { localStorage.setItem("activites1", JSON.stringify(pris)); } catch (e) {}
    majActs();
  }
  function majActs() {
    document.querySelectorAll("[data-act]").forEach(function (b) {
      var oui = pris[b.dataset.act];
      if (b.type === "checkbox") { b.checked = oui; return; }
      b.setAttribute("aria-pressed", oui);
      b.textContent = oui ? "✓ Dans mon budget" : "+ Ajouter à mon budget";
    });
    JOURS.forEach(function (j, i) {
      var s = 0;
      j.creneaux.forEach(function (c) { if (c[2] && pris[c[2]]) s += act(c[2]).prix; });
      $("jourPrix" + i).textContent = s ? "≈ " + eur(s) + " / pers." : "Rien à payer";
    });
    recalc();
  }

  /* ---- Programme ---- */
  var ICONES = { "Matin": "🌅", "Midi": "🍽️", "Après-midi": "☀️", "Fin d'après-midi": "🌇", "Soir": "🌙", "Nuit": "✨", "Journée": "🧭" };
  html("progIntro", V.programme.intro);
  html("progRappel", V.programme.rappel);
  html("daysNav", JOURS.map(function (j, i) {
    return '<button type="button" class="jour-btn" data-i="' + i + '"><img src="' + esc(j.photo) + '" alt="" loading="lazy"><span><b>' + j.court + "</b>" + j.titre + "</span></button>";
  }).join(""));
  html("daysPanels", JOURS.map(function (j, i) {
    return '<article class="jour" hidden><header><img src="' + esc(j.photo) + '" alt="" loading="lazy"><div><p>' + j.date + "</p><h3>" + j.titre + '</h3><span class="jour-prix" id="jourPrix' + i + '"></span></div></header><ol>' +
      j.creneaux.map(function (c) {
        var a = c[2] && act(c[2]);
        return "<li><b>" + (ICONES[c[0]] || "") + " " + c[0] + "</b><p>" + c[1] + "</p>" + (a ?
          '<div class="etape-act"><img src="' + esc(a.photo) + '" alt="' + esc(a.nom) + '" loading="lazy"><div><h4>' + a.nom + "</h4><p><b>" + prixAct(a) + "</b>" + (a.coche ? "" : " · en option") + (a.avis ? " · ⭐ " + a.avis + " avis" : "") + " · " + lienAct(a) + "</p>" +
          (a.prix ? '<button type="button" class="ajout" data-act="' + a.id + '"></button>' : "") + "</div></div>" : "") + "</li>";
      }).join("") + '</ol><footer><button type="button" data-pas="-1"' + (i ? "" : " disabled") + '>← Jour précédent</button><button type="button" data-pas="1"' + (i < JOURS.length - 1 ? "" : " disabled") + ">Jour suivant →</button></footer></article>";
  }).join(""));
  var jour = 0;
  function voirJour(i) {
    jour = Math.max(0, Math.min(JOURS.length - 1, i));
    document.querySelectorAll(".jour").forEach(function (p, k) { p.hidden = k !== jour; });
    document.querySelectorAll(".jour-btn").forEach(function (b, k) {
      b.setAttribute("aria-pressed", k === jour);
      if (k === jour) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.offsetLeft - 40, behavior: "smooth" });
    });
  }
  $("daysNav").addEventListener("click", function (e) { var b = e.target.closest(".jour-btn"); if (b) voirJour(+b.dataset.i); });
  $("daysPanels").addEventListener("click", function (e) {
    var p = e.target.closest("[data-pas]"), a = e.target.closest(".ajout");
    if (p) { voirJour(jour + +p.dataset.pas); $("daysNav").scrollIntoView({ behavior: "smooth" }); }
    if (a) basculer(a.dataset.act, !pris[a.dataset.act]);
  });
  /* Glisser à gauche ou à droite sur téléphone */
  var x0 = null, y0 = 0;
  $("daysPanels").addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  $("daysPanels").addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) voirJour(jour + (dx < 0 ? 1 : -1));
  }, { passive: true });
  voirJour(0);

  /* ---- Activités ---- */
  html("actListe", ACTS.map(function (a) {
    return '<span><img src="' + esc(a.photo) + '" alt="' + esc(a.nom) + '" loading="lazy"><h3>' + a.nom + "</h3><p>" + a.texte + "</p><p><b>" + prixAct(a) + "</b>" + (a.coche ? "" : " · en option") + (a.avis ? "<br>⭐ " + a.avis + " avis" : "") + "</p><p>" + lienAct(a) + "</p></span>";
  }).join(""));
  html("actNote", V.activites.note);

  /* ---- Vols ---- */
  html("volsIntro", V.vols.intro);
  html("volsNote", V.vols.note);
  html("volsListe", V.vols.liste.map(function (v, i) {
    return '<tr><td data-t="Aéroport">' + v.depart + '</td><td data-t="Compagnie">' + v.compagnie + '</td><td data-t="Prix A/R"><b>' + eur(v.prix) + '</b>' + (i ? '' : ' <span class="moins">Le moins cher</span>') + '</td><td><a class="btn outline petit" href="' + esc(v.lien) + '" target="_blank" rel="noopener">Voir le vol</a></td></tr>';
  }).join(""));

  /* ---- Budget ---- */
  var VOLS = V.vols.liste.map(function (v) { return [v.compagnie + " · " + v.depart + " — " + eur(v.prix), v.prix]; }).concat([["Je ne prends pas l'avion avec le groupe", 0]]);
  function options(id, list) { html(id, list.map(function (x, i) { return '<option value="' + i + '">' + esc(x[0]) + "</option>"; }).join("")); }
  html("bVilla", VILLAS.map(function (v, i) { return v.dispo ? '<option value="' + i + '">' + esc(v.nom) + " (" + v.max + " max)</option>" : ""; }).join("") || '<option value="0">Aucune villa disponible</option>');
  options("bVol", VOLS);
  html("budgetNote", V.budget.note);
  html("bActs", ACTS.map(function (a) {
    return '<label><span><input type="checkbox" data-act="' + a.id + '">' + a.nom + "</span><b>" + prixAct(a) + "</b></label>";
  }).join(""));
  $("bActs").addEventListener("change", function (e) { basculer(e.target.dataset.act, e.target.checked); });
  function recalc() {
    var n = Math.max(1, Math.floor(+$("bPers").value) || 1);
    var v = VILLAS[$("bVilla").value], t = tarif(v, n), trop = n > v.max, f = VOLS[$("bVol").value];
    var villa = t.prix / n, vol = f[1], act = 0;
    ACTS.forEach(function (a) { if (pris[a.id]) act += a.prix; });
    $("l1").textContent = "Villa · " + v.nom; $("b1").textContent = trop ? "—" : eur(villa);
    $("b2").textContent = eur(vol);
    $("b3").textContent = $("bActTotal").textContent = eur(act);
    $("total").textContent = trop ? "—" : eur(villa + vol + act);
    $("bAlerte").textContent = trop ? "⚠️ Cette villa accueille " + v.max + " personnes maximum. Baisse le nombre ou choisis une villa plus grande." :
      t.palier === n ? "" : "Prix relevé pour " + t.palier + " voyageurs : à vérifier sur l'annonce pour " + n + ".";
  }
  function choisirVilla() { $("bPers").value = VILLAS[$("bVilla").value].pers; recalc(); }
  $("bVilla").addEventListener("change", choisirVilla);
  document.querySelector(".budget-card").addEventListener("input", recalc);
  document.querySelector(".budget-card").addEventListener("change", recalc);
  choisirVilla(); majActs();
  $("villaListe").addEventListener("click", function (e) {
    if (!e.target.closest(".lien-budget")) return;
    $("bVilla").value = cartes.indexOf(e.target.closest(".villa-card")); choisirVilla();
    if (taille) { $("bPers").value = taille; recalc(); }
    $("budget").scrollIntoView({ behavior: "smooth" });
  });

  /* ---- Infos pratiques ---- */
  html("datesCles", V.datesCles.map(function (d) { return "<li><b>" + d[0] + "</b><span>" + d[1] + "</span></li>"; }).join(""));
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
