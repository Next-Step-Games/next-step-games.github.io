// Friend challenge page of Last One Awake (see the comment in index.html).
(function () {
  // title, title of an answer, rules, open button, Google Play button, note
  var T = {
    en: ["A friend challenges you!", "Your friend answered!", "Put the same house to sleep without waking anyone up. The more stars, the better.", "Open the game", "▶ Get it on Google Play", "If the game does not open, update it on Google Play and open this link again."],
    fi: ["Kaveri haastaa sinut!", "Kaverisi vastasi!", "Nukuta sama talo herättämättä ketään. Mitä enemmän tähtiä, sen parempi.", "Avaa peli", "▶ Lataa Google Playsta", "Jos peli ei avaudu, päivitä se Google Playssa ja avaa tämä linkki uudelleen."],
    sv: ["En vän utmanar dig!", "Din vän har svarat!", "Söv samma hus utan att väcka någon. Ju fler stjärnor, desto bättre.", "Öppna spelet", "▶ Hämta på Google Play", "Om spelet inte öppnas, uppdatera det på Google Play och öppna länken igen."],
    de: ["Ein Freund fordert dich heraus!", "Dein Freund hat geantwortet!", "Schläfere dasselbe Haus ein, ohne jemanden zu wecken. Je mehr Sterne, desto besser.", "Spiel öffnen", "▶ Bei Google Play holen", "Wenn sich das Spiel nicht öffnet, aktualisiere es bei Google Play und öffne diesen Link noch einmal."],
    fr: ["Un ami te défie !", "Ton ami a répondu !", "Endors le même immeuble sans réveiller personne. Plus il y a d'étoiles, mieux c'est.", "Ouvrir le jeu", "▶ Télécharger sur Google Play", "Si le jeu ne s'ouvre pas, mets-le à jour sur Google Play et ouvre à nouveau ce lien."],
    es: ["¡Un amigo te reta!", "¡Tu amigo respondió!", "Duerme el mismo edificio sin despertar a nadie. Cuantas más estrellas, mejor.", "Abrir el juego", "▶ Descargar en Google Play", "Si el juego no se abre, actualízalo en Google Play y vuelve a abrir este enlace."],
    it: ["Un amico ti sfida!", "Il tuo amico ha risposto!", "Addormenta lo stesso palazzo senza svegliare nessuno. Più stelle ci sono, meglio è.", "Apri il gioco", "▶ Scarica da Google Play", "Se il gioco non si apre, aggiornalo su Google Play e apri di nuovo questo link."],
    pt: ["Um amigo te desafia!", "Seu amigo respondeu!", "Faça o mesmo prédio dormir sem acordar ninguém. Quanto mais estrelas, melhor.", "Abrir o jogo", "▶ Baixar no Google Play", "Se o jogo não abrir, atualize-o no Google Play e abra este link de novo."],
    nl: ["Een vriend daagt je uit!", "Je vriend heeft geantwoord!", "Breng hetzelfde huis in slaap zonder iemand wakker te maken. Hoe meer sterren, hoe beter.", "Open het spel", "▶ Download via Google Play", "Als het spel niet opent, werk het dan bij via Google Play en open deze link opnieuw."],
    pl: ["Znajomy rzuca ci wyzwanie!", "Znajomy odpowiedział!", "Uśpij ten sam dom, nie budząc nikogo. Im więcej gwiazdek, tym lepiej.", "Otwórz grę", "▶ Pobierz z Google Play", "Jeśli gra się nie otworzy, zaktualizuj ją w Google Play i otwórz ten link ponownie."],
    tr: ["Bir arkadaşın sana meydan okuyor!", "Arkadaşın yanıt verdi!", "Aynı evi kimseyi uyandırmadan uyut. Ne kadar çok yıldız, o kadar iyi.", "Oyunu aç", "▶ Google Play'den indir", "Oyun açılmazsa Google Play'den güncelle ve bu bağlantıyı yeniden aç."]
  };
  var lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (!T[lang]) lang = "en";
  var t = T[lang];
  document.documentElement.lang = lang;

  function get(id) { return document.getElementById(id); }
  var code = new URLSearchParams(location.search).get("c") || "";
  var parts = /^1\.\d{1,6}\.[0-3]\.([1-3])\.([01])$/.exec(code);

  get("title").textContent = t[parts && parts[2] === "1" ? 1 : 0];
  get("rules").textContent = t[2];
  get("open").textContent = t[3];
  get("get").textContent = t[4];
  get("note").textContent = t[5];
  if (!parts) return;

  var count = +parts[1], stars = get("stars");
  stars.setAttribute("aria-label", count + "/3");
  for (var i = 0; i < 3; i++) {
    var star = document.createElement("span");
    star.textContent = "★";
    if (i >= count) star.className = "off";
    stars.appendChild(star);
  }
  stars.hidden = false;

  var app = "com.nextstepgames.lastoneawake", query = "c=" + code;
  // utm_source: these installs show in Play Console beside the recommendations (friend).
  var play = "https://play.google.com/store/apps/details?id=" + app + "&referrer=" + encodeURIComponent("utm_source=challenge&" + query);
  get("get").href = play;
  if (/android/i.test(navigator.userAgent)) {
    // Chrome goes to Google Play when the game is not installed or is too old to know the link.
    get("open").href = "intent://challenge?" + query + "#Intent;scheme=lastoneawake;package=" + app + ";S.browser_fallback_url=" + encodeURIComponent(play) + ";end";
    get("open").hidden = false;
  }
})();
