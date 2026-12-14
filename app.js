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
    return fiche({ nom: v.nom, badge: v.badge, photo: v.photo, tags: v.tags, texte: v.texte, alerte: v.alerte, groupes: v.groupes, vote: v.nom, lien: v.lien, bouton: "Voir l'annonce",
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


/* ---- Votes oui / non (compteurs partagés) ---- */
(function () {
  var NS = "marrakech2027", API = "https://abacus.jasoncameron.dev/";
  function h(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return "v" + x; }
  function get(k) { return fetch(API + "get/" + NS + "/" + k).then(function (r) { return r.ok ? r.json() : { value: 0 }; }).then(function (j) { return j.value || 0; }).catch(function () { return 0; }); }
  function hit(k) { return fetch(API + "hit/" + NS + "/" + k).then(function (r) { return r.json(); }); }
  function mine(k) { try { return localStorage.getItem("mk27:" + k); } catch (e) { return null; } }
  function save(k, val) { try { localStorage.setItem("mk27:" + k, val); } catch (e) {} }
  function esc2(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function btn(label, on, off) {
    return 'border:2px solid ' + on + ';border-radius:999px;padding:8px 16px;font-weight:600;font-size:15px;cursor:pointer;background:' + (off ? on : "#fff") + ';color:' + (off ? "#fff" : on) + ';';
  }
  function draw(d) {
    var m = mine(d.k);
    d.el.innerHTML = '<span style="font-weight:600;margin-right:8px">On la garde ?</span>' +
      '<button type="button" data-v="oui" style="' + btn("", "#15803d", m === "oui") + 'margin-right:8px">👍 Oui · ' + d.oui + '</button>' +
      '<button type="button" data-v="non" style="' + btn("", "#b91c1c", m === "non") + '">👎 Non · ' + d.non + '</button>' +
      (m ? '<div style="font-size:12px;opacity:.7;margin-top:4px">Vote enregistré ! Re-clique pour annuler, ou change de réponse.</div>' : '');
    [].slice.call(d.el.querySelectorAll("button")).forEach(function (b) {
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-v");
        var old = mine(d.k);
        function undo(x) { if (x === "oui") { d.oui = Math.max(0, d.oui - 1); hit(d.k + "O"); } else { d.non = Math.max(0, d.non - 1); hit(d.k + "N"); } }
        if (old === c) { undo(old); save(d.k, ""); }
        else {
          if (old) undo(old);
          save(d.k, c);
          if (c === "oui") { d.oui++; hit(d.k + "o"); } else { d.non++; hit(d.k + "n"); }
        }
        draw(d); rank(window.__votes);
      });
    });
  }
  function rank(data) {
    if (!data || !data.length) return;
    var sorted = data.slice().sort(function (a, b) { return (b.oui - b.non) - (a.oui - a.non) || b.oui - a.oui; });
    var box = document.getElementById("classement-votes");
    if (!box) {
      box = document.createElement("div");
      box.id = "classement-votes";
      box.style.cssText = "margin:16px 0;padding:14px 16px;border:2px solid #c2410c;border-radius:12px;background:rgba(194,65,12,.06)";
      var sec = data[0].el.closest("section") || data[0].el.parentNode;
      var h2 = sec.querySelector("h2");
      if (h2 && h2.parentNode) h2.parentNode.insertBefore(box, h2.nextSibling); else sec.insertBefore(box, sec.firstChild);
    }
    var html = '<div style="font-weight:700;margin-bottom:6px">🗳️ Classement des votes (la villa en tête sera gardée)</div><ol style="margin:0;padding-left:20px">';
    sorted.forEach(function (d, i) {
      html += '<li style="margin:2px 0">' + (i === 0 && d.oui > d.non ? "🏆 " : "") + esc2(d.nom) + ' — <b>' + (d.oui - d.non) + '</b> (👍 ' + d.oui + ' · 👎 ' + d.non + ')</li>';
    });
    box.innerHTML = html + '</ol>';
  }
  function init() {
    var els = [].slice.call(document.querySelectorAll(".vote"));
    if (!els.length) { return setTimeout(init, 400); }
    var data = window.__votes = [];
    els.forEach(function (el) {
      var nom = el.getAttribute("data-n"), k = h(nom);
      var d = { el: el, nom: nom, k: k, oui: 0, non: 0 };
      data.push(d); draw(d);
      Promise.all([get(k + "o"), get(k + "n"), get(k + "O"), get(k + "N")]).then(function (r) { d.oui = Math.max(0, r[0] - r[2]); d.non = Math.max(0, r[1] - r[3]); draw(d); rank(data); });
    });
    rank(data);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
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
