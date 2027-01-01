// Friend challenge page of Last One Awake (see the comment in index.html).
(function () {
  // title, title of an answer, rules, open button, Google Play button, note, rules of the time challenge, title and rules of an invitation to the leaderboard
  var T = {
    en: ["A friend challenges you!", "Your friend answered!", "Put the same house to sleep without waking anyone up. The more stars, the better.", "Open the game", "▶ Get it on Google Play", "If the game does not open, update it on Google Play and open this link again.", "Your friend's result: {0} houses in two minutes. Play the same houses and beat it!", "A friend invites you to compare stars!", "Open the game to see your friend on the leaderboard."],
    fi: ["Kaveri haastaa sinut!", "Kaverisi vastasi!", "Nukuta sama talo herättämättä ketään. Mitä enemmän tähtiä, sen parempi.", "Avaa peli", "▶ Lataa Google Playsta", "Jos peli ei avaudu, päivitä se Google Playssa ja avaa tämä linkki uudelleen.", "Kaverisi tulos: {0} taloa kahdessa minuutissa. Pelaa samat talot ja ylitä se!", "Kaveri kutsuu vertaamaan tähtiä!", "Avaa peli, niin näet kaverisi tulostaulukossa."],
    sv: ["En vän utmanar dig!", "Din vän har svarat!", "Söv samma hus utan att väcka någon. Ju fler stjärnor, desto bättre.", "Öppna spelet", "▶ Hämta på Google Play", "Om spelet inte öppnas, uppdatera det på Google Play och öppna länken igen.", "Din väns resultat: {0} hus på två minuter. Spela samma hus och slå det!", "En vän vill jämföra stjärnor!", "Öppna spelet så ser du din vän på topplistan."],
    de: ["Ein Freund fordert dich heraus!", "Dein Freund hat geantwortet!", "Schläfere dasselbe Haus ein, ohne jemanden zu wecken. Je mehr Sterne, desto besser.", "Spiel öffnen", "▶ Bei Google Play holen", "Wenn sich das Spiel nicht öffnet, aktualisiere es bei Google Play und öffne diesen Link noch einmal.", "Ergebnis deines Freundes: {0} Häuser in zwei Minuten. Spiel dieselben Häuser und übertriff es!", "Ein Freund will Sterne vergleichen!", "Öffne das Spiel, dann siehst du deinen Freund in der Rangliste."],
    fr: ["Un ami te défie !", "Ton ami a répondu !", "Endors le même immeuble sans réveiller personne. Plus il y a d'étoiles, mieux c'est.", "Ouvrir le jeu", "▶ Télécharger sur Google Play", "Si le jeu ne s'ouvre pas, mets-le à jour sur Google Play et ouvre à nouveau ce lien.", "Résultat de ton ami : {0} immeubles en deux minutes. Joue les mêmes et fais mieux !", "Un ami veut comparer vos étoiles !", "Ouvre le jeu pour voir ton ami dans le classement."],
    es: ["¡Un amigo te reta!", "¡Tu amigo respondió!", "Duerme el mismo edificio sin despertar a nadie. Cuantas más estrellas, mejor.", "Abrir el juego", "▶ Descargar en Google Play", "Si el juego no se abre, actualízalo en Google Play y vuelve a abrir este enlace.", "Resultado de tu amigo: {0} edificios en dos minutos. ¡Juega los mismos y supéralo!", "¡Un amigo quiere comparar estrellas!", "Abre el juego para ver a tu amigo en la clasificación."],
    it: ["Un amico ti sfida!", "Il tuo amico ha risposto!", "Addormenta lo stesso palazzo senza svegliare nessuno. Più stelle ci sono, meglio è.", "Apri il gioco", "▶ Scarica da Google Play", "Se il gioco non si apre, aggiornalo su Google Play e apri di nuovo questo link.", "Risultato del tuo amico: {0} palazzi in due minuti. Gioca gli stessi e fai di meglio!", "Un amico vuole confrontare le stelle!", "Apri il gioco per vedere il tuo amico in classifica."],
    pt: ["Um amigo te desafia!", "Seu amigo respondeu!", "Faça o mesmo prédio dormir sem acordar ninguém. Quanto mais estrelas, melhor.", "Abrir o jogo", "▶ Baixar no Google Play", "Se o jogo não abrir, atualize-o no Google Play e abra este link de novo.", "Resultado do seu amigo: {0} prédios em dois minutos. Jogue os mesmos e supere!", "Um amigo quer comparar estrelas!", "Abra o jogo para ver seu amigo no ranking."],
    nl: ["Een vriend daagt je uit!", "Je vriend heeft geantwoord!", "Breng hetzelfde huis in slaap zonder iemand wakker te maken. Hoe meer sterren, hoe beter.", "Open het spel", "▶ Download via Google Play", "Als het spel niet opent, werk het dan bij via Google Play en open deze link opnieuw.", "Resultaat van je vriend: {0} huizen in twee minuten. Speel dezelfde huizen en doe het beter!", "Een vriend wil sterren vergelijken!", "Open het spel om je vriend op de ranglijst te zien."],
    pl: ["Znajomy rzuca ci wyzwanie!", "Znajomy odpowiedział!", "Uśpij ten sam dom, nie budząc nikogo. Im więcej gwiazdek, tym lepiej.", "Otwórz grę", "▶ Pobierz z Google Play", "Jeśli gra się nie otworzy, zaktualizuj ją w Google Play i otwórz ten link ponownie.", "Wynik znajomego (domy w dwie minuty): {0}. Zagraj w tych samych domach i pobij go!", "Znajomy chce porównać gwiazdki!", "Otwórz grę, aby zobaczyć znajomego w rankingu."],
    tr: ["Bir arkadaşın sana meydan okuyor!", "Arkadaşın yanıt verdi!", "Aynı evi kimseyi uyandırmadan uyut. Ne kadar çok yıldız, o kadar iyi.", "Oyunu aç", "▶ Google Play'den indir", "Oyun açılmazsa Google Play'den güncelle ve bu bağlantıyı yeniden aç.", "Arkadaşının sonucu: iki dakikada {0} ev. Aynı evleri oyna ve onu geç!", "Bir arkadaşın yıldızları karşılaştırmak istiyor!", "Arkadaşını sıralamada görmek için oyunu aç."]
  };
  var lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (!T[lang]) lang = "en";
  var t = T[lang];
  document.documentElement.lang = lang;

  function get(id) { return document.getElementById(id); }
  var fields = new URLSearchParams(location.search);
  var code = fields.get("c") || "", friend = fields.get("f") || "";
  // Links are written by anybody: only what the game makes is shown and passed on.
  var parts = /^1\.\d{1,6}\.[0-3]\.([1-3])\.([01])$/.exec(code);
  var dash = /^2\.\d{1,6}\.[0-2]\.(\d{1,4})\.([01])$/.exec(code);
  if (!/^[A-Za-z0-9]{20,40}$/.test(friend)) friend = "";
  var answers = (parts || dash || [])[2] === "1", invites = !parts && !dash && friend;

  get("title").textContent = t[invites ? 7 : answers ? 1 : 0];
  get("rules").textContent = invites ? t[8] : dash ? t[6].replace("{0}", Math.floor(+dash[1] / 100)) : t[2];
  get("open").textContent = t[3];
  get("get").textContent = t[4];
  get("note").textContent = t[5];
  if (!parts && !dash && !friend) return;

  var count = parts ? +parts[1] : 0, stars = get("stars");
  stars.setAttribute("aria-label", count + "/3");
  for (var i = 0; i < 3; i++) {
    var star = document.createElement("span");
    star.textContent = "★";
    if (i >= count) star.className = "off";
    stars.appendChild(star);
  }
  stars.hidden = !parts;

  var app = "com.nextstepgames.lastoneawake", query = (parts || dash ? ["c=" + code] : []).concat(friend ? ["f=" + friend] : [], friend && fields.get("r") === "1" ? ["r=1"] : []).join("&");
  // utm_source: these installs show in Play Console beside the recommendations (friend).
  var play = "https://play.google.com/store/apps/details?id=" + app + "&referrer=" + encodeURIComponent("utm_source=challenge&" + query);
  get("get").href = play;
  // A phone that asks for desktop sites calls itself Linux (some browsers Windows), so a touch screen is enough there. Apple devices have no game.
  var agent = navigator.userAgent;
  if (/android/i.test(agent) || navigator.maxTouchPoints > 0 && !/iphone|ipad|ipod|macintosh/i.test(agent)) {
    // Chrome goes to Google Play when the game is not installed or is too old to know the link.
    get("open").href = "intent://challenge?" + query + "#Intent;scheme=lastoneawake;package=" + app + ";S.browser_fallback_url=" + encodeURIComponent(play) + ";end";
    get("open").hidden = false;
  }
})();
